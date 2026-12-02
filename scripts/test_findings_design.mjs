// test_findings_design.mjs - saas-04: /app/findings, /app/quests, /app/reports follow docs/DASHBOARD_DESIGN.md.
// Part 1 is static (source structure, tokens, copy rules). Part 2 is a browser check on the built export (out/) at 390px and
// 1440px with the portal API mocked by page.route; it prints a labelled SKIP when out/ or chromium is absent.
// Build first on the cloud runner: scripts/cloud_check.sh <sha> build test:scripts/test_findings_design.mjs
import { readFileSync, existsSync } from "node:fs";
import http from "node:http"; import fs from "node:fs"; import path from "node:path";

let fails = 0, passes = 0;
const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); c ? passes++ : fails++; };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const F = { findings: read("app/app/findings/client.tsx"), quests: read("app/app/quests/client.tsx"), reports: read("app/app/reports/client.tsx") };
const C = { findings: read("app/app/findings/findings.module.css"), quests: read("app/app/quests/quests.module.css"), reports: read("app/app/reports/reports.module.css") };

// ---- static ----
for (const k of ["findings", "quests", "reports"]) {
  ok(/role="alert"/.test(F[k]) && /Try again/.test(F[k]) && /We could not load this/.test(F[k]), `${k}: error state with role=alert and Try again`);
  ok(/role="status"/.test(F[k]) && /Loading/.test(F[k]), `${k}: loading state with role=status`);
  ok(/aria-pressed=\{/.test(F[k]), `${k}: filter chips use aria-pressed`);
  ok(/<dl className=\{(s|css)\.counts\}/.test(F[k]), `${k}: counts row`);
  ok(/(Inbox)/.test(F[k]) && /empty/.test(F[k]), `${k}: empty state`);
  ok(!/[–—]/.test(F[k]) && !/[–—]/.test(C[k]), `${k}: no em or en dashes`);
  ok(!/\b(leverage|robust|seamless|cutting-edge|unlock|delve|holistic|streamline|ecosystem)\b/i.test(F[k]), `${k}: no banned words`);
  ok(/prefers-reduced-motion/.test(C[k]) && /shimmer/.test(C[k]), `${k}: skeleton shimmer is switched off for reduced motion`);
  ok(/var\(--db-tap, 44px\)/.test(C[k]), `${k}: 44px tap targets`);
  ok(!/api\.stripe|fetch\(/.test(F[k]), `${k}: no stripe, no raw fetch`);
}
for (const [k, text] of [["findings", F.findings], ["quests", F.quests]]) {
  for (const l of ["PROVEN FIXED", "FAULT RETURNED", "MONITORING", "NOT FIXED YET", "COULD NOT BE READ"]) ok(text.includes(`"${l}"`), `${k}: StatePill label ${l}`);
  ok(/aria-hidden="true"/.test(text) && /size=\{14\}/.test(text), `${k}: pill carries a 14px decorative icon`);
}
ok(/export const STATE_ORDER|STATE_ORDER\.map/.test(F.findings) && /counts\.REGRESSED/.test(F.findings), "findings: worst-first order kept (STATE_ORDER) and fault-returned count shown");
ok(/useState<StateFilter>\("all"\)/.test(F.findings), "findings: default filter is All so a returned fault is never hidden");
ok(/useState<Filter>\("all"\)/.test(F.quests), "quests: default filter is All");
ok(/useState<"all" \| "scanned" \| "unscanned">\("all"\)/.test(F.reports), "reports: default filter is All");
ok(/cardAlert/.test(F.findings) && /REGRESSED/.test(F.findings), "findings: returned fault card is marked");
ok(/Australia\/Brisbane/.test(F.findings) && /Australia\/Brisbane/.test(F.reports), "dates use Australia/Brisbane");
ok(!/#[0-9a-fA-F]{3,6}\b/.test(C.findings.replace(/var\(--db-st-open, #fbbf24\)/g, "").replace(/var\(--db-ink-strong, #fff\)/g, "")), "findings css: no hard-coded hex outside the named state fallback");

// ---- browser ----
const out = path.resolve(process.argv[2] || "out");
let chromium = null;
try { ({ chromium } = await import("playwright")); } catch { /* skip below */ }
if (!existsSync(path.join(out, "app")) || !chromium) {
  console.log(`SKIP browser part: ${!chromium ? "playwright not importable" : "no built export at " + out + " (run build first)"}`);
  console.log(`\ntest_findings_design: ${passes} passed, ${fails} failed (browser part skipped)`);
  process.exit(fails ? 1 : 0);
}
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
const srv = http.createServer((q, r) => {
  let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
  if (!f.startsWith(out)) { r.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f + ".html";
  else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
  if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
  r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
});
await new Promise((res) => srv.listen(0, "127.0.0.1", res));
const base = `http://127.0.0.1:${srv.address().port}`;
const now = Date.now(), day = 86400000, SESSION = "sess_design_1";
const fr = (domainId, domain, check, state, extra = {}) => ({ domainId, domain, check, state, status: state === "PROVEN_FIXED" || state === "MONITORING" ? "pass" : "fail", detail: `${check} detail text`, unreadable: false, firstSeenAt: now - 9 * day, provenAt: null, regressedAt: null, proof: null, ...extra });
const findings = { findings: [
  fr("d1", "smith.com.au", "MTA-STS", "REGRESSED", { regressedAt: now - day }), fr("d1", "smith.com.au", "DMARC", "OPEN"),
  fr("d1", "smith.com.au", "BIMI", "UNKNOWN", { unreadable: true }), fr("d1", "smith.com.au", "DKIM", "MONITORING"),
  fr("d1", "smith.com.au", "SPF", "PROVEN_FIXED", { provenAt: now - 2 * day, proof: { scanId: "s1", at: now - 2 * day, detail: "SPF record valid." } }),
], counts: { total: 5, open: 1, regressed: 1, proven: 1, unknown: 1, monitoring: 1 } };
const q = (id, check, state, kind) => ({ id, check, title: `Quest ${check}`, kind, severity: "FAIL", minutesByHand: 60, minutesWithPlan: 2, xp: 100, evidence: `${check} evidence`, state, reversible: true, domainId: "d1", domain: "smith.com.au" });
const quests = { open: [q("q1", "MTA-STS", "REGRESSED", "guided"), q("q2", "DMARC", "OPEN", "auto")], done: [q("q3", "SPF", "PROVEN_FIXED", "auto")] };
const domains = { domains: [{ id: "d1", domain: "smith.com.au", level: 4, levelName: "Locked Down Basics", badge: null, openQuests: 2, lastScanAt: now - 2 * day }] };
const overview = { domain: "smith.com.au", level: 4, levelName: "Locked Down Basics", badge: null, findings: [], quests: { open: [], done: [] }, hours: { hours: 1, minutes: 60, label: "MODELLED" }, xp: 340, monitor: { active: true }, lastScan: null, events: [] };
const reports = { reports: [{ domainId: "d1", domain: "smith.com.au", level: 4, levelName: "Locked Down Basics", lastScanAt: now - 2 * day, grade: "B", score: 78, markdownPath: "x", jsonPath: "y" }, { domainId: "d2", domain: "new.com.au", level: 1, levelName: "Unscanned", lastScanAt: null, grade: null, score: null, markdownPath: "x", jsonPath: "y" }], archived: false, note: "Reports are built on request. Nothing is archived." };
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" };
let mode = "ok"; // ok | empty | fail
const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body), headers: cors });
const handle = (route) => {
  const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0];
  if (req.method() === "OPTIONS") return respond(route, 204, {});
  if (mode === "fail" && /^\/app\/(findings|quests|reports)$/.test(p)) return respond(route, 500, { error: "server_error" });
  if (p === "/me") return respond(route, 200, { id: "a1", email: "o@smith.com.au", seat: "owner" });
  if (p === "/app/domains") return respond(route, 200, mode === "empty" ? { domains: [] } : domains);
  if (p === "/app/domains/d1") return respond(route, 200, overview);
  if (p === "/app/findings") return respond(route, 200, mode === "empty" ? { findings: [], counts: { total: 0, open: 0, regressed: 0, proven: 0, unknown: 0, monitoring: 0 } } : findings);
  if (p === "/app/quests") return respond(route, 200, mode === "empty" ? { open: [], done: [] } : quests);
  if (p === "/app/reports") return respond(route, 200, mode === "empty" ? { reports: [], archived: false, note: "none" } : reports);
  return respond(route, 404, { error: "not_found" });
};
let b;
try { b = await chromium.launch(); } catch (e) { srv.close(); console.log("SKIP browser part: chromium absent"); console.log(`\ntest_findings_design: ${passes} passed, ${fails} failed (browser part skipped)`); process.exit(fails ? 1 : 0); }
const errors = [];
const visit = async (url, vp, m = "ok") => {
  mode = m;
  const ctx = await b.newContext({ viewport: vp, isMobile: vp.width < 600, hasTouch: vp.width < 600 });
  await ctx.addInitScript((s) => { try { localStorage.setItem("titanos.session", s); } catch {} }, SESSION);
  await ctx.route("https://titanos.tech/api/portal/**", handle);
  const pg = await ctx.newPage(); pg.on("pageerror", (e) => errors.push(String(e)));
  await pg.goto(base + url, { waitUntil: "load" }); await pg.waitForTimeout(900);
  return { pg, ctx };
};
const overflow = (pg) => pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const PHONE = { width: 390, height: 844 }, DESK = { width: 1440, height: 900 };
try {
  for (const [label, vp] of [["390px", PHONE], ["1440px", DESK]]) {
    // findings
    let { pg, ctx } = await visit("/app/findings", vp);
    let body = await pg.locator("main.pp-main").innerText();
    for (const t of ["PROVEN FIXED", "FAULT RETURNED", "NOT FIXED YET", "MONITORING", "COULD NOT BE READ"]) ok(body.includes(t), `findings ${label}: pill ${t}`);
    const order = await pg.locator("li [data-state]").evaluateAll((els) => els.map((e) => e.getAttribute("data-state")));
    ok(JSON.stringify(order) === JSON.stringify(["REGRESSED", "OPEN", "UNKNOWN", "MONITORING", "PROVEN_FIXED"]), `findings ${label}: cards in the order the API sent, worst first (${order})`);
    ok((await pg.locator('[aria-label="Counts by state"] dd').allInnerTexts()).join(",") === "1,1,1,1", `findings ${label}: counts row`);
    ok((await pg.locator('button[aria-pressed="true"]').count()) === 1 && /^All/.test(await pg.locator('button[aria-pressed="true"]').innerText()), `findings ${label}: All chip pressed by default`);
    await pg.locator("button", { hasText: /^Open \(1\)/ }).click();
    ok((await pg.locator("main.pp-main li").count()) === 1, `findings ${label}: Open chip filters to one card`);
    ok((await overflow(pg)) <= 1, `findings ${label}: no horizontal scroll`);
    await ctx.close();
    ({ pg, ctx } = await visit("/app/findings", vp, "empty"));
    ok(/No findings yet/.test(await pg.locator("main.pp-main").innerText()), `findings ${label}: empty state`); await ctx.close();
    ({ pg, ctx } = await visit("/app/findings", vp, "fail"));
    ok((await pg.locator('[role="alert"]').count()) >= 1 && /Try again/.test(await pg.locator("main.pp-main").innerText()), `findings ${label}: error state with Try again`); await ctx.close();

    // quests
    ({ pg, ctx } = await visit("/app/quests", vp));
    body = await pg.locator("main.pp-main").innerText();
    ok(/FAULT RETURNED/.test(body) && /NOT FIXED YET/.test(body) && /PROVEN FIXED/.test(body), `quests ${label}: pills on open and done cards`);
    ok(/Open quests/.test(body) && /Completed/.test(body), `quests ${label}: open and completed sections`);
    await pg.locator("button", { hasText: /^Proven/ }).click();
    ok(!/Open quests/.test(await pg.locator("main.pp-main").innerText()), `quests ${label}: Proven chip hides the open list`);
    ok((await overflow(pg)) <= 1, `quests ${label}: no horizontal scroll`); await ctx.close();
    ({ pg, ctx } = await visit("/app/quests", vp, "fail"));
    ok((await pg.locator('[role="alert"]').count()) >= 1, `quests ${label}: error state`); await ctx.close();

    // reports
    ({ pg, ctx } = await visit("/app/reports", vp));
    body = await pg.locator("main.pp-main").innerText();
    ok(/smith\.com\.au/.test(body) && /new\.com\.au/.test(body) && /No scan yet/.test(body), `reports ${label}: both domains, unscanned says so`);
    ok((await pg.locator('[aria-label="Report counts"] dd').allInnerTexts()).join(",") === "2,1,1", `reports ${label}: counts row`);
    await pg.locator("button", { hasText: /^Not scanned yet/ }).click();
    ok((await pg.locator("[data-domain-id]").count()) === 1, `reports ${label}: Not scanned chip filters`);
    ok((await overflow(pg)) <= 1, `reports ${label}: no horizontal scroll`); await ctx.close();
    ({ pg, ctx } = await visit("/app/reports", vp, "empty"));
    ok(/No reports yet/.test(await pg.locator("main.pp-main").innerText()), `reports ${label}: empty state`); await ctx.close();
  }
} finally { await b.close(); srv.close(); }
ok(errors.length === 0, `no page errors (${errors.slice(0, 2).join(" | ")})`);
console.log(`\ntest_findings_design: ${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
