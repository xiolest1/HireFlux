"""Bounded, opt-in Demo admission renewal for the existing production API."""

from datetime import datetime, timedelta, timezone
from decimal import Decimal
import json
import os
import time
from urllib.request import urlopen
from uuid import UUID, uuid4

import boto3
from botocore.config import Config
from botocore.exceptions import BotoCoreError, ClientError

POLICY = "DEMO_ADMISSION#CONTROL"
CONSENT = "DEMO_ADMISSION#AUTORENEW"
WEEK = 7 * 86400
EARLY = 30 * 60
GRACE = 2 * 3600
LIMITS = {"reservation_limit": 15, "daily_limit": 5, "minute_limit": 1}
SUFFIXES = (
    "api-5xx",
    "lambda-errors",
    "lambda-throttles",
    "dynamodb-system-errors",
    "dynamodb-throttles",
)
BUDGET = "hireflux-production-monthly-cost"
CONFIG = Config(connect_timeout=2, read_timeout=4, retries={"total_max_attempts": 1})


class Blocked(Exception):
    """A known stop condition whose details are safe to log."""


def require(test, reason):
    if not test:
        raise Blocked(reason)


def n(value):
    return {"N": str(value)}


def s(value):
    return {"S": value}


def key(pk, sk="POLICY"):
    return {"PK": s(pk), "SK": s(sk)}


def policy(version, lease, end):
    return (
        key(POLICY)
        | {
            "entity_type": s("DEMO_ISSUANCE_POLICY"),
            "schema_version": n(2),
            "version": n(version),
            "enabled": {"BOOL": True},
            "lease_id": s(lease),
            "admission_ends_at": n(end),
        }
        | {field: n(value) for field, value in LIMITS.items()}
    )


def consent(version, lease, end, not_before, state="ARMED"):
    return key(CONSENT) | {
        "status": s(state),
        "version": n(version),
        "lease_id": s(lease),
        "admission_ends_at": n(end),
        "not_before": n(not_before),
    }


def decision(row, gate, now):
    if gate.get("status") != s("ARMED"):
        return None
    if row.get("enabled") == {"BOOL": False}:
        return None
    try:
        version = int(row["version"]["N"])
        lease = row["lease_id"]["S"]
        end = int(row["admission_ends_at"]["N"])
        first = int(gate["not_before"]["N"])
        valid = str(UUID(lease, version=4)) == lease
    except (KeyError, TypeError, ValueError):
        raise Blocked("MALFORMED_POLICY_OR_AUTHORIZATION") from None
    require(
        valid
        and version > 0
        and row == policy(version, lease, end)
        and gate == consent(version, lease, end, first)
        and 0 <= first <= end,
        "UNEXPECTED_POLICY_OR_AUTHORIZATION",
    )
    require(now <= end + GRACE, "RECOVERY_GRACE_EXPIRED")
    if now < max(end - EARLY, first):
        return None
    return version, lease, end


def snapshot(ddb, table):
    result = ddb.transact_get_items(
        TransactItems=[
            {"Get": {"TableName": table, "Key": key(pk)}} for pk in (POLICY, CONSENT)
        ]
    )
    return tuple(row.get("Item", {}) for row in result["Responses"])


def compare(row, fields):
    names = {f"#f{i}": field for i, field in enumerate(fields)}
    values = {f":f{i}": row[field] for i, field in enumerate(fields)}
    return {
        "ConditionExpression": " AND ".join(
            f"#f{i} = :f{i}" for i in range(len(fields))
        ),
        "ExpressionAttributeNames": names,
        "ExpressionAttributeValues": values,
    }


def update(table, old, new, forbidden=()):
    fields = [field for field in old if field not in ("PK", "SK")]
    request = compare(old, fields)
    names = request["ExpressionAttributeNames"]
    values = request["ExpressionAttributeValues"]
    expression = []
    for i, field in enumerate(fields):
        if old[field] != new[field]:
            values[f":next{i}"] = new[field]
            expression.append(f"#f{i} = :next{i}")
    for i, field in enumerate(forbidden):
        names[f"#absent{i}"] = field
        request["ConditionExpression"] += f" AND attribute_not_exists(#absent{i})"
    return {
        "TableName": table,
        "Key": {k: old[k] for k in ("PK", "SK")},
        "UpdateExpression": "SET " + ", ".join(expression),
    } | request


