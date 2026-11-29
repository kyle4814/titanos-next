// Pure helpers: Brisbane time, slots, validation, ICS. No runtime-specific APIs.
export const TZ = "Australia/Brisbane";
export const OFFSET_MIN = 600; // UTC+10, no DST
export const SLOT_MIN = 30;
export const MIN_NOTICE_MIN = 120;
export const MAX_DAYS = 21;
const MS = 60000;

export interface Slot { start_iso: string; end_iso: string; available: boolean }

// weekday of a Brisbane calendar date (0=Sun)
export function weekdayOf(y: number, m: number, d: number): number {
  return new Date(Date.UTC(y, m - 1, d)).getUTCDay();
}
export function windowFor(weekday: number): [number, number] {
  return weekday === 0 || weekday === 6 ? [18, 22] : [16, 22];
}
export function parseDate(s: string): { y: number; m: number; d: number } | null {
  const r = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || "");
  if (!r) return null;
  const y = +r[1], m = +r[2], d = +r[3];
  const t = new Date(Date.UTC(y, m - 1, d));
  if (t.getUTCFullYear() !== y || t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return null;
  return { y, m, d };
}
export function brisbaneDate(now: Date): string {
  return new Date(now.getTime() + OFFSET_MIN * MS).toISOString().slice(0, 10);
}
const iso = (ms: number) => new Date(ms).toISOString().replace(".000Z", "Z");

// All bookable slot starts (ms epoch) for one Brisbane date.
export function slotsForDate(y: number, m: number, d: number): number[] {
  const [h0, h1] = windowFor(weekdayOf(y, m, d));
  const dayStartUtc = Date.UTC(y, m - 1, d) - OFFSET_MIN * MS;
  const out: number[] = [];
  for (let min = h0 * 60; min + SLOT_MIN <= h1 * 60; min += SLOT_MIN) out.push(dayStartUtc + min * MS);
  return out;
}

export function generateSlots(from: string, days: number, now: Date, taken: Set<string> = new Set()): Slot[] {
  const f = parseDate(from);
  if (!f) return [];
  const n = Math.max(1, Math.min(MAX_DAYS, Math.floor(days) || 1));
  const earliest = now.getTime() + MIN_NOTICE_MIN * MS;
  const todayB = parseDate(brisbaneDate(now))!;
  // Window = MAX_DAYS Brisbane calendar dates: today .. today+MAX_DAYS-1 (the page asks for from=today, days=21).
  const horizonEnd = Date.UTC(todayB.y, todayB.m - 1, todayB.d) - OFFSET_MIN * MS + MAX_DAYS * 86400000;
  const out: Slot[] = [];
  for (let i = 0; i < n; i++) {
    const dt = new Date(Date.UTC(f.y, f.m - 1, f.d + i));
    for (const s of slotsForDate(dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate())) {
      if (s < earliest || s >= horizonEnd) continue;
      const si = iso(s);
      out.push({ start_iso: si, end_iso: iso(s + SLOT_MIN * MS), available: !taken.has(si) });
    }
  }
  return out;
}

// A start_iso must be exactly one of the generated slots (normalised to UTC Z form).
export function normaliseStart(s: unknown): string | null {
  if (typeof s !== "string" || s.length > 40) return null;
  // Strict ISO 8601 with an explicit Z or offset. Offset-less or free-form strings parse in the runtime's local zone, so refuse them.
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:\d{2})$/.test(s)) return null;
  const t = Date.parse(s);
  if (Number.isNaN(t)) return null;
  return iso(t);
}
export function isValidSlot(startIso: string, now: Date): boolean {
  const t = Date.parse(startIso);
  const b = new Date(t + OFFSET_MIN * MS);
  const y = b.getUTCFullYear(), m = b.getUTCMonth() + 1, d = b.getUTCDate();
  if (!slotsForDate(y, m, d).includes(t)) return false;
  return generateSlots(`${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`, 1, now).some((s) => s.start_iso === startIso);
}

export function formatBrisbane(startIso: string): string {
  const b = new Date(Date.parse(startIso) + OFFSET_MIN * MS);
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const mons = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const hh = b.getUTCHours(), mm = String(b.getUTCMinutes()).padStart(2, "0");
  const h12 = hh % 12 || 12;
  return `${days[b.getUTCDay()]} ${b.getUTCDate()} ${mons[b.getUTCMonth()]} ${b.getUTCFullYear()}, ${h12}:${mm} ${hh < 12 ? "am" : "pm"} Brisbane`;
}

// ---------- validation ----------
const EMAIL = /^[^\s@<>"]{1,64}@[^\s@<>"]{1,255}\.[A-Za-z]{2,}$/;
const clean = (v: unknown, max: number): string =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, max + 1) : "";

export interface BookInput {
  name: string; email: string; phone: string; business: string; topic: string; start_iso: string;
}
export type Result<T> = { ok: true; value: T } | { ok: false; error: string; honeypot?: boolean };

