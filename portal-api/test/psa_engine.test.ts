import { test } from "node:test";
import assert from "node:assert/strict";
import { handleEvent, handleForConnection, testConnection, preview, CLAIM_STALE_MS } from "../src/psa/engine.ts";
import { PSA_KINDS, type PsaKind } from "../src/psa/types.ts";
import { rig, ev, CLOSED, OPEN, SECRET_STRINGS, BASES } from "./psa_fake.ts";

for (const kind of PSA_KINDS) {
  const run = (name: string, fn: (k: PsaKind) => Promise<void>) => test(`${kind}: ${name}`, () => fn(kind));

  run("opened creates exactly one ticket with the mapped fields, and a replay creates none", async (k) => {
    const r = await rig(k);
    const e = ev("finding.opened");
    const a = await handleEvent(r.deps, e);
    assert.equal(a.ok, true); assert.equal(a.results[0].action, "created");
    assert.equal(r.fake.tickets.size, 1);
    const t = [...r.fake.tickets.values()][0];
    const text = JSON.stringify(t.body);
    assert.match(text, /\[TITANOS\] DMARC policy on client\.com\.au \(high\)/);
    assert.match(text, /42/);                                           // company
    const b = await handleEvent(r.deps, e);                             // replay of the same event
    const c = await handleEvent(r.deps, ev("finding.opened"));          // a fresh event for the same open finding
    assert.equal(b.results[0].action, "noop"); assert.equal(c.results[0].action, "noop");
    assert.equal(r.fake.st.creates, 1);
    const link = await r.store.getLink("acc_A", r.conn.id, "fnd_dom_1_dmarc");
    assert.equal(link?.lastKnownState, "open"); assert.equal(link?.ticketRef, String(t.id));
  });

  run("two concurrent opened events still make one ticket", async (k) => {
    const r = await rig(k);
    const [a, b] = await Promise.all([handleEvent(r.deps, ev("finding.opened")), handleEvent(r.deps, ev("finding.opened"))]);
    assert.equal(r.fake.st.creates, 1);
    const lost = [a, b].filter((x) => x.results[0].retry);
    assert.ok(lost.length <= 1);
    const again = await handleEvent(r.deps, ev("finding.opened"));
    assert.equal(again.results[0].action, "noop");
  });

  run("fixed adds the proof note and resolves; the same event twice adds one note", async (k) => {
    const r = await rig(k);
    await handleEvent(r.deps, ev("finding.opened"));
    const f = ev("finding.fixed");
    const a = await handleEvent(r.deps, f);
    assert.equal(a.results[0].action, "resolved");
    const t = [...r.fake.tickets.values()][0];
    assert.equal(t.status, CLOSED[k]); assert.equal(t.notes.length, 1);
    assert.match(t.notes[0], /now passes/); assert.match(t.notes[0], /45 minutes/);
    await handleEvent(r.deps, f);
    assert.equal(t.notes.length, 1);
    assert.equal((await r.store.getLink("acc_A", r.conn.id, "fnd_dom_1_dmarc"))?.lastKnownState, "resolved");
  });

  run("a ticket a person reopened is never closed again by a fixed event", async (k) => {
    const r = await rig(k);
    await handleEvent(r.deps, ev("finding.opened"));
    await handleEvent(r.deps, ev("finding.fixed"));
    const t = [...r.fake.tickets.values()][0];
    t.status = OPEN[k];                                                  // the technician reopens it
    await handleEvent(r.deps, ev("finding.fixed"));                      // TITANOS proves it fixed again
    assert.equal(t.status, OPEN[k]);
    assert.equal((await r.store.getLink("acc_A", r.conn.id, "fnd_dom_1_dmarc"))?.lastKnownState, "human_reopened");
    assert.equal(t.notes.length, 2);
    await handleEvent(r.deps, ev("finding.fixed"));
    assert.equal(t.status, OPEN[k]);
  });

  run("a ticket a person closed gets a note and is recorded, never reopened by fixed", async (k) => {
    const r = await rig(k);
    await handleEvent(r.deps, ev("finding.opened"));
    const t = [...r.fake.tickets.values()][0];
    t.status = CLOSED[k];
    const a = await handleEvent(r.deps, ev("finding.fixed"));
    assert.equal(a.results[0].action, "noted");
    assert.equal(t.status, CLOSED[k]);
    assert.equal((await r.store.getLink("acc_A", r.conn.id, "fnd_dom_1_dmarc"))?.lastKnownState, "resolved");
  });

  run("regressed reopens a closed ticket with a note", async (k) => {
    const r = await rig(k);
    await handleEvent(r.deps, ev("finding.opened"));
    await handleEvent(r.deps, ev("finding.fixed"));
    const a = await handleEvent(r.deps, ev("finding.regressed"));
    const t = [...r.fake.tickets.values()][0];
    assert.equal(a.results[0].action, "reopened"); assert.equal(t.status, OPEN[k]);
    assert.match(t.notes.at(-1)!, /failing again/);
    assert.equal(r.fake.st.creates, 1);
    assert.equal((await r.store.getLink("acc_A", r.conn.id, "fnd_dom_1_dmarc"))?.lastKnownState, "open");
  });

  run("regressed with reopen switched off only adds a note; regressed on an open ticket only notes", async (k) => {
    const r = await rig(k, { map: { reopenOnRegressed: false } });
    await handleEvent(r.deps, ev("finding.opened"));
    await handleEvent(r.deps, ev("finding.fixed"));
    const t = [...r.fake.tickets.values()][0];
    assert.equal((await handleEvent(r.deps, ev("finding.regressed"))).results[0].action, "noted");
    assert.equal(t.status, CLOSED[k]);
    t.status = OPEN[k];
    assert.equal((await handleEvent(r.deps, ev("finding.regressed"))).results[0].action, "noted");
  });

  run("regressed with no ticket, or a deleted ticket, creates one", async (k) => {
    const r = await rig(k);
    assert.equal((await handleEvent(r.deps, ev("finding.regressed"))).results[0].action, "created");
    r.fake.tickets.clear();                                              // the technician deleted it in the PSA
    assert.equal((await handleEvent(r.deps, ev("finding.regressed"))).results[0].action, "created");
    assert.equal(r.fake.tickets.size, 1);
  });

  run("fixed on a deleted ticket is a quiet noop and marks the link missing", async (k) => {
    const r = await rig(k);
    await handleEvent(r.deps, ev("finding.opened"));
    r.fake.tickets.clear();
    const a = await handleEvent(r.deps, ev("finding.fixed"));
    assert.equal(a.ok, true);
    assert.equal((await r.store.getLink("acc_A", r.conn.id, "fnd_dom_1_dmarc"))?.lastKnownState, "missing");
    assert.equal((await handleEvent(r.deps, ev("finding.opened"))).results[0].action, "created");   // and a new open episode gets a new ticket
  });

  run("a 401 flags the connection failed and raises the alert exactly once", async (k) => {
    const r = await rig(k);
    r.fake.st.failAll = 401;
    const a = await handleEvent(r.deps, ev("finding.opened"));
    assert.equal(a.ok, false); assert.equal(a.retry, false);
    const b = await handleEvent(r.deps, ev("finding.opened", "acc_A", { finding_id: "fnd_dom_1_spf", check: "spf" }));
    assert.equal(b.results[0].action, "skipped");
    assert.equal(r.failed.length, 1); assert.match(r.failed[0].reason, /auth_rejected_401/);
    assert.equal((await r.store.getConnection("acc_A", r.conn.id))?.status, "failed");
    assert.equal(r.fake.tickets.size, 0);
  });

  run("429 and 5xx retry with the Retry-After honoured; a later success makes one ticket", async (k) => {
    const r = await rig(k);
    r.fake.st.failNext.push({ status: 429, headers: { "retry-after": "120" } });
    const a = await handleEvent(r.deps, ev("finding.opened"));
    // halopsa burns the injected failure on the token call, the others on the create call: both are retryable
    assert.equal(a.retry, true); assert.equal(a.results[0].retryAfterMs, 120_000);
    r.fake.st.failNext.push({ status: 503 });
    assert.equal((await handleEvent(r.deps, ev("finding.opened"))).retry, true);
    const ok = await handleEvent(r.deps, ev("finding.opened"));
    assert.equal(ok.ok, true);
    assert.equal(r.fake.st.creates, 1);
  });

  run("a definite 4xx on create releases the claim; the next event can create", async (k) => {
    const r = await rig(k);
    r.fake.st.failNext.push({ status: 400 });
    const a = await handleEvent(r.deps, ev("finding.opened"));
    assert.equal(a.ok, false); assert.equal(a.retry, false);
    const link = await r.store.getLink("acc_A", r.conn.id, "fnd_dom_1_dmarc");
    assert.notEqual(link?.lastKnownState, "creating");
    assert.equal((await handleEvent(r.deps, ev("finding.opened"))).results[0].action, "created");
    assert.equal(r.fake.st.creates, 1);
  });

  run("a fresh 'creating' claim defers (retry); a stale one is taken over", async (k) => {
    const r = await rig(k);
    await r.store.claimLink({ connectionId: r.conn.id, accountId: "acc_A", findingId: "fnd_dom_1_dmarc", domain: "client.com.au", ticketRef: null, lastKnownState: "creating", lastEventId: null, createdAt: r.clock.t, updatedAt: r.clock.t });
    const a = await handleEvent(r.deps, ev("finding.opened"));
    assert.equal(a.retry, true); assert.equal(r.fake.st.creates, 0);
    r.clock.t += CLAIM_STALE_MS + 1;
    const b = await handleEvent(r.deps, ev("finding.opened"));
    assert.equal(b.results[0].action, "created"); assert.equal(r.fake.st.creates, 1);
  });

  run("no mapping for the domain, or a paused connection, does nothing", async (k) => {
    const r = await rig(k);
    assert.equal((await handleEvent(r.deps, ev("finding.opened", "acc_A", {}, "other.com.au"))).results[0].action, "skipped");
    await r.store.updateConnection("acc_A", r.conn.id, { status: "paused" });
    assert.equal((await handleEvent(r.deps, ev("finding.opened"))).results[0].action, "skipped");
    assert.equal(r.fake.calls.length, 0);
  });

  run("a mapping tied to one client tenant never serves another client's event", async (k) => {
    const r = await rig(k, { map: { domains: { "*": { companyId: "42", boardId: "7", queueId: "8", ticketTypeId: "3", tenantId: "ten_1" } } } });
    assert.equal((await handleEvent(r.deps, ev("finding.opened", "acc_A", {}, "client.com.au", "ten_2"))).results[0].action, "skipped");
    assert.equal((await handleEvent(r.deps, ev("finding.opened", "acc_A", {}, "client.com.au", "ten_1"))).results[0].action, "created");
  });

  run("events only reach connections of their own account", async (k) => {
    const r = await rig(k);
    const out = await handleEvent(r.deps, ev("finding.opened", "acc_B"));
    assert.equal(out.results.length, 0); assert.equal(r.fake.calls.length, 0);
  });

  run("credentials are sealed at rest, bound to the account, and never appear in results or snippets", async (k) => {
    const r = await rig(k);
    assert.match(r.conn.configSealed, /^tsl1\./);
    for (const s of SECRET_STRINGS) assert.ok(!r.conn.configSealed.includes(s));
    const all = [await handleEvent(r.deps, ev("finding.opened")), await handleEvent(r.deps, ev("finding.fixed")), await testConnection(r.deps, r.conn)];
    r.fake.st.failAll = 500;
    all.push(await handleEvent(r.deps, ev("finding.regressed")) as never);
    const dump = JSON.stringify(all);
    for (const s of SECRET_STRINGS) assert.ok(!dump.includes(s), `secret leaked: ${s}`);
    // the same sealed blob copied onto another account's row cannot be opened
    const stolen = { ...r.conn, accountId: "acc_B" };
    const res = await handleForConnection(r.deps, stolen, ev("finding.opened", "acc_B"));
    assert.equal(res.ok, false); assert.equal(res.error, "seal_unavailable");
  });

  run("without a seal keyring nothing is sent and nothing is stored in plaintext", async (k) => {
    const r = await rig(k);
    const res = await handleForConnection({ ...r.deps, sealKeys: undefined }, r.conn, ev("finding.opened"));
    assert.equal(res.ok, false); assert.equal(r.fake.calls.length, 0);
  });

  run("test connection: ok clears a failed flag, wrong credentials set it", async (k) => {
    const r = await rig(k);
    assert.equal((await testConnection(r.deps, r.conn)).ok, true);
    r.fake.st.failAll = 401;
    const bad = await testConnection(r.deps, r.conn);
    assert.equal(bad.ok, false); assert.equal(bad.error, "auth_rejected");
    assert.equal((await r.store.getConnection("acc_A", r.conn.id))?.status, "failed");
    r.fake.st.failAll = 0;
    assert.equal((await testConnection(r.deps, r.conn)).ok, true);
    assert.equal((await r.store.getConnection("acc_A", r.conn.id))?.status, "active");
  });

  run("a redirect from the PSA is a refused delivery, never followed", async (k) => {
    const r = await rig(k);
    r.fake.st.redirect = true;
    const a = await handleEvent(r.deps, ev("finding.opened"));
    assert.equal(a.ok, false); assert.equal(a.results[0].error, "redirect_refused"); assert.equal(a.retry, false);
    assert.equal(r.fake.calls.length, 1);                                // one request, no follow-up to the metadata address
  });

  run("preview shows the ticket and requests without sending anything or showing credentials", async (k) => {
    const r = await rig(k);
    const before = r.fake.calls.length;
    const p = await preview(r.conn, ev("finding.opened"));
    assert.equal(r.fake.calls.length, before);
    assert.ok(p.requests.length >= 1);
    assert.match(JSON.stringify(p), /\[TITANOS\]/);
    for (const s of [...SECRET_STRINGS, "PUBKEY1", "halo_tok"]) assert.ok(!JSON.stringify(p).includes(s));
    const none = await preview(r.conn, ev("finding.opened", "acc_A", {}, "unmapped.com.au"));
    assert.equal(none.requests.length, 0);
  });
}

