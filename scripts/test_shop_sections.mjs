// test_shop_sections.mjs - the /shop page lists the WHOLE catalogue (usable now + Enquire), grouped into sections, and nothing unsafe leaks.
// Run: node --experimental-strip-types --no-warnings scripts/test_shop_sections.mjs
import fs from "node:fs";
import { readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { buildShelves } from "../lib/shop/catalogue.ts";
import { gradeAll, visibleShelves, enquireShelves, gradeShelf } from "../lib/shop/grader.ts";
import { buildSections, SECTION_TAGS } from "../lib/shop/sections.ts";

let passed = 0;
const t = (n, f) => { f(); passed++; console.log("ok  ", n); };
const root = new URL("..", import.meta.url).pathname;
const offers = [];
for (const f of readdirSync(root + "lib/offers/data").filter((x) => x.endsWith(".ts"))) {
  const m = await import(pathToFileURL(root + "lib/offers/data/" + f).href);
  for (const v of Object.values(m)) if (Array.isArray(v)) offers.push(...v);
}
const products = (await import(pathToFileURL(root + "lib/products/products.ts").href)).PRODUCTS;
const links = JSON.parse(fs.readFileSync(root + "lib/offers/links.json", "utf8"));
const graded = gradeAll(buildShelves({ offers, products, configs: [], links, productGate: () => false }));
const shown = visibleShelves(graded), enq = enquireShelves(graded);
const file = JSON.parse(fs.readFileSync(root + "lib/shop/shelves.json", "utf8"));

t("whole catalogue is listed: usable + enquire = every graded shelf", () => assert.equal(shown.length + enq.length, graded.length));
t("the two tiers never overlap", () => assert.equal(new Set([...shown, ...enq].map((s) => s.id)).size, graded.length));
t("shelves.json carries the enquire tier and counts match", () => {
  assert.equal(file.enquire.length, enq.length); assert.equal(file.counts.enquire, enq.length);
  assert.equal(file.shelves.length + file.enquire.length, file.counts.total);
  assert.deepEqual(file.enquire.map((s) => s.id), enq.map((s) => s.id));
});
t("an enquire shelf fails ONLY availability-true and has no buy link", () => {
  for (const s of enq) { assert.equal(s.buyUrl, null, s.id); assert.deepEqual(gradeShelf(s).checks.filter((c) => !c.ok).map((c) => c.id), ["availability-true"], s.id); }
});
t("enquire never admits a copy failure or a synthetic shelf", () => {
  const bad = { ...enq[0], name: "A robust — thing here", grade: { pass: false, checks: [] } };
  assert.equal(enquireShelves([bad]).length, 0);
  assert.equal(enquireShelves([{ ...enq[0], synthetic: true }]).length, 0);
  assert.equal(enquireShelves([{ ...enq[0], buyUrl: "https://buy.stripe.com/test_x" }]).length, 0);
});
const all = [...file.shelves, ...file.enquire];
const sections = buildSections(all);
t("every shelf lands in exactly one section; rendered count equals catalogue count", () => {
  const ids = sections.flatMap((s) => s.shelves.map((x) => x.id));
  assert.equal(ids.length, all.length); assert.equal(new Set(ids).size, all.length); assert.equal(ids.length, file.counts.total);
});
t("every section renders (non-empty) and ids are unique", () => {
  assert.ok(sections.length >= 5); assert.equal(new Set(sections.map((s) => s.id)).size, sections.length);
  for (const s of sections) assert.ok(s.shelves.length > 0 && s.title && s.lead, s.id);
});
t("digital products have their own section holding every product shelf", () => {
  const d = sections.find((s) => s.id === "sec-digital"); assert.ok(d);
  assert.equal(d.shelves.length, all.filter((s) => s.kind === "product").length); assert.ok(d.shelves.length > 0);
});
t("courses have their own section", () => assert.equal(sections.find((s) => s.id === "sec-courses")?.shelves.length, all.filter((s) => s.kind === "course").length));
t("every offer group tag has a named section, nothing falls into More", () => {
  for (const s of all.filter((x) => x.kind === "offer")) assert.ok(SECTION_TAGS.some((g) => s.tags.includes(g)), s.id + " " + s.tags);
  assert.ok(!sections.some((s) => s.id === "sec-more"));
});
t("usable-now shelves sort before enquire inside a section", () => {
  for (const s of sections) { const r = s.shelves.map((x) => (x.availability === "SOON" ? 1 : 0)); assert.deepEqual(r, [...r].sort()); }
});
const page = fs.readFileSync(root + "app/shop/page.tsx", "utf8");
t("page uses native details with a jump menu, no dead buy button, no em or en dashes", () => {
  assert.match(page, /<details/); assert.match(page, /<ShopJump/); assert.match(page, /SOON: "Enquire"/); assert.doesNotMatch(page, /buyUrl/);
  for (const p of ["app/shop/page.tsx", "app/shop/shop.css", "components/ShopJump.tsx", "lib/shop/sections.ts"]) assert.doesNotMatch(fs.readFileSync(root + p, "utf8"), /[–—]/, p);
});
const built = root + "out/shop/index.html";
if (fs.existsSync(built) && process.env.SHOP_CHECK_BUILT) {
  t("built /shop renders every item", () => { const h = fs.readFileSync(built, "utf8"); assert.equal((h.match(/class="ox-tile"/g) || []).length, file.counts.total); assert.equal((h.match(/class="shop-sec"/g) || []).length, sections.length); });
}
// Enquire shelves: every one is listed on /shop as an Enquire tile linking to its own page, and that page carries an enquiry (mailto) link, never a buy link.
t("enquire shelves: every one is an Enquire tile whose page route exists and has a source enquiry link", () => {
  assert.equal(file.enquire.length, 85);
  for (const s of file.enquire) {
    assert.equal(s.availability, "SOON", s.id); assert.equal(s.buyUrl, null, s.id);
    assert.match(s.href, /^\/(offers|products)\/[a-z0-9-]+$/, s.id);
  }
  assert.match(fs.readFileSync(root + "app/offers/[slug]/page.tsx", "utf8"), /REGISTER INTEREST/);
  assert.match(fs.readFileSync(root + "app/products/[slug]/page.tsx", "utf8"), /TELL ME WHEN IT OPENS/);
});
if (fs.existsSync(built)) {
  t("built /shop: 115 tiles, 9 sections, every Enquire shelf has an Enquire tile link and a page with an enquiry link", () => {
    const h = fs.readFileSync(built, "utf8");
    assert.equal((h.match(/class="ox-tile"/g) || []).length, 115);
    assert.equal((h.match(/class="shop-sec"/g) || []).length, 9);
    for (const s of file.enquire) {
      const tile = new RegExp('<a href="' + s.href + '"[^>]*class="ox-tile"[^>]*>(?:(?!</a>).)*Enquire', "s");
      assert.match(h, tile, "tile " + s.id);
      const page = root + "out" + s.href + ".html", dir = root + "out" + s.href + "/index.html";
      const pf = fs.existsSync(dir) ? dir : page;
      assert.ok(fs.existsSync(pf), "page " + s.href);
      const ph = fs.readFileSync(pf, "utf8");
      assert.match(ph, /href="mailto:kyle@titanos\.tech|REGISTER INTEREST|TELL ME WHEN IT OPENS/, "enquiry " + s.id);
      assert.doesNotMatch(ph, /BUY NOW/, "no buy " + s.id);
    }
  });
}
console.log(`${passed} passed`);
