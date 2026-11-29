// Timezone and availability review: table-driven, with Intl (Australia/Brisbane) as an INDEPENDENT oracle
// for the hand-rolled UTC+10 arithmetic in src/lib.ts.
import test from "node:test";
import assert from "node:assert/strict";
import * as L from "../src/lib.ts";
import { handle } from "../src/index.ts";
import { groupSlots } from "../../lib/booking-ui.ts";

const parts = (ms: number, tz: string) => {
  const o: Record<string, string> = {};
  for (const p of new Intl.DateTimeFormat("en-GB", { timeZone: tz, hourCycle: "h23", weekday: "short", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(ms))) o[p.type] = p.value;
  return { wd: o.weekday, date: `${o.year}-${o.month}-${o.day}`, hm: `${o.hour}:${o.minute}` };
};
const bris = (iso: string) => parts(Date.parse(iso), "Australia/Brisbane");
const NOW = new Date("2026-11-30T00:00:00Z"); // Mon 30 Nov 2026 10:00 Brisbane

test("hours: every date for 6 weeks matches Intl, Mon-Fri 16:00-22:00, Sat/Sun 18:00-22:00, 30 min steps", () => {
  for (let i = 0; i < 42; i++) {
    const d = new Date(Date.UTC(2026, 11, 1 + i)); // 1 Dec 2026 onwards
    const slots = L.slotsForDate(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
    const first = bris(new Date(slots[0]).toISOString()), last = bris(new Date(slots.at(-1)!).toISOString());
    const weekend = first.wd === "Sat" || first.wd === "Sun";
    assert.equal(first.hm, weekend ? "18:00" : "16:00", first.date);
    assert.equal(last.hm, "21:30", first.date);
    assert.equal(slots.length, weekend ? 8 : 12, first.date);
    assert.equal(last.date, first.date);
    slots.forEach((s, k) => { if (k) assert.equal(s - slots[k - 1], 30 * 60000); });
    // slot end of the last one is exactly 22:00
    assert.equal(bris(new Date(slots.at(-1)! + 30 * 60000).toISOString()).hm, "22:00");
  }
});

test("hours: exact table of first and last slot per weekday", () => {
  const T: [string, string, string, number][] = [
    ["2026-12-07", "Mon", "16:00", 12], ["2026-12-08", "Tue", "16:00", 12], ["2026-12-09", "Wed", "16:00", 12],
    ["2026-12-10", "Thu", "16:00", 12], ["2026-12-11", "Fri", "16:00", 12], ["2026-12-12", "Sat", "18:00", 8], ["2026-12-13", "Sun", "18:00", 8],
  ];
  for (const [date, wd, first, n] of T) {
    const [y, m, d] = date.split("-").map(Number);
    const s = L.slotsForDate(y, m, d);
    assert.equal(s.length, n, date);
    const f = bris(new Date(s[0]).toISOString());
    assert.deepEqual([f.wd, f.hm], [wd, first], date);
  }
});

test("availability: no slot outside the windows in a 21 day sweep from several 'now' values", () => {
  const nows = ["2026-11-30T00:00:00Z", "2026-11-30T13:59:00Z", "2026-11-30T14:00:00Z", "2026-12-05T23:59:59Z", "2027-06-30T03:00:00Z"];
  for (const n of nows) {
    const now = new Date(n);
    const from = L.brisbaneDate(now);
    const slots = L.generateSlots(from, 21, now);
    assert.ok(slots.length > 0, n);
    for (const s of slots) {
      const b = bris(s.start_iso), weekend = b.wd === "Sat" || b.wd === "Sun";
      assert.ok(b.hm >= (weekend ? "18:00" : "16:00") && b.hm <= "21:30" && /:(00|30)$/.test(b.hm), `${n} ${s.start_iso} ${b.wd} ${b.hm}`);
      assert.equal(Date.parse(s.end_iso) - Date.parse(s.start_iso), 30 * 60000);
    }
  }
});

test("notice: slot at exactly now+2h is bookable, 1 ms short is not", () => {
  const slot = Date.parse("2026-12-07T08:00:00Z"); // Mon 18:00 Brisbane
  const at = (ms: number) => L.generateSlots("2026-12-07", 1, new Date(ms)).map((s) => s.start_iso);
  assert.ok(at(slot - 2 * 3600000).includes("2026-12-07T08:00:00Z"));
  assert.ok(!at(slot - 2 * 3600000 + 1).includes("2026-12-07T08:00:00Z"));
  assert.ok(L.isValidSlot("2026-12-07T08:00:00Z", new Date(slot - 2 * 3600000)));
  assert.ok(!L.isValidSlot("2026-12-07T08:00:00Z", new Date(slot - 2 * 3600000 + 1)));
});

test("notice: late evening 'now' rolls into the next day's 16:00 start (no overnight slots)", () => {
  const now = new Date("2026-12-07T11:45:00Z"); // Mon 21:45 Brisbane: nothing left today
  const s = L.generateSlots("2026-12-07", 2, now);
  assert.equal(s[0].start_iso, "2026-12-08T06:00:00Z"); // Tue 16:00
  const sat = new Date("2026-12-11T12:00:00Z"); // Fri 22:00 Brisbane
  assert.equal(L.generateSlots("2026-12-11", 3, sat)[0].start_iso, "2026-12-12T08:00:00Z"); // Sat 18:00
});

test("horizon: 21 Brisbane dates, today .. today+20; the date is Brisbane's, not UTC's", () => {
  // 23:00 UTC on 29 Nov = 09:00 Brisbane 30 Nov
  const now = new Date("2026-11-29T23:00:00Z");
  assert.equal(L.brisbaneDate(now), "2026-11-30");
  const last = bris(L.generateSlots("2026-11-30", 21, now).at(-1)!.start_iso);
  assert.equal(last.date, "2026-12-20"); // today + 20
  assert.equal(L.generateSlots("2026-12-21", 1, now).length, 0);
  assert.equal(L.generateSlots("2026-11-30", 22, now).at(-1)!.start_iso, L.generateSlots("2026-11-30", 21, now).at(-1)!.start_iso);
  // 15:00 UTC 30 Nov = 01:00 Brisbane 1 Dec: the window moves a day even though UTC has not rolled
  const n2 = new Date("2026-11-30T15:00:00Z");
  assert.equal(bris(L.generateSlots("2026-12-01", 21, n2).at(-1)!.start_iso).date, "2026-12-21");
});

test("isValidSlot: table of accepted and rejected starts (Mon 7 Dec 2026, Sat 12 Dec 2026)", () => {
  const T: [string, boolean][] = [
    ["2026-12-07T06:00:00Z", true],   // Mon 16:00
    ["2026-12-07T11:30:00Z", true],   // Mon 21:30, the last slot
    ["2026-12-07T12:00:00Z", false],  // Mon 22:00 would end 22:30
    ["2026-12-07T05:30:00Z", false],  // Mon 15:30
    ["2026-12-07T06:15:00Z", false],  // off the 30 min grid
    ["2026-12-07T16:00:00+10:00", true], // same instant written in Brisbane time
    ["2026-12-07T14:00:00+08:00", true], // Perth wall time of Mon 16:00 Brisbane
    ["2026-12-07T19:00:00+13:00", true], // Auckland wall time
    ["2026-12-07T16:00:00+08:00", true], // Perth 16:00 = 18:00 Brisbane, a valid slot
    ["2026-12-12T07:30:00Z", false],  // Sat 17:30
    ["2026-12-12T08:00:00Z", true],   // Sat 18:00
    ["2026-12-12T11:30:00Z", true],   // Sat 21:30
    ["2026-12-07T06:00:00", false],   // no zone: would parse in the runtime's local zone
    ["2026-12-07 06:00:00Z", false],  // not ISO
    ["Mon Dec 07 2026 16:00:00 GMT+1000", false],
    ["2026-12-07T06:00:00.500Z", false],
    ["", false], ["garbage", false],
  ];
  for (const [iso, ok] of T) {
    assert.equal(L.isValidSlot(L.normaliseStart(iso) || "", NOW), ok, iso);
  }
});

test("normaliseStart: never depends on the process time zone", () => {
  const prev = process.env.TZ;
  try {
    for (const tz of ["UTC", "Australia/Perth", "Pacific/Auckland", "America/Los_Angeles"]) {
      process.env.TZ = tz;
      assert.equal(L.normaliseStart("2026-12-07T06:00:00"), null, tz);
      assert.equal(L.normaliseStart("2026-12-07T06:00:00Z"), "2026-12-07T06:00:00Z", tz);
      assert.equal(L.normaliseStart("2026-12-07T16:00:00+10:00"), "2026-12-07T06:00:00Z", tz);
      assert.equal(L.generateSlots("2026-12-07", 1, NOW)[0].start_iso, "2026-12-07T06:00:00Z", tz);
    }
  } finally { if (prev === undefined) delete process.env.TZ; else process.env.TZ = prev; }
});

test("formatBrisbane: table", () => {
  const T: [string, string][] = [
    ["2026-12-07T06:00:00Z", "Mon 7 Dec 2026, 4:00 pm Brisbane"],
    ["2026-12-07T11:30:00Z", "Mon 7 Dec 2026, 9:30 pm Brisbane"],
    ["2026-12-12T08:00:00Z", "Sat 12 Dec 2026, 6:00 pm Brisbane"],
    ["2026-12-31T14:00:00Z", "Fri 1 Jan 2027, 12:00 am Brisbane"], // date rolls in Brisbane, not UTC
    ["2027-06-30T02:00:00Z", "Wed 30 Jun 2027, 12:00 pm Brisbane"], // no DST in winter or summer
  ];
  for (const [i, o] of T) assert.equal(L.formatBrisbane(i), o);
});

test("ICS: wall times for first and last slot, weekday and weekend, are Brisbane local; UTC never leaks in", () => {
  const T: [string, string, string][] = [
    ["2026-12-07T06:00:00Z", "20261207T160000", "20261207T163000"],
    ["2026-12-07T11:30:00Z", "20261207T213000", "20261207T220000"],
    ["2026-12-12T08:00:00Z", "20261212T180000", "20261212T183000"],
    ["2027-07-03T11:30:00Z", "20270703T213000", "20270703T220000"], // winter: still +10
  ];
  for (const [iso, s, e] of T) {
    const ics = L.buildIcs({ id: "bk_x", start_iso: iso, name: "A", topic: "B", now: NOW });
    assert.ok(ics.includes(`DTSTART;TZID=Australia/Brisbane:${s}\r\n`), iso);
    assert.ok(ics.includes(`DTEND;TZID=Australia/Brisbane:${e}\r\n`), iso);
    assert.ok(ics.includes("TZOFFSETFROM:+1000\r\nTZOFFSETTO:+1000"));
    assert.match(ics, /DTSTAMP:\d{8}T\d{6}Z\r\n/);
  }
});

test("ICS: text escaping (semicolon, comma, backslash, newline) and cancel sequence", () => {
  const ics = L.buildIcs({ id: "bk_x", start_iso: "2026-12-07T06:00:00Z", name: "A;B,C\\D", topic: "x\ny", now: NOW, cancelled: true });
  assert.ok(ics.includes("SUMMARY:TITANOS call with A\\;B\\,C\\\\D\r\n"));
  assert.ok(ics.includes("DESCRIPTION:Topic: x\\ny\r\n"));
  assert.ok(ics.includes("METHOD:CANCEL\r\n") && ics.includes("SEQUENCE:1\r\n") && ics.includes("STATUS:CANCELLED\r\n"));
});

// ---- visitor zones: what the /book page (lib/booking-ui.ts groupSlots) shows ----
const wire = (iso: string) => ({ start: iso, startMs: Date.parse(iso) });
test("visitor zones: Mon 16:00 and Mon 21:30 Brisbane (Dec 2026) as seen in Perth, Sydney, Auckland, Brisbane, London", () => {
  const first = wire("2026-12-07T06:00:00Z"), last = wire("2026-12-07T11:30:00Z");
  const T: [string, string, string, string, string][] = [
    // zone, first local, last local, first day key, last day key
    ["Australia/Perth", "2:00 pm", "7:30 pm", "07/12/2026", "07/12/2026"],
    ["Australia/Brisbane", "4:00 pm", "9:30 pm", "07/12/2026", "07/12/2026"],
    ["Australia/Sydney", "5:00 pm", "10:30 pm", "07/12/2026", "07/12/2026"], // AEDT +11
    ["Pacific/Auckland", "7:00 pm", "12:30 am", "07/12/2026", "08/12/2026"], // NZDT +13: last slot lands on Tuesday
    ["Europe/London", "6:00 am", "11:30 am", "07/12/2026", "07/12/2026"],
  ];
  for (const [tz, f, l, fk, lk] of T) {
    const days = groupSlots([first, last], tz);
    const all = days.flatMap((d) => d.slots.map((s) => ({ ...s, key: d.key })));
    assert.equal(all[0].local.toLowerCase(), f, tz);
    assert.equal(all[1].local.toLowerCase(), l, tz);
    assert.equal(all[0].key, fk, tz);
    assert.equal(all[1].key, lk, tz);
    assert.equal(all[0].brisbane.toLowerCase(), "4:00 pm", tz);   // Brisbane time is always the same string
    assert.equal(all[1].brisbane.toLowerCase(), "9:30 pm", tz);
  }
});

test("visitor zones: Sydney in winter (AEST, no DST) equals Brisbane; DST end day in Sydney (4 Apr 2027)", () => {
  const jul = groupSlots([wire("2027-07-05T06:00:00Z")], "Australia/Sydney")[0].slots[0];
  assert.equal(jul.local.toLowerCase(), "4:00 pm");
  // Sat 3 Apr 2027 18:00 Brisbane is still AEDT in Sydney (19:00); Sun 4 Apr 18:00 Brisbane is AEST (18:00)
  assert.equal(groupSlots([wire("2027-04-03T08:00:00Z")], "Australia/Sydney")[0].slots[0].local.toLowerCase(), "7:00 pm");
  assert.equal(groupSlots([wire("2027-04-04T08:00:00Z")], "Australia/Sydney")[0].slots[0].local.toLowerCase(), "6:00 pm");
  // NZ winter is +12
  assert.equal(groupSlots([wire("2027-07-05T06:00:00Z")], "Pacific/Auckland")[0].slots[0].local.toLowerCase(), "6:00 pm");
});

test("visitor zones: every generated slot, any zone, round-trips to the same instant and Brisbane label", () => {
  const slots = L.generateSlots("2026-11-30", 21, NOW).filter((s) => s.available);
  for (const tz of ["Australia/Perth", "Australia/Sydney", "Pacific/Auckland", "Asia/Kolkata", "America/Los_Angeles"]) {
    const days = groupSlots(slots.map((s) => wire(s.start_iso)), tz);
    assert.equal(days.reduce((n, d) => n + d.slots.length, 0), slots.length, tz);
    for (const d of days) for (const s of d.slots) {
      const b = bris(s.iso);
      const h = +b.hm.slice(0, 2), m = b.hm.slice(3);
      assert.equal(s.brisbane.toLowerCase(), `${h % 12 || 12}:${m} ${h < 12 ? "am" : "pm"}`, `${tz} ${s.iso}`);
    }
  }
});

// ---- end to end through the handler ----
function kv() {
  const m = new Map<string, string>();
  return { get: async (k: string) => m.get(k) ?? null, put: async (k: string, v: string) => { m.set(k, v); }, delete: async (k: string) => { m.delete(k); },
    list: async ({ prefix }: any) => ({ keys: [...m.keys()].filter((k) => k.startsWith(prefix)).map((name) => ({ name })), list_complete: true }) };
}
const mkEnv = () => ({ BOOKINGS: kv() as any, ALLOWED_ORIGINS: "https://titanos.tech", PUBLIC_BASE_URL: "https://api.test" });
const post = (path: string, body: any) => new Request("https://api.test" + path, { method: "POST", headers: { origin: "https://titanos.tech", "content-type": "application/json", "cf-connecting-ip": "1.1.1.1" }, body: JSON.stringify(body) });
const good = (start_iso: string) => ({ name: "Sam", email: "s@x.com", topic: "hi", start_iso, consent: true });

test("handler: last slot 21:30 books, ICS says 21:30-22:00, 22:00 is refused, a Perth-offset start is accepted", async () => {
  const env = mkEnv();
  const r = await handle(post("/book", good("2026-12-07T11:30:00Z")), env, NOW);
  assert.equal(r.status, 200);
  const j: any = await r.json();
  const ics = await (await handle(new Request(`https://api.test/ics/${j.booking_id}`), env, NOW)).text();
  assert.ok(ics.includes("DTSTART;TZID=Australia/Brisbane:20261207T213000") && ics.includes("DTEND;TZID=Australia/Brisbane:20261207T220000"));
  assert.equal((await handle(post("/book", good("2026-12-07T12:00:00Z")), env, NOW)).status, 400);
  assert.equal((await handle(post("/book", good("2026-12-07T06:00:00")), env, NOW)).status, 400); // no zone
  const perth = await handle(post("/book", good("2026-12-07T14:00:00+08:00")), env, NOW); // = Mon 16:00 Brisbane
  assert.equal(perth.status, 200);
  assert.equal(((await perth.json()) as any).start_iso, "2026-12-07T06:00:00Z");
  // same instant again from an Auckland-offset string is a double booking
  assert.equal((await handle(post("/book", good("2026-12-07T19:00:00+13:00")), env, NOW)).status, 409);
});

test("handler: /slots default 'from' is Brisbane's today even when UTC is still yesterday", async () => {
  const env = mkEnv();
  const now = new Date("2026-11-29T23:00:00Z"); // Brisbane Mon 30 Nov 09:00
  const r: any = await (await handle(new Request("https://api.test/slots?days=1", { headers: { origin: "https://titanos.tech" } }), env, now)).json();
  assert.equal(r.tz, "Australia/Brisbane");
  assert.equal(bris(r.slots[0].start_iso).date, "2026-11-30");
  assert.equal(r.slots[0].start_iso, "2026-11-30T06:00:00Z");
});
