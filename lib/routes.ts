// Build-time route registry (Node only: reads the app/ directory). Feeds sitemap.xml, llms.txt
// and the SEO tests, so a new page is in the sitemap without anyone remembering to add it.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { SITE } from "@/lib/seo";
import { offerIndexable, SECTOR_PAGES_INDEXABLE } from "@/lib/seo-indexing";
import { POSTS } from "@/lib/blog";
import { GUIDES } from "@/lib/guides";
import { CATALOGUE, CATALOGUE_REVIEWED, DIRECTORY_PAGE_SLUGS } from "@/lib/integrations/catalogue";
import { GLOSSARY_PAGES, GLOSSARY_REVIEWED } from "@/lib/glossaryPages";
import { ALL_OFFERS } from "@/lib/offers";
import { CASES } from "@/lib/caseStudies";
import { PRODUCTS } from "@/lib/products";
import { SECTORS } from "@/lib/site-data";
import { DOSSIERS } from "@/lib/black-ice/dossiers";
import { arianceVisible, ariancePath } from "@/lib/case-studies/ariance";
import { PROVIDERS as DMARC_PROVIDERS, providerPath as dmarcProviderPath } from "@/lib/dmarcSetup";
import { OBLIGATIONS as PRIVACY_OBLIGATIONS, LAST_REVIEWED as PRIVACY_REVIEWED } from "@/lib/privacyObligations";
import { TRADE_PROBLEMS, pagePath as tradeProblemPath } from "@/lib/tradeProblems";
import { INDUSTRY_PAGES, pagePath as industryPath } from "@/lib/industryPages";
import { allRoutes as seo2Routes } from "@/lib/seo2/registry";

export type SiteRoute = { path: string; url: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly"; lastModified?: Date };

const APP = path.join(process.cwd(), "app");

// Hand-written static pages that live in public/ rather than app/ (Demonblade Labs issues ship as
// self-contained HTML plus a standalone browser tool, so they are not Next routes). The SEO gate
// audits every HTML file in out/, so anything added here must also carry title, description,
// canonical and OG/Twitter images, or `npm test` fails.
const STATIC_PAGES: { path: string; file: string; priority: number }[] = [
  { path: "/labs", file: "public/labs/index.html", priority: 0.7 },
  { path: "/labs/issue-001", file: "public/labs/issue-001/index.html", priority: 0.8 },
  { path: "/labs/issue-001/scorecard", file: "public/labs/issue-001/scorecard/index.html", priority: 0.7 },
  { path: "/labs/issue-002", file: "public/labs/issue-002/index.html", priority: 0.8 },
  { path: "/labs/issue-003", file: "public/labs/issue-003/index.html", priority: 0.8 },
  { path: "/labs/issue-004", file: "public/labs/issue-004/index.html", priority: 0.8 },
  { path: "/labs/issue-005", file: "public/labs/issue-005/index.html", priority: 0.8 },
  { path: "/labs/issue-006", file: "public/labs/issue-006/index.html", priority: 0.8 },
  { path: "/labs/issue-007", file: "public/labs/issue-007/index.html", priority: 0.8 },
  { path: "/labs/issue-008", file: "public/labs/issue-008/index.html", priority: 0.8 },
  { path: "/labs/issue-009", file: "public/labs/issue-009/index.html", priority: 0.8 },
  { path: "/labs/issue-010", file: "public/labs/issue-010/index.html", priority: 0.8 },
  { path: "/labs/issue-011", file: "public/labs/issue-011/index.html", priority: 0.8 },
  { path: "/labs/issue-012", file: "public/labs/issue-012/index.html", priority: 0.8 },
];

const PRIORITY: Record<string, number> = {
  "/": 1, "/audit": 0.95, "/offers": 0.9, "/compliance": 0.9, "/monitor": 0.9, "/efficiency": 0.9,
  "/engineering": 0.8, "/scan": 0.8, "/tradies": 0.8, "/leads": 0.8, "/ai-delivery": 0.8, "/find": 0.8,
  "/book": 0.9, "/privacy": 0.5, "/terms": 0.5, "/your-data": 0.5,
};
const FREQ: Record<string, SiteRoute["changeFrequency"]> = { "/": "weekly", "/blog": "weekly", "/offers": "weekly", "/compliance": "weekly" };

let headDate: Date | undefined | null = null;
function repoHeadDate(): Date | undefined {
  if (headDate !== null) return headDate;
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI"], { cwd: process.cwd(), stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    headDate = out ? new Date(out) : undefined;
  } catch {
    headDate = undefined;
  }
  // A source tree with no .git (the cloud runner builds from `git archive`) gets the commit date via SOURCE_DATE_EPOCH,
  // so every sitemap URL still carries a real lastmod (test_tech_seo "lastmod on all sitemap URLs").
  if (!headDate && /^\d+$/.test(process.env.SOURCE_DATE_EPOCH || "")) headDate = new Date(Number(process.env.SOURCE_DATE_EPOCH) * 1000);
  return headDate;
}

// Last commit touching the file or folder; falls back to the commit date of the checked-out revision (a real date
// the site content was last changed, stable between builds of the same commit) so every URL carries a lastmod.
function lastCommit(rel: string): Date | undefined {
  return lastCommitExact(rel) ?? repoHeadDate();
}

