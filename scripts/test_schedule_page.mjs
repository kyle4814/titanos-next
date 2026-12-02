// test_schedule_page.mjs - /app/schedule: model helpers, honest copy, structure, and a browser run on the built export (out/) with the
// portal API mocked by page.route (shapes from portal-api/src/schedule.ts). Needs `build` first for the browser half.
// Usage: node --experimental-strip-types scripts/test_schedule_page.mjs [out]
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import http from "node:http"; import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
let fail = 0;
const t = async (n, f) => { try { await f(); console.log("PASS " + n); } catch (e) { fail = 1; console.log("FAIL " + n + ": " + e.message); } };
const M = await import(path.join(ROOT, "app/app/schedule/model.ts"));
const client = read("app/app/schedule/client.tsx"), lib = read("lib/schedule.ts");

const row = (o = {}) => ({ domainId: "d1", domain: "acme.com.au", cadence: "off", updatedAt: null, monitorEntitled: false, dailyAllowed: false, lastScanAt: null, nextPlannedAt: null, monitorNextAt: null, ...o });

await t("dates are Australian, Brisbane time, and independent of the viewer zone", () => {
  assert.equal(M.dateTimeAu(Date.UTC(2026, 10, 12, 4, 5)), "12 Nov 2026, 2:05 pm");
  assert.equal(M.dateTimeAu(Date.UTC(2026, 10, 12, 14, 0)), "13 Nov 2026, 12:00 am");
});
await t("unknown stays unknown: no scan recorded, nothing planned", () => {
  assert.equal(M.lastText(row()), "No scan recorded yet");
  assert.equal(M.nextText(row()), "Nothing planned");
  assert.equal(M.nextText(row({ cadence: "weekly" })), "Not known yet");
  assert.match(M.nextText(row({ cadence: "weekly", nextPlannedAt: Date.UTC(2026, 10, 12, 4, 5) })), /\(planned\)$/);
});
await t("daily is gated by plan, weekly and off are open", () => {
  assert.equal(M.canPick(row(), "daily"), false); assert.equal(M.canPick(row(), "weekly"), true); assert.equal(M.canPick(row(), "off"), true);
  assert.equal(M.canPick(row({ dailyAllowed: true }), "daily"), true);
  assert.match(M.gateText(row()), /monitor plan/); assert.equal(M.gateText(row({ dailyAllowed: true })), "");
});
await t("the saved note is the agreed sentence and every save message carries it", () => {
  assert.equal(M.SAVED_NOTE, "Your choice is saved. The monitor plan runs daily scans today; other cadences start when the scheduler is switched on.");
  assert.ok(M.statusAfterSave(row({ cadence: "weekly" })).includes(M.SAVED_NOTE));
  assert.match(client, /SAVED_NOTE/);
});
await t("monitor text names the real daily scan only when the plan is on", () => {
  assert.match(M.monitorText(row()), /No monitor plan/);
  assert.match(M.monitorText(row({ monitorEntitled: true, monitorNextAt: Date.UTC(2026, 10, 12, 4, 5) })), /Next daily scan 12 Nov 2026, 2:05 pm/);
});
await t("page saves through setSchedule only, no Stripe, no checkout, no model call", () => {
  assert.match(client, /setSchedule\(/); assert.match(lib, /"PUT", "\/app\/schedule"/);
  for (const s of [client, lib]) assert.doesNotMatch(s, /stripe|startCheckout|anthropic|\.complete\(/i);
});
await t("design rules: h1, back link, loading status, error alert with retry, empty state, radio group with legend", () => {
  assert.match(client, /<h1>Re-scan schedule<\/h1>/); assert.match(client, /Back to Account/); assert.match(client, /role="status"/);
  assert.match(client, /role="alert"/); assert.match(client, /Try again/); assert.match(client, /No verified domains yet/);
  assert.match(client, /<legend>/); assert.match(client, /type="radio"/);
});
await t("no em or en dashes and no banned words in schedule copy", () => {
  for (const f of ["app/app/schedule/model.ts", "app/app/schedule/client.tsx", "app/app/schedule/page.tsx", "app/app/schedule/schedule.module.css", "lib/schedule.ts"])
    { const s = read(f); assert.doesNotMatch(s, /[–—]/, f); assert.doesNotMatch(s, /\b(leverage|robust|seamless|cutting-edge|unlock|delve|holistic|streamline|ecosystem)\b/i, f); }
});
await t("css module uses design tokens, no hard-coded text or surface hex beyond the state colour fallbacks", () => {
  const css = read("app/app/schedule/schedule.module.css");
  assert.doesNotMatch(css.replace(/var\([^)]*\)/g, ""), /#(?!f87171)[0-9a-f]{3,6}\b/i);
  assert.match(css, /prefers-reduced-motion/); assert.match(css, /min-width: 560px/);
});

// ---- browser half (needs out/) ----
const out = path.resolve(process.argv[2] || path.join(ROOT, "out"));
if (!existsSync(path.join(out, "app/schedule.html")) && !existsSync(path.join(out, "app/schedule/index.html"))) {
  fail = 1; console.log("FAIL browser: out/app/schedule not built (run the build check first)");
} else {
  const { chromium } = await import("playwright");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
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
  const now = Date.now(), SESSION = "sess_test_123";
  const hdr = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, PUT, OPTIONS" };
  const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body), headers: hdr });
  let state, puts, mode;
  const reset = (m = "ok") => {
    mode = m; puts = [];
    state = [
      row({ domainId: "d1", domain: "acme.com.au", monitorEntitled: true, dailyAllowed: true, cadence: "daily", updatedAt: now, lastScanAt: now - 3600_000, nextPlannedAt: now + 82800_000, monitorNextAt: now + 82800_000 }),
      row({ domainId: "d2", domain: "bolt.com.au", lastScanAt: null }),
    ];
  };
  const handle = (route) => {
    const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0], m = req.method();
    if (m === "OPTIONS") return respond(route, 204, {});
    if (p === "/app/schedule" && m === "GET") return mode === "fail" ? respond(route, 503, { error: "schedule_unavailable" }) : respond(route, 200, { cadences: ["off", "daily", "weekly"], schedules: mode === "empty" ? [] : state });
    if (p === "/app/schedule" && m === "PUT") {
      const b = JSON.parse(req.postData() || "{}"); puts.push(b);
      const r = state.find((x) => x.domainId === b.domainId);
      if (!r) return respond(route, 404, { error: "not_found" });
      if (b.cadence === "daily" && !r.dailyAllowed) return respond(route, 402, { error: "monitor_plan_required" });
      r.cadence = b.cadence; r.updatedAt = now; r.nextPlannedAt = b.cadence === "off" ? null : now + 7 * 86400_000;
      return respond(route, 200, { schedule: r });
    }
    return respond(route, 404, { error: "not_found" });
  };
  const b = await chromium.launch();
  try {
    const errors = [];
    const open = async (m, vp = { width: 390, height: 844 }) => {
      reset(m);
      const ctx = await b.newContext({ viewport: vp, isMobile: vp.width < 600, hasTouch: vp.width < 600 });
      await ctx.addInitScript((s) => { try { localStorage.setItem("titanos.session", s); } catch {} }, SESSION);
      await ctx.route("https://titanos.tech/api/portal/**", handle);
      const pg = await ctx.newPage(); pg.on("pageerror", (e) => errors.push(String(e)));
      await pg.goto(base + "/app/schedule", { waitUntil: "load" });
      return { ctx, pg };
    };
    await t("browser phone: two domains, last and next shown, nothing scrolls sideways", async () => {
      const { ctx, pg } = await open("ok");
      await pg.waitForSelector('[data-testid="schedule-card"]');
      assert.equal(await pg.locator('[data-testid="schedule-card"]').count(), 2);
      assert.equal(await pg.locator("h1").count(), 1);
      assert.match(await pg.locator('[data-testid="last"]').nth(1).innerText(), /No scan recorded yet/);
      assert.match(await pg.locator('[data-testid="next"]').nth(0).innerText(), /\(planned\)/);
      assert.equal(await pg.locator('[data-testid="next"]').nth(1).innerText(), "Nothing planned");
      assert.ok(await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), "no horizontal scroll");
      await ctx.close();
    });
    await t("browser: daily is disabled with the plan note on a domain without the monitor plan", async () => {
      const { ctx, pg } = await open("ok");
      await pg.waitForSelector('[data-testid="schedule-card"]');
      const card = pg.locator('[data-testid="schedule-card"]').nth(1);
      assert.equal(await card.locator('input[value="daily"]').isDisabled(), true);
      assert.equal(await card.locator('input[value="weekly"]').isDisabled(), false);
      assert.match(await card.locator('[data-testid="gate"]').innerText(), /Daily needs the monitor plan/);
      assert.equal(await pg.locator('[data-testid="schedule-card"]').nth(0).locator('[data-testid="gate"]').count(), 0);
      await ctx.close();
    });
    await t("browser: weekly saves with a PUT, shows the agreed sentence, and updates the saved choice", async () => {
      const { ctx, pg } = await open("ok");
      await pg.waitForSelector('[data-testid="schedule-card"]');
      const card = pg.locator('[data-testid="schedule-card"]').nth(1);
      assert.equal(await card.getByRole("button", { name: "Save choice" }).isDisabled(), true, "nothing to save yet");
      await card.locator('input[value="weekly"]').check();
      await card.getByRole("button", { name: "Save choice" }).click();
      await card.locator('[role="status"]').waitFor();
      assert.deepEqual(puts, [{ domainId: "d2", cadence: "weekly" }]);
      assert.match(await card.locator('[role="status"]').innerText(), /Your choice is saved\. The monitor plan runs daily scans today; other cadences start when the scheduler is switched on\./);
      assert.equal(await card.locator('[data-testid="saved"]').innerText(), "Weekly");
      assert.match(await card.locator('[data-testid="next"]').innerText(), /\(planned\)/);
      await ctx.close();
    });
    await t("browser: a 402 from the server shows the plain plan message, not a code", async () => {
      const { ctx, pg } = await open("ok");
      await pg.waitForSelector('[data-testid="schedule-card"]');
      const card = pg.locator('[data-testid="schedule-card"]').nth(0);
      await card.locator('input[value="off"]').check();
      await card.getByRole("button", { name: "Save choice" }).click();
      await card.locator('[role="status"]').waitFor();
      // The page still offers daily, but the server now says the plan has lapsed.
      state[0].dailyAllowed = false;
      await card.locator('input[value="daily"]').check();
      await card.getByRole("button", { name: "Save choice" }).click();
      await card.locator('[role="alert"]').waitFor();
      const txt = await card.locator('[role="alert"]').innerText();
      assert.match(txt, /Daily scans need the monitor plan on this domain/); assert.doesNotMatch(txt, /monitor_plan_required/);
      await ctx.close();
    });
    await t("browser: load failure shows the error state with Try again; empty shows the empty state", async () => {
      let o = await open("fail");
      await o.pg.locator('[role="alert"]', { hasText: "We could not load this" }).waitFor();
      assert.match(await o.pg.locator('[role="alert"]', { hasText: "We could not load this" }).innerText(), /We could not load this/);
      assert.equal(await o.pg.getByRole("button", { name: "Try again" }).count(), 1);
      await o.ctx.close();
      o = await open("empty");
      await o.pg.waitForSelector('[data-testid="no-domains"]');
      assert.match(await o.pg.locator('[data-testid="no-domains"]').innerText(), /No verified domains yet/);
      await o.ctx.close();
    });
    await t("browser desktop 1440: three facts across, no horizontal scroll", async () => {
      const { ctx, pg } = await open("ok", { width: 1440, height: 900 });
      await pg.waitForSelector('[data-testid="schedule-card"]');
      const xs = await pg.locator('[data-testid="schedule-card"]').first().locator("dl > div").evaluateAll((els) => els.map((e) => Math.round(e.getBoundingClientRect().top)));
      assert.equal(new Set(xs).size, 1, "facts share one row");
      assert.ok(await pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1));
      await ctx.close();
    });
    await t("browser: no page errors", () => { assert.deepEqual(errors, []); });
  } finally { await b.close(); srv.close(); }
}
process.exit(fail);
