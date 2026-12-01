import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "does-the-privacy-act-apply-to-my-sole-trader-business",
  label: "Privacy Act for sole traders",
  title: "Does the Privacy Act Apply to My Sole Trader Business?",
  metaDescription: "A sole trader is an organisation under the Privacy Act, usually exempt under AU$3 million turnover. The exceptions that switch it on, and what still applies.",
  h1: "Does the Privacy Act apply to my sole trader business?",
  intro: [
    "Probably not in full, but you cannot assume. A sole trader is an individual carrying on a business, and the Privacy Act 1988 treats an individual as an organisation when they run a business. Most sole traders then fall into the small business exemption, because annual turnover of AU$3 million or less takes a business outside the Australian Privacy Principles. The exemption does not apply if the business provides a health service, trades in personal information, or meets one of the other listed exceptions.",
    "This page covers how sole traders are classified, the threshold, the exceptions that catch tradies, therapists and consultants, and the rules that still apply when you are exempt. The wording follows the Act on legislation.gov.au and the OAIC small business guidance. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "How the Act sees a sole trader",
      body: [
        "Section 6C defines an organisation to include an individual, a body corporate, a partnership, an unincorporated association and a trust, but it carves out a small business operator. Separately, section 7B(1) exempts an individual acting in a personal capacity, which is not the same as running a business. So a sole trader is inside the definition until the small business operator carve-out applies. There is no separate privacy regime for sole traders, and no special rule that makes them exempt because they are a single person.",
        "Employee records get their own treatment. A private sector employer's acts that relate directly to a current or former employment relationship and an employee record are exempt under section 7B(3), but that exemption does not reach a customer file.",
      ],
    },
    {
      h2: "The turnover threshold",
      body: [
        "Under section 6D a small business has annual turnover of AU$3 million or less for the previous financial year, and a sole trader who meets that and no exception is a small business operator. Turnover counts items such as sales, commission, rent, interest and government grants. Most sole traders sit far below the line, which is why many never think about the Act.",
        "Any completed financial year above the threshold keeps you outside the exemption afterwards, so check your history, not only last year. Our page on [the AU$3 million turnover test](/questions/does-the-privacy-act-apply-under-3-million-turnover) works through the calculation.",
      ],
    },
    {
      h2: "Exceptions that catch sole traders",
      body: [
        "Many sole traders are caught by the exceptions rather than the turnover. A massage therapist, a counsellor or a personal trainer who records health details is a health service provider. A real estate agent or a marketer who sells lead lists may be disclosing personal information for a benefit.",
      ],
      bullets: [
        "Providing a health service and holding health information.",
        "Disclosing personal information for a benefit, service or advantage, or collecting it for one.",
        "Working as a contracted service provider under a Commonwealth contract.",
        "Being a credit reporting body.",
        "Opting in under section 6EA.",
      ],
    },
    {
      h2: "What still applies when you are exempt",
      body: [
        "Exempt does not mean ungoverned. If you hold tax file numbers, the Privacy (Tax File Number) Rule and the TFN provisions bind you. The Spam Act 2003 and the Do Not Call Register rules apply to your marketing whatever your turnover. State health records laws, surveillance laws and contract terms from larger clients may also apply.",
        "Customers and corporate buyers increasingly ask suppliers for a privacy policy and sound security regardless of the legal position. A clear policy and basic controls win work. See [whether you need a privacy policy](/questions/do-i-need-a-privacy-policy) for what to include.",
      ],
      table: {
        caption: "Sole trader positions at a glance",
        head: ["Situation", "Privacy Act APPs apply?", "Why"],
        rows: [
          ["Turnover under AU$3m, no exceptions", "No", "Small business operator"],
          ["Same, but holds client health records", "Yes", "Health service exception"],
          ["Same, but sells a customer list", "Yes, in most cases", "Disclosure for a benefit"],
          ["Past year over AU$3m", "Yes", "Once over the line"],
          ["Holds tax file numbers only", "Only TFN rules", "TFN provisions"],
        ],
      },
    },
  ],
  checklistHeading: "Working out your position as a sole trader",
  checklist: [
    "Add up turnover for the last financial year and every earlier completed year.",
    "List what you collect from customers, and flag any health details.",
    "Check whether you ever sell, swap or share customer details for payment or a discount.",
    "Check your contracts for Commonwealth government work.",
    "Note any tax file numbers you hold, for example for staff.",
    "Check your marketing against the Spam Act and the Do Not Call Register.",
    "Write a short privacy policy even if the Act does not demand one.",
    "Secure email and devices with multi-factor authentication and updates.",
    "Write down your decision and the date, and review it each year.",
  ],
  faqs: [
    {
      q: "Is a sole trader exempt from the Privacy Act?",
      a: "Usually, if turnover is AU$3 million or less and no exception applies. The exemption is not automatic and depends on what the business does.",
    },
    {
      q: "I am a sole trader therapist. Does the Act apply?",
      a: "Yes, if you provide a health service and hold health information, whatever your turnover.",
    },
    {
      q: "Can I choose to be covered?",
      a: "Yes. A small business operator can choose to be treated as an organisation under section 6EA, and that choice can help win larger clients.",
    },
    {
      q: "Do I need to report a data breach as a sole trader?",
      a: "Only if the Act applies to you, or if you hold tax file number information. See our page on small business reporting.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6C, 6D, 6EA and 7B (legislation.gov.au)", url: ACT },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "Spam Act 2003 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
  ],
  related: ["/questions/does-the-privacy-act-apply-under-3-million-turnover", "/compare/small-business-exemption-vs-app-entity", "/questions/do-small-businesses-have-to-report-a-data-breach", "/questions/do-i-need-a-privacy-policy", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
