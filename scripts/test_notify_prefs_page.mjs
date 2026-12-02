// test_notify_prefs_page.mjs - /app/notifications: model truth, static structure, and a phone-width browser run on the built export
// (out/) with the portal API mocked by page.route, shaped from portal-api/src/prefs.ts. Usage: node scripts/test_notify_prefs_page.mjs [out]
// The browser part runs only when out/app/notifications exists (cloud_check <sha> build test:scripts/test_notify_prefs_page.mjs).
import { readFileSync, existsSync, statSync, createReadStream } from "node:fs";
import http from "node:http"; import path from "node:path";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
// model.ts is TypeScript: re-run once with type stripping on, so this works under a plain `node` call (cloud_check) on any Node 22.
if (!process.env.NP_CHILD) { const c = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", ...process.argv.slice(1)], { stdio: "inherit", env: { ...process.env, NP_CHILD: "1" } }); process.exit(c.status ?? 1); }
let passed = 0, fails = 0;
const t = async (n, fn) => { try { await fn(); passed++; console.log("ok  ", n); } catch (e) { fails++; console.log("FAIL", n, "-", e.message); } };
const r = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const client = r("app/app/notifications/client.tsx"), modelSrc = r("app/app/notifications/model.ts"), page = r("app/app/notifications/page.tsx"), css = r("app/app/notifications/notifications.module.css"), lib = r("lib/prefs.ts");
const model = await import("../app/app/notifications/model.ts");

await t("SENT_TODAY matches the code: fault and invoice email exist, scan email and weekly do not", () => {
  assert.match(r("portal-api/src/owner/service.ts"), /runMonitor[\s\S]*mailer\.send/);
  assert.match(r("portal-api/src/service.ts"), /sendReceipt[\s\S]*mailer\.send/);
  const notices = r("components/app/noticesModel.ts");
  assert.match(notices, /kind: "fault"/); assert.match(notices, /kind: "scan"/); assert.match(notices, /kind: "payment"/);
  assert.doesNotMatch(notices, /weekly/i);
  assert.deepEqual(model.SENT_TODAY, { fault: { email: true, inapp: true }, scan: { email: false, inapp: true }, invoice: { email: true, inapp: true }, weekly: { email: false, inapp: false } });
});
await t("labels: sent channels say Sent today, the rest say Saved, not sent yet", () => {
  assert.equal(model.stateLabel(model.channelState("weekly", "email")), "Saved, not sent yet");
  assert.equal(model.stateLabel(model.channelState("scan", "email")), "Saved, not sent yet");
  assert.equal(model.stateLabel(model.channelState("fault", "email")), "Sent today");
});
await t("toggled and changed are pure", () => {
  const p = { fault: { email: true, inapp: true }, scan: { email: false, inapp: true }, invoice: { email: true, inapp: true }, weekly: { email: false, inapp: false } };
  const n = model.toggled(p, "weekly", "email");
  assert.equal(p.weekly.email, false); assert.equal(n.weekly.email, true);
  assert.equal(model.changed(p, n), true); assert.equal(model.changed(p, model.clone(p)), false);
});
await t("page says the choices are saved but senders do not read them yet, and no email is sent by saving", () => {
  assert.match(model.EXPLAINER, /do not read these choices yet/); assert.match(model.SAVED_TEXT, /Nothing was sent/);
});
await t("uses the prefs client only, noindex, canonical, one h1, back link on phone", () => {
  assert.match(client, /getNotifyPrefs\(/); assert.match(client, /saveNotifyPrefs\(/); assert.match(lib, /"PUT", "\/app\/notify-prefs"/);
  assert.match(page, /index: false/); assert.match(page, /\/app\/notifications/);
  assert.equal((client.match(/<h1>/g) || []).length, 1); assert.match(client, /Back to Account/);
});
await t("no Stripe, no model call, no fetch of its own", () => { for (const s of [client, modelSrc, lib]) assert.doesNotMatch(s, /stripe|anthropic|\.complete\(|\bfetch\(/i); });
await t("no em or en dashes, no hype words, no hex colours in css", () => {
  for (const s of [client, modelSrc, page, css, lib]) assert.doesNotMatch(s, /[–—]/);
  for (const s of [client, modelSrc]) assert.doesNotMatch(s, /\b(leverage|robust|seamless|cutting-edge|unlock|revolutionary|powerful)\b/i);
  assert.doesNotMatch(css, /#[0-9a-fA-F]{3,8}\b/);
});
await t("a11y structure: fieldset per notice, labelled native checkboxes, status and alert roles, 44px targets", () => {
  assert.match(client, /<fieldset/); assert.match(client, /<legend/); assert.match(client, /type="checkbox"/); assert.match(client, /htmlFor=/);
  assert.match(client, /role="status"/); assert.match(client, /role="alert"/); assert.match(css, /min-height: 44px/);
});

// ---- browser part ----
const out = path.resolve(process.argv[2] || "out");
if (!existsSync(path.join(out, "app", "notifications.html")) && !existsSync(path.join(out, "app", "notifications", "index.html"))) {
  console.log("note: no built export at " + out + ", browser checks skipped (run via cloud_check <sha> build test:scripts/test_notify_prefs_page.mjs)");
} else {
  const { chromium } = await import("playwright");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
  const srv = http.createServer((q, s) => {
    let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
    if (!f.startsWith(out)) { s.writeHead(403).end(); return; }
    if (existsSync(f) && statSync(f).isDirectory()) f = existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f.replace(/[\\/]+$/, "") + ".html";
    else if (!existsSync(f) && existsSync(f + ".html")) f += ".html";
    if (!existsSync(f)) { s.writeHead(404).end(); return; }
    s.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); createReadStream(f).pipe(s);
  });
  await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const DEFAULTS = { fault: { email: true, inapp: true }, scan: { email: false, inapp: true }, invoice: { email: true, inapp: true }, weekly: { email: false, inapp: false } };
  const mkRoute = (state) => (route) => {
    const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0], m = req.method();
    const send = (status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body), headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, PUT, OPTIONS" } });
    if (m === "OPTIONS") return send(204, {});
    if (p === "/app/notify-prefs" && m === "GET") { state.gets++; if (state.failGet) return send(500, { error: "internal" }); return send(200, { prefs: state.prefs, updatedAt: state.at, isDefault: state.at === null }); }
    if (p === "/app/notify-prefs" && m === "PUT") {
      state.puts.push(JSON.parse(req.postData() || "{}"));
      for (const [k, v] of Object.entries(state.puts.at(-1).prefs)) Object.assign(state.prefs[k], v);
      state.at = 1234; return send(200, { prefs: state.prefs, updatedAt: state.at, isDefault: false });
    }
    if (p === "/app/domains" && m === "GET") return send(200, { domains: [] });   // the app shell lists domains for its badge
    if (p === "/me" && m === "GET") return send(200, { id: "acc1", email: "owner@smithplumbing.com.au", seat: "owner" });   // the app shell checks the session
    state.other.push(`${m} ${p}`); return send(404, { error: "not_found" });
  };
  const b = await chromium.launch();
  try {
    const open = async (state, signed = true) => {
      const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
      if (signed) await ctx.addInitScript(() => { try { localStorage.setItem("titanos.session", "sess_test"); } catch {} });
      await ctx.route("https://titanos.tech/api/portal/**", mkRoute(state));
      const pg = await ctx.newPage(); const errs = []; pg.on("pageerror", (e) => errs.push(String(e)));
      await pg.goto(base + "/app/notifications", { waitUntil: "load" });
      return { ctx, pg, errs };
    };
    await t("browser: loads defaults, labels each channel, no horizontal scroll at 390px", async () => {
      const state = { prefs: structuredClone(DEFAULTS), at: null, gets: 0, puts: [], other: [] };
      const { ctx, pg, errs } = await open(state);
      await pg.waitForSelector('fieldset[data-kind="weekly"]');
      assert.equal(await pg.locator("h1").count(), 1);
      assert.equal(await pg.locator('fieldset[data-kind="weekly"] [data-state="not_sent"]').count(), 2);
      assert.equal(await pg.locator('fieldset[data-kind="fault"] [data-state="sent"]').count(), 2);
      assert.match(await pg.locator('[data-state="not_sent"]').first().innerText(), /Saved, not sent yet/);
      assert.ok(await pg.locator('[data-testid="defaults-note"]').count() === 1);
      assert.ok(await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), "no sideways scroll");
      assert.ok(await pg.locator("button[type=submit]").isDisabled(), "save disabled with no change");
      assert.deepEqual(errs, []); await ctx.close();
    });
    await t("browser: tick, save sends one PUT with the full choices, says nothing was sent", async () => {
      const state = { prefs: structuredClone(DEFAULTS), at: null, gets: 0, puts: [], other: [] };
      const { ctx, pg } = await open(state);
      await pg.waitForSelector("#np-weekly-email");
      await pg.check("#np-weekly-email");
      await pg.click("button[type=submit]");
      await pg.waitForSelector('p[role="status"]');
      assert.match(await pg.locator('p[role="status"]').innerText(), /Saved\. Nothing was sent\./);
      assert.equal(state.puts.length, 1); assert.equal(state.puts[0].prefs.weekly.email, true);
      assert.deepEqual(state.other, [], "no other API call (no email, no billing)");
      assert.equal(await pg.locator('[data-testid="defaults-note"]').count(), 0);
      await ctx.close();
    });
    await t("browser: a failed load shows the error state with Try again, then recovers", async () => {
      const state = { prefs: structuredClone(DEFAULTS), at: 5, gets: 0, puts: [], other: [], failGet: true };
      const { ctx, pg } = await open(state);
      await pg.waitForSelector('main.pp-main [role="alert"]');
      assert.match(await pg.locator('main.pp-main [role="alert"]').innerText(), /We could not load this/);
      state.failGet = false; await pg.locator("main.pp-main button", { hasText: "Try again" }).first().click();
      await pg.waitForSelector("#np-fault-email");
      await ctx.close();
    });
    await t("browser: signed out sends no API call and offers login", async () => {
      const state = { prefs: structuredClone(DEFAULTS), at: null, gets: 0, puts: [], other: [] };
      const { ctx, pg } = await open(state, false);
      await pg.waitForSelector('a[href="/app/login"]');
      assert.equal(state.gets, 0); await ctx.close();
    });
  } finally { await b.close(); srv.close(); }
}
console.log(`\ntest_notify_prefs_page: ${passed} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
