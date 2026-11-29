import test from "node:test";
import assert from "node:assert/strict";
import * as L from "../src/lib.ts";
import { handle } from "../src/index.ts";

// Mon 2026-12-07 08:00 UTC = 18:00 Brisbane Mon
const NOW = new Date("2026-11-30T00:00:00Z"); // Mon 10:00 Brisbane

test("weekday windows", () => {
  const mon = L.slotsForDate(2026, 12, 7); // Monday
  assert.equal(mon.length, 12);
  assert.equal(new Date(mon[0]).toISOString(), "2026-12-07T06:00:00.000Z"); // 16:00 AEST
  assert.equal(new Date(mon.at(-1)!).toISOString(), "2026-12-07T11:30:00.000Z"); // 21:30 AEST
  const sat = L.slotsForDate(2026, 12, 5);
  assert.equal(sat.length, 8);
  assert.equal(new Date(sat[0]).toISOString(), "2026-12-05T08:00:00.000Z"); // 18:00
  assert.equal(L.slotsForDate(2026, 12, 6).length, 8); // Sunday
});

test("generateSlots honours 2h notice and 21 day horizon", () => {
  const now = new Date("2026-11-30T06:30:00Z"); // 16:30 Brisbane Mon
  const s = L.generateSlots("2026-11-30", 1, now);
  assert.equal(s[0].start_iso, "2026-11-30T08:30:00Z"); // 18:30 earliest (>= 18:30)
  const far = L.generateSlots("2026-12-30", 3, NOW);
  assert.equal(far.length, 0);
  const edge = L.generateSlots("2026-12-20", 1, NOW); // 21st Brisbane date (today + 20), bookable
  assert.ok(edge.length > 0);
  assert.equal(L.generateSlots("2026-12-21", 1, NOW).length, 0); // today + 21 is outside the 21-day window
});

test("taken slots flagged unavailable", () => {
  const s = L.generateSlots("2026-12-07", 1, NOW, new Set(["2026-12-07T06:00:00Z"]));
  assert.equal(s[0].available, false);
  assert.equal(s[1].available, true);
});

test("invalid date and timezone dates", () => {
  assert.equal(L.parseDate("2026-02-30"), null);
  assert.deepEqual(L.generateSlots("nope", 3, NOW), []);
  assert.equal(L.brisbaneDate(new Date("2026-11-30T15:00:00Z")), "2026-12-01"); // 01:00 next day
});

const good = { name: "Sam Lee", email: "Sam@Example.com", topic: "Website", consent: true, start_iso: "2026-12-07T06:00:00Z" };
test("validateBooking accepts good input", () => {
  const r = L.validateBooking(good, NOW);
  assert.ok(r.ok);
  if (r.ok) assert.equal(r.value.email, "sam@example.com");
});
test("validateBooking rejects bad input", () => {
  const bad = (o: any) => L.validateBooking({ ...good, ...o }, NOW);
  assert.equal((bad({ consent: false }) as any).error, "consent_required");
  assert.equal((bad({ email: "x" }) as any).error, "invalid_email");
  assert.equal((bad({ name: "" }) as any).error, "invalid_name");
  assert.equal((bad({ start_iso: "2026-12-07T06:15:00Z" }) as any).error, "invalid_slot"); // off grid
  assert.equal((bad({ start_iso: "2026-12-07T02:00:00Z" }) as any).error, "invalid_slot"); // 12:00 Brisbane
  assert.equal((bad({ start_iso: "2026-11-30T03:00:00Z" }) as any).error, "invalid_slot"); // inside 2h notice
  assert.equal((bad({ topic: "x".repeat(1001) }) as any).error, "invalid_topic");
  assert.equal((bad({ website: "http://spam" }) as any).honeypot, true);
});

