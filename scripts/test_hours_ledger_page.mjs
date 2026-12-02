// test_hours_ledger_page.mjs - /app/hours-ledger: pure model checks, static honesty checks, and (when the static export out/ exists)
// a phone-width browser run with the portal API mocked by page.route from the portal-api/src/hoursledger.ts response shape.
// Cloud run: scripts/cloud_check.sh <sha> build test:scripts/test_hours_ledger_page.mjs   (build first so out/ exists). Never run locally.
import { readFileSync, existsSync, statSync, createReadStream } from "node:fs";
import http from "node:http"; import path from "node:path";
import { minutesText, hoursText, dateText, splitEntries, countedSum, filterDomain, modelledLine, reversedLine, REASON_LABEL, MODELLED_NOTE, EMPTY_TEXT } from "../app/app/hours-ledger/model.ts";

let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };
const eq = (a, b, m) => ok(JSON.stringify(a) === JSON.stringify(b), `${m} (got ${JSON.stringify(a)})`);

// ---- pure model ----
eq(minutesText(0), "0 min", "zero minutes");
eq(minutesText(45), "45 min", "under an hour");
eq(minutesText(60), "1 h", "exact hour");
eq(minutesText(95), "1 h 35 min", "hour and minutes");
eq(hoursText(1), "1 hour", "singular hour"); eq(hoursText(1.5), "1.5 hours", "plural hours"); eq(hoursText(0), "0 hours", "zero hours");
eq(dateText(Date.UTC(2026, 10, 12, 3, 0, 0)), "12 Nov 2026", "date in the 12 Nov 2026 format");
eq(dateText(Date.UTC(2026, 10, 12, 15, 0, 0)), "13 Nov 2026", "Brisbane is UTC plus 10");
eq(dateText(null), null, "unknown date stays null, never invented");
const E = (o) => ({ id: "x", domainId: "d1", domain: "a.example.com.au", check: "SPF", title: "SPF", kind: "counted", reason: null, minutesByHand: 90, minutesWithPlan: 10, modelledMinutes: 80, countedMinutes: 80, at: 1, note: "n", ...o });
const rows = [E({ id: "1" }), E({ id: "2", domainId: "d2", check: "DMARC", countedMinutes: 40, modelledMinutes: 40 }), E({ id: "3", kind: "reversed", reason: "undone", countedMinutes: 0 }), E({ id: "4", kind: "reversed", reason: "fault_returned", countedMinutes: 0 })];
eq(splitEntries(rows).counted.length, 2, "split counted"); eq(splitEntries(rows).reversed.length, 2, "split reversed");
eq(countedSum(rows), 120, "reversed rows add nothing to the sum");
eq(filterDomain(rows, "d2").map((r) => r.id), ["2"], "domain filter"); eq(filterDomain(rows, "all").length, 4, "all domains");
ok(/MODELLED/.test(modelledLine(rows[0])) && /MODELLED/.test(reversedLine(rows[2])), "every figure line carries MODELLED");
ok(/Not counted/.test(reversedLine(rows[2])), "reversed line says not counted");
ok(/MODELLED/.test(MODELLED_NOTE) && /never money/.test(MODELLED_NOTE), "page note says estimate, never money");
ok(/not a clean result/.test(EMPTY_TEXT), "no scan is not worded as clean");
eq(Object.keys(REASON_LABEL).sort(), ["fault_returned", "rolled_back", "undone"], "three reversal reasons");

