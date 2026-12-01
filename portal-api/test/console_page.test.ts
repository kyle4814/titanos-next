// w52/console: the page controller (lib/integrationsConsole.ts) driven against the REAL Worker handler. SYNTHETIC data.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { FakeD1 } from "./d1_fake.ts";
import { handle } from "../src/index.ts";
import { ConsoleController, lastDeliveryText, safeHref, toItem, toSection, type CallFn } from "../../lib/integrationsConsole.ts";

const EMAIL = "help@example.com.au";
function via(h: ReturnType<typeof make>, session: string | null, db?: FakeD1): CallFn {
  return async (method, path, body) => {
    const r = await handle(new Request("https://api.test" + path, { method, headers: session ? { authorization: `Bearer ${session}` } : {}, body: body ? JSON.stringify(body) : undefined }), { TITANOS_SITE_ORIGIN: "https://titanos.tech", DB: db as any }, h.deps);
    const t = await r.text(); let j: any = null; try { j = t ? JSON.parse(t) : null; } catch { /* */ }
    if (!r.ok) throw Object.assign(new Error(j?.error ?? "error"), { status: r.status, code: j?.error ?? "error" });
    return j;
  };
}

test("signed out: no call is made", async () => {
  const h = make(); let called = 0; const c = new ConsoleController(async () => { called++; return {}; }, EMAIL, () => false);
  await c.load(); assert.equal(c.state.status, "signedout"); assert.equal(called, 0);
});
test("a 401 from the server becomes signed out; a 503 becomes closed with the honest text", async () => {
  const h = make();
  const a = new ConsoleController(via(h, "ss_bad"), EMAIL, () => true); await a.load(); assert.equal(a.state.status, "signedout");
  const b = new ConsoleController(async () => { throw Object.assign(new Error("x"), { status: 503, code: "store_unavailable" }); }, EMAIL, () => true);
  await b.load(); assert.equal(b.state.status, "closed"); assert.match(b.state.message, /not open yet/);
  const c = new ConsoleController(async () => { throw new Error("net"); }, EMAIL, () => true); await c.load();
  assert.equal(c.state.status, "error"); assert.match(c.state.message, new RegExp(EMAIL));
});
test("ready: sections in order, keys real, other areas unavailable with no D1", async () => {
  const h = make(); const s = await h.login("owner@example.com.au");
  await h.req("POST", "/keys", { token: s.session, body: { scopes: ["catalogue:read"] } });
  const c = new ConsoleController(via(h, s.session), EMAIL, () => true); await c.load();
  assert.equal(c.state.status, "ready"); assert.deepEqual(c.state.sections.map((x) => x.id), ["keys", "webhooks", "notifiers", "psa", "siem", "dns", "data"]);
  assert.equal(c.itemsFor("keys").length, 1); assert.ok(c.state.sections.slice(1).every((x) => !x.available));
});
test("ready with webhook tables: items and errors reach the controller", async () => {
  const h = make(); const s = await h.login("owner@example.com.au"); const db = new FakeD1();
  db.sql.exec(`CREATE TABLE webhook_endpoint(id TEXT PRIMARY KEY, account_id TEXT, url TEXT, description TEXT, status TEXT, created_at INTEGER);
CREATE TABLE outbound_delivery(id TEXT, account_id TEXT, target_kind TEXT, target_id TEXT, event_id TEXT, state TEXT, attempt INTEGER, last_status INTEGER, last_error TEXT, created_at INTEGER, delivered_at INTEGER);`);
  db.sql.prepare("INSERT INTO webhook_endpoint VALUES (?,?,?,?,?,?)").run("we1", s.account.id, "https://h.example.com/a", "CRM", "active", 1);
  db.sql.prepare("INSERT INTO outbound_delivery VALUES (?,?,?,?,?,?,?,?,?,?,?)").run("d1", s.account.id, "webhook", "we1", "e", "dead", 8, 502, "bad gateway", 1_800_000_000_000, null);
  const c = new ConsoleController(via(h, s.session, db), EMAIL, () => true); await c.load();
  const w = c.itemsFor("webhooks")[0]; assert.deepEqual([w.name, w.status, w.deadCount], ["CRM", "failing", 1]);
  assert.equal(c.state.recentErrors[0].message, "bad gateway"); assert.equal(c.state.recentErrors[0].status, 502);
  assert.equal(lastDeliveryText(w), "Failed after every retry, 15 Jan 2027");
});
test("untrusted server data: unknown sections dropped, hrefs forced same-site, bad status becomes idle", () => {
  assert.equal(toSection({ id: "evil", label: "x" }), null);
  assert.equal(toSection({ id: "psa", href: "https://evil.example/x", label: "PSA", available: true })!.href, "/app/integrations");
  assert.equal(safeHref("javascript:alert(1)"), "/app/integrations"); assert.equal(safeHref("/app/integrations/psa"), "/app/integrations/psa"); assert.equal(safeHref("//evil.example"), "/app/integrations");
  assert.equal(toItem({ section: "keys", id: 5, status: "wat" })!.status, "idle"); assert.equal(toItem(null), null);
  assert.equal(lastDeliveryText({ section: "keys", lastDeliveryAt: null, lastDeliveryState: null }), "Keys are used on demand");
  assert.equal(lastDeliveryText({ section: "webhooks", lastDeliveryAt: null, lastDeliveryState: null }), "No deliveries yet");
});
