import {
  TZ, MAX_DAYS, brisbaneDate, generateSlots, validateBooking, validateAudit, buildIcs,
  formatBrisbane, randomHex, timingSafeEqual, corsOrigin, parseDate,
} from "./lib.ts";
import { unmount } from "./mount.ts";
import { handleAdmin, applyBlocked, isDayBlocked } from "./admin.ts";
export { SlotCoordinator } from "./slot_do.ts";

export interface Env {
  BOOKINGS: KVNamespace;
  ALLOWED_ORIGINS: string;
  PUBLIC_BASE_URL: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_DM_ID?: string;
  ADMIN_TOKEN?: string;
  SLOTS?: any; // Durable Object namespace (SlotCoordinator): strict one-booking-per-slot
}

const MAX_BODY = 8192;
const RATE = { book: 10, cancel: 10, audit: 5, slots: 120 }; // per IP per minute (book/cancel/audit: per hour x6 below)

function json(data: unknown, status: number, cors: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors },
  });
}

async function rateLimited(env: Env, ip: string, bucket: keyof typeof RATE): Promise<boolean> {
  const win = bucket === "slots" ? 60 : 3600;
  const limit = bucket === "slots" ? RATE.slots : RATE[bucket];
  const key = `rl:${bucket}:${ip}:${Math.floor(Date.now() / 1000 / win)}`;
  const n = parseInt((await env.BOOKINGS.get(key)) || "0", 10);
  if (n >= limit) return true;
  await env.BOOKINGS.put(key, String(n + 1), { expirationTtl: win + 60 });
  return false;
}

async function readBody(req: Request): Promise<any | null> {
  const len = parseInt(req.headers.get("content-length") || "0", 10);
  if (len > MAX_BODY) return null;
  // Read at most MAX_BODY bytes even when content-length is absent (chunked).
  let text = "";
  if (req.body) {
    const reader = req.body.getReader();
    const dec = new TextDecoder();
    let total = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_BODY) { try { await reader.cancel(); } catch { /* ignore */ } return null; }
      text += dec.decode(value, { stream: true });
    }
    text += dec.decode();
  }
  try { const v = JSON.parse(text); return v && typeof v === "object" && !Array.isArray(v) ? v : null; } catch { return null; }
}

async function slotOp(env: Env, op: "claim" | "release", start: string, id: string): Promise<boolean> {
  const stub = env.SLOTS.get(env.SLOTS.idFromName(start));
  const r = await stub.fetch("https://slot/", { method: "POST", body: JSON.stringify({ op, id }) });
  return r.ok && (await r.json()).ok === true;
}

// Per-email cap: stops one address (or script) filling the calendar with junk bookings.
const MAX_BOOKINGS_PER_EMAIL_PER_DAY = 3;
async function emailCapped(env: Env, email: string, now: Date): Promise<boolean> {
  const key = `ec:${email}:${Math.floor(now.getTime() / 86400000)}`;
  const n = parseInt((await env.BOOKINGS.get(key)) || "0", 10);
  if (n >= MAX_BOOKINGS_PER_EMAIL_PER_DAY) return true;
  await env.BOOKINGS.put(key, String(n + 1), { expirationTtl: 86400 + 60 });
  return false;
}

async function sendTelegram(env: Env, text: string): Promise<boolean> {
  if (!env.TELEGRAM_BOT_TOKEN || !env.TELEGRAM_DM_ID) return false;
  for (let i = 0; i < 2; i++) {
    try {
      const r = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ chat_id: env.TELEGRAM_DM_ID, text, disable_web_page_preview: true }),
      });
      if (r.ok) return true;
    } catch { /* retry once */ }
  }
  return false;
}

async function alert(env: Env, kind: string, text: string): Promise<void> {
  if (!(await sendTelegram(env, text))) {
    await env.BOOKINGS.put(`pending:${Date.now()}:${randomHex(4)}`, JSON.stringify({ kind, text }), { expirationTtl: 60 * 86400 });
  }
}

async function takenSet(env: Env): Promise<Set<string>> {
  const out = new Set<string>();
  let cursor: string | undefined;
  do {
    const r: any = await env.BOOKINGS.list({ prefix: "slot:", cursor });
    for (const k of r.keys) out.add(k.name.slice(5));
    cursor = r.list_complete ? undefined : r.cursor;
  } while (cursor);
  return out;
}

