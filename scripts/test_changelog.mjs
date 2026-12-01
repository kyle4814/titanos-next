// In-app changelog: order, dates, copy rules, link targets, new-dot logic, page wiring. No browser, no network.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { CHANGELOG, sortedChangelog, isNew, latestDate, formatDate, CHANGELOG_SEEN_KEY } from "../lib/changelog.ts";

let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };

ok(CHANGELOG.length >= 5, `has entries (${CHANGELOG.length})`);
ok(new Set(CHANGELOG.map((e) => e.id)).size === CHANGELOG.length, "ids are unique");

const validDate = (s) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s); if (!m) return false; const d = new Date(`${s}T00:00:00Z`); return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s; };
for (const e of CHANGELOG) ok(validDate(e.date), `date valid: ${e.id} ${e.date}`);
const today = new Date().toISOString().slice(0, 10);
ok(CHANGELOG.every((e) => e.date <= today), "no entry is dated in the future");

const sorted = sortedChangelog();
ok(sorted.every((e, i) => i === 0 || sorted[i - 1].date >= e.date), "sortedChangelog is newest first");
const shuffled = [...CHANGELOG].reverse();
const s2 = sortedChangelog(shuffled);
ok(s2.every((e, i) => i === 0 || s2[i - 1].date >= e.date), "sorting does not depend on input order");
ok(sorted[0].date === latestDate(), "latestDate is the first sorted date");

const banned = ["leverage", "robust", "seamless", "cutting-edge", "unlock", "delve", "holistic", "streamline", "ecosystem", "synergy", "game-changing", "revolutionary", "world-class"];
for (const e of CHANGELOG) {
  const text = [e.title, e.body, e.linkLabel].join(" ");
  ok(!/[–—]/.test(text), `no em or en dash: ${e.id}`);
  const hit = banned.find((w) => text.toLowerCase().includes(w));
  ok(!hit, `no banned word: ${e.id}${hit ? " (" + hit + ")" : ""}`);
  ok(e.title.trim() && e.body.trim().length >= 40 && e.linkLabel.trim(), `fields filled: ${e.id}`);
}

// Each href must be an app page folder or a marketing route (page.tsx present).
const pageExists = (href) => {
  const p = href.split(/[?#]/)[0].replace(/\/+$/, "");
  if (!p.startsWith("/")) return false;
  const dir = new URL(`../app${p}/`, import.meta.url);
  return existsSync(new URL("page.tsx", dir)) || existsSync(new URL("page.ts", dir));
};
ok(pageExists("/app"), "sanity: /app resolves");
ok(!pageExists("/app/no-such-page"), "sanity: a missing page does not resolve");
for (const e of CHANGELOG) ok(e.href.startsWith("/") && pageExists(e.href), `href exists: ${e.id} -> ${e.href}`);

// New-dot logic.
const e1 = { id: "a", date: "2026-12-01", title: "", body: "", href: "/app", linkLabel: "" };
ok(isNew(e1, null) === true, "no stored date: everything is new");
ok(isNew(e1, "2026-11-30") === true, "newer than last seen is new");
ok(isNew(e1, "2026-12-01") === false, "same day as last seen is not new");
ok(isNew(e1, "2026-12-02") === false, "older than last seen is not new");
ok(formatDate("2026-12-01") === "1 Dec 2026", `formatDate (${formatDate("2026-12-01")})`);

// Page wiring: localStorage in try/catch, no backend call, noindex.
const client = readFileSync(new URL("../app/app/changelog/client.tsx", import.meta.url), "utf8");
const page = readFileSync(new URL("../app/app/changelog/page.tsx", import.meta.url), "utf8");
ok(/try\s*\{[^}]*localStorage\.getItem/.test(client) && /try\s*\{[^}]*localStorage\.setItem/.test(client), "localStorage read and write sit inside try/catch");
ok(client.includes(CHANGELOG_SEEN_KEY.length ? "CHANGELOG_SEEN_KEY" : ""), "uses the shared storage key");
ok(!/fetch\(|browserApi|call\(/.test(client), "no backend call");
ok(/robots:\s*\{\s*index:\s*false/.test(page), "page is noindex");
ok((client.match(/<h1>/g) || []).length === 1, "exactly one h1");

process.exit(fail ? 1 : 0);
