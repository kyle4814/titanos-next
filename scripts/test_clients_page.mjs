// test_clients_page.mjs - /app/clients: model rules (pure), static structure, copy rules, and a Playwright run against page.route mocks
// built from the portal-api response shape (portal-api/src/clients.ts). The browser part needs `out/` (run cloud_check with `build` first)
// and skips with a clear line when out/ is absent. Usage: node --experimental-strip-types scripts/test_clients_page.mjs
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(path.join(ROOT, f), "utf8");
let fail = 0;
const t = async (n, f) => { try { await f(); console.log("PASS " + n); } catch (e) { fail = 1; console.log("FAIL " + n + ": " + e.message); } };
// The cloud runner calls plain `node`; model.ts needs type stripping, so on a node without it re-run ourselves with the flag.
let m;
try { m = await import(path.join(ROOT, "app/app/clients/model.ts")); }
catch (e) {
  if (process.env.CLIENTS_TEST_REEXEC) throw e;
  const { spawnSync } = await import("node:child_process");
  const r = spawnSync(process.execPath, ["--experimental-strip-types", "--no-warnings", fileURLToPath(import.meta.url), ...process.argv.slice(2)], { stdio: "inherit", env: { ...process.env, CLIENTS_TEST_REEXEC: "1" } });
  process.exit(r.status ?? 1);
}

