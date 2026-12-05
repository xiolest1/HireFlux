"""Run ONLY inside the isolated Linux artifact-validation container."""

from __future__ import annotations

import base64
import importlib
import importlib.metadata
import io
import json
import logging
import os
import platform
import socket
import sys
import time
import zipfile
from datetime import UTC, datetime, timedelta
from pathlib import Path
from types import SimpleNamespace
from typing import Any

PACKAGE = Path("/tmp/hireflux-package")
NETWORK_ATTEMPTS: list[str] = []


def event(path: str = "/health", method: str = "GET", **overrides: Any) -> dict[str, Any]:
    fixture: dict[str, Any] = {
        "version": "2.0",
        "routeKey": "$default",
        "rawPath": path,
        "rawQueryString": "",
        "headers": {
            "host": "artifact.example.invalid",
            "x-forwarded-proto": "https",
            "x-request-id": "artifact-request-1",
            "origin": "https://demo.example.invalid",
        },
        "requestContext": {
            "accountId": "000000000000",
            "apiId": "fixture",
            "domainName": "example.invalid",
            "domainPrefix": "fixture",
            "requestId": "gateway-request-1",
            "routeKey": "$default",
            "stage": "$default",
            "time": "06/Oct/2026:00:00:00 +0000",
            "timeEpoch": 1791244800000,
            "http": {
                "method": method,
                "path": path,
                "protocol": "HTTP/1.1",
                "sourceIp": "192.0.2.1",
                "userAgent": "artifact-probe",
            },
        },
        "body": None,
        "isBase64Encoded": False,
    }
    fixture.update(overrides)
    return fixture


def configure() -> None:
    for name in list(os.environ):
        if name.startswith("AWS_") or name in {
            "DYNAMODB_ENDPOINT_URL",
            "PYTHONPATH",
            "CURSOR_SIGNING_KEY",
            "DEMO_SESSION_SIGNING_KEY",
            "AUTH_CAPABILITIES",
            "COGNITO_USER_POOL_ID",
            "COGNITO_APP_CLIENT_ID",
            "COGNITO_DOMAIN",
            "COGNITO_SELF_REGISTRATION_ENABLED",
            "PERSISTENT_ACCOUNT_MANAGEMENT_ENABLED",
        }:
            os.environ.pop(name)
    os.environ.update(
        {
            "ENVIRONMENT": "staging",
            "AUTH_MODE": "demo",
            "AWS_REGION": "us-east-1",
            "AWS_DEFAULT_REGION": "us-east-1",
            "DYNAMODB_TABLE_NAME": "ArtifactOnlyFixture",
            "CORS_ALLOWED_ORIGINS": "https://demo.example.invalid",
            "LAMBDA_CORS_POLICY": json.dumps(
                {
                    "allow_methods": ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
                    "allow_headers": [
                        "Accept",
                        "Authorization",
                        "Content-Type",
                        "Idempotency-Key",
                        "X-Request-ID",
                    ],
                    "expose_headers": ["X-Request-ID", "Content-Disposition"],
                    "allow_credentials": False,
                }
            ),
            "CURSOR_SIGNING_SECRET_ARN": (
                "arn:aws:secretsmanager:us-east-1:000000000000:secret:artifact-cursor-Ab1234"
            ),
            "DEMO_SESSION_SIGNING_SECRET_ARN": (
                "arn:aws:secretsmanager:us-east-1:000000000000:secret:artifact-demo-Cd5678"
            ),
            "AWS_EXECUTION_ENV": "AWS_Lambda_python3.14",
            "AWS_LAMBDA_FUNCTION_NAME": "artifact-only-fixture",
            "AWS_EC2_METADATA_DISABLED": "true",
            "AWS_CONFIG_FILE": "/tmp/no-aws-config",
            "AWS_SHARED_CREDENTIALS_FILE": "/tmp/no-aws-credentials",
        }
    )