def renew(ddb, table, before, after):
    failure = None
    try:
        ddb.transact_write_items(
            TransactItems=[
                {"Update": update(table, before[0], after[0], ("expires_at", "ttl"))},
                {"Update": update(table, before[1], after[1])},
            ]
        )
    except (ClientError, BotoCoreError) as exc:
        failure = exc
    observed = snapshot(ddb, table)
    if observed == after:
        return "renewed"
    if observed != before:
        version = observed[0].get("version", {}).get("N")
        if observed[0].get("enabled") == {"BOOL": False} or observed[1].get(
            "status"
        ) != s("ARMED"):
            return "owner_stop"
        if version == after[0]["version"]["N"]:
            try:
                lease = observed[0]["lease_id"]["S"]
                end = int(observed[0]["admission_ends_at"]["N"])
                if str(UUID(lease, version=4)) == lease and observed == (
                    policy(int(version), lease, end),
                    consent(int(version), lease, end, 0),
                ):
                    return "competing_renewal"
            except (KeyError, TypeError, ValueError):
                pass
        raise Blocked("UNEXPECTED_STATE_AFTER_CONDITIONAL_WRITE") from None
    if failure is not None:
        raise Blocked("RENEWAL_WRITE_FAILED_AFTER_READBACK") from None
    raise Blocked("RENEWAL_WRITE_UNCONFIRMED")


def check_accounting(ddb, table, stamp, lease, end):
    expected = [
        (
            f"DEMO_ADMISSION#LEASE#{lease}",
            {
                "entity_type": s("DEMO_ADMISSION_LEASE_COUNTER"),
                "admission_ends_at": n(end),
                "reservation_limit": n(15),
            },
            15,
        )
    ]
    for period, seconds, cap in (("DAY", 86400, 5), ("MINUTE", 60, 1)):
        start = stamp - stamp % seconds
        expected.append(
            (
                f"DEMO_ADMISSION#{period}#{start}",
                {
                    "entity_type": s("DEMO_ADMISSION_COUNTER"),
                    "window_start": n(start),
                    "window_seconds": n(seconds),
                    "expires_at": n(start + seconds + 2 * 86400),
                },
                cap,
            )
        )
    for partition, fields, cap in expected:
        item = ddb.get_item(
            TableName=table, Key=key(partition, "COUNTER"), ConsistentRead=True
        ).get("Item")
        if item:
            used = int(item["used"]["N"])
            require(
                0 <= used <= cap
                and item == key(partition, "COUNTER") | fields | {"used": n(used)},
                "ADMISSION_ACCOUNTING_INCONSISTENT",
            )


def check_health(now, settings):
    topic = settings["ALERT_TOPIC"]
    alarms = [f"hireflux-production-{name}" for name in SUFFIXES]
    cloudwatch = boto3.client("cloudwatch", config=CONFIG)
    result = cloudwatch.describe_alarms(AlarmNames=alarms)
    rows = result.get("MetricAlarms", [])
    require(
        not result.get("NextToken")
        and len(rows) == len(alarms)
        and {row["AlarmName"] for row in rows} == set(alarms),
        "ALARM_VISIBILITY_LOST",
    )
    require(
        all(
            row["StateValue"] == "OK"
            and row["ActionsEnabled"]
            and row["AlarmActions"] == [topic]
            for row in rows
        ),
        "PRODUCTION_ALARM_NOT_CLEAR",
    )
    # Alarm states can be OK during idle periods. Require a live, independent
    # API observation and check for recent alarm transitions as well.
    for name in alarms:
        history = cloudwatch.describe_alarm_history(
            AlarmName=name,
            HistoryItemType="StateUpdate",
            MaxRecords=10,
            StartDate=datetime.fromtimestamp(now, timezone.utc) - timedelta(hours=1),
        )
        require(
            not history.get("NextToken")
            and not any(
                json.loads(item["HistoryData"])["newState"]["stateValue"] == "ALARM"
                for item in history["AlarmHistoryItems"]
            ),
            "RECENT_OR_INCOMPLETE_ALARM_HISTORY",
        )
    with urlopen(settings["HEALTH_URL"], timeout=4) as response:
        require(
            response.status == 200
            and response.geturl() == settings["HEALTH_URL"]
            and json.loads(response.read(512)) == {"status": "ok"},
            "LIVE_API_UNHEALTHY",
        )
    attributes = boto3.client("sns", config=CONFIG).get_topic_attributes(
        TopicArn=topic
    )["Attributes"]
    require(
        attributes["SubscriptionsConfirmed"] == "1"
        and attributes["SubscriptionsPending"] == "0",
        "CONFIRMED_ALERT_ROUTE_UNAVAILABLE",
    )


