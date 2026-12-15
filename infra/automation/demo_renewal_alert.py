"""Relay only renewal stack alarms to the existing operational inbox."""

import os

import boto3


def publish_alarm(event):
    arn = event.get("alarmArn")
    data = event.get("alarmData", {})
    if (
        arn not in os.environ["ALARM_ARNS"].split(",")
        or data.get("state", {}).get("value") != "ALARM"
    ):
        raise ValueError("Unexpected renewal alarm event")
    name = arn.rsplit(":", 1)[-1]
    boto3.client("sns").publish(
        TopicArn=os.environ["TOPIC"],
        Subject=f"HireFlux Demo renewal requires attention: {name}",
        Message=(
            "Check the HireFlux renewal function logs and strongly read the production admission and "
            "owner authorization records. The current finite lease deadline still controls issuance. "
            "Investigate the failed or missing scheduled run before rearming."
        ),
    )


def handler(event, _context):
    try:
        publish_alarm(event)
    except Exception:
        print("RENEWAL_ALERT_DELIVERY_UNAVAILABLE", flush=True)
        os._exit(1)
