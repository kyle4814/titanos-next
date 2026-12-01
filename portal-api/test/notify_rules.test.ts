// Notifier routing rules: matching, quiet hours across Brisbane (no DST) and Sydney (both DST changes), digest windows. SYNTHETIC, fake clock.
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseRules, wants, inQuietHours, digestDue, localParts, typeMatches, RuleError } from "../src/notify/rules.ts";
import { DEFAULT_RULES } from "../src/notify/types.ts";
import { ev } from "./notify_helpers.ts";

const R = (o: object) => parseRules(o);
const code = (f: () => unknown) => { try { f(); return "ok"; } catch (e) { return (e as RuleError).code; } };

test("defaults, and bad input is refused with a code", () => {
  assert.deepEqual(parseRules(undefined), DEFAULT_RULES);
  assert.equal(parseRules(undefined).tz, "Australia/Brisbane");
  for (const [bad, want] of [[{ events: [] }, "invalid_events"], [{ events: ["nope.type"] }, "invalid_events"], [{ minSeverity: "bad" }, "invalid_min_severity"], [{ tz: "Mars/Base" }, "invalid_tz"],
    [{ quietHours: { start: "25:00", end: "07:00" } }, "invalid_quiet_hours"], [{ quietHours: { start: "07:00", end: "07:00" } }, "invalid_quiet_hours"], [{ mode: "weekly" }, "invalid_mode"], [{ domains: [1] }, "invalid_domains"], ["x", "invalid_rules"], [[], "invalid_rules"]] as [unknown, string][])
    assert.equal(code(() => parseRules(bad)), want, JSON.stringify(bad));
  assert.deepEqual(parseRules({ mode: "daily" }, { ...DEFAULT_RULES, minSeverity: "high" }).minSeverity, "high");   // patch keeps what was not sent
});

test("event type patterns: exact, finding.* and *", () => {
  assert.ok(typeMatches(["*"], "anything")); assert.ok(typeMatches(["finding.*"], "finding.opened")); assert.ok(!typeMatches(["finding.*"], "scan.completed"));
  assert.ok(typeMatches(["scan.completed"], "scan.completed")); assert.ok(!typeMatches(["scan.completed"], "scan.completed.x"));
});

test("wants: type, minimum severity (findings only), domain filter by id or name", () => {
  const r = R({ events: ["finding.*", "scan.completed"], minSeverity: "high" });
  assert.equal(wants(r, ev(1, {}, { severity: "high" })), true);
  assert.equal(wants(r, ev(1, {}, { severity: "medium" })), false);
  assert.equal(wants(r, ev(1, { type: "finding.fixed" }, { severity: "low" })), true, "a fix is good news at any severity");
  assert.equal(wants(r, ev(1, { type: "scan.completed" }, { severity: "info" })), true, "severity does not gate non-findings");
  assert.equal(wants(r, ev(1, { type: "report.ready" })), false);
  assert.equal(wants(R({ domains: ["example.com.au"] }), ev(1)), true);
  assert.equal(wants(R({ domains: ["DOM_1"] }), ev(1)), true);
  assert.equal(wants(R({ domains: ["other.com.au"] }), ev(1)), false);
  assert.equal(wants(R({ domains: ["example.com.au"] }), ev(1, { domain: undefined })), false);
});

test("quiet hours wrap midnight in Brisbane (UTC+10, no DST)", () => {
  const r = R({ quietHours: { start: "22:00", end: "07:00" } });
  const at = (iso: string) => Date.parse(iso);
  assert.equal(inQuietHours(r, at("2026-11-06T11:59:00Z")), false);   // 21:59 Brisbane
  assert.equal(inQuietHours(r, at("2026-11-06T12:00:00Z")), true);    // 22:00
  assert.equal(inQuietHours(r, at("2026-11-06T20:59:00Z")), true);    // 06:59
  assert.equal(inQuietHours(r, at("2026-11-06T21:00:00Z")), false);   // 07:00
  assert.equal(inQuietHours(R({}), at("2026-11-06T12:00:00Z")), false, "no quiet hours set");
  assert.equal(inQuietHours(R({ quietHours: { start: "09:00", end: "17:00" } }), at("2026-11-06T00:00:00Z")), true, "a same-day window");
});

test("quiet hours follow Sydney across both DST changes", () => {
  const r = R({ tz: "Australia/Sydney", quietHours: { start: "22:00", end: "07:00" } });
  // Sydney starts DST on Sun 4 Oct 2026 (02:00 to 03:00, UTC+10 to +11) and ends on Sun 4 Apr 2027 (03:00 to 02:00).
  assert.deepEqual(localParts(Date.parse("2026-10-03T15:59:00Z"), "Australia/Sydney"), { y: 2026, mo: 10, d: 4, h: 1, mi: 59 });
  assert.deepEqual(localParts(Date.parse("2026-10-03T16:00:00Z"), "Australia/Sydney"), { y: 2026, mo: 10, d: 4, h: 3, mi: 0 });
  // 06:30 local on 3 Oct (UTC+10) is 20:30Z on 2 Oct and quiet; 06:30 local on 5 Oct (UTC+11) is 19:30Z on 4 Oct and quiet; 07:00 local is not.
  assert.equal(inQuietHours(r, Date.parse("2026-10-02T20:30:00Z")), true);
  assert.equal(inQuietHours(r, Date.parse("2026-10-04T19:30:00Z")), true);
  assert.equal(inQuietHours(r, Date.parse("2026-10-04T20:00:00Z")), false);   // 07:00 local after the change
  assert.equal(inQuietHours(r, Date.parse("2026-10-04T19:59:00Z")), true);
  // After DST ends (4 Apr 2027) local time is UTC+10 again: 22:00 local is 12:00Z, 07:00 local is 21:00Z.
  assert.equal(inQuietHours(r, Date.parse("2027-04-05T11:59:00Z")), false);   // 21:59 local, UTC+10 again
  assert.equal(inQuietHours(r, Date.parse("2027-04-05T12:00:00Z")), true);    // 22:00 local
  assert.equal(inQuietHours(r, Date.parse("2027-04-05T20:59:00Z")), true);    // 06:59 local
  assert.equal(inQuietHours(r, Date.parse("2027-04-05T21:00:00Z")), false);   // 07:00 local
});

test("digest windows: instant never, hourly per clock hour, daily at 08:00 local once per local day", () => {
  const H = 3_600_000, at = (iso: string) => Date.parse(iso);
  assert.equal(digestDue(R({ mode: "instant" }), null, 1), false);
  const hr = R({ mode: "hourly" });
  assert.equal(digestDue(hr, null, at("2026-11-06T00:10:00Z")), true);
  assert.equal(digestDue(hr, at("2026-11-06T00:10:00Z"), at("2026-11-06T00:59:00Z")), false);
  assert.equal(digestDue(hr, at("2026-11-06T00:10:00Z"), at("2026-11-06T00:10:00Z") + H), true);
  const day = R({ mode: "daily" });   // Brisbane
  assert.equal(digestDue(day, null, at("2026-11-05T21:59:00Z")), false, "07:59 local, before the digest hour");
  assert.equal(digestDue(day, null, at("2026-11-05T22:00:00Z")), true, "08:00 local");
  assert.equal(digestDue(day, at("2026-11-05T22:00:00Z"), at("2026-11-06T05:00:00Z")), false, "already sent today");
  assert.equal(digestDue(day, at("2026-11-05T22:00:00Z"), at("2026-11-06T22:00:00Z")), true, "next local day");
});
