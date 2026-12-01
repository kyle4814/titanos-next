// The seo2 route families. One place for the base path, the hub copy and the breadcrumb trail.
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
  {
    key: "email-senders",
    base: "/email-security/senders",
    name: "Email senders",
    eyebrow: "Sender setup",
    folder: "email-senders",
    param: "slug",
    parentCrumb: { name: "Email security", path: "/email-security/setup" },
    hub: {
      title: "SPF, DKIM and DMARC for Each Email Sender | TITANOS",
      metaDescription: "How to authenticate mail sent by each service an Australian business uses, from Zoho Mail to Xero and Shopify, with the DNS records and the checks that prove it.",
      h1: "Email authentication, sender by sender",
      intro: [
        "Most small businesses send email from more than one place: the main mailbox, an invoicing tool, a shop platform, a newsletter service. Each one needs to be allowed in your SPF record and signed with DKIM, or your DMARC policy will eventually reject real mail.",
        "Each page below takes one sender, says exactly what its own documentation asks you to publish, and shows how to confirm it works before you tighten your policy. Records and steps are read from the vendor's help pages and the relevant RFCs.",
      ],
    },
  },
  {
    key: "email-errors",
    base: "/email-security/errors",
    name: "Email errors",
    eyebrow: "Email authentication error",
    folder: "email-errors",
    param: "slug",
    parentCrumb: { name: "Email security", path: "/email-security/setup" },
    hub: {
      title: "Fix SPF, DKIM and DMARC Errors Step by Step | TITANOS",
      metaDescription: "Plain-language fixes for the SPF, DKIM and DMARC errors that send real business email to spam, from too many lookups to alignment failures and forwarding.",
      h1: "Fixing email authentication errors",
      intro: [
        "When authentication fails, the symptom is usually vague: invoices land in spam, a bounce mentions policy, or a DMARC report shows a failure you do not understand. Each page below starts from one specific error, explains what the receiving server is checking and walks through the fix.",
        "The explanations rest on the standards themselves (RFC 7208 for SPF, RFC 6376 for DKIM, RFC 7489 for DMARC) and on the mailbox providers' published sender requirements.",
      ],
    },
  },
  {
    key: "spam-act",
    base: "/spam-act",
    name: "Spam Act",
    eyebrow: "Spam Act 2003",
    folder: "spam-act",
    param: "slug",
    hub: {
      title: "Spam Act 2003 for Small Business Email and SMS | TITANOS",
      metaDescription: "What the Spam Act 2003 requires for commercial email, SMS and other electronic messages: consent, sender identification, unsubscribe and the penalties.",
      h1: "The Spam Act, applied to real business messages",
      intro: [
        "The Spam Act 2003 applies to commercial electronic messages sent to or from Australia. It is enforced by the Australian Communications and Media Authority (ACMA), and the penalties for businesses that ignore it are real. The Act is short, but the questions around it are specific: when is consent implied, what counts as a commercial message, and what must an unsubscribe link do.",
        "Each page below takes one situation a small business actually faces, and answers it from the Act and ACMA's own guidance.",
      ],
    },
  },
  {
    key: "cyber-insurance",
    base: "/cyber-insurance",
    name: "Cyber insurance",
    eyebrow: "Cyber insurance",
    folder: "cyber-insurance",
    param: "slug",
    hub: {
      title: "Cyber Insurance Requirements for Australian Business | TITANOS",
      metaDescription: "What insurers ask for before they quote cyber insurance in Australia, the controls behind each question and how to answer honestly without overpaying.",
      h1: "Cyber insurance requirements, explained",
      intro: [
        "Cyber insurance proposal forms have become security audits in disguise. Insurers ask whether you use multi-factor authentication, how you back up and whether you can restore, and a wrong or careless answer can put a later claim at risk.",
        "Each page below takes one requirement or one decision, explains why insurers ask it, and says what a small business needs in place to answer yes truthfully. General information, not insurance or legal advice.",
      ],
    },
  },
  {
    key: "breach-scenarios",
    base: "/data-breach",
    name: "Data breach scenarios",
    eyebrow: "Data breach scenario",
    folder: "breach-scenarios",
    param: "slug",
    hub: {
      title: "Data Breach Scenarios: What to Do and Who to Tell | TITANOS",
      metaDescription: "Worked data breach scenarios for Australian businesses, each walked through the notifiable data breaches test, the clock and the notices that follow.",
      h1: "Data breach scenarios, worked through",
      intro: [
        "Every business expects a breach to look like a movie hack. In practice it is a misaddressed email, a stolen phone, a supplier incident or a staff member who looked at files they should not have. The notifiable data breaches scheme applies the same test to all of them, and the outcome depends on facts.",
        "Each page below takes one realistic scenario and works through the Privacy Act test: what was exposed, whether serious harm is likely, what remedial action changes the answer and what notices are required.",
      ],
    },
  },
  {
    key: "essential-eight-controls",
    base: "/essential-eight/controls",
    name: "Essential Eight controls",
    eyebrow: "Essential Eight control",
    folder: "essential-eight-controls",
    param: "slug",
    parentCrumb: { name: "Essential Eight", path: "/essential-eight/for" },
    hub: {
      title: "The Essential Eight, One Control at a Time | TITANOS",
      metaDescription: "Each of the ASD Essential Eight mitigation strategies explained for a small business: what it asks, what the maturity levels change and how to evidence it.",
      h1: "The Essential Eight, control by control",
      intro: [
        "The Essential Eight is eight separate strategies, and most businesses are strong on two or three and weak on the rest. Each page below takes one control from the ASD maturity model, says what each maturity level asks in plain terms and shows how to check your own position.",
        "Every page cites the Australian Signals Directorate's published guidance, so you can read the source for yourself.",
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
