"""Errors raised by the TITANOS client."""
from __future__ import annotations

from typing import Any, Optional


class TitanosError(Exception):
    """Every non-2xx answer. Built from the RFC 9457 problem+json body the API returns."""

    def __init__(self, status: int, body: Any, headers: Optional[Any] = None) -> None:
        b = body if isinstance(body, dict) else {}
        headers = headers or {}
        self.status = status
        self.code: str = b.get("code") if isinstance(b.get("code"), str) else "unknown"
        self.title: str = b.get("title") if isinstance(b.get("title"), str) else ""
        if isinstance(b.get("detail"), str):
            self.detail = b["detail"]
        elif isinstance(body, str) and body:
            self.detail = body[:300]
        else:
            self.detail = "HTTP %d" % status
        self.request_id: Optional[str] = b.get("request_id") if isinstance(b.get("request_id"), str) else headers.get("x-request-id")
        self.needs: Optional[str] = b.get("needs") if isinstance(b.get("needs"), str) else None
        ra = headers.get("retry-after")
        try:
            self.retry_after: Optional[float] = float(ra) if ra is not None else None
        except ValueError:
            self.retry_after = None
        self.body = body
        super().__init__("TITANOS API %d%s: %s" % (status, (" " + self.code) if self.code != "unknown" else "", self.detail))


class TitanosNetworkError(Exception):
    """No answer arrived (DNS failure, connection reset, timeout) after the retries were used up."""