export async function handle(req: Request, env: Env, now: Date = new Date()): Promise<Response> {
  const url = new URL(req.url);
  const origin = corsOrigin(req.headers.get("origin"), env.ALLOWED_ORIGINS);
  const cors: Record<string, string> = origin
    ? { "access-control-allow-origin": origin, vary: "Origin", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "content-type", "access-control-max-age": "86400" }
    : { vary: "Origin" };
  const path = url.pathname.replace(/\/+$/, "") || "/";
  const ip = req.headers.get("cf-connecting-ip") || "unknown";

  if (req.method === "OPTIONS") return new Response(null, { status: origin ? 204 : 403, headers: cors });
  // Browser POSTs must come from an allowed origin.
  if (req.method === "POST" && !origin) return json({ ok: false, error: "forbidden_origin" }, 403, cors);

  try {
    const adm = await handleAdmin(req, env as any);
    if (adm) return adm;
    if (req.method === "GET" && path === "/slots") {
      if (await rateLimited(env, ip, "slots")) return json({ ok: false, error: "rate_limited" }, 429, cors);
      const from = url.searchParams.get("from") || brisbaneDate(now);
      if (!parseDate(from)) return json({ ok: false, error: "invalid_from" }, 400, cors);
      const days = Math.min(MAX_DAYS, parseInt(url.searchParams.get("days") || "7", 10) || 7);
      return json({ tz: TZ, slots: await applyBlocked(env.BOOKINGS as any, generateSlots(from, days, now, await takenSet(env))) }, 200, cors);
    }

    if (req.method === "POST" && path === "/book") {
      if (await rateLimited(env, ip, "book")) return json({ ok: false, error: "rate_limited" }, 429, cors);
      const body = await readBody(req);
      if (!body) return json({ ok: false, error: "bad_request" }, 400, cors);
      const v = validateBooking(body, now);
      if (!v.ok) {
        // honeypot gets a fake success so bots learn nothing
        if (v.honeypot) return json({ ok: true, booking_id: "bk_" + randomHex(8), start_iso: body.start_iso, ics_url: "", cancel_token: randomHex(8) }, 200, cors);
        return json({ ok: false, error: v.error }, 400, cors);
      }
      const b = v.value;
      const slotKey = `slot:${b.start_iso}`, lockKey = `lock:${b.start_iso}`;
      const id = "bk_" + randomHex(8), token = randomHex(16);
      if (await isDayBlocked(env.BOOKINGS as any, b.start_iso)) return json({ ok: false, error: "slot_taken" }, 409, cors);
      if (await emailCapped(env, b.email, now)) return json({ ok: false, error: "too_many_bookings" }, 429, cors);
      if (await env.BOOKINGS.get(slotKey)) return json({ ok: false, error: "slot_taken" }, 409, cors);
      const ttl = Math.max(3600, Math.floor((Date.parse(b.start_iso) - now.getTime()) / 1000) + 90 * 86400);
      if (env.SLOTS) {
        // Strict path: Durable Object compare-and-set.
        if (!(await slotOp(env, "claim", b.start_iso, id))) return json({ ok: false, error: "slot_taken" }, 409, cors);
        await env.BOOKINGS.put(slotKey, id, { expirationTtl: ttl });
      } else {
        // Best-effort fallback (KV has no atomic compare-and-set).
        const lockId = randomHex(8);
        if (await env.BOOKINGS.get(lockKey)) return json({ ok: false, error: "slot_busy" }, 409, cors);
        await env.BOOKINGS.put(lockKey, lockId, { expirationTtl: 60 });
        if ((await env.BOOKINGS.get(lockKey)) !== lockId || (await env.BOOKINGS.get(slotKey))) {
          return json({ ok: false, error: "slot_busy" }, 409, cors);
        }
        await env.BOOKINGS.put(slotKey, id, { expirationTtl: ttl });
        if ((await env.BOOKINGS.get(slotKey)) !== id) return json({ ok: false, error: "slot_taken" }, 409, cors);
      }
      await env.BOOKINGS.put(`booking:${id}`, JSON.stringify({ ...b, id, token, created: now.toISOString(), status: "confirmed" }), { expirationTtl: ttl });
      if (!env.SLOTS) await env.BOOKINGS.delete(lockKey);
      const base = env.PUBLIC_BASE_URL.replace(/\/$/, "");
      await alert(env, "booking", [
        "New TITANOS booking", `When: ${formatBrisbane(b.start_iso)}`, `Name: ${b.name}`,
        `Business: ${b.business || "-"}`, `Topic: ${b.topic}`, `Email: ${b.email}`, `Phone: ${b.phone || "-"}`,
        `Invite: ${base}/ics/${id}`,
      ].join("\n"));
      return json({ ok: true, booking_id: id, start_iso: b.start_iso, ics_url: `${base}/ics/${id}`, cancel_token: token }, 200, cors);
    }

    if (req.method === "POST" && path === "/cancel") {
      if (await rateLimited(env, ip, "cancel")) return json({ ok: false, error: "rate_limited" }, 429, cors);
      const body = await readBody(req);
      if (!body || typeof body.booking_id !== "string" || typeof body.cancel_token !== "string" || !/^bk_[0-9a-f]{16}$/.test(body.booking_id)) {
        return json({ ok: false, error: "bad_request" }, 400, cors);
      }
      const raw = await env.BOOKINGS.get(`booking:${body.booking_id}`);
      if (!raw) return json({ ok: false, error: "not_found" }, 404, cors);
      const rec = JSON.parse(raw);
      if (!timingSafeEqual(rec.token, body.cancel_token)) return json({ ok: false, error: "forbidden" }, 403, cors);
      if (rec.status === "cancelled") return json({ ok: true, already: true }, 200, cors);
      rec.status = "cancelled";
      await env.BOOKINGS.put(`booking:${rec.id}`, JSON.stringify(rec), { expirationTtl: 30 * 86400 });
      await env.BOOKINGS.delete(`slot:${rec.start_iso}`);
      if (env.SLOTS) await slotOp(env, "release", rec.start_iso, rec.id);
      await alert(env, "cancel", `TITANOS booking cancelled\nWhen: ${formatBrisbane(rec.start_iso)}\nName: ${rec.name}\nEmail: ${rec.email}`);
      return json({ ok: true }, 200, cors);
    }

    if (req.method === "GET" && path.startsWith("/ics/")) {
      const id = path.slice(5);
      if (!/^bk_[0-9a-f]{16}$/.test(id)) return json({ ok: false, error: "not_found" }, 404, cors);
      const raw = await env.BOOKINGS.get(`booking:${id}`);
      if (!raw) return json({ ok: false, error: "not_found" }, 404, cors);
      const rec = JSON.parse(raw);
      const ics = buildIcs({ id, start_iso: rec.start_iso, name: rec.name, topic: rec.topic, now, cancelled: rec.status === "cancelled" });
      return new Response(ics, { status: 200, headers: { "content-type": "text/calendar; charset=utf-8", "content-disposition": `attachment; filename="titanos-call.ics"`, "cache-control": "no-store", ...cors } });
    }

    if (req.method === "POST" && path === "/audit") {
      if (await rateLimited(env, ip, "audit")) return json({ ok: false, error: "rate_limited" }, 429, cors);
      const body = await readBody(req);
      if (!body) return json({ ok: false, error: "bad_request" }, 400, cors);
      const v = validateAudit(body);
      if (!v.ok) {
        if (v.honeypot) return json({ ok: true }, 200, cors);
        return json({ ok: false, error: v.error }, 400, cors);
      }
      const a = v.value;
      await env.BOOKINGS.put(`audit:${Date.now()}:${randomHex(4)}`, JSON.stringify(a), { expirationTtl: 90 * 86400 });
      await alert(env, "audit", [
        "New TITANOS free audit request", `Site: ${a.url}`, `Name: ${a.name}`, `Email: ${a.email}`,
        `Business type: ${a.business_type || "-"}`, `Message: ${a.message || "-"}`,
      ].join("\n"));
      return json({ ok: true }, 200, cors);
    }

    return json({ ok: false, error: "not_found" }, 404, cors);
  } catch {
    return json({ ok: false, error: "server_error" }, 500, cors); // no PII logged
  }
}

export default { fetch: (req: Request, env: Env) => handle(unmount(req), env) };
