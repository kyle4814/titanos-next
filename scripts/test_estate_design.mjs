// Estate page design test (saas-03). Static structure checks, then a browser run on the built static export (out/), phone and
// desktop viewports, portal API mocked with page.route using the response shapes of portal-api (tenants, enterprise estate,
// /app/domains, /domains). Usage: node scripts/test_estate_design.mjs [out]   (npm run build first; run via cloud_check)
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { chromium } from "playwright";

let fails = 0, passes = 0;
const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); c ? passes++ : fails++; };
const read = (p) => fs.readFileSync(new URL("../" + p, import.meta.url), "utf8");

// ---- static ----
const files = ["app/app/estate/client.tsx", "app/app/estate/domains.tsx", "app/app/estate/estate.module.css"];
for (const f of files) {
  const t = read(f);
  ok(!/[\u2013\u2014]/.test(t), `${f}: no em or en dashes`);
  ok(!/\b(leverage|robust|seamless|cutting-edge|unlock|delve|holistic|streamline|ecosystem)\b/i.test(t), `${f}: no banned words`);
}
const css = read("app/app/estate/estate.module.css");
ok(/prefers-reduced-motion: reduce/.test(css), "css: reduced-motion rule present");
ok(/min-height: 44px/.test(css), "css: 44px targets");
const cl = read("app/app/estate/client.tsx"), dm = read("app/app/estate/domains.tsx");
ok(/Open quests/.test(cl) && /Verified/.test(cl) && /Domains/.test(cl), "client: three stat tiles");
ok(/role="alert"/.test(cl) && /Try again/.test(cl), "client: error state with retry");
ok(/role="status"/.test(cl) && /Loading/.test(cl), "client: loading state");
ok(cl.indexOf("{sso}\n        {addCard}") > 0, "client: add-domain card is last in the ready view");
ok(/aria-label=\{`Level \$\{a\.level\} of 10`\}/.test(dm) && /data-label=/.test(dm), "domains: level bar label and table data-labels");
ok(!/lib\/portal-ent|portal-api/.test(css), "css: no api coupling");

// ---- browser ----
const out = path.resolve(process.argv[2] || "out");
if (!fs.existsSync(path.join(out, "app", "estate.html")) && !fs.existsSync(path.join(out, "app", "estate", "index.html"))) {
  console.log("FAIL out/app/estate not found: run npm run build first"); process.exit(1);
}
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
const SESSION = "sess_test_123", now = Date.now(), day = 86400000;
const respond = (route, status, body) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body),
  headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" } });
