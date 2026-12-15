"""Verify the provider-side registration and mail limits on isolated DynamoDB."""

import importlib.util
from datetime import UTC, datetime
from hashlib import sha256
from pathlib import Path
from uuid import UUID

import boto3
import pytest
from botocore.exceptions import ClientError
from moto import mock_aws

path = Path(__file__).resolve().parents[3] / "infra" / "automation" / "account_admission.py"
spec = importlib.util.spec_from_file_location("account_admission_guard", path)
assert spec is not None and spec.loader is not None
guard = importlib.util.module_from_spec(spec)
spec.loader.exec_module(guard)

STAMP = int(datetime(2026, 12, 15, 9, 0, tzinfo=UTC).timestamp())
TABLE = "registration-meter-fixture"
SETTINGS = {
    "TABLE": TABLE,
    "STAGE": "production",
    "POOL_ID": "expected-pool",
    "CLIENT_ID": "expected-client",
}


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


def event(source, number=1):
    return {
        "triggerSource": source,
        "userPoolId": "expected-pool",
        "callerContext": {"clientId": "expected-client"},
        "userName": str(UUID(int=number)),
        "request": {
            "userAttributes": {"sub": str(UUID(int=number)), "email": "fixture@example.invalid"}
        },
        "response": {},
    }


def use(ddb, source, number=1, stamp=STAMP, settings=SETTINGS):
    guard.take(event(source, number), ddb, settings, stamp)


def consumed(ddb, group):
    row = ddb.get_item(
        TableName=TABLE,
        Key={"PK": {"S": f"PERSONAL_ADMISSION#{STAMP}#{group}"}, "SK": {"S": "COUNTER"}},
    )["Item"]
    return int(row["used"]["N"]), int(row["expires_at"]["N"])


def test_default_email_budget_has_account_headroom():
    total = sum(sum(limits.values()) - limits["signup"] for limits in guard.LIMITS.values())
    assert total == 40
    assert guard.budget_start(STAMP) == STAMP
    assert guard.budget_start(STAMP - 1) == STAMP - 86400


def test_resend_flood_does_not_consume_confirmation_or_recovery(ddb):
    for number in range(1, 7):
        use(ddb, "CustomMessage_ResendCode", number)
    with pytest.raises(ClientError):
        use(ddb, "CustomMessage_ResendCode", 7)
    use(ddb, "PreSignUp_SignUp", 8)
    use(ddb, "CustomMessage_SignUp", 8)
    use(ddb, "CustomMessage_ForgotPassword", 9)
    assert consumed(ddb, "resend") == (6, STAMP + 3 * 86400)
    assert consumed(ddb, "confirmation")[0] == consumed(ddb, "recovery")[0] == 1


def test_per_recipient_recovery_denial_rolls_back_aggregate(ddb):
    use(ddb, "CustomMessage_ForgotPassword")
    use(ddb, "CustomMessage_ForgotPassword")
    with pytest.raises(ClientError):
        use(ddb, "CustomMessage_ForgotPassword")
    assert consumed(ddb, "recovery")[0] == 2
    use(ddb, "CustomMessage_ForgotPassword", 2)
    assert consumed(ddb, "recovery")[0] == 3


def test_pre_signup_limits_and_daily_reset(ddb):
    for number in range(1, 9):
        use(ddb, "PreSignUp_SignUp", number)
    with pytest.raises(ClientError):
        use(ddb, "PreSignUp_SignUp", 9)
    use(ddb, "PreSignUp_SignUp", 9, stamp=STAMP + 86400)
    assert consumed(ddb, "signup")[0] == 8


def test_staging_allows_only_owner_fixture_email_and_keeps_recovery(ddb):
    stage = SETTINGS | {
        "STAGE": "staging",
        "STAGING_FIXTURE": sha256(b"fixture@example.invalid").hexdigest(),
    }
    unapproved = event("PreSignUp_SignUp")
    unapproved["request"]["userAttributes"]["email"] = "another@example.invalid"
    with pytest.raises(guard.AdmissionPaused):
        guard.take(unapproved, ddb, stage, STAMP)
    use(ddb, "PreSignUp_SignUp", settings=stage)
    use(ddb, "CustomMessage_ForgotPassword", settings=stage)
    assert consumed(ddb, "signup")[0] == consumed(ddb, "recovery")[0] == 1


def test_untrusted_client_pool_or_action_cannot_use_capacity(ddb):
    for update_data in (
        {"callerContext": {"clientId": "another-client"}},
        {"userPoolId": "another-pool"},
        {"triggerSource": "UnknownTrigger"},
    ):
        with pytest.raises(guard.AdmissionPaused, match="temporarily unavailable"):
            guard.take(event("CustomMessage_ForgotPassword") | update_data, ddb, SETTINGS, STAMP)


def test_provider_errors_are_replaced_by_safe_rejection(monkeypatch):
    def fail(*_args, **_kwargs):
        raise OSError("fake sensitive error")

    monkeypatch.setattr(guard.boto3, "client", fail)
    with pytest.raises(guard.AdmissionPaused, match="temporarily unavailable") as caught:
        guard.handler(event("CustomMessage_ForgotPassword"), None)
    assert "fake sensitive error" not in str(caught.value)
