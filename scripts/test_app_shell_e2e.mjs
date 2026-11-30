// Browser test of the customer app shell on the built static export (out/), phone viewport, portal API mocked with page.route.
// Covers signup, password login (good and wrong), forgot (202), reset, the dashboard and the bottom tabs, and the marketing chrome
// being absent under /app. Usage: node scripts/test_app_shell_e2e.mjs [out]   (run `npm run build` first)
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { chromium } from "playwright";
const out = path.resolve(process.argv[2] || "out");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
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
let fails = 0, passes = 0;
const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); c ? passes++ : fails++; };

const now = Date.now(), day = 86400000;
const overview = {
  domain: "smithplumbing.com.au", level: 4, levelName: "Locked Down Basics",
  next: { level: 5, name: "Proven Defence", why: "enforce DMARC and fix the contact form" }, badge: { level: 3, since: now - 20 * day },
  findings: [
    { check: "SPF", state: "PROVEN_FIXED", status: "pass", detail: "SPF record valid. Re-scanned 2 days ago." },
    { check: "DMARC", state: "OPEN", status: "fail", detail: "DMARC policy is p=none, so forged email is not blocked." },
    { check: "MTA-STS", state: "REGRESSED", status: "fail", detail: "The policy file that passed last week is no longer served." },
    { check: "DKIM", state: "MONITORING", status: "pass", detail: "Passing, re-checked daily." },
  ],
  quests: { open: [
    { id: "q1", check: "DMARC", title: "Stop people forging your email", kind: "auto", severity: "FAIL", minutesByHand: 90, minutesWithPlan: 2, xp: 120, evidence: "Your DMARC record is set to p=none." },
    { id: "q2", check: "MTA-STS", title: "Restore the mail security policy", kind: "guided", severity: "WARN", minutesByHand: 45, minutesWithPlan: 10, xp: 80, evidence: "The mta-sts policy file returns 404." },
  ], done: [] },
  hours: { hours: 14, minutes: 840, label: "MODELLED: time saved versus doing the fixes by hand" },
  xp: 340, monitor: { active: true }, lastScan: { at: now - 2 * day, grade: "B", score: 78 }, events: [],
};
const account = { id: "acc1", email: "owner@smithplumbing.com.au", seat: "owner" };
const SESSION = "sess_test_123";
let wrongPasswordHits = 0; const seen = [];
const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body),
  headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" } });
const handle = (route) => {
  const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0], m = req.method();
  if (m === "OPTIONS") return respond(route, 204, {});
  seen.push(`${m} ${p}`);
  let b = {}; try { b = JSON.parse(req.postData() || "{}"); } catch {}
  if (p === "/auth/signup") return respond(route, 202, { ok: true });
  if (p === "/auth/login") { if (b.password === "correct horse battery") return respond(route, 200, { session: SESSION, account }); wrongPasswordHits++; return respond(route, 401, { error: "invalid_credentials" }); }
  if (p === "/auth/forgot") return respond(route, 202, { ok: true });
  if (p === "/auth/reset") return b.token === "pr_abc123" && b.password.length >= 10 ? respond(route, 200, { session: SESSION, account }) : respond(route, 400, { error: "reset_token_invalid" });
  if (p === "/auth/logout") return respond(route, 200, { ok: true });
  if (p === "/me") return respond(route, 200, account);
  if (p === "/app/domains") return respond(route, 200, { domains: [{ id: "d1", domain: "smithplumbing.com.au", level: 4, levelName: "Locked Down Basics", badge: { level: 3 }, openQuests: 2, lastScanAt: now - 2 * day }] });
  if (p === "/app/domains/d1") return respond(route, 200, overview);
  if (p === "/billing") return respond(route, 200, { purchases: [{ id: "p1", productId: "compliance_monitor", amountCents: 14900, status: "paid" }], subscriptions: [{ id: "s1", purchaseId: "p1", productId: "compliance_monitor", startedAt: now - 5 * day }], portalUrl: null });
  if (p === "/invoices") return respond(route, 200, { invoices: [] });
  return respond(route, 404, { error: "not_found" });
};

