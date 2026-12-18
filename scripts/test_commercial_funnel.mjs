// Local, dependency-free source checks for the commercial conversion flow.
// Browser behavior is also covered by the built homepage, declaration and guest-scan tests.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { markStale } from "../lib/site-data/markStale.mjs";

const read = (file) => readFileSync(new URL("../" + file, import.meta.url), "utf8");
const hero = read("components/home-redesign/Sections.tsx");
const scan = read("app/scan/page.tsx");
const wall = read("components/charts/ProofWall.tsx");
const proofPage = read("app/proof/page.tsx");
const modal = read("components/declaration/DeclarationPopup.tsx");
const data = JSON.parse(read("lib/site-data/proof.json"));
const mobile = read("components/StickyMobileCta.tsx");

assert.match(hero, /Protect your business\.<br\s*\/?><em>Get hours back\.<\/em>/);
assert.match(hero, /href="\/scan#instant" data-analytics="home-email-check-cta"/);
assert.match(hero, /href="\/book" data-analytics="home-consultation-cta"/);
assert.match(hero, /href="\/declaration"/);
assert.match(modal, /!previewRequested\(\)/);
assert.match(modal, /get\("declaration"\) === "show"/);
assert.doesNotMatch(modal, /navigator\.webdriver/);
assert.equal((scan.match(/<GuestScan\s*\/>/g) || []).length, 1);
assert.ok(scan.indexOf("<GuestScan />") < scan.indexOf("<Bluf>"));
assert.match(scan, /href="#instant"/);
assert.ok(scan.indexOf("<GuestScan />") < scan.indexOf("<ScanRequestForm />"));
assert.match(mobile, /path === "\/" \? \{ href: "\/scan#instant"/);
assert.ok(proofPage.indexOf("<Tiles") < proofPage.indexOf("<ProofWall />"));
for (const star of data.stars) {
  assert.match(wall, new RegExp(star.id + ': "[^"]+"'), "Missing descriptive metric name for " + star.id);
}
const stale = data.stars.map((s) => {
  const expired = new Date(Date.parse(s.date) + 31 * 86400000).toISOString().slice(0, 10);
  return markStale([s], expired)[0];
});
assert.equal(stale.length, data.stars.length);
assert.ok(stale.every((s) => s.stale && s.display === "UNKNOWN" && s.lastMeasured));
assert.match(wall, /s\.stale \? "UNKNOWN" : s\.label/);
assert.match(wall, /METRIC_NAMES\[s\.id\]/);
assert.match(read("components/HoursCounter.tsx"), /Actual visitor time savings are not yet measured/);
console.log("PASS commercial funnel: opt-in declaration, direct CTAs, early instant scan, mobile routing and honest expired evidence");