// ---- static structure ----
const rd = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const client = rd("app/app/hours-ledger/client.tsx"), page = rd("app/app/hours-ledger/page.tsx"), model = rd("app/app/hours-ledger/model.ts"), lib = rd("lib/hoursledger.ts"), css = rd("app/app/hours-ledger/hours.module.css"), api = rd("portal-api/src/hoursledger.ts");
ok(/index: false/.test(page) && /titanos\.tech\/app\/hours-ledger"/.test(page), "page is noindex with the canonical");
ok(/getHoursLedger\(/.test(client) && /\/app\/hours-ledger/.test(lib), "client reads the real endpoint");
ok(!/api\.stripe\.com|anthropic|openai|complete\(|fetch\(/i.test(client + model + lib), "no Stripe, no model call, no raw fetch");
ok(!/Math\.random|sample|placeholder|lorem/i.test(client + model), "no sample data in the page");
ok((client.match(/<h1 className/g) || []).length === 1, "one h1 in the signed-in render path");
ok(/role="alert"/.test(client) && /Try again/.test(client) && /role="status"/.test(client), "error state with retry, loading status");
ok(/Show the numbers/.test(client) && /<caption/.test(client) && /scope="col"/.test(client), "text twin table with caption and scoped headers");
ok(/aria-pressed/.test(client) && /aria-hidden="true"/.test(client), "toggle group and decorative icons hidden");
ok(!/#[0-9a-fA-F]{3,8}\b/.test(css.replace(/#4ade80|#f87171/g, "")), "css uses tokens except the named state colours");
ok(!/@media \(max-width/.test(css), "min-width queries only");
for (const [n, s] of [["client", client], ["model", model], ["lib", lib], ["page", page], ["api", api]]) {
  ok(!/[–—]/.test(s), `no em or en dashes in ${n}`);
  ok(!/\b(leverage|robust|holistic|delve|seamless|cutting-edge|streamline|synergy|unlock)\b/i.test(s), `no banned words in ${n}`);
}
ok(/provenMinutes/.test(api) && /credited/.test(api), "backend total reuses the overview's provenMinutes");

// ---- browser run (needs the static export) ----
const out = path.resolve(process.argv[2] || "out");
const built = existsSync(path.join(out, "app", "hours-ledger.html")) || existsSync(path.join(out, "app", "hours-ledger", "index.html"));
if (!built) console.log("SKIP browser run: no static export at " + out + " (run build first)");
else {
  const { chromium } = await import("playwright");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
  const srv = http.createServer((q, r) => {
    let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
    if (!f.startsWith(out)) { r.writeHead(403).end(); return; }
    if (existsSync(f) && statSync(f).isDirectory()) f = existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f.replace(/[\\/]+$/, "") + ".html";
    else if (!existsSync(f) && existsSync(f + ".html")) f += ".html";
    if (!existsSync(f)) { r.writeHead(404).end(); return; }
    r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); createReadStream(f).pipe(r);
  });
  await new Promise((res) => srv.listen(0, "127.0.0.1", res));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const at = Date.UTC(2026, 10, 12, 3, 0, 0);
  const full = {
    modelled: true, label: "MODELLED estimate: time by hand against time with a ready-made plan, never money received.", floor: "Only fixes the latest re-scan shows as passing are counted. An undone fix or a returned fault is listed as reversed and adds nothing.",
    total: { minutes: 98, hours: 1.6 },
    domains: [{ domainId: "d1", domain: "smith.example.com.au", minutes: 98, hours: 1.6, counted: 1, reversed: 2 }, { domainId: "d2", domain: "jones.example.com.au", minutes: 0, hours: 0, counted: 0, reversed: 0 }],
    entries: [
      { id: "d1:SPF", domainId: "d1", domain: "smith.example.com.au", check: "SPF", title: "Publish one SPF record", kind: "counted", reason: null, minutesByHand: 105, minutesWithPlan: 7, modelledMinutes: 98, countedMinutes: 98, at, note: "Proven by re-scan scn_2." },
      { id: "d1:DMARC:returned", domainId: "d1", domain: "smith.example.com.au", check: "DMARC", title: "Set a DMARC policy", kind: "reversed", reason: "fault_returned", minutesByHand: 90, minutesWithPlan: 5, modelledMinutes: 85, countedMinutes: 0, at, note: "x" },
      { id: "d1:SPF:fix_1", domainId: "d1", domain: "smith.example.com.au", check: "SPF", title: "Publish one SPF record", kind: "reversed", reason: "undone", minutesByHand: 105, minutesWithPlan: 7, modelledMinutes: 98, countedMinutes: 0, at: null, note: "x" },
    ],
  };
  const empty = { ...full, total: { minutes: 0, hours: 0 }, domains: [{ domainId: "d1", domain: "smith.example.com.au", minutes: 0, hours: 0, counted: 0, reversed: 0 }], entries: [] };
  let mode = "full", hits = 0;
  const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" };
  const handle = (route) => {
    const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0];
    if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors });
    if (p === "/me") return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify({ id: "a1", email: "o@smith.example.com.au", seat: "owner" }) });
    if (p === "/app/hours-ledger") {
      hits++;
      if (mode === "fail" && hits === 1) return route.fulfill({ status: 500, contentType: "application/json", headers: cors, body: JSON.stringify({ error: "internal" }) });
      return route.fulfill({ status: 200, contentType: "application/json", headers: cors, body: JSON.stringify(mode === "empty" ? empty : full) });
    }
    return route.fulfill({ status: 404, contentType: "application/json", headers: cors, body: JSON.stringify({ error: "not_found" }) });
  };
  const b = await chromium.launch();
  const scenario = async (m, signed, fn) => {
    mode = m; hits = 0;
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    if (signed) await ctx.addInitScript(() => { try { localStorage.setItem("titanos.session", "sess_test"); } catch {} });
    await ctx.route("https://titanos.tech/api/portal/**", handle);
    const pg = await ctx.newPage();
    try { await fn(pg); } catch (e) { ok(false, `scenario ${m} threw: ${e && e.message}`); } finally { await ctx.close(); }
  };
  try {
    await scenario("full", true, async (pg) => {
      await pg.goto(base + "/app/hours-ledger");
      await pg.waitForSelector("[data-entry-id]", { timeout: 15000 });
      const text = await pg.locator("main.pp-main").innerText();
      ok(await pg.locator("h1").count() === 1, "browser: one h1");
      ok(/1\.6 hours/.test(text), "browser: total hours shown");
      ok((await pg.locator("[data-kind=counted]").count()) === 1 && (await pg.locator("[data-kind=reversed]").count()) === 2, "browser: one counted and two reversed rows");
      ok(/PROVEN FIXED/.test(text) && /FAULT RETURNED/.test(text) && /UNDONE/.test(text), "browser: state pills carry text labels");
      ok((text.match(/MODELLED/g) || []).length >= 4, "browser: MODELLED labels on the figures");
      ok(/Not counted/.test(text) && /12 Nov 2026/.test(text), "browser: reversed rows say not counted, date in house format");
      ok(!/[–—]/.test(text), "browser: no em or en dashes on the page");
      const sw = await pg.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      ok(sw <= 1, `browser: no horizontal scroll at 390px (overflow ${sw})`);
      await pg.getByRole("button", { name: "jones.example.com.au" }).click();
      await pg.waitForSelector("text=No hours counted yet");
      ok(/0 hours/.test(await pg.locator("main.pp-main").innerText()), "browser: domain filter shows that domain's own total");
      await pg.getByRole("button", { name: "All domains" }).click();
      ok(await pg.locator("[data-kind=counted]").count() === 1, "browser: all domains restores the rows");
      await pg.locator("summary", { hasText: "Show the numbers" }).click();
      ok(await pg.locator("table caption").count() === 1 && (await pg.locator("tbody tr").count()) === 3, "browser: text twin table has every row");
    });
    await scenario("empty", true, async (pg) => {
      await pg.goto(base + "/app/hours-ledger");
      await pg.waitForSelector("text=No hours counted yet", { timeout: 15000 });
      const t = await pg.locator("main.pp-main").innerText();
      ok(/0 hours/.test(t) && /not a clean result/.test(t) && await pg.locator("[data-entry-id]").count() === 0, "browser: empty ledger shows zero, says so plainly, invents no rows");
    });
    await scenario("fail", true, async (pg) => {
      await pg.goto(base + "/app/hours-ledger");
      await pg.waitForSelector("[role=alert]", { timeout: 15000 });
      ok(/We could not load this/.test(await pg.locator("main.pp-main [role=alert]").innerText()) && await pg.locator("[data-entry-id]").count() === 0, "browser: error state, no invented rows");
      await pg.getByRole("button", { name: "Try again" }).click();
      await pg.waitForSelector("[data-entry-id]", { timeout: 15000 });
      ok(await pg.locator("main.pp-main [role=alert]").count() === 0, "browser: retry recovers and clears the error");
    });
    await scenario("full", false, async (pg) => {
      await pg.goto(base + "/app/hours-ledger");
      await pg.waitForSelector("text=Sign in", { timeout: 15000 });
      ok(hits === 0, "browser: signed out makes no ledger call");
    });
  } finally { await b.close(); srv.close(); }
}
if (fail) { console.error(`${fail} failed`); process.exit(1); }
console.log("test_hours_ledger_page: all passed");
