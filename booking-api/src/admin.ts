// Admin helpers: blocked days and the owner's booking list.
// Storage contract (shared with the core lane):
//   booking:<id>        JSON booking record {id,name,email,phone,business,topic,start_iso,created_at,status}
//   blocked:YYYY-MM-DD  any non-empty value; the whole Brisbane day is closed
// No PII is ever logged here.
import { OFFSET_MIN, parseDate, timingSafeEqual } from "./lib.ts";

export interface KVLike {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
  list(opts: { prefix?: string; limit?: number; cursor?: string }): Promise<{ keys: { name: string }[]; list_complete: boolean; cursor?: string }>;
}
export interface AdminEnv { BOOKINGS: KVLike; ADMIN_TOKEN?: string }

export const BLOCKED_PREFIX = "blocked:";
export const BOOKING_PREFIX = "booking:";
const MS = 60000;

export function brisbaneDateOf(startIso: string): string {
  return new Date(Date.parse(startIso) + OFFSET_MIN * MS).toISOString().slice(0, 10);
}

// True when the Brisbane calendar day of this slot has a blocked:YYYY-MM-DD key.
export async function isDayBlocked(kv: KVLike, dateOrStartIso: string): Promise<boolean> {
  const date = /^\d{4}-\d{2}-\d{2}$/.test(dateOrStartIso) ? dateOrStartIso : brisbaneDateOf(dateOrStartIso);
  if (!parseDate(date)) return false;
  return (await kv.get(BLOCKED_PREFIX + date)) !== null;
}

// Drop slots on blocked days: call on the output of generateSlots, or mark available:false.
export async function applyBlocked<T extends { start_iso: string; available: boolean }>(kv: KVLike, slots: T[]): Promise<T[]> {
  const dates = [...new Set(slots.map((s) => brisbaneDateOf(s.start_iso)))];
  const blocked = new Set<string>();
  await Promise.all(dates.map(async (d) => { if (await isDayBlocked(kv, d)) blocked.add(d); }));
  return slots.map((s) => (blocked.has(brisbaneDateOf(s.start_iso)) ? { ...s, available: false } : s));
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", "cache-control": "no-store" } });

function authorised(req: Request, env: AdminEnv): boolean {
  const token = env.ADMIN_TOKEN;
  if (!token || token.length < 16) return false; // admin disabled unless a real secret is set
  const h = req.headers.get("authorization") || "";
  const m = /^Bearer (.+)$/.exec(h);
  return !!m && timingSafeEqual(m[1], token);
}

// Routes: GET /admin/bookings?from=YYYY-MM-DD&to=YYYY-MM-DD&status=booked|cancelled
//         PUT /admin/block/YYYY-MM-DD   DELETE /admin/block/YYYY-MM-DD   GET /admin/blocked
// Returns null when the path is not an admin path so the main router can carry on.
export async function handleAdmin(req: Request, env: AdminEnv): Promise<Response | null> {
  const url = new URL(req.url);
  if (!url.pathname.startsWith("/admin/")) return null;
  if (!env.ADMIN_TOKEN || env.ADMIN_TOKEN.length < 16) return json({ error: "admin_disabled" }, 404);
  if (!authorised(req, env)) {
    // throttle guessing: 20 failures per IP per hour
    const ip = req.headers.get("cf-connecting-ip") || "unknown";
    const key = `rl:adminfail:${ip}:${Math.floor(Date.now() / 3600000)}`;
    const n = parseInt((await env.BOOKINGS.get(key)) || "0", 10);
    if (n >= 20) return json({ error: "rate_limited" }, 429);
    await env.BOOKINGS.put(key, String(n + 1), { expirationTtl: 3660 });
    return json({ error: "unauthorised" }, 401);
  }

  if (url.pathname === "/admin/bookings" && req.method === "GET") {
    const from = url.searchParams.get("from"), to = url.searchParams.get("to"), status = url.searchParams.get("status");
    if ((from && !parseDate(from)) || (to && !parseDate(to))) return json({ error: "invalid_date" }, 400);
    const out: any[] = [];
    let cursor: string | undefined;
    do {
      const page = await env.BOOKINGS.list({ prefix: BOOKING_PREFIX, limit: 1000, cursor });
      for (const k of page.keys) {
        const raw = await env.BOOKINGS.get(k.name);
        if (!raw) continue;
        let b: any;
        try { b = JSON.parse(raw); } catch { continue; }
        if (!b || typeof b.start_iso !== "string") continue;
        const d = brisbaneDateOf(b.start_iso);
        if (from && d < from) continue;
        if (to && d > to) continue;
        const st = !b.status || b.status === "confirmed" ? "booked" : b.status; // core writes "confirmed"
        if (status && st !== status) continue;
        const { cancel_token: _a, token: _b, ...safe } = b; // never expose the customer's cancel token (core stores it as `token`)
        out.push(safe);
      }
      cursor = page.list_complete ? undefined : page.cursor;
    } while (cursor);
    out.sort((a, b) => a.start_iso.localeCompare(b.start_iso));
    return json({ tz: "Australia/Brisbane", count: out.length, bookings: out });
  }

  if (url.pathname === "/admin/blocked" && req.method === "GET") {
    const page = await env.BOOKINGS.list({ prefix: BLOCKED_PREFIX, limit: 1000 });
    return json({ blocked: page.keys.map((k) => k.name.slice(BLOCKED_PREFIX.length)).sort() });
  }

  const m = /^\/admin\/block\/(\d{4}-\d{2}-\d{2})$/.exec(url.pathname);
  if (m) {
    if (!parseDate(m[1])) return json({ error: "invalid_date" }, 400);
    if (req.method === "PUT") {
      await env.BOOKINGS.put(BLOCKED_PREFIX + m[1], "1");
      return json({ ok: true, blocked: m[1] });
    }
    if (req.method === "DELETE") {
      await env.BOOKINGS.delete(BLOCKED_PREFIX + m[1]);
      return json({ ok: true, unblocked: m[1] });
    }
  }
  return json({ error: "not_found" }, 404);
}
