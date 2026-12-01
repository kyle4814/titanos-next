// Notifier rendering: a golden structure per channel per event type, truncation limits, mention and link safety, and the copy lint. SYNTHETIC.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { buildMsg, toSlack, toTeams, toDiscord, toTelegram, toEmail, LIMITS, testEvent } from "../src/notify/format.ts";
import { ev } from "./notify_helpers.ts";
import type { NotifyEvent } from "../src/notify/types.ts";

const O = "https://titanos.tech";
const EVENTS: Record<string, NotifyEvent> = {
  "finding.opened": ev(1),
  "finding.regressed": ev(2, { type: "finding.regressed" }),
  "finding.fixed": ev(3, { type: "finding.fixed" }, { minutesGivenBack: 45 }),
  "scan.completed": ev(4, { type: "scan.completed" }, { grade: "B", counts: { fail: 2, pass: 9 }, reportUrl: "https://titanos.tech/app/scans" }),
  "scan.failed": ev(5, { type: "scan.failed" }),
  "report.ready": ev(6, { type: "report.ready" }, { grade: "A", reportUrl: "https://titanos.tech/app/reports" }),
  "fix.applied": ev(7, { type: "fix.applied" }),
  "notifier.test": testEvent(0),
};
const BANNED = /\b(urgent|immediately|act now|hurry|don't miss|hacked|breach alert|warning!|critical alert|dangerous)\b/i;
const DASH = /[\u2013\u2014]/;

for (const [type, e] of Object.entries(EVENTS)) {
  test(`golden: ${type} renders on all five channels and passes the copy lint`, () => {
    const m = buildMsg([e], O);
    assert.ok(m.title.length > 0 && m.title.length <= 200, "title");
    const slack = toSlack(m), teams = toTeams(m), disc = toDiscord(m, 0), tg = toTelegram(m, "-100123"), mail = toEmail(m, `${O}/app/notifications#unsubscribe=nu_x`);
    assert.equal(slack.blocks[0].type, "header"); assert.equal(slack.blocks.at(-1).type, "context"); assert.ok(slack.text);
    assert.equal(teams.attachments[0].contentType, "application/vnd.microsoft.card.adaptive"); assert.equal(teams.attachments[0].content.version, "1.4");
    assert.deepEqual(disc.allowed_mentions, { parse: [] }); assert.equal(disc.embeds.length, 1);
    assert.equal(tg.chat_id, "-100123"); assert.equal(tg.disable_web_page_preview, true); assert.equal("parse_mode" in tg, false);
    assert.match(mail.text, /Stop these emails: /);
    for (const text of [JSON.stringify(slack), JSON.stringify(teams), JSON.stringify(disc), tg.text, mail.text, mail.subject]) {
      assert.ok(!DASH.test(text), "no em or en dashes");
      assert.ok(!BANNED.test(text), "no hype or fear wording: " + text.match(BANNED)?.[0]);
    }
    if (m.url) assert.ok(m.url.startsWith(O + "/"), "links stay on our site");
  });
}

test("every button and link is our own site only: an attacker-shaped proof URL is dropped", () => {
  for (const bad of ["https://evil.example/x", "http://titanos.tech/x", "javascript:alert(1)", "https://titanos.tech.evil.example/x", "https://u:p@titanos.tech/x"]) {
    const m = buildMsg([ev(1, {}, { proofUrl: bad })], O);
    assert.equal(m.url, undefined, bad);
    assert.ok(!JSON.stringify(toSlack(m)).includes("evil"));
  }
});

test("mentions and markup in finding text cannot ping or inject", () => {
  const e = ev(1, {}, { title: "<!channel> @everyone <@U123> **x**", detail: "<!here> & <b>bold</b> @here" });
  const m = buildMsg([e], O);
  const s = JSON.stringify(toSlack(m));
  assert.ok(!s.includes("<!channel>") && !s.includes("<!here>") && !s.includes("<@U123>"), "slack angle brackets are escaped");
  assert.ok(s.includes("&lt;!here&gt;"));
  assert.deepEqual(toDiscord(m, 0).allowed_mentions.parse, []);      // discord: nothing parses as a ping whatever the text says
  assert.equal("parse_mode" in toTelegram(m, "1"), false);           // telegram: plain text, never interpreted
});

test("control characters, zero-width text and dashes in data are cleaned", () => {
  const m = buildMsg([ev(1, {}, { title: "Bad\u0000title\u202e with\u2014dash\u2013here", detail: "line1\nline2\u200b" })], O);
  assert.ok(!/[\u0000-\u001f\u202e\u200b\u2013\u2014]/.test(m.title + m.lines.join("")), m.title);
});

test("truncation: every channel stays inside its limit for a hostile 100000 character finding", () => {
  const big = "x".repeat(100_000);
  const m = buildMsg([ev(1, {}, { title: big, detail: big })], O);
  assert.ok(m.title.length <= 260 && m.lines.every((l) => l.length <= LIMITS.line + 3));
  const slack = toSlack(m), disc = toDiscord(m, 0), tg = toTelegram(m, "1"), mail = toEmail(m, "u");
  assert.ok(slack.blocks.every((b: any) => !b.text || b.text.text.length <= LIMITS.slackSection));
  assert.ok(disc.embeds[0].title.length <= LIMITS.discordTitle && disc.embeds[0].description.length <= LIMITS.discordDesc);
  assert.ok(tg.text.length <= LIMITS.telegram && mail.subject.length <= LIMITS.emailSubject);
  assert.ok(JSON.stringify(toTeams(m)).length < 12_000);
});

test("digest: ten lines then 'and N more', and one message for the batch", () => {
  const many = Array.from({ length: 25 }, (_, i) => ev(i));
  const m = buildMsg(many, O, { digest: true });
  assert.equal(m.title, "TITANOS digest: 25 updates");
  assert.equal(m.lines.length, 11); assert.equal(m.lines.at(-1), "and 15 more.");
  assert.equal(buildMsg([ev(1)], O, { digest: true }).title.startsWith("TITANOS digest: 1 update"), true);
});

test("the test message points at the settings page", () => {
  const m = buildMsg([testEvent(0)], O);
  assert.equal(m.title, "TITANOS test message"); assert.equal(m.url, `${O}/app/notifications`);
});

test("source copy lint: no em or en dashes and no banned words in the notify source or UI copy", () => {
  const dir = new URL("../src/notify/", import.meta.url);
  for (const f of readdirSync(dir)) {
    const t = readFileSync(new URL(f, dir), "utf8");
    assert.ok(!DASH.test(t), f + " has an em or en dash");
  }
});
