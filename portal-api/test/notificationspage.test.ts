// The Notifications page controller (lib/notificationsPage.ts) driven against the REAL Worker handler, on the memory store. SYNTHETIC data.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { setup, owner, SLACK, TG_TOKEN, TG_CHAT, ev } from "./notify_helpers.ts";
import { enqueueEvent, tick } from "../src/notify/service.ts";
import { NotificationsController, N_TEXT, tokenFromHash, statusLabel, type CallFn } from "../../lib/notificationsPage.ts";

const CONTACT = "help@example.com.au";
type C = ReturnType<typeof setup>;
function via(c: C, session: string | null): CallFn {
  return async (method, path, body) => {
    const r = await c.h.req(method, path, { token: session ?? undefined, body: method === "GET" || method === "DELETE" ? undefined : body });
    const t = await r.text(); let j: any = null; try { j = t ? JSON.parse(t) : null; } catch { /* */ }
    if (!r.ok) throw Object.assign(new Error(j?.error ?? "error"), { status: r.status, code: j?.error ?? "error" });
    return j;
  };
}
const ctl = (c: C, session: string | null, signed = true) => new NotificationsController(via(c, session), via(c, null), CONTACT, () => signed);

test("signed out: no call is made and the state says so", async () => {
  const c = setup("memory"); const n = ctl(c, null, false); await n.load();
  assert.equal(n.state.status, "signedout");
});

test("add, list, test, pause, route, remove: the secret never comes back into state", async () => {
  const c = setup("memory"); const { token } = await owner(c); const n = ctl(c, token);
  await n.load(); assert.equal(n.state.status, "ready"); assert.deepEqual(n.state.channels, []);
  assert.equal(await n.create("slack", "Ops", { url: SLACK }), true);
  assert.equal(n.state.channels.length, 1); assert.equal(n.state.channels[0].target, "hooks.slack.com");
  assert.match(n.state.message, /Slack channel added/);
  assert.equal(await n.create("telegram", "Phone", { token: TG_TOKEN, chatId: TG_CHAT }), true);
  const snap = JSON.stringify(n.state);
  for (const s of [SLACK.split("/").pop()!, TG_TOKEN, TG_TOKEN.split(":")[1]]) assert.ok(!snap.includes(s), "secret in controller state");
  const id = n.state.channels[0].id;
  await n.test(id); assert.equal(n.state.message, "Test message sent."); assert.ok(n.state.channels[0].lastOkAt);
  await n.setStatus(id, "paused"); assert.equal(n.state.channels[0].status, "paused"); assert.equal(statusLabel(n.state.channels[0]), "Paused");
  await n.saveRules(id, { minSeverity: "high", mode: "daily", quietHours: { start: "22:00", end: "07:00" } });
  assert.deepEqual([n.state.channels[0].rules.minSeverity, n.state.channels[0].rules.mode, n.state.channels[0].rules.quietHours], ["high", "daily", { start: "22:00", end: "07:00" }]);
  await n.remove(id); assert.equal(n.state.channels.length, 1);
});

test("a vendor failure shows a plain message, never the vendor's text", async () => {
  const c = setup("memory"); const { token } = await owner(c); const n = ctl(c, token);
  await n.create("slack", "Ops", { url: SLACK }); c.fx.queue.push({ status: 500, body: "secret internal detail" });
  await n.test(n.state.channels[0].id);
  assert.match(n.state.message, /did not go through \(http_500\)/); assert.ok(!n.state.message.includes("secret internal detail"));
});

test("bad input: the server's code becomes a sentence a person can act on", async () => {
  const c = setup("memory"); const { token } = await owner(c); const n = ctl(c, token); await n.load();
  assert.equal(await n.create("slack", "x", { url: "https://evil.example/hook" }), false);
  assert.equal(n.state.message, N_TEXT.url_host_not_slack);
  assert.equal(await n.create("telegram", "x", { token: "abc", chatId: "1" }), false); assert.equal(n.state.message, N_TEXT.invalid_bot_token);
  assert.equal(n.state.status, "ready", "a refused form does not close the page");
});

test("notifications not open (no seal keys): the page closes with the honest message", async () => {
  const c = setup("memory", { noKeys: true }); const { token } = await owner(c); const n = ctl(c, token); await n.load();
  assert.equal(await n.create("slack", "x", { url: SLACK }), false);
  assert.equal(n.state.status, "closed"); assert.match(n.state.message, /not open yet/); assert.ok(n.state.message.includes(CONTACT));
});

test("email links work with no sign-in: confirm, then the stop link", async () => {
  const c = setup("memory"); const { token, id } = await owner(c); const n = ctl(c, token);
  await n.create("email", "Boss", { to: "boss@example.com.au" });
  assert.match(n.state.message, /We emailed boss@example\.com\.au/); assert.equal(statusLabel(n.state.channels[0]), "Waiting for confirmation");
  const hash = "#" + c.h.mailer.outbox.at(-1)!.text.match(/#(confirm=nc_[0-9a-f]{32})/)![1];
  const t = tokenFromHash(hash)!; assert.equal(t.kind, "confirm");
  const anon = ctl(c, null, false); await anon.confirm(t.token); assert.match(anon.state.tokenMessage, /Confirmed/);
  await n.load(); assert.equal(n.state.channels[0].status, "active");
  await enqueueEvent(c.nd(), id, ev(1)); await tick(c.nd());
  const un = tokenFromHash("#" + c.h.mailer.outbox.at(-1)!.text.match(/#(unsubscribe=nu_[0-9a-f]{32})/)![1])!; assert.equal(un.kind, "unsubscribe");
  await anon.unsubscribe(un.token); assert.match(anon.state.tokenMessage, /will not email/);
  await n.load(); assert.equal(statusLabel(n.state.channels[0]), "Stopped by the recipient");
  await anon.confirm(t.token); assert.equal(anon.state.tokenMessage, N_TEXT.invalid_token, "a used link says so");
});

test("tokenFromHash only accepts well-formed tokens", () => {
  assert.equal(tokenFromHash("#confirm=nc_" + "a".repeat(32))?.kind, "confirm");
  assert.equal(tokenFromHash("#unsubscribe=nu_" + "0".repeat(32))?.kind, "unsubscribe");
  for (const h of ["", "#confirm=nu_" + "0".repeat(32), "#confirm=nc_short", "#confirm=nc_" + "G".repeat(32), "#x=confirm=nc_" + "0".repeat(32)]) assert.equal(tokenFromHash(h), null, h);
});

test("drift: every error code the notify backend can return has page text (or is send-time only)", () => {
  const dir = new URL("../src/notify/", import.meta.url);
  const codes = new Set<string>();
  for (const f of readdirSync(dir)) {
    const t = readFileSync(new URL(f, dir), "utf8");
    for (const m of t.matchAll(/(?:HttpError\(\d+,\s*|GuardError\(|RuleError\()"([a-z_]+)"/g)) if (!m[1].endsWith("_")) codes.add(m[1]);   // a trailing underscore is a prefix built with the vendor name
  }
  for (const k of ["slack", "discord", "teams"]) { codes.add("url_host_not_" + k); codes.add("url_path_not_" + k); }
  const sendTimeOnly = new Set(["resolve_failed", "resolved_private"]);
  const missing = [...codes].filter((x) => !sendTimeOnly.has(x) && !(x in N_TEXT));
  assert.deepEqual(missing, []);
});
