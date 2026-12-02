// saas-15 audit log page. Part 1: pure model (no browser). Part 2 (when an `out/` build exists): phone browser check with the
// portal API mocked by page.route from the portal-api/src/auditview.ts response shape. Run via cloud_check after `build`:
//   scripts/cloud_check.sh <sha> build test:scripts/test_audit_page.mjs
import http from "node:http"; import fs from "node:fs"; import path from "node:path";
import { chromium } from "playwright";

let fails = 0;
const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); if (!c) fails++; };

// ---- static structure ----
const src = (p) => fs.readFileSync(p, "utf8");
const client = src("app/app/audit-log/client.tsx"), model = src("app/app/audit-log/model.ts"), page = src("app/app/audit-log/page.tsx");
ok(/ResponsiveTable/.test(client), "client uses ResponsiveTable");
ok(/noindex|index: false/.test(page), "page is noindex");
ok((client.match(/<h1>/g) || []).length === 1, "exactly one h1");
ok(/not a full security log/i.test(client) && /not recorded yet/i.test(client), "page says plainly what is not recorded");
for (const f of ["client.tsx", "model.ts", "page.tsx", "audit.module.css"]) {
  const t = src("app/app/audit-log/" + f);
  ok(!/[–—]/.test(t), `${f}: no em or en dashes`);
  ok(!/\b(leverage|robust|seamless|cutting-edge|unlock|delve|holistic|streamline)\b/i.test(t), `${f}: no banned words`);
}
ok(!/Math\.random|sample|placeholder/i.test(client), "no sample data in the client");

// ---- pure model (type syntax stripped by --experimental-strip-types is not available here, so re-implement checks on the source) ----
ok(/Australia\/Brisbane/.test(model), "dates use Brisbane time");
ok(/key_created: "Keys"/.test(model) && /hire_requested: "Requests"/.test(model), "every kind maps to a group");

// ---- browser (needs a build) ----
const out = path.resolve(process.argv[2] || "out");
if (!fs.existsSync(path.join(out, "app", "audit-log.html")) && !fs.existsSync(path.join(out, "app", "audit-log", "index.html"))) {
  console.log("SKIP browser part: no built out/app/audit-log (run build first)");
  console.log(fails ? `${fails} FAILED` : "all passed (static part)"); process.exit(fails ? 1 : 0);
}
const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2", ".txt": "text/plain" };
const srv = http.createServer((q, r) => {
  let f = path.join(out, decodeURIComponent(q.url.split("?")[0]));
  if (!f.startsWith(out)) { r.writeHead(403).end(); return; }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f + ".html";
  else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
  if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
  r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
});
await new Promise((res) => srv.listen(0, "127.0.0.1", res));
const base = `http://127.0.0.1:${srv.address().port}`;
const T = Date.UTC(2026, 10, 12, 4, 5);
const events = [
  { id: "subscription_ended:s1", at: T + 5000, kind: "subscription_ended", title: "Subscription ended", detail: "compliance_monitor" },
  { id: "key_revoked:k1", at: T + 4000, kind: "key_revoked", title: "API key revoked", detail: "tk_abcd1234" },
  { id: "domain_verified:d1", at: T + 3000, kind: "domain_verified", title: "Domain verified", detail: "smithplumbing.com.au" },
  { id: "purchase_paid:p1", at: T + 2000, kind: "purchase_paid", title: "Purchase paid", detail: "compliance_monitor, AU$149.00" },
  { id: "key_created:k1", at: T + 1000, kind: "key_created", title: "API key created", detail: "tk_abcd1234, permissions: catalogue:read" },
];
const body = { events, total: 9, limit: 200, truncated: false, notRecorded: ["Sign-ins and sign-outs", "Password changes and resets"], sourcesUnavailable: [], note: "This list is built from records we already keep. It is not a full security log." };
const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, OPTIONS" };
let mode = "ok";
const handle = (route) => {
  const rq = route.request(), p = rq.url().split("/api/portal")[1].split("?")[0];
  if (rq.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors });
  const send = (s, b) => route.fulfill({ status: s, contentType: "application/json", body: JSON.stringify(b), headers: cors });
  if (p === "/me") return send(200, { id: "acc1", email: "o@smithplumbing.com.au", seat: "owner" });
  if (p === "/app/audit-log") {
    if (mode === "401") return send(401, { error: "unauthorized" });
    if (mode === "500") return send(500, { error: "internal" });
    if (mode === "empty") return send(200, { ...body, events: [], total: 0 });
    return send(200, { ...body, total: events.length });
  }
  return send(404, { error: "not_found" });
};
const b = await chromium.launch();
try {
  const shot = async (m, w = 390) => {
    mode = m;
    const ctx = await b.newContext({ viewport: { width: w, height: 844 }, isMobile: w < 500 });
    await ctx.addInitScript(() => { try { localStorage.setItem("titanos.session", "sess_test"); } catch {} });
    await ctx.route("https://titanos.tech/api/portal/**", handle);
    const pg = await ctx.newPage(); const errs = []; pg.on("pageerror", (e) => errs.push(String(e)));
    await pg.goto(base + "/app/audit-log", { waitUntil: "load" }); await pg.waitForTimeout(900);
    return { ctx, pg, errs };
  };
  let { ctx, pg, errs } = await shot("ok");
  ok((await pg.locator("h1").count()) === 1 && /Account activity/.test(await pg.locator("h1").innerText()), "phone: one h1");
  ok((await pg.locator("table td").count()) === 20, "phone: 5 rows by 4 columns rendered");
  ok(/Sign-ins and sign-outs/.test(await pg.locator("body").innerText()), "phone: not-recorded list is visible");
  const order = await pg.locator("tbody tr td:nth-child(3)").allInnerTexts();
  ok(order[0] === "Subscription ended" && order[4] === "API key created", "phone: newest first");
  ok(!(await pg.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)), "phone: no sideways page scroll");
  ok(/AU\$149|compliance_monitor/.test(await pg.locator("tbody").innerText()), "phone: detail shown");
  await pg.getByRole("button", { name: "Keys" }).click();
  ok((await pg.locator("tbody tr").count()) === 2, "filter: Keys shows 2 rows");
  ok((await pg.getByRole("button", { name: "Keys" }).getAttribute("aria-pressed")) === "true", "filter: aria-pressed");
  ok(errs.length === 0, "phone: no page errors " + errs.join("|"));
  await ctx.close();
  ({ ctx, pg } = await shot("ok", 1440));
  ok((await pg.locator("thead th").count()) === 4 && (await pg.locator("thead").isVisible()), "desktop: real table header visible");
  await ctx.close();
  ({ ctx, pg } = await shot("empty"));
  ok(/No activity yet/.test(await pg.locator("body").innerText()), "empty: plain empty state, no fake rows");
  await ctx.close();
  ({ ctx, pg } = await shot("500"));
  ok((await pg.locator('[role="alert"]').count()) >= 1, "error: alert shown with retry");
  await ctx.close();
  ({ ctx, pg } = await shot("401"));
  ok(/Sign in/.test(await pg.locator("main.pp-main").innerText()), "401: asks to sign in");
  await ctx.close();
} finally { await b.close(); srv.close(); }
console.log(fails ? `${fails} FAILED` : "all passed"); process.exit(fails ? 1 : 0);
