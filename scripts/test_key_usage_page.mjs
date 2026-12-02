// test_key_usage_page.mjs - /app/key-usage: static structure checks, then a browser check on the built export (out/) at 390px and 1440px
// with the portal API mocked by page.route using the response shapes of portal-api/src/keyusage.ts and GET /keys.
// Usage: node scripts/test_key_usage_page.mjs [out]   (build first: cloud_check <sha> build test:scripts/test_key_usage_page.mjs)
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const r = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
let passes = 0, fails = 0;
const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); c ? passes++ : fails++; };
const t = (n, fn) => { try { fn(); ok(true, n); } catch (e) { ok(false, n + " :: " + e.message); } };

const client = r("app/app/key-usage/client.tsx"), model = r("app/app/key-usage/model.ts"), page = r("app/app/key-usage/page.tsx"), css = r("app/app/key-usage/keyusage.module.css"), lib = r("lib/keyusage.ts");
const be = r("portal-api/src/keyusage.ts"), idx = r("portal-api/src/index.ts");

t("page is noindex with the canonical", () => { assert.match(page, /index: false/); assert.match(page, /https:\/\/titanos\.tech\/app\/key-usage/); });
t("client calls GET /keys/:id/usage and the Worker serves exactly that route", () => {
  assert.match(lib, /"GET", `\/keys\/\$\{encodeURIComponent\(id\)\}\/usage`/);
  assert.match(idx, /seg\[0\] === "keys" && seg\[2\] === "usage" && seg\.length === 3 && m === "GET"/);
});
t("backend reads only existing stores and writes nothing", () => { assert.match(be, /receiptsForKey/); assert.match(be, /creditEntries/); assert.match(be, /keySpend/); assert.doesNotMatch(be, /\.(put|set|delete)[A-Z]\w*\(|creditApply|INSERT|UPDATE/); });
t("last used says Not recorded when there is no value", () => { assert.match(model, /"Not recorded"/); assert.match(client, /lastUsedAt == null \? NOT_RECORDED/); });
t("no Stripe, no model call, no raw fetch", () => { for (const s of [client, model, lib, be]) assert.doesNotMatch(s, /stripe|anthropic|\.complete\(|\bfetch\(/i); });
t("states exist: loading, signed out, error with retry, empty", () => { for (const re of [/Loading your keys/, /Sign in to see key usage/, /role="alert"/, /Try again/, /No keys yet/]) assert.match(client, re); });
t("no hex colours for text or surfaces beyond the one amber state", () => { const hex = css.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []; assert.deepEqual(hex, ["#fbbf24"]); });
t("copy: no em or en dashes, no hype words", () => {
  for (const s of [client, model, page, css, lib]) { assert.doesNotMatch(s, /[–—]/); assert.doesNotMatch(s, /\b(leverage|robust|seamless|cutting-edge|unlock|delve|holistic|streamline|ecosystem)\b/i); }
});

// ---- browser check on the built export ----
const out = path.resolve(process.argv[2] || "out");
if (!fs.existsSync(path.join(out, "app"))) {
  console.log(`\nSKIP browser checks: no build at ${out} (run build first). Static checks: ${passes} passed, ${fails} failed.`);
  process.exit(fails ? 1 : 0);
}
const { chromium } = await import("playwright");
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
const srv = http.createServer((q, s) => {
  let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
  if (!f.startsWith(out)) { s.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f.replace(/[\\/]+$/, "") + ".html";
  else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
  if (!fs.existsSync(f)) { s.writeHead(404).end(); return; }
  s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(s);
});
await new Promise((go) => srv.listen(0, "127.0.0.1", go));
const base = `http://127.0.0.1:${srv.address().port}`;

const DAY = 86400000, today = Math.floor(Date.UTC(2026, 10, 12) / DAY) * DAY;
const days = [0, 0, 2, 0, 5, 1, 3].map((c, i) => ({ dayStart: today - (6 - i) * DAY, calls: c, credits: c * 4 }));
const usageA = { keyId: "tk_aaaa1111", prefix: "tk_aaaa1111", revoked: false, createdAt: today - 9 * DAY, capDaily: 100, capTotal: 400, spentToday: 85, spentTotal: 44, remainingToday: 15, remainingTotal: 356,
  calls: 11, callsCapped: false, lastUsedAt: today + 5 * 3600000, days, byTool: [{ tool: "scan_domain", calls: 8, credits: 40 }, { tool: "ping", calls: 3, credits: 0 }], note: "x" };
const usageB = { ...usageA, keyId: "tk_bbbb2222", prefix: "tk_bbbb2222", calls: 0, lastUsedAt: null, spentToday: 0, spentTotal: 0, remainingToday: 500, remainingTotal: 2000, capDaily: 500, capTotal: 2000, days: days.map((d) => ({ ...d, calls: 0, credits: 0 })), byTool: [] };
const keyRows = [{ id: "tk_aaaa1111", prefix: "tk_aaaa1111", revoked: false, createdAt: usageA.createdAt }, { id: "tk_bbbb2222", prefix: "tk_bbbb2222", revoked: false, createdAt: usageA.createdAt }];
let usageStatus = 200; const seen = [];
const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body), headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, OPTIONS" } });
const handle = (route) => {
  const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0];
  if (req.method() === "OPTIONS") return respond(route, 204, {});
  seen.push(p);
  if (p === "/keys") return respond(route, 200, { keys: keyRows });
  if (p === "/keys/tk_aaaa1111/usage") return usageStatus === 200 ? respond(route, 200, usageA) : respond(route, usageStatus, { error: "not_found" });
  if (p === "/keys/tk_bbbb2222/usage") return respond(route, 200, usageB);
  return respond(route, 404, { error: "not_found" });
};

const b = await chromium.launch();
try {
  for (const [label, vp] of [["390px", { width: 390, height: 844 }], ["1440px", { width: 1440, height: 900 }]]) {
    const ctx = await b.newContext({ viewport: vp });
    await ctx.addInitScript(() => { try { localStorage.setItem("titanos.session", "sess_test"); } catch {} });
    await ctx.route("https://titanos.tech/api/portal/**", handle);
    const pg = await ctx.newPage(); const errs = []; pg.on("pageerror", (e) => errs.push(String(e)));
    await pg.goto(base + "/app/key-usage", { waitUntil: "load" });
    await pg.waitForSelector('[data-tile="calls"]');
    const body = await pg.locator("main.pp-main").innerText();
    ok(/11/.test(await pg.locator('[data-tile="calls"]').innerText()), `${label}: calls tile shows 11`);
    ok(/44/.test(await pg.locator('[data-tile="spent"]').innerText()) && /AU\$0\.44/.test(body), `${label}: credits spent 44 and AU$0.44 at the example rate`);
    ok(/85% used\. Close to the limit/.test(body), `${label}: daily bar 85 of 100 reads 85% and Close to the limit`);
    ok(/11% used\. Within the limit/.test(body), `${label}: total bar 44 of 400 reads 11%`);
    ok(/12 Nov 2026/.test(await pg.locator('[data-tile="last"]').innerText()), `${label}: last used shows a dated stamp`);
    const bars = await pg.locator('[role="progressbar"]').evaluateAll((els) => els.map((e) => [e.getAttribute("aria-valuenow"), e.getAttribute("aria-valuemax")]));
    ok(JSON.stringify(bars) === JSON.stringify([["85", "100"], ["44", "400"]]), `${label}: progress bars carry value and max for assistive tech`);
    ok((await pg.locator("h1").count()) === 1, `${label}: exactly one h1`);
    const overflow = await pg.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    ok(overflow <= 1, `${label}: no horizontal scroll (${overflow}px)`);
    // switch to the key that has never been used
    await pg.click('[data-key-id="tk_bbbb2222"]');
    await pg.waitForFunction(() => /Not recorded/.test(document.querySelector('[data-tile="last"]')?.textContent ?? ""));
    ok(/Not recorded/.test(await pg.locator('[data-tile="last"]').innerText()), `${label}: a key with no calls says Not recorded for last used`);
    ok(/No calls yet/.test(await pg.locator("main.pp-main").innerText()), `${label}: no chart is drawn for zero calls`);
    ok(errs.length === 0, `${label}: no page errors ${errs.join("|")}`);
    await ctx.close();
  }
  // a failed read shows the error card and Try again, never a zero
  usageStatus = 404;
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx.addInitScript(() => { try { localStorage.setItem("titanos.session", "sess_test"); } catch {} });
  await ctx.route("https://titanos.tech/api/portal/**", handle);
  const pg = await ctx.newPage();
  await pg.goto(base + "/app/key-usage", { waitUntil: "load" });
  await pg.waitForSelector('main.pp-main [role="alert"]');
  const txt = await pg.locator('main.pp-main [role="alert"]').innerText();
  ok(/We could not load this/.test(txt) && /not found/i.test(txt) && /Try again/.test(txt), "error: 404 shows the plain reason and Try again");
  ok((await pg.locator('[data-tile="calls"]').count()) === 0, "error: no usage numbers shown");
  usageStatus = 200; await pg.locator("main.pp-main button", { hasText: "Try again" }).first().click(); await pg.waitForSelector('[data-tile="calls"]');
  ok(true, "error: Try again recovers");
  await ctx.close();
  // signed out
  const seenBefore = seen.length;
  const ctx2 = await b.newContext({ viewport: { width: 390, height: 844 } });
  await ctx2.route("https://titanos.tech/api/portal/**", handle);
  const p2 = await ctx2.newPage(); await p2.goto(base + "/app/key-usage", { waitUntil: "load" });
  await p2.waitForSelector("text=Sign in to see key usage");
  ok(seen.length === seenBefore, "signed out: no usage call made");
  await ctx2.close();
} finally { await b.close(); srv.close(); }
console.log(`\ntest_key_usage_page: ${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
