// test_plan_names.mjs - one id -> name+price mapping, pinned to portal-api, used at every render site.
// Usage: node --experimental-strip-types scripts/test_plan_names.mjs
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
const pn = await import(path.join(ROOT, "lib/planNames.ts"));
const api = await import(path.join(ROOT, "portal-api/src/catalogue.ts"));
let fail = 0;
const t = async (n, f) => { try { await f(); console.log("PASS " + n); } catch (e) { fail = 1; console.log("FAIL " + n + ": " + e.message); } };

await t("every portal-api product gets its catalogue name and a price, never the raw id", () => {
  for (const [id, p] of Object.entries(api.PRODUCTS)) {
    assert.equal(pn.planLabel(id), p.name, id);
    assert.notEqual(pn.planLabel(id), id);
    assert.ok(/^AU\$[\d,.]+ (a month|a year|one-off)$/.test(pn.planPrice(id)), id + " " + pn.planPrice(id));
  }
});
await t("monitor_monthly reads as a name with AU$149 a month", () => {
  assert.equal(pn.planLabel("monitor_monthly"), "Titanos Monitor (monthly)");
  assert.equal(pn.planDisplay("monitor_monthly"), "Titanos Monitor (monthly), AU$149 a month");
});
await t("unknown or empty ids get a tidied label and no invented price", () => {
  assert.equal(pn.planLabel("mystery_thing"), "Mystery thing");
  assert.equal(pn.planPrice("mystery_thing"), null);
  assert.equal(pn.planDisplay("mystery_thing"), "Mystery thing");
  assert.equal(pn.planLabel(""), "Your plan"); assert.equal(pn.planLabel(undefined), "Your plan");
});
await t("render sites use the mapping, not raw ids", () => {
  assert.ok(/planLabel\(live\.productId\)/.test(read("components/app/dash/helpers.ts")));
  const b = read("app/app/billing/client.tsx");
  assert.ok(!/productName\(/.test(b)); assert.equal((b.match(/planLabel\(/g) || []).length, 3);
});
process.exit(fail);
