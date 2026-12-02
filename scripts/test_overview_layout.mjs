// test_overview_layout.mjs - the /app overview follows docs/DASHBOARD_DESIGN.md section 8.
// Static part (always): section order, StatePill for all five states, hours tile carries MODELLED, no zero for unknown, copy rules.
// Browser part (with `--built [out]`, or automatically when out/app/index.html exists after a build; use scripts/cloud_check.sh <sha> build test:scripts/test_overview_layout.mjs):
// page.route mocks of portal-api shapes at 390px and 1440px.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
let passed = 0;
const t = (n, fn) => { fn(); passed++; console.log("ok  ", n); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const client = read("app/app/client.tsx"), dash = read("components/app/dash/Dash.tsx"), help = read("components/app/dash/helpers.ts"), css = read("app/app/dashboard.module.css");

t("sections render in spec order: notices, level and hours, quests, findings, plan, foot", () => {
  const at = (re) => { const m = client.search(re); assert.ok(m >= 0, String(re)); return m; };
  const order = [at(/<Notices /), at(/<LevelCard /), at(/<HoursCard /), at(/id="quests-h"/), at(/id="findings-h"/), at(/<PlanCard /), at(/public DNS records only/)];
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
});
t("level and hours sit in the top row, level first", () => { assert.match(client, /<div className=\{s\.top\}>\s*<LevelCard[^]*?<HoursCard/); });
t("desktop grid is 12 columns, level 7 and hours 5", () => { assert.match(css, /repeat\(12, minmax\(0, 1fr\)\)/); assert.match(css, /first-child \{ grid-column: span 7/); assert.match(css, /last-child \{ grid-column: span 5/); });
t("StatePill covers all five states and findings use it", () => {
  for (const k of ["PROVEN_FIXED", "REGRESSED", "OPEN", "UNKNOWN", "MONITORING"]) assert.match(help, new RegExp(`${k}: \\{ text: "`), k);
  for (const w of ["PROVEN FIXED", "FAULT RETURNED", "NOT FIXED YET", "COULD NOT BE READ", "MONITORING"]) assert.ok(help.includes(`"${w}"`), w);
  assert.match(dash, /export function StatePill/); assert.match(dash, /<StatePill state=\{f\.state\} \/>/);
  assert.doesNotMatch(dash, /PILL\[f\.state\]/);
});
t("findings are sorted worst first and counted", () => { assert.match(client, /sortFindings\(o\.findings\)/); assert.match(client, /countStates/); assert.match(help, /STATE_ORDER[^;]*"REGRESSED", "OPEN"/); });
t("hours tile shows MODELLED via the shared tag, and the tile exists", () => { assert.match(help, /MODEL_TAG = "MODELLED"/); assert.match(dash, /\{MODEL_TAG\}/); assert.match(dash, /data-tile="hours"/); });
t("unknown hours are never printed as zero", () => { assert.match(help, /if \(!o\.lastScan && !o\.hours\.hours\) return null/); assert.match(dash, /Not recorded yet/); });
t("skeleton while loading, error state with retry when the load fails", () => { assert.match(client, /<Skeleton /); assert.match(client, /<ErrorState text=\{loadErr\} onRetry=\{load\}/); assert.match(dash, /role="alert"/); assert.match(dash, /Try again/); assert.match(css, /prefers-reduced-motion/); });
t("onboarding and notices are imported, not rebuilt; every existing API call is kept", () => {
  assert.match(client, /import Onboarding from "@\/components\/app\/Onboarding"/); assert.match(client, /import Notices from "@\/components\/app\/Notices"/);
  for (const f of ["listOwnerDomains", "getOverview", "oneTapFix", "undoFix", "rescan", "reportMarkdown", "hireAPro"]) assert.match(client, new RegExp(f + "\\("), f);
  assert.match(client, /"GET", "\/billing"/);
});
t("done quests sit behind a details, open quests first", () => { assert.match(client, /<details className=\{s\.more\}><summary>Done/); });
t("copy: no em or en dashes, no banned words", () => {
  for (const [n, s] of [["client", client], ["Dash", dash], ["helpers", help]]) {
    assert.doesNotMatch(s, /[–—]/, n); assert.doesNotMatch(s, /\b(leverage|robust|holistic|delve|seamless|cutting-edge|streamline|synergy|unlock)\b/i, n);
  }
});

// Browser part
const bi = process.argv.indexOf("--built");
const autoOut = bi < 0 && (await import("node:fs")).existsSync(new URL("../out/app/index.html", import.meta.url));
if (bi > 0 || autoOut) {
  const http = await import("node:http"), fs = await import("node:fs"), path = await import("node:path");
  const { chromium } = await import("playwright");
  const out = path.resolve(bi > 0 && process.argv[bi + 1] && !process.argv[bi + 1].startsWith("--") ? process.argv[bi + 1] : "out");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2" };
  const srv = http.createServer((q, r) => {
    let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
    if (!f.startsWith(out)) { r.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f + ".html";
    else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
    if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
    r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const now = Date.now(), day = 86400000;
  const mk = (over = {}) => ({
    domain: "smithplumbing.com.au", level: 4, levelName: "Locked Down Basics", next: { level: 5, name: "Proven Defence", why: "enforce DMARC" }, badge: null,
    findings: [
      { check: "SPF", state: "PROVEN_FIXED", status: "pass", detail: "SPF record valid." }, { check: "DKIM", state: "MONITORING", status: "pass", detail: "Passing." },
      { check: "DMARC", state: "OPEN", status: "fail", detail: "p=none." }, { check: "MTA-STS", state: "REGRESSED", status: "fail", detail: "Policy gone." },
      { check: "BIMI", state: "UNKNOWN", status: "warn", detail: "Could not read.", unreadable: true },
    ],
    quests: { open: [{ id: "q1", check: "DMARC", title: "Stop forged email", kind: "auto", severity: "FAIL", minutesByHand: 90, minutesWithPlan: 2, xp: 120, evidence: "p=none" }], done: [] },
    hours: { hours: 14, minutes: 840, label: "MODELLED: time saved" }, xp: 340, monitor: { active: true }, lastScan: { at: now - 2 * day, grade: "B", score: 78 }, events: [], ...over,
  });
  let overview = mk(), failOverview = false;
  const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body), headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" } });
  const handle = (route) => {
    const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0];
    if (req.method() === "OPTIONS") return respond(route, 204, {});
    if (p === "/app/domains") return respond(route, 200, { domains: [{ id: "d1", domain: "smithplumbing.com.au", level: 4, levelName: "x", badge: null, openQuests: 1, lastScanAt: now }] });
    if (p === "/app/domains/d1") return failOverview ? respond(route, 500, { error: "boom" }) : respond(route, 200, overview);
    if (p === "/billing") return respond(route, 200, { purchases: [], subscriptions: [], portalUrl: null });
    return respond(route, 404, { error: "not_found" });
  };
  const browser = await chromium.launch(); let fails = 0;
  const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fails++; };
  const open = async (w, h) => {
    const ctx = await browser.newContext({ viewport: { width: w, height: h } });
    await ctx.addInitScript(() => { try { localStorage.setItem("titanos.session", "sess_test_123"); } catch {} });
    await ctx.route("https://titanos.tech/api/portal/**", handle);
    const pg = await ctx.newPage(); await pg.goto(base + "/app", { waitUntil: "load" }); await pg.waitForTimeout(900); return [ctx, pg];
  };
  try {
    let [ctx, pg] = await open(390, 844);
    await pg.waitForSelector('[data-tile="level"]');
    const body = await pg.locator("body").innerText();
    for (const w of ["PROVEN FIXED", "FAULT RETURNED", "NOT FIXED YET", "COULD NOT BE READ", "MONITORING"]) ok(body.includes(w), `phone: pill ${w}`);
    ok(await pg.locator('[data-tag="estimate"]').count() === 1, "phone: hours tile carries MODELLED");
    const states = await pg.locator("[data-state]").evaluateAll((e) => e.map((x) => x.getAttribute("data-state")));
    ok(states[0] === "REGRESSED" && states.at(-1) === "PROVEN_FIXED", "phone: findings worst first");
    ok((await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth)) <= 1, "phone: no horizontal scroll");
    const lv = await pg.locator('[data-tile="level"]').boundingBox(), hr = await pg.locator('[data-tile="hours"]').boundingBox();
    ok(hr.y > lv.y, "phone: tiles stack, level above hours");
    await ctx.close();
    [ctx, pg] = await open(1440, 900);
    await pg.waitForSelector('[data-tile="level"]');
    const l2 = await pg.locator('[data-tile="level"]').boundingBox(), h2 = await pg.locator('[data-tile="hours"]').boundingBox();
    ok(Math.abs(l2.y - h2.y) < 4 && h2.x > l2.x, "desktop: level and hours side by side");
    ok(l2.width > h2.width * 1.2 && l2.width < h2.width * 1.6, `desktop: 7/5 split (${Math.round(l2.width)} vs ${Math.round(h2.width)})`);
    await ctx.close();
    overview = mk({ lastScan: null, hours: { hours: 0, minutes: 0, label: "MODELLED" }, findings: [], quests: { open: [], done: [] } });
    [ctx, pg] = await open(390, 844);
    await pg.waitForSelector('[data-tile="hours"]');
    const b2 = await pg.locator('[data-tile="hours"]').innerText();
    ok(/Not recorded yet/.test(b2) && !/\b0 hours/.test(b2), "unknown hours: no zero shown");
    await ctx.close();
    failOverview = true;
    [ctx, pg] = await open(390, 844);
    ok(/We could not load this/.test(await pg.locator("body").innerText()) && (await pg.locator('[role="alert"]').count()) >= 1, "error state shown with retry");
    await ctx.close();
  } finally { await browser.close(); srv.close(); }
  if (fails) { console.error(fails + " browser checks failed"); process.exit(1); }
}
console.log(`\n${passed} static tests passed`);
