import { test } from "node:test";
import assert from "node:assert/strict";
import { psaRoute, validateMapping } from "../src/psa/routes.ts";
import { D1PsaStore, MemoryPsaStore, type PsaStore } from "../src/psa/store.ts";
import { makeCall } from "../src/psa/guard.ts";
import { handleEvent, type PsaDeps } from "../src/psa/engine.ts";
import { MAX_CONNECTIONS, type PsaKind } from "../src/psa/types.ts";
import { FakeD1 } from "./fake_d1.ts";
import { make } from "./harness.ts";
import { BASES, CREDS, SECRET_STRINGS, ev, fakePsa, newRing } from "./psa_fake.ts";

const acct = (id: string) => ({ id, email: `${id}@x.example`, seat: "owner", createdAt: 1 });
const stores: [string, () => PsaStore][] = [["memory", () => new MemoryPsaStore()], ["d1", () => new D1PsaStore(new FakeD1())]];

for (const [sname, mk] of stores) {
  const rig = (kind: PsaKind = "connectwise") => {
    const fake = fakePsa(kind), store = mk(), ring = newRing(), clock = { t: 1_800_000_000_000 };
    const deps: PsaDeps = { store, sealKeys: ring, call: makeCall(fake.fetchFn), now: () => clock.t };
    const call = async (a: string, method: string, path: string, body?: unknown) => {
      const r = await psaRoute(new Request("https://api.test" + path, { method, body: body === undefined ? undefined : JSON.stringify(body) }), path, {} as never, {} as never, acct(a), { deps }).catch((e) => new Response(JSON.stringify({ error: e.code }), { status: e.status }));
      const text = await r.text(); let parsed: any = null; try { parsed = JSON.parse(text); } catch { /* not json */ }
      return { status: r.status, body: parsed, text };
    };
    return { fake, store, deps, call, kind };
  };
  const create = (r: ReturnType<typeof rig>, a = "acc_A", extra: Record<string, unknown> = {}) => r.call(a, "POST", "/psa/connections", { kind: r.kind, name: "Main", baseUrl: BASES[r.kind], credentials: CREDS[r.kind], ...extra });
  const MAP = { domains: { "Client.com.au": { companyId: "42", boardId: "7" } }, priorityMap: { high: "2" }, statusIds: { open: "1", resolved: "5" } };

  test(`[${sname}] create seals credentials; list and get never return them`, async () => {
    const r = rig(); const c = await create(r);
    assert.equal(c.status, 201); assert.equal(c.body.credentialsSet, true);
    const stored = (await r.store.listConnections("acc_A"))[0];
    assert.match(stored.configSealed, /^tsl1\./);
    const list = await r.call("acc_A", "GET", "/psa/connections");
    const one = await r.call("acc_A", "GET", `/psa/connections/${c.body.id}`);
    for (const out of [c.text, list.text, one.text]) { for (const s of [...SECRET_STRINGS, "PUBKEY1", "tsl1."]) assert.ok(!out.includes(s), s); }
  });

  test(`[${sname}] connection cap, bad kind, bad credentials, hostile base URL`, async () => {
    const r = rig();
    assert.equal((await r.call("acc_A", "POST", "/psa/connections", { kind: "zendesk", credentials: {}, baseUrl: BASES.connectwise })).body.error, "invalid_kind");
    assert.equal((await r.call("acc_A", "POST", "/psa/connections", { kind: "connectwise", credentials: { companyId: "x" }, baseUrl: BASES.connectwise })).body.error, "invalid_publicKey");
    for (const u of ["http://na.myconnectwise.net", "https://127.0.0.1", "https://169.254.169.254", "https://na.myconnectwise.net@evil.example", "https://app.titanos.tech"]) assert.equal((await create(r, "acc_A", { baseUrl: u })).status, 400, u);
    for (let i = 0; i < MAX_CONNECTIONS; i++) assert.equal((await create(r)).status, 201);
    assert.equal((await create(r)).body.error, "connection_limit");
    assert.equal((await create(r, "acc_B")).status, 201);          // the cap is per account
  });

  test(`[${sname}] no seal keyring means credentials are refused, never stored`, async () => {
    const r = rig(); r.deps.sealKeys = undefined;
    const c = await create(r); assert.equal(c.status, 503); assert.equal((await r.store.listConnections("acc_A")).length, 0);
  });

  test(`[${sname}] cross-account IDOR sweep: every route answers 404 for another account's connection`, async () => {
    const r = rig(); const c = await create(r); const id = c.body.id;
    const probes: [string, string, unknown?][] = [["GET", `/psa/connections/${id}`], ["DELETE", `/psa/connections/${id}`], ["PUT", `/psa/connections/${id}/mapping`, MAP], ["POST", `/psa/connections/${id}/test`], ["POST", `/psa/connections/${id}/preview`, {}]];
    for (const [m, p, b] of probes) { const x = await r.call("acc_B", m, p, b); assert.equal(x.status, 404, `${m} ${p}`); }
    assert.equal((await r.call("acc_B", "GET", "/psa/connections")).body.connections.length, 0);
    assert.equal(r.fake.calls.length, 0);
    assert.equal((await r.call("acc_A", "GET", `/psa/connections/${id}`)).status, 200);     // untouched
    assert.equal((await r.call("acc_B", "GET", "/psa/connections/../../x")).status, 404);
  });

  test(`[${sname}] mapping validation and a stored mapping that drives a real ticket`, async () => {
    const r = rig(); const id = (await create(r)).body.id;
    const bads: [unknown, string][] = [
      [{ domains: { "not a domain": { companyId: "1", boardId: "1" } } }, "invalid_domain"],
      [{ domains: { "a.com.au": { companyId: "abc", boardId: "1" } } }, "invalid_companyId"],
      [{ domains: { "a.com.au": { companyId: "1" } } }, "board_required"],
      [{ domains: { "a.com.au": { companyId: "1", boardId: "1; DROP" } } }, "invalid_boardId"],
      [{ domains: { "a.com.au": { companyId: "1", boardId: "1" } }, priorityMap: { high: "x" } }, "invalid_priorityMap"],
      [{ domains: { "a.com.au": { companyId: "1", boardId: "1" } }, statusIds: { resolved: "-1" } }, "invalid_statusIds"],
      [{ domains: { "a.com.au": { companyId: "1", boardId: "1" } }, statusIds: { open: "1" } }, "resolved_status_required"],
      [{ domains: { "a.com.au": { companyId: "1", boardId: "1" } }, statusIds: { resolved: "5" } }, "open_status_required"],
    ];
    for (const [b, code] of bads) assert.equal((await r.call("acc_A", "PUT", `/psa/connections/${id}/mapping`, b)).body.error, code, code);
    const ok = await r.call("acc_A", "PUT", `/psa/connections/${id}/mapping`, MAP);
    assert.equal(ok.status, 200); assert.ok(ok.body.mapping.domains["client.com.au"]);
    const out = await handleEvent(r.deps, ev("finding.opened", "acc_A", {}, "client.com.au"));
    assert.equal(out.results[0].action, "created");
    const tix = await r.call("acc_A", "GET", "/psa/tickets");
    assert.equal(tix.body.tickets.length, 1); assert.equal(tix.body.tickets[0].state, "open");
    assert.equal((await r.call("acc_B", "GET", "/psa/tickets")).body.tickets.length, 0);
  });

  test(`[${sname}] default mapping works for every kind's validator`, () => {
    for (const k of ["connectwise", "autotask", "halopsa"] as PsaKind[]) {
      const need = k === "connectwise" ? { boardId: "1" } : k === "autotask" ? { queueId: "1" } : { ticketTypeId: "1" };
      const m = validateMapping(k, { domains: { "*": { companyId: "9", ...need } }, statusIds: { open: "1", resolved: "5" } });
      assert.equal(typeof m, "object", k);
    }
  });

  test(`[${sname}] test route reports ok, then a rejected login; preview sends nothing`, async () => {
    const r = rig(); const id = (await create(r)).body.id;
    assert.equal((await r.call("acc_A", "POST", `/psa/connections/${id}/test`)).status, 200);
    r.fake.st.failAll = 401;
    const bad = await r.call("acc_A", "POST", `/psa/connections/${id}/test`);
    assert.equal(bad.status, 502); assert.equal(bad.body.error, "auth_rejected");
    assert.equal((await r.call("acc_A", "GET", `/psa/connections/${id}`)).body.status, "failed");
    r.fake.st.failAll = 0;
    await r.call("acc_A", "PUT", `/psa/connections/${id}/mapping`, MAP);
    const n = r.fake.calls.length;
    const p = await r.call("acc_A", "POST", `/psa/connections/${id}/preview`, { type: "finding.opened", domain: "client.com.au" });
    assert.equal(p.status, 200); assert.equal(r.fake.calls.length, n); assert.match(p.text, /\[TITANOS\]/);
    assert.equal((await r.call("acc_A", "POST", `/psa/connections/${id}/preview`, { domain: "bad domain" })).status, 400);
  });

  test(`[${sname}] delete removes the connection and its links; account isolation in the store`, async () => {
    const r = rig(); const id = (await create(r)).body.id;
    await r.call("acc_A", "PUT", `/psa/connections/${id}/mapping`, MAP);
    await handleEvent(r.deps, ev("finding.opened", "acc_A", {}, "client.com.au"));
    assert.equal((await r.store.listLinks("acc_A", 10)).length, 1);
    assert.equal(await r.store.getLink("acc_B", id, "fnd_dom_1_dmarc"), null);
    assert.equal(await r.store.deleteConnection("acc_B", id), false);
    assert.equal((await r.call("acc_A", "DELETE", `/psa/connections/${id}`)).status, 200);
    assert.equal((await r.store.listLinks("acc_A", 10)).length, 0);
    assert.equal((await r.call("acc_A", "GET", `/psa/connections/${id}`)).status, 404);
  });

  test(`[${sname}] store contract: claim is first-writer-wins and CAS needs the matching updated_at`, async () => {
    const s = mk(); const l = { connectionId: "c1", accountId: "a1", findingId: "f1", domain: "d.com.au", ticketRef: null, lastKnownState: "creating" as const, lastEventId: null, createdAt: 5, updatedAt: 5 };
    assert.equal(await s.claimLink(l), true); assert.equal(await s.claimLink({ ...l, updatedAt: 9 }), false);
    assert.equal(await s.casLink("a1", "c1", "f1", 4, { ticketRef: "9", updatedAt: 6 }), false);
    assert.equal(await s.casLink("a2", "c1", "f1", 5, { ticketRef: "9", updatedAt: 6 }), false);
    assert.equal(await s.casLink("a1", "c1", "f1", 5, { ticketRef: "9", lastKnownState: "open", updatedAt: 6 }), true);
    assert.deepEqual([(await s.getLink("a1", "c1", "f1"))?.ticketRef, (await s.getLink("a1", "c1", "f1"))?.lastKnownState], ["9", "open"]);
  });
}

test("D1 migration: kind, status and link-state CHECKs reject values outside the unions", () => {
  const f = new FakeD1();
  const ins = (kind: string, status: string) => f.db.prepare("INSERT INTO psa_connection (id, account_id, kind, name, base_url, config_sealed, status, created_at, updated_at) VALUES ('x','a',?, 'n','https://a.example','s',?,1,1)").run(kind, status);
  assert.throws(() => ins("zendesk", "active")); assert.throws(() => ins("halopsa", "bogus")); ins("halopsa", "active");
  assert.throws(() => f.db.prepare("INSERT INTO psa_ticket_link (connection_id, account_id, finding_id, domain, last_known_state, created_at, updated_at) VALUES ('x','a','f','d','weird',1,1)").run());
});

test("handle level: signed out is 401; signed in without a D1 binding is 503, never a crash", async () => {
  const h = make();
  assert.equal((await h.req("GET", "/psa/connections")).status, 401);
  const { session } = await h.login("msp@example.com");
  const r = await h.req("GET", "/psa/connections", { token: session });
  assert.equal(r.status, 503); assert.equal((await h.j(r)).error, "psa_unavailable");
});
