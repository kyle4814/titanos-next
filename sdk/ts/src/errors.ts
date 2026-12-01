/** Thrown for every non-2xx answer. Built from the RFC 9457 problem+json body the API returns. */
export class TitanosError extends Error {
  readonly status: number;
  /** Stable machine-readable error, for example insufficient_scope or domain_not_verified. "unknown" when the body was not problem+json. */
  readonly code: string;
  readonly title: string;
  readonly detail: string;
  readonly requestId: string | null;
  /** On insufficient_scope: the scope the call needs. */
  readonly needs: string | null;
  /** Seconds to wait before retrying, from Retry-After, when the server sent it. */
  readonly retryAfter: number | null;
  readonly body: unknown;

  constructor(status: number, body: unknown, headers: { get(name: string): string | null }) {
    const b = (body && typeof body === "object" ? body : {}) as Record<string, unknown>;
    const detail = typeof b.detail === "string" ? b.detail : typeof body === "string" && body ? body.slice(0, 300) : `HTTP ${status}`;
    super(`TITANOS API ${status}${typeof b.code === "string" ? ` ${b.code}` : ""}: ${detail}`);
    this.name = "TitanosError";
    this.status = status;
    this.code = typeof b.code === "string" ? b.code : "unknown";
    this.title = typeof b.title === "string" ? b.title : "";
    this.detail = detail;
    this.requestId = (typeof b.request_id === "string" ? b.request_id : headers.get("x-request-id")) || null;
    this.needs = typeof b.needs === "string" ? b.needs : null;
    const ra = Number(headers.get("retry-after"));
    this.retryAfter = Number.isFinite(ra) && headers.get("retry-after") !== null ? ra : null;
    this.body = body;
  }
}

/** Thrown when no answer arrived (DNS failure, connection reset, timeout) after the retries were used up. */
export class TitanosNetworkError extends Error {
  constructor(message: string, cause: unknown) {
    super(message, { cause });
    this.name = "TitanosNetworkError";
  }
}
