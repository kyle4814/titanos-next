// saas-15 account audit log: derived, read-only, scoped to the account, newest first, capped at 200, never leaks hashes or tokens.
// SYNTHETIC DATA ONLY (fixture.test domains). No Stripe, no network.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make, T0 } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";
import { D1HireStore } from "../src/owner/hire.ts";
import { auditLimit, AUDIT_MAX_LIMIT } from "../src/auditview.ts";

const MIN = 60_000;
async function world(withHire = true) {
  const h = make();
  if (withHire) h.deps.hire = { store: new D1HireStore(new FakeD1()) };
  const a = await h.login("a-audit@fixture.test"), b = await h.login("b-audit@fixture.test");
  const seed = async (k: "a" | "b", who: typeof a) => {
    const id = who.account.id, C = k.toUpperCase();
    await h.store.putDomain({ id: `dom_${k}`, accountId: id, domain: `${k}-audit.fixture.test`, token: `DNSTOKEN_${C}`, verifiedAt: T0 + 3 * MIN });
    await h.store.putDomain({ id: `dom2_${k}`, accountId: id, domain: `${k}-unverified.fixture.test`, token: `DNSTOKEN2_${C}` });
    await h.store.putKey({ id: `key_${k}`, accountId: id, hash: `KEYHASH_${C}`, prefix: `tk_${k}pref01`, scopes: ["catalogue:read"], createdAt: T0 + 1 * MIN, revokedAt: T0 + 5 * MIN });
    await h.store.putPurchase({ id: `pur_${k}`, accountId: id, productId: "compliance_monitor", checkoutId: `cs_SECRET_${C}`, paymentIntent: `pi_SECRET_${C}`, paidAt: T0 + 2 * MIN, amountCents: 14900, deliverableIssued: false, refundedCents: 0, status: "paid" });
    await h.store.putSubscription({ id: `sub_${k}`, accountId: id, purchaseId: `pur_${k}`, productId: "compliance_monitor", startedAt: T0 + 2 * MIN, cancelledAt: T0 + 6 * MIN });
    if (h.deps.hire) await h.deps.hire.store.insert({ id: `hire_${k}`, accountId: id, domainId: `dom_${k}`, domain: `${k}-audit.fixture.test`, check: "SPF", note: `PRIVATE_NOTE_${C}`, status: "open", createdAt: T0 + 4 * MIN, notifiedAt: null });
  };
  await seed("a", a); await seed("b", b);
  return { h, a, b };
}

test("audit log needs a session", async () => {
  const { h } = await world();
  assert.equal((await h.req("GET", "/app/audit-log")).status, 401);
});

test("audit log merges every source newest first", async () => {
  const { h, a } = await world();
  const r = await h.j(await h.req("GET", "/app/audit-log", { token: a.session }));
  assert.deepEqual(r.events.map((e: any) => e.kind), ["subscription_ended", "key_revoked", "hire_requested", "domain_verified", "subscription_started", "purchase_paid", "key_created"]);
  for (let i = 1; i < r.events.length; i++) assert.ok(r.events[i - 1].at >= r.events[i].at);
  assert.equal(r.total, 7);
  assert.equal(r.truncated, false);
});

test("same timestamp keeps a stable order", async () => {
  const { h, a } = await world();
  const one = await h.j(await h.req("GET", "/app/audit-log", { token: a.session }));
  const two = await h.j(await h.req("GET", "/app/audit-log", { token: a.session }));
  assert.deepEqual(one.events.map((e: any) => e.id), two.events.map((e: any) => e.id));
  const at2 = one.events.filter((e: any) => e.at === T0 + 2 * MIN).map((e: any) => e.kind);
  assert.deepEqual(at2, ["purchase_paid", "subscription_started"]);
});

test("audit log is scoped to the signed-in account", async () => {
  const { h, a, b } = await world();
  const ra = JSON.stringify(await h.j(await h.req("GET", "/app/audit-log", { token: a.session })));
  const rb = JSON.stringify(await h.j(await h.req("GET", "/app/audit-log", { token: b.session })));
  assert.ok(ra.includes("a-audit.fixture.test") && !ra.includes("b-audit.fixture.test") && !ra.includes("tk_bpref01"));
  assert.ok(rb.includes("b-audit.fixture.test") && !rb.includes("a-audit.fixture.test") && !rb.includes("tk_apref01"));
});

test("no secrets in the output: key hashes, dns tokens, checkout ids, hire notes, account ids", async () => {
  const { h, a } = await world();
  const raw = JSON.stringify(await h.j(await h.req("GET", "/app/audit-log", { token: a.session })));
  for (const bad of ["KEYHASH_", "DNSTOKEN", "cs_SECRET", "pi_SECRET", "PRIVATE_NOTE", a.account.id, a.session, "stripe"]) assert.ok(!raw.includes(bad), `leaked ${bad}`);
  assert.ok(raw.includes("tk_apref01"), "the non-secret key handle is shown");
});

test("unverified domains have no timestamp and are not invented", async () => {
  const { h, a } = await world();
  const raw = JSON.stringify(await h.j(await h.req("GET", "/app/audit-log", { token: a.session })));
  assert.ok(!raw.includes("a-unverified.fixture.test"));
});

test("says plainly what is not recorded", async () => {
  const { h, a } = await world();
  const r = await h.j(await h.req("GET", "/app/audit-log", { token: a.session }));
  assert.ok(r.notRecorded.some((x: string) => /sign-ins/i.test(x)) && r.notRecorded.some((x: string) => /password/i.test(x)));
});

test("limit is honoured and capped at 200", async () => {
  const { h, a } = await world();
  const r = await h.j(await h.req("GET", "/app/audit-log?limit=3", { token: a.session }));
  assert.equal(r.events.length, 3); assert.equal(r.truncated, true); assert.equal(r.total, 7);
  assert.equal(r.events[0].kind, "subscription_ended");
  for (let i = 0; i < 230; i++) await h.store.putKey({ id: `bulk_${i}`, accountId: a.account.id, hash: `H${i}`, scopes: [], createdAt: T0 + 10 * MIN + i });
  const big = await h.j(await h.req("GET", "/app/audit-log?limit=100000", { token: a.session }));
  assert.equal(big.events.length, AUDIT_MAX_LIMIT); assert.equal(big.limit, AUDIT_MAX_LIMIT); assert.equal(big.truncated, true);
  assert.equal((await h.j(await h.req("GET", "/app/audit-log", { token: a.session }))).events.length, 100);
});

test("auditLimit rejects junk and falls back to the default", () => {
  for (const bad of [null, undefined, "", "abc", "-5", "0", "1.5", "1e3"]) assert.equal(auditLimit(bad as any), 100);
  assert.equal(auditLimit("7"), 7);
  assert.equal(auditLimit("999"), 200);
});

test("without the hire store the page says that source is unavailable, the rest still works", async () => {
  const { h, a } = await world(false);
  const r = await h.j(await h.req("GET", "/app/audit-log", { token: a.session }));
  assert.deepEqual(r.sourcesUnavailable, ["Hire requests"]);
  assert.ok(!r.events.some((e: any) => e.kind === "hire_requested"));
  assert.ok(r.events.length >= 6);
});

test("read only: POST is not a route", async () => {
  const { h, a } = await world();
  assert.equal((await h.req("POST", "/app/audit-log", { token: a.session, body: {} })).status, 404);
});
