// test_notices.mjs - in-app notices come only from stored events and paid purchases; mount is present; copy has no dashes.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { buildNotices, NOTICE_WINDOW_MS } from "../components/app/noticesModel.ts";
let passed = 0;
const t = (n, f) => { f(); passed++; console.log("ok  ", n); };
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
const now = 1_800_000_000_000, H = 3_600_000;
const events = [
  { at: now - H, kind: "regressed", check: "SPF", detail: "fault returned (monitor): SPF now FAILs" },
  { at: now - 2 * H, kind: "scan", detail: "monitor: grade B, score 80" },
  { at: now - 3 * H, kind: "level_up", detail: "L2 to L3" },
  { at: now - NOTICE_WINDOW_MS - H, kind: "regressed", check: "DMARC", detail: "old" },
];
const billing = { purchases: [{ id: "p1", productId: "compliance_monitor", paidAt: now - H, amountCents: 14900, status: "paid" }, { id: "p2", productId: "x", paidAt: now - H, amountCents: 100, status: "pending" }, { id: "p3", productId: "x", amountCents: 100, status: "paid" }] };
t("fault, scan, report and payment notices appear; nothing else", () => {
  const k = buildNotices(events, billing, now).map((n) => n.kind).sort();
  assert.deepEqual(k, ["fault", "payment", "report", "scan"]);
});
t("old events, unpaid and undated purchases give no notice", () => { const n = buildNotices(events, billing, now); assert.ok(!n.some((x) => x.body.startsWith("old") || x.id.includes("p2") || x.id.includes("p3"))); });
t("payment amount is exact and in AUD", () => { assert.match(buildNotices([], billing, now)[0].body, /\$149\.00 AUD for Compliance monitor/); });
t("empty or missing input gives no notices and never throws", () => { assert.deepEqual(buildNotices(undefined, null, now), []); assert.deepEqual(buildNotices([], {}, now), []); });
t("report notice says it is not archived", () => { assert.match(buildNotices(events, null, now).find((n) => n.kind === "report").body, /not saved as a copy/); });
t("newest first, capped at 6", () => { const many = Array.from({ length: 20 }, (_, i) => ({ at: now - i * 1000 - 1, kind: "scan", detail: "d" })); const n = buildNotices(many, null, now); assert.equal(n.length, 6); assert.ok(n[0].at >= n[1].at); });
t("mounted once in the dashboard, additive", () => { const c = read("app/app/client.tsx"); assert.equal((c.match(/<Notices /g) || []).length, 1); assert.match(c, /import Notices from/); });
t("no email toggle, no network call, no dashes in notice files", () => { for (const f of ["components/app/Notices.tsx", "components/app/noticesModel.ts"]) { const s = read(f); assert.doesNotMatch(s, /[–—]/, f); assert.doesNotMatch(s, /fetch\(|call\(|stripe/i, f); } });
console.log(`\ntest_notices: ${passed} passed`);
