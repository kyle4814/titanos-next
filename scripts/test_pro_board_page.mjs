// test_pro_board_page.mjs - saas-24: read only pro job board. Model mapping with a fixture shaped like portal-api board(), myRank()
// and payouts(); non-pro state; empty board; static checks (no claim, no payment, no banned dashes); and, when the static export
// exists (out/), a phone browser check with page.route mocks. Run: node --experimental-strip-types --no-warnings scripts/test_pro_board_page.mjs [out]
import { readFileSync, existsSync } from "node:fs";
import assert from "node:assert/strict";
import path from "node:path";
import http from "node:http";
import fs from "node:fs";
import { mapBoard, mapJob, mapRank, mapPayouts, effortLabel, formatDate, EXAMPLE_FEE_LABEL, NOT_PRO_TEXT, EMPTY_BOARD_TEXT, aud } from "../app/app/pro-board/model.ts";

let passed = 0;
const t = (name, fn) => { fn(); passed++; console.log("ok  ", name); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

const fixture = {
  jobs: [
    { id: "job_1", domainMasked: "s****.com.au", check: "DMARC", severity: "FAIL", tier: "small", payCents: 9900, claimFeeCents: 2900, postedAt: Date.UTC(2026, 10, 12, 3), note: "x" },
    { id: "job_2", domainMasked: "p****.net.au", check: "MTA-STS", severity: "WARN", tier: "large", payCents: 59900, claimFeeCents: 7450, postedAt: Date.UTC(2026, 10, 10, 3), note: "x" },
  ],
  onboarded: true, activeClaims: 1,
};
const rank = { display: "Pro 1234", points: 12, tier: "Silver", provenFixes: 4, holding: 3, regressed: 1, abandoned: 0, holdRate: 75, note: "Rank counts fixes a re-scan proved." };
const pay = { paidCents: 9900, pendingReviewCents: 0, waitingForProofCents: 24900, frozenByDisputeCents: 0, paid: [{ jobId: "job_0", domain: "a.com.au", amountCents: 9900, transferId: "tr_1", at: 1 }], rule: "A payout is released only after our re-scan shows the fault gone." };

t("board maps jobs with pay, fee, effort, date", () => {
  const v = mapBoard(fixture);
  assert.equal(v.jobs.length, 2); assert.equal(v.empty, false); assert.equal(v.onboarded, true); assert.equal(v.activeClaims, 1);
  assert.equal(v.jobs[0].payLabel, "AU$99"); assert.equal(v.jobs[0].feeLabel, "AU$29"); assert.equal(v.jobs[0].feeIsExample, false);
  assert.equal(v.jobs[1].feeLabel, "AU$74.50"); assert.equal(v.jobs[1].effort, "More than an hour");
  assert.equal(v.jobs[0].severityLabel, "FAILING"); assert.equal(v.jobs[0].postedLabel, "12 Nov 2026");
});
t("missing fee falls back to the labelled example range, never a bare number", () => {
  const j = mapJob({ id: "j", check: "SPF", severity: "FAIL", tier: "standard", payCents: 24900 });
  assert.equal(j.feeIsExample, true); assert.match(j.feeLabel, /AU\$29 to AU\$149 \(EXAMPLE\)/);
  assert.equal(j.postedLabel, "Not recorded yet"); assert.equal(j.severity, "FAIL");
});
t("unknown values show Unknown or Not recorded yet, never zero", () => {
  const j = mapJob({}); assert.equal(j.payLabel, "Not recorded yet"); assert.equal(j.effort, "Not recorded yet"); assert.equal(j.severityLabel, "NOT RATED");
  const r = mapRank({}); assert.equal(r.points, "Unknown"); assert.equal(r.holdRate, "Not recorded yet"); assert.equal(r.tier, "Unranked");
  const p = mapPayouts({}); assert.equal(p.paid, "Unknown");
});
t("empty board and junk input", () => {
  for (const x of [{ jobs: [], onboarded: false, activeClaims: 0 }, null, undefined, { jobs: "no" }, { jobs: [null, 3] }]) { const v = mapBoard(x); assert.equal(v.empty, true); assert.equal(v.jobs.length, 0); }
  assert.equal(mapBoard({ jobs: [], onboarded: false }).onboarded, false);
});
t("rank and payouts map", () => {
  const r = mapRank(rank); assert.equal(r.tier, "Silver"); assert.equal(r.points, "12"); assert.equal(r.holdRate, "75%");
  const p = mapPayouts(pay); assert.equal(p.paid, "AU$99"); assert.equal(p.waitingForProof, "AU$249"); assert.equal(p.recent[0].amount, "AU$99");
  assert.equal(mapRank(null), null); assert.equal(mapPayouts(null), null);
});
t("helpers", () => { assert.equal(aud(2900), "AU$29"); assert.equal(effortLabel("small"), "About 20 minutes or less"); assert.equal(formatDate(null), "Not recorded yet"); });
t("non-pro state copy and link", () => {
  assert.equal(NOT_PRO_TEXT, "This account is not a pro seat"); assert.equal(EMPTY_BOARD_TEXT, "No open jobs right now");
  const c = read("app/app/pro-board/client.tsx"); assert.match(c, /href="\/pro"/); assert.match(c, /kind === "not_pro"/);
});
t("loader treats pro_seat_required and 403 as not_pro, 401 as signed out, reads only three GET routes", () => {
  const l = read("lib/proboard.ts"); assert.match(l, /pro_seat_required/); assert.match(l, /kind: "not_pro"/); assert.match(l, /status === 401/);
  assert.match(l, /getBoard\(api\), getRank\(api\), getPayouts\(api\)/);
  for (const bad of ["claimJob", "deliverJob", "startOnboarding", "joinPro", "hireAPro", "disputeJob", "POST", "stripe", "checkout"]) assert.ok(!l.includes(bad), "loader must not use " + bad);
});
t("page is read only: no claim, no payment, no model call, noindex", () => {
  const all = ["client.tsx", "model.ts", "page.tsx"].map((f) => read("app/app/pro-board/" + f)).join("\n") + read("lib/proboard.ts");
  assert.ok(!/claimJob|onClick=\{[^}]*claim|api\.stripe|checkout|openai|anthropic|\.chat\(/i.test(all));
  assert.ok(!/<button[^>]*>\s*Claim/i.test(all));
  assert.match(read("app/app/pro-board/page.tsx"), /index: false/);
});
t("copy: no em or en dashes, no hype words", () => {
  const all = ["client.tsx", "model.ts", "page.tsx", "proboard.module.css"].map((f) => read("app/app/pro-board/" + f)).join("\n") + read("lib/proboard.ts");
  assert.ok(!/[–—]/.test(all)); assert.ok(!/leverage|robust|seamless|cutting-edge|unlock|delve|holistic|streamline|ecosystem/i.test(all));
  assert.ok(EXAMPLE_FEE_LABEL.includes("EXAMPLE"));
});
t("css uses tokens, no hex for text or surfaces apart from the warn amber", () => {
  const css = read("app/app/pro-board/proboard.module.css"); const hex = css.match(/#[0-9a-f]{3,8}\b/gi) ?? [];
  assert.ok(hex.every((h) => h.toLowerCase() === "#fbbf24"), "hex found: " + hex.join(","));
  assert.match(css, /prefers-reduced-motion/); assert.match(css, /focus-visible/);
});

// ---- browser check on the static export (skipped when out/ is not built) ----
const out = path.resolve(process.argv[2] || "out");
if (!existsSync(path.join(out, "app", "pro-board.html")) && !existsSync(path.join(out, "app", "pro-board", "index.html"))) {
  console.log("SKIP browser check: no built page at " + out + "/app/pro-board (run build first)");
} else {
  const { chromium } = await import("playwright");
  const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".woff2": "font/woff2" };
  const srv = http.createServer((q, r) => {
    let f = path.join(out, decodeURIComponent(q.url.split("?")[0])); if (!f.startsWith(out)) { r.writeHead(403).end(); return; }
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = fs.existsSync(path.join(f, "index.html")) ? path.join(f, "index.html") : f + ".html";
    else if (!fs.existsSync(f) && fs.existsSync(f + ".html")) f += ".html";
    if (!fs.existsSync(f)) { r.writeHead(404).end(); return; }
    r.writeHead(200, { "content-type": types[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r);
  });
  await new Promise((ok) => srv.listen(0, "127.0.0.1", ok));
  const base = `http://127.0.0.1:${srv.address().port}`;
  const cors = { "access-control-allow-origin": "*", "access-control-allow-headers": "authorization, content-type", "access-control-allow-methods": "GET, POST, OPTIONS" };
  const b = await chromium.launch(); let fails = 0;
  const check = (c, m) => { console.log((c ? "ok   " : "FAIL ") + "browser: " + m); if (!c) fails++; };
  try {
    const run = async (mode) => {
      const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
      await ctx.addInitScript(() => { try { localStorage.setItem("titanos.session", "sess_test"); } catch {} });
      const seen = [];
      await ctx.route("https://titanos.tech/api/portal/**", (route) => {
        const req = route.request(), p = req.url().split("/api/portal")[1].split("?")[0]; seen.push(`${req.method()} ${p}`);
        const send = (st, body) => route.fulfill({ status: st, contentType: "application/json", body: JSON.stringify(body), headers: cors });
        if (req.method() === "OPTIONS") return send(204, {});
        if (mode === "notpro") return send(403, { error: "pro_seat_required" });
        if (p === "/pro/board") return send(200, mode === "empty" ? { jobs: [], onboarded: true, activeClaims: 0 } : fixture);
        if (p === "/pro/rank") return send(200, rank);
        if (p === "/pro/payouts") return send(200, pay);
        return send(404, { error: "not_found" });
      });
      const pg = await ctx.newPage(); const errs = []; pg.on("pageerror", (e) => errs.push(String(e)));
      await pg.goto(base + "/app/pro-board", { waitUntil: "load" }); await pg.waitForTimeout(900);
      const txt = await pg.locator("main.pp-main").innerText(); const jobs = await pg.locator('[data-testid="job"]').count();
      const overflow = await pg.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
      const claimBtn = await pg.locator("main button", { hasText: /claim/i }).count();
      await ctx.close(); return { txt, jobs, seen, errs, overflow, claimBtn };
    };
    const ok1 = await run("ok"); check(ok1.jobs === 2 && /DMARC/.test(ok1.txt) && /Silver/.test(ok1.txt) && /AU\$99/.test(ok1.txt), "board, rank and payouts render");
    check(ok1.seen.every((s) => s.startsWith("GET ") || s.startsWith("OPTIONS ")) && ok1.claimBtn === 0, "only GET calls, no claim button");
    check(!ok1.overflow && ok1.errs.length === 0, "no sideways scroll, no page errors at 390px");
    const em = await run("empty"); check(/No open jobs right now/.test(em.txt) && em.jobs === 0, "empty board state");
    const np = await run("notpro"); check(/This account is not a pro seat/.test(np.txt), "non-pro state"); 
  } finally { await b.close(); srv.close(); }
  if (fails) { console.error(fails + " browser check(s) failed"); process.exit(1); }
}
console.log(`\n${passed} passed`);
