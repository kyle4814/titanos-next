// /v1/exports/{kind} (GET) and /v1/imports/domains (POST). Session-authenticated and scoped to the caller's own account.
// API-key scopes (exports:read, imports:write) arrive with the keys v2 lane; until then a session is the only credential.
import { HttpError, type Deps } from "../service.ts";
import type { Account } from "../store.ts";
import { json, text } from "../http.ts";
import { buildRows, parseQuery, render } from "./export.ts";
import { importDomains, parseBody } from "./import.ts";

export async function dataioRoute(req: Request, seg: string[], d: Deps, a: Account): Promise<Response> {
  const u = new URL(req.url);
  if (seg[1] === "exports" && seg.length === 3) {
    if (req.method !== "GET") return json({ error: "method_not_allowed" }, 405);
    const q = parseQuery(seg[2], u);
    const { rows, truncated } = await buildRows(d, a, q);
    const out = render(q, rows, truncated, d.now());
    const stamp = new Date(d.now()).toISOString().slice(0, 10);
    return text(out.body, out.type, { "content-disposition": `attachment; filename="titanos-${q.kind}-${stamp}.${out.ext}"`, "x-titanos-row-count": String(rows.length), "x-titanos-truncated": String(truncated) });
  }
  if (seg[1] === "imports" && seg[2] === "domains" && seg.length === 3) {
    if (req.method !== "POST") return json({ error: "method_not_allowed" }, 405);
    const dry = u.searchParams.get("dry_run");
    if (dry !== null && dry !== "true" && dry !== "false") throw new HttpError(400, "invalid_dry_run");
    const raw = await req.text();
    const rows = parseBody(raw, req.headers.get("content-type") ?? "");
    const report = await importDomains(d, a, rows, dry !== "false");
    return json(report, report.dryRun ? 200 : 201);
  }
  return json({ error: "not_found", path: u.pathname }, 404);
}