def block_network() -> None:
    original_connect = socket.socket.connect
    original_connect_ex = socket.socket.connect_ex

    def connect(connection: socket.socket, address: Any) -> Any:
        if connection.family in {socket.AF_INET, socket.AF_INET6}:
            NETWORK_ATTEMPTS.append("connect")
            raise AssertionError("Network access is forbidden in artifact validation.")
        return original_connect(connection, address)

    def connect_ex(connection: socket.socket, address: Any) -> Any:
        if connection.family in {socket.AF_INET, socket.AF_INET6}:
            NETWORK_ATTEMPTS.append("connect_ex")
            raise AssertionError("Network access is forbidden in artifact validation.")
        return original_connect_ex(connection, address)

    def resolve(*args: Any, **kwargs: Any) -> Any:
        NETWORK_ATTEMPTS.append("dns")
        raise AssertionError("DNS access is forbidden in artifact validation.")

    socket.socket.connect = connect  # type: ignore[method-assign]
    socket.socket.connect_ex = connect_ex  # type: ignore[method-assign]
    socket.getaddrinfo = resolve


def qualify_shared_production(
    factory: Any, settings_module: Any, secrets: Any, provider: Any, key: Any
) -> dict[str, Any]:
    """Exercise the packaged production path with inert service boundaries only."""
    import jwt
    from botocore.exceptions import ClientError
    from mangum import Mangum

    from hireflux_backend.auth.cognito import CognitoVerifier
    from hireflux_backend.domain.enums import UserRole
    from hireflux_backend.domain.models import IdentityKind, UserProfile
    from hireflux_backend.domain.workspace import (
        DurableWorkspace,
        DurableWorkspaceState,
        default_workspace_settings,
    )
    from hireflux_backend.infrastructure.dynamodb.mapping import (
        deserialize_item,
        profile_to_item,
        serialize_item,
        user_partition,
    )
    from hireflux_backend.infrastructure.dynamodb.resource_mapping import settings_to_item
    from hireflux_backend.infrastructure.dynamodb.workspace_bootstrap_repository import (
        workspace_to_item,
    )

    observed = []
    for capabilities in ("cognito", "demo,cognito"):
        configure()
        os.environ.update(
            {
                "ENVIRONMENT": "production",
                "AUTH_MODE": "cognito",
                "AUTH_CAPABILITIES": capabilities,
                "COGNITO_USER_POOL_ID": "us-east-1_PRODUCTIONFIXTURE",
                "COGNITO_APP_CLIENT_ID": "productionfixtureclient",
                "COGNITO_DOMAIN": "https://production-fixture.auth.us-east-1.amazoncognito.com",
                "COGNITO_SELF_REGISTRATION_ENABLED": "false",
            }
        )
        if capabilities == "demo,cognito":
            for name in ("COGNITO_USER_POOL_ID", "COGNITO_APP_CLIENT_ID", "COGNITO_DOMAIN"):
                original = os.environ.pop(name)
                try:
                    settings_module.get_lambda_settings(secrets_client=secrets)
                except RuntimeError:
                    pass
                else:
                    raise AssertionError("A required production provider field was omitted.")
                finally:
                    os.environ[name] = original
        secrets.calls = []
        configured = settings_module.get_lambda_settings(secrets_client=secrets)
        assert len(secrets.calls) == 2, "Production did not resolve both signing secrets."
        assert (
            configured.environment.value == "production" and configured.auth_mode.value == "cognito"
        )
        assert configured.demo_session_ttl_hours == 24
        assert configured.dynamodb_table_name == "ArtifactOnlyFixture"
        assert configured.aws_region == "us-east-1" and configured.dynamodb_endpoint_url is None
        assert configured.aws_access_key_id is None and configured.aws_secret_access_key is None
        assert not configured.cognito_self_registration_enabled

        subject = "Probe-Opaque-Subject"
        demo_subject = "00000000-0000-4000-8000-000000000077"
        stamp = datetime.now(UTC).replace(microsecond=0)
        expiry = stamp + timedelta(hours=24)
        personal_profile = UserProfile(
            subject,
            "Packaged Personal Fixture",
            "personal@example.invalid",
            UserRole.STANDARD_USER,
            stamp,
            None,
        )
        demo_profile = UserProfile(
            demo_subject,
            "Demo Workspace",
            "demo@example.invalid",
            UserRole.STANDARD_USER,
            stamp,
            None,
            int(expiry.timestamp()),
        )
        owner_records = [
            profile_to_item(personal_profile),
            settings_to_item(default_workspace_settings(subject, stamp)),
            workspace_to_item(
                DurableWorkspace(
                    subject,
                    IdentityKind.PERSISTENT,
                    DurableWorkspaceState.ACTIVE,
                    1,
                    stamp,
                    stamp,
                    application_manifest_version=1,
                )
            ),
        ]

        class SyntheticDynamo:
            def __init__(
                self, personal: Any, demo: Any, owner: str, records: list[dict[str, Any]]
            ) -> None:
                self.calls: list[str] = []
                self.policy_reads = 0
                self.policy_unavailable = False
                self.personal = personal
                self.demo = demo
                self.owner = owner
                self.records = records

            def get_item(self, **arguments: Any) -> dict[str, Any]:
                assert arguments["TableName"] == "ArtifactOnlyFixture"
                lookup = deserialize_item(arguments["Key"])
                self.calls.append("get")
                if lookup["PK"] == "DEMO_ADMISSION#CONTROL":
                    self.policy_reads += 1
                    if self.policy_unavailable:
                        raise ClientError(
                            {
                                "Error": {
                                    "Code": "InternalServerError",
                                    "Message": "synthetic-private-control-failure",
                                }
                            },
                            "GetItem",
                        )
                    return {"ResponseMetadata": {"HTTPStatusCode": 200}}
                if lookup["PK"].startswith("DEMO_IDEMPOTENCY#"):
                    return {"ResponseMetadata": {"HTTPStatusCode": 200}}
                assert lookup["SK"] == "PROFILE"
                profile = self.personal if lookup["PK"] == user_partition(self.owner) else self.demo
                assert lookup["PK"] == user_partition(profile.user_id)
                return {
                    "Item": serialize_item(profile_to_item(profile)),
                    "ResponseMetadata": {"HTTPStatusCode": 200},
                }

            def query(self, **arguments: Any) -> dict[str, Any]:
                assert arguments["TableName"] == "ArtifactOnlyFixture"
                assert arguments["ConsistentRead"] is True and "IndexName" not in arguments
                assert deserialize_item(arguments["ExpressionAttributeValues"])[
                    ":pk"
                ] == user_partition(self.owner)
                self.calls.append("query")
                return {"Items": [serialize_item(item) for item in self.records]}

        database = SyntheticDynamo(personal_profile, demo_profile, subject, owner_records)
        app = factory.create_app(
            configured,
            dynamodb_client=database,
            cognito_authentication=CognitoVerifier(configured, transport=provider),
            cors_policy=settings_module.get_lambda_cors_policy(),
        )
        assert not database.calls, "Startup accessed the Demo operational store."
        handler = Mangum(app, lifespan="off")
        context = SimpleNamespace(get_remaining_time_in_millis=lambda: 15_000)
        public = handler(event("/api/v1/auth/config"), context)
        metadata = json.loads(public["body"])
        assert public["statusCode"] == 200 and metadata["environment"] == "production"
        assert public["headers"]["cache-control"] == "no-store"
        assert metadata["cognito"]["self_registration_enabled"] is False
        assert metadata["capabilities"] == capabilities.split(",")
        assert not database.calls, "Public config accessed operational policy."
        invitation = event("/api/v1/demo-sessions", "POST")
        invitation["headers"]["idempotency-key"] = "packaged-probe-idempotency-key"
        paused = handler(invitation, context)
        assert paused["headers"]["cache-control"] == "no-store"
        if capabilities == "cognito":
            assert paused["statusCode"] == 503 and not database.calls
        else:
            assert paused["statusCode"] == 429
            assert json.loads(paused["body"])["error"]["code"] == "DEMO_ISSUANCE_PAUSED"
            assert database.policy_reads == 1
            database.policy_unavailable = True
            unavailable = handler(invitation, context)
            assert unavailable["statusCode"] == 503
            assert json.loads(unavailable["body"])["error"]["code"] == "DEMO_ADMISSION_UNAVAILABLE"
            assert "synthetic-private-control-failure" not in unavailable["body"]
        before = database.policy_reads
        current = int(stamp.timestamp())
        access = jwt.encode(
            {
                "iss": configured.cognito_issuer,
                "client_id": configured.cognito_app_client_id,
                "token_use": "access",
                "sub": subject,
                "username": "packaged-personal",
                "iat": current,
                "auth_time": current,
                "exp": current + 3600,
                "scope": "openid email profile",
            },
            key,
            algorithm="RS256",
            headers={"kid": "probe-key"},
        )
        personal_request = event("/api/v1/me")
        personal_request["headers"]["authorization"] = "Bearer " + access
        personal = handler(personal_request, context)
        assert personal["statusCode"] == 200 and json.loads(personal["body"])["user_id"] == subject
        assert personal["headers"]["cache-control"] == "no-store"
        assert database.policy_reads == before
        if capabilities == "demo,cognito":
            token = app.state.demo_session_codec.issue(
                workspace_id=demo_subject, issued_at=stamp, expires_at=expiry
            )
            demo_request = event("/api/v1/me")
            demo_request["headers"]["authorization"] = "Bearer " + token
            existing_demo = handler(demo_request, context)
            assert existing_demo["statusCode"] == 200
            assert existing_demo["headers"]["cache-control"] == "no-store"
            assert json.loads(existing_demo["body"])["user_id"] == demo_subject
            assert database.policy_reads == before
            old_token = app.state.demo_session_codec.issue(
                workspace_id=demo_subject,
                issued_at=stamp - timedelta(days=2),
                expires_at=stamp - timedelta(days=1),
            )
            demo_request["headers"]["authorization"] = "Bearer " + old_token
            assert handler(demo_request, context)["statusCode"] == 401
        observed.append(
            {
                "capabilities": capabilities.split(","),
                "startup_policy_io": 0,
                "registration_closed": True,
                "new_demo_status": paused["statusCode"],
                "personal_status": personal["statusCode"],
                "existing_identities_policy_reads": 0,
            }
        )
    configure()
    return {"production_cases": observed, "service_mutations": 0}


