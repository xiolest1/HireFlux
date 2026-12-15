"""Bound public Cognito signup and mail requests at the provider trigger."""

from datetime import datetime, timezone
from hashlib import sha256
import os
from uuid import UUID

import boto3
from botocore.config import Config

DAY = 86400
COGNITO_RESET = 9 * 3600
RETENTION = 2 * DAY
PREFIX = "PERSONAL_ADMISSION#"
LIMITS = {
    "production": {
        "signup": 8,
        "confirmation": 8,
        "resend": 6,
        "recovery": 12,
        "other": 4,
    },
    "staging": {"signup": 2, "confirmation": 2, "resend": 2, "recovery": 4, "other": 2},
}
SOURCES = {
    "PreSignUp_SignUp": "signup",
    "CustomMessage_SignUp": "confirmation",
    "CustomMessage_ResendCode": "resend",
    "CustomMessage_ForgotPassword": "recovery",
    "CustomMessage_AdminCreateUser": "other",
    "CustomMessage_UpdateUserAttribute": "other",
    "CustomMessage_VerifyUserAttribute": "other",
    "CustomMessage_Authentication": "other",
}
ADMIN = {"PreSignUp_AdminCreateUser", "CustomMessage_AdminCreateUser"}
CONFIG = Config(connect_timeout=1, read_timeout=1, retries={"total_max_attempts": 1})
MESSAGE = (
    "Account email or registration is temporarily unavailable. Please try again later."
)


class AdmissionPaused(Exception):
    """Safe, uniform message for a request the provider must stop."""


def budget_start(stamp):
    return ((stamp - COGNITO_RESET) // DAY) * DAY + COGNITO_RESET


def recipient(event):
    attributes = event.get("request", {}).get("userAttributes", {})
    # Cognito's opaque subject is preferred. Never use an email address, app
    # client metadata, a password, or a confirmation/reset code in the counter.
    for value in (attributes.get("sub"), event.get("userName")):
        if isinstance(value, str):
            try:
                subject = str(UUID(value))
            except ValueError:
                continue
            return sha256(f"{event['userPoolId']}:{subject}".encode()).hexdigest()
    return None


def update(table, partition, remaining, expiry):
    return {
        "Update": {
            "TableName": table,
            "Key": {"PK": {"S": partition}, "SK": {"S": "COUNTER"}},
            "ConditionExpression": "attribute_not_exists(#used) OR (#used < :limit AND #expiry = :expiry)",
            "UpdateExpression": "SET #used = if_not_exists(#used, :zero) + :one, #expiry = :expiry",
            "ExpressionAttributeNames": {"#used": "used", "#expiry": "expires_at"},
            "ExpressionAttributeValues": {
                ":zero": {"N": "0"},
                ":one": {"N": "1"},
                ":limit": {"N": str(remaining)},
                ":expiry": {"N": str(expiry)},
            },
        }
    }


def take(event, ddb, settings, stamp):
    source = event["triggerSource"]
    if event["userPoolId"] != settings["POOL_ID"]:
        raise AdmissionPaused(MESSAGE)
    if (
        source not in ADMIN
        and event.get("callerContext", {}).get("clientId") != settings["CLIENT_ID"]
    ):
        raise AdmissionPaused(MESSAGE)
    if source == "PreSignUp_AdminCreateUser":
        return
    if source == "PreSignUp_SignUp" and settings["STAGE"] == "staging":
        email = event.get("request", {}).get("userAttributes", {}).get("email", "")
        if (
            not isinstance(email, str)
            or sha256(email.strip().casefold().encode()).hexdigest()
            != settings["STAGING_FIXTURE"]
        ):
            raise AdmissionPaused(MESSAGE)
    group = SOURCES.get(source)
    if group is None:
        raise AdmissionPaused(MESSAGE)
    start = budget_start(stamp)
    expiry = start + DAY + RETENTION
    prefix = f"{PREFIX}{start}#{group}"
    actions = [
        update(settings["TABLE"], prefix, LIMITS[settings["STAGE"]][group], expiry)
    ]
    subject = recipient(event) if group != "signup" else None
    if subject:
        actions.append(update(settings["TABLE"], f"{prefix}#{subject}", 2, expiry))
    ddb.transact_write_items(TransactItems=actions)


def handler(event, _context):
    try:
        client = boto3.client("dynamodb", config=CONFIG)
        take(event, client, os.environ, int(datetime.now(timezone.utc).timestamp()))
    except Exception:
        # Cognito stops the operation when the Lambda reports a function error.
        # The stack suppresses Lambda application-error logs. Only this public
        # message is returned, without the input, provider error or trace.
        raise AdmissionPaused(MESSAGE) from None
    # Returning the original event keeps Cognito's default email formatting.
    return event
