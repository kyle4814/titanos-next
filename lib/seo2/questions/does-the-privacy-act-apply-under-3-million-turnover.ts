import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "does-the-privacy-act-apply-under-3-million-turnover",
  label: "Does the Privacy Act apply under AU$3m turnover?",
  title: "Does the Privacy Act Apply Under AU$3m Turnover?",
  metaDescription: "Under AU$3 million turnover you are usually outside the Privacy Act, but five things can switch it back on. How turnover is counted and how to check yours.",
  h1: "Does the Privacy Act apply to my business if turnover is under AU$3 million?",
  intro: [
    "Often not, but the turnover figure is only the first test. Section 6D of the Privacy Act 1988 treats a business as small when its annual turnover for the previous financial year was AU$3,000,000 or less, and a small business operator is outside the Act's Australian Privacy Principles. The same section then lists six situations that take a business out of the exemption whatever its turnover.",
    "This page explains how the AU$3 million figure is worked out, which income counts, the traps that catch owners who think they are exempt, and the few rules that still bind an exempt business. The text is drawn from the Act's current compilation on legislation.gov.au.",
  ],
  sections: [
    {
      h2: "How the turnover test is worked out",
      body: [
        "The test looks backwards. Under section 6D(1), your business is a small business at a given moment in a financial year if its turnover for the previous financial year was AU$3 million or less. A business that crossed the line in the year ended 30 June 2026 is therefore tested on that figure for the whole of 2026 to 2027, not on what it is earning now.",
        "A business that did not exist in the previous year is tested the other way round, on its turnover for the current year (section 6D(2)). If a business ran for only part of a year, section 6DA scales the figure up using a formula, so a strong first half cannot hide behind a short trading period.",
      ],
    },
    {
      h2: "What counts as turnover",
      body: [
        "Section 6DA(1) gives a defined list rather than a loose idea of revenue. Turnover is the total earned in the year, in the course of the business, from the items below. The Act's own note adds that, for a business with no other business, the figure is often close to the instalment income reported to the Australian Taxation Office, which is a useful sanity check but not the legal test.",
      ],
      bullets: [
        "Proceeds of sales of goods and services.",
        "Commission income.",
        "Repair and service income.",
        "Rent, leasing and hiring income.",
        "Government bounties and subsidies, which catches grants a small operator might forget.",
        "Interest, royalties and dividends.",
        "Other operating income.",
      ],
    },
    {
      h2: "The six switches that turn the Act back on",
      body: [
        "Even with turnover under the line, section 6D(4) removes the exemption in these situations. The practical hazard is that several of them look like ordinary trading.",
      ],
      bullets: [
        "A past year above AU$3 million. If the business has ever had a completed financial year above the figure since it started, it stays out of the exemption even if turnover later falls.",
        "Providing a health service and holding health information, other than in an employee record. A mobile massage therapist or a personal trainer who records injuries can be caught.",
        "Disclosing personal information about someone to anyone else for a benefit, service or advantage, such as selling a customer list or swapping leads for a discount.",
        "Providing a benefit, service or advantage to collect personal information about someone from another party.",
        "Being a contracted service provider for a Commonwealth contract, even a small subcontract.",
        "Being a credit reporting body.",
      ],
    },
    {
      h2: "Group structures and multiple businesses",
      body: [
        "Section 6D(3) says a small business operator carries on one or more small businesses and does not carry on any business that is not small. Turnover is judged business by business, not added together, but a single large business is enough to make the whole operator ineligible. Section 6D(9) goes further for companies: a body corporate related to one that carries on a larger business is not a small business operator. A franchisee company under the threshold that is related to a larger corporate group can therefore be covered.",
        "Two exceptions soften the disclosure and collection switches. Under sections 6D(7) and 6D(8), disclosing or collecting with the individual's consent, or as required or authorised by legislation, does not by itself end the exemption.",
      ],
    },
    {
      h2: "What still applies if you are exempt",
      body: [
        "A small business operator is outside the Australian Privacy Principles, but not outside every rule. Anyone holding tax file number information, which includes most employers, is a file number recipient, and Part IIIC extends the notifiable data breach scheme to tax file number information (section 26WE(1)(d)). The Spam Act 2003 applies regardless of size, and our page on [marketing to customer email addresses](/questions/can-i-use-customer-emails-for-marketing) sets out those rules. State health records laws and contract terms can also bind you.",
        "Section 6EA lets a small business operator choose in writing to be treated as an organisation. The Commissioner then lists the operator's business names and ABN on a public register until the choice is revoked. Some owners opt in to win larger clients, and the Act allows them to revoke it later.",
      ],
    },
  ],
  checklistHeading: "How to check your own position",
  checklist: [
    "Pull your total income for the last completed financial year from your accounts, using the section 6DA categories, including grants and interest.",
    "Compare it with AU$3,000,000, and check your earlier years back to the day the business started.",
    "If the business started in the current year, estimate this year's turnover and scale part years as section 6DA(2) requires.",
    "List every business you or your company carry on, and any related companies and their turnover.",
    "Ask whether you provide any health service, however informal, and whether you hold health information about clients.",
    "Ask whether you sell, swap or share customer details for any benefit, or pay anyone for contact details.",
    "Check whether you hold any Commonwealth contract or subcontract, including cleaning, catering, IT or training work.",
    "Write down the answer and the date, and repeat the check after each financial year ends.",
    "If you are covered, publish a privacy policy and prepare a data breach response plan before an incident, not after.",
    "If you are exempt, still protect tax file numbers and follow the Spam Act.",
  ],
  faqs: [
    {
      q: "If I earn AU$2.9 million this year and AU$3.2 million next year, when does the Act apply?",
      a: "The test uses the previous financial year. Your business is still small while it is judged on the AU$2.9 million year. Once a completed year exceeds AU$3 million, the business falls outside the exemption and does not return to it.",
    },
    {
      q: "Do GST amounts count towards turnover?",
      a: "Section 6DA lists the income categories but does not mention GST, so ask your accountant how your figures are built. Use the same figure consistently and record how you worked it out.",
    },
    {
      q: "Does a sole trader count as a small business operator?",
      a: "Yes. The definition covers individuals, companies, partnerships, trusts and unincorporated associations, so the form of the business does not matter. The turnover figure and the switches do.",
    },
    {
      q: "Can I be exempt from the Privacy Act and still get a complaint?",
      a: "For its general handling of personal information, an exempt business is outside the OAIC's complaint process under the Act. Customers can still raise problems under other laws, such as the Spam Act, or with a platform, bank or contract counterparty, so a clear privacy practice protects you either way.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6C to 6EA and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "Spam Act 2003 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "OAIC: small business and your privacy rights", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights-topics/small-business" },
  ],
  related: ["/compare/small-business-exemption-vs-app-entity", "/questions/do-i-need-a-privacy-policy", "/privacy-act/small-business-exemption", "/guides/privacy-act-small-business-australia", "/free-audit", "/privacy-care"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
