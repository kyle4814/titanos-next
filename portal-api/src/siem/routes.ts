// SIEM routes (architecture 3.6). One registration line in src/index.ts calls siemRoute; it returns null for any other path.
//   GET    /siem/feed?format=jsonl|cef&after_seq=N&limit=1000   API key with scope siem:read (pull)
//   GET    /siem/destinations                                    session, or key with siem:manage
//   POST   /siem/destinations                                    {kind, label, format?, config, start?: "now"|"beginning"}
//   PATCH  /siem/destinations/:id                                {label?, status?: "active"|"paused"}
//   DELETE /siem/destinations/:id
//   POST   /siem/destinations/:id/test                           sends one synthetic titanos.test event, never moves the cursor
// A leading /v1 is accepted on every path. Secrets are sealed on the way in and never returned.
import { SealError } from "../enterprise/seal.ts";
import { authenticateKey } from "../agent/mcp.ts";
import { authenticate, HttpError, type Deps } from "../service.ts";
import { json, text } from "../http.ts";
import { randomToken } from "../util.ts";
import type { Account } from "../store.ts";
import { KINDS, publicView, sealConfig, openConfig, validateConfig } from "./dest.ts";
import { renderLine, toEnvelope } from "./format.ts";
import { sendBatch, type SiemDeps } from "./pump.ts";
import { GuardError } from "./urlguard.ts";
import { LIMITS, type DestKind, type DestStatus, type Envelope } from "./types.ts";

export type SiemRouteDeps = Deps & { siem?: SiemDeps };
export const SIEM_READ_SCOPE = "siem:read";      // lane L02 adds these two to the key scope allow-list (src/agent/tools.ts SCOPES)
export const SIEM_MANAGE_SCOPE = "siem:manage";

async function body(req: Request): Promise<Record<string, unknown>> {
  const t = await req.text();
  if (t.length > 16 * 1024) throw new HttpError(413, "body_too_large");
  if (!t) return {};
  try { const j = JSON.parse(t); return j && typeof j === "object" && !Array.isArray(j) ? j : {}; } catch { throw new HttpError(400, "invalid_json"); }
}
const nonNegInt = (v: string | null, name: string, dflt: number, max = Number.MAX_SAFE_INTEGER): number => {
  if (v === null || v === "") return dflt;
  if (!/^\d{1,15}$/.test(v)) throw new HttpError(400, `invalid_${name}`);
  const n = Number(v); if (n > max) throw new HttpError(400, `invalid_${name}`); return n;
};

async function manageAccount(d: Deps, req: Request): Promise<Account> {
  const auth = req.headers.get("authorization");
  if (auth?.startsWith("Bearer tk_")) {
    const k = await authenticateKey(d, auth);
    if (!k) throw new HttpError(401, "unauthenticated");
    if (!k.key.scopes.includes(SIEM_MANAGE_SCOPE)) throw new HttpError(403, "insufficient_scope");
    return k.account;
  }
  return authenticate(d, auth);
}

async function feed(s: SiemDeps, d: Deps, req: Request): Promise<Response> {
  const auth = await authenticateKey(d, req.headers.get("authorization"));
  if (!auth) { const r = json({ error: "unauthenticated" }, 401); r.headers.set("www-authenticate", 'Bearer realm="titanos-siem"'); return r; }
  if (!auth.key.scopes.includes(SIEM_READ_SCOPE)) return json({ error: "insufficient_scope", need: SIEM_READ_SCOPE }, 403);
  const now = s.now(), rate = (s.feedRate ??= new Map<string, number>()), last = rate.get(auth.key.id);
  if (last !== undefined && now - last < LIMITS.feedMinIntervalMs) {
    const wait = Math.max(1, Math.ceil((LIMITS.feedMinIntervalMs - (now - last)) / 1000));
    const r = json({ error: "rate_limited" }, 429); r.headers.set("retry-after", String(wait)); return r;
  }
  const u = new URL(req.url);
  const format = u.searchParams.get("format") ?? "jsonl";
  if (format !== "jsonl" && format !== "cef") throw new HttpError(400, "invalid_format");
  const after = nonNegInt(u.searchParams.get("after_seq"), "after_seq", 0);
  const limit = nonNegInt(u.searchParams.get("limit"), "limit", LIMITS.feedDefaultLimit, LIMITS.feedMaxLines);
  if (limit < 1) throw new HttpError(400, "invalid_limit");
  rate.set(auth.key.id, now);
  if (rate.size > 5000) for (const [k, t] of rate) if (now - t > LIMITS.feedMinIntervalMs) rate.delete(k);
  const rows = await s.events.after(auth.account.id, after, limit + 1);     // one extra row says whether more remain
  const page = rows.slice(0, limit);
  const lines: string[] = []; let bytes = 0, next = after, cut = false;
  for (const r of page) {
    const line = renderLine(toEnvelope(r), format) + "\n";
    const n = new TextEncoder().encode(line).length;
    if (lines.length && bytes + n > LIMITS.feedMaxBytes) { cut = true; break; }
    lines.push(line); bytes += n; next = r.seq;
  }
  const more = cut || rows.length > page.length;
  return text(lines.join(""), format === "cef" ? "text/plain; charset=utf-8" : "application/x-ndjson", { "x-next-seq": String(next), "x-has-more": more ? "true" : "false", "cache-control": "no-store" });
}

