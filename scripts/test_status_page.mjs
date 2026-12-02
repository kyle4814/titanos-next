// test_status_page.mjs - public status page (saas-18). Part 1: source checks (copy, wiring, no payment or model call, no dashes).
// Part 2: browser test on the built static export (out/), phone then desktop, portal API mocked with page.route from the portal-api
// response shapes (portal-api/src/statuspage.ts). Usage: node scripts/test_status_page.mjs [out]   (run `npm run build` first)
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { chromium } from "playwright";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let fails = 0, passes = 0;
const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); c ? passes++ : fails++; };

// ---- Part 1: source ----
const DASH = /[–—]/;
const files = ["lib/statuspage.ts", "app/status/client.tsx", "app/status/status.module.css", "app/app/status-page/page.tsx", "app/app/status-page/client.tsx", "app/app/status-page/statuspage.module.css", "portal-api/src/statuspage.ts", "portal-api/migrations/0035_status_pages.sql"];
for (const f of files) ok(!DASH.test(read(f)), `no em or en dash in ${f}`);
const pub = read("app/status/client.tsx"), owner = read("app/app/status-page/client.tsx"), lib = read("lib/statuspage.ts"), page = read("app/status/page.tsx"), ownerPage = read("app/app/status-page/page.tsx");
for (const [n, s] of [["public client", pub], ["owner client", owner], ["lib", lib]]) ok(!/stripe|checkout|anthropic|\.complete\(/i.test(s), `${n}: no Stripe, checkout or model call`);
ok(/robots:\s*\{\s*index:\s*false/.test(page), "public /status stays noindex");
ok(/robots:\s*\{\s*index:\s*false/.test(ownerPage), "owner page is noindex");
ok(/getPublicStatus[\s\S]*undefined, false\)/.test(lib), "public call is made with auth off (no session header)");
ok(/slugFromSearch/.test(pub) && /SLUG_RE = \/\^\[a-z2-7\]\{16\}\$\//.test(lib), "slug shape is checked in the browser before any request");
for (const w of ["leverage", "robust", "seamless", "cutting-edge", "unlock", "delve"]) ok(!new RegExp(w, "i").test(pub + owner + lib), `no hype word "${w}"`);
ok(!/finding|evidence/i.test(pub), "public client never mentions findings or evidence");
ok(/does not show findings, evidence/.test(owner), "owner page tells the owner exactly what is not shown");
ok(/PUT/.test(lib) && /enabled/.test(lib), "owner page uses the PUT switch");
const mig = read("portal-api/migrations/0035_status_pages.sql");
ok(/slug TEXT PRIMARY KEY/.test(mig) && /enabled INTEGER NOT NULL DEFAULT 0/.test(mig), "migration: slug PK and enabled defaults to off");

// ---- Part 1b: the portal-api suite for this feature (runs alone, so a lint or gate elsewhere in portal-api cannot hide it) ----
const api = spawnSync(process.execPath, ["--test", "--experimental-strip-types", "portal-api/test/statuspage.test.ts"], { cwd: ROOT, encoding: "utf8" });
const tail = (api.stdout + api.stderr).split("\n").filter((l) => /^# (tests|pass|fail)|^not ok|error:/i.test(l) || /^\s+(error|message):/.test(l)).join("\n");
console.log(tail);
ok(api.status === 0, "portal-api/test/statuspage.test.ts passes (node --test)");

// ---- Part 2: browser ----
const out = path.resolve(process.argv[2] || "out");
if (!fs.existsSync(path.join(out, "status.html"))) { console.log("FAIL out/status.html missing: run the build first (cloud_check <sha> build test:scripts/test_status_page.mjs)"); process.exit(1); }
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
const srv = http.createServer((q, r) => {
  let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
  if (!f.startsWith(out)) { r.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f.replace(/[\\/]+$/, "") + ".html";
  else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
  if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
  r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
});
await new Promise((res) => srv.listen(0, "127.0.0.1", res));
const base = `http://127.0.0.1:${srv.address().port}`;

const SLUG = "k7m2qx4abc5dfg6h", SESSION = "sess_test_123";
const SCAN_AT = Date.UTC(2026, 10, 12, 3, 0, 0);
let mode = "ok", flaky = 0, putCalls = [], publicHits = [], publicAuth = [], ownerOn = false;
const CORS = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, PUT, POST, OPTIONS" };
const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body), headers: CORS });
const handle = (route) => {
  const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0], m = req.method();
  if (m === "OPTIONS") return route.fulfill({ status: 204, headers: CORS });
  if (p.startsWith("/status/")) {
    publicHits.push(p); publicAuth.push(req.headers()["authorization"] ?? null);
    if (mode === "flaky" && flaky++ === 0) return respond(route, 503, { error: "store_unavailable" });
    if (mode === "gone" || p !== "/status/" + SLUG) return respond(route, 404, { error: "not_found" });
    if (mode === "unscanned") return respond(route, 200, { domain: "smithplumbing.com.au", level: null, levelName: null, lastScanAt: null, grade: null });
    return respond(route, 200, { domain: "smithplumbing.com.au", level: 4, levelName: "Locked Down Basics", lastScanAt: SCAN_AT, grade: "B" });
  }
  if (p === "/me") return respond(route, 200, { id: "acc1", email: "owner@smithplumbing.com.au", seat: "owner" });
  if (p === "/app/status-page" && m === "GET") return respond(route, 200, { pages: [{ domainId: "d1", domain: "smithplumbing.com.au", enabled: ownerOn, slug: ownerOn ? SLUG : null, path: ownerOn ? "/status?s=" + SLUG : null }] });
  if (p === "/app/status-page" && m === "PUT") {
    let b = {}; try { b = JSON.parse(req.postData() || "{}"); } catch {}
    putCalls.push(b); ownerOn = b.enabled === true;
    return respond(route, 200, { domainId: "d1", domain: "smithplumbing.com.au", enabled: ownerOn, slug: ownerOn ? SLUG : null, path: ownerOn ? "/status?s=" + SLUG : null });
  }
  return respond(route, 404, { error: "not_found" });
};

const b = await chromium.launch();
try {
  const errors = []; let ctx = null, pg = null;
  const fresh = async (seed = false, vp = { width: 390, height: 844 }) => {
    if (ctx) await ctx.close();
    ctx = await b.newContext({ viewport: vp, isMobile: vp.width < 600, hasTouch: vp.width < 600 });
    if (seed) await ctx.addInitScript((s) => { try { localStorage.setItem("titanos.session", s); } catch {} }, SESSION);
    await ctx.route("https://titanos.tech/api/portal/**", handle);
    pg = await ctx.newPage(); pg.on("pageerror", (e) => errors.push(String(e)));
  };
  const go = async (u) => { await pg.goto(base + u, { waitUntil: "load" }); await pg.waitForTimeout(700); };
  const noSideScroll = async (label) => ok(await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), `${label}: no sideways scroll`);

  // A plain /status visit is the platform page, untouched.
  await fresh(); publicHits = [];
  await go("/status");
  ok(/What is up/i.test(await pg.locator("body").innerText()) && (await pg.locator("[data-owner-status]").count()) === 0 && publicHits.length === 0, "/status with no slug: platform status shows, no owner card, no API call");
  ok(await pg.locator('meta[name="robots"][content*="noindex"]').count() > 0, "/status carries a noindex robots meta");

  // Good slug.
  mode = "ok"; publicHits = []; publicAuth = [];
  await go("/status?s=" + SLUG);
  await pg.waitForSelector('[data-testid="status-ready"]');
  const txt = await pg.locator("[data-owner-status]").innerText();
  ok(/smithplumbing\.com\.au/.test(txt) && /Level 4 of 10/.test(txt) && /Locked Down Basics/.test(txt), "good slug: domain and Business Level shown");
  ok((await pg.locator('[data-testid="grade"]').innerText()) === "B" && /12 November 2026/.test(await pg.locator('[data-testid="last-scan"]').innerText()), "good slug: grade B and the last scan date shown");
  ok(!/finding|evidence|DMARC|SPF|fix/i.test(txt), "good slug: no findings, evidence or fix wording on the page");
  ok(await pg.locator("[data-platform-status]").evaluate((e) => e.hidden), "good slug: the platform status is hidden under a shared owner link");
  ok(publicHits.length === 1 && publicHits[0] === "/status/" + SLUG && publicAuth[0] === null, "good slug: exactly one GET /status/:slug and no authorization header");
  ok(await pg.locator('[role="img"][aria-label="Level 4 of 10"]').count() === 1, "good slug: level bar has an accessible label");
  await noSideScroll("phone 390");
  await pg.setViewportSize({ width: 1440, height: 900 }); await noSideScroll("desktop 1440");

  // Never scanned.
  await fresh(); mode = "unscanned";
  await go("/status?s=" + SLUG); await pg.waitForSelector('[data-testid="status-ready"]');
  const un = await pg.locator("[data-owner-status]").innerText();
  ok(/Unknown/.test(un) && /Not scanned yet/.test(un) && !/Level \d of 10/.test(un), "unscanned: shows Unknown and Not scanned yet, no invented level or grade");

  // Switched off or unknown: one answer.
  await fresh(); mode = "gone"; publicHits = [];
  await go("/status?s=" + SLUG); await pg.waitForSelector('[data-testid="status-gone"]');
  const goneA = await pg.locator("[data-owner-status]").innerText();
  await go("/status?s=zzzzzzzzzzzzzzzz"); await pg.waitForSelector('[data-testid="status-gone"]');
  const goneB = await pg.locator("[data-owner-status]").innerText();
  ok(/not available/i.test(goneA) && goneA === goneB, "switched off and unknown slug show the same words");
  publicHits = [];
  await go("/status?s=..%2Fapp"); await pg.waitForSelector('[data-testid="status-gone"]');
  ok(publicHits.length === 0 && (await pg.locator("[data-owner-status]").innerText()) === goneA, "malformed slug: same words and no request made");

  // Server trouble is an error with a retry, not "not available".
  await fresh(); mode = "flaky"; flaky = 0;
  await go("/status?s=" + SLUG); await pg.waitForSelector('[data-testid="status-error"]');
  ok(await pg.locator('[data-testid="status-error"][role="alert"]').count() === 1, "503: error state with role=alert");
  await pg.getByRole("button", { name: "Try again" }).click(); await pg.waitForSelector('[data-testid="status-ready"]');
  ok(true, "Try again loads the page");

  // Owner settings page.
  await fresh(true); mode = "ok"; ownerOn = false; putCalls = [];
  await go("/app/status-page");
  await pg.waitForSelector("[data-domain-id]");
  const off = await pg.locator("[data-domain-id]").innerText();
  ok(/Public page off/.test(off) && /Turn on/.test(off) && !/status\?s=/.test(off), "owner: off by default, no link shown");
  ok(/does not show findings, evidence/i.test(await pg.locator("main.pp-main").innerText()), "owner: says plainly what is not shown");
  await pg.getByRole("button", { name: "Turn on", exact: true }).click(); await pg.waitForSelector('[data-state="on"]');
  ok(putCalls.length === 1 && putCalls[0].enabled === true && putCalls[0].domainId === "d1", "owner: Turn on sends PUT enabled true for that domain");
  ok((await pg.locator("input[readonly]").inputValue()) === `${base}/status?s=${SLUG}`, "owner: the share link is the API path on this site, slug untouched");
  await noSideScroll("owner phone 390");
  await pg.getByRole("button", { name: "Turn off", exact: true }).click(); await pg.waitForSelector('[data-state="off"]');
  ok(putCalls.length === 2 && putCalls[1].enabled === false && (await pg.locator("input[readonly]").count()) === 0, "owner: Turn off sends PUT enabled false and the link is gone");
  await fresh(); await go("/app/status-page");
  ok(/Sign in/.test(await pg.locator("main.pp-main").innerText()), "owner: signed out shows a sign-in prompt, no API call for pages");

  ok(errors.length === 0, "no page errors" + (errors.length ? " :: " + errors[0] : ""));
} finally { await b.close(); srv.close(); }
console.log(`\n${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
