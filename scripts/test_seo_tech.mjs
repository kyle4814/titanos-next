// Technical SEO gate, second layer (lane w50/s-tech). Reads the static export in out/ (builds first if absent).
// test_seo.mjs and test_tech_seo.mjs already cover tags, sitemap parity, orphans and broken links; this adds what they
// do not: duplicate descriptions, decoded title/description length and floors, canonical shape and og:url agreement,
// JSON-LD semantics (context, FAQPage, BreadcrumbList, Article), robots rules against indexable routes, sitemap hygiene.
// The self-tests prove each check fails on a seeded defect. Run: node scripts/test_seo_tech.mjs [out]
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { audit, SITE } from "./seo_audit.mjs";

const OUT = process.argv[2] || "out";
if (!fs.existsSync(path.join(OUT, "sitemap.xml"))) {
  console.log("test_seo_tech: out/ missing, building");
  execSync("npm run build", { stdio: "ignore" });
}
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.log(`FAIL ${m}`); } else console.log(`PASS ${m}`); };

const decode = (s) => (s || "").replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

/** Pure checks over audit rows, so the self-tests can feed them bad data. */
export function duplicates(rows, key) {
  const m = new Map();
  for (const r of rows) { const v = decode(r[key]).trim().toLowerCase(); if (v) m.set(v, [...(m.get(v) || []), r.route]); }
  return [...m].filter(([, v]) => v.length > 1);
}
export function badCanonicals(rows) {
  return rows.filter((r) => {
    if (!r.canonical) return true;
    if (!/^https:\/\/titanos\.tech(\/|$)/.test(r.canonical)) return true;
    if (/[?#]/.test(r.canonical) || /[A-Z]/.test(r.canonical.slice(SITE.length))) return true;
    return false;
  }).map((r) => r.route);
}
export function ldProblems(route, blocks) {
  const bad = [];
  const walk = (o) => {
    if (!o || typeof o !== "object") return;
    if (Array.isArray(o)) return o.forEach(walk);
    for (const t of [].concat(o["@type"] || [])) {
      if (t === "FAQPage") {
        const q = o.mainEntity;
        if (!Array.isArray(q) || q.length < 1 || q.some((x) => x["@type"] !== "Question" || !x.name || !x.acceptedAnswer || !x.acceptedAnswer.text)) bad.push("FAQPage needs Question + acceptedAnswer.text");
      }
      if (t === "BreadcrumbList") {
        const l = o.itemListElement;
        if (!Array.isArray(l) || !l.length || l.some((x, i) => x.position !== i + 1 || !x.name)) bad.push("BreadcrumbList positions must run 1..n with names");
      }
      if (t === "Article" || t === "BlogPosting") {
        if (!o.headline) bad.push(`${t} needs a headline`);
        else if (o.headline.length > 110) bad.push(`${t} headline over 110 characters`);
      }
      if (t === "Product" && !o.name) bad.push("Product needs name");
    }
    for (const v of Object.values(o)) walk(v);
  };
  for (const raw of blocks) {
    let o;
    try { o = JSON.parse(raw); } catch { bad.push("JSON-LD does not parse"); continue; }
    const ctx = [].concat(o["@context"] || []).join("");
    if (!/schema\.org/.test(ctx)) bad.push("JSON-LD lacks a schema.org @context");
    walk(o);
  }
  return bad.map((b) => `${route}: ${b}`);
}

// self-tests: each check must fail on a seeded defect
const R = (route, o = {}) => ({ route, noindex: false, title: `T ${route}`, description: `D ${route}`, canonical: SITE + route, jsonld: [], ...o });
ok(duplicates([R("/a", { description: "Same" }), R("/b", { description: "same " })], "description").length === 1, "self-test: duplicate descriptions are caught");
ok(duplicates([R("/a"), R("/b")], "description").length === 0, "self-test: distinct descriptions pass");
ok(badCanonicals([R("/a", { canonical: undefined })]).length === 1, "self-test: a missing canonical is caught");
ok(badCanonicals([R("/a", { canonical: "http://titanos.tech/a" })]).length === 1, "self-test: an http canonical is caught");
ok(badCanonicals([R("/a", { canonical: SITE + "/a?x=1" })]).length === 1, "self-test: a canonical with a query is caught");
ok(badCanonicals([R("/a")]).length === 0, "self-test: a clean canonical passes");
const ctx = '"@context":"https://schema.org"';
ok(ldProblems("/x", [`{${ctx},"@type":"FAQPage","mainEntity":[]}`]).length === 1, "self-test: an empty FAQPage is caught");
ok(ldProblems("/x", [`{${ctx},"@type":"FAQPage","mainEntity":[{"@type":"Question","name":"q","acceptedAnswer":{"@type":"Answer","text":"a"}}]}`]).length === 0, "self-test: a valid FAQPage passes");
ok(ldProblems("/x", [`{${ctx},"@type":"BreadcrumbList","itemListElement":[{"position":2,"name":"a"}]}`]).length === 1, "self-test: bad breadcrumb positions are caught");
ok(ldProblems("/x", [`{"@type":"Thing"}`]).length === 1, "self-test: a missing @context is caught");
ok(ldProblems("/x", ["{nope"]).length === 1, "self-test: broken JSON-LD is caught");

// real checks over the built site
const rows = audit(OUT);
const idx = rows.filter((r) => !r.noindex);
const html = (r) => fs.readFileSync(path.join(OUT, r.route === "/" ? "index.html" : fs.existsSync(path.join(OUT, r.route + ".html")) ? r.route + ".html" : path.join(r.route, "index.html")), "utf8");
ok(idx.length >= 300, `${idx.length} indexable routes audited`);

const dt = duplicates(idx, "title");
ok(dt.length === 0, `no duplicate titles${dt.length ? ": " + dt.slice(0, 3).map(([t, v]) => v.join(",")).join(" | ") : ""}`);
const dd = duplicates(idx, "description");
ok(dd.length === 0, `no duplicate descriptions${dd.length ? ": " + dd.slice(0, 3).map(([t, v]) => v.join(",")).join(" | ") : ""}`);

const bc = badCanonicals(idx);
ok(bc.length === 0, `every indexable canonical is an absolute lowercase https titanos.tech URL${bc.length ? ": " + bc.slice(0, 5).join(", ") : ""}`);

// the public/ pages carry a trailing slash on purpose (GitHub Pages directory pages); everything else does not
const slashed = idx.filter((r) => r.canonical && r.canonical.endsWith("/") && r.canonical !== SITE + "/" && !fs.existsSync(path.join("public", r.route, "index.html")));
ok(slashed.length === 0, `no app route canonicalises to a trailing slash${slashed.length ? ": " + slashed.slice(0, 5).map((r) => r.route).join(", ") : ""}`);

const og = idx.filter((r) => { const u = (html(r).match(/<meta property="og:url" content="([^"]*)"/) || [])[1]; return u && u !== r.canonical; });
ok(og.length === 0, `og:url equals the canonical${og.length ? ": " + og.slice(0, 5).map((r) => r.route).join(", ") : ""}`);

const longT = idx.filter((r) => decode(r.title).length > 60);
ok(longT.length === 0, `titles are 60 characters or fewer after decoding${longT.length ? ": " + longT.slice(0, 5).map((r) => `${r.route} (${decode(r.title).length})`).join(", ") : ""}`);
const shortT = idx.filter((r) => decode(r.title).replace(/\s*[|·:]\s*(TITANOS|Titanos)$/, "").trim().length < 8);
ok(shortT.length === 0, `no title is only a word and the brand${shortT.length ? ": " + shortT.map((r) => `${r.route} "${decode(r.title)}"`).join(", ") : ""}`);
const longD = idx.filter((r) => decode(r.description).length > 160);
ok(longD.length === 0, `descriptions are 160 characters or fewer after decoding${longD.length ? ": " + longD.slice(0, 5).map((r) => `${r.route} (${decode(r.description).length})`).join(", ") : ""}`);
const shortD = idx.filter((r) => decode(r.description).length < 60);
ok(shortD.length === 0, `descriptions are at least 60 characters${shortD.length ? ": " + shortD.slice(0, 8).map((r) => `${r.route} (${decode(r.description).length})`).join(", ") : ""}`);

const ld = rows.flatMap((r) => ldProblems(r.route, r.jsonld));
ok(ld.length === 0, `JSON-LD carries @context and valid FAQPage / BreadcrumbList / Article / Product${ld.length ? ": " + ld.slice(0, 5).join(" | ") : ""}`);

// FAQPage JSON-LD must mirror visible text: every question appears on the page
const faqMiss = [];
for (const r of idx) for (const j of r.jsonld) {
  let o; try { o = JSON.parse(j); } catch { continue; }
  if (![].concat(o["@type"]).includes("FAQPage")) continue;
  const body = decode(html(r).replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
  for (const q of o.mainEntity || []) if (!body.includes(q.name.replace(/\s+/g, " ").slice(0, 40))) faqMiss.push(`${r.route}: ${q.name.slice(0, 40)}`);
}
ok(faqMiss.length === 0, `every FAQPage question is visible on its page${faqMiss.length ? ": " + faqMiss.slice(0, 4).join(" | ") : ""}`);

// robots.txt must not block an indexable route
const robots = fs.readFileSync(path.join(OUT, "robots.txt"), "utf8");
const star = robots.split(/\n\s*\n/).find((b) => /User-Agent: \*/i.test(b)) || "";
const disallow = [...star.matchAll(/^Disallow:\s*(\S+)/gim)].map((m) => m[1]);
const blocked = idx.filter((r) => disallow.some((d) => (r.route + "/").startsWith(d)));
ok(blocked.length === 0, `robots.txt blocks no indexable route${blocked.length ? ": " + blocked.slice(0, 5).map((r) => r.route).join(", ") : ""}`);
ok(!/Disallow:\s*\/\s*$/m.test(robots), "robots.txt never disallows the whole site");

// sitemap hygiene
const sm = fs.readFileSync(path.join(OUT, "sitemap.xml"), "utf8");
const locs = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
ok(locs.length === new Set(locs).size, "sitemap has no duplicate URLs");
ok(locs.length <= 50000 && Buffer.byteLength(sm) < 50 * 1024 * 1024, `sitemap is inside the 50,000 URL / 50 MB limits (${locs.length})`);
ok(locs.every((u) => u.startsWith(SITE + "/") && !/[?#]/.test(u)), "every sitemap URL is absolute https on the site with no query or fragment");
const future = [...sm.matchAll(/<lastmod>(\d{4}-\d\d-\d\d)/g)].filter((m) => new Date(m[1]) > new Date(Date.now() + 86400000)).length;
ok(future === 0, `no sitemap lastmod is in the future (${future})`);
const canonSet = new Set(idx.map((r) => r.canonical));
ok(locs.every((u) => canonSet.has(u) || (u === SITE + "/" && canonSet.has(SITE))), "every sitemap URL equals its page's canonical exactly");

// images carry alt text (an empty alt is fine for decoration; a missing one is not)
const noAlt = [];
for (const r of idx) for (const m of html(r).matchAll(/<img\b[^>]*>/g)) if (!/\balt=/.test(m[0])) noAlt.push(r.route);
ok(noAlt.length === 0, `every img has an alt attribute${noAlt.length ? ": " + [...new Set(noAlt)].slice(0, 5).join(", ") : ""}`);

console.log(fail ? `\n${fail} FAILED` : "\nall passed");
process.exit(fail ? 1 : 0);
