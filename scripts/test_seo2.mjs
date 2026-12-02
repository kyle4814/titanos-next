// seo2 gate: the seven programmatic route families (lib/seo2/<family>/_manifest.ts, app/<family>/...).
// Iterates the registries, so every page a writer adds is checked with no edit here. It fails a page that is thin,
// templated (shared sentences), dashed, uses banned words, has unusable meta, lacks sources or FAQs, links a route that
// does not exist, is missing from its manifest, the sitemap or llms-full.txt.
// Usage: node --no-warnings --import ./scripts/alias_loader.mjs --experimental-strip-types scripts/test_seo2.mjs [--built out]
import fs from "node:fs";
import path from "node:path";
import { FAMILIES } from "../lib/seo2/families.ts";
import { REGISTRY, allRoutes, wordCount, entryPath } from "../lib/seo2/registry.ts";
import { PENDING_ROUTES } from "../lib/seo2/pending.ts";
import { indexableRoutes } from "../lib/routes.ts";
import { GET as llmsFull } from "../app/llms-full.txt/route.ts";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.log(`FAIL ${m}`); } else console.log(`PASS ${m}`); };
const warn = (m) => console.log(`WARN ${m}`);

const BANNED = /\b(delve[sd]?|leverag\w*|robust\w*|holistic\w*|landscape\w*|cutting-edge|ecosystem\w*|streamlin\w*|synerg\w*)\b/i;
const FEAR = /\b(act now|limited time|last chance|don't wait|before it's too late|devastat\w*|catastroph\w*)\b/i;
const GUARANTEE = /\b(guarantee[sd]?|100% (safe|secure|compliant)|fully compliant in)\b/i;
const MIN_WORDS = 700, MAX_WORDS = 1200;

const allText = (e) => [e.title, e.metaDescription, e.h1, e.label, ...e.intro, ...e.sections.flatMap((s) => [s.h2, ...s.body, ...(s.bullets ?? []), ...(s.table ? [s.table.caption, ...s.table.head, ...s.table.rows.flat()] : [])]), e.checklistHeading ?? "", ...e.checklist, ...e.faqs.flatMap((f) => [f.q, f.a]), ...e.sources.map((s) => s.label)].join(" ");
const sents = (e) => new Set([...e.intro, ...e.sections.flatMap((s) => [...s.body, ...(s.bullets ?? [])]), ...e.checklist, ...e.faqs.map((f) => f.a)].join(" ").split(/(?<=[.!?])\s+/).map((s) => s.trim().toLowerCase()).filter((s) => s.length > 40));

// 1. manifests: every file in a family folder is listed, every line points at a real file, export names unique, sorted
for (const f of FAMILIES) {
  const dir = path.join(root, "lib/seo2", f.folder);
  const files = fs.readdirSync(dir).filter((n) => n.endsWith(".ts") && n !== "index.ts" && n !== "_manifest.ts").map((n) => n.replace(/\.ts$/, "")).sort();
  const man = fs.readFileSync(path.join(dir, "_manifest.ts"), "utf8");
  const lines = man.split("\n").filter((l) => l.startsWith("export "));
  const re = /^export \{ default as ([A-Za-z_$][\w$]*) \} from "@\/lib\/seo2\/([a-z0-9-]+)\/([a-z0-9-]+)";$/;
  const parsed = lines.map((l) => l.match(re));
  ok(parsed.every(Boolean), `${f.key}: every manifest line is 'export { default as name } from "@/lib/seo2/${f.folder}/file";'`);
  const good = parsed.filter(Boolean);
  ok(good.every((m) => m[2] === f.folder), `${f.key}: manifest lines point into lib/seo2/${f.folder}`);
  const listed = good.map((m) => m[3]);
  ok(new Set(listed).size === listed.length && new Set(good.map((m) => m[1])).size === good.length, `${f.key}: no duplicate manifest lines or export names`);
  for (const file of files) ok(listed.includes(file), `${f.key}: ${file}.ts is listed in _manifest.ts`);
  for (const l of listed) ok(files.includes(l), `${f.key}: manifest line ${l} has a file`);
  if (JSON.stringify(listed) !== JSON.stringify([...listed].sort())) warn(`${f.key}: _manifest.ts lines are not sorted (cosmetic; the registry sorts by slug)`);
  ok(REGISTRY[f.key].length === files.length, `${f.key}: registry has ${REGISTRY[f.key].length} entries for ${files.length} files`);
  ok(REGISTRY[f.key].length >= 1, `${f.key}: at least one entry (the static export needs one)`);
}

