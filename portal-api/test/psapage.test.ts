// The PSA page controller (lib/psaPage.ts) driven against the real /psa routes (memory store, fake PSA, synthetic data).
import { test } from "node:test";
import assert from "node:assert/strict";
import { PsaController, KINDS, KIND_IDS, formFromMapping, mappingBody, psaErrorText, emptyRow, type CallFn } from "../../lib/psaPage.ts";
import { psaRoute } from "../src/psa/routes.ts";
import { MemoryPsaStore } from "../src/psa/store.ts";
import { makeCall } from "../src/psa/guard.ts";
import { PSA_KINDS } from "../src/psa/types.ts";
import { DRIVERS } from "../src/psa/engine.ts";
import { BASES, CREDS, SECRET_STRINGS, fakePsa, newRing } from "./psa_fake.ts";

const CONTACT = "help@example.com.au";
function viaRoutes(kind: "connectwise" | "autotask" | "halopsa", account = "acc_A", shared?: { store: MemoryPsaStore; fake: ReturnType<typeof fakePsa> }) {
  const fake = shared?.fake ?? fakePsa(kind), store = shared?.store ?? new MemoryPsaStore(), ring = newRing();
  const deps = { store, sealKeys: ring, call: makeCall(fake.fetchFn), now: () => 1_800_000_000_000 };
  const call: CallFn = async (method, path, body) => {
    try {
      const r = await psaRoute(new Request("https://api.test" + path, { method, body: body ? JSON.stringify(body) : undefined }), path, {} as never, {} as never, { id: account, email: "a@x.example", seat: "owner", createdAt: 1 }, { deps });
      const j: any = await r.json(); if (!r.ok) throw Object.assign(new Error(j?.error), { status: r.status, code: j?.error }); return j;
    } catch (e: any) { throw Object.assign(new Error(e.code), { status: e.status, code: e.code }); }
  };
  return { call, fake, store };
}

test("the page's kinds match the server's kinds and each driver accepts the page's credential fields", () => {
  assert.deepEqual([...KIND_IDS].sort(), [...PSA_KINDS].sort());
  for (const k of KIND_IDS) {
    const keys = KINDS[k].creds.map((f) => f.key).sort();
    assert.deepEqual(keys, Object.keys(CREDS[k]).sort(), k);
    assert.equal(typeof DRIVERS[k].validateCreds(CREDS[k]), "object");
  }
});

test("create, test, map, preview, remove through the controller", async () => {
  const { call, fake } = viaRoutes("halopsa");
  const c = new PsaController(call, CONTACT, () => true);
  await c.load(); assert.equal(c.state.status, "ready"); assert.deepEqual(c.state.connections, []);
  const id = await c.create("halopsa", "Main PSA", BASES.halopsa, CREDS.halopsa);
  assert.ok(id); assert.equal(c.state.connections.length, 1);
  assert.ok(!JSON.stringify(c.state).includes("HALOSECRET66"));
  assert.equal(await c.test(id as string), true);
  const form = formFromMapping(c.state.connections[0].mapping);
  form.rows = [{ ...emptyRow(), domain: "Client.com.au", companyId: "42", ticketTypeId: "3" }];
  form.priority.high = "2";
  assert.equal(await c.saveMapping(id as string, form), true);
  assert.ok(c.state.connections[0].mapping.domains["client.com.au"]);
  const before = fake.calls.length;
  await c.preview(id as string, "finding.opened", "client.com.au");
  assert.equal(fake.calls.length, before); assert.match(c.state.preview!.wouldDo, /Create one ticket/);
  await c.remove(id as string); assert.equal(c.state.connections.length, 0);
});

test("errors read in plain English; a wrong login and a missing store are handled", async () => {
  const { call, fake } = viaRoutes("connectwise");
  const c = new PsaController(call, CONTACT, () => true);
  await c.load();
  await c.create("connectwise", "", "http://na.myconnectwise.net", CREDS.connectwise);
  assert.equal(c.state.message, "The address must start with https://.");
  const id = (await c.create("connectwise", "", BASES.connectwise, CREDS.connectwise)) as string;
  fake.st.failAll = 401; assert.equal(await c.test(id), false);
  assert.match(c.state.message, /rejected the credentials/); assert.equal(c.state.connections[0].status, "failed");
  assert.equal(psaErrorText({ code: "psa_unavailable" }, CONTACT), "Ticket push is not open yet. Email help@example.com.au and we will set you up by hand.");
  const closed = new PsaController(async () => { throw Object.assign(new Error("x"), { status: 503, code: "psa_unavailable" }); }, CONTACT, () => true);
  await closed.load(); assert.equal(closed.state.status, "closed");
  const out = new PsaController(call, CONTACT, () => false); await out.load(); assert.equal(out.state.status, "signedout");
});

test("mappingBody round trips and drops blank rows", () => {
  const f = formFromMapping({ domains: { "a.com.au": { companyId: "1", boardId: "2" } }, priorityMap: { high: "3" }, statusIds: { open: "1", resolved: "5" }, resolveOnFixed: false });
  assert.deepEqual(mappingBody(f), { domains: { "a.com.au": { companyId: "1", boardId: "2" } }, priorityMap: { high: "3" }, statusIds: { open: "1", resolved: "5" }, resolveOnFixed: false, reopenOnRegressed: true });
  assert.deepEqual((mappingBody({ ...f, rows: [emptyRow()] }) as any).domains, {});
});

test("another account's controller sees none of this account's connections and no secrets", async () => {
  const a = viaRoutes("connectwise", "acc_A");
  const ca = new PsaController(a.call, CONTACT, () => true); await ca.create("connectwise", "", BASES.connectwise, CREDS.connectwise);
  const b = viaRoutes("connectwise", "acc_B", { store: a.store, fake: a.fake });
  const cb = new PsaController(b.call, CONTACT, () => true); await cb.load();
  assert.equal(cb.state.connections.length, 0);
  for (const s of [...SECRET_STRINGS, "PUBKEY1", "tsl1."]) assert.ok(!JSON.stringify([ca.state, cb.state]).includes(s));
});
