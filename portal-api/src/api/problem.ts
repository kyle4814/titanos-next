// RFC 9457 problem details for /v1. The legacy routes keep {error: code}; only /v1 uses this shape.
import { json } from "../http.ts";

export const PROBLEM_BASE = "https://titanos.tech/developers#error-";
const TITLES: Record<number, string> = { 400: "Bad request", 401: "Unauthenticated", 403: "Forbidden", 404: "Not found", 405: "Method not allowed", 409: "Conflict", 413: "Body too large", 415: "Unsupported media type", 422: "Unprocessable request", 429: "Too many requests", 500: "Internal error", 502: "Upstream failed", 503: "Unavailable" };
export interface ProblemExtra { detail?: string; headers?: Record<string, string>; extra?: Record<string, unknown> }

export function problem(status: number, code: string, requestId: string, o: ProblemExtra = {}): Response {
  const res = json({ type: PROBLEM_BASE + code, title: TITLES[status] ?? "Error", status, code, detail: o.detail ?? code.replace(/_/g, " "), request_id: requestId, ...(o.extra ?? {}) }, status);
  res.headers.set("content-type", "application/problem+json");
  res.headers.set("x-request-id", requestId);
  for (const [k, v] of Object.entries(o.headers ?? {})) res.headers.set(k, v);
  return res;
}
