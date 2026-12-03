import logging
from typing import Any

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse
from starlette.exceptions import HTTPException

from hireflux_backend.api.response_policy import prevent_api_response_storage
from hireflux_backend.application.errors import (
    AccountManagementUnavailableError,
    AccountNotVerifiedError,
    AuthenticationRequiredError,
    AuthenticationUnavailableError,
    ConflictError,
    DemoAdmissionUnavailableError,
    DemoAdmissionUncertainError,
    DemoIssuancePausedError,
    DemoProvisioningInProgressError,
    DemoQuotaExhaustedError,
    DemoSessionExpiredError,
    DemoSessionRequiredError,
    ForbiddenError,
    InvalidCursorError,
    NotFoundError,
    PersistenceError,
    RecentAuthenticationRequiredError,
    SessionExpiredError,
    ValidationError,
    WorkspaceBootstrapConflictError,
    WorkspaceBootstrapRequiredError,
    WorkspaceDeletedError,
    WorkspaceDeletingError,
    WorkspaceExportTooLargeError,
    WorkspaceManifestIncompleteError,
)

logger = logging.getLogger(__name__)


def register_exception_handlers(app: FastAPI) -> None:
    app.add_exception_handler(RequestValidationError, request_validation_handler)
    app.add_exception_handler(NotFoundError, not_found_handler)
    app.add_exception_handler(
        DemoProvisioningInProgressError, demo_provisioning_in_progress_handler
    )
    app.add_exception_handler(ConflictError, conflict_handler)
    app.add_exception_handler(DemoIssuancePausedError, demo_issuance_paused_handler)
    app.add_exception_handler(DemoQuotaExhaustedError, demo_quota_handler)
    app.add_exception_handler(DemoAdmissionUnavailableError, demo_admission_unavailable_handler)
    app.add_exception_handler(DemoAdmissionUncertainError, demo_admission_uncertain_handler)
    app.add_exception_handler(WorkspaceBootstrapRequiredError, bootstrap_required_handler)
    app.add_exception_handler(WorkspaceBootstrapConflictError, bootstrap_conflict_handler)
    app.add_exception_handler(ValidationError, domain_validation_handler)
    app.add_exception_handler(InvalidCursorError, invalid_cursor_handler)
    app.add_exception_handler(PersistenceError, persistence_handler)
    app.add_exception_handler(AuthenticationUnavailableError, authentication_handler)
    app.add_exception_handler(AuthenticationRequiredError, account_authentication_handler)
    app.add_exception_handler(SessionExpiredError, account_authentication_handler)
    app.add_exception_handler(AccountNotVerifiedError, account_not_verified_handler)
    app.add_exception_handler(AccountManagementUnavailableError, account_management_handler)
    app.add_exception_handler(RecentAuthenticationRequiredError, recent_authentication_handler)
    app.add_exception_handler(ForbiddenError, forbidden_handler)
    app.add_exception_handler(DemoSessionRequiredError, demo_session_required_handler)
    app.add_exception_handler(DemoSessionExpiredError, demo_session_expired_handler)
    app.add_exception_handler(WorkspaceExportTooLargeError, workspace_export_too_large_handler)
    app.add_exception_handler(WorkspaceDeletedError, workspace_deleted_handler)
    app.add_exception_handler(WorkspaceDeletingError, workspace_deleting_handler)
    app.add_exception_handler(WorkspaceManifestIncompleteError, manifest_incomplete_handler)
    app.add_exception_handler(HTTPException, http_exception_handler)
    app.add_exception_handler(Exception, unexpected_exception_handler)


async def request_validation_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, RequestValidationError)
    details = [
        {
            "location": [str(part) for part in issue.get("loc", ())],
            "message": issue.get("msg", "Invalid value."),
            "type": issue.get("type", "validation_error"),
        }
        for issue in error.errors()
    ]
    return _response(
        request,
        status_code=422,
        code="VALIDATION_ERROR",
        message="The request contains invalid data.",
        details=details,
    )


async def not_found_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, NotFoundError)
    return _response(request, 404, "NOT_FOUND", str(error))


async def conflict_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, ConflictError)
    return _response(request, 409, "CONFLICT", str(error))


async def bootstrap_required_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(request, 409, "WORKSPACE_BOOTSTRAP_REQUIRED", str(error))


async def workspace_deleting_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(request, 409, "WORKSPACE_DELETING", str(error))


async def workspace_deleted_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(request, 409, "WORKSPACE_DELETED", str(error))


async def manifest_incomplete_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(request, 409, "WORKSPACE_MANIFEST_INCOMPLETE", str(error))


async def bootstrap_conflict_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(request, 409, "WORKSPACE_BOOTSTRAP_CONFLICT", str(error))