def main() -> None:
    assert sys.version_info[:2] == (3, 14) and platform.machine() == "x86_64"
    assert not any("site-packages" in path for path in sys.path), sys.path
    assert os.getuid() != 0, "The read-only test must run without root privileges."
    PACKAGE.mkdir()
    with zipfile.ZipFile("/input/artifact.zip") as archive:
        for member in archive.infolist():
            target = PACKAGE / member.filename
            assert target.resolve().is_relative_to(PACKAGE)
            assert member.date_time == (1980, 1, 1, 0, 0, 0)
        archive.extractall(PACKAGE)
    for path in PACKAGE.rglob("*"):
        path.chmod(0o555 if path.is_dir() else 0o444)
    PACKAGE.chmod(0o555)
    try:
        (PACKAGE / "write-must-fail").write_text("forbidden")
    except PermissionError:
        pass
    else:
        raise AssertionError("Artifact directory was writable.")
    sys.path.insert(0, str(PACKAGE))
    configure()
    block_network()
    native_modules = (
        "pydantic_core._pydantic_core",
        "httptools.parser.parser",
        "yaml._yaml",
        "uvloop.loop",
        "watchfiles._rust_notify",
        "websockets.speedups",
        "cryptography.hazmat.bindings._rust",
        "_cffi_backend",
    )
    for name in native_modules:
        module = importlib.import_module(name)
        assert Path(module.__file__).is_relative_to(PACKAGE)
    # Exercise actual RS256/native OpenSSL from the isolated candidate ZIP.
    # Provider responses are synthetic and no live provider endpoint is contacted.
    import jwt
    from cryptography.hazmat.primitives.asymmetric import rsa

    from hireflux_backend.auth.cognito import CognitoVerifier
    from hireflux_backend.auth.provider import ProviderResponse
    from hireflux_backend.config import Settings

    auth_settings = Settings(
        _env_file=None,
        environment="staging",
        auth_mode="demo",
        auth_capabilities="demo,cognito",
        cursor_signing_key="C" * 64,
        demo_session_signing_key="D" * 64,
        cognito_user_pool_id="us-east-1_TESTONLY",
        cognito_app_client_id="testonlypublicclient",
        cognito_domain="https://hireflux-test-only.auth.us-east-1.amazoncognito.com",
    )
    rsa_key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    jwk = {
        **jwt.algorithms.RSAAlgorithm.to_jwk(rsa_key.public_key(), as_dict=True),
        "kid": "probe-key",
    }
    now = int(time.time())
    signed_token = jwt.encode(
        {
            "iss": auth_settings.cognito_issuer,
            "client_id": auth_settings.cognito_app_client_id,
            "token_use": "access",
            "sub": "Probe-Opaque-Subject",
            "username": "probe-user",
            "iat": now,
            "auth_time": now,
            "exp": now + 3600,
            "scope": "openid email profile",
        },
        rsa_key,
        algorithm="RS256",
        headers={"kid": "probe-key"},
    )

    class SyntheticProvider:
        def get(self, url: str, **kwargs: Any) -> ProviderResponse:
            if url.endswith("jwks.json"):
                return ProviderResponse(200, json.dumps({"keys": [jwk]}).encode())
            return ProviderResponse(
                200,
                json.dumps(
                    {
                        "sub": "Probe-Opaque-Subject",
                        "email": "probe@example.com",
                        "email_verified": "true",
                    }
                ).encode(),
            )

    principal = CognitoVerifier(auth_settings, transport=SyntheticProvider()).authenticate(
        signed_token
    )
    assert principal.identity.user_id == "Probe-Opaque-Subject"
    assert principal.identity.data_expires_at is None
    factory = importlib.import_module("hireflux_backend.app_factory")
    assert not hasattr(factory, "app") and "hireflux_backend.main" not in sys.modules
    import boto3

    original_client = boto3.client
    secret_calls: list[str] = []

    class SyntheticSecrets:
        def __init__(self) -> None:
            self.calls: list[str] = []

        def get_secret_value(self, *, SecretId: str) -> dict[str, str]:
            secret_calls.append(SecretId)
            self.calls.append(SecretId)
            return {"ARN": SecretId, "SecretString": "S" * 64}

    def synthetic_client(service: str, **kwargs: Any) -> Any:
        if service == "secretsmanager":
            return SyntheticSecrets()
        return original_client(service, **kwargs)

    boto3.client = synthetic_client
    settings_module = importlib.import_module("hireflux_backend.lambda_settings")
    for bad_env in (
        {"AUTH_MODE": "local", "ENVIRONMENT": "local"},
        {"AUTH_MODE": "local", "ENVIRONMENT": "staging"},
        {"DYNAMODB_ENDPOINT_URL": "http://localhost:8000"},
        {"AWS_ENDPOINT_URL_DYNAMODB": "http://localhost:8000"},
        {"CURSOR_SIGNING_KEY": "short-secret-must-never-appear"},
        {"CORS_ALLOWED_ORIGINS": "*"},
        {"DYNAMODB_TABLE_NAME": ""},
        {"CURSOR_SIGNING_SECRET_ARN": ""},
    ):
        configure()
        os.environ.update(bad_env)
        try:
            settings_module.get_lambda_settings()
        except RuntimeError as error:
            assert "short-secret-must-never-appear" not in str(error)
        else:
            raise AssertionError("Invalid Lambda configuration was accepted.")
    configure()

    class InvalidSecrets:
        def get_secret_value(self, *, SecretId: str) -> dict[str, str]:
            return {"ARN": SecretId, "SecretString": "short-private-key-never-display"}

    try:
        settings_module.get_lambda_settings(secrets_client=InvalidSecrets())
    except RuntimeError as error:
        assert "short-private-key" not in str(error)
    else:
        raise AssertionError("Invalid packaged signing-secret resolution was accepted.")
    production = qualify_shared_production(
        factory, settings_module, SyntheticSecrets(), SyntheticProvider(), rsa_key
    )
    configure()
    secret_calls.clear()
    runtime = importlib.import_module("hireflux_backend.lambda_handler")
    assert runtime.handler.app is runtime.app and runtime.handler.lifespan == "off"
    identity = id(runtime.app)
    context = SimpleNamespace(
        function_name="artifact-only-fixture",
        function_version="$LATEST",
        memory_limit_in_mb=128,
        invoked_function_arn="arn:aws:lambda:us-east-1:000000000000:function:fixture",
        aws_request_id="lambda-request-1",
        log_group_name="fixture",
        log_stream_name="fixture",
        get_remaining_time_in_millis=lambda: 30_000,
    )
    cold = runtime.handler(event(), context)
    warm = runtime.handler(event(rawQueryString="check=warm&check=again"), context)
    for response in (cold, warm):
        assert response["statusCode"] == 200 and json.loads(response["body"]) == {"status": "ok"}
        assert response["isBase64Encoded"] is False
        assert response["headers"]["x-request-id"] == "artifact-request-1"
        assert response["headers"]["access-control-allow-origin"] == "https://demo.example.invalid"
        assert "cache-control" not in response["headers"]
    assert id(runtime.app) == identity
    assert len(secret_calls) == 2, "Warm invocation refetched signing secrets."
    assert "access-control-allow-credentials" not in cold["headers"]
    missing = runtime.handler(event("/missing-artifact-route"), context)
    assert missing["statusCode"] == 404
    assert json.loads(missing["body"])["error"]["request_id"] == "artifact-request-1"
    unauthorized = runtime.handler(event("/api/v1/me"), context)
    assert unauthorized["statusCode"] == 401
    assert unauthorized["headers"]["cache-control"] == "no-store"
    options = event("/api/v1/me", method="OPTIONS")
    options["headers"]["access-control-request-method"] = "GET"
    preflight = runtime.handler(options, context)
    assert preflight["statusCode"] == 200
    assert preflight["headers"]["access-control-allow-origin"] == "https://demo.example.invalid"
    assert "cache-control" not in preflight["headers"]
    logs = io.StringIO()
    log_handler = logging.StreamHandler(logs)
    logging.getLogger().addHandler(log_handler)

    async def safe_failure() -> None:
        raise RuntimeError("synthetic-private-exception-must-not-be-logged")

    runtime.app.add_api_route("/api/v1/_artifact_failure", safe_failure)
    failure = runtime.handler(event("/api/v1/_artifact_failure"), context)
    logging.getLogger().removeHandler(log_handler)
    assert failure["statusCode"] == 500
    assert failure["headers"]["cache-control"] == "no-store"
    assert failure["headers"]["x-request-id"] == "artifact-request-1"
    assert json.loads(failure["body"])["error"]["code"] == "INTERNAL_ERROR"
    assert "synthetic-private-exception" not in logs.getvalue()
    assert "Traceback" not in logs.getvalue()
    try:
        runtime.handler({"private_fixture": "must-not-be-in-error"}, context)
    except RuntimeError as error:
        assert "must-not-be-in-error" not in str(error)
    else:
        raise AssertionError("Unsupported event was accepted.")
    # Exercise transport behavior without adding testing routes to the application.
    from mangum import Mangum

    async def transport_probe(scope: Any, receive: Any, send: Any) -> None:
        request = await receive()
        assert scope["method"] == "POST" and scope["path"] == "/transport"
        assert scope["query_string"] == b"label=a&label=b%20c"
        assert request["body"] == b"fixture body"
        assert [b"cookie", b"first=a; second=b"] in scope["headers"]
        await send(
            {
                "type": "http.response.start",
                "status": 200,
                "headers": [
                    [b"content-type", b"text/csv; charset=utf-8"],
                    [b"content-disposition", b'attachment; filename="fixture.csv"'],
                    [b"set-cookie", b"one=a"],
                    [b"set-cookie", b"two=b"],
                ],
            }
        )
        await send({"type": "http.response.body", "body": b"name\r\nfixture\r\n"})

    probe_response = Mangum(transport_probe, lifespan="off")(
        event(
            "/transport",
            "POST",
            rawQueryString="label=a&label=b%20c",
            cookies=["first=a", "second=b"],
            body=base64.b64encode(b"fixture body").decode(),
            isBase64Encoded=True,
        ),
        context,
    )
    assert probe_response["body"] == "name\r\nfixture\r\n"
    assert probe_response["isBase64Encoded"] is False
    assert probe_response["cookies"] == ["one=a", "two=b"]
    assert "attachment" in probe_response["headers"]["content-disposition"]
    # Exercise the deployed wrapper with a nearly 4 MB quote-heavy JSON body.
    export_body = json.dumps({"data": '"' * 1_999_990}, separators=(",", ":")).encode()
    assert 3_990_000 < len(export_body) <= 4_000_000

    async def export_transport(scope: Any, receive: Any, send: Any) -> None:
        await send(
            {
                "type": "http.response.start",
                "status": 200,
                "headers": [[b"content-type", b"application/json"]],
            }
        )
        await send({"type": "http.response.body", "body": export_body})

    exported = runtime._BoundedMangum(export_transport, lifespan="off")(event(), context)
    assert exported["statusCode"] == 200 and exported["isBase64Encoded"] is True
    assert base64.b64decode(exported["body"]) == export_body
    assert len(json.dumps(exported, ensure_ascii=False).encode()) < 6 * 1024 * 1024
    assert len(secret_calls) == 2
    for name, module in tuple(sys.modules.items()):
        origin = getattr(module, "__file__", None)
        if origin and "site-packages" in origin:
            raise AssertionError(f"Runtime-provided package fallback: {name}")
    distributions = list(importlib.metadata.distributions(path=[str(PACKAGE)]))
    assert len(distributions) == 35
    assert importlib.metadata.version("PyJWT") == "2.15.1"
    assert importlib.metadata.version("cryptography") == "50.0.2"
    assert importlib.metadata.version("boto3") == "1.43.53"
    assert importlib.metadata.version("botocore") == "1.43.78"
    assert importlib.metadata.version("dnspython") == "2.9.2"
    import dns.exception
    import dns.rdata

    # CVE-2026-128089: reject an out-of-range service before resizing its bitmap.
    dns.rdata.from_text("IN", "WKS", "192.0.2.1 17 65535")
    try:
        dns.rdata.from_text("IN", "WKS", "192.0.2.1 17 65536")
    except dns.exception.SyntaxError:
        pass
    else:
        raise AssertionError("Packaged WKS parser accepted an out-of-range service.")
    assert not NETWORK_ATTEMPTS, NETWORK_ATTEMPTS
    print(
        json.dumps(
            {
                "python": platform.python_version(),
                "architecture": platform.machine(),
                "libc": platform.libc_ver(),
                "isolated_import": True,
                "read_only_package": True,
                "native_modules": list(native_modules),
                "synthetic_cognito_rs256_admission": True,
                "runtime_distributions": len(distributions),
                "dnspython_wks_service_bound": True,
                "cold_health": cold["statusCode"],
                "warm_health": warm["statusCode"],
                "not_found": missing["statusCode"],
                "unauthenticated": unauthorized["statusCode"],
                "cors_preflight": 200,
                "transport_csv_base64_cookies": True,
                "invalid_config_rejected": True,
                "unsupported_event_rejected": True,
                "safe_500_and_logging": True,
                "sensitive_api_cache_control": True,
                "network_attempts": len(NETWORK_ATTEMPTS),
                "cold_start_secret_reads": len(secret_calls),
                "warm_secret_reuse": True,
                "large_json_proxy_envelope": True,
                "shared_production": production,
                "required_production_provider_fields": True,
            },
            indent=2,
        )
    )


if __name__ == "__main__":
    main()
