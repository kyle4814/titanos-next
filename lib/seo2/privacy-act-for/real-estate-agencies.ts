import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "real-estate-agencies",
  label: "Real estate agencies",
  title: "Privacy Act for Real Estate Agencies in Australia",
  metaDescription: "Sales agencies collect vendor, buyer and finance details and now carry AML/CTF duties. What the Privacy Act, marketing rules and settlement fraud mean for you.",
  h1: "The Privacy Act for real estate agencies",
  intro: [
    "Selling agencies sit on a stream of personal information: vendor identity and finances, buyer enquiries, offer details and, since 1 July 2026, anti-money laundering records. Whether the full Privacy Act applies depends on turnover and a few exceptions, but a marketing database, a reporting entity status or a referral fee can each change the answer.",
    "This page deals with the sales side of an agency. If you manage rentals as well, see our page for [property managers](/privacy-act/for/property-managers), which covers tenant applications and tenancy databases.",
  ],
  sections: [
    {
      h2: "Does the Act apply to a small agency?",
      body: [
        "A business is small under section 6D(1) when its previous year's annual turnover was AU$3 million or less. Section 6D(4) means a small business operator loses that status if it discloses personal information about another individual to anyone else for a benefit, service or advantage, if it provides a benefit to collect personal information about another individual from someone else, or if it is related to a body corporate carrying on a business that is not small. Agencies that belong to a franchise group or a larger corporate family should check the related bodies rule in section 6D(9) first.",
        "Section 6D(7) and (8) protect disclosure and collection done with the individual's consent or as required or authorised by legislation. Lead sharing with a mortgage broker or a finance referral partner for a fee should therefore be built around recorded consent.",
        "Section 6E(1A) applies the Act to AML/CTF activities of a small business operator that is a reporting entity. For agencies, that is now a live issue.",
      ],
    },
    {
      h2: "The data a sales agency collects",
      body: ["Much of it is collected from people who are not yet clients, such as a buyer at an open home."],
      bullets: [
        "Vendor identity documents, ownership details, finance and mortgage information and the reasons for selling.",
        "Buyer registers: names, phone numbers, email addresses, budgets, finance pre-approvals and offers.",
        "Open home sign-in sheets, enquiry forms, call recordings and CCTV or photos taken inside homes.",
        "Marketing lists built from appraisal requests, past sales and portal leads.",
        "Customer due diligence records for buyers and sellers, now required for the designated services described below.",
      ],
    },
    {
      h2: "Marketing: APP 7 and the Spam Act",
      body: [
        "APP 7.1 stops an organisation using or disclosing personal information for direct marketing, subject to exceptions. Under APP 7.2, you can market to someone whose non-sensitive information you collected from them, if they would reasonably expect it and you offer a simple way to opt out and they have not done so. Sensitive information needs consent.",
        "Email and SMS marketing is separately regulated by the Spam Act 2003, which requires consent and a working unsubscribe. A sign-in sheet that says 'we may contact you about similar properties' and an obvious unsubscribe in every message cover both laws. A sheet left on a bench, readable by every later visitor, is itself a small disclosure, so use a form or tablet that shows one entry at a time.",
      ],
    },
    {
      h2: "AML/CTF: real estate is now a designated service",
      body: [
        "Table 5 in section 6 of the AML/CTF Act lists real estate services, including brokering the sale, purchase or transfer of real estate for a buyer, seller, transferee or transferor, and selling real estate where the sale is not brokered by an independent agent. Table 6 adds professional services such as assisting with a transfer. Under the Amendment Act's transitional provisions, the AML/CTF program, customer due diligence, reporting and record keeping duties applied to these services from 1 July 2026, and a business that provided only these services had until 29 July 2026 to enrol.",
        "Customer due diligence means collecting identity and other information about both parties, so the records are personal information under the Privacy Act through section 6E(1A). Keep them in one secured place and set a retention period tied to the AML/CTF record-keeping rules, not an open-ended inbox.",
      ],
    },
    {
      h2: "Settlement fraud and breach reporting",
      body: [
        "The ASD's Australian Cyber Security Centre says cybercriminals are targeting all parties in property transactions, including real estate agents, by hacking email accounts or registering lookalike domains and then inserting false bank details for settlement or rental payments. It advises confirming bank detail changes by phone using a number you already hold, training staff and enabling multi-factor authentication.",
        "A compromised mailbox holding buyer and vendor identity details can be an eligible data breach under Part IIIC if serious harm is likely. The Act requires an assessment within 30 days and notice to the OAIC and affected people where the test is met. Separately, a statutory tort for serious invasions of privacy has been in force since June 2025, which matters for staff who share buyer details or photos beyond what a sale needs.",
      ],
    },
  ],
  checklistHeading: "Sales agency privacy checklist",
  checklist: [
    "Decide whether the APPs apply to you by turnover, related bodies, referral fees and reporting entity status, and record the date.",
    "Replace paper sign-in sheets with a form that collects consent to contact and shows a short collection notice.",
    "Add a visible unsubscribe to every marketing email and a stop reply to every SMS, and honour requests promptly.",
    "Get recorded consent before passing a vendor's or buyer's details to a broker, mover or any partner who pays you.",
    "Work out which of your services fall in table 5 or 6 of the AML/CTF Act, then confirm your enrolment, program and records.",
    "Store identity records in one secured system with role-based access and logging, not in email threads.",
    "Enable multi-factor authentication on email and the CRM, and block auto-forwarding rules to outside addresses.",
    "Adopt a phone check for any change of bank details during a sale or letting.",
    "Review any overseas support or cloud provider against APP 8.",
    "Write a breach plan and run a ten minute drill once a year.",
  ],
  faqs: [
    {
      q: "Do we need a privacy policy if we are under AU$3 million?",
      a: "APP 1 requires one of every APP entity. If an exception applies or you have opted in, you need it. Many agencies publish one anyway because buyers and vendors expect it.",
    },
    {
      q: "Can we keep buyer enquiries on a list for future listings?",
      a: "Yes, under APP 7.2, if you collected the details from the individual, they would reasonably expect it, you offer an easy opt out and they have not used it. Email and SMS also need Spam Act consent.",
    },
    {
      q: "Are we a reporting entity under the AML/CTF Act?",
      a: "If you provide a service in table 5 or 6 of section 6, you are, and the main duties applied from 1 July 2026. Read the table and check with AUSTRAC for your situation.",
    },
    {
      q: "Is a lookalike email a breach?",
      a: "A lookalike domain fooling a client is a fraud against them, not necessarily a breach of your systems. If your mailbox was accessed, assess it as a possible eligible data breach.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6E, APPs 5, 7, 8, 11 and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "Anti-Money Laundering and Counter-Terrorism Financing Act 2006, section 6 tables 5 and 6 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2006A00169/latest/text" },
    { label: "Anti-Money Laundering and Counter-Terrorism Financing Amendment Act 2024, Schedule 3 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00110/latest/text" },
    { label: "Spam Act 2003 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ASD's ACSC: property related business email compromise scams", url: "https://www.cyber.gov.au/about-us/alerts/property-related-business-email-compromise-scams-rising-australia" },
    { label: "AUSTRAC: business guidance", url: "https://www.austrac.gov.au/business" },
  ],
  related: ["/industries/real-estate", "/privacy-act/for/property-managers", "/privacy-act/for/conveyancers", "/guides/privacy-act-small-business-australia", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