const NOF = { critical: 0, high: 0, medium: 0, low: 0 };
const estateView = {
  tenant: { id: "t1", name: "Smith Group" }, dataSource: "SYNTHETIC test adapter", stale: false, refreshed: false,
  totals: { assets: 3, verified: 2, unverified: 1, assessed: 1, unknown: 1, critical: 1, high: 2, medium: 0, low: 3, averageScore: 71 },
  assets: [
    { id: "a1", domain: "smithplumbing.com.au", label: "smithplumbing.com.au", group: "Trade", verified: true, status: "ASSESSED", reason: null, grade: "B", score: 71, scannedAt: now, resolverSource: "x", findings: { critical: 1, high: 2, medium: 0, low: 3 } },
    { id: "a2", domain: "smithelectrical.com.au", label: "smithelectrical.com.au", group: "", verified: true, status: "UNKNOWN", reason: "dns_timeout", grade: null, score: null, scannedAt: now, resolverSource: "x", findings: NOF },
    { id: "a3", domain: "smithhvac.com.au", label: "smithhvac.com.au", group: "", verified: false, status: "NOT_VERIFIED", reason: null, grade: null, score: null, scannedAt: null, resolverSource: null, findings: NOF },
  ],
};
const ownerRows = { domains: [{ id: "d1", domain: "smithplumbing.com.au", level: 4, levelName: "Locked Down Basics", badge: { level: 3 }, openQuests: 2, lastScanAt: now - 2 * day }] };
const scenario = { tenants: [{ id: "t1", slug: "smith", name: "Smith Group", kind: "enterprise", role: "admin" }], estate: estateView, owner: ownerRows, mine: { domains: [] }, fail: false, hits: [] };
const handle = (route) => {
  const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0], m = req.method();
  if (m === "OPTIONS") return respond(route, 204, {});
  scenario.hits.push(`${m} ${p}`);
  if (scenario.fail && p === "/tenants") return respond(route, 500, { error: "error" });
  if (p === "/tenants") return respond(route, 200, { tenants: scenario.tenants });
  if (p === "/enterprise/t1/estate") return respond(route, 200, scenario.estate);
  if (p === "/app/domains") return respond(route, 200, scenario.owner);
  if (p === "/domains" && m === "GET") return respond(route, 200, scenario.mine);
  if (p === "/domains" && m === "POST") return respond(route, 201, { id: "dom9", domain: "new.com.au", verified: false, record: { type: "TXT", name: "_titanos.new.com.au", value: "titanos-verify=abc" } });
  if (p === "/enterprise/t1/assets" && m === "POST") return respond(route, 201, { id: "a9", domain: "new.com.au", label: "new.com.au", verified: false, record: { type: "TXT", name: "_titanos.new.com.au", value: "titanos-verify=abc" } });
  return respond(route, 404, { error: "not_found" });
};
const b = await chromium.launch();
const errors = [];
async function open(viewport, signed = true) {
  const ctx = await b.newContext({ viewport, isMobile: viewport.width < 600, hasTouch: viewport.width < 600 });
  if (signed) await ctx.addInitScript((s) => { try { localStorage.setItem("titanos.session", s); } catch {} }, SESSION);
  await ctx.route("https://titanos.tech/api/portal/**", handle);
  const pg = await ctx.newPage(); pg.on("pageerror", (e) => errors.push(String(e)));
  await pg.goto(base + "/app/estate", { waitUntil: "load" });
  return { ctx, pg };
}
const noHScroll = (pg) => pg.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
try {
  // 1 phone, tenant with owner levels
  let { ctx, pg } = await open({ width: 390, height: 844 });
  await pg.waitForSelector("text=Your domains >> nth=0"); await pg.waitForSelector('ul[aria-label="Domains"]');
  const tiles = await pg.locator('section[aria-label="Summary"] > div').allInnerTexts();
  ok(tiles.length === 3 && /DOMAINS\s*\n?\s*3/i.test(tiles[0].replace(/\n+/g, "\n")) && /VERIFIED\s*\n?\s*2/i.test(tiles[1].replace(/\n+/g, "\n")) && /OPEN QUESTS\s*\n?\s*2/i.test(tiles[2].replace(/\n+/g, "\n")), `phone: tiles domains 3, verified 2, open quests 2 (got ${JSON.stringify(tiles)})`);
  ok((await pg.locator('ul[aria-label="Domains"] > li').count()) === 3, "phone: one card per domain");
  ok((await pg.locator('[role="img"][aria-label="Level 4 of 10"]').count()) === 1, "phone: level 4 of 10 segment bar on the matched domain");
  ok((await pg.locator('[role="img"][aria-label="Level 4 of 10"] > span').count()) === 10, "phone: 10 segments");
  const body = await pg.locator("body").innerText();
  ok(/Level not recorded yet/.test(body), "phone: unmatched domain says level not recorded yet (never 0)");
  ok(/COULD NOT BE READ/.test(body) && /NOT VERIFIED/.test(body) && /VERIFIED/.test(body), "phone: state pills carry text labels");
  ok(/Data source: SYNTHETIC test adapter/.test(body), "phone: data source label kept");
  ok(await noHScroll(pg), "phone: no sideways page scroll");
  const lastH2 = await pg.locator("main h2").last().innerText();
  ok(/Add a domain/i.test(lastH2), "phone: add-domain card is the last section");
  ok((await pg.locator("button", { hasText: /^Verify$/ }).first().evaluate((e) => e.getBoundingClientRect().height)) >= 44, "phone: Verify button is 44px tall");
  // add domain flow
  await pg.fill("#add-domain", "new.com.au"); await pg.click("text=Add domain >> nth=-1");
  await pg.waitForSelector("text=Publish a TXT record");
  ok(/_titanos\.new\.com\.au/.test(await pg.locator("main.pp-main").innerText()), "phone: add shows the TXT record to publish");
  ok(scenario.hits.includes("POST /enterprise/t1/assets"), "phone: admin add uses the tenant assets endpoint");
  // table fallback
  await pg.click('button:has-text("Table")');
  ok((await pg.locator('button[aria-pressed="true"]').innerText()) === "Table", "phone: table toggle pressed");
  const row = pg.locator("tbody tr").first();
  ok((await row.locator("td").first().evaluate((e) => getComputedStyle(e).display)) === "flex", "phone: table rows stack as cards");
  ok((await row.locator('td[data-label="Level"]').innerText()).includes("4 of 10"), "phone: table cell carries its column label and level");
  ok(await noHScroll(pg), "phone: table view has no sideways page scroll");
  await ctx.close();

  // 2 desktop table
  ({ ctx, pg } = await open({ width: 1440, height: 900 }));
  await pg.waitForSelector('ul[aria-label="Domains"]');
  await pg.click('button:has-text("Table")');
  ok((await pg.locator("thead").evaluate((e) => getComputedStyle(e).position)) !== "absolute", "desktop: real table header shown");
  ok((await pg.locator('thead th[scope="col"]').count()) >= 6, "desktop: column headers with scope");
  await ctx.close();

  // 3 owner only (no tenant)
  scenario.tenants = []; scenario.mine = { domains: [{ id: "d1", domain: "smithplumbing.com.au", verified: true }, { id: "d2", domain: "other.com.au", verified: false }] };
  ({ ctx, pg } = await open({ width: 390, height: 844 }));
  await pg.waitForSelector('ul[aria-label="Domains"]');
  ok((await pg.locator('ul[aria-label="Domains"] > li').count()) === 2, "owner only: cards from the account domains");
  ok(/Level 4 of 10/.test(await pg.locator("body").innerText()), "owner only: level joined from the owner API");
  await ctx.close();

  // 4 empty
  scenario.mine = { domains: [] }; scenario.owner = { domains: [] };
  ({ ctx, pg } = await open({ width: 390, height: 844 }));
  await pg.waitForSelector("text=No domains yet");
  const et = await pg.locator("section[aria-label=Summary]").innerText();
  ok(/Unknown/.test(et), "empty: open quests tile says Unknown, not 0");
  ok((await pg.locator("#add-domain").count()) === 1, "empty: add-domain card still offered");
  await ctx.close();

  // 5 error then retry
  scenario.fail = true;
  ({ ctx, pg } = await open({ width: 390, height: 844 }));
  await pg.waitForSelector('main.pp-main [role="alert"]');
  ok(/We could not load this/.test(await pg.locator('main.pp-main [role="alert"]').innerText()), "error: plain error state");
  scenario.fail = false; scenario.tenants = [{ id: "t1", slug: "smith", name: "Smith Group", kind: "enterprise", role: "viewer" }]; scenario.estate = estateView; scenario.owner = ownerRows;
  await pg.locator("main.pp-main button", { hasText: "Try again" }).first().click(); await pg.waitForSelector('ul[aria-label="Domains"]');
  ok((await pg.locator('main.pp-main [role="alert"]').count()) === 0, "error: Try again recovers and the alert goes");
  ok(/Only an admin/.test(await pg.locator("main.pp-main").innerText()) && (await pg.locator("button", { hasText: /^Verify$/ }).count()) === 0, "viewer: no Verify buttons, add card explains");
  await ctx.close();

  // 6 signed out
  ({ ctx, pg } = await open({ width: 390, height: 844 }, false));
  await pg.waitForSelector("text=Sign in to see your domains");
  ok((await pg.locator('a[href="/app/login"], a[href="/app/login/"]').count()) >= 1, "signed out: link to log in");
  await ctx.close();
  ok(errors.length === 0, `no page errors (${errors.join(" | ")})`);
} finally { await b.close(); srv.close(); }
console.log(`${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
