// All seo2 content in one place: registries per family, route helpers, word counts and route labels.
// No React and no Node-only imports, so the app, the sitemap and the tests share it.
import type { Seo2Entry, Seo2FamilyKey } from "@/lib/seo2/types";
import { FAMILIES, getFamily } from "@/lib/seo2/families";
import { ENTRIES as PRIVACY_ACT_FOR } from "@/lib/seo2/privacy-act-for";
import { ENTRIES as ESSENTIAL_EIGHT_FOR } from "@/lib/seo2/essential-eight-for";
import { ENTRIES as PRIVACY_LAW } from "@/lib/seo2/privacy-law";
import { ENTRIES as TEMPLATES } from "@/lib/seo2/templates";
import { ENTRIES as COMPARE } from "@/lib/seo2/compare";
import { ENTRIES as QUESTIONS } from "@/lib/seo2/questions";
import { ENTRIES as PRIVACY_REFORM } from "@/lib/seo2/privacy-reform";
import { ENTRIES as EMAIL_SENDERS } from "@/lib/seo2/email-senders";
import { ENTRIES as EMAIL_ERRORS } from "@/lib/seo2/email-errors";
import { ENTRIES as SPAM_ACT } from "@/lib/seo2/spam-act";
import { ENTRIES as CYBER_INSURANCE } from "@/lib/seo2/cyber-insurance";
import { ENTRIES as BREACH_SCENARIOS } from "@/lib/seo2/breach-scenarios";
import { ENTRIES as ESSENTIAL_EIGHT_CONTROLS } from "@/lib/seo2/essential-eight-controls";

export const REGISTRY: Record<Seo2FamilyKey, Seo2Entry[]> = {
  "privacy-act-for": PRIVACY_ACT_FOR,
  "essential-eight-for": ESSENTIAL_EIGHT_FOR,
  "privacy-law": PRIVACY_LAW,
  templates: TEMPLATES,
  compare: COMPARE,
  questions: QUESTIONS,
  "privacy-reform": PRIVACY_REFORM,
  "email-senders": EMAIL_SENDERS,
  "email-errors": EMAIL_ERRORS,
  "spam-act": SPAM_ACT,
  "cyber-insurance": CYBER_INSURANCE,
  "breach-scenarios": BREACH_SCENARIOS,
  "essential-eight-controls": ESSENTIAL_EIGHT_CONTROLS,
};

export function entriesOf(key: Seo2FamilyKey): Seo2Entry[] {
  return REGISTRY[key];
}

export function getEntry(key: Seo2FamilyKey, slug: string): Seo2Entry | undefined {
  return REGISTRY[key].find((e) => e.slug === slug);
}

export function entryPath(key: Seo2FamilyKey, slug: string): string {
  return `${getFamily(key).base}/${slug}`;
}

export type Seo2Route = { family: Seo2FamilyKey; entry: Seo2Entry; path: string };

export function allRoutes(): Seo2Route[] {
  return FAMILIES.flatMap((f) => REGISTRY[f.key].map((entry) => ({ family: f.key, entry, path: entryPath(f.key, entry.slug) })));
}

const words = (s: string) => s.split(/\s+/).filter(Boolean).length;

/** Words a reader sees in the body: intro, sections (headings, paragraphs, bullets, tables), checklist and FAQs. */
export function wordCount(e: Seo2Entry): number {
  let n = 0;
  for (const p of e.intro) n += words(p);
  for (const s of e.sections) {
    n += words(s.h2);
    for (const p of s.body) n += words(p);
    for (const b of s.bullets ?? []) n += words(b);
    if (s.table) for (const r of [s.table.head, ...s.table.rows]) for (const c of r) n += words(c);
  }
  for (const c of e.checklist) n += words(c);
  for (const f of e.faqs) n += words(f.q) + words(f.a);
  return n;
}

const STATIC_LABELS: Record<string, string> = {
  "/privacy-care": "Privacy Care",
  "/free-audit": "Free privacy policy audit",
  "/book": "Book a call",
  "/scan": "Free email security scan",
  "/privacy-act": "The Privacy Act, obligation by obligation",
  "/guides": "Guides for small business",
  "/glossary": "Glossary",
  "/industries": "Email security by industry",
  "/offers/privacy-essential-eight-pack": "Privacy Act and Essential Eight pack",
  "/guides/privacy-act-small-business-australia": "Privacy Act for small business: who is covered",
  "/guides/essential-eight-small-business": "Essential Eight for small business in plain English",
  "/products/privacy-policy-template-pack": "Privacy policy template pack",
  "/products/privacy-adm-wording-guide": "Privacy ADM wording guide",
  "/products/essential-eight-ml1-checklist": "Essential Eight ML1 checklist",
  "/products/breach-response-runbook": "Data breach response runbook",
};

function humanise(seg: string): string {
  const s = seg.replace(/-/g, " ");
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/** Link text for a related route: an seo2 entry's own label, a known page, or the last path segment made readable. */
export function routeLabel(path: string): string {
  const hit = allRoutes().find((r) => r.path === path);
  if (hit) return hit.entry.label;
  const fam = FAMILIES.find((f) => f.base === path);
  if (fam) return fam.name;
  return STATIC_LABELS[path] ?? humanise(path.split("/").filter(Boolean).pop() ?? "Home");
}

/** Slug used for in-page anchors. */
export function anchor(h2: string): string {
  return h2.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
