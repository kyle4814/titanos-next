// Integrations directory gate (w52). Source layer always runs; the built layer runs when the static export exists
// (cloud_check ... build test:scripts/test_integrations_directory.mjs). Usage: node scripts/test_integrations_directory.mjs [outDir=out]
// Rules: unique slugs, every entry has an allowed status, no LIVE without a code reference that exists on disk,
// PLANNED text never becomes anything else, VIA pages say the layer is not live, no em or en dashes, no vendor logos.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { RAW_ROWS } from "../lib/integrations/catalogue.rows.mjs";
import { LIVE_REFS, STATUSES, TRADE_GUIDE_SLUGS, deriveStatus, groupOf, parseRows, splitTag } from "../lib/integrations/derive.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let fail = 0, pass = 0;
const ok = (c, m) => { if (c) pass++; else { fail = 1; console.log("FAIL " + m); } };
const DASH = /[–—]/;
const rows = parseRows(RAW_ROWS);

// ---- source layer
ok(rows.length >= 400, `catalogue has ${rows.length} entries (expected 440)`);
ok(rows.length === 440, `catalogue entry count is 440, got ${rows.length}`);
const slugs = rows.map((r) => r.slug);
const dup = slugs.filter((s, i) => slugs.indexOf(s) !== i);
ok(dup.length === 0, `slugs unique (duplicates: ${dup.join(", ")})`);
ok(slugs.every((s) => /^[a-z0-9][a-z0-9-]*$/.test(s)), "slugs are lowercase url-safe");
for (const t of TRADE_GUIDE_SLUGS) ok(slugs.includes(t) && fs.existsSync(path.join(root, "app/integrations", t, "page.tsx")), `trade guide ${t} kept at its own URL`);
for (const r of rows) {
  ok(STATUSES.includes(r.status), `${r.slug}: status ${r.status} is in the allowed set`);
  ok(r.name && r.summary && r.group, `${r.slug}: name, summary and group present`);
  ok(["push", "pull", "both"].includes(r.direction), `${r.slug}: direction ${r.direction}`);
  ok(!DASH.test(r.name + r.summary + r.region + r.category), `${r.slug}: no em or en dash`);
  ok(!r.docsUrl || /^https:\/\//.test(r.docsUrl), `${r.slug}: docs link is https or empty`);
  const tag = splitTag(r.source).tag;
  if (/PLANNED/.test(tag)) ok(r.status === "PLANNED", `${r.slug}: source says PLANNED so status must be PLANNED, got ${r.status}`);
  if (r.status === "LIVE") {
    const live = LIVE_REFS[r.slug];
    ok(!!live && live.refs.length > 0, `${r.slug}: LIVE needs a code reference`);
    for (const f of live?.refs ?? []) ok(fs.existsSync(path.join(root, f)), `${r.slug}: LIVE reference ${f} exists`);
  }
  ok(deriveStatus(r.slug, r.method, r.direction, r.source, r.docsUrl) === r.status, `${r.slug}: status is derived, not typed`);
  groupOf(r.category);
}
// No lane builds an inbound webhook route, so nothing that needs TITANOS to receive events may read as working through the layer.
ok(!rows.some((r) => r.status === "VIA_WEBHOOK" && r.direction === "pull"), "no VIA_WEBHOOK entry that needs an inbound TITANOS route");
// The MCP door has no fix tool: no entry may say an agent can request or apply a fix.
ok(!rows.some((r) => /mcp/i.test(r.method) && /(request|apply|asks? for) (a )?fix(es)?/i.test(r.summary.replace(/Applying a fix by agent is planned[^.]*\./, ""))), "no MCP entry claims an agent can request a fix");
// Docs links confirmed dead on 2026-12-02 must not come back.
for (const bad of ["developer.auvik.com", "developer.ns1.com", "developers.quoter.com", "level.io/docs/api", "mxtoolbox.com/api/", "insightvm/api-overview", "docs.cursor.com"]) ok(!RAW_ROWS.includes(bad), `dead docs link ${bad} is gone`);
// A VIA_* entry needs a docs link (a public API or webhook to point to), unless it is a TITANOS surface or an open-source automation tool.
ok(rows.filter((r) => r.status.startsWith("VIA_") && !r.docsUrl).every((r) => ["titanos-mcp", "titanos-rest-api", "webhook", "postman", "activepieces", "automatisch", "huginn", "titanos-cli", "titanos-typescript-sdk", "titanos-python-sdk", "generic-rest-api"].includes(r.slug)), "no VIA_* entry without a docs link");
ok(!/\b(partner's|partnered|official partner|certified|endorsed)\b/i.test(RAW_ROWS), "no implied partnership in the catalogue rows");
ok(rows.find((r) => r.slug === "email")?.status === "PLANNED", "email alerts are not shown as live until a cron trigger is registered");
ok(Object.keys(LIVE_REFS).every((s) => rows.find((r) => r.slug === s)?.status === "LIVE"), "every LIVE_REFS entry is LIVE");
ok(rows.filter((r) => r.status === "LIVE").length === Object.keys(LIVE_REFS).length, "no LIVE entry without LIVE_REFS");
for (const f of ["lib/integrations/catalogue.ts", "lib/integrations/derive.mjs", "app/integrations/page.tsx", "app/integrations/[slug]/page.tsx", "components/integrations/Directory.tsx", "components/integrations/RequestForm.tsx"]) {
  ok(!DASH.test(fs.readFileSync(path.join(root, f), "utf8")), `${f}: no em or en dash`);
}
const rt = fs.readFileSync(path.join(root, "lib/routes.ts"), "utf8");
ok(/DIRECTORY_PAGE_SLUGS/.test(rt), "sitemap routes include the directory pages");
ok(!/\.(png|svg|jpg|webp)/i.test(fs.readFileSync(path.join(root, "lib/integrations/catalogue.rows.mjs"), "utf8")), "no logo or image files referenced");

// ---- built layer
const out = path.resolve(root, process.argv[2] || "out");
const htmlOf = (r) => { const a = path.join(out, r + ".html"), b = path.join(out, r, "index.html"); return fs.existsSync(a) ? a : fs.existsSync(b) ? b : null; };
if (fs.existsSync(out)) {
  const hubFile = htmlOf("integrations");
  ok(!!hubFile, "/integrations exported");
  if (hubFile) {
    const h = fs.readFileSync(hubFile, "utf8");
    ok(/type="search"/.test(h), "hub has a search box");
    ok(/Filter by category/.test(h) && /<select/.test(h), "hub has category and status filters");
    ok(/PSA, ticketing and ITSM \(\d+\)/.test(h), "hub shows counts per category");
    ok(/Do not see your tool/.test(h) && /mailto:|Email the request/.test(h), "hub has the request form");
    ok(/id="developers"/.test(h) && /can receive a webhook/.test(h), "hub has the developer docs block");
    for (const t of TRADE_GUIDE_SLUGS) ok(h.includes(`href="/integrations/${t}"`), `hub links the ${t} guide`);
  }
  const sm = fs.existsSync(path.join(out, "sitemap.xml")) ? fs.readFileSync(path.join(out, "sitemap.xml"), "utf8") : "";
  const titles = new Set();
  let built = 0;
  for (const r of rows) {
    if (TRADE_GUIDE_SLUGS.includes(r.slug)) continue;
    const f = htmlOf("integrations/" + r.slug);
    ok(!!f, `/integrations/${r.slug} exported`);
    if (!f) continue;
    built++;
    const h = fs.readFileSync(f, "utf8");
    const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
    ok(title.length > 0 && title.length <= 60, `${r.slug}: title length ${title.length}`);
    ok(!titles.has(title), `${r.slug}: title unique (${title})`); titles.add(title);
    ok((h.match(/<h1[ >]/g) || []).length === 1, `${r.slug}: one h1`);
    ok(h.includes(`<link rel="canonical" href="https://titanos.tech/integrations/${r.slug}"`), `${r.slug}: canonical`);
    const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } });
    ok(ld.every(Boolean) && ld.some((d) => d && d["@type"] === "SoftwareApplication"), `${r.slug}: SoftwareApplication JSON-LD parses`);
    ok(!ld.some((d) => d && (d.aggregateRating || d.review || d.offers)), `${r.slug}: no rating, review or offer in JSON-LD`);
    const text = h.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    ok(!DASH.test(text), `${r.slug}: no em or en dash on the page`);
    if (r.status.startsWith("VIA_")) ok(/available when the integration layer launches/i.test(text), `${r.slug}: VIA page carries the launch label`);
    if (r.status === "PLANNED") ok(/Planned\. Not built, not working/.test(text) && !/Open it now/.test(text), `${r.slug}: PLANNED page says not built`);
    if (r.status === "LIVE") ok(/Works today/.test(text), `${r.slug}: LIVE page says works today`);
    if (sm) ok(sm.includes(`https://titanos.tech/integrations/${r.slug}`), `${r.slug}: in the sitemap`);
  }
  ok(built === rows.length - TRADE_GUIDE_SLUGS.length, `built ${built} directory pages`);
} else console.log(`note: ${out} not found, built layer skipped`);

console.log(`${pass} checks passed, ${fail ? "FAILURES above" : "no failures"}`);
process.exit(fail);
