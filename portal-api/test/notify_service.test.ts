// Native notifiers end to end: routes, sealing, double opt-in, the outbox (retries, caps, quiet hours, digests, dedupe, leases), tenant isolation.
// Every case runs on BOTH stores (memory and D1 over FakeD1 with the real migrations). SYNTHETIC data, a mock fetch, a mock mailer.
import { test } from "node:test";
import assert from "node:assert/strict";
import { STORES, SLACK, DISCORD, TEAMS, TG_TOKEN, TG_CHAT, setup, owner, mk, ev, type Ctx } from "./notify_helpers.ts";
import { enqueueEvent, tick, RETRY_MS, CONFIRM_TTL_MS } from "../src/notify/service.ts";
import { sealSecret } from "../src/enterprise/seal.ts";
import { MemoryNotifyStore } from "../src/notify/store.ts";

const MIN = 60_000, HOUR = 3_600_000;
const advance = (c: Ctx, ms: number) => { c.h.clock.t += ms; };
// Count outbox rows per state through the store contract only (memory map or a D1 query), so one helper serves both stores.
async function states(c: Ctx): Promise<Record<string, number>> {
  const out: Record<string, number> = { pending: 0, held: 0, sent: 0, dead: 0 };
  const s = c.store as any;
  const all: any[] = s.outbox ? [...s.outbox.values()] : ((await s.db.prepare("SELECT state FROM notifier_outbox").all()).results);
  for (const r of all) out[r.state]++;
  return out;
}
const outboxRows = async (c: Ctx): Promise<any[]> => { const s = c.store as any; return s.outbox ? [...s.outbox.values()] : (await s.db.prepare("SELECT * FROM notifier_outbox ORDER BY created_at, id").all()).results; };
const SECRETS = [SLACK.split("/").pop()!, DISCORD.split("/").pop()!, "AbCdEfSyntheticSig", TG_TOKEN, TG_TOKEN.split(":")[1]];

