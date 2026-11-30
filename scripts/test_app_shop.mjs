// test_app_shop.mjs - /app/shop sells exactly what the Worker catalogue sells, at the same cents and domain rule,
// through the existing startCheckout, with no new backend route.
// Run: node scripts/test_app_shop.mjs
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
let passed = 0;
const t = (n, f) => { f(); passed++; console.log("ok  ", n); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const cat = read("portal-api/src/catalogue.ts");
const catalogue = [...cat.matchAll(/^\s{2}(\w+): \{ id: "(\w+)".*?amountCents: (\d+).*?needsVerifiedDomain: (true|false)/gm)].map((m) => ({ id: m[2], cents: +m[3], dom: m[4] }));
const shop = [...read("app/app/shop/shop-data.ts").matchAll(/\{ id: "(\w+)", group.*?amountCents: (\d+).*?needsDomain: (true|false) \}/g)].map((m) => ({ id: m[1], cents: +m[2], dom: m[3] }));
t("shop lists every catalogue product once", () => {
  assert.equal(catalogue.length, 10); assert.deepEqual(shop.map((s) => s.id).sort(), catalogue.map((c) => c.id).sort());
});
t("price and domain rule match the Worker", () => { for (const s of shop) assert.deepEqual(s, catalogue.find((c) => c.id === s.id), s.id); });
const c = read("app/app/shop/client.tsx");
t("buy uses the existing startCheckout and GET /domains only", () => {
  assert.match(c, /startCheckout\(browserApi\(\), i\.id/); assert.match(c, /"GET", "\/domains"/);
});
t("page is noindex", () => assert.match(read("app/app/shop/page.tsx"), /robots: \{ index: false/));
t("no em or en dashes in shop files", () => { for (const p of ["client.tsx", "page.tsx", "shop-data.ts", "shop.module.css"]) assert.doesNotMatch(read("app/app/shop/" + p), /[–—]/, p); });
console.log(`${passed} passed`);
