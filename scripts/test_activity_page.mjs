// test_activity_page.mjs - /app/activity: static checks on the model, the client lib and the backend route, then a browser check on the
// built export (out/) with the portal API mocked by page.route, shaped like portal-api/src/activity.ts responses.
// Run only via: scripts/cloud_check.sh <sha> build test:scripts/test_activity_page.mjs   (needs `npm run build` first)
import { readFileSync, existsSync } from "node:fs";
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import assert from "node:assert/strict";
let passed = 0;
const t = (n, f) => { f(); passed++; console.log("ok  ", n); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

t("route is GET /app/activity and passes limit", () => {
  const i = read("portal-api/src/index.ts");
  assert.match(i, /seg\[1\] === "activity"\) return json\(await listActivity\(d, a, new URL\(req\.url\)\.searchParams\.get\("limit"\)\)\)/);
});
t("backend reads stored state only: no scan, no fetch, no model", () => {
  const b = read("portal-api/src/activity.ts");
  assert.doesNotMatch(b, /runScan|scanDomain|fetch\(|anthropic|model\./);
  assert.match(b, /500/);
});
t("client lib calls the one route", () => assert.match(read("lib/activity.ts"), /"GET", `\/app\/activity\?limit=/));
t("page is noindex and has one h1", () => {
  assert.match(read("app/app/activity/page.tsx"), /robots: \{ index: false/);
  assert.equal((read("app/app/activity/client.tsx").match(/<h1>/g) || []).length, 2); // signed-out branch and signed-in branch
});
t("every engine event kind has a label", () => {
  const eng = read("portal-api/src/owner/engine.ts");
  const kinds = [...eng.match(/export type EventKind = ([^;]+);/)[1].matchAll(/"(\w+)"/g)].map((m) => m[1]);
  const model = read("app/app/activity/model.ts");
  for (const k of kinds) assert.match(model, new RegExp(`\\b${k}: \\{ label`), k);
});
t("only proven_fixed uses the word proven", () => {
  const model = read("app/app/activity/model.ts");
  for (const m of model.matchAll(/(\w+): \{ label: "([^"]+)"/g)) if (/proven/i.test(m[2])) assert.equal(m[1], "proven_fixed");
});
t("no em or en dashes in activity files", () => {
  for (const p of ["app/app/activity/client.tsx", "app/app/activity/page.tsx", "app/app/activity/model.ts", "app/app/activity/activity.module.css", "lib/activity.ts", "portal-api/src/activity.ts"]) assert.doesNotMatch(read(p), /[–—]/, p);
});

// ---- browser check on out/ ----
const out = path.resolve("out");
if (!existsSync(out)) { console.log(`${passed} static passed; out/ missing so the browser check was SKIPPED (run build first)`); process.exit(0); }
const { chromium } = await import("playwright");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
const srv = http.createServer((q, r) => {
  let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
  if (!f.startsWith(out)) { r.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f.replace(/[\\/]+$/, "") + ".html";
  else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
  if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
  r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
});
await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
const base = `http://127.0.0.1:${srv.address().port}`;
const now = Date.UTC(2026, 11, 1, 3, 0), min = 60000;
const events = [
  { domainId: "d1", domain: "smithplumbing.com.au", at: now - 1 * min, kind: "proven_fixed", check: "SPF", detail: "re-scan sc3 shows PASS: SPF record valid", scanId: "sc3" },
  { domainId: "d2", domain: "bolt.com.au", at: now - 5 * min, kind: "regressed", check: "DMARC", detail: "fault returned (monitor): DMARC removed", scanId: "sc9" },
  { domainId: "d1", domain: "smithplumbing.com.au", at: now - 9 * min, kind: "fix_undone", check: "SPF", detail: "owner undid the fix; exact previous records restored", scanId: null },
  { domainId: "d1", domain: "smithplumbing.com.au", at: now - 20 * min, kind: "scan", check: null, detail: "owner scan: grade B, score 78", scanId: "sc1" },
];
const feed = { events, total: 4, shown: 4, limit: 100, domains: [{ id: "d1", domain: "smithplumbing.com.au" }, { id: "d2", domain: "bolt.com.au" }], note: "Each domain keeps its latest 500 events. Older events are not kept." };
const account = { id: "acc1", email: "owner@smithplumbing.com.au", seat: "owner" };
const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body), headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" } });
let mode = "feed"; const seen = [];
const handle = (route) => {
  const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0];
  if (req.method() === "OPTIONS") return respond(route, 204, {});
  seen.push(req.url().split("/api/portal")[1]);
  if (p === "/me") return respond(route, 200, account);
  if (p === "/app/activity") return mode === "empty" ? respond(route, 200, { events: [], total: 0, shown: 0, limit: 100, domains: [], note: feed.note }) : respond(route, 200, feed);
  return respond(route, 404, { error: "not_found" });
};
const b = await chromium.launch(); let fails = 0;
const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fails++; };
try {
  const open = async (seed) => {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    if (seed) await ctx.addInitScript(() => { try { localStorage.setItem("titanos.session", "sess_test_123"); } catch {} });
    await ctx.route("https://titanos.tech/api/portal/**", handle);
    const pg = await ctx.newPage(); await pg.goto(base + "/app/activity/"); return { ctx, pg };
  };
  let { ctx, pg } = await open(true);
  await pg.waitForSelector("main.pp-main ol li", { timeout: 15000 });
  ok((await pg.locator("main.pp-main ol li").count()) === 4, "four events render");
  ok((await pg.locator("main.pp-main ol li").first().innerText()).includes("Proven fixed by re-scan"), "newest first");
  ok(seen.some((u) => u.startsWith("/app/activity?limit=100")), "calls GET /app/activity?limit=100");
  ok(await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "no sideways scroll at 390px");
  await pg.selectOption("#a-dom", "d2");
  ok((await pg.locator("main.pp-main ol li").count()) === 1 && (await pg.locator("main.pp-main ol li").first().innerText()).includes("bolt.com.au"), "domain filter keeps one domain");
  ok((await pg.locator("body").innerText()).includes("Older events are not kept"), "states the 500 event limit");
  await ctx.close();
  mode = "empty"; ({ ctx, pg } = await open(true));
  await pg.waitForSelector("text=no verified domains", { timeout: 15000 });
  ok((await pg.locator("main.pp-main ol li").count()) === 0, "empty feed shows the plain note, no rows");
  await ctx.close();
  ({ ctx, pg } = await open(false));
  await pg.waitForSelector("text=Sign in", { timeout: 15000 });
  ok(true, "signed out shows sign in");
  await ctx.close();
} finally { await b.close(); srv.close(); }
if (fails) { console.log(`${fails} browser checks FAILED`); process.exit(1); }
console.log(`${passed} static passed, browser checks passed`);
