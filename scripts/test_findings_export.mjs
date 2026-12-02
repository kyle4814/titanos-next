// Findings export: pure CSV tests always run; the browser test runs when the built static export (out/) exists.
// Usage: node scripts/test_findings_export.mjs [out]   (cloud_check <sha> build test:scripts/test_findings_export.mjs for the browser part)
import fs from "node:fs"; import path from "node:path"; import http from "node:http";
import { BOM, COLUMNS, buildCsv, field, guard, filterRows, fileName, rowCells } from "../app/app/export/csv.ts";

let fails = 0, passes = 0;
const ok = (c, m) => { console.log((c ? "ok   " : "FAIL ") + m); c ? passes++ : fails++; };
const now = Date.now();
const row = (o = {}) => ({ domainId: "d1", domain: "smith.com.au", check: "DMARC", state: "OPEN", status: "fail", detail: "p=none", unreadable: false, firstSeenAt: now, provenAt: null, regressedAt: null, proof: null, ...o });

// Column order and header
ok(COLUMNS.join("|") === "Domain|Check|State|State meaning|Detail|First seen|Proven fixed at|Fault returned at|Proof detail|Could not be read", "column order is fixed");
const empty = buildCsv([]);
ok(empty === BOM + COLUMNS.map((c) => `"${c}"`).join(",") + "\r\n", "empty set yields the header only");
ok(empty.charCodeAt(0) === 0xFEFF, "starts with a UTF-8 BOM");
const one = buildCsv([row()]).slice(1).split("\r\n");
ok(one.length === 3 && one[2] === "", "one row is header plus one line, CRLF ended");
ok(one[1].startsWith('"smith.com.au","DMARC","OPEN","Not fixed yet","p=none"'), "row cells follow the column order");
ok(rowCells(row()).length === COLUMNS.length, "every row has one cell per column");

// Escaping
ok(field('say "hi"') === '"say ""hi"""', "quotes are doubled");
ok(field("a,b\nc") === '"a,b\nc"', "commas and newlines stay inside quotes");
ok(field(null) === '""' && field(undefined) === '""', "null and undefined are empty");
ok(field("café ✓") === '"café ✓"', "unicode passes through");

// Injection guard
for (const bad of ["=1+1", "+cmd", "-2+3", "@SUM(A1)", "\t=1", "\r=1"]) ok(guard(bad) === "'" + bad && field(bad).startsWith(`"'`), `guard prefixes ${JSON.stringify(bad)}`);
ok(guard("safe=1") === "safe=1" && guard("") === "", "guard leaves safe text alone");
const inj = buildCsv([row({ detail: '=HYPERLINK("http://x")', domain: "@evil", check: "-x" })]);
ok(inj.includes(`"'=HYPERLINK(""http://x"")"`) && inj.includes(`"'@evil"`) && inj.includes(`"'-x"`), "injection guard applies to the built file");

// Dates and state meaning
const proven = buildCsv([row({ state: "PROVEN_FIXED", provenAt: Date.UTC(2026, 10, 12, 1, 2, 3), proof: { scanId: "s1", at: 1, detail: "Re-scan passed" } })]);
ok(proven.includes("2026-11-12T01:02:03.000Z") && proven.includes("Proven fixed by re-scan") && proven.includes("Re-scan passed"), "proven row carries date, meaning and proof");
ok(buildCsv([row({ unreadable: true })]).includes('"yes"'), "unreadable is flagged");

// Filters
const rows = [row(), row({ domainId: "d2", domain: "b.com", state: "REGRESSED" }), row({ check: "SPF", state: "PROVEN_FIXED" })];
ok(filterRows(rows, "all", "all").length === 3, "no filter keeps all");
ok(filterRows(rows, "d1", "all").length === 2, "domain filter");
ok(filterRows(rows, "all", "REGRESSED").length === 1, "state filter");
ok(filterRows(rows, "d2", "OPEN").length === 0 && buildCsv(filterRows(rows, "d2", "OPEN")) === empty, "filters that match nothing give the header only");
ok(fileName("Smith Plumbing.com.au", new Date("2026-12-01T00:00:00Z")) === "titanos-findings-smith-plumbing.com.au-2026-12-01.csv", "file name is safe and dated");
ok(fileName("") .startsWith("titanos-findings-all-domains-"), "file name falls back");

