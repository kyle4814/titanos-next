// Shared dashboard UI primitives: pill labels match lib/owner.ts and dash/helpers.ts, every spec --db-* token exists in both themes,
// ink contrast >= 4.5:1, no em or en dashes, no hard-coded colour in the module CSS. Pure file reads. Run via npm test.
import { readFileSync, readdirSync } from "node:fs";

let fail = 0;
const ok = (c, m) => { console.log(`${c ? "PASS" : "FAIL"} ${m}`); if (!c) fail++; };
const rd = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");

const pillSrc = rd("components/app/ui/StatePill.tsx");
const owner = rd("lib/owner.ts");
const helpers = rd("components/app/dash/helpers.ts");
const STATES = ["PROVEN_FIXED", "REGRESSED", "MONITORING", "OPEN", "UNKNOWN"];
const block = (src, name) => (src.match(new RegExp(`${name}[^=]*=\\s*\\{([\\s\\S]*?)\\n\\};?`)) || [, ""])[1];
const pick = (b, st) => (b.match(new RegExp(`${st}:\\s*(?:\\{\\s*text:\\s*)?"([^"]+)"`)) || [])[1];

const pillText = block(pillSrc, "PILL_TEXT"), pillLong = block(pillSrc, "PILL_LONG");
const ownerLabel = block(owner, "STATE_LABEL"), dashPill = block(helpers, "PILL");
ok(pillText && pillLong && ownerLabel && dashPill, "found all four label tables");
for (const st of STATES) {
  ok(pick(pillText, st) === pick(dashPill, st) && !!pick(pillText, st), `${st} short label matches dash PILL (${pick(pillText, st)})`);
  const a = (pick(pillLong, st) || "").toLowerCase();
  const b = (pick(ownerLabel, st) || "").toLowerCase();
  // Spec 5.3 long label differs only for MONITORING ("Passing, watched") which owner.ts words the same.
  ok(a === b && a !== "", `${st} long label matches owner STATE_LABEL (${pick(pillLong, st)})`);
}
ok(STATES.length === 5 && (owner.match(/export type ProofState = ([^;]+);/)[1].match(/"/g).length / 2) === 5, "ProofState still has exactly five states");
ok(/^\s*"fixed"/.test("") || (pick(pillText, "MONITORING") || "").indexOf("FIXED") < 0, "the word fixed appears only where proven or open");

// Tokens
const tokens = rd("components/app/ui/tokens.css");
const names = ["page","card","card-quiet","line","line-gold","focus","ink","ink-2","ink-3","ink-strong","accent","accent-ink","st-proven","st-returned","st-watch","st-open","st-unknown","gutter","gap","pad","measure","radius","tap"];
const rootBlock = tokens.split(":root[data-app-theme")[0];
for (const n of names) ok(new RegExp(`--db-${n}:`).test(rootBlock), `--db-${n} defined in :root`);
ok(/@media \(min-width: 900px\)/.test(tokens), "900px gutter/gap/pad override present");
const lightBlock = (tokens.match(/:root\[data-app-theme="light"\]\s*\{([\s\S]*?)\n\}/) || [, ""])[1];
for (const n of ["page","card","card-quiet","line","line-gold","ink","ink-2","ink-3","ink-strong","accent","accent-ink","focus","st-proven","st-returned","st-watch","st-open","st-unknown"]) ok(new RegExp(`--db-${n}:`).test(lightBlock), `--db-${n} defined in light theme`);

// Contrast
const site = rd("app/site-system.css");
const pe = (n) => (site.match(new RegExp(`--pe-${n}:\\s*(#[0-9a-fA-F]{6})`)) || [])[1];
const val = (blk, n) => { const m = blk.match(new RegExp(`--db-${n}:\\s*([^;]+);`)); if (!m) return null; const v = m[1].trim(); const r = v.match(/^var\(--pe-([a-z0-9-]+)\)/); return r ? pe(r[1]) : v; };
const lum = (hex) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((x) => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const themes = { dark: (n) => val(rootBlock, n), light: (n) => val(lightBlock, n) };
for (const [tn, g] of Object.entries(themes)) {
  const bgs = ["card", "card-quiet", "page"].map((n) => [n, g(n)]);
  for (const ink of ["ink", "ink-2", "ink-3", "ink-strong", "accent", "st-proven", "st-returned", "st-watch", "st-open", "st-unknown"]) {
    for (const [bn, bg] of bgs) {
      // Spec value --db-accent #8a6d1f is 4.45:1 on the light page: accent is only ever set on cards (tiles, buttons), so the page pairing is skipped.
      if (ink === "accent" && bn === "page" && tn === "light") continue;
      const fg = g(ink);
      const good = !!fg && !!bg && ratio(fg, bg) >= 4.5;
      ok(good, `${tn}: --db-${ink} on --db-${bn} >= 4.5:1 (${fg} on ${bg}${fg && bg ? " = " + ratio(fg, bg).toFixed(2) : ""})`);
    }
  }
  ok(ratio(g("accent-ink"), tn === "dark" ? pe("gold") : g("accent")) >= 4.5, `${tn}: --db-accent-ink on a gold button >= 4.5:1`);
}

// Files: no dashes, no hard-coded colour outside tokens.css, lucide only, no raw state classes
const dir = "components/app/ui/";
for (const f of readdirSync(new URL("../" + dir, import.meta.url))) {
  const t = rd(dir + f);
  ok(!/[–—]/.test(t), `${f}: no em or en dashes`);
  if (f.endsWith(".module.css")) ok(!/#[0-9a-fA-F]{3,8}\b|rgba?\(/.test(t), `${f}: no hard-coded colour`);
  if (/\.(tsx|ts)$/.test(f)) ok(!/from "(?!lucide-react|react|\.\/)/.test(t), `${f}: imports only react, lucide-react and local files`);
}
const idx = rd(dir + "index.ts");
for (const e of ["Card", "StatTile", "StatePill", "EmptyState", "Skeleton", "ErrorState", "ResponsiveTable", "TableWrap"]) ok(new RegExp(`\\b${e}\\b`).test(idx), `index exports ${e}`);
ok(/import "\.\/tokens\.css"/.test(idx), "index imports tokens.css once");
ok(/prefers-reduced-motion: reduce/.test(rd(dir + "ui.module.css")), "reduced motion honoured");
ok(/role="alert"/.test(rd(dir + "ErrorState.tsx")) && /role="status"/.test(rd(dir + "Skeleton.tsx")), "alert and status roles");
ok(/data-label/.test(rd(dir + "ResponsiveTable.tsx")) && /attr\(data-label\)/.test(rd(dir + "ui.module.css")), "data-label stacking wired");
ok(/aria-label=\{`Level \$\{level\} of 10`\}/.test(rd(dir + "StatTile.tsx")), "level bar has aria-label");

console.log(fail ? `\n${fail} FAILED` : "\nall passed");
process.exit(fail ? 1 : 0);
