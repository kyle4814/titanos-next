// The seven seo2 route families. One place for the base path, the hub copy and the breadcrumb trail.
// Hub copy is written once here; entries never need to touch this file.
import type { Seo2Family, Seo2FamilyKey } from "@/lib/seo2/types";

export const FAMILIES: Seo2Family[] = [
  {
    key: "privacy-act-for",
    base: "/privacy-act/for",
    name: "Privacy Act by industry",
    eyebrow: "Privacy Act by industry",
    folder: "privacy-act-for",
    param: "industry",
    parentCrumb: { name: "Privacy Act", path: "/privacy-act" },
    hub: {
      title: "Privacy Act Obligations by Industry | TITANOS",
      metaDescription: "How the Privacy Act 1988, the Australian Privacy Principles and the notifiable data breaches scheme apply to each kind of Australian small business.",
      h1: "The Privacy Act, industry by industry",
      intro: [
        "Whether the Privacy Act 1988 applies to you depends on your annual turnover, on what kind of information you hold and on a short list of exceptions that catch small businesses by surprise. Each page below takes one kind of business and works through the data it really holds, the regulators it answers to and a numbered checklist.",
        "Every page cites primary sources: the Act itself, the Office of the Australian Information Commissioner and the relevant professional regulator. General information, not legal advice.",
      ],
    },
  },
  {
    key: "essential-eight-for",
    base: "/essential-eight/for",
    name: "Essential Eight by industry",
    eyebrow: "Essential Eight by industry",
    folder: "essential-eight-for",
    param: "industry",
    hub: {
      title: "Essential Eight for Australian Small Business | TITANOS",
      metaDescription: "What the ASD Essential Eight means in practice for each kind of Australian small business, with the maturity levels explained and a checklist for each sector.",
      h1: "The Essential Eight, industry by industry",
      intro: [
        "The Essential Eight is the Australian Signals Directorate's baseline of eight mitigation strategies, graded by four maturity levels. The model is the same for everyone, but what it asks of a bookkeeper with ten staff is not what it asks of a hospital group, and the risks differ by sector.",
        "Each page takes one kind of business, names the systems it actually runs and the threats that hit it, and gives a numbered checklist keyed to the ASD model. Every claim is traced to cyber.gov.au or the legislation.",
      ],
    },
  },
  {
    key: "privacy-law",
    base: "/privacy-law",
    name: "Privacy law by state",
    eyebrow: "Privacy law by state",
    folder: "privacy-law",
    param: "state",
    hub: {
      title: "Privacy Law by State and Territory in Australia | TITANOS",
      metaDescription: "Which privacy laws apply to a small business in each Australian state and territory, beyond the federal Privacy Act: health records, surveillance, public sector.",
      h1: "Privacy law by state and territory",
      intro: [
        "The federal Privacy Act covers most private businesses above the small business threshold, but each state and territory adds its own laws: public sector privacy rules that reach contractors, health records statutes, surveillance and listening device laws, and workplace monitoring rules. Which of them touches you depends on where you operate and who you work for.",
        "Each page covers one jurisdiction, names its regulator and its statutes with links to the legislation, and says plainly which parts bind a private small business and which do not.",
      ],
    },
  },
  {
    key: "templates",
    base: "/templates",
    name: "Templates",
    eyebrow: "Template and worked example",
    folder: "templates",
    param: "slug",
    hub: {
      title: "Privacy and Security Templates for Small Business | TITANOS",
      metaDescription: "Plain-language templates and worked structures for Australian small business privacy and security documents, each tied to the clause that requires it.",
      h1: "Privacy and security templates",
      intro: [
        "A template is only useful if you know which rule it answers. Each page below sets out the document, the clause of the Privacy Act or the ASD guidance that requires it, a section-by-section structure you can adapt and the mistakes that make a copied template fail.",
        "These are starting structures, not legal advice. Have a lawyer review anything that carries legal weight for your business.",
      ],
    },
  },
  {
    key: "compare",
    base: "/compare",
    name: "Comparisons",
    eyebrow: "Comparison",
    folder: "compare",
    param: "slug",
    hub: {
      title: "Compliance Comparisons for Australian Small Business | TITANOS",
      metaDescription: "Side-by-side comparisons of the choices Australian small businesses face on privacy and cyber security, each with a table, the rule behind it and a clear pick.",
      h1: "Compliance comparisons",
      intro: [
        "Small business owners keep asking the same either-or questions: exempt or covered, do it yourself or hire, one maturity level or the next. Each page below puts the options side by side in a table, explains the rule behind each difference and says which option suits which kind of business.",
        "Comparisons are written from the primary sources, with no paid placement and no invented figures.",
      ],
    },
  },
  {
    key: "questions",
    base: "/questions",
    name: "Questions",
    eyebrow: "Question and answer",
    folder: "questions",
    param: "slug",
    hub: {
      title: "Privacy and Cyber Security Questions Answered | TITANOS",
      metaDescription: "Direct answers to the privacy and cyber security questions Australian small business owners ask most, each with the rule, the exceptions and the primary source.",
      h1: "Privacy and security questions, answered",
      intro: [
        "Each page answers one question in the first paragraph and then shows the working: the section of the law, the exceptions and what to do next. No scare tactics and no padding.",
        "Answers are general information, checked against the legislation and the regulators' own guidance, and dated so you can see when each was last reviewed.",
      ],
    },
  },
  {
    key: "privacy-reform",
    base: "/privacy-reform",
    name: "Privacy reform",
    eyebrow: "Privacy reform",
    folder: "privacy-reform",
    param: "slug",
    hub: {
      title: "Australian Privacy Reform: What Changes and When | TITANOS",
      metaDescription: "The Privacy and Other Legislation Amendment Act 2024 and what comes next, explained for small business with start dates taken from the Act itself.",
      h1: "Australian privacy reform: what changes and when",
      intro: [
        "The Privacy and Other Legislation Amendment Act 2024 received Royal Assent on 10 December 2024. Some of it started the next day, some started in 2025 and some starts on 10 December 2026. Each page below takes one change, says who it applies to, gives the commencement date from the Act and lists what a small business should do about it.",
        "Dates and clause numbers are read from the legislation, not from news coverage.",
      ],
    },
  },
];

export const FAMILY_KEYS: Seo2FamilyKey[] = FAMILIES.map((f) => f.key);

export function getFamily(key: Seo2FamilyKey): Seo2Family {
  const f = FAMILIES.find((x) => x.key === key);
  if (!f) throw new Error(`seo2: unknown family ${key}`);
  return f;
}
