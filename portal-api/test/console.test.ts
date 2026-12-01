// w52/console: the integrations console route (GET /app/integrations/console), driven through the real Worker handler.
// The spec tables (webhook_endpoint, outbound_delivery, notifier_channel, ...) belong to other lanes and have no migration on this
// branch, so the tests create them on the fake D1 with the exact columns docs/INTEGRATIONS_ARCHITECTURE.md names. SYNTHETIC data.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { FakeD1 } from "./d1_fake.ts";
import { handle } from "../src/index.ts";
import { safeMessage, hostOnly, buildConsole } from "../src/console.ts";

const ORIGIN = "https://titanos.tech";
const WEBHOOK_SQL = `CREATE TABLE webhook_endpoint(id TEXT PRIMARY KEY, account_id TEXT NOT NULL, url TEXT NOT NULL, description TEXT, status TEXT NOT NULL, secret_sealed TEXT, created_at INTEGER NOT NULL);
CREATE TABLE outbound_delivery(id TEXT PRIMARY KEY, account_id TEXT NOT NULL, target_kind TEXT NOT NULL, target_id TEXT NOT NULL, event_id TEXT, state TEXT NOT NULL, attempt INTEGER, last_status INTEGER, last_error TEXT, created_at INTEGER NOT NULL, delivered_at INTEGER);`;
const SIEM_SQL = `CREATE TABLE siem_destination(id TEXT PRIMARY KEY, account_id TEXT NOT NULL, kind TEXT);`;

function get(h: ReturnType<typeof make>, token: string | undefined, db?: FakeD1, method = "GET") {
  return handle(new Request("https://api.test/app/integrations/console", { method, headers: token ? { authorization: `Bearer ${token}` } : {} }), { TITANOS_SITE_ORIGIN: ORIGIN, DB: db as any }, h.deps);
}

test("requires a session: no token and an API key are both refused", async () => {
  const h = make();
  assert.equal((await get(h, undefined)).status, 401);
  const s = await h.login("owner@example.com.au");
  const k = await (await h.req("POST", "/keys", { token: s.session, body: { scopes: ["catalogue:read"] } })).json() as any;
  const r = await get(h, k.key);
  assert.ok(r.status === 401 || r.status === 403, `api key must not open the console, got ${r.status}`);
});

test("only GET is served", async () => {
  const h = make(); const s = await h.login("owner@example.com.au");
  assert.equal((await get(h, s.session, undefined, "POST")).status, 405);
});

test("no D1 binding: keys are real, every other area says not open yet and nothing is invented", async () => {
  const h = make(); const s = await h.login("owner@example.com.au");
  await h.req("POST", "/keys", { token: s.session, body: { scopes: ["catalogue:read"] } });
  const v = await (await get(h, s.session)).json() as any;
  assert.deepEqual(v.sections.map((x: any) => x.id), ["keys", "webhooks", "notifiers", "psa", "siem", "dns", "data"]);
  const keys = v.sections[0]; assert.deepEqual([keys.available, keys.connected], [true, 1]);
  for (const x of v.sections.slice(1)) { assert.equal(x.available, false, x.id); assert.equal(x.connected, 0, x.id); assert.match(x.note, /Not open yet/); }
  assert.equal(v.items.length, 1); assert.equal(v.items[0].section, "keys"); assert.deepEqual(v.recentErrors, []);
  assert.doesNotMatch(JSON.stringify(v), /tk_[0-9a-f]{40}/, "a full key secret never appears");
});

test("revoked keys are not counted as connected", async () => {
  const h = make(); const s = await h.login("owner@example.com.au");
  const k = await (await h.req("POST", "/keys", { token: s.session, body: { scopes: ["catalogue:read"] } })).json() as any;
  await h.req("DELETE", `/keys/${k.id}`, { token: s.session });
  const v = await (await get(h, s.session)).json() as any;
  assert.equal(v.sections[0].connected, 0); assert.equal(v.items.length, 0);
});

test("D1 present but the other lanes' tables absent: still honest", async () => {
  const h = make(); const s = await h.login("owner@example.com.au"); const db = new FakeD1();
  const v = await (await get(h, s.session, db)).json() as any;
  assert.ok(v.sections.slice(1).every((x: any) => x.available === false));
});