export async function siemRoute(req: Request, pathIn: string, d: SiemRouteDeps, counted: (scope: string, who?: string) => Promise<void> = async () => {}): Promise<Response | null> {
  const path = pathIn.startsWith("/v1/siem") ? pathIn.slice(3) : pathIn;
  if (path !== "/siem/feed" && path !== "/siem/destinations" && !path.startsWith("/siem/destinations/")) return null;
  const s = d.siem;
  if (!s) return json({ error: "siem_unavailable" }, 503);
  const m = req.method, seg = path.split("/").filter(Boolean);
  try {
    if (path === "/siem/feed") return m === "GET" ? await feed(s, d, req) : json({ error: "method_not_allowed" }, 405);
    const a = await manageAccount(d, req);
    if (seg.length === 2) {
      if (m === "GET") return json({ destinations: (await s.store.list(a.id)).map(publicView), limit: LIMITS.maxDestinations, kinds: KINDS });
      if (m === "POST") {
        const b = await body(req);
        await counted("siem_dest", a.id);
        if (typeof b.kind !== "string" || !(KINDS as readonly string[]).includes(b.kind)) throw new HttpError(400, "invalid_kind");
        const label = typeof b.label === "string" ? b.label.trim() : "";
        if (!label || label.length > 80 || /[\u0000-\u001f\u007f]/.test(label)) throw new HttpError(400, "invalid_label");
        if (b.start !== undefined && b.start !== "now" && b.start !== "beginning") throw new HttpError(400, "invalid_start");
        if ((await s.store.count(a.id)) >= LIMITS.maxDestinations) throw new HttpError(409, "destination_limit");
        const v = validateConfig(b.kind as DestKind, b.config, b.format);
        const id = randomToken("sd", 8);
        const sealed = await sealConfig(s.seal(), a.id, id, v.cfg);
        const cursor = b.start === "beginning" ? 0 : await s.events.maxSeq(a.id);
        const row = { id, accountId: a.id, label, kind: b.kind as DestKind, format: v.format, configSealed: sealed, publicJson: JSON.stringify(v.pub), cursorSeq: cursor, status: "active" as DestStatus, failures: 0, nextAttemptAt: 0, leaseUntil: 0, lastOkAt: null, lastError: null, createdAt: s.now() };
        await s.store.put(row);
        return json(publicView(row), 201);
      }
      return json({ error: "method_not_allowed" }, 405);
    }
    const id = seg[2];
    if (seg.length === 3) {
      if (m === "GET") { const r = await s.store.get(a.id, id); if (!r) throw new HttpError(404, "not_found"); return json(publicView(r)); }
      if (m === "PATCH") {
        const b = await body(req); const f: { label?: string; status?: DestStatus } = {};
        if (b.label !== undefined) { if (typeof b.label !== "string" || !b.label.trim() || b.label.length > 80 || /[\u0000-\u001f\u007f]/.test(b.label)) throw new HttpError(400, "invalid_label"); f.label = b.label.trim(); }
        if (b.status !== undefined) { if (b.status !== "active" && b.status !== "paused") throw new HttpError(400, "invalid_status"); f.status = b.status; }
        await counted("siem_dest", a.id);
        if (!(await s.store.patch(a.id, id, f))) throw new HttpError(404, "not_found");
        return json(publicView((await s.store.get(a.id, id))!));
      }
      if (m === "DELETE") { if (!(await s.store.remove(a.id, id))) throw new HttpError(404, "not_found"); return json({ ok: true }); }
      return json({ error: "method_not_allowed" }, 405);
    }
    if (seg.length === 4 && seg[3] === "test" && m === "POST") {
      const row = await s.store.get(a.id, id); if (!row) throw new HttpError(404, "not_found");
      await counted("siem_test", a.id);
      const cfg = await openConfig(s.seal(), row);
      const env: Envelope = { id: "evt_test_" + randomToken("t", 6), type: "titanos.test", api_version: "2026-12-01", created: new Date(s.now()).toISOString(), account_id: a.id, data: { detail: "TITANOS SIEM destination test. Safe to ignore." }, seq: 0 };
      const r = await sendBatch(s, row, cfg, [env]);
      return json(r.ok ? { ok: true } : { ok: false, error: r.error }, r.ok ? 200 : 502);
    }
    return json({ error: "not_found" }, 404);
  } catch (e) {
    if (e instanceof GuardError) throw new HttpError(400, e.code);
    if (e instanceof SealError) throw new HttpError(503, "siem_seal_unavailable");
    throw e;
  }
}