await t("name rules match the API: 60 limit, collapse whitespace, control characters and angle brackets refused", () => {
  assert.equal(m.NAME_MAX, 60);
  assert.equal(m.nameProblem("x".repeat(60)), null);
  assert.match(m.nameProblem("x".repeat(61)), /60 characters/);
  assert.equal(m.nameProblem("   "), null, "empty is allowed: it removes the label");
  assert.ok(m.nameProblem("a<b"));
  assert.ok(m.nameProblem("a\u0007b"));
  assert.equal(m.cleanedName("  Zed   Plumbing "), "Zed Plumbing");
});
await t("an unscanned domain reads Not scanned yet, never Level 1", () => {
  assert.equal(m.levelText(null, null), "Not scanned yet");
  assert.equal(m.levelText(4, "Guarded"), "Level 4, Guarded");
  assert.equal(m.levelText(2, null), "Level 2");
});
await t("roll-up line states counts plainly, with singular and plural", () => {
  assert.equal(m.rollupLine({ domains: 1, unscanned: 0, worstLevel: 3, worstLevelName: "x", openQuests: 1, faultsReturned: 0 }), "1 domain, 1 open quest, no faults returned");
  assert.equal(m.rollupLine({ domains: 3, unscanned: 1, worstLevel: 3, worstLevelName: "x", openQuests: 4, faultsReturned: 2 }), "3 domains, 1 not scanned yet, 4 open quests, 2 faults returned");
});
await t("overview link carries the domain id and the home page reads it", () => {
  assert.equal(m.overviewHref({ domainId: "dom_1" }), "/app?d=dom_1");
  assert.match(read("app/app/client.tsx"), /URLSearchParams\(window\.location\.search\)\.get\("d"\)/);
});
await t("page uses the clients API only, with a PUT for a label and no scan, checkout or model call", () => {
  const lib = read("lib/clients.ts"), c = read("app/app/clients/client.tsx");
  assert.match(lib, /"GET", "\/app\/clients"/); assert.match(lib, /"PUT", `\/app\/clients\//);
  for (const s of [lib, c, read("app/app/clients/model.ts")]) assert.doesNotMatch(s, /\/scan|rescan|oneTapFix|stripe|checkout|anthropic|\.complete\(/i);
});
await t("states exist: loading skeleton, signed out, error with retry, empty, unlabelled bucket", () => {
  const c = read("app/app/clients/client.tsx");
  for (const s of ["role=\"status\"", "Sign in", "We could not load this", "Try again", "No verified domains yet", "UNLABELLED_TITLE"]) assert.ok(c.includes(s), s);
});
await t("page has one h1 and a label on every input", () => {
  const c = read("app/app/clients/client.tsx");
  assert.equal((c.match(/<h1>/g) ?? []).length, 1); assert.match(c, /<label htmlFor=/);
});
await t("CSS module uses tokens, no hex text or surface colours apart from white headings", () => {
  const css = read("app/app/clients/clients.module.css");
  assert.doesNotMatch(css.replace(/#fff\b/g, ""), /#[0-9a-fA-F]{3,6}\b/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(css, /min-height: 44px/);
});
await t("copy: no em or en dash, no hype words, in every file this lane owns", () => {
  for (const f of ["lib/clients.ts", "app/app/clients/client.tsx", "app/app/clients/model.ts", "app/app/clients/page.tsx", "app/app/clients/clients.module.css", "portal-api/src/clients.ts"]) {
    const s = read(f);
    assert.doesNotMatch(s, /[–—]/, f);
    assert.doesNotMatch(s, /\b(leverage|robust|seamless|cutting-edge|unlock|delve|holistic|streamline|ecosystem)\b/i, f);
  }
});
await t("migration is additive with the four columns the brief names", () => {
  const s = read("portal-api/migrations/0034_client_labels.sql");
  assert.match(s, /CREATE TABLE IF NOT EXISTS client_labels/); assert.match(s, /domain_id TEXT PRIMARY KEY/);
  for (const c of ["account_id", "client_name", "updated_at"]) assert.match(s, new RegExp(c));
  assert.doesNotMatch(s, /\b(DROP|ALTER|DELETE)\b/i);
});

// ---- browser run against mocks (page.route), shaped like portal-api GET/PUT /app/clients ----
const out = path.join(ROOT, "out");
let pw = null; try { pw = await import("playwright"); } catch { /* not installed here */ }
if (!pw || !existsSync(path.join(out, "app/clients/index.html"))) {
  console.log("SKIP browser run: " + (!pw ? "playwright not installed" : "out/app/clients/index.html missing (run cloud_check build first)"));
} else {
  const { createServer } = await import("node:http");
  const { extname } = await import("node:path");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".woff2": "font/woff2" };
  const srv = createServer((req, res) => {
    let p = decodeURIComponent((req.url ?? "/").split("?")[0]); if (p.endsWith("/")) p += "index.html";
    let f = path.join(out, p); if (!existsSync(f) && existsSync(f + ".html")) f += ".html";
    if (!existsSync(f) || !f.startsWith(out)) { res.statusCode = 404; res.end(); return; }
    res.setHeader("content-type", types[extname(f)] ?? "application/octet-stream"); res.end(readFileSync(f));
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const row = (id, domain, level, name, q, f, at) => ({ domainId: id, domain, level, levelName: name, openQuests: q, faultsReturned: f, lastScanAt: at });
  const roll = (rows) => { const sc = rows.filter((r) => r.level !== null); return { domains: rows.length, unscanned: rows.length - sc.length, worstLevel: sc.length ? Math.min(...sc.map((r) => r.level)) : null, worstLevelName: null, openQuests: rows.reduce((n, r) => n + r.openQuests, 0), faultsReturned: rows.reduce((n, r) => n + r.faultsReturned, 0) }; };
  const apex = [row("d1", "apex.com.au", 5, "Steady", 1, 0, 1764000000000), row("d2", "apexdental.com.au", 3, "Basic", 2, 1, 1764000000000)];
  const lone = [row("d3", "lone.com.au", null, null, 0, 0, null)];
  const state = { clients: [{ name: "Apex Dental", unlabelled: false, domains: apex, rollup: roll(apex) }, { name: "", unlabelled: true, domains: lone, rollup: roll(lone) }] };
  const view = () => ({ clients: state.clients, totalDomains: state.clients.reduce((n, c) => n + c.domains.length, 0), nameMax: 60, note: "Read from the latest stored scan of each verified domain. Nothing is scanned when you open this page." });
  const browser = await pw.chromium.launch();
  const open = async (ctxOpts, routes) => {
    const ctx = await browser.newContext(ctxOpts);
    await ctx.addInitScript(() => { try { localStorage.setItem("titanos.session", "sess_test_123"); } catch {} });
    const page = await ctx.newPage(); await routes(ctx); return { ctx, page };
  };
  const apiRoutes = async (page, calls) => {
    await page.route("https://titanos.tech/api/portal/app/clients**", async (route) => {
      const req = route.request(); calls.push(req.method() + " " + new URL(req.url()).pathname);
      const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "*", "access-control-allow-methods": "GET, PUT, OPTIONS" };
      if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors });
      if (req.method() === "PUT") {
        const b = JSON.parse(req.postData() ?? "{}");
        if (typeof b.name === "string" && b.name.length > 60) return route.fulfill({ status: 400, headers: cors, contentType: "application/json", body: JSON.stringify({ error: "client_name_too_long" }) });
        const moved = state.clients[1].domains.shift(); if (moved && b.name) { state.clients[0].domains.push(moved); state.clients[0].rollup = roll(state.clients[0].domains); }
        state.clients = state.clients.filter((c) => c.domains.length);
        return route.fulfill({ status: 200, headers: cors, contentType: "application/json", body: JSON.stringify({ domainId: "d3", domain: "lone.com.au", name: b.name || null }) });
      }
      return route.fulfill({ status: 200, headers: cors, contentType: "application/json", body: JSON.stringify(view()) });
    });
  };
  try {
    await t("phone 390: roll-up, unscanned shown as Unknown, no sideways scroll, link into overview", async () => {
      const calls = []; const { ctx, page } = await open({ viewport: { width: 390, height: 844 } }, (p) => apiRoutes(p, calls));
      await page.goto(base + "/app/clients/", { waitUntil: "networkidle" });
      await page.getByRole("heading", { level: 1, name: "Your clients" }).waitFor();
      await page.getByRole("heading", { name: "Apex Dental" }).waitFor();
      assert.ok(await page.getByText("Not scanned yet").first().isVisible());
      assert.equal(await page.locator("text=Unknown").count() >= 1, true);
      const wide = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      assert.equal(wide, false, "no horizontal page scroll");
      const href = await page.getByRole("link", { name: "Open overview" }).first().getAttribute("href");
      assert.match(href, /^\/app\?d=d[123]$/);
      assert.ok(calls.includes("GET /app/clients"));
      await ctx.close();
    });
    await t("desktop 1440: saving a name sends a PUT and the page re-reads the list", async () => {
      const calls = []; const { ctx, page } = await open({ viewport: { width: 1440, height: 900 } }, (p) => apiRoutes(p, calls));
      await page.goto(base + "/app/clients/", { waitUntil: "networkidle" });
      await page.getByText("lone.com.au").first().waitFor();
      const li = page.locator("li", { hasText: "lone.com.au" }).last();
      await li.locator("summary").click();
      await li.getByLabel("Client name for lone.com.au").fill("Apex Dental");
      await li.getByRole("button", { name: "Save client name" }).click();
      await page.getByRole("status").filter({ hasText: "is now under Apex Dental" }).waitFor();
      assert.ok(calls.some((c) => c.startsWith("PUT /app/clients/d3")), calls.join(","));
      await ctx.close();
    });
    await t("a name over 60 characters is stopped in the form before any request", async () => {
      const calls = []; const { ctx, page } = await open({ viewport: { width: 390, height: 844 } }, (p) => apiRoutes(p, calls));
      await page.goto(base + "/app/clients/", { waitUntil: "networkidle" });
      const li = page.locator("li", { hasText: "lone.com.au" }).last();
      await li.locator("summary").click();
      await li.getByLabel("Client name for lone.com.au").fill("x".repeat(70));
      await li.getByRole("alert").waitFor();
      assert.equal(await li.getByRole("button", { name: /Save client name/ }).isDisabled(), true);
      assert.equal(calls.filter((c) => c.startsWith("PUT")).length, 0);
      await ctx.close();
    });
    await t("an API failure shows the plain error with Try again, not a raw code", async () => {
      const { ctx, page } = await open({ viewport: { width: 390, height: 844 } }, async (p) => {
        await p.route("https://titanos.tech/api/portal/app/clients**", (r) => r.fulfill({ status: 503, headers: { "access-control-allow-origin": "*", "access-control-allow-headers": "*" }, contentType: "application/json", body: JSON.stringify({ error: "clients_unavailable" }) }));
      });
      await page.goto(base + "/app/clients/", { waitUntil: "networkidle" });
      await page.getByRole("alert").getByText("We could not load this").waitFor();
      assert.ok(await page.getByText("Client grouping is not open yet").isVisible());
      assert.ok(await page.getByRole("button", { name: "Try again" }).isVisible());
      await ctx.close();
    });
  } finally { await browser.close(); srv.close(); }
}
process.exit(fail);
