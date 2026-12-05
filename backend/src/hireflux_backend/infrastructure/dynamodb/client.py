from typing import Any

import boto3
from botocore.config import Config

from hireflux_backend.config import Settings


def build_dynamodb_client(settings: Settings, *, reservation_only: bool = False) -> Any:
    arguments: dict[str, Any] = {"region_name": settings.aws_region}
    if reservation_only:
        # Reconciliation uses the durable key. Do not send a stale lease timestamp on retry.
        arguments["config"] = Config(
            connect_timeout=2, read_timeout=2, retries={"mode": "standard", "total_max_attempts": 1}
        )
    if settings.dynamodb_endpoint_url is not None:
        arguments.update(
            {
                "endpoint_url": settings.dynamodb_endpoint_url,
                "aws_access_key_id": settings.aws_access_key_id.get_secret_value()
                if settings.aws_access_key_id
                else None,
                "aws_secret_access_key": settings.aws_secret_access_key.get_secret_value()
                if settings.aws_secret_access_key
                else None,
            }
        )
    return boto3.client("dynamodb", **arguments)
