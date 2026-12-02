import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "do-small-businesses-have-to-report-a-data-breach",
  label: "Do small businesses have to report a data breach?",
  title: "Do Small Businesses Have to Report a Data Breach?",
  metaDescription: "Many small businesses are outside the breach reporting scheme, but not all. Who is covered, which exceptions pull a small firm in, and what to do if unsure.",
  h1: "Do small businesses have to report a data breach in Australia?",
  intro: [
    "It depends on which kind of small business you are. The notifiable data breaches (NDB) scheme in Part IIIC of the Privacy Act 1988 binds entities that already have obligations under the Australian Privacy Principles. A business with annual turnover of AU$3 million or less is usually not one of them, so it usually has no legal duty to report. But a long list of small businesses are caught anyway, including health providers, businesses that trade in personal information, and any that hold tax file numbers.",
    "This page works through who is in the scheme, who is out, and the exceptions that catch firms who assumed they were exempt. Even where reporting is not required, telling people can be the right move. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Who the scheme covers",
      body: [
        "Part IIIC applies to agencies and organisations that have obligations under the Australian Privacy Principles (APP entities), to credit reporting bodies, to credit providers, and to tax file number (TFN) recipients in relation to TFN information. The OAIC's guidance describes it as applying to the same group already bound by the Privacy Act's information security duty, plus those other categories.",
        "In practice that means most medium and large businesses, all government agencies, and a good number of small ones. Turnover over AU$3 million in any completed financial year brings a business in, and once in, it generally stays in.",
      ],
    },
    {
      h2: "Small businesses that are outside",
      body: [
        "Under section 6D a small business operator has turnover of AU$3 million or less. It is outside the APPs, and so outside the NDB scheme for ordinary personal information. A local bookkeeper selling nothing but its own services, with no health records and no data trading, is typically in this group. The business can still choose to report, and the OAIC accepts voluntary notifications.",
      ],
    },
    {
      h2: "Small businesses pulled in anyway",
      body: [
        "Section 6D(4) removes the exemption in several situations, and each one brings the NDB scheme with it. The traps are ordinary activities that do not feel like data businesses.",
      ],
      bullets: [
        "Providing a health service and holding health information, such as a physiotherapist, counsellor, gym that records injuries, or childcare centre.",
        "Disclosing personal information about someone for a benefit, service or advantage, or collecting it for that purpose.",
        "Being a contracted service provider under a Commonwealth contract.",
        "Being a credit reporting body or a credit provider.",
        "Having had a completed financial year above AU$3 million.",
        "Choosing to be treated as an organisation under the Act (section 6EA).",
      ],
    },
    {
      h2: "The tax file number rule for everyone",
      body: [
        "Even a business that is otherwise exempt may hold TFNs, for example on employee tax declarations. Under the Privacy (Tax File Number) Rule and Part IIIC, a TFN recipient must notify an eligible breach involving TFN information. A payroll mailbox sent to the wrong person can therefore trigger a duty for a business that has never thought of itself as covered.",
        "If you are unsure, our page on [whether a TFN differs from other personal information](/questions/is-a-tax-file-number-different-from-other-personal-information) explains the extra rules in plain language.",
      ],
    },
    {
      h2: "What a covered small business has to do",
      body: [
        "The same test applies to every covered entity. You assess a suspected breach, and if it is an eligible data breach, one that is likely to cause serious harm to someone, you lodge a statement with the OAIC and tell the people affected. The timing rules are in [how long you have to report a data breach](/questions/how-long-do-i-have-to-report-a-data-breach). Not reporting where required is an interference with privacy.",
      ],
    },
  ],
  checklistHeading: "Working out whether you must report",
  checklist: [
    "Add up your turnover for each completed financial year since the business began.",
    "Check whether any year went over AU$3 million.",
    "List every kind of information you hold, and flag health information and TFNs.",
    "Check whether you sell, swap or buy personal information or lead lists.",
    "Check your contracts for any Commonwealth service provider clause.",
    "Check whether you ever opted in to the Privacy Act.",
    "If you are covered, name who assesses a suspected breach and who signs the statement.",
    "If you are exempt, still keep a short written note of why you decided not to report.",
    "Ask your insurer whether it expects notice of any breach, covered or not.",
  ],
  faqs: [
    {
      q: "Is my sole trader business covered by the data breach scheme?",
      a: "Only if the Act applies to you. A sole trader with turnover of AU$3 million or less is usually exempt, unless a health service, data trading or another exception applies.",
    },
    {
      q: "Can a business outside the scheme still report?",
      a: "Yes. The OAIC accepts voluntary notifications, and telling affected people can help them protect themselves.",
    },
    {
      q: "Does the AU$3 million test look at this year or last year?",
      a: "It looks at the previous financial year for most businesses, and any earlier completed year above the line keeps you out of the exemption.",
    },
    {
      q: "What if I am not sure whether I am covered?",
      a: "Treat it as covered until you have checked. The cost of an unnecessary assessment is small compared with an unreported eligible breach.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC and section 6D (legislation.gov.au)", url: ACT },
    { label: "OAIC: About the Notifiable Data Breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/about-the-notifiable-data-breaches-scheme" },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "OAIC: Report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
  ],
  related: ["/questions/does-the-privacy-act-apply-under-3-million-turnover", "/compare/small-business-exemption-vs-app-entity", "/questions/what-is-a-notifiable-data-breach", "/questions/is-a-tax-file-number-different-from-other-personal-information", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
