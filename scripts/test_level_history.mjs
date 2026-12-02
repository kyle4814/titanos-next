// test_level_history.mjs - /app/level-history: chart model (step line, L1 to L10 ticks, text twin rows, under-3-points rule, "History starts on"),
// static wiring (existing API route, no Stripe or model, no dashes or hype words), and, when out/ has been built, a phone-width browser check
// with the portal API mocked by page.route (shapes copied from portal-api/src/levelhistory.ts).
// Usage: node scripts/test_level_history.mjs [out]   (the browser part needs `npm run build` first; it is skipped, and says so, without out/)
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import { buildChart, cleanSeries, dayAu, domainIdFromSearch, MIN_CHART_POINTS, CHART } from "../app/app/level-history/model.ts";
let passed = 0, failed = 0;
const t = (name, fn) => { try { fn(); passed++; console.log("ok  ", name); } catch (e) { failed++; console.log("FAIL", name, "\n    ", e.message); } };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const P = (day, level, grade = "B", score = 70) => ({ day, level, grade, score });

t("dayAu reads a calendar day with no timezone shift", () => { assert.equal(dayAu("2026-11-12"), "12 Nov 2026"); assert.equal(dayAu("2026-01-01"), "1 Jan 2026"); assert.equal(dayAu("junk"), "junk"); });
t("empty series: kind empty, no start text, no path", () => { const m = buildChart([]); assert.equal(m.kind, "empty"); assert.equal(m.startText, ""); assert.equal(m.path, ""); assert.equal(m.rows.length, 0); });
t("1 and 2 points show numbers, not a chart, and say when history starts", () => {
  assert.equal(MIN_CHART_POINTS, 3);
  for (const pts of [[P("2026-11-12", 3)], [P("2026-11-12", 3), P("2026-11-14", 4)]]) {
    const m = buildChart(pts);
    assert.equal(m.kind, "numbers"); assert.equal(m.startText, "History starts on 12 Nov 2026");
    assert.equal(m.path, ""); assert.equal(m.dots.length, 0); assert.equal(m.rows.length, pts.length);
  }
});
t("3 points make a chart with a step path, one dot a point, ten y ticks and a latest label", () => {
  const m = buildChart([P("2026-11-12", 3), P("2026-11-14", 5), P("2026-11-20", 4)]);
  assert.equal(m.kind, "chart"); assert.equal(m.dots.length, 3); assert.equal(m.yTicks.length, 10);
  assert.deepEqual(m.yTicks.map((x) => x.level), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  assert.equal(m.last.label, "L4");
  assert.match(m.path, /^M[\d.]+ [\d.]+( H[\d.]+ V[\d.]+){2}$/, "move, then horizontal hold and vertical step per later point");
  assert.equal(m.startText, "History starts on 12 Nov 2026");
});
t("step line stays inside the plot and higher levels sit higher", () => {
  const m = buildChart([P("2026-11-01", 1), P("2026-11-05", 10), P("2026-11-09", 1)]);
  for (const d of m.dots) { assert.ok(d.x >= CHART.left && d.x <= CHART.w - CHART.right); assert.ok(d.y >= CHART.top && d.y <= CHART.h - CHART.bottom); }
  assert.ok(m.dots[1].y < m.dots[0].y); assert.equal(m.dots[0].y, m.dots[2].y);
  assert.equal(m.dots[0].x, CHART.left); assert.equal(m.dots[2].x, CHART.w - CHART.right);
});
t("x is proportional to real days, not to point count", () => {
  const m = buildChart([P("2026-11-01", 2), P("2026-11-02", 3), P("2026-11-11", 4)]);
  const [a, b, c] = m.dots.map((d) => d.x);
  assert.ok(Math.abs((b - a) / (c - a) - 0.1) < 0.01);
});
t("title states the finding: up, down, same", () => {
  assert.match(buildChart([P("2026-11-01", 3), P("2026-11-02", 4), P("2026-11-03", 6)]).title, /went from L3 to L6 since 1 Nov 2026/);
  assert.match(buildChart([P("2026-11-01", 6), P("2026-11-02", 4), P("2026-11-03", 4)]).title, /went from L6 down to L4/);
  assert.match(buildChart([P("2026-11-01", 4), P("2026-11-02", 5), P("2026-11-03", 4)]).title, /stayed at L4 since 1 Nov 2026/);
});
t("text twin: summary for aria-label and one row per point, with honest blanks", () => {
  const m = buildChart([P("2026-11-01", 1, null, null), P("2026-11-02", 2), P("2026-11-03", 3)]);
  assert.match(m.summary, /3 readings.*First L1, latest L3/);
  assert.equal(m.rows.length, 3); assert.equal(m.rows[0].grade, "Not scanned yet"); assert.equal(m.rows[0].score, "Not recorded yet"); assert.equal(m.rows[1].score, "70");
});
t("series is cleaned: sorted oldest first, a repeated day keeps the later reading, junk dropped", () => {
  const s = cleanSeries([P("2026-11-03", 3), P("bad", 9), P("2026-11-01", 1), P("2026-11-03", 4)]);
  assert.deepEqual(s.map((x) => `${x.day}:${x.level}`), ["2026-11-01:1", "2026-11-03:4"]);
});
t("out of range levels are clamped onto the axis", () => {
  const m = buildChart([P("2026-11-01", 0), P("2026-11-02", 11), P("2026-11-03", 5)]);
  assert.equal(m.dots[0].level, 1); assert.equal(m.dots[1].level, 10);
});
t("domainIdFromSearch accepts only the id shape the API issues", () => { assert.equal(domainIdFromSearch("?d=abc_12-X"), "abc_12-X"); assert.equal(domainIdFromSearch("?d=a b"), null); assert.equal(domainIdFromSearch(""), null); });

const client = read("app/app/level-history/client.tsx"), model = read("app/app/level-history/model.ts"), page = read("app/app/level-history/page.tsx"), css = read("app/app/level-history/levelhistory.module.css"), lib = read("lib/levelhistory.ts");
t("client calls the level-history route and lists domains through the existing owner call", () => { assert.match(lib, /\/level-history/); assert.match(client, /levelHistory\(browserApi\(\)/); assert.match(client, /listOwnerDomains\(/); });
t("chart is inline SVG with an aria-label and a Show the numbers details table", () => { assert.match(client, /<svg[^>]*role="img"[^>]*aria-label=\{m\.summary\}/); assert.match(client, /Show the numbers/); assert.match(client, /<table/); assert.doesNotMatch(client + model, /chart\.js|recharts|d3/i); });
t("page is noindex and canonical", () => { assert.match(page, /index: false/); assert.match(page, /\/app\/level-history/); });
t("no Stripe, no model call", () => { for (const s of [client, model, lib]) assert.doesNotMatch(s, /stripe|anthropic|\.complete\(/i); });
t("no em or en dashes anywhere in the page files", () => { for (const s of [client, model, page, css, lib]) assert.doesNotMatch(s, /[–—]/); });
t("no hype words in copy", () => { for (const s of [client, model, lib]) assert.doesNotMatch(s, /\b(revolutionary|cutting-edge|seamless|powerful|robust|leverage|unlock)\b/i); });
t("css uses tokens, no raw hex", () => { assert.doesNotMatch(css, /#[0-9a-fA-F]{3,6}\b/); });
t("migration is additive and keyed on domain and day", () => {
  const sql = read("portal-api/migrations/0036_level_snapshots.sql");
  assert.match(sql, /CREATE TABLE IF NOT EXISTS level_snapshots/); assert.match(sql, /PRIMARY KEY \(domain_id, day\)/); assert.doesNotMatch(sql, /\b(DROP|DELETE|ALTER)\b/i);
});

// Browser part, only when the static export has been built.
const out = new URL("../" + (process.argv[2] || "out") + "/", import.meta.url).pathname;
if (!existsSync(out + "app/level-history.html") && !existsSync(out + "app/level-history/index.html")) {
  console.log("skip  browser check: no built out/app/level-history (run npm run build first)");
} else {
  const http = (await import("node:http")).default, fs = (await import("node:fs")).default, path = (await import("node:path")).default;
  const { chromium } = await import("playwright");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".png": "image/png", ".webp": "image/webp", ".txt": "text/plain" };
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
  const SESSION = "sess_test_123";
  const series = {
    three: { domainId: "d1", domain: "acme.com.au", levelName: "Watching", current: P("2026-11-20", 4, "B", 78), firstDay: "2026-11-12", points: [P("2026-11-12", 3, "C", 61), P("2026-11-16", 5, "B", 74), P("2026-11-20", 4, "B", 78)] },
    two: { domainId: "d2", domain: "bolt.com.au", levelName: "Seen", current: P("2026-11-20", 2, "D", 40), firstDay: "2026-11-19", points: [P("2026-11-19", 2, "D", 40), P("2026-11-20", 2, "D", 40)] },
  };
  const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body), headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" } });
  const handle = (route) => {
    const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0];
    if (req.method() === "OPTIONS") return respond(route, 204, {});
    if (p === "/me") return respond(route, 200, { id: "a1", email: "o@acme.com.au", seat: "owner" });
    if (p === "/app/domains") return respond(route, 200, { domains: [{ id: "d1", domain: "acme.com.au", level: 4, levelName: "Watching", badge: null, openQuests: 1, lastScanAt: null }] });
    if (p === "/app/domains/d1/level-history") return respond(route, 200, series.three);
    if (p === "/app/domains/d2/level-history") return respond(route, 200, series.two);
    if (p === "/app/domains/d3/level-history") return respond(route, 503, { error: "level_history_unavailable" });
    return respond(route, 404, { error: "not_found" });
  };
  const b = await chromium.launch(); const errors = [];
  const ok = (c, m) => { c ? passed++ : failed++; console.log((c ? "ok   " : "FAIL ") + m); };
  try {
    const open = async (u, width = 390) => {
      const ctx = await b.newContext({ viewport: { width, height: 844 } });
      await ctx.addInitScript((s) => { try { localStorage.setItem("titanos.session", s); } catch {} }, SESSION);
      await ctx.route("https://titanos.tech/api/portal/**", handle);
      const pg = await ctx.newPage(); pg.on("pageerror", (e) => errors.push(String(e)));
      await pg.goto(base + u, { waitUntil: "load" }); await pg.waitForTimeout(900); return { ctx, pg };
    };
    let { ctx, pg } = await open("/app/level-history?d=d1");
    ok(await pg.locator("main h1").count() === 1, "d1: exactly one h1");
    ok(await pg.locator("svg[role=img]").count() === 1, "d1: 3 readings draw the chart");
    ok(/went from L3 to L4|went from L3 to L4 since 12 Nov 2026/.test(await pg.locator("main.pp-main").innerText()), "d1: title states the finding");
    ok(/History starts on 12 Nov 2026/.test(await pg.locator("main.pp-main").innerText()), "d1: says when history starts");
    await pg.locator("summary", { hasText: "Show the numbers" }).click();
    ok(await pg.locator("table tbody tr").count() === 3, "d1: text twin table has 3 rows");
    ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)), "d1: no sideways scroll at 390px");
    await ctx.close();
    ({ ctx, pg } = await open("/app/level-history?d=d2"));
    ok(await pg.locator("svg[role=img]").count() === 0, "d2: under 3 readings shows no chart");
    ok(await pg.locator("table tbody tr").count() === 2, "d2: numbers table shown open");
    ok(/History starts on 19 Nov 2026/.test(await pg.locator("main.pp-main").innerText()), "d2: says when history starts");
    await ctx.close();
    ({ ctx, pg } = await open("/app/level-history?d=d3"));
    ok(/not open yet/.test(await pg.locator("main.pp-main").innerText()) && await pg.locator("table").count() === 0, "d3: 503 says so plainly, no invented data");
    await ctx.close();
    ({ ctx, pg } = await open("/app/level-history", 1440));
    ok(await pg.locator("a", { hasText: "acme.com.au" }).count() === 1, "no ?d: lists the verified domains");
    await ctx.close();
    ok(errors.length === 0, `no uncaught page errors (${errors.slice(0, 2).join(" | ")})`);
  } finally { await b.close(); srv.close(); }
}
console.log(`\ntest_level_history: ${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
