"""Owner commands for the isolated production Demo renewal stack."""

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import re
import subprocess
from tempfile import TemporaryDirectory
import time

from demo_renewal import CONSENT, POLICY, compare, consent, decision, key, n, policy, s

STACK = "hireflux-production-demo-renewal"


class Operator:
    def __init__(self, profile, account):
        self.command = [
            "aws",
            "--profile",
            profile,
            "--region",
            "us-east-1",
            "--no-cli-pager",
            "--output",
            "json",
        ]
        actor = self.aws("sts", "get-caller-identity")
        if actor["Account"] != account:
            raise ValueError("Unexpected AWS account")
        stack = self.aws("cloudformation", "describe-stacks", "--stack-name", STACK)[
            "Stacks"
        ][0]
        if not stack["StackId"].startswith(
            f"arn:aws:cloudformation:us-east-1:{account}:stack/{STACK}/"
        ):
            raise ValueError("Unexpected renewal stack")
        outputs = {item["OutputKey"]: item["OutputValue"] for item in stack["Outputs"]}
        self.table = outputs["BoundProductionTableName"]
        if not re.fullmatch(
            r"hireflux-production-WorkspaceTable[A-Za-z0-9-]+", self.table
        ):
            raise ValueError("Unexpected production table name")
        self.function = outputs["RenewalFunction"]

    def aws(self, service, action, *arguments):
        run = subprocess.run(
            [*self.command, service, action, *arguments],
            capture_output=True,
            text=True,
            timeout=30,
        )
        if run.returncode != 0:
            code = re.search(r"\(([A-Za-z]+Exception)\)", run.stderr)
            raise RuntimeError(code[1] if code else f"{service} {action} failed")
        return json.loads(run.stdout or "{}")

    def dynamo(self, action, payload):
        with TemporaryDirectory() as folder:
            path = Path(folder) / "request.json"
            path.write_text(json.dumps(payload), encoding="utf-8")
            return self.aws("dynamodb", action, "--cli-input-json", f"file://{path}")

    def snapshot(self):
        result = self.dynamo(
            "transact-get-items",
            {
                "TransactItems": [
                    {"Get": {"TableName": self.table, "Key": key(pk)}}
                    for pk in (POLICY, CONSENT)
                ],
            },
        )
        return tuple(row.get("Item", {}) for row in result["Responses"])

    def replace(self, old, desired):
        if old:
            fields = [field for field in old if field not in ("PK", "SK")]
            condition = compare(old, fields)
        else:
            condition = {
                "ConditionExpression": "attribute_not_exists(#pk)",
                "ExpressionAttributeNames": {"#pk": "PK"},
            }
        return {"Put": {"TableName": self.table, "Item": desired} | condition}

    def write(self, *items):
        self.dynamo("transact-write-items", {"TransactItems": items})

    def verify_signals(self, version):
        with TemporaryDirectory() as folder:
            response = Path(folder) / "result.json"
            result = self.aws(
                "lambda",
                "invoke",
                "--function-name",
                self.function,
                "--cli-binary-format",
                "raw-in-base64-out",
                "--payload",
                '{"mode":"verify"}',
                str(response),
            )
            body = json.loads(response.read_text(encoding="utf-8"))
        if result.get("FunctionError") or body != {
            "result": "read_only_verified",
            "policy_version": version,
        }:
            raise RuntimeError("Live execution-role preflight failed")

    def arm(self, not_before):
        row, prior = self.snapshot()
        version, lease, end = (
            int(row["version"]["N"]),
            row["lease_id"]["S"],
            int(row["admission_ends_at"]["N"]),
        )
        if prior.get("status") == s("ARMED"):
            raise ValueError("An authorized lease is already enrolled")
        desired = consent(version, lease, end, not_before)
        decision(row, desired, int(time.time()))
        self.verify_signals(version)
        fields = [field for field in row if field not in ("PK", "SK")]
        condition = compare(row, fields)
        condition["ExpressionAttributeNames"].update(
            {"#expiry": "expires_at", "#ttl": "ttl"}
        )
        condition["ConditionExpression"] += (
            " AND attribute_not_exists(#expiry) AND attribute_not_exists(#ttl)"
        )
        self.write(
            {
                "ConditionCheck": {"TableName": self.table, "Key": key(POLICY)}
                | condition
            },
            self.replace(prior, desired),
        )
        if self.snapshot() != (row, desired):
            raise RuntimeError("Arming requires readback reconciliation")

    def stop(self, close):
        for _ in range(3):
            row, prior = self.snapshot()
            off = row.get("enabled") == {"BOOL": False}
            desired = (
                prior | {"status": s("DISABLED")}
                if prior
                else key(CONSENT) | {"status": s("DISABLED")}
            )
            items = [self.replace(prior, desired)]
            if close and not off:
                version, lease, end = (
                    int(row["version"]["N"]),
                    row["lease_id"]["S"],
                    int(row["admission_ends_at"]["N"]),
                )
                if row != policy(version, lease, end):
                    raise ValueError("Unrecognized admission policy")
                closed = key(POLICY) | {
                    "entity_type": s("DEMO_ISSUANCE_POLICY"),
                    "schema_version": n(1),
                    "version": n(version + 1),
                    "enabled": {"BOOL": False},
                    "daily_limit": n(1),
                    "minute_limit": n(1),
                }
                items.append(self.replace(row, closed))
            try:
                self.write(*items)
            except RuntimeError as exc:
                if str(exc) != "TransactionCanceledException":
                    raise
                continue
            actual, gate = self.snapshot()
            if gate["status"] == s("DISABLED") and (
                not close or actual["enabled"] == {"BOOL": False}
            ):
                return
            raise RuntimeError("Owner stop needs readback reconciliation")
        raise RuntimeError("Control record changed repeatedly")

    def status(self):
        row, gate = self.snapshot()
        end = int(row.get("admission_ends_at", {"N": "0"})["N"])
        if row.get("enabled") == {"BOOL": False}:
            state = "OFF"
        else:
            state = "LEASE_IN_FORCE" if time.time() < end else "EXPIRED"
        remaining = None
        if state == "LEASE_IN_FORCE":
            stamp = int(time.time())
            lease = row["lease_id"]["S"]
            partitions = {
                "lease": (f"DEMO_ADMISSION#LEASE#{lease}", "reservation_limit"),
                "utc_day": (
                    f"DEMO_ADMISSION#DAY#{stamp - stamp % 86400}",
                    "daily_limit",
                ),
                "minute": (
                    f"DEMO_ADMISSION#MINUTE#{stamp - stamp % 60}",
                    "minute_limit",
                ),
            }
            remaining = {}
            for period, (partition, field) in partitions.items():
                counter = self.dynamo(
                    "get-item",
                    {
                        "TableName": self.table,
                        "Key": key(partition, "COUNTER"),
                        "ConsistentRead": True,
                    },
                )
                used = int(counter.get("Item", {}).get("used", {"N": "0"})["N"])
                remaining[period] = max(0, int(row[field]["N"]) - used)
            if 0 in remaining.values():
                state = "CAPACITY_PAUSED"
        return {
            "admission": state,
            "policy_version": row.get("version", {}).get("N"),
            "lease_id": row.get("lease_id", {}).get("S"),
            "expires_at": datetime.fromtimestamp(end, timezone.utc).isoformat()
            if end
            else None,
            "automation": gate.get("status", {}).get("S", "DISARMED"),
            "remaining": remaining,
        }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["status", "arm", "disable", "close"])
    parser.add_argument("--account", required=True)
    parser.add_argument("--profile", default="hireflux-operator")
    parser.add_argument(
        "--not-before",
        type=int,
        default=0,
        help="UTC epoch-second owner cutoff for arm",
    )
    args = parser.parse_args()
    try:
        operator = Operator(args.profile, args.account)
        if args.action == "arm":
            operator.arm(args.not_before)
        elif args.action in ("disable", "close"):
            operator.stop(args.action == "close")
        print(json.dumps(operator.status()))
    except (
        RuntimeError,
        ValueError,
        KeyError,
        OSError,
        subprocess.TimeoutExpired,
    ) as exc:
        parser.exit(
            1,
            f"Operation stopped: {type(exc).__name__}. Inspect the live state before retrying.\n",
        )


if __name__ == "__main__":
    main()
