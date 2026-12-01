// Money path end to end, one test per buyable catalogue product, on BOTH stores (memory and D1 over FakeD1).
// signup (password, email-confirmed) -> domain add + DNS verify (test double) when needed -> POST /checkout -> pending purchase
// -> signed checkout.session.completed carrying metadata purchase_id + source (what StripeHttpBilling writes) -> paid, /billing, invoice, receipt mail.
// No Stripe call is made: MockBilling records the request, the webhook is signed locally with the fixture secret.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { handle } from "../src/index.ts";
import { PRODUCTS } from "../src/catalogue.ts";
import { PORTAL_SOURCE } from "../src/stripe.ts";
import { MemoryPasswordStore, D1PasswordStore } from "../src/password.ts";
import { make, allPurchases, type StoreKind } from "./harness.ts";
import { FakeD1 } from "./fake_d1.ts";

const PW = "correct horse battery";
const DOMAIN = "example-buyer.com.au";

function setup(kind: StoreKind) {
  const fd1 = new FakeD1();
  const h = make(kind, fd1);
  const deps = { ...h.deps, passwords: kind === "d1" ? new D1PasswordStore(fd1) : new MemoryPasswordStore() };
  const call = async (method: string, path: string, o: { token?: string; body?: unknown } = {}) => {
    const r = await handle(new Request("https://api.test" + path, { method, headers: { ...(o.body === undefined ? {} : { "content-type": "application/json" }), ...(o.token ? { authorization: `Bearer ${o.token}` } : {}), "cf-connecting-ip": "203.0.113.9" }, body: o.body === undefined ? undefined : JSON.stringify(o.body) }), { TITANOS_SITE_ORIGIN: "https://titanos.tech" }, deps);
    return { status: r.status, body: (await r.json().catch(() => ({}))) as any };
  };
  async function signup(email: string) {
    assert.equal((await call("POST", "/auth/signup", { body: { email, password: PW, name: "Buyer" } })).status, 202);
    const tok = h.mailer.outbox.filter((m) => m.to === email).at(-1)!.text.match(/#signup=(su_[0-9a-f]+)/)![1];
    const c = await call("POST", "/auth/signup/confirm", { body: { token: tok } });
    assert.equal(c.status, 200);
    return c.body as { session: string; account: { id: string; email: string } };
  }
  const hook = (type: string, object: Record<string, unknown>, id?: string) => h.webhook(type, object, id ? { id } : {});
  return { ...h, fd1, deps, call, signup, hook };
}

for (const kind of ["memory", "d1"] as StoreKind[]) {
  describe(`money path e2e [${kind}]`, () => {
    for (const p of Object.values(PRODUCTS)) {
      test(`${p.id}: signup -> checkout -> signed webhook -> paid -> /billing -> invoice (receipt), no mail`, async () => {
        const s = setup(kind);
        const email = `${p.id.replace(/_/g, "-")}@example.invalid`;
        const { session, account } = await s.signup(email);
        if (p.needsVerifiedDomain) {
          const d = await s.call("POST", "/domains", { token: session, body: { domain: DOMAIN } });
          assert.equal(d.status, 201);
          s.dns.zone[d.body.record.name] = [d.body.record.value];
          const v = await s.call("POST", `/domains/${d.body.id}/verify`, { token: session });
          assert.equal(v.status, 200);
          assert.equal((await s.call("GET", "/domains", { token: session })).body.domains[0].verified, true);
        }
        const co = await s.call("POST", "/checkout", { token: session, body: { product: p.id, ...(p.needsVerifiedDomain ? { domain: DOMAIN } : {}) } });
        assert.equal(co.status, 201);
        assert.match(co.body.checkoutUrl, /^https:\/\/checkout\.mock\.invalid\//);
        // the provider request is exactly the catalogue entry
        const call = s.billing.calls.filter((c) => c.op === "checkout").at(-1)!.args as any;
        assert.equal(call.purchaseId, co.body.purchaseId); assert.equal(call.productId, p.id); assert.equal(call.amountCents, p.amountCents);
        assert.equal(call.mode, p.mode); assert.equal(call.accountId, account.id);
        // pending row, id linked
        const pending = (await allPurchases(s.store)).filter((x) => x.id === co.body.purchaseId);
        assert.equal(pending.length, 1); assert.equal(pending[0].status, "pending"); assert.equal(pending[0].amountCents, p.amountCents);
        assert.equal(pending[0].accountId, account.id); assert.equal(pending[0].domain, p.needsVerifiedDomain ? DOMAIN : undefined);
        const before = await s.call("GET", "/billing", { token: session });
        assert.equal(before.body.purchases[0].status, "pending");
        const mailsBefore = s.mailer.outbox.length; let mailsAfterPay = mailsBefore;

        const sessionObj = { id: pending[0].checkoutId, payment_status: "paid", amount_total: p.amountCents, payment_intent: `pi_${co.body.purchaseId}`, customer: `cus_${account.id}`, metadata: { purchase_id: co.body.purchaseId, source: PORTAL_SOURCE, product_id: p.id, account_id: account.id }, ...(p.mode === "subscription" ? { subscription: `sub_${co.body.purchaseId}` } : {}) };
        const w = await s.hook("checkout.session.completed", sessionObj);
        assert.equal(w.status, 200); assert.equal((await w.json()).result, "handled");

        const bill = await s.call("GET", "/billing", { token: session });
        const row = bill.body.purchases.find((x: any) => x.id === co.body.purchaseId);
        assert.equal(row.status, "paid"); assert.ok(row.paidAt); assert.equal(row.paymentIntent, `pi_${co.body.purchaseId}`);
        if (p.mode === "subscription") { assert.equal(bill.body.subscriptions.length, 1); assert.equal(bill.body.subscriptions[0].productId, p.id); }
        else assert.equal(bill.body.subscriptions.length, 0);
        assert.match(bill.body.portalUrl, /portal\.mock\.invalid\/cus_/);
        const inv = (await s.call("GET", "/invoices", { token: session })).body.invoices;
        assert.equal(inv.length, 1); assert.equal(inv[0].amountCents, p.amountCents); assert.equal(inv[0].purchaseId, co.body.purchaseId);
        // The receipt is the numbered invoice (above). By design the webhook sends NO mail (webhook_order and refund_wire pin that), so the outbox is untouched.
        // Compatible with w50/a-emails: the webhook sends either no mail (this base) or exactly ONE buyer receipt to the account email, never anything else.
        const sent = s.mailer.outbox.slice(mailsBefore); mailsAfterPay = s.mailer.outbox.length;
        assert.ok(sent.length === 0 || (sent.length === 1 && sent[0].to === email && /receipt/i.test(sent[0].subject)), "payment webhook sends at most one receipt to the buyer");

        // replay of the same event id: duplicate, nothing new
        const again = await s.hook("checkout.session.completed", sessionObj, "evt_replay_x");
        assert.equal(again.status, 200);
        assert.equal(s.mailer.outbox.length, mailsAfterPay, "replay sends no second mail");
        assert.equal((await s.call("GET", "/invoices", { token: session })).body.invoices.length, 1);
      });
    }

    test("foreign event (another system's checkout, no purchase, no portal metadata) is ignored: 200, not claimed, not held", async () => {
      const s = setup(kind);
      const w = await s.hook("checkout.session.completed", { id: "cs_foreign_1", payment_status: "paid", amount_total: 1000, metadata: { source: "vault" } }, "evt_foreign_1");
      assert.equal(w.status, 200); assert.equal((await w.json()).result, "ignored_foreign");
      assert.equal((await allPurchases(s.store)).length, 0);
      assert.equal(await s.store.claimEvent("evt_foreign_1"), true, "a foreign event id is never claimed");
      assert.equal(await s.store.claimEvent("unmatched:evt_foreign_1"), true, "and never held as unmatched");
      assert.equal(s.mailer.outbox.length, 0);
    });

    test("unmatched paid event carrying portal metadata is held and answers 503 so Stripe retries; no purchase, no invoice, no mail", async () => {
      const s = setup(kind);
      const obj = { id: "cs_orphan_1", payment_status: "paid", amount_total: 14900, payment_intent: "pi_orphan_1", metadata: { purchase_id: "pur_does_not_exist", source: PORTAL_SOURCE } };
      const w = await s.hook("checkout.session.completed", obj, "evt_orphan_1");
      assert.equal(w.status, 503); assert.match(JSON.stringify(await w.json()), /purchase_unmatched/);
      assert.equal(await s.store.claimEvent("unmatched:evt_orphan_1"), false, "the unmatched marker was recorded");
      assert.equal(await s.store.claimEvent("evt_orphan_1"), true, "the real event id is NOT claimed, so the retry can still fund it");
      assert.equal((await allPurchases(s.store)).length, 0); assert.equal(s.mailer.outbox.length, 0);
      // source marker alone (no purchase_id) is also ours: held, never ignored
      const w2 = await s.hook("checkout.session.completed", { id: "cs_orphan_2", payment_status: "paid", metadata: { source: PORTAL_SOURCE } }, "evt_orphan_2");
      assert.equal(w2.status, 503);
    });

    test("bad signature is refused before anything is read", async () => {
      const s = setup(kind);
      const w = await s.hook("checkout.session.completed", { id: "cs_x", payment_status: "paid", metadata: { source: PORTAL_SOURCE } }); // signed with the right secret: control
      assert.equal(w.status, 503);
      const bad = await s.webhook("checkout.session.completed", { id: "cs_y", payment_status: "paid", metadata: { source: PORTAL_SOURCE } }, { secret: "whsec_wrong" });
      assert.equal(bad.status, 400);
    });
  });
}