// Browser part (needs the built export)
const out = path.resolve(process.argv[2] || "out");
const page = ["app/export.html", "app/export/index.html"].map((p) => path.join(out, p)).find((p) => fs.existsSync(p));
if (!page) console.log("skip browser part: no built out/app/export (run build first)");
else {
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
  await new Promise((go) => srv.listen(0, "127.0.0.1", go));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const findings = [
    row({ detail: "=cmd|' /C calc'!A0" }),
    row({ domainId: "d2", domain: "b.com", check: "SPF", state: "REGRESSED", detail: "Record gone" }),
    row({ check: "DKIM", state: "PROVEN_FIXED", detail: "ok", provenAt: now, proof: { scanId: "s", at: now, detail: "passed" } }),
  ];
  const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" };
  const b = await chromium.launch();
  try {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, acceptDownloads: true });
    await ctx.addInitScript(() => { try { localStorage.setItem("titanos.session", "sess_test"); } catch {} });
    await ctx.route("https://titanos.tech/api/portal/**", (route) => {
      const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0];
      if (req.method() === "OPTIONS") return route.fulfill({ status: 204, headers: cors });
      const body = p === "/app/findings" ? { findings, counts: { total: 3, open: 1, regressed: 1, proven: 1, unknown: 0, monitoring: 0 } } : p === "/me" ? { id: "a", email: "o@x.au", seat: "owner" } : { error: "not_found" };
      return route.fulfill({ status: p === "/app/findings" || p === "/me" ? 200 : 404, contentType: "application/json", headers: cors, body: JSON.stringify(body) });
    });
    const pg = await ctx.newPage(); const errors = []; pg.on("pageerror", (e) => errors.push(String(e)));
    await pg.goto(base + "/app/export", { waitUntil: "load" });
    await pg.waitForSelector("table");
    ok(await pg.locator("h1").count() === 1, "browser: one h1");
    ok(await pg.locator("tbody tr").count() === 3, "browser: all three findings listed");
    const dl = async () => { const [d] = await Promise.all([pg.waitForEvent("download"), pg.click("text=DOWNLOAD CSV")]); return { name: d.suggestedFilename(), text: fs.readFileSync(await d.path(), "utf8") }; };
    const all = await dl();
    ok(/^titanos-findings-all-domains-\d{4}-\d\d-\d\d\.csv$/.test(all.name), "browser: download file name");
    ok(all.text.charCodeAt(0) === 0xFEFF && all.text.includes(`"'=cmd|' /C calc'!A0"`), "browser: BOM and injection guard in the downloaded file");
    ok(all.text.trim().split("\r\n").length === 4, "browser: header plus three rows");
    await pg.selectOption("#x-dom", "d2");
    const f1 = await dl(); ok(f1.text.trim().split("\r\n").length === 2 && f1.text.includes("Record gone"), "browser: domain filter narrows the file");
    await pg.selectOption("#x-dom", "all"); await pg.selectOption("#x-st", "PROVEN_FIXED");
    const f2 = await dl(); ok(f2.text.trim().split("\r\n").length === 2 && f2.text.includes("DKIM"), "browser: state filter narrows the file");
    await pg.emulateMedia({ media: "print" });
    ok(!(await pg.locator("text=DOWNLOAD CSV").isVisible()), "browser: print view hides the buttons");
    ok(await pg.locator("table").isVisible(), "browser: print view keeps the table");
    ok(errors.length === 0, "browser: no page errors " + errors.join(";"));
    await ctx.close();
  } finally { await b.close(); srv.close(); }
}
console.log(`${passes} passed, ${fails} failed`);
process.exit(fails ? 1 : 0);