test("webhooks: status, last delivery, errors, host only, per account", async () => {
  const h = make(); const s = await h.login("owner@example.com.au"); const o = await h.login("other@example.com.au"); const db = new FakeD1();
  db.sql.exec(WEBHOOK_SQL + SIEM_SQL);
  const T = 1_800_000_000_000;
  const ins = (q: string, ...p: unknown[]) => db.sql.prepare(q).run(...(p as any[]));
  ins("INSERT INTO webhook_endpoint VALUES (?,?,?,?,?,?,?)", "we_ok", s.account.id, "https://hooks.example.com/secret/path?token=abc", "Ops channel", "active", "tsl1.SEALED", T);
  ins("INSERT INTO webhook_endpoint VALUES (?,?,?,?,?,?,?)", "we_bad", s.account.id, "https://bad.example.com/x", null, "active", "tsl1.SEALED", T - 1);
  ins("INSERT INTO webhook_endpoint VALUES (?,?,?,?,?,?,?)", "we_off", s.account.id, "https://off.example.com/x", "Old", "disabled", "tsl1.SEALED", T - 2);
  ins("INSERT INTO webhook_endpoint VALUES (?,?,?,?,?,?,?)", "we_other", o.account.id, "https://other.example.com/x", "Not yours", "active", "tsl1.SEALED", T);
  const del = (id: string, acct: string, kind: string, tgt: string, st: string, code: number | null, err: string | null, at: number, done: number | null) => ins("INSERT INTO outbound_delivery VALUES (?,?,?,?,?,?,?,?,?,?,?)", id, acct, kind, tgt, "evt_1", st, 1, code, err, at, done);
  del("d1", s.account.id, "webhook", "we_ok", "success", 200, null, T + 10, T + 11);
  del("d2", s.account.id, "webhook", "we_bad", "dead", 500, "HTTP 500 from https://bad.example.com/x?key=tk_0123456789abcdef0123456789abcdef", T + 20, null);
  del("d3", s.account.id, "webhook", "we_bad", "success", 200, null, T + 5, T + 6);
  del("d4", o.account.id, "webhook", "we_other", "dead", 500, "other account error", T + 30, null);
  ins("INSERT INTO siem_destination VALUES (?,?,?)", "sd1", s.account.id, "splunk");
  const v = await (await get(h, s.session, db)).json() as any;
  const wh = v.sections.find((x: any) => x.id === "webhooks");
  assert.deepEqual([wh.available, wh.connected, wh.failing], [true, 3, 1]);
  const by = Object.fromEntries(v.items.filter((i: any) => i.section === "webhooks").map((i: any) => [i.id, i]));
  assert.equal(by.we_ok.status, "healthy"); assert.equal(by.we_ok.name, "Ops channel"); assert.equal(by.we_ok.lastDeliveryAt, T + 11);
  assert.equal(by.we_bad.status, "failing"); assert.equal(by.we_bad.name, "bad.example.com"); assert.equal(by.we_bad.deadCount, 1);
  assert.equal(by.we_off.status, "disabled"); assert.equal(by.we_off.enabled, false);
  assert.equal(by.we_other, undefined, "another account's endpoint never appears");
  assert.equal(v.recentErrors.length, 1); assert.equal(v.recentErrors[0].targetId, "we_bad");
  const text = JSON.stringify(v);
  assert.doesNotMatch(text, /secret\/path|token=abc|key=tk_|tk_0123|SEALED|other account error|hooks\.example\.com\/secret/);
  assert.deepEqual(v.sections.find((x: any) => x.id === "siem"), { id: "siem", label: "SIEM", href: "/app/integrations/siem", available: true, connected: 1, failing: 0, note: "Findings and events into your security log tool." });
});

test("a failing deliveries table degrades to an empty list, never a 500", async () => {
  const h = make(); const s = await h.login("owner@example.com.au"); const db = new FakeD1();
  db.sql.exec("CREATE TABLE outbound_delivery(id TEXT); CREATE TABLE webhook_endpoint(id TEXT);");   // wrong shape on purpose
  const r = await get(h, s.session, db); assert.equal(r.status, 200);
  const v = await r.json() as any; assert.deepEqual(v.recentErrors, []);
});

test("safeMessage and hostOnly", () => {
  assert.equal(hostOnly("https://a.example.com/p?q=1"), "a.example.com"); assert.equal(hostOnly("http://a.example.com"), ""); assert.equal(hostOnly("nope"), "");
  assert.equal(safeMessage("fail at https://x.example.com/a/b?t=1 now"), "fail at https://x.example.com/... now");
  assert.equal(safeMessage("whsec_abcdef123456 leaked"), "[removed] leaked");
  assert.ok(safeMessage("x".repeat(500)).length <= 160); assert.equal(safeMessage(null), "");
});

test("response carries the shared security headers and no wildcard CORS", async () => {
  const h = make(); const s = await h.login("owner@example.com.au");
  const r = await get(h, s.session);
  assert.equal(r.headers.get("cache-control"), "no-store"); assert.notEqual(r.headers.get("access-control-allow-origin"), "*");
});

test("buildConsole is read-only: no write statement is issued", async () => {
  const h = make(); const s = await h.login("owner@example.com.au"); const db = new FakeD1(); db.sql.exec(WEBHOOK_SQL);
  await buildConsole(h.deps, { id: s.account.id } as any, db as any);
  assert.ok(db.log.every((q) => /^\s*SELECT/i.test(q)), db.log.join("\n"));
});
