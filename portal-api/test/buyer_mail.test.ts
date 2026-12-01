// Buyer mail: receipt after a paid purchase, welcome after an account is created. Asserted on the MockMailer outbox (the same shape the
// dev_outbox table parks in test mode) and on the dev_outbox mailer itself.
import { test } from "node:test";
import assert from "node:assert/strict";
import { make } from "./harness.ts";
import { receiptMail, welcomeMail } from "../src/mail_templates.ts";
import { PRODUCTS } from "../src/catalogue.ts";
import { devOutboxMailer } from "../src/build_deps.ts";
import { FakeD1 } from "./fake_d1.ts";

const DASH = /[–—]/;

test("receipt: a paid one-off purchase mails what was bought, the amount, next steps and the billing link", async () => {
  const h = make();
  const { session, account } = await h.login("buyer@example.com");
  const before = h.mailer.outbox.length;
  assert.equal((await h.req("POST", "/checkout", { token: session, body: { product: "leads_starter" } })).status, 201);
  assert.equal(h.mailer.outbox.length, before, "no receipt before payment");
  assert.equal((await h.pay("leads_starter")).res.status, 200);
  const mails = h.mailer.outbox.slice(before);
  assert.equal(mails.length, 1);
  const m = mails[0];
  assert.equal(m.to, "buyer@example.com");
  assert.match(m.subject, /receipt/i);
  assert.ok(m.text.includes("Leads Starter (250 contacts)"));
  assert.ok(m.text.includes("AU$497.00"));
  assert.ok(m.text.includes("https://titanos.tech/app/billing"));
  assert.ok(m.text.includes("What happens next"));
  assert.doesNotMatch(m.text, DASH);
  assert.ok(account.id);
});

test("receipt: a redelivered paid webhook does not mail a second receipt", async () => {
  const h = make();
  const { session } = await h.login("dup@example.com");
  await h.req("POST", "/checkout", { token: session, body: { product: "ai_growth" } });
  const before = h.mailer.outbox.length;
  const { purchase } = await h.pay("ai_growth");
  const obj = { id: purchase.checkoutId, payment_status: "paid", payment_intent: `pi_${purchase.id}`, customer: `cus_${purchase.accountId}`, subscription: `sub_${purchase.id}` };
  await h.webhook("checkout.session.completed", obj);                 // a different event id for the same session
  await h.webhook("checkout.session.async_payment_succeeded", obj);
  assert.equal(h.mailer.outbox.slice(before).filter((m) => /receipt/i.test(m.subject)).length, 1);
});

test("receipt: a subscription states the renewal and the minimum term; a domain product asks for verification", () => {
  const sub = receiptMail({ product: PRODUCTS.ai_growth, amountCents: 150000, paidAt: Date.UTC(2026, 11, 1), origin: "https://titanos.tech" });
  assert.ok(sub.text.includes("renews every month"));
  assert.ok(sub.text.includes("3 month minimum"));
  assert.ok(sub.text.includes("AU$1,500.00"));
  const mon = receiptMail({ product: PRODUCTS.monitor_monthly, amountCents: 14900, paidAt: 0, origin: "https://titanos.tech" });
  assert.ok(mon.text.includes("prove you own it"));
  const once = receiptMail({ product: PRODUCTS.compliance_pack, amountCents: 599700, paidAt: 0, origin: "https://titanos.tech" });
  assert.ok(!once.text.includes("renews"));
});

test("receipt: a mailer outage never fails the webhook or loses the paid state", async () => {
  const h = make();
  const { session } = await h.login("down@example.com");
  await h.req("POST", "/checkout", { token: session, body: { product: "leads_starter" } });
  h.deps.mailer = { async send() { throw new Error("resend down"); } };
  const { res, purchase } = await h.pay("leads_starter");
  assert.equal(res.status, 200);
  assert.equal((await h.store.purchaseById(purchase.id))!.status, "paid");
});

test("welcome: the first magic-link sign-in mails a welcome with the /app link, a second sign-in does not", async () => {
  const h = make();
  await h.login("new@example.com");
  const welcomes = () => h.mailer.outbox.filter((m) => m.to === "new@example.com" && /welcome/i.test(m.subject));
  assert.equal(welcomes().length, 1);
  assert.ok(welcomes()[0].text.includes("https://titanos.tech/app"));
  assert.ok(welcomes()[0].text.includes("https://titanos.tech/app/billing"));
  await h.login("new@example.com");
  assert.equal(welcomes().length, 1);
});

test("welcome: confirming a password signup mails a welcome", async () => {
  const h = make();
  const email = "pw@example.com";
  await h.req("POST", "/auth/signup", { body: { email, password: "correct horse battery", name: "Ann" } });
  const tok = h.mailer.outbox.filter((m) => m.to === email).at(-1)!.text.match(/#signup=(su_[0-9a-f]+)/)![1];
  assert.equal(h.mailer.outbox.filter((m) => /welcome/i.test(m.subject)).length, 0, "not before confirmation");
  assert.equal((await h.req("POST", "/auth/signup/confirm", { body: { token: tok } })).status, 200);
  const w = h.mailer.outbox.filter((m) => m.to === email && /welcome/i.test(m.subject));
  assert.equal(w.length, 1);
  assert.ok(w[0].text.includes("/app"));
  assert.doesNotMatch(w[0].text, DASH);
});

test("welcome template: plain, no dashes, no hype", () => {
  const m = welcomeMail({ origin: "https://titanos.tech" });
  assert.doesNotMatch(m.subject + m.text, DASH);
  assert.doesNotMatch(m.text, /!/);
});

test("dev outbox: the receipt parks in dev_outbox in test mode", async () => {
  const fd1 = new FakeD1();
  const mailer = devOutboxMailer(fd1 as never, () => 1_000_000);
  const m = receiptMail({ product: PRODUCTS.leads_starter, amountCents: 49700, paidAt: 0, origin: "https://titanos.tech" });
  await mailer.send("a@b.co", m.subject, m.text);
  const rows = fd1.db.prepare("SELECT to_addr, subject, body FROM dev_outbox").all() as any[];
  assert.equal(rows.length, 1);
  assert.equal(rows[0].to_addr, "a@b.co");
  assert.ok(rows[0].body.includes("AU$497.00"));
});