export function validateBooking(b: any, now: Date): Result<BookInput> {
  if (!b || typeof b !== "object") return { ok: false, error: "bad_request" };
  if (typeof b.website === "string" && b.website.trim() !== "") return { ok: false, error: "rejected", honeypot: true };
  const name = clean(b.name, 100), email = clean(b.email, 254).toLowerCase();
  const phone = clean(b.phone, 30), business = clean(b.business, 120), topic = clean(b.topic, 1000);
  if (!name || name.length > 100) return { ok: false, error: "invalid_name" };
  if (!EMAIL.test(email) || email.length > 254) return { ok: false, error: "invalid_email" };
  if (phone.length > 30 || (phone && !/^[0-9+()\-\s]{6,30}$/.test(phone))) return { ok: false, error: "invalid_phone" };
  if (business.length > 120) return { ok: false, error: "invalid_business" };
  if (!topic || topic.length > 1000) return { ok: false, error: "invalid_topic" };
  if (b.consent !== true) return { ok: false, error: "consent_required" };
  const start = normaliseStart(b.start_iso);
  if (!start || !isValidSlot(start, now)) return { ok: false, error: "invalid_slot" };
  return { ok: true, value: { name, email, phone, business, topic, start_iso: start } };
}

export interface AuditInput { url: string; name: string; email: string; business_type: string; message: string }
export function validateAudit(b: any): Result<AuditInput> {
  if (!b || typeof b !== "object") return { ok: false, error: "bad_request" };
  if (typeof b.website === "string" && b.website.trim() !== "") return { ok: false, error: "rejected", honeypot: true };
  if (typeof b.honeypot === "string" && b.honeypot.trim() !== "") return { ok: false, error: "rejected", honeypot: true };
  const url = clean(b.url, 300), name = clean(b.name, 100), email = clean(b.email, 254).toLowerCase();
  const business_type = clean(b.business_type, 100), message = clean(b.message, 2000);
  if (!url || url.length > 300 || !/^(https?:\/\/)?[A-Za-z0-9.-]+\.[A-Za-z]{2,}([/?#]\S*)?$/.test(url)) return { ok: false, error: "invalid_url" };
  if (!name || name.length > 100) return { ok: false, error: "invalid_name" };
  if (!EMAIL.test(email) || email.length > 254) return { ok: false, error: "invalid_email" };
  if (business_type.length > 100 || message.length > 2000) return { ok: false, error: "too_long" };
  return { ok: true, value: { url, name, email, business_type, message } };
}

// ---------- ICS (RFC 5545) ----------
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
const stamp = (ms: number) => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
function bris(ms: number): string { return stamp(ms + OFFSET_MIN * MS).replace("Z", ""); }
function fold(line: string): string {
  const enc = new TextEncoder();
  if (enc.encode(line).length <= 75) return line;
  const out: string[] = []; let cur = "", len = 0;
  for (const ch of line) {
    const l = enc.encode(ch).length;
    if (len + l > (out.length ? 74 : 75)) { out.push(cur); cur = ""; len = 0; }
    cur += ch; len += l;
  }
  out.push(cur);
  return out.join("\r\n ");
}
export function buildIcs(o: { id: string; start_iso: string; name: string; topic: string; now: Date; cancelled?: boolean }): string {
  const s = Date.parse(o.start_iso), e = s + SLOT_MIN * MS;
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//TITANOS//Booking//EN", "CALSCALE:GREGORIAN",
    `METHOD:${o.cancelled ? "CANCEL" : "PUBLISH"}`,
    "BEGIN:VTIMEZONE", `TZID:${TZ}`, "BEGIN:STANDARD", "DTSTART:19700101T000000",
    "TZOFFSETFROM:+1000", "TZOFFSETTO:+1000", "TZNAME:AEST", "END:STANDARD", "END:VTIMEZONE",
    "BEGIN:VEVENT",
    `UID:${o.id}@titanos.tech`, `DTSTAMP:${stamp(o.now.getTime())}`,
    `DTSTART;TZID=${TZ}:${bris(s)}`, `DTEND;TZID=${TZ}:${bris(e)}`,
    `SUMMARY:${esc("TITANOS call with " + o.name)}`,
    `DESCRIPTION:${esc("Topic: " + o.topic)}`,
    `SEQUENCE:${o.cancelled ? 1 : 0}`,
    `STATUS:${o.cancelled ? "CANCELLED" : "CONFIRMED"}`,
    "END:VEVENT", "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

// ---------- tokens / CORS ----------
export function hex(bytes: Uint8Array): string { return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join(""); }
export function randomHex(n: number): string { return hex(crypto.getRandomValues(new Uint8Array(n))); }
export function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
export function corsOrigin(origin: string | null, allowed: string): string | null {
  if (!origin) return null;
  return allowed.split(",").map((s) => s.trim()).includes(origin) ? origin : null;
}
