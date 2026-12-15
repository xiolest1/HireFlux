"""Exercise the separate maintenance Lambda against an isolated DynamoDB."""

from __future__ import annotations

import importlib.util
from pathlib import Path
from types import SimpleNamespace
from typing import Any

import boto3
import pytest
from botocore.exceptions import BotoCoreError
from moto import mock_aws

AUTOMATION = Path(__file__).resolve().parents[3] / "infra" / "automation"
spec = importlib.util.spec_from_file_location("demo_renewal", AUTOMATION / "demo_renewal.py")
assert spec is not None and spec.loader is not None
renewal = importlib.util.module_from_spec(spec)
spec.loader.exec_module(renewal)
alert_spec = importlib.util.spec_from_file_location(
    "demo_renewal_alert", AUTOMATION / "demo_renewal_alert.py"
)
assert alert_spec is not None and alert_spec.loader is not None
relay = importlib.util.module_from_spec(alert_spec)
alert_spec.loader.exec_module(relay)

OLD = "0e3bbf24-60c6-4f71-a7d7-36609a577bfe"
NEW = "fb0557e5-f5c1-4645-9f88-3c128d27d59e"
END = 1797541114
TABLE = "disposable-renewal-fixture"


@pytest.fixture
def ddb():
    with mock_aws():
        client = boto3.client("dynamodb", region_name="us-east-1")
        client.create_table(
            TableName=TABLE,
            KeySchema=[
                {"AttributeName": "PK", "KeyType": "HASH"},
                {"AttributeName": "SK", "KeyType": "RANGE"},
            ],
            AttributeDefinitions=[
                {"AttributeName": "PK", "AttributeType": "S"},
                {"AttributeName": "SK", "AttributeType": "S"},
            ],
            BillingMode="PAY_PER_REQUEST",
        )
        yield client


def enrolled(ddb):
    before = (renewal.policy(8, OLD, END), renewal.consent(8, OLD, END, END))
    for item in before:
        ddb.put_item(TableName=TABLE, Item=item)
    return before


def successor():
    return (
        renewal.policy(9, NEW, END + renewal.WEEK),
        renewal.consent(9, NEW, END + renewal.WEEK, 0),
    )


def test_window_and_off():
    policy = renewal.policy(8, OLD, END)
    enrolled = renewal.consent(8, OLD, END, END)
    assert renewal.decision(policy, {}, END) is None
    assert renewal.decision(policy, enrolled, END - 1) is None
    assert renewal.decision(policy | {"enabled": {"BOOL": False}}, enrolled, END) is None
    assert renewal.decision(policy, enrolled | {"status": renewal.s("DISABLED")}, END) is None
    assert renewal.decision(policy, enrolled | {"status": renewal.s("BLOCKED")}, END) is None
    assert renewal.decision(policy, enrolled, END) == (8, OLD, END)
    assert renewal.decision(policy, enrolled, END + 1) == (8, OLD, END)
    with pytest.raises(renewal.Blocked, match="RECOVERY_GRACE_EXPIRED"):
        renewal.decision(policy, enrolled, END + renewal.GRACE + 1)
    with pytest.raises(renewal.Blocked, match="UNEXPECTED_POLICY"):
        renewal.decision(policy | {"daily_limit": renewal.n(6)}, enrolled, END)


def test_exhaustion_preserves_counters_and_cannot_refill_early(ddb):
    before = enrolled(ddb)
    lease_counter = renewal.key(f"DEMO_ADMISSION#LEASE#{OLD}", "COUNTER") | {
        "entity_type": renewal.s("DEMO_ADMISSION_LEASE_COUNTER"),
        "admission_ends_at": renewal.n(END),
        "reservation_limit": renewal.n(15),
        "used": renewal.n(15),
    }
    day = END - END % 86400
    day_counter = renewal.key(f"DEMO_ADMISSION#DAY#{day}", "COUNTER") | {
        "entity_type": renewal.s("DEMO_ADMISSION_COUNTER"),
        "window_start": renewal.n(day),
        "window_seconds": renewal.n(86400),
        "expires_at": renewal.n(day + 3 * 86400),
        "used": renewal.n(5),
    }
    for item in (lease_counter, day_counter):
        ddb.put_item(TableName=TABLE, Item=item)
    assert renewal.decision(*before, END - 1) is None
    renewal.check_accounting(ddb, TABLE, END, OLD, END)
    after = successor()
    assert renewal.renew(ddb, TABLE, before, after) == "renewed"
    assert renewal.renew(ddb, TABLE, before, after) == "renewed"
    competing = "1749d52a-22f9-4e30-9390-c9edb9ccdb34"
    another = (
        renewal.policy(9, competing, END + renewal.WEEK),
        renewal.consent(9, competing, END + renewal.WEEK, 0),
    )
    assert renewal.renew(ddb, TABLE, before, another) == "competing_renewal"
    assert renewal.snapshot(ddb, TABLE) == after
    assert renewal.decision(*after, END + 2) is None
    for item in (lease_counter, day_counter):
        key = {field: item[field] for field in ("PK", "SK")}
        assert ddb.get_item(TableName=TABLE, Key=key)["Item"] == item


