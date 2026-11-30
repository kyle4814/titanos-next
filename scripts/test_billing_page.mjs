// test_billing_page.mjs - the billing app cards: catalogue pinned to portal-api, plan helpers, no fake data, page keeps its contracts.
// Usage: node --experimental-strip-types scripts/test_billing_page.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
const cat = await import(path.join(ROOT, "app/app/billing/catalogue.ts"));
const api = await import(path.join(ROOT, "portal-api/src/catalogue.ts"));
let fail = 0;
const t = async (n, f) => { try { await f(); console.log("PASS " + n); } catch (e) { fail = 1; console.log("FAIL " + n + ": " + e.message); } };

await t("every portal-api product is in the display catalogue with the same name, price and interval", () => {
  assert.deepEqual(Object.keys(cat.PRODUCT_INFO).sort(), Object.keys(api.PRODUCTS).sort());
  for (const [id, p] of Object.entries(api.PRODUCTS)) {
    const c = cat.PRODUCT_INFO[id];
    assert.equal(c.name, p.name, id); assert.equal(c.amountCents, p.amountCents, id); assert.equal(c.interval, p.interval, id); assert.equal(c.minMonths, p.minMonths, id);
  }
});
await t("Compliance Monitor monthly shows AU$149 a month", () => assert.equal(cat.priceLine(14900, "monitor_monthly"), "AU$149 a month"));
await t("one-off and unknown products never get an interval or invented name", () => {
  assert.equal(cat.priceLine(599700, "compliance_pack"), "AU$5,997 one-off");
  assert.equal(cat.productName("mystery_thing"), "mystery thing");
});
await t("money keeps cents only when present", () => { assert.equal(cat.money(14950), "AU$149.50"); assert.equal(cat.money(14900), "AU$149"); });
await t("currentPlan picks the newest live subscription and ignores ended ones", () => {
  const subs = [{ id: "a", purchaseId: "p1", productId: "monitor_monthly", startedAt: 1 }, { id: "b", purchaseId: "p2", productId: "ai_growth", startedAt: 5, cancelledAt: 9 }, { id: "c", purchaseId: "p3", productId: "ai_ops", startedAt: 3, cancelAt: 99 }];
  assert.equal(cat.currentPlan(subs).id, "c"); assert.equal(cat.subState(subs[2]), "ending");
  assert.equal(cat.currentPlan([subs[1]]), null); assert.equal(cat.currentPlan([]), null);
});
await t("page uses the module css, keeps keys link, cancel, refund, export, delete and signOut", () => {
  const c = read("app/app/billing/client.tsx");
  assert.match(c, /billing\.module\.css/); assert.match(c, /href="\/app\/keys"/); assert.match(c, /\/subscriptions\/\$\{id\}\/cancel/);
  assert.match(c, /"\/refunds"/); assert.match(c, /\/account\/export/); assert.match(c, /"DELETE", "\/account"/); assert.match(c, /await signOut\(browserApi\(\)\)/);
  assert.match(c, /data-testid="plan-card"/);
});
await t("no em or en dashes in billing client copy, no fabricated price literals in the client", () => {
  const c = read("app/app/billing/client.tsx");
  assert.doesNotMatch(c, /[–—]/); assert.doesNotMatch(c, /AU\$\s?\d/);
});
await t("no plan means an honest empty state, not a made-up tier", () => assert.match(read("app/app/billing/client.tsx"), /No active plan/));
process.exit(fail);