def check_budget(now, settings):
    result = boto3.client(
        "budgets", region_name="us-east-1", config=CONFIG
    ).describe_budget(
        AccountId=settings["ACCOUNT"],
        BudgetName=BUDGET,
    )["Budget"]
    health = result["HealthStatus"]
    stamp = health["LastUpdatedTime"].timestamp()
    require(
        result["BudgetType"] == "COST"
        and result["TimeUnit"] == "MONTHLY"
        and result["BudgetLimit"]["Unit"] == "USD"
        and Decimal(result["BudgetLimit"]["Amount"]) == 30
        and health["Status"] == "HEALTHY"
        and 0 <= now - stamp <= 36 * 3600,
        "PRODUCTION_BUDGET_UNHEALTHY_OR_STALE",
    )
    spend = result["CalculatedSpend"]
    require("ActualSpend" in spend, "ACTUAL_COST_SIGNAL_MISSING")
    for name in ("ActualSpend", "ForecastedSpend"):
        if name in spend:
            value = Decimal(spend[name]["Amount"])
            require(
                spend[name]["Unit"] == "USD" and value.is_finite() and value < 5,
                "PRODUCTION_SPEND_REVIEW_THRESHOLD",
            )


def latch(ddb, table, gate):
    if gate.get("status") == s("ARMED") and set(gate) == set(consent(1, "", 0, 0)):
        try:
            ddb.update_item(**update(table, gate, gate | {"status": s("BLOCKED")}))
        except ClientError as exc:
            if exc.response["Error"]["Code"] != "ConditionalCheckFailedException":
                raise


def run(event):
    settings = os.environ
    verify = event == {"mode": "verify"}
    scheduled = event.get("source") == "aws.events" and event.get("resources") == [
        settings["RULE_ARN"]
    ]
    if not verify:
        require(scheduled, "UNRECOGNIZED_INVOCATION")
        sent = datetime.fromisoformat(event["time"].replace("Z", "+00:00")).timestamp()
        require(-15 <= time.time() - sent <= 180, "STALE_SCHEDULE")
    ddb = boto3.client("dynamodb", config=CONFIG)
    table = settings["TABLE"]
    now = int(time.time())
    before = None
    try:
        before = snapshot(ddb, table)
        plan = decision(*before, now)
        if not plan and not verify:
            return {"result": "inactive_or_not_due"}
        if plan:
            version, lease, end = plan
        else:
            row = before[0]
            version, lease, end = (
                int(row["version"]["N"]),
                row["lease_id"]["S"],
                int(row["admission_ends_at"]["N"]),
            )
            require(row == policy(version, lease, end), "VERIFY_EXPECTED_BOUNDED_LEASE")
        check_accounting(ddb, table, now, lease, end)
        check_health(now, settings)
        check_budget(now, settings)
        if verify:
            return {"result": "read_only_verified", "policy_version": version}
        start = int(time.time())
        require(decision(*before, start) == plan, "RENEWAL_WINDOW_CHANGED")
        next_lease = str(uuid4())
        deadline = start + WEEK
        after = (
            policy(version + 1, next_lease, deadline),
            consent(version + 1, next_lease, deadline, 0),
        )
        result = renew(ddb, table, before, after)
        print(
            json.dumps(
                {
                    "result": result,
                    "prior_version": version,
                    "proposed_deadline": deadline,
                }
            )
        )
        return {"result": result}
    except Exception as exc:
        reason = (
            str(exc)
            if isinstance(exc, Blocked)
            else "PROVIDER_SIGNAL_OR_ACCOUNTING_UNAVAILABLE"
        )
        if not verify and before is not None:
            try:
                latch(ddb, table, before[1])
            except (ClientError, BotoCoreError):
                print("RENEWAL_BLOCK_LATCH_UNCONFIRMED")
        raise Blocked(reason) from None


def handler(event, _context):
    try:
        return run(event)
    except Exception as exc:
        reason = (
            str(exc) if isinstance(exc, Blocked) else "RENEWAL_EXECUTION_UNAVAILABLE"
        )
        print(json.dumps({"result": "blocked", "reason": reason}), flush=True)
        if event == {"mode": "verify"}:
            return {"result": "unqualified", "reason": reason}
        # Preserve the Lambda Errors alarm without emitting a Python traceback.
        os._exit(1)
