// /v1 dispatch. Registered in src/index.ts with ONE line. Everything under /v1 except /v1/subscribe (handled earlier, untouched) lands here.
// Order of checks for an operation: route and method, content type, credential, scope (and domain allow-list), rate limit, body size and shape,
// idempotency, handler. Every response carries x-request-id; problems are application/problem+json.
import type { Deps } from "../service.ts";
import { HttpError } from "../util.ts";
import { ThrottledError } from "../throttle.ts";
import { json, text } from "../http.ts";
import { randomToken } from "../util.ts";
import { OPS, ApiProblem, type Op, type Reply } from "./ops.ts";
import { problem } from "./problem.ts";
import { principalOf, authorize, ScopeError } from "./principal.ts";
import { take } from "./ratelimit.ts";
import { withIdempotency } from "./idem.ts";
import { buildSpec } from "./spec.ts";
import { validate } from "./validate.ts";
import { SCHEMAS } from "./schemas.ts";

const MAX_BODY = 64 * 1024;
interface Compiled { op: Op; re: RegExp; names: string[] }
const COMPILED: Compiled[] = OPS.map((op) => {
  const names: string[] = [];
  const re = new RegExp("^" + op.path.replace(/\{(\w+)\}/g, (_m, n) => { names.push(n); return "([^/]+)"; }) + "/?$");
  return { op, re, names };
});
let specCache: string | undefined;

export const V1_PATH = /^\/v1(\/|$)/;
export async function v1Route(req: Request, path: string, d: Deps): Promise<Response> {
  const rid = randomToken("req", 8);
  try {
    const res = await dispatch(req, path, d, rid);
    res.headers.set("x-request-id", rid);
    return res;
  } catch (e) {
    return fail(e, rid);
  }
}

function fail(e: unknown, rid: string): Response {
  if (e instanceof ScopeError) return problem(403, "insufficient_scope", rid, { detail: `This credential lacks the ${e.needs} scope.`, extra: { needs: e.needs }, headers: { "www-authenticate": `Bearer error="insufficient_scope", scope="${e.needs}"` } });
  if (e instanceof ApiProblem) return problem(e.status, e.code, rid, { extra: e.extra });
  if (e instanceof ThrottledError) return problem(429, "too_many_attempts", rid, { headers: { "retry-after": String(e.retryAfterSec) } });
  if (e instanceof HttpError) return problem(e.status, e.code, rid, e.status === 401 ? { headers: { "www-authenticate": 'Bearer realm="titanos-api"' } } : {});
  return problem(500, "internal", rid);   // never the message: it may hold a record or a path
}

async function dispatch(req: Request, path: string, d: Deps, rid: string): Promise<Response> {
  const m = req.method;
  if (path === "/v1/openapi.json") {
    if (m !== "GET") throw new HttpError(405, "method_not_allowed");
    return text((specCache ??= JSON.stringify(buildSpec())), "application/json", { "cache-control": "no-store" });
  }
  let hit: { c: Compiled; params: Record<string, string> } | undefined;
  const methods = new Set<string>();
  for (const c of COMPILED) {
    const x = c.re.exec(path);
    if (!x) continue;
    methods.add(c.op.method);
    if (c.op.method === m) { hit = { c, params: Object.fromEntries(c.names.map((n, i) => [n, decodeURIComponent(x[i + 1])])) }; break; }
  }
  if (!hit) {
    if (methods.size) { const r = problem(405, "method_not_allowed", rid, { headers: { allow: [...methods].join(", ") } }); return r; }
    throw new HttpError(404, "not_found");
  }
  const { op } = hit.c;
  const p = await principalOf(d, req);
  authorize(p, op.scope, hit.params.id);
  const who = p.keyId ?? `acct:${p.accountId}`;
  const rl = take(who, op.rate, d.now());
  const rlHeaders = { "ratelimit-limit": String(rl.limit), "ratelimit-remaining": String(rl.remaining), "ratelimit-reset": String(rl.resetSec) };
  if (!rl.allowed) return problem(429, "rate_limited", rid, { headers: { ...rlHeaders, "retry-after": String(rl.resetSec) } });

  // From here every answer, success or problem, carries the rate-limit headers.
  try {
    let body: unknown;
    if (op.method === "POST") {
      const raw = await req.text();
      if (raw.length > MAX_BODY) throw new HttpError(413, "body_too_large");
      if (op.body) {
        if (raw && !/^application\/(?:[\w.+-]+\+)?json\s*(?:;|$)/i.test((req.headers.get("content-type") ?? "").trim())) throw new HttpError(415, "unsupported_media_type");
        try { body = raw ? JSON.parse(raw) : {}; } catch { throw new HttpError(400, "invalid_json"); }
        const errs = validate({ $ref: `#/components/schemas/${op.body}` }, body, { schemas: SCHEMAS });
        if (errs.length) return withRl(problem(400, "invalid_request", rid, { extra: { errors: errs.slice(0, 5) } }), rlHeaders);
      } else if (raw.trim() && raw.trim() !== "{}") throw new HttpError(400, "invalid_request");
    }
    const query = new URL(req.url).searchParams;
    const run = async () => {
      const r: Reply = await op.handler({ d, p, req, params: hit!.params, query, body });
      return r.text ? { status: r.status ?? op.ok, body: r.text.body, ct: r.text.ct } : { status: r.status ?? op.ok, body: JSON.stringify(r.data), ct: "application/json" };
    };
    let out: { status: number; body: string; ct: string; replayed?: boolean };
    if (op.idempotent) {
      const fp = `${op.id}|${req.url.split("?")[0]}|${JSON.stringify(body ?? null)}`;
      out = await withIdempotency(d, `${p.accountId}:${p.keyId ?? "session"}`, req.headers.get("idempotency-key"), fp, run);
    } else out = await run();
    const res = out.ct === "application/json" ? json(JSON.parse(out.body), out.status) : text(out.body, out.ct, {}, out.status);
    if (out.replayed) res.headers.set("idempotent-replayed", "true");
    return withRl(res, rlHeaders);
  } catch (e) {
    return withRl(fail(e, rid), rlHeaders);
  }
}
function withRl(res: Response, h: Record<string, string>): Response { for (const [k, v] of Object.entries(h)) res.headers.set(k, v); return res; }
