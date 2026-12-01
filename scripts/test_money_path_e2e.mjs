// Money path e2e on the built static export (out/), phone viewport 390px, portal API mocked with page.route. Nothing here touches Stripe:
// the Stripe checkout URL is a mock host, the navigation to it is intercepted and aborted (asserted, never loaded), and any request to
// stripe.com fails the test. Path: marketing offer page -> Buy -> PortalCheckout "Create an account" with a password -> 202 confirm-your-email
// -> confirm link (/app/login#signup=su_...) -> back to checkout, now signed in -> Pay -> redirect to the mocked Stripe URL -> return to the
// success URL (/app/billing?done=<purchaseId>) -> billing shows the purchase.
// Usage: node scripts/test_money_path_e2e.mjs [out]   (run `npm run build` first; E2E_BASE=http://host:port tests a running server instead)
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { chromium } from "playwright";
const out = path.resolve(process.argv[2] || "out");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
let srv = null, base = process.env.E2E_BASE || "";
if (!base) {
  if (!fs.existsSync(path.join(out, "index.html"))) { console.log(`FAIL test_money_path_e2e: no build in ${out} (run npm run build first)`); process.exit(1); }
  srv = http.createServer((q, r) => {
    let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
    if (!f.startsWith(out)) { r.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f + ".html";
    else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
    if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
    r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
  base = `http://127.0.0.1:${srv.address().port}`;
}
let fails = 0, passes = 0;
const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); c ? passes++ : fails++; };

const EMAIL = "owner@smithplumbing.com.au", PASSWORD = "correct horse battery", SESSION = "sess_money_123", PURCHASE = "pur_money_1";
const CHECKOUT_URL = "https://checkout.mock.invalid/cs_test_money_1";
const account = { id: "acc1", email: EMAIL, seat: "owner" };
const state = { signupBody: null, confirmBody: null, checkoutBody: null, checkoutAuth: null, paid: false, calls: [] };
const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body),
  headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" } });
const handle = (route) => {
  const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0], m = req.method();
  if (m === "OPTIONS") return respond(route, 204, {});
  state.calls.push(`${m} ${p}`);
  let b = {}; try { b = JSON.parse(req.postData() || "{}"); } catch {}
  if (p === "/auth/signup") { state.signupBody = b; return respond(route, 202, { ok: true }); }
  if (p === "/auth/signup/confirm") { state.confirmBody = b; return b.token === "su_abc123def" ? respond(route, 200, { session: SESSION, account }) : respond(route, 400, { error: "signup_token_invalid" }); }
  if (p === "/me") return respond(route, 200, account);
  if (p === "/checkout") {
    state.checkoutBody = b; state.checkoutAuth = req.headers()["authorization"] || "";
    if (state.checkoutAuth !== `Bearer ${SESSION}`) return respond(route, 401, { error: "unauthenticated" });
    state.paid = true;   // the mocked Stripe webhook lands before the buyer returns
    return respond(route, 200, { purchaseId: PURCHASE, checkoutUrl: CHECKOUT_URL });
  }
  if (p === "/billing") return respond(route, 200, state.paid
    ? { purchases: [{ id: PURCHASE, productId: "ai_growth", amountCents: 150000, status: "paid", paidAt: Date.now() }], subscriptions: [{ id: "s1", purchaseId: PURCHASE, productId: "ai_growth", startedAt: Date.now() }], portalUrl: null }
    : { purchases: [], subscriptions: [], portalUrl: null });
  if (p === "/invoices") return respond(route, 200, { invoices: [] });
  return respond(route, 404, { error: "not_found" });
};

