"""The TITANOS API client. Standard library only (urllib), Python 3.9 or newer."""
from __future__ import annotations

import json
import os
import time
import urllib.error
import urllib.parse
import urllib.request
import uuid
from typing import Any, Callable, Dict, Optional

from ._generated import DEFAULT_BASE_URL, GeneratedClient
from .errors import TitanosError, TitanosNetworkError

SDK_VERSION = "0.1.0"
RETRY_STATUS = {429, 502, 503, 504}


class _Response:
    def __init__(self, status: int, headers: Dict[str, str], text: str) -> None:
        self.status, self.headers, self.text = status, headers, text


class _NoRedirect(urllib.request.HTTPRedirectHandler):
    """The API never redirects. urllib would copy the Authorization header to whatever host a 3xx names, so a redirect is an error instead."""

    def redirect_request(self, req, fp, code, msg, headers, newurl):  # noqa: D401
        return None


_OPENER = urllib.request.build_opener(_NoRedirect)
MAX_RESPONSE_BYTES = 32 * 1024 * 1024


def _default_transport(method: str, url: str, headers: Dict[str, str], body: Optional[bytes], timeout: float) -> _Response:
    req = urllib.request.Request(url, data=body, method=method, headers=headers)
    try:
        with _OPENER.open(req, timeout=timeout) as r:  # noqa: S310 (scheme is the caller's base_url)
            return _Response(r.status, {k.lower(): v for k, v in r.headers.items()}, r.read(MAX_RESPONSE_BYTES).decode("utf-8", "replace"))
    except urllib.error.HTTPError as e:
        return _Response(e.code, {k.lower(): v for k, v in e.headers.items()}, e.read(MAX_RESPONSE_BYTES).decode("utf-8", "replace"))


class TitanosClient(GeneratedClient):
    """Every operation in the OpenAPI file is a typed method (see _generated.py), plus iter_* page helpers.

    api_key falls back to the TITANOS_API_KEY environment variable. base_url defaults to the API host; point it at a mock or staging host.
    Reads and keyed writes are retried (429, 502, 503, 504, network errors) up to max_retries times, honouring Retry-After.
    """

    def __init__(
        self,
        api_key: Optional[str] = None,
        base_url: Optional[str] = None,
        timeout: float = 30.0,
        max_retries: int = 2,
        max_retry_delay: float = 30.0,
        transport: Optional[Callable[..., _Response]] = None,
        sleep: Callable[[float], None] = time.sleep,
    ) -> None:
        self._api_key = api_key if api_key is not None else os.environ.get("TITANOS_API_KEY")
        self.base_url = (base_url or DEFAULT_BASE_URL).rstrip("/")
        self._timeout = timeout
        self._max_retries = max_retries
        self._max_retry_delay = max_retry_delay
        self._transport = transport or _default_transport
        self._sleep = sleep

    def __repr__(self) -> str:  # never shows the key
        return "TitanosClient(base_url=%r)" % self.base_url

    def _delay(self, attempt: int, retry_after: Optional[float]) -> float:
        base = retry_after if retry_after is not None else min(0.5 * (2 ** attempt), 8.0)
        return min(base, self._max_retry_delay)

    def _request(self, op: Dict[str, Any], path: Optional[Dict[str, str]] = None, query: Optional[Dict[str, Any]] = None, body: Any = None, idempotency_key: Optional[str] = None) -> Any:
        p = op["path"]
        for k, v in (path or {}).items():
            p = p.replace("{" + k + "}", urllib.parse.quote(str(v), safe=""))
        q = {k: (str(v).lower() if isinstance(v, bool) else str(v)) for k, v in (query or {}).items() if v is not None}
        url = self.base_url + p + ("?" + urllib.parse.urlencode(q) if q else "")
        headers = {"accept": "application/json, text/markdown", "user-agent": "titanos-sdk-python/" + SDK_VERSION}
        if op["auth"]:
            if not self._api_key:
                raise ValueError("No API key. Pass api_key or set TITANOS_API_KEY (create a key on the Keys page in the TITANOS app).")
            headers["authorization"] = "Bearer " + self._api_key
        data = None
        if body is not None:
            headers["content-type"] = "application/json"
            data = json.dumps(body).encode("utf-8")
        if op["idempotent"]:
            headers["idempotency-key"] = idempotency_key or str(uuid.uuid4())
        can_retry = op["method"] == "GET" or op["idempotent"]

        attempt = 0
        last_exc: Optional[BaseException] = None
        while True:
            res: Optional[_Response] = None
            try:
                res = self._transport(op["method"], url, headers, data, self._timeout)
            except (OSError, TimeoutError) as e:  # urllib.error.URLError is an OSError
                last_exc = e
            if res is not None:
                parsed = _parse(res)
                if 200 <= res.status < 300:
                    return parsed
                err = TitanosError(res.status, parsed, res.headers)
                if not (can_retry and res.status in RETRY_STATUS and attempt < self._max_retries):
                    raise err
                self._sleep(self._delay(attempt, err.retry_after))
            else:
                if not (can_retry and attempt < self._max_retries):
                    raise TitanosNetworkError("No answer from %s after %d attempt(s): %s" % (self.base_url, attempt + 1, last_exc)) from last_exc
                self._sleep(self._delay(attempt, None))
            attempt += 1


def _parse(res: _Response) -> Any:
    if "json" in res.headers.get("content-type", ""):
        try:
            return json.loads(res.text)
        except ValueError:
            return res.text
    return res.text