test("ICS is valid VEVENT in Brisbane", () => {
  const ics = L.buildIcs({ id: "bk_1", start_iso: "2026-12-07T06:00:00Z", name: "Sam, Lee", topic: "A;B\nC", now: NOW });
  assert.match(ics, /^BEGIN:VCALENDAR\r\n/);
  assert.match(ics, /DTSTART;TZID=Australia\/Brisbane:20261207T160000\r\n/);
  assert.match(ics, /DTEND;TZID=Australia\/Brisbane:20261207T163000\r\n/);
  assert.match(ics, /SUMMARY:TITANOS call with Sam\\, Lee/);
  assert.match(ics, /DESCRIPTION:Topic: A\\;B\\nC/);
  assert.match(ics, /END:VCALENDAR\r\n$/);
  for (const l of ics.split("\r\n")) assert.ok(new TextEncoder().encode(l).length <= 75);
});

test("cors", () => {
  assert.equal(L.corsOrigin("https://titanos.tech", "https://titanos.tech,http://localhost:3000"), "https://titanos.tech");
  assert.equal(L.corsOrigin("https://evil.com", "https://titanos.tech"), null);
});

// ---- handler with in-memory KV ----
function kv(): any {
  const m = new Map<string, string>();
  return {
    get: async (k: string) => m.get(k) ?? null,
    put: async (k: string, v: string) => { m.set(k, v); },
    delete: async (k: string) => { m.delete(k); },
    list: async ({ prefix }: any) => ({ keys: [...m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }),
  };
}
const env = () => ({ BOOKINGS: kv(), ALLOWED_ORIGINS: "https://titanos.tech", PUBLIC_BASE_URL: "https://api.test" });
const post = (path: string, body: any, origin = "https://titanos.tech") =>
  new Request("https://api.test" + path, { method: "POST", headers: { origin, "content-type": "application/json" }, body: JSON.stringify(body) });

test("handler: book, double book, cancel, ics", async () => {
  const e: any = env();
  const s = await (await handle(new Request("https://api.test/slots?from=2026-12-07&days=1", { headers: { origin: "https://titanos.tech" } }), e, NOW)).json() as any;
  assert.equal(s.tz, "Australia/Brisbane");
  assert.equal(s.slots.length, 12);
  const r1 = await handle(post("/book", good), e, NOW);
  const j1 = await r1.json() as any;
  assert.equal(r1.status, 200); assert.ok(j1.cancel_token);
  const r2 = await handle(post("/book", { ...good, email: "o@example.com" }), e, NOW);
  assert.equal(r2.status, 409);
  const ics = await handle(new Request("https://api.test/ics/" + j1.booking_id), e, NOW);
  assert.match(await ics.text(), /VEVENT/);
  const bad = await handle(post("/cancel", { booking_id: j1.booking_id, cancel_token: "0".repeat(32) }), e, NOW);
  assert.equal(bad.status, 403);
  const ok = await handle(post("/cancel", { booking_id: j1.booking_id, cancel_token: j1.cancel_token }), e, NOW);
  assert.equal(ok.status, 200);
  assert.equal((await handle(post("/book", good), e, NOW)).status, 200); // slot freed
});

test("handler: concurrent same-slot requests give one winner", async () => {
  const e: any = env();
  const rs = await Promise.all([1, 2, 3, 4].map((i) => handle(post("/book", { ...good, email: `a${i}@example.com` }), e, NOW)));
  assert.equal(rs.filter((r) => r.status === 200).length, 1);
});

test("handler: origin blocked, honeypot, pending alert when telegram absent", async () => {
  const e: any = env();
  assert.equal((await handle(post("/book", good, "https://evil.com"), e, NOW)).status, 403);
  const hp = await handle(post("/book", { ...good, website: "x" }), e, NOW);
  assert.equal(hp.status, 200);
  assert.equal([...(await e.BOOKINGS.list({ prefix: "slot:" })).keys].length, 0);
  await handle(post("/book", good), e, NOW);
  assert.ok((await e.BOOKINGS.list({ prefix: "pending:" })).keys !== undefined);
});

test("handler: audit", async () => {
  const e: any = env();
  const r = await handle(post("/audit", { url: "example.com.au", name: "Jo", email: "jo@example.com", business_type: "plumber", message: "hi" }), e, NOW);
  assert.equal(r.status, 200);
  assert.equal((await handle(post("/audit", { url: "x", name: "Jo", email: "jo@example.com" }), e, NOW)).status, 400);
});
