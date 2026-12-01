// SEO lane seo2: the one content type every programmatic page in the seven seo2 route families is written in.
// A writer adds ONE data file per page under lib/seo2/<family>/ and ONE line in lib/seo2/<family>/_manifest.ts.
// Nothing here imports React, so scripts can load it under node --experimental-strip-types.
// Copy rules enforced by scripts/test_seo2.mjs: plain Australian English, ZERO em or en dashes, none of the banned
// words (delve, leverage, robust, holistic, landscape, cutting-edge, ecosystem, streamline, synergy), no invented
// statistics, no guaranteed outcomes. Inline markup allowed in any string that is rendered as text: [label](/path or https url) and **bold**.

export type Seo2Faq = { q: string; a: string };
export type Seo2Source = { label: string; url: string };

/** Optional comparison table inside a section. Rendered as a real <table>, so the head row is required. */
export type Seo2Table = { caption: string; head: string[]; rows: string[][] };

export type Seo2Section = {
  h2: string;
  /** One string per paragraph. */
  body: string[];
  /** Optional bullet list shown after the paragraphs. */
  bullets?: string[];
  table?: Seo2Table;
};

export type Seo2Entry = {
  /** URL segment, lower-case letters, digits and hyphens. Must equal the file name (without .ts). */
  slug: string;
  /** Short label for hub cards and breadcrumbs, for example "Physiotherapy clinics". */
  label: string;
  /** 60 characters or fewer, no brand suffix needed. */
  title: string;
  /** 140 to 160 characters. */
  metaDescription: string;
  h1: string;
  /** Opening paragraphs (1 to 3). The first should answer the page's question outright. */
  intro: string[];
  /** 3 to 7 sections of real substance. */
  sections: Seo2Section[];
  checklistHeading?: string;
  /** Numbered practical steps, 6 to 12 items. */
  checklist: string[];
  /** 3 to 5 questions, emitted as FAQPage JSON-LD. */
  faqs: Seo2Faq[];
  /** At least 3 primary sources, https only. At least one must be a .gov.au address. */
  sources: Seo2Source[];
  /** At least 3 internal routes that exist (or are in lib/seo2/pending.ts). Rendered under "Related pages". */
  related: string[];
  /** ISO date YYYY-MM-DD of the last fact check. Drives dateModified and the sitemap lastmod. */
  updated: string;
  /** ISO date of first publication. Defaults to `updated`. */
  published?: string;
};

export type Seo2FamilyKey =
  | "privacy-act-for"
  | "essential-eight-for"
  | "privacy-law"
  | "templates"
  | "compare"
  | "questions"
  | "privacy-reform"
  | "email-senders"
  | "email-errors"
  | "spam-act"
  | "cyber-insurance"
  | "breach-scenarios"
  | "essential-eight-controls";

export type Seo2Family = {
  key: Seo2FamilyKey;
  /** Hub route, for example /privacy-act/for. Entry route is `${base}/${slug}`. */
  base: string;
  /** Short name used in the breadcrumb and on cards. */
  name: string;
  /** Small label above the H1 on an entry page. */
  eyebrow: string;
  hub: { title: string; metaDescription: string; h1: string; intro: string[] };
  /** Breadcrumb trail before the hub, besides Home. */
  parentCrumb?: { name: string; path: string };
  /** Folder under lib/seo2/. */
  folder: string;
  /** The route parameter name in the app/ folder (for the docs and the tests). */
  param: string;
};