for (const kind of STORES) {
  const T = (name: string, fn: (c: Ctx) => Promise<void>, o: { noKeys?: boolean } = {}) => test(`[${kind}] ${name}`, async () => fn(setup(kind, o)));

  T("create, list, get: a safe target hint only, the secret never appears in any response", async (c) => {
    const { token } = await owner(c);
    const made = [await mk(c, token, "slack", { url: SLACK }), await mk(c, token, "discord", { url: DISCORD }), await mk(c, token, "teams", { url: TEAMS }), await mk(c, token, "telegram", { token: TG_TOKEN, chatId: TG_CHAT })];
    assert.deepEqual(made.map((m) => m.status), [201, 201, 201, 201]);
    assert.deepEqual(made.map((m) => m.json.target), ["hooks.slack.com", "discord.com", "prod-12.australiaeast.logic.azure.com", `chat ${TG_CHAT}`]);
    const texts = [JSON.stringify(made.map((m) => m.json))];
    texts.push(await (await c.h.req("GET", "/app/notifiers", { token })).text());
    texts.push(await (await c.h.req("GET", `/app/notifiers/${made[0].json.id}`, { token })).text());
    texts.push(await (await c.h.req("PATCH", `/app/notifiers/${made[0].json.id}`, { token, body: { name: "renamed" } })).text());
    for (const t of texts) for (const s of SECRETS) assert.ok(!t.includes(s), "secret leaked in a response");
    assert.ok(texts.every((t) => !t.includes("tsl1.") && !t.includes("configSealed") && !t.includes("config_sealed")));
    assert.equal(JSON.parse(texts[1]).channels.length, 4);
  });

  T("at rest the destination is sealed (tsl1 envelope) and the plaintext is nowhere in the row", async (c) => {
    const { token, id } = await owner(c);
    const r = await mk(c, token, "telegram", { token: TG_TOKEN, chatId: TG_CHAT });
    const row = await c.store.getChannel(id, r.json.id);
    assert.ok(row!.configSealed.startsWith("tsl1.k1."));
    assert.ok(!JSON.stringify(row).includes(TG_TOKEN) && !JSON.stringify(row).includes(TG_TOKEN.split(":")[1]));
  });

  T("no INTEGRATION_SEAL_KEYS: writes fail closed with 503 and nothing is stored", async (c) => {
    const { token, id } = await owner(c);
    const r = await mk(c, token, "slack", { url: SLACK });
    assert.equal(r.status, 503); assert.equal(r.json.error, "notifier_unavailable");
    assert.equal(await c.store.countChannels(id), 0);
  }, { noKeys: true });

  T("no notify binding at all: 503, never a crash", async (c) => {
    const { token } = await owner(c); delete (c.h.deps as any).notify;
    assert.equal((await c.h.req("GET", "/app/notifiers", { token })).status, 503);
  });

  T("auth: every route needs a session, only the two token links do not", async (c) => {
    for (const [m, p] of [["GET", "/app/notifiers"], ["POST", "/app/notifiers"], ["GET", "/app/notifiers/nch_x"], ["PATCH", "/app/notifiers/nch_x"], ["DELETE", "/app/notifiers/nch_x"], ["POST", "/app/notifiers/nch_x/test"]])
      assert.equal((await c.h.req(m, p, m === "GET" || m === "DELETE" ? {} : { body: {} })).status, 401, `${m} ${p}`);
    assert.equal((await c.h.req("POST", "/notify/confirm", { body: { token: "nc_" + "0".repeat(32) } })).status, 400);
    assert.equal((await c.h.req("POST", "/notify/unsubscribe", { body: { token: "nu_" + "0".repeat(32) } })).status, 400);
    assert.equal((await c.h.req("GET", "/notify/confirm")).status, 405);
  });

  T("validation: kind, name, config, rules, hostile URLs", async (c) => {
    const { token } = await owner(c);
    const bad = async (body: unknown, want: string) => { const r = await c.h.req("POST", "/app/notifiers", { token, body }); assert.equal(r.status, 400, JSON.stringify(body)); assert.equal((await r.json() as any).error, want); };
    await bad({ kind: "sms", name: "x", config: {} }, "invalid_kind");
    await bad({ kind: "slack", name: "", config: { url: SLACK } }, "invalid_name");
    await bad({ kind: "slack", name: "x".repeat(61), config: { url: SLACK } }, "invalid_name");
    await bad({ kind: "slack", name: "x" }, "invalid_config");
    await bad({ kind: "slack", name: "x", config: { url: "http://hooks.slack.com/\u0073ervices/T0AAAAAAA/B0BBBBBBB/abcdefghijklmnopqrstuvwx" } }, "url_not_https");
    await bad({ kind: "slack", name: "x", config: { url: "https://169.254.169.254/" } }, "url_host");
    await bad({ kind: "discord", name: "x", config: { url: SLACK } }, "url_host_not_discord");
    await bad({ kind: "telegram", name: "x", config: { token: "nope", chatId: "1" } }, "invalid_bot_token");
    await bad({ kind: "telegram", name: "x", config: { token: TG_TOKEN, chatId: "a b" } }, "invalid_chat_id");
    await bad({ kind: "email", name: "x", config: { to: "not-an-email" } }, "invalid_email");
    await bad({ kind: "slack", name: "x", config: { url: SLACK }, rules: { tz: "Mars/Base" } }, "invalid_tz");
    const r = await c.h.req("POST", "/app/notifiers", { token, body: "{" as never }); assert.equal(r.status, 400);
    assert.equal(c.fx.calls.length, 0, "creation never calls out");
  });

  T("limit: 20 channels per account, the 21st is a 409", async (c) => {
    const { token } = await owner(c);
    for (let i = 0; i < 20; i++) assert.equal((await mk(c, token, "slack", { url: SLACK })).status, 201);
    const r = await mk(c, token, "slack", { url: SLACK }); assert.equal(r.status, 409); assert.equal(r.json.error, "channel_limit");
    const o2 = await owner(c, "second@example.com.au"); assert.equal((await mk(c, o2.token, "slack", { url: SLACK })).status, 201, "another account has its own budget");
  });

  T("tenant isolation: another account gets 404 on get, patch, delete and test, and sees an empty list", async (c) => {
    const a = await owner(c), b = await owner(c, "other@example.com.au");
    const ch = (await mk(c, a.token, "slack", { url: SLACK })).json.id;
    for (const [m, p, body] of [["GET", `/app/notifiers/${ch}`], ["PATCH", `/app/notifiers/${ch}`, { name: "x" }], ["DELETE", `/app/notifiers/${ch}`], ["POST", `/app/notifiers/${ch}/test`]] as [string, string, unknown?][])
      assert.equal((await c.h.req(m, p, { token: b.token, body })).status, 404, `${m} ${p}`);
    assert.deepEqual(((await (await c.h.req("GET", "/app/notifiers", { token: b.token })).json()) as any).channels, []);
    assert.equal(c.fx.calls.length, 0);
    assert.equal((await c.h.req("GET", `/app/notifiers/${ch}`, { token: a.token })).status, 200);
  });

  T("test-send: slack, discord, teams, telegram each post their own payload shape to their own host", async (c) => {
    const { token } = await owner(c);
    const ids: Record<string, string> = {};
    for (const [k, cfg] of [["slack", { url: SLACK }], ["discord", { url: DISCORD }], ["teams", { url: TEAMS }], ["telegram", { token: TG_TOKEN, chatId: TG_CHAT }]] as [string, object][]) ids[k] = (await mk(c, token, k, cfg)).json.id;
    for (const k of Object.keys(ids)) { const r = await (await c.h.req("POST", `/app/notifiers/${ids[k]}/test`, { token })).json() as any; assert.deepEqual([k, r.ok, r.status], [k, true, 200]); }
    const [s, d, t, g] = c.fx.calls;
    assert.equal(s.url, SLACK); assert.ok(Array.isArray(s.body.blocks)); assert.equal(s.body.blocks[0].text.text, "TITANOS test message");
    assert.equal(d.url, DISCORD); assert.deepEqual(d.body.allowed_mentions, { parse: [] });
    assert.ok(t.url.startsWith("https://prod-12.australiaeast.logic.azure.com/workflows/")); assert.equal(t.body.attachments[0].contentType, "application/vnd.microsoft.card.adaptive");
    assert.equal(g.url, `https://api.telegram.org/bot${TG_TOKEN}/sendMessage`); assert.equal(g.body.chat_id, TG_CHAT); assert.ok(!("parse_mode" in g.body));
    for (const x of c.fx.calls) { assert.equal(x.init.redirect, "manual"); assert.equal((x.init.headers as any)["user-agent"], "TITANOS-Integrations/1"); assert.equal(x.init.method, "POST"); }
    const list = await (await c.h.req("GET", "/app/notifiers", { token })).json() as any;
    assert.ok(list.channels.every((x: any) => x.lastOkAt === c.h.clock.t && x.lastError === null));
  });

  T("test-send failure reports a short code, records it, and never echoes the vendor reply or the URL", async (c) => {
    const { token } = await owner(c);
    const id = (await mk(c, token, "telegram", { token: TG_TOKEN, chatId: TG_CHAT })).json.id;
    c.fx.queue.push({ status: 400, body: `{"ok":false,"description":"Bad Request: chat not found ${TG_TOKEN} https://api.telegram.org/bot${TG_TOKEN}"}` });
    const r = await c.h.req("POST", `/app/notifiers/${id}/test`, { token }); const t = await r.text();
    assert.equal(JSON.parse(t).ok, false); assert.equal(JSON.parse(t).error, "http_400");
    for (const s of SECRETS) assert.ok(!t.includes(s));
    const g = await (await c.h.req("GET", `/app/notifiers/${id}`, { token })).text();
    assert.ok(g.includes("http_400")); for (const s of SECRETS) assert.ok(!g.includes(s));
    c.fx.queue.push({ throws: true });
    const u = await (await c.h.req("POST", `/app/notifiers/${id}/test`, { token })).json() as any; assert.equal(u.error, "unreachable");
  });

  T("redirects are never followed: a 302 is a refused delivery", async (c) => {
    const { token } = await owner(c);
    const id = (await mk(c, token, "slack", { url: SLACK })).json.id;
    c.fx.queue.push({ status: 302, headers: { location: "http://169.254.169.254/" } });
    const r = await (await c.h.req("POST", `/app/notifiers/${id}/test`, { token })).json() as any;
    assert.equal(r.ok, false); assert.equal(r.error, "redirect_refused"); assert.equal(c.fx.calls.length, 1);
  });

  T("email double opt-in: pending until the recipient confirms, nothing sent before, expiry and reuse refused", async (c) => {
    const { token, id } = await owner(c);
    const r = await mk(c, token, "email", { to: "Boss@Example.com.au" });
    assert.equal(r.status, 201); assert.equal(r.json.status, "pending"); assert.equal(r.json.target, "boss@example.com.au");
    const mail = c.h.mailer.outbox.filter((m) => m.to === "boss@example.com.au"); assert.equal(mail.length, 1);
    const tok = mail[0].text.match(/#confirm=(nc_[0-9a-f]{32})/)![1];
    assert.equal((await c.h.req("POST", `/app/notifiers/${r.json.id}/test`, { token })).status, 409, "no test mail to an unconfirmed address");
    assert.equal(c.h.mailer.outbox.filter((m) => m.to === "boss@example.com.au").length, 1);
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(1)), { [r.json.id]: "skipped" });
    assert.equal((await c.h.req("PATCH", `/app/notifiers/${r.json.id}`, { token, body: { status: "active" } })).status, 409, "the owner cannot flip it on by hand");
    const ok = await c.h.req("POST", "/notify/confirm", { body: { token: tok } });
    assert.equal(ok.status, 200);
    assert.equal(((await (await c.h.req("GET", `/app/notifiers/${r.json.id}`, { token })).json()) as any).status, "active");
    assert.equal((await c.h.req("POST", "/notify/confirm", { body: { token: tok } })).status, 400, "single use");
    // expiry
    const r2 = await mk(c, token, "email", { to: "late@example.com.au" });
    const t2 = c.h.mailer.outbox.filter((m) => m.to === "late@example.com.au")[0].text.match(/#confirm=(nc_[0-9a-f]{32})/)![1];
    advance(c, CONFIRM_TTL_MS + 1);
    assert.equal((await c.h.req("POST", "/notify/confirm", { body: { token: t2 } })).status, 400);
    assert.equal(((await (await c.h.req("GET", `/app/notifiers/${r2.json.id}`, { token })).json()) as any).status, "pending");
  });

  T("email: alerts carry an unsubscribe link, one click pauses the channel, and nothing more is sent", async (c) => {
    const { token, id } = await owner(c);
    const r = await mk(c, token, "email", { to: "boss@example.com.au" });
    await c.h.req("POST", "/notify/confirm", { body: { token: c.h.mailer.outbox.at(-1)!.text.match(/#confirm=(nc_[0-9a-f]{32})/)![1] } });
    await enqueueEvent(c.nd(), id, ev(1)); const res = await tick(c.nd());
    assert.equal(res.sent, 1);
    const m = c.h.mailer.outbox.at(-1)!; assert.equal(m.to, "boss@example.com.au"); assert.match(m.subject, /New finding on example\.com\.au/);
    const unsub = m.text.match(/#unsubscribe=(nu_[0-9a-f]{32})/)![1];
    assert.equal((await c.h.req("POST", "/notify/unsubscribe", { body: { token: unsub } })).status, 200);
    assert.equal((await c.h.req("POST", "/notify/unsubscribe", { body: { token: unsub } })).status, 200, "idempotent");
    const g = await (await c.h.req("GET", `/app/notifiers/${r.json.id}`, { token })).json() as any; assert.equal(g.status, "paused"); assert.equal(g.lastError, "unsubscribed");
    const before = c.h.mailer.outbox.length;
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(2)), { [r.json.id]: "skipped" }); await tick(c.nd());
    assert.equal(c.h.mailer.outbox.length, before);
  });

  T("email: after an unsubscribe the owner can neither switch the channel on nor send it a test mail (rev-sec)", async (c) => {
    const { token } = await owner(c);
    const r = await mk(c, token, "email", { to: "boss@example.com.au" });
    await c.h.req("POST", "/notify/confirm", { body: { token: c.h.mailer.outbox.at(-1)!.text.match(/#confirm=(nc_[0-9a-f]{32})/)![1] } });
    await c.h.req("POST", `/app/notifiers/${r.json.id}/test`, { token });
    const unsub = c.h.mailer.outbox.at(-1)!.text.match(/#unsubscribe=(nu_[0-9a-f]{32})/)![1];
    assert.equal((await c.h.req("POST", "/notify/unsubscribe", { body: { token: unsub } })).status, 200);
    const before = c.h.mailer.outbox.length;
    for (const body of [{ status: "active" }, { status: "active", config: { to: "boss@example.com.au" } }]) {
      const p = await c.h.req("PATCH", `/app/notifiers/${r.json.id}`, { token, body });
      assert.equal(p.status, 409); assert.equal(((await p.json()) as any).error, "recipient_unsubscribed");
    }
    assert.equal((await c.h.req("POST", `/app/notifiers/${r.json.id}/test`, { token })).status, 409, "no test mail to an unsubscribed address");
    assert.equal(c.h.mailer.outbox.length, before, "nothing was mailed");
    const g = await (await c.h.req("GET", `/app/notifiers/${r.json.id}`, { token })).json() as any; assert.equal(g.status, "paused");
    // a new address is a new opt-in: it goes to pending and mails only a confirmation request
    const n = await c.h.req("PATCH", `/app/notifiers/${r.json.id}`, { token, body: { config: { to: "other@example.com.au" } } });
    assert.equal(n.status, 200); assert.equal(((await n.json()) as any).status, "pending");
  });

  T("email: a mailer outage at creation leaves no channel behind", async (c) => {
    const { token, id } = await owner(c);
    c.h.deps.mailer = { async send() { throw new Error("down"); } };
    const r = await mk(c, token, "email", { to: "boss@example.com.au" }); assert.equal(r.status, 503);
    assert.equal(await c.store.countChannels(id), 0);
  });

  T("email: changing the address starts a fresh opt-in", async (c) => {
    const { token } = await owner(c);
    const r = await mk(c, token, "email", { to: "one@example.com.au" });
    await c.h.req("POST", "/notify/confirm", { body: { token: c.h.mailer.outbox.at(-1)!.text.match(/#confirm=(nc_[0-9a-f]{32})/)![1] } });
    const p = await (await c.h.req("PATCH", `/app/notifiers/${r.json.id}`, { token, body: { config: { to: "two@example.com.au" } } })).json() as any;
    assert.equal(p.status, "pending"); assert.equal(p.target, "two@example.com.au");
    assert.equal(c.h.mailer.outbox.at(-1)!.to, "two@example.com.au");
  });

  T("outbox: an event reaches a slack channel as a Block Kit message with the proof button, once (dedupe)", async (c) => {
    const { token, id } = await owner(c);
    const ch = (await mk(c, token, "slack", { url: SLACK })).json.id;
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(1)), { [ch]: "pending" });
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(1)), { [ch]: "duplicate" }, "same event");
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(99, {}, { check: "spf_1", episode: 1 })), { [ch]: "duplicate" }, "same domain, check and episode under a new event id");
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(100, {}, { check: "spf_1", episode: 2 })), { [ch]: "pending" }, "a new episode is new news");
    const r = await tick(c.nd()); assert.deepEqual([r.claimed, r.sent], [2, 2]);
    const body = c.fx.calls[0].body;
    assert.equal(body.blocks[0].text.text, "New finding on example.com.au: SPF record is too permissive");
    assert.equal(body.blocks.find((b: any) => b.type === "actions").elements[0].url, "https://titanos.tech/app/findings#spf");
    assert.deepEqual(await states(c), { pending: 0, held: 0, sent: 2, dead: 0 });
    assert.equal((await tick(c.nd())).claimed, 0, "nothing is sent twice");
  });

  T("routing rules: severity floor, event types and domain filter decide who hears what", async (c) => {
    const { token, id } = await owner(c);
    const hi = (await mk(c, token, "slack", { url: SLACK }, { rules: { minSeverity: "high" } })).json.id;
    const all = (await mk(c, token, "discord", { url: DISCORD }, { rules: { minSeverity: "info", events: ["*"] } })).json.id;
    const dom = (await mk(c, token, "teams", { url: TEAMS }, { rules: { domains: ["other.com.au"] } })).json.id;
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(1, {}, { severity: "low" })), { [hi]: "skipped", [all]: "pending", [dom]: "skipped" });
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(2, { type: "report.ready" })), { [hi]: "pending", [all]: "pending", [dom]: "skipped" }, "the severity floor applies to findings only");
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(3, {}, { severity: "critical" })), { [hi]: "pending", [all]: "pending", [dom]: "skipped" });
    assert.deepEqual(await enqueueEvent(c.nd(), "acc_someone_else", ev(4)), {}, "other accounts have no channels here");
  });

  T("a paused channel is skipped, a re-enabled one works again", async (c) => {
    const { token, id } = await owner(c);
    const ch = (await mk(c, token, "slack", { url: SLACK })).json.id;
    await c.h.req("PATCH", `/app/notifiers/${ch}`, { token, body: { status: "paused" } });
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(1)), { [ch]: "skipped" });
    await c.h.req("PATCH", `/app/notifiers/${ch}`, { token, body: { status: "active" } });
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(2)), { [ch]: "pending" });
  });

  T("retries follow the schedule to the minute, honour Retry-After, and the sixth failure is dead and marks the channel failing", async (c) => {
    const { token, id } = await owner(c);
    const ch = (await mk(c, token, "slack", { url: SLACK })).json.id;
    c.fx.set({ status: 500, body: "boom" });
    await enqueueEvent(c.nd(), id, ev(1));
    for (let i = 0; i < RETRY_MS.length; i++) {
      const r = await tick(c.nd()); assert.deepEqual([r.claimed, r.retried], [1, 1], `attempt ${i + 1}`);
      advance(c, RETRY_MS[i] - 1); assert.equal((await tick(c.nd())).claimed, 0, "not due one millisecond early");
      advance(c, 1);
    }
    const last = await tick(c.nd()); assert.deepEqual([last.claimed, last.dead], [1, 1]);
    assert.deepEqual(await states(c), { pending: 0, held: 0, sent: 0, dead: 1 });
    const g = await (await c.h.req("GET", `/app/notifiers/${ch}`, { token })).json() as any; assert.equal(g.status, "failing"); assert.equal(g.lastError, "http_500");
    assert.equal(c.fx.calls.length, RETRY_MS.length + 1);
    assert.deepEqual(await enqueueEvent(c.nd(), id, ev(2)), { [ch]: "skipped" }, "a failing channel stops taking events until the owner re-enables it");
    c.fx.set({ status: 200, body: "ok" });
    assert.equal(((await (await c.h.req("POST", `/app/notifiers/${ch}/test`, { token })).json()) as any).ok, true);
    assert.equal(((await (await c.h.req("GET", `/app/notifiers/${ch}`, { token })).json()) as any).status, "active", "a good test send heals it");
  });

  T("429 with Retry-After waits at least that long, capped at one hour", async (c) => {
    const { token, id } = await owner(c); await mk(c, token, "slack", { url: SLACK });
    c.fx.queue.push({ status: 429, headers: { "retry-after": "900" } });
    await enqueueEvent(c.nd(), id, ev(1)); await tick(c.nd());
    const [row] = await outboxRows(c); assert.equal(row.next_attempt_at ?? row.nextAttemptAt, c.h.clock.t + 900_000);
    c.fx.queue.push({ status: 429, headers: { "retry-after": "999999" } });
    advance(c, 900_000); await tick(c.nd());
    const [row2] = await outboxRows(c); assert.equal(row2.next_attempt_at ?? row2.nextAttemptAt, c.h.clock.t + 3_600_000);
  });

  T("a deleted hook (404 or 410) is dead at once, no retries, and the channel shows failing", async (c) => {
    const { token, id } = await owner(c);
    const ch = (await mk(c, token, "discord", { url: DISCORD })).json.id;
    c.fx.queue.push({ status: 404, body: '{"message":"Unknown Webhook","code":10015}' });
    await enqueueEvent(c.nd(), id, ev(1)); const r = await tick(c.nd());
    assert.deepEqual([r.sent, r.retried, r.dead], [0, 0, 1]); assert.equal(c.fx.calls.length, 1);
    assert.equal(((await (await c.h.req("GET", `/app/notifiers/${ch}`, { token })).json()) as any).status, "failing");
  });

  T("30 messages an hour per channel: the 31st is held, and leaves as ONE message once the hour has passed", async (c) => {
    const { token, id } = await owner(c);
    await mk(c, token, "slack", { url: SLACK });
    for (let i = 0; i < 33; i++) await enqueueEvent(c.nd(), id, ev(i, {}, { check: `chk_${i}` }));
    assert.deepEqual(await states(c), { pending: 30, held: 3, sent: 0, dead: 0 });
    await tick(c.nd()); await tick(c.nd());
    assert.equal(c.fx.calls.length, 30, "the cap holds: the tick drains 30 and the held three wait");
    assert.deepEqual(await states(c), { pending: 0, held: 3, sent: 30, dead: 0 });
    advance(c, HOUR + MIN); const r = await tick(c.nd());
    assert.equal(r.digests, 1); assert.equal(c.fx.calls.length, 31);
    assert.match(c.fx.calls[30].body.blocks[0].text.text, /^TITANOS digest: 3 updates$/);
    assert.deepEqual(await states(c), { pending: 0, held: 0, sent: 33, dead: 0 });
  });

  T("quiet hours (22:00 to 07:00 Brisbane): events wait, then leave as one message at 07:00", async (c) => {
    const { token, id } = await owner(c);
    await mk(c, token, "slack", { url: SLACK }, { rules: { quietHours: { start: "22:00", end: "07:00" } } });
    advance(c, 13 * HOUR);                                   // fixture clock is 10:00 Brisbane, so this is 23:00
    await enqueueEvent(c.nd(), id, ev(1)); await enqueueEvent(c.nd(), id, ev(2, {}, { check: "dmarc" }));
    assert.deepEqual(await states(c), { pending: 0, held: 2, sent: 0, dead: 0 });
    await tick(c.nd()); assert.equal(c.fx.calls.length, 0, "silent at night");
    advance(c, 7 * HOUR + 59 * MIN); await tick(c.nd()); assert.equal(c.fx.calls.length, 0, "06:59 is still quiet");
    advance(c, MIN); const r = await tick(c.nd());
    assert.equal(r.digests, 1); assert.equal(c.fx.calls.length, 1); assert.match(c.fx.calls[0].body.blocks[0].text.text, /digest: 2 updates/);
  });

  T("daily digest: a day of findings is one message at 08:00 local, then the next day is new", async (c) => {
    const { token, id } = await owner(c);
    await mk(c, token, "email", { to: "boss@example.com.au" }, { rules: { mode: "daily" } });
    await c.h.req("POST", "/notify/confirm", { body: { token: c.h.mailer.outbox.at(-1)!.text.match(/#confirm=(nc_[0-9a-f]{32})/)![1] } });
    advance(c, -3 * HOUR);                                   // 07:00 Brisbane: before the digest hour
    for (let i = 0; i < 3; i++) await enqueueEvent(c.nd(), id, ev(i, {}, { check: `c${i}` }));
    const mailBefore = c.h.mailer.outbox.length;
    await tick(c.nd()); assert.equal(c.h.mailer.outbox.length, mailBefore, "held until 08:00");
    advance(c, HOUR); const r = await tick(c.nd());
    assert.equal(r.digests, 1); assert.equal(c.h.mailer.outbox.length, mailBefore + 1);
    const m = c.h.mailer.outbox.at(-1)!; assert.equal(m.subject, "TITANOS digest: 3 updates"); assert.match(m.text, /Stop these emails: /);
    await enqueueEvent(c.nd(), id, ev(10, {}, { check: "later" })); await tick(c.nd());
    assert.equal(c.h.mailer.outbox.length, mailBefore + 1, "one digest a day");
    advance(c, 24 * HOUR); assert.equal((await tick(c.nd())).digests, 1);
  });

  T("two ticks racing on the same row send it once (lease)", async (c) => {
    const { token, id } = await owner(c);
    await mk(c, token, "slack", { url: SLACK });
    await enqueueEvent(c.nd(), id, ev(1));
    const [a, b] = await Promise.all([tick(c.nd()), tick(c.nd())]);
    assert.equal(a.claimed + b.claimed, 1); assert.equal(c.fx.calls.length, 1);
  });

  T("a sealed config copied onto another channel does not open (AAD binds account and channel)", async (c) => {
    const { token, id } = await owner(c);
    const a = (await mk(c, token, "slack", { url: SLACK })).json.id, b = (await mk(c, token, "slack", { url: SLACK })).json.id;
    const ra = await c.store.getChannel(id, a);
    await c.store.updateChannel(id, b, { configSealed: ra!.configSealed }, c.h.clock.t);
    await enqueueEvent(c.nd(), id, ev(1));
    // channel a is fine, channel b cannot open the copied envelope and goes dead without a request
    const r = await tick(c.nd()); assert.equal(r.sent, 1); assert.equal(r.dead, 1); assert.equal(c.fx.calls.length, 1);
    assert.equal(((await (await c.h.req("POST", `/app/notifiers/${b}/test`, { token })).json()) as any).error, "config_unreadable");
  });

  T("a destination that now resolves to a private address is refused at send time, with no request made", async (c) => {
    const { token, id } = await owner(c);
    await mk(c, token, "slack", { url: SLACK });
    (c.binding as any).resolveHost = async () => ["10.0.0.5"];
    await enqueueEvent(c.nd(), id, ev(1)); const r = await tick(c.nd());
    assert.equal(r.dead, 1); assert.equal(c.fx.calls.length, 0);
  });

  T("a sealed URL that no longer passes the guard (stale or tampered row) is refused at send time", async (c) => {
    const { token, id } = await owner(c);
    const ch = (await mk(c, token, "slack", { url: SLACK })).json.id;
    const evil = await sealSecret(c.ring, JSON.stringify({ url: "https://169.254.169.254/latest/meta-data/" }), `${id}|notifier|${ch}`);
    await c.store.updateChannel(id, ch, { configSealed: evil }, c.h.clock.t);
    await enqueueEvent(c.nd(), id, ev(1)); await tick(c.nd());
    assert.equal(c.fx.calls.length, 0);
  });

  T("delete removes the channel and its queued rows", async (c) => {
    const { token, id } = await owner(c);
    const ch = (await mk(c, token, "slack", { url: SLACK })).json.id;
    await enqueueEvent(c.nd(), id, ev(1));
    assert.equal((await c.h.req("DELETE", `/app/notifiers/${ch}`, { token })).status, 200);
    assert.equal((await outboxRows(c)).length, 0); assert.equal((await tick(c.nd())).claimed, 0); assert.equal(c.fx.calls.length, 0);
    assert.equal((await c.h.req("DELETE", `/app/notifiers/${ch}`, { token })).status, 404);
  });

  T("old finished rows are purged after 30 days", async (c) => {
    const { token, id } = await owner(c);
    await mk(c, token, "slack", { url: SLACK });
    await enqueueEvent(c.nd(), id, ev(1)); await tick(c.nd());
    assert.equal((await outboxRows(c)).length, 1);
    advance(c, 31 * 24 * HOUR); await tick(c.nd()); assert.equal((await outboxRows(c)).length, 0);
  });
}

test("a runaway finding is trimmed before it is stored (the row cap cannot be tripped)", async () => {
  const c = setup("d1"); const { token, id } = await owner(c);
  const ch = (await mk(c, token, "slack", { url: SLACK })).json.id;
  const r = await enqueueEvent(c.nd(), id, ev(1, {}, { detail: "x".repeat(200_000), title: "y".repeat(200_000) }));
  assert.deepEqual(r, { [ch]: "pending" });
  const [row] = await outboxRows(c); assert.ok(String(row.event_json).length < 4000);
});