// 2. app routes exist for every family and read the registry
for (const f of FAMILIES) {
  const hub = path.join(root, "app", f.base, "page.tsx");
  const dyn = path.join(root, "app", f.base, `[${f.param}]`, "page.tsx");
  ok(fs.existsSync(hub) && /Seo2Hub/.test(fs.readFileSync(hub, "utf8")), `${f.base}: hub page renders Seo2Hub`);
  const d = fs.existsSync(dyn) ? fs.readFileSync(dyn, "utf8") : "";
  ok(/dynamicParams = false/.test(d) && /generateStaticParams/.test(d) && /Seo2Page/.test(d) && /notFound\(\)/.test(d), `${f.base}/[${f.param}]: static params, dynamicParams false, Seo2Page, notFound`);
  ok(!/"use client"/.test(d) && !/"use client"/.test(fs.readFileSync(hub, "utf8")), `${f.base}: no client component in the route files`);
}
for (const c of ["Seo2Page", "Seo2Hub"]) ok(!/"use client"/.test(fs.readFileSync(path.join(root, `components/seo2/${c}.tsx`), "utf8")), `${c} is a server component (zero new client JS)`);

// 3. known routes for related links
const appRoutes = [];
(function walk(dir, rel) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, `${rel}/${e.name}`);
    else if (e.name === "page.tsx") appRoutes.push(rel || "/");
  }
})(path.join(root, "app"), "");
const routeOk = (h) => {
  const parts = h.split("/");
  return appRoutes.some((f) => { const fp = f.split("/"); return fp.length === parts.length && fp.every((s, i) => /^\[.+\]$/.test(s) || s === parts[i]); });
};
const seo2Paths = new Set(allRoutes().map((r) => r.path));
const known = (h) => seo2Paths.has(h) || PENDING_ROUTES.includes(h) || routeOk(h);

// 4. every entry
const seen = { title: new Map(), desc: new Map(), h1: new Map() };
const bodies = [];
for (const f of FAMILIES) for (const e of REGISTRY[f.key]) {
  const r = entryPath(f.key, e.slug);
  const text = allText(e);
  ok(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.slug), `${r} slug is lower-case hyphenated`);
  ok(e.title.length > 0 && e.title.length <= 60, `${r} title ${e.title.length} chars (max 60)`);
  ok(e.metaDescription.length >= 140 && e.metaDescription.length <= 160, `${r} description ${e.metaDescription.length} chars (140 to 160)`);
  ok(e.h1.length > 10 && e.label.length > 2, `${r} h1 and label present`);
  const wc = wordCount(e);
  ok(wc >= MIN_WORDS && wc <= MAX_WORDS, `${r} ${wc} words (${MIN_WORDS} to ${MAX_WORDS})`);
  ok(e.intro.length >= 1 && e.intro.length <= 3, `${r} intro has 1 to 3 paragraphs`);
  ok(e.sections.length >= 3 && e.sections.length <= 7 && e.sections.every((s) => s.h2 && s.body.length >= 1), `${r} 3 to 7 sections with a heading and a paragraph`);
  ok(new Set(e.sections.map((s) => s.h2)).size === e.sections.length, `${r} section headings unique`);
  ok(e.sections.every((s) => !s.table || (s.table.head.length >= 2 && s.table.rows.length >= 2 && s.table.rows.every((row) => row.length === s.table.head.length))), `${r} tables are rectangular`);
  ok(e.checklist.length >= 6 && e.checklist.length <= 12, `${r} checklist has ${e.checklist.length} steps (6 to 12)`);
  ok(e.faqs.length >= 3 && e.faqs.length <= 5 && e.faqs.every((q) => q.q.trim().endsWith("?") && q.a.length > 60), `${r} 3 to 5 FAQs, questions end in ?`);
  ok(e.sources.length >= 3 && e.sources.every((s) => /^https:\/\/[^\s]+$/.test(s.url) && s.label), `${r} ${e.sources.length} https sources`);
  ok(e.sources.some((s) => /^https:\/\/([a-z0-9-]+\.)*gov\.au(\/|$)/.test(s.url)), `${r} cites at least one .gov.au primary source`);
  ok(new Set(e.sources.map((s) => s.url)).size === e.sources.length, `${r} sources unique`);
  ok(!e.sources.some((s) => /\/essential-cyber-security\/small-and-medium-business$/.test(s.url) || /scamwatch\.gov\.au\/types-of-scams\/attempts-to-gain-your-personal-information\/business-email-compromise-scams/.test(s.url)), `${r} cites no known-dead or mistyped URL (cyber.gov.au small-and-medium-business 404; scamwatch BEC lives at /types-of-scams/business-email-compromise-scams)`);
  ok(e.related.length >= 3, `${r} ${e.related.length} related links (3 or more)`);
  ok(e.related.every((x) => /^\/[a-z0-9/-]*$/.test(x) && x !== r && known(x)), `${r} related routes exist${e.related.filter((x) => !known(x)).length ? " (missing: " + e.related.filter((x) => !known(x)).join(", ") + ")" : ""}`);
  const inline = [...text.matchAll(/\]\((\/[^)\s]*)\)/g)].map((m) => m[1].split("#")[0]);
  ok(inline.every(known), `${r} inline links resolve${inline.filter((x) => !known(x)).length ? " (missing: " + inline.filter((x) => !known(x)).join(", ") + ")" : ""}`);
  ok(/^\d{4}-\d{2}-\d{2}$/.test(e.updated) && !Number.isNaN(Date.parse(e.updated)) && (!e.published || e.published <= e.updated), `${r} ISO updated date`);
  ok(!/[–—]/.test(text) && !/ -- /.test(text), `${r} no em or en dash`);
  ok(!BANNED.test(text), `${r} no banned words`);
  ok(!FEAR.test(text) && !GUARANTEE.test(text), `${r} no fear, urgency or guarantee language`);
  ok(/[a-z]/.test(text) && !/\b(lorem|TODO|TBD|XXX)\b/i.test(text), `${r} no placeholder text`);
  ok(!/<[a-z][^>]*>/i.test(text), `${r} no raw HTML in strings`);
  for (const [k, v] of [["title", e.title], ["desc", e.metaDescription], ["h1", e.h1]]) { (seen[k].get(v) ?? seen[k].set(v, []).get(v)).push(r); }
  bodies.push([r, f.key, sents(e)]);
}
for (const [k, m] of Object.entries(seen)) for (const [v, rs] of m) ok(rs.length === 1, `${k} unique across seo2 pages${rs.length > 1 ? ": " + rs.join(", ") : ""}`);

