// lib/booking.ts: slot filtering, grouping in Brisbane and visitor time, error copy, API calls against a fake fetch.
// Run: node --experimental-strip-types --no-warnings scripts/test_booking.mjs
import { toApiSlots, groupWire, resolveIcsUrl, bookingError, postBooking, postCancel, slotsUrl, isoDay, API_BASE, BOOKING_PHONE, BRISBANE_TZ } from "../lib/booking.ts";
let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail = 1; };
const MIN = 60000, FRI = Date.UTC(2026, 10, 13, 6, 0); // Fri 13 Nov 16:00 Brisbane
const w = (ms, a = true) => ({ start_iso: new Date(ms).toISOString(), end_iso: new Date(ms + 30 * MIN).toISOString(), available: a });

ok(toApiSlots([w(FRI), w(FRI + 30 * MIN, false), { start_iso: "junk", available: true }, null]).length === 1, "only open, well-formed slots are kept");
ok(toApiSlots(undefined).length === 0 && toApiSlots({}).length === 0, "a non-array slots field gives no slots");
const g = groupWire([w(FRI), w(FRI + 30 * MIN)], BRISBANE_TZ);
ok(g.length === 1 && g[0].slots[0].brisbane === "4:00 pm" && g[0].slots[1].brisbane === "4:30 pm", "Brisbane 4:00 pm and 4:30 pm");
const la = groupWire([w(FRI)], "America/Los_Angeles");
ok(la[0].slots[0].local === "10:00 pm" && /Thu/.test(la[0].label), "Los Angeles visitor sees Thursday 10:00 pm");
ok(isoDay(new Date(Date.UTC(2026, 10, 12, 15, 0))) === "2026-11-13", "isoDay uses Brisbane (UTC+10) so late UTC is already tomorrow");
ok(slotsUrl("2026-11-13", 21) === `${API_BASE}/slots?from=2026-11-13&days=21`, "slots URL shape");
ok(resolveIcsUrl("/ics/bk_1") === `${API_BASE}/ics/bk_1` && resolveIcsUrl(`${API_BASE}/ics/x`) === `${API_BASE}/ics/x`, "ics link stays on the API host");
ok(resolveIcsUrl("https://evil.example/x.ics") === null && resolveIcsUrl("javascript:alert(1)") === null, "an off-host or script ics link is refused");
ok(bookingError("slot_taken").includes("took") && /not made/.test(bookingError("weird")) && bookingError(undefined, 429).includes(BOOKING_PHONE) && /took/.test(bookingError(undefined, 409)), "error copy by code and status");
ok(!/[–—]/.test(["invalid_name", "invalid_email", "invalid_phone", "invalid_topic", "invalid_consent", "invalid_slot", "slot_taken", "x"].map((c) => bookingError(c)).join(" ")), "no em or en dashes in the error copy");

const res = (status, body) => async () => ({ ok: status < 300, status, json: async () => body });
const input = { name: "A", email: "a@b.co", topic: "t", start_iso: new Date(FRI).toISOString(), consent: true };
const good = await postBooking(input, res(201, { ok: true, booking_id: "bk1", start_iso: input.start_iso, ics_url: "/ics/bk1", cancel_token: "t" }));
ok(good.kind === "ok" && good.booking.booking_id === "bk1", "a good booking returns the booking");
const taken = await postBooking(input, res(409, { ok: false, error: "slot_taken" }));
ok(taken.kind === "error" && taken.reloadSlots && /took/.test(taken.message), "a taken slot asks for a reload");
const rl = await postBooking(input, res(429, {}));
ok(rl.kind === "error" && !rl.reloadSlots && rl.message.includes(BOOKING_PHONE), "rate limit points at the phone");
const down = await postBooking(input, async () => { throw new Error("net"); });
ok(down.kind === "error" && /not made/.test(down.message), "a network failure says the booking was not made");
const odd = await postBooking(input, res(200, { ok: true }));
ok(odd.kind === "error", "a 200 without a booking id is not treated as booked");
let sent;
await postBooking(input, async (u, o) => { sent = { u, o }; return { ok: false, status: 400, json: async () => ({}) }; });
ok(sent.u === `${API_BASE}/book` && sent.o.method === "POST" && JSON.parse(sent.o.body).consent === true, "POST /book sends the contract body");
ok(await postCancel("bk1", "t", res(200, { ok: true })) === true && await postCancel("bk1", "t", res(403, {})) === false && await postCancel("bk1", "t", async () => { throw new Error("x"); }) === false, "cancel result by status and outage");
process.exit(fail);
