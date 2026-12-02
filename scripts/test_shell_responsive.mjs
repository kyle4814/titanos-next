// Responsive shell pass (saas-08). Part 1 is static: breakpoints only 560/760/900, min-width queries, 44px targets,
// no fixed widths over 390px, safe-area padding, Account hub back link. Part 2 is a browser check on the built export
// (out/, phone 390 and desktop 1440, API mocked with page.route); it runs only when out/ exists, so cloud_check <sha> build test:scripts/test_shell_responsive.mjs.
import { readFileSync, existsSync } from "node:fs";
let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const css = {
  "portal.css app-shell block": (() => { const t = read("app/app/portal.css"); const i = t.indexOf("/* ===== App shell"); return i < 0 ? "" : t.slice(i); })(),
  "scans.module.css": read("app/app/scans/scans.module.css"),
  "hire.module.css": read("app/app/hire/hire.module.css"),
  "autofix.module.css": read("app/app/autofix/autofix.module.css"),
};
ok(css["portal.css app-shell block"].length > 500, "app-shell block found in portal.css");
for (const [name, t] of Object.entries(css)) {
  const queries = [...t.matchAll(/@media\s*\(([^)]*)\)/g)].map((m) => m[1]);
  for (const q of queries) {
    if (/prefers-reduced-motion|print/.test(q)) continue;
    const m = /^(min|max)-width:\s*(\d+)px$/.exec(q.trim());
    ok(!!m && m[1] === "min" && ["560", "760", "900"].includes(m[2]), `${name}: breakpoint (${q}) is min-width 560, 760 or 900`);
  }
  for (const m of t.replace(/@media[^{]*\{/g, "{").matchAll(/(?<![-\w])(?:width|min-width|flex-basis)\s*:\s*(\d+)px/g)) ok(Number(m[1]) <= 390, `${name}: fixed width ${m[1]}px fits 390`);
}
const shell = css["portal.css app-shell block"];
ok(/\.ap-nav__link \{[^}]*min-height: var\(--ap-tabs\)/.test(shell) && /--ap-tabs: 64px/.test(shell), "tab links are at least 44px (64px)");
ok(/\.ap-top__out \{[^}]*min-height: 44px; min-width: 44px/.test(shell), "top bar button 44px");
ok(/\.ap-brand \{[^}]*min-height: 44px/.test(shell), "brand link 44px");
ok(/\.ap-back \{[^}]*min-height: 44px/.test(shell), "back link 44px");
ok(/safe-area-inset-bottom/.test(shell) && /safe-area-inset-top/.test(shell) && /safe-area-inset-left/.test(shell), "safe-area padding top, bottom and sides");
ok(/overflow-x: clip/.test(shell), "shell clips sideways overflow");
ok(/\.ap-back \{ display: none; \}/.test(shell.slice(shell.indexOf("min-width: 900px"))), "back link hidden once the side nav shows (900)");
for (const f of ["app/app/scans/scans.module.css", "app/app/hire/hire.module.css", "app/app/autofix/autofix.module.css"]) ok(/min-height: 44px/.test(read(f)), `${f}: 44px targets`);
const shellTsx = read("components/app/AppShell.tsx");
ok(/href="\/app\/account"[^>]*className="ap-back"|className="ap-back"[^>]*href="\/app\/account"/.test(shellTsx) && /signedIn && more &&/.test(shellTsx), "AppShell shows Back to Account on More pages");
ok(/Back to Account/.test(shellTsx), "back link text");
for (const [f, tid] of [["app/app/scans/client.tsx", "scans-loading"], ["app/app/hire/client.tsx", "hire-loading"], ["app/app/autofix/client.tsx", "autofix-loading"]]) {
  const t = read(f);
  ok(t.includes(tid) && /role="alert"/.test(t) && /role="status"/.test(t), `${f}: loading (status) and error (alert) states`);
}
ok(!/[–—]/.test(["components/app/AppShell.tsx", "app/app/scans/client.tsx", "app/app/hire/client.tsx", "app/app/autofix/client.tsx"].map(read).join("")), "no em or en dashes in client copy");

// ---- Part 2: browser, only when the static export exists.
const outDir = process.argv[2] || "out";
if (existsSync(new URL("../" + outDir + "/app/scans.html", import.meta.url)) || existsSync(new URL("../" + outDir + "/app/scans/index.html", import.meta.url))) {
  const http = await import("node:http"), fs = await import("node:fs"), path = await import("node:path");
  const { chromium } = await import("playwright");
  const root = path.resolve(outDir);
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2" };
  const srv = http.createServer((q, r) => {
    let f = path.join(root, decodeURIComponent(q.url.split("?")[0]));
    if (!f.startsWith(root)) { r.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f.replace(/[\\/]+$/, "") + ".html";
    else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
    if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
    r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((go) => srv.listen(0, "127.0.0.1", go));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const now = Date.now(), SESSION = "sess_test_123";
  const body = (p) => {
    if (p === "/me") return { id: "acc1", email: "owner@smithplumbing.com.au", seat: "owner" };
    if (p === "/app/domains") return { domains: [{ id: "d1", domain: "smithplumbing.com.au", level: 4, levelName: "Locked Down Basics", badge: { level: 3 }, openQuests: 2, lastScanAt: now - 86400000 }] };
    if (p === "/app/domains/d1/scans") return { domainId: "d1", domain: "smithplumbing.com.au", totalScans: 1, shown: 1, scans: [{ at: now - 86400000, scanId: "s1", cause: "manual", grade: "B", score: 78, detail: "ok" }], lastScan: { id: "s1", at: now - 86400000, grade: "B", score: 78 } };
    if (p === "/app/hire") return { requests: [] };
    if (p === "/app/findings") return { findings: [] };
    if (p === "/app/quests") return { open: [], done: [] };
    if (p === "/app/domains/d1") return { domain: "smithplumbing.com.au", level: 4, levelName: "Locked Down Basics", badge: null, findings: [], quests: { open: [], done: [] }, hours: { hours: 0, minutes: 0, label: "0 hours" }, xp: 0, monitor: { active: false }, lastScan: null, events: [] };
    return undefined;
  };
  const browser = await chromium.launch();
  try {
    for (const [label, vp] of [["390", { width: 390, height: 844 }], ["1440", { width: 1440, height: 900 }]]) {
      const ctx = await browser.newContext({ viewport: vp, isMobile: vp.width < 560, hasTouch: vp.width < 560 });
      await ctx.addInitScript((s) => { try { localStorage.setItem("titanos.session", s); } catch {} }, SESSION);
      await ctx.route("https://titanos.tech/api/portal/**", (route) => {
        const p = route.request().url().split("/api/portal")[1].split("?")[0];
        const b = body(p);
        route.fulfill({ status: b === undefined ? 404 : 200, contentType: "application/json", body: JSON.stringify(b === undefined ? { error: "not_found" } : b), headers: { "access-control-allow-origin": "*" } });
      });
      const pg = await ctx.newPage();
      for (const route of ["/app/scans?d=d1", "/app/hire", "/app/autofix"]) {
        await pg.goto(base + route); await pg.waitForSelector("main h1", { timeout: 15000 }); await pg.waitForTimeout(600);
        const m = await pg.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, small: [...document.querySelectorAll("a, button, select")].filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && (r.height < 43.5) && getComputedStyle(e).visibility !== "hidden" && !e.closest("[hidden]") && !e.closest(".ap-nav__side") && !e.matches(".sr-only"); }).map((e) => (e.textContent || e.tagName).trim().slice(0, 30)) }));
        ok(m.sw <= m.cw + 1, `${label}px ${route}: no horizontal scroll (${m.sw} vs ${m.cw})`);
        ok(m.small.length === 0, `${label}px ${route}: tap targets 44px (${m.small.join(" | ") || "all ok"})`);
        const nav = await pg.locator('[data-testid="ap-nav"]').boundingBox();
        if (vp.width < 900) ok(!!nav && nav.y + nav.height >= vp.height - 1 && nav.width <= vp.width + 1, `${label}px ${route}: five-tab bar pinned to the bottom`);
        else ok(!!nav && nav.x === 0 && nav.width > 200 && nav.width < 260, `${label}px ${route}: side nav at 232px`);
        const back = await pg.locator('[data-testid="ap-back"]').count();
        const visible = back ? await pg.locator('[data-testid="ap-back"]').isVisible() : false;
        ok(vp.width < 900 ? visible : !visible, `${label}px ${route}: Back to Account ${vp.width < 900 ? "shown" : "hidden"}`);
      }
      await ctx.close();
    }
  } finally { await browser.close(); srv.close(); }
} else console.log("SKIP browser checks: no built export at " + outDir + "/ (run build first)");
console.log(fail ? `FAIL ${fail}` : "ALL PASS");
process.exit(fail ? 1 : 0);
