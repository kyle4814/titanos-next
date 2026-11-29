// Scaled-content audit: pairwise 4-word shingle Jaccard within each seo2 family (whole page, and per paragraph max).
// Usage: node --no-warnings --import ./scripts/llms_loader.mjs --experimental-strip-types scripts/seo2_similarity.mjs [--top N]
import { FAMILIES } from "../lib/seo2/families.ts";
import { REGISTRY, wordCount } from "../lib/seo2/registry.ts";
const top = Number(process.argv[process.argv.indexOf("--top") + 1]) || 8;
const paras = (e) => [...e.intro, ...e.sections.flatMap((s) => [...s.body, ...(s.bullets ?? [])]), ...e.checklist, ...e.faqs.map((f) => f.a)];
const norm = (t) => t.toLowerCase().replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[^a-z0-9$% ]+/g, " ").split(/\s+/).filter(Boolean);
const sh = (w, k = 4) => { const s = new Set(); for (let i = 0; i + k <= w.length; i++) s.add(w.slice(i, i + k).join(" ")); return s; };
const jac = (a, b) => { let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i || 1); };
const rows = [];
for (const f of FAMILIES) {
  const es = REGISTRY[f.key];
  const P = es.map((e) => ({ e, whole: sh(norm(paras(e).join(" "))), ps: paras(e).map((p) => sh(norm(p))) }));
  for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
    const whole = jac(P[i].whole, P[j].whole);
    let pm = 0;
    for (const a of P[i].ps) for (const b of P[j].ps) if (a.size > 6 && b.size > 6) pm = Math.max(pm, jac(a, b));
    rows.push({ fam: f.key, a: P[i].e.slug, b: P[j].e.slug, whole, pm });
  }
}
rows.sort((x, y) => y.whole - x.whole);
console.log("MAX whole-page:", rows[0].whole.toFixed(3), rows[0].fam, rows[0].a, rows[0].b);
console.log("MAX paragraph:", Math.max(...rows.map((r) => r.pm)).toFixed(3));
for (const r of rows.slice(0, top)) console.log(`whole ${r.whole.toFixed(3)} para ${r.pm.toFixed(3)} ${r.fam} ${r.a} <> ${r.b}`);
const byP = [...rows].sort((x, y) => y.pm - x.pm).slice(0, top);
console.log("-- top paragraph pairs");
for (const r of byP) console.log(`para ${r.pm.toFixed(3)} whole ${r.whole.toFixed(3)} ${r.fam} ${r.a} <> ${r.b}`);