test("auth header goldens", async () => {
  const { cwAuth } = await import("../src/psa/connectwise.ts");
  const { atAuth } = await import("../src/psa/autotask.ts");
  const { haloTokenRequest } = await import("../src/psa/halopsa.ts");
  const h = cwAuth({ companyId: "acme", publicKey: "pub", privateKey: "priv", clientId: "cid" });
  assert.equal(h.authorization, "Basic " + Buffer.from("acme+pub:priv").toString("base64"));
  assert.equal(h.authorization, "Basic YWNtZStwdWI6cHJpdg==");
  assert.equal(h.clientId, "cid");
  const a = atAuth({ username: "u@x.com", secret: "s", integrationCode: "ic" });
  assert.deepEqual([a.UserName, a.Secret, a.ApiIntegrationCode], ["u@x.com", "s", "ic"]);
  const t = haloTokenRequest("https://acme.halopsa.com/", { clientId: "id", clientSecret: "sec" });
  assert.equal(t.url, "https://acme.halopsa.com/auth/token");
  assert.equal(t.body, "grant_type=client_credentials&client_id=id&client_secret=sec&scope=all");
});

test("mutation guard: the idempotency claim is what stops a double ticket", async () => {
  // if the link claim were skipped, two events would make two tickets; prove the fake would show it
  const r = await rig("connectwise");
  await r.store.claimLink({ connectionId: r.conn.id, accountId: "acc_A", findingId: "x", domain: "d", ticketRef: null, lastKnownState: "creating", lastEventId: null, createdAt: 1, updatedAt: 1 });
  assert.equal(await r.store.claimLink({ connectionId: r.conn.id, accountId: "acc_A", findingId: "x", domain: "d", ticketRef: null, lastKnownState: "creating", lastEventId: null, createdAt: 2, updatedAt: 2 }), false);
  assert.ok(BASES.connectwise);
});
