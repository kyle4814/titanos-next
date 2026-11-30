// Booking API client for the /book page. The ONE place the API address lives: change API_BASE and nothing else.
// Contract (Cloudflare Worker): GET /slots?from&days, POST /book, GET /ics/<id>, POST /cancel. No "@/" imports so plain node can test it.
import { groupSlots, visitorTimeZone, BRISBANE_TZ, type ApiSlot, type DaySlots } from "./booking-ui.ts";

export const API_BASE = "https://titanos.tech/api/book";   // same-origin mount (2026-11-30), see lib/config.ts PORTAL
export const BOOKING_PHONE = "0414 244 544";
export const BOOKING_PHONE_TEL = "tel:+61414244544";
export const BOOKING_EMAIL = "kyle@titanos.tech";
export const SLOT_MINUTES = 30;
export const DAYS_AHEAD = 21;

export type WireSlot = { start_iso: string; end_iso: string; available: boolean };
export type BookingInput = { name: string; email: string; phone?: string; business?: string; topic: string; start_iso: string; website?: string; consent: boolean };
export type BookingOk = { ok: true; booking_id: string; start_iso: string; ics_url: string; cancel_token: string };

export function isoDay(d: Date, tz: string = BRISBANE_TZ): string {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
  return p; // YYYY-MM-DD
}
export const slotsUrl = (from: string, days: number = DAYS_AHEAD) => `${API_BASE}/slots?from=${encodeURIComponent(from)}&days=${days}`;

// Keep only open, well-formed slots, in the shape booking-ui groups by the visitor's day.
export function toApiSlots(wire: unknown): ApiSlot[] {
  if (!Array.isArray(wire)) return [];
  const out: ApiSlot[] = [];
  for (const s of wire as Partial<WireSlot>[]) {
    if (!s || s.available !== true || typeof s.start_iso !== "string") continue;
    const ms = Date.parse(s.start_iso);
    if (Number.isNaN(ms)) continue;
    out.push({ start: s.start_iso, startMs: ms });
  }
  return out;
}
export function groupWire(wire: unknown, visitorTz: string): DaySlots[] { return groupSlots(toApiSlots(wire), visitorTz); }

// The .ics link may come back relative ("/ics/bk_1") or absolute; only ever link to the API host.
export function resolveIcsUrl(u: string): string | null {
  try {
    // API_BASE carries a path (/api/book), so a root-relative "/ics/x" is joined onto it, never onto the site root.
    const url = new URL(u.startsWith("/") && !u.startsWith("//") ? API_BASE + u : u, API_BASE + "/");
    return url.href.startsWith(API_BASE + "/") ? url.href : null;
  } catch { return null; }
}

const MESSAGES: Record<string, string> = {
  invalid_name: "Please add your name.",
  invalid_email: "That email address does not look right.",
  invalid_phone: "That phone number does not look right. You can leave it blank.",
  invalid_topic: "Please tell me a little about what you would like to talk about.",
  invalid_consent: "Please tick the box so we can use your details to run the call.",
  invalid_slot: "That time is no longer available. Please pick another.",
  slot_taken: "Someone just took that time. Please pick another.",
  too_many_requests: "That is a lot of tries in a short time. Please wait a few minutes, or call " + BOOKING_PHONE + ".",
};
export function bookingError(code: string | undefined, status?: number): string {
  if (status === 429) return MESSAGES.too_many_requests;
  if (status === 409) return MESSAGES.slot_taken;
  return (code && MESSAGES[code]) || "Something went wrong on our side. Your booking was not made. Please try again, or call " + BOOKING_PHONE + ".";
}

export type BookResult = { kind: "ok"; booking: BookingOk } | { kind: "error"; message: string; reloadSlots: boolean };
export async function postBooking(input: BookingInput, f: typeof fetch = fetch): Promise<BookResult> {
  try {
    const r = await f(`${API_BASE}/book`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(input) });
    const j = (await r.json().catch(() => ({}))) as Partial<BookingOk> & { error?: string };
    if (r.ok && j.ok && j.booking_id && j.start_iso) return { kind: "ok", booking: j as BookingOk };
    const taken = r.status === 409 || j.error === "slot_taken" || j.error === "invalid_slot";
    return { kind: "error", message: bookingError(j.error, r.status), reloadSlots: taken };
  } catch { return { kind: "error", message: bookingError(undefined), reloadSlots: false }; }
}
export async function postCancel(bookingId: string, cancelToken: string, f: typeof fetch = fetch): Promise<boolean> {
  try {
    const r = await f(`${API_BASE}/cancel`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ booking_id: bookingId, cancel_token: cancelToken }) });
    return r.ok;
  } catch { return false; }
}
export { visitorTimeZone, BRISBANE_TZ };
export type { ApiSlot, DaySlots };