const b = await chromium.launch();
try {
  // One fresh browser context per scenario: a long-lived headless page stops getting animation frames after several navigations,
  // which stalls Playwright's own "stable" checks, so each scenario starts clean (session seeded where it begins signed in).
  const errors = []; let ctx = null, pg = null;
  const fresh = async (seedSession = false) => {
    if (ctx) await ctx.close();
    ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    if (seedSession) await ctx.addInitScript((s) => { try { if (!localStorage.getItem("titanos.session")) localStorage.setItem("titanos.session", s); } catch {} }, SESSION);
    await ctx.route("https://titanos.tech/api/portal/**", handle);
    pg = await ctx.newPage(); pg.on("pageerror", (e) => errors.push(String(e)));
  };
  await fresh();
  const session = () => pg.evaluate(() => localStorage.getItem("titanos.session"));
  const go = async (u) => { await pg.goto(base + u, { waitUntil: "load" }); await pg.waitForTimeout(700); };
  const chromeAbsent = async (label) => {
    const r = await pg.evaluate(() => ({ footer: !!document.querySelector("footer"), book: /book a free call/i.test(document.body.innerText), sticky: !!document.querySelector("[class*=sticky i], [class*=Sticky]") }));
    ok(!r.footer && !r.book, `${label}: no marketing footer, no "Book a free call"`);
  };

  // Signup
  await go("/app/signup");
  await pg.fill('input[name="name"]', "Sam Smith"); await pg.fill('input[name="email"]', "owner@smithplumbing.com.au");
  await pg.fill('input[name="password"]', "short"); await pg.click('button[type="submit"]');
  ok(/at least 10/.test(await pg.locator('main p[role="alert"]').innerText()), "signup: short password refused client-side");
  await pg.fill('input[name="password"]', "correct horse battery"); await pg.click('button[type="submit"]');
  await pg.waitForSelector('main p[role="status"]');
  ok(/Check your inbox/.test(await pg.locator('main p[role="status"]').innerText()), "signup: 202 shows check-your-inbox");
  ok(seen.includes("POST /auth/signup") && !(await session()), "signup: called API, no session stored before email confirm");
  await chromeAbsent("signup");

  // Wrong password then right password
  await fresh();
  await go("/app/login");
  await pg.fill('input[name="email"]', "owner@smithplumbing.com.au"); await pg.fill('input[name="password"]', "wrong wrong wrong");
  await pg.click('button[type="submit"]'); await pg.waitForSelector('main p[role="alert"]');
  ok(/do not match/.test(await pg.locator('main p[role="alert"]').innerText()) && wrongPasswordHits === 1, "login: wrong password shows the error");
  ok(!(await session()), "login: no session after wrong password");

  // Forgot
  await fresh();
  await go("/app/forgot");
  await pg.fill('input[name="email"]', "owner@smithplumbing.com.au"); await pg.click('button[type="submit"]');
  await pg.waitForSelector('main p[role="status"]');
  ok(/reset link is on its way/.test(await pg.locator('main p[role="status"]').innerText()), "forgot: 202 shows the neutral message");

  // Reset: bad link, then good
  await fresh();
  await go("/app/reset");
  ok(/missing or incomplete/.test(await pg.locator('main p[role="alert"]').innerText()), "reset: no token shows the request-new-link message");
  await pg.goto("about:blank"); await go("/app/reset#token=pr_abc123");
  ok(!/token=/.test(pg.url()), "reset: token stripped from the address bar");
  await pg.fill('input[name="password"]', "brand new password"); await pg.click('button[type="submit"]');
  await pg.waitForURL(u => new URL(u).pathname.replace(/\/$/, "") === "/app"); await pg.waitForTimeout(700);
  ok((await session()) === SESSION, "reset: session stored and redirected to /app");
  await fresh();

  // Password login success
  await fresh();
  await go("/app/login");
  await pg.fill('input[name="email"]', "owner@smithplumbing.com.au"); await pg.fill('input[name="password"]', "correct horse battery");
  await pg.click('button[type="submit"]'); await pg.waitForURL(u => new URL(u).pathname.replace(/\/$/, "") === "/app"); await pg.waitForTimeout(700);
  ok((await session()) === SESSION, "login: right password stores the session");

  // Dashboard (a fresh context that starts signed in)
  await fresh(true);
  await go("/app");
  await pg.waitForSelector("text=Business Level");
  const body = await pg.locator("body").innerText();
  ok(/welcome back/i.test(body) && /smithplumbing\.com\.au/.test(body), "dashboard: Welcome header with the business domain");
  ok(/L4 of L10/.test(body) && (await pg.locator('[role="progressbar"]').count()) === 1, "dashboard: level card with XP progress bar");
  ok(/Stop people forging your email/.test(body) && /FIX IT, ONE TAP/.test(body) && /HIRE A PRO/.test(body), "dashboard: quests with one-tap, guide and hire actions");
  for (const t of ["PROVEN FIXED", "FAULT RETURNED", "NOT FIXED YET", "MONITORING"]) ok(body.includes(t), `dashboard: finding pill ${t}`);
  ok(/14 hours/.test(body) && /Last re-scan/.test(body), "dashboard: hours given back and last re-scan pill");
  ok(/your plan/i.test(body), "dashboard: plan card");
  await chromeAbsent("dashboard");
  const top = await pg.locator(".ap-top").innerText();
  ok(!/log in/i.test(top) && /sign out/i.test((await pg.locator(".ap-top").textContent()) || ""), "header: never says Log in while signed in, has Sign out");
  const overflow = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  ok(overflow <= 1, `dashboard: no horizontal scroll at 390px (${overflow}px)`);

  // Bottom tabs
  const nav = pg.locator("nav.ap-nav");
  ok(await nav.isVisible(), "tabs: bottom nav visible");
  const labels = (await nav.locator("a").allInnerTexts()).map((s) => s.trim());
  ok(labels.join(",") === "Home,Domains,Shop,Connect,Billing,Account", `tabs: six labels in order (${labels.join(",")})`);
  const pos = await nav.evaluate((n) => { const r = n.getBoundingClientRect(); return { bottom: Math.round(innerHeight - r.bottom), w: r.width }; });
  ok(pos.bottom <= 2 && pos.w >= 380, `tabs: pinned to the bottom edge full width (${JSON.stringify(pos)})`);
  for (const [label, re, h1] of [["Domains", /\/app\/estate/, /./], ["Shop", /\/app\/shop/, /Shop/], ["Connect", /\/app\/connect/, /Connectors/], ["Billing", /\/app\/billing/, /Billing/], ["Account", /\/app\/account/, /Account/]]) {
    await nav.getByRole("link", { name: label }).tap(); await pg.waitForURL(re); await pg.waitForTimeout(700);
    const cur = await nav.locator('a[aria-current="page"]').innerText();
    ok(cur.trim() === label, `tab ${label}: navigates and is marked current`);
    ok(h1.test(await pg.locator("main h1").first().innerText()), `tab ${label}: page heading renders`);
    ok(await nav.isVisible(), `tab ${label}: nav stays`);
    await chromeAbsent(`tab ${label}`);
    ok(!/log in/i.test(await pg.locator(".ap-top").innerText()), `tab ${label}: header has no Log in`);
  }
  await nav.getByRole("link", { name: "Home" }).tap(); await pg.waitForURL(/\/app\/?$/); await pg.waitForSelector("text=Business Level");
  ok(true, "tab Home: back to the dashboard");

  // Sign out returns to the login page and clears the session
  await pg.locator(".ap-top__out").click(); await pg.waitForURL(/\/app\/login/); await pg.waitForTimeout(500);
  ok(!(await session()), "sign out: session cleared");
  ok(errors.length === 0, `no uncaught page errors (${errors.slice(0, 2).join(" | ")})`);
} finally { await b.close(); srv.close(); }
console.log(`test_app_shell_e2e: ${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
