// test_scans_history.mjs - /app/scans: pure timeline logic (grade changes, honest about aged-out scans), query param (no dynamic segment),
// wired to API functions that exist, re-scan goes through the owner rescan route, no dashes in copy.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { gradeRank, buildTimeline, changeText, domainIdFromSearch } from "../app/app/scans/model.ts";
let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok  ", name); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const row = (at, grade, score) => ({ at, scanId: "s" + at, cause: "owner scan", grade, score, detail: "d" });

t("grade ranking orders A+ above A above B-", () => { assert.ok(gradeRank("A+") > gradeRank("A")); assert.ok(gradeRank("A") > gradeRank("B+")); assert.ok(gradeRank("B") > gradeRank("B-")); assert.ok(gradeRank("B-") > gradeRank("C+")); assert.equal(gradeRank("zzz"), null); assert.equal(gradeRank(null), null); });
t("timeline marks up, down, same and first", () => {
  const tl = buildTimeline([row(4, "A", 90), row(3, "B", 70), row(2, "B", 70), row(1, "C", 50)], true);
  assert.deepEqual(tl.map((x) => x.change), ["up", "same", "up", "first"]);
  const tl2 = buildTimeline([row(3, "C", 50), row(2, "B", 70), row(1, "B", 70)], true);
  assert.deepEqual(tl2.map((x) => x.change), ["down", "same", "first"]);
  assert.equal(tl[0].scoreDelta, 20); assert.match(changeText(tl[0]), /up from B to A/);
});
t("an unreadable grade is unknown, never a change, and comparison skips it", () => {
  const tl = buildTimeline([row(3, "A", 90), row(2, null, null), row(1, "B", 70)], true);
  assert.equal(tl[1].change, "unknown"); assert.equal(tl[0].change, "up"); assert.equal(tl[0].from, "B");
});
t("when older scans aged out the oldest shown row is not called the first scan", () => {
  const tl = buildTimeline([row(2, "A", 90), row(1, "B", 70)], false);
  assert.equal(tl[1].change, "unknown"); assert.match(changeText(tl[1]), /no longer stored/);
});
t("domain id comes from ?d= and rejects odd shapes", () => { assert.equal(domainIdFromSearch("?d=dom_abc123"), "dom_abc123"); assert.equal(domainIdFromSearch("?d=../x"), null); assert.equal(domainIdFromSearch(""), null); });
t("page is static: no dynamic segment, uses lib/owner functions that exist", () => {
  assert.ok(!read("app/app/scans/page.tsx").includes("generateStaticParams"));
  const client = read("app/app/scans/client.tsx"), lib = read("lib/owner.ts");
  for (const f of ["scanHistory", "rescan", "listOwnerDomains"]) { assert.match(client, new RegExp(f)); assert.match(lib, new RegExp(`export const ${f} = `)); }
  assert.match(client, /rescan\(browserApi\(\), id\)/); assert.match(client, /pe-btn/);
});
t("no Stripe, no model call, no fixed-claim wording, no dashes in the page", () => {
  for (const p of ["client.tsx", "model.ts", "page.tsx"]) { const s = read("app/app/scans/" + p); assert.doesNotMatch(s, /stripe|anthropic|\.complete\(/i, p); assert.doesNotMatch(s, /[–—]/, p); }
});
console.log(`\ntest_scans_history: ${passed} passed`);
