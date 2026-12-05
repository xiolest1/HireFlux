"""Finite, server-owned Demo issuance policy; independent of token admission."""

from dataclasses import dataclass
from datetime import UTC, datetime
from decimal import Decimal
from uuid import UUID

from hireflux_backend.application.errors import (
    DemoAdmissionUnavailableError,
    DemoIssuancePausedError,
    DemoQuotaExhaustedError,
)

DEFAULT_DAILY_LIMIT = 10
DEFAULT_MINUTE_LIMIT = 2
COUNTER_RETENTION_SECONDS = 172_800
IDEMPOTENCY_RETENTION_SECONDS = 86_400
ADMISSION_MARGIN_SECONDS = 5
MAX_LEASE_SECONDS = 7 * 86_400
MAX_LEASE_RESERVATIONS = 1_000
_POLICY_FIELDS = {"schema_version", "enabled", "version", "daily_limit", "minute_limit"}
_LEASE_FIELDS = {"lease_id", "admission_ends_at", "reservation_limit"}


def integer(value: object, minimum: int, maximum: int) -> int:
    if isinstance(value, bool) or not isinstance(value, (int, Decimal)):
        raise DemoAdmissionUnavailableError()
    if isinstance(value, Decimal) and not value.is_finite():
        raise DemoAdmissionUnavailableError()
    if value != int(value) or not minimum <= value <= maximum:
        raise DemoAdmissionUnavailableError()
    return int(value)


@dataclass(frozen=True, slots=True)
class DemoAdmissionLease:
    lease_id: str
    admission_ends_at: int
    reservation_limit: int

    @classmethod
    def from_record(cls, record: dict[str, object]) -> "DemoAdmissionLease":
        lease_id = record.get("lease_id")
        if not isinstance(lease_id, str):
            raise DemoAdmissionUnavailableError()
        try:
            identifier = UUID(lease_id)
        except ValueError as error:
            raise DemoAdmissionUnavailableError() from error
        if identifier.version != 4 or str(identifier) != lease_id:
            raise DemoAdmissionUnavailableError()
        return cls(
            lease_id=lease_id,
            admission_ends_at=integer(record.get("admission_ends_at"), 1, 253_402_300_799),
            reservation_limit=integer(record.get("reservation_limit"), 1, MAX_LEASE_RESERVATIONS),
        )


@dataclass(frozen=True, slots=True)
class DemoIssuancePolicy:
    enabled: bool
    version: int
    daily_limit: int = DEFAULT_DAILY_LIMIT
    minute_limit: int = DEFAULT_MINUTE_LIMIT
    local_default: bool = False
    schema_version: int = 1
    lease: DemoAdmissionLease | None = None

    def __post_init__(self) -> None:
        if type(self.enabled) is not bool or type(self.local_default) is not bool:
            raise DemoAdmissionUnavailableError()
        integer(self.version, 1, 2_147_483_647)
        integer(self.daily_limit, 1, 1_000)
        integer(self.minute_limit, 1, 60)

    @classmethod
    def from_record(cls, record: dict[str, object]) -> "DemoIssuancePolicy":
        schema = integer(record.get("schema_version"), 1, 2)
        enabled = record.get("enabled")
        if type(enabled) is not bool:
            raise DemoAdmissionUnavailableError()
        needs_lease = schema == 2 and enabled
        if record.keys() != (_POLICY_FIELDS | _LEASE_FIELDS if needs_lease else _POLICY_FIELDS):
            raise DemoAdmissionUnavailableError()
        return cls(
            enabled=enabled,
            version=integer(record.get("version"), 1, 2_147_483_647),
            daily_limit=integer(record.get("daily_limit"), 1, 1_000),
            minute_limit=integer(record.get("minute_limit"), 1, 60),
            schema_version=schema,
            lease=DemoAdmissionLease.from_record(record) if needs_lease else None,
        )


@dataclass(frozen=True, slots=True)
class DemoAdmission:
    policy: DemoIssuancePolicy
    day_start: int
    minute_start: int
    now: int
    observed_at: datetime

    def require_capacity(self, day_used: int, minute_used: int) -> None:
        wait = 0
        if day_used >= self.policy.daily_limit:
            wait = self.day_start + 86_400 - self.now
        if minute_used >= self.policy.minute_limit:
            wait = max(wait, self.minute_start + 60 - self.now)
        if wait:
            raise DemoQuotaExhaustedError(wait)

    @classmethod
    def at(cls, policy: DemoIssuancePolicy, now: datetime) -> "DemoAdmission":
        now = now.astimezone(UTC)
        timestamp = int(now.timestamp())
        if not policy.enabled:
            raise DemoIssuancePausedError()
        if policy.lease is not None:
            deadline = policy.lease.admission_ends_at
            if deadline > timestamp + MAX_LEASE_SECONDS:
                raise DemoAdmissionUnavailableError()
            if deadline <= timestamp + ADMISSION_MARGIN_SECONDS:
                raise DemoIssuancePausedError()
        return cls(
            policy, timestamp - timestamp % 86_400, timestamp - timestamp % 60, timestamp, now
        )

    def resample(self, now: datetime) -> "DemoAdmission":
        if now < self.observed_at:
            raise DemoAdmissionUnavailableError()
        return self.at(self.policy, now)
