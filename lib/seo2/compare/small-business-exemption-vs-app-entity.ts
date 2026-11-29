import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "small-business-exemption-vs-app-entity",
  label: "Exempt small business or APP entity",
  title: "Small Business Exemption or APP Entity: Which Are You?",
  metaDescription: "Side by side: what a Privacy Act exempt small business must do compared with an APP entity, the exceptions that remove the exemption, and the option to opt in.",
  h1: "Small business exemption or APP entity: which are you?",
  intro: [
    "You are exempt from the Privacy Act's main obligations only if your business has annual turnover of AU$3 million or less and none of the statutory exceptions applies to you. If either test fails, you are an APP entity and the Australian Privacy Principles, the notifiable data breaches scheme and the OAIC's enforcement powers apply to you in full. The status is decided by the facts, not by choice, with one exception: an exempt business can opt in.",
    "This comparison puts the two positions side by side, walks through the exceptions that catch businesses by surprise, and says what a sensible exempt business should do anyway. Section references are to the Privacy Act 1988.",
  ],
  sections: [
    {
      h2: "The two positions at a glance",
      body: [
        "The table covers the obligations small businesses ask about most. It describes the Act's requirements for an APP entity and the position of a small business operator who is outside the Act.",
      ],
      table: {
        caption: "Exempt small business operator compared with an APP entity under the Privacy Act 1988",
        head: ["Topic", "Exempt small business operator", "APP entity"],
        rows: [
          ["Who is in it", "Turnover of AU$3,000,000 or less, no completed financial year above that, and no exception applies (section 6D).", "A completed financial year above AU$3,000,000, or any exception applies, or the business has opted in."],
          ["Australian Privacy Principles", "Do not apply to the business's own handling of personal information.", "All 13 principles apply."],
          ["Privacy policy (APP 1)", "Not required by the Act.", "Clearly expressed, up-to-date policy required, free of charge and in a suitable form."],
          ["Collection notice (APP 5)", "Not required by the Act.", "Reasonable steps to notify the APP 5.2 matters at or before collection."],
          ["Security and destruction (APP 11)", "Not required by the Act.", "Reasonable steps to protect information, including technical and organisational measures, and to destroy or de-identify it when no longer needed."],
          ["Data breach notification (Part IIIC)", "Does not apply to ordinary personal information, though it does apply to tax file number information held.", "Assess a suspected eligible data breach within 30 days and notify the OAIC and affected individuals."],
          ["Access and correction (APPs 12 and 13)", "Not required by the Act.", "Must respond to requests for access and correction within a reasonable period."],
          ["Complaints and enforcement", "The OAIC cannot investigate the business under the APPs.", "The OAIC can investigate, and civil penalties and infringement notices are available."],
        ],
      },
    },
    {
      h2: "The exceptions that remove the exemption",
      body: [
        "Section 6D(4) says a business is not a small business operator if it does any of the following. Check each one against what you really do, because several apply to ordinary trading activity.",
      ],
      bullets: [
        "It has had annual turnover of more than AU$3,000,000 for a financial year that has ended since it started or since the section commenced. Once that happens, a later fall in turnover does not restore the exemption.",
        "It provides a health service to another individual and holds any health information, other than in an employee record.",
        "It discloses personal information about another individual to anyone else for a benefit, service or advantage, unless the person consented or the law requires or authorises it.",
        "It provides a benefit, service or advantage to collect personal information about another individual from anyone else, unless the person consented or the law requires it.",
        "It is a contracted service provider for a Commonwealth contract.",
        "It is a credit reporting body.",
        "It is a body corporate related to a body corporate that carries on a business that is not a small business.",
      ],
    },
    {
      h2: "Opt-in, and the rules that follow you regardless",
      body: [
        "Section 6EA lets an exempt operator choose, in writing to the Commissioner, to be treated as an organisation. While the choice is registered, the Act applies as if you were one. Some businesses do this to win work from clients who ask for it, or to show customers a clear standard. You can later revoke the choice, but complaints about the time it applied remain open.",
        "Some rules apply to small business operators in particular activities. Section 6E treats an operator as an organisation for anti-money laundering activities, for the Consumer Data Right if accredited, and where regulations prescribe it. Anyone holding tax file number information is a file number recipient under section 11 and must follow the tax file number rules.",
      ],
    },
    {
      h2: "What a sensible exempt business does anyway",
      body: [
        "Being outside the Act does not put you outside every obligation. A client contract can bind you to privacy and security terms. A platform, payment provider or insurer may ask for a policy. State laws and the federal statutory tort for serious invasions of privacy, which started in 2025, are separate from the principles. And your customers will judge you on how you treat their details.",
        "A reasonable minimum is a short privacy policy, multi-factor authentication on email and cloud accounts, a rule for deleting data you no longer need, and a plan for what you would do after a breach. That also makes the step up easy if your turnover passes AU$3 million: the first completed financial year above that figure takes you out of the exemption for good, so the preparation is worth doing before you see the number.",
      ],
    },
  ],
  checklistHeading: "How to work out your status",
  checklist: [
    "Add up turnover for each completed financial year using the section 6DA items, including sales, commission, rent, interest and subsidies, and note whether any year passed AU$3 million.",
    "If you started trading during the year, apply the new business test using the current year's turnover.",
    "Ask whether you provide any health service and hold any health information about clients.",
    "Ask whether you sell, swap or pass on customer details to anyone for a benefit, service or advantage.",
    "Ask whether you pay for, or are rewarded for, collecting personal information from third parties without consent.",
    "Check every contract for a Commonwealth government client, and every business you are related to.",
    "Write down the answers, the date and who checked them, and keep the note with your records.",
    "If you are exempt, decide whether to opt in under section 6EA or to follow the APPs voluntarily.",
    "If you are covered, publish a privacy policy, write a breach plan and review your security this month.",
    "Re-test the status each financial year, and again before you take a government contract.",
  ],
  faqs: [
    {
      q: "When do I become covered if my turnover grows past AU$3 million?",
      a: "Section 6D(4)(a) takes a business out of the exemption once it has had a completed financial year with turnover above AU$3,000,000. A later fall in turnover does not bring it back, so prepare as the threshold approaches.",
    },
    {
      q: "Does turnover mean profit?",
      a: "No. Section 6DA defines annual turnover as the total of items such as sales proceeds, commission, rent and leasing income, subsidies, interest and other operating income earned in the year, not the profit left after costs.",
    },
    {
      q: "Can an exempt business be sued for a privacy breach?",
      a: "The APPs and the OAIC's complaints process do not apply to it, but the statutory tort for serious invasions of privacy, contract terms and other laws such as defamation or confidentiality can still create liability.",
    },
    {
      q: "Is opting in worth it?",
      a: "It can help if clients or tenders ask for a privacy standard, and it signals care. It also commits you to the full principles and the breach scheme, so do it only once your practices are in place.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6DA, 6E, 6EA and 11 (legislation.gov.au)", url: ACT },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/guides/privacy-act-small-business-australia", "/privacy-act", "/privacy-act/for", "/products/privacy-policy-template-pack", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