@pytest.mark.parametrize("stop", ["policy", "gate"])
def test_concurrent_owner_stop_wins(ddb, stop):
    before = enrolled(ddb)
    if stop == "policy":
        row = renewal.key(renewal.POLICY) | {
            "schema_version": renewal.n(1),
            "version": renewal.n(9),
            "enabled": {"BOOL": False},
        }
    else:
        row = before[1] | {"status": renewal.s("DISABLED")}
    ddb.put_item(TableName=TABLE, Item=row)
    assert renewal.renew(ddb, TABLE, before, successor()) == "owner_stop"
    assert row in renewal.snapshot(ddb, TABLE)


def test_lost_commit_response_is_reconciled(ddb, monkeypatch):
    before = enrolled(ddb)
    actual_write = ddb.transact_write_items

    def ambiguous(**request: Any):
        actual_write(**request)
        raise BotoCoreError()

    monkeypatch.setattr(ddb, "transact_write_items", ambiguous)
    assert renewal.renew(ddb, TABLE, before, successor()) == "renewed"


def test_failed_write_without_commit_stays_closed_to_retries(ddb, monkeypatch):
    before = enrolled(ddb)

    def offline(**_request: Any):
        raise BotoCoreError()

    monkeypatch.setattr(ddb, "transact_write_items", offline)
    with pytest.raises(renewal.Blocked, match="RENEWAL_WRITE_FAILED_AFTER_READBACK"):
        renewal.renew(ddb, TABLE, before, successor())
    assert renewal.snapshot(ddb, TABLE) == before
    renewal.latch(ddb, TABLE, before[1])
    assert renewal.decision(*renewal.snapshot(ddb, TABLE), END) is None


def test_missing_financial_or_health_signal_blocks_and_latches(ddb, monkeypatch):
    before = enrolled(ddb)
    monkeypatch.setenv("RULE_ARN", "recorded-rule")
    monkeypatch.setenv("TABLE", TABLE)
    monkeypatch.setattr(renewal.time, "time", lambda: END)
    monkeypatch.setattr(renewal.boto3, "client", lambda _name, **_kwargs: ddb)

    def missing(*_args):
        raise renewal.Blocked("PRODUCTION_BUDGET_UNHEALTHY_OR_STALE")

    monkeypatch.setattr(renewal, "check_health", lambda *_args: None)
    monkeypatch.setattr(renewal, "check_budget", missing)
    event = {"source": "aws.events", "resources": ["recorded-rule"], "time": "2026-12-17T20:58:34Z"}
    with pytest.raises(renewal.Blocked, match="PRODUCTION_BUDGET_UNHEALTHY_OR_STALE"):
        renewal.run(event)
    assert renewal.snapshot(ddb, TABLE) == (before[0], before[1] | {"status": renewal.s("BLOCKED")})
    assert renewal.handler(event, None) == {"result": "inactive_or_not_due"}


def test_only_allowlisted_alarm_transition_publishes(monkeypatch):
    sent = []
    monkeypatch.setenv("ALARM_ARNS", "arn:alarm:renewal-missing,arn:alarm:renewal-fault")
    monkeypatch.setenv("TOPIC", "arn:topic:confirmed-operations")
    monkeypatch.setattr(
        relay.boto3,
        "client",
        lambda service: SimpleNamespace(publish=lambda **request: sent.append((service, request))),
    )
    with pytest.raises(ValueError, match="Unexpected renewal alarm"):
        relay.publish_alarm(
            {"alarmArn": "arn:alarm:other", "alarmData": {"state": {"value": "ALARM"}}}
        )
    with pytest.raises(ValueError, match="Unexpected renewal alarm"):
        relay.publish_alarm(
            {"alarmArn": "arn:alarm:renewal-missing", "alarmData": {"state": {"value": "OK"}}}
        )
    assert not sent
    relay.publish_alarm(
        {"alarmArn": "arn:alarm:renewal-missing", "alarmData": {"state": {"value": "ALARM"}}}
    )
    assert len(sent) == 1 and sent[0][0] == "sns"
    assert sent[0][1]["TopicArn"] == "arn:topic:confirmed-operations"


def test_handler_suppresses_provider_details_before_failing(monkeypatch, capsys):
    def fail(_event):
        raise ValueError("private provider data")

    def exit_with_alarm(code):
        raise SystemExit(code)

    monkeypatch.setattr(renewal, "run", fail)
    monkeypatch.setattr(renewal.os, "_exit", exit_with_alarm)
    assert renewal.handler({"mode": "verify"}, None) == {
        "result": "unqualified",
        "reason": "RENEWAL_EXECUTION_UNAVAILABLE",
    }
    with pytest.raises(SystemExit) as stopped:
        renewal.handler({}, None)
    assert stopped.value.code == 1
    assert "private provider data" not in capsys.readouterr().out