function lastCommitExact(rel: string): Date | undefined {
  try {
    const out = execFileSync("git", ["log", "-1", "--format=%cI", "--", rel], { cwd: process.cwd(), stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
    return out ? new Date(out) : undefined;
  } catch {
    return undefined;
  }
}

function walk(dir: string, rel = "", inheritedNoindex = false): { route: string; file: string; noindex: boolean }[] {
  const out: { route: string; file: string; noindex: boolean }[] = [];
  const page = path.join(dir, "page.tsx");
  const texts = [page, path.join(dir, "layout.tsx")].filter((f) => fs.existsSync(f)).map((f) => fs.readFileSync(f, "utf8"));
  // a layout's robots metadata covers every page beneath it (the /demo/tix subpages inherit the demo layout's noindex)
  const noindex = inheritedNoindex || texts.some((t) => /index:\s*false/.test(t));
  if (fs.existsSync(page)) out.push({ route: rel || "/", file: path.relative(process.cwd(), page), noindex });
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.isDirectory() && !e.name.startsWith("[") && !e.name.startsWith("_") && !e.name.startsWith("(")) out.push(...walk(path.join(dir, e.name), `${rel}/${e.name}`, noindex));
  }
  return out;
}

export function staticRoutes() {
  return walk(APP);
}

export function indexableRoutes(): SiteRoute[] {
  const mk = (p: string, file?: string, extra: Partial<SiteRoute> = {}): SiteRoute => ({
    path: p,
    url: `${SITE}${p === "/" ? "/" : p}`,
    priority: PRIORITY[p] ?? 0.6,
    changeFrequency: FREQ[p] ?? "monthly",
    lastModified: file ? lastCommit(file) : repoHeadDate(),
    ...extra,
  });
  const out: SiteRoute[] = staticRoutes().filter((r) => !r.noindex).map((r) => mk(r.route, r.file));
  // public/ pages are directories: GitHub Pages 301s /labs/x to /labs/x/ and their canonical carries the slash,
  // so the sitemap lists the slash form (Search Console "Page with redirect", 2026-11-30).
  for (const sp of STATIC_PAGES) out.push(mk(sp.path, sp.file, { priority: sp.priority, url: `${SITE}${sp.path}/` }));
  for (const o of ALL_OFFERS.filter(offerIndexable)) out.push(mk(`/offers/${o.slug}`, "lib/offers", { priority: 0.7 }));
  for (const p of POSTS) out.push(mk(`/blog/${p.slug}`, undefined, { priority: 0.6, lastModified: new Date(p.updated || p.date) }));
  for (const g of GUIDES) out.push(mk(`/guides/${g.slug}`, undefined, { priority: 0.8, lastModified: new Date(g.updated) }));
  // Integrations directory: one page per entry (the five trade guides are real app/ folders and are already listed by walk()).
  for (const slug of DIRECTORY_PAGE_SLUGS) out.push(mk(`/integrations/${slug}`, undefined, { priority: CATALOGUE.find((e) => e.slug === slug)!.priority >= 4 ? 0.6 : 0.5, lastModified: new Date(CATALOGUE_REVIEWED) }));
  for (const g of GLOSSARY_PAGES) out.push(mk(`/glossary/${g.entry.id}`, undefined, { priority: 0.6, lastModified: new Date(GLOSSARY_REVIEWED) }));
  for (const c of CASES) out.push(mk(`/case-studies/${c.slug}`, "lib/caseStudies.ts", { priority: 0.7 }));
  for (const p of PRODUCTS) out.push(mk(`/products/${p.slug}`, "lib/products", { priority: 0.6 }));
  if (SECTOR_PAGES_INDEXABLE) for (const s of SECTORS) out.push(mk(`/sectors/${s.slug}`, "lib/site-data", { priority: 0.6 }));
  for (const t of TRADE_PROBLEMS) out.push(mk(tradeProblemPath(t), undefined, { priority: 0.6, lastModified: new Date(t.reviewed) }));
  for (const i of INDUSTRY_PAGES) out.push(mk(industryPath(i), undefined, { priority: 0.7, lastModified: new Date(i.reviewed) }));
  for (const r of seo2Routes()) out.push(mk(r.path, undefined, { priority: 0.7, lastModified: new Date(r.entry.updated) }));
  for (const d of DOSSIERS) if (d.published) out.push(mk(`/black-ice/dossiers/${d.slug}`, "lib/black-ice", { priority: 0.7 }));
  for (const o of PRIVACY_OBLIGATIONS) out.push(mk(`/privacy-act/${o.slug}`, undefined, { priority: 0.7, lastModified: new Date(PRIVACY_REVIEWED) }));
  for (const d of DMARC_PROVIDERS) out.push(mk(dmarcProviderPath(d.slug), "lib/dmarcSetup.ts", { priority: 0.6 }));
  // Consent-gated: the page file always reads as noindex (its robots is conditional), so it is added only when Kyle flips the switch.
  if (arianceVisible) out.push(mk(ariancePath, "lib/case-studies", { priority: 0.8 }));
  return out.sort((a, b) => b.priority - a.priority || a.path.localeCompare(b.path));
}