const b = await chromium.launch();
try {
  const errors = [], stripeHits = [], mockHits = [];
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, bypassCSP: !!process.env.E2E_BYPASS_CSP });   // bypassCSP only for a webpack dev server (eval); the built export is tested with the real CSP
  await ctx.route("https://titanos.tech/api/portal/**", handle);
  await ctx.route(/^https?:\/\/([^/]*\.)?stripe\.com\//, (r) => { stripeHits.push(r.request().url()); return r.abort(); });
  await ctx.route("https://checkout.mock.invalid/**", (r) => { mockHits.push(r.request().url()); return r.abort(); });   // asserted, never loaded
  const pg = await ctx.newPage(); pg.on("pageerror", (e) => errors.push(String(e)));
  const go = async (u) => { await pg.goto(base + u, { waitUntil: "load" }); await pg.waitForTimeout(700); };
  const session = () => pg.evaluate(() => localStorage.getItem("titanos.session"));
  // A long-lived headless page can stop producing animation frames, which stalls Playwright's own stable check, so DOM clicks go through the element.
  const tap = (loc) => loc.evaluate((e) => { e.scrollIntoView({ block: "center" }); e.click(); });
  const overflow = () => pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);

  // 1. Marketing offer page shows the tier and a Buy link into checkout
  await go("/ai-delivery");
  const buy = pg.locator('a[href="/order/ai?tier=growth"]').first();
  ok(await buy.count() === 1 && /AI Growth Partner/.test(await buy.innerText()), "offer page: Growth tier has an Order link into /order/ai");
  ok(/1,500/.test(await pg.locator("body").innerText()), "offer page: price AU$1,500 shown before the buyer commits");
  ok((await overflow()) <= 1, `offer page: no horizontal scroll at 390px (${await overflow()}px)`);
  await tap(buy);
  await pg.waitForURL(/\/order\/ai/);
  await pg.waitForTimeout(700);

  // 2. PortalCheckout: signed out, so it offers account creation with a password
  await pg.locator('input[name="product"]').first().evaluate((e) => e.scrollIntoView({ block: "center" })); await pg.waitForTimeout(800);   // the page reveals sections on scroll
  const hasPw = (await pg.locator('input[name="password"]').count()) > 0;
  ok(hasPw, "checkout: signed-out buyer is offered email and password (not only an emailed link)");
  if (!hasPw) throw new Error("checkout has no password form on this build; rebuild from a tree with the password checkout (w50/a-checkout or later)");
  ok((await pg.locator('input[name="product"]').evaluateAll((e) => e.find((x) => x.checked)?.value)) === "ai_growth", "checkout: AI Growth Partner is the selected product");
  ok(!(await session()), "checkout: no session yet");
  await tap(pg.locator("button:visible", { hasText: /^Create an account$/i }));
  await pg.locator('input[name="email"]:visible').first().waitFor({ timeout: 30000 });   // the checkout form sits behind Suspense until it hydrates
  await pg.locator('input[name="email"]:visible').fill(EMAIL);
  await pg.locator('input[name="password"]:visible').fill("short"); await tap(pg.locator('form button[type="submit"]:visible'));
  ok(/at least 10/.test(await pg.locator('p[role="alert"]:visible').innerText()) && !state.signupBody, "signup: short password refused client-side, API not called");
  await pg.locator('input[name="password"]:visible').fill(PASSWORD); await tap(pg.locator('form button[type="submit"]:visible'));
  await pg.waitForSelector("text=confirm your email address");
  ok(state.signupBody?.email === EMAIL && state.signupBody?.password === PASSWORD, "signup: POST /auth/signup carried the email and password");
  ok(!(await session()), "signup: no session stored before the email is confirmed");
  ok(!(await pg.locator("button:visible", { hasText: /PAY SECURELY/ }).count()), "signup: Pay stays hidden until the email is confirmed");
  ok((await overflow()) <= 1, `checkout: no horizontal scroll at 390px (${await overflow()}px)`);

  // 3. Buyer opens the emailed confirm link in the same browser, then returns to checkout signed in
  await go("/app/login#signup=su_abc123def");
  await pg.waitForURL((u) => new URL(u).pathname.replace(/\/$/, "") === "/app"); await pg.waitForTimeout(500);
  ok(state.confirmBody?.token === "su_abc123def" && (await session()) === SESSION, "confirm: link stores the session");
  await go("/order/ai?tier=growth");
  const pay = pg.locator("button:visible", { hasText: /PAY SECURELY WITH STRIPE/ });
  await pay.waitFor({ timeout: 10000 });
  ok(await pay.isVisible() && !(await pay.isDisabled()), "checkout: signed in, Pay with Stripe is available");

  // 4. Pay: POST /checkout with the chosen product, then the page goes to the Stripe URL the API returned (intercepted, not loaded)
  await tap(pay);
  await pg.waitForTimeout(1500);
  ok(state.checkoutBody?.product === "ai_growth" && state.checkoutBody?.domain === undefined, `checkout: POST /checkout for ai_growth with no domain (${JSON.stringify(state.checkoutBody)})`);
  ok(state.checkoutAuth === `Bearer ${SESSION}`, "checkout: request carried the session as a bearer token");
  ok(mockHits.length === 1 && mockHits[0] === CHECKOUT_URL, `checkout: browser sent to the mocked Stripe URL (${mockHits.join(",") || "none"})`);
  ok(stripeHits.length === 0, `no request ever reached stripe.com (${stripeHits.length})`);

  // 5. Stripe returns the buyer to the success URL; billing shows the purchase
  await go(`/app/billing?done=${PURCHASE}`);
  await pg.waitForSelector('[data-testid="plan-card"]', { timeout: 10000 });
  const body = await pg.locator("body").innerText();
  ok(/AI Growth Partner/.test(body), "billing: the purchase is listed by product name");
  ok(/1,500/.test(body), "billing: the amount paid (AU$1,500) is shown");
  ok(!/no (active )?plan|nothing (yet|bought)/i.test(await pg.locator('[data-testid="plan-card"]').innerText()), "billing: plan card reflects the new plan");
  ok(!/cancelled/i.test(body.split("Your plan")[0] || ""), "billing: success return does not show the cancelled state");
  ok(state.calls.includes("GET /billing"), "billing: loaded from GET /billing");
  ok((await overflow()) <= 1, `billing: no horizontal scroll at 390px (${await overflow()}px)`);
  ok(errors.length === 0, `no uncaught page errors (${errors.slice(0, 2).join(" | ")})`);
} catch (e) { ok(false, `aborted: ${e.message}`); }
finally { await b.close(); srv?.close(); }
console.log(`test_money_path_e2e: ${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