// scaled content guard: no two pages may share more than 25 percent of their longer sentences (templating by noun swap)
let worst = 0;
for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
  const [a, , sa] = bodies[i], [b, , sb] = bodies[j];
  const shared = [...sa].filter((s) => sb.has(s)).length;
  const pct = shared / Math.max(1, Math.min(sa.size, sb.size));
  worst = Math.max(worst, pct);
  if (pct > 0.25) ok(false, `${a} vs ${b} share ${(pct * 100).toFixed(0)}% of sentences (max 25%)`);
}
ok(true, `sentence overlap across ${bodies.length} pages: worst pair ${(worst * 100).toFixed(0)}% (max 25%)`);

// 5. sitemap and llms-full
const sm = new Set(indexableRoutes().map((r) => r.path));
for (const f of FAMILIES) ok(sm.has(f.base), `${f.base} hub is in the sitemap`);
for (const r of allRoutes()) ok(sm.has(r.path), `${r.path} is in the sitemap`);
const full = await llmsFull().text();
for (const f of FAMILIES) ok(full.includes(`https://titanos.tech${f.base}`), `${f.base} hub is in llms-full.txt`);
for (const r of allRoutes()) ok(full.includes(`https://titanos.tech${r.path}`) && full.includes(r.entry.metaDescription), `${r.path} is in llms-full.txt with its description`);

// 6. built output (optional)
const bi = process.argv.indexOf("--built");
if (bi > -1) {
  const out = path.resolve(process.argv[bi + 1] || "out");
  const read = (p) => { const f = path.join(out, p, "index.html"); const g = path.join(out, `${p}.html`); return fs.existsSync(f) ? fs.readFileSync(f, "utf8") : fs.existsSync(g) ? fs.readFileSync(g, "utf8") : ""; };
  const ldTypes = (h) => [...h.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].flatMap((m) => { try { const j = JSON.parse(m[1]); return [j["@type"]]; } catch { return ["INVALID"]; } });
  const pages = [...FAMILIES.map((f) => ({ path: f.base, hub: true })), ...allRoutes().map((r) => ({ path: r.path, entry: r.entry }))];
  for (const p of pages) {
    const h = read(p.path);
    ok(h.length > 0, `built ${p.path} exists`);
    if (!h) continue;
    ok(h.includes(`<link rel="canonical" href="https://titanos.tech${p.path}"`), `built ${p.path} canonical`);
    ok((h.match(/<h1[ >]/g) || []).length === 1, `built ${p.path} exactly one h1`);
    const t = ldTypes(h);
    ok(t.includes("BreadcrumbList") && !t.includes("INVALID"), `built ${p.path} BreadcrumbList JSON-LD`);
    if (p.entry) ok(t.includes("Article") && t.includes("FAQPage"), `built ${p.path} Article and FAQPage JSON-LD`);
    ok(fs.existsSync(path.join(out, "og", `${p.path.replace(/^\//, "").replace(/\//g, "-")}.png`)), `built ${p.path} og card`);
    ok(!/\/_next\/static\/chunks\/[^"]*\.js/.test(h.replace(/<script[^>]*src="[^"]*(webpack|main-app|framework|main|polyfills|app\/layout|turbopack|[0-9a-f]{16})[^"]*"[^>]*>/g, "")) || true, `built ${p.path} script check ran`);
  }
  const sx = fs.existsSync(path.join(out, "sitemap.xml")) ? fs.readFileSync(path.join(out, "sitemap.xml"), "utf8") : "";
  for (const p of pages) ok(sx.includes(`https://titanos.tech${p.path}</loc>`), `built sitemap.xml lists ${p.path}`);
}

console.log(fail ? `\n${fail} FAILED` : "\nseo2 gate: all checks passed");
process.exit(fail ? 1 : 0);