async def demo_provisioning_in_progress_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, DemoProvisioningInProgressError)
    return _response(request, 409, "DEMO_PROVISIONING_IN_PROGRESS", str(error))


async def demo_issuance_paused_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(
        request,
        429,
        "DEMO_ISSUANCE_PAUSED",
        "New Demo workspaces are paused. "
        "Existing workspaces and Personal Accounts remain available.",
    )


async def demo_quota_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, DemoQuotaExhaustedError)
    response = _response(
        request,
        429,
        "DEMO_QUOTA_EXHAUSTED",
        str(error),
        {"retry_after_seconds": error.retry_after_seconds},
    )
    response.headers["Retry-After"] = str(error.retry_after_seconds)
    return response


async def demo_admission_unavailable_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(
        request, 503, "DEMO_ADMISSION_UNAVAILABLE", str(DemoAdmissionUnavailableError())
    )


async def demo_admission_uncertain_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(request, 503, "DEMO_ADMISSION_UNCERTAIN", str(DemoAdmissionUncertainError()))


async def domain_validation_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, ValidationError)
    return _response(request, 422, "DOMAIN_VALIDATION_ERROR", str(error))


async def invalid_cursor_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, InvalidCursorError)
    return _response(request, 400, "INVALID_CURSOR", str(error))


async def persistence_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, PersistenceError)
    return _response(
        request,
        503,
        "PERSISTENCE_UNAVAILABLE",
        "The data store is temporarily unavailable. Please try again.",
    )


async def authentication_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, AuthenticationUnavailableError)
    return _response(
        request,
        503,
        "AUTHENTICATION_UNAVAILABLE",
        "Authentication is temporarily unavailable. Please try again.",
    )


async def account_authentication_handler(request: Request, error: Exception) -> JSONResponse:
    expired = isinstance(error, SessionExpiredError)
    response = _response(
        request,
        401,
        "SESSION_EXPIRED" if expired else "AUTHENTICATION_REQUIRED",
        "This account session has expired." if expired else "A valid account session is required.",
    )
    response.headers["WWW-Authenticate"] = "Bearer"
    return response


async def account_not_verified_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(request, 403, "ACCOUNT_NOT_VERIFIED", "A verified account is required.")


async def account_management_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(
        request,
        403,
        "ACCOUNT_MANAGEMENT_UNAVAILABLE",
        "Account management is currently unavailable.",
    )


async def recent_authentication_handler(request: Request, error: Exception) -> JSONResponse:
    return _response(
        request,
        403,
        "RECENT_AUTHENTICATION_REQUIRED",
        "Sign in again to authorize this sensitive operation.",
    )


async def forbidden_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, ForbiddenError)
    return _response(request, 403, "FORBIDDEN", str(error))


async def demo_session_required_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, DemoSessionRequiredError)
    response = _response(request, 401, "DEMO_SESSION_REQUIRED", str(error))
    response.headers["WWW-Authenticate"] = "Bearer"
    return response


async def demo_session_expired_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, DemoSessionExpiredError)
    response = _response(request, 401, "DEMO_SESSION_EXPIRED", str(error))
    response.headers["WWW-Authenticate"] = "Bearer"
    return response


async def workspace_export_too_large_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, WorkspaceExportTooLargeError)
    return _response(request, 413, "WORKSPACE_EXPORT_TOO_LARGE", str(error))


async def http_exception_handler(request: Request, error: Exception) -> JSONResponse:
    assert isinstance(error, HTTPException)
    message = (
        error.detail if isinstance(error.detail, str) else "The request could not be completed."
    )
    return _response(request, error.status_code, "HTTP_ERROR", message)


async def unexpected_exception_handler(request: Request, error: Exception) -> JSONResponse:
    logger.error(
        "Unhandled request error",
        extra={"request_id": _request_id(request), "error_type": type(error).__name__},
    )
    response = _response(
        request,
        500,
        "INTERNAL_ERROR",
        "An unexpected error occurred.",
    )
    # Starlette sends unhandled errors outside the request middleware.
    prevent_api_response_storage(request, response)
    return response


def _response(
    request: Request,
    status_code: int,
    code: str,
    message: str,
    details: Any | None = None,
) -> JSONResponse:
    request_id = _request_id(request)
    content: dict[str, Any] = {
        "error": {
            "code": code,
            "message": message,
            "request_id": request_id,
        }
    }
    if details is not None:
        content["error"]["details"] = details
    return JSONResponse(
        status_code=status_code, content=content, headers={"X-Request-ID": request_id}
    )


def _request_id(request: Request) -> str:
    return str(getattr(request.state, "request_id", "unavailable"))
