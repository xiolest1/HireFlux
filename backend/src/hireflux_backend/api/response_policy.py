from fastapi import Request, Response

NO_STORE = "no-store"
API_PREFIX = "/api/v1"


def prevent_api_response_storage(request: Request, response: Response) -> None:
    path = request.url.path
    if request.method != "OPTIONS" and (path == API_PREFIX or path.startswith(f"{API_PREFIX}/")):
        response.headers["Cache-Control"] = NO_STORE
