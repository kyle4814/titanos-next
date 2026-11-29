import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "financial-advisers",
  label: "Financial advisers",
  title: "Privacy Act for Financial Advisers in Australia",
  metaDescription: "Financial advisers hold health, super, TFN and family data. See how the Privacy Act, Corporations Act duties, ASIC reporting and AUSTRAC fit.",
  h1: "The Privacy Act for financial advisers",
  intro: [
    "A financial adviser's client file is a map of a whole life: income, debts, super, insurance, health, relationships, dependants and often a tax file number. Whether the Privacy Act binds your practice turns on turnover and structure, but the licence you operate under asks for the same discipline in a different form, through the risk management duty in the Corporations Act.",
    "This page covers where the small business exemption leaves a practice, why advice files are unusually sensitive, how a data incident can become a reportable situation to ASIC, and how AUSTRAC's new professional services rules apply to an adviser who helps set up an SMSF.",
  ],
  sections: [
    {
      h2: "Exemption, exceptions and your licensee",
      body: [
        "Many advice practices are small businesses under section 6D, with turnover of AU$3 million or less, and so sit outside the Australian Privacy Principles. Four features undo that. A practice related to a larger body corporate is not small (section 6D(9)). A disclosure of client information to another party for a benefit, service or advantage, for example a referral fee, removes the exemption unless the client consented (sections 6D(4)(c) and 6D(7)(a)). The practice can opt in under section 6EA. And a reporting entity under the AML/CTF Act is treated as an organisation for that activity (section 6E(1A)).",
        "Authorised representatives should also read their licensee's privacy and information security policy, because the licensee must take reasonable steps to ensure its representatives comply with the financial services laws (Corporations Act section 912A(1)(ca)), and its standards will often be tougher than the minimum.",
      ],
    },
    {
      h2: "Why advice files are sensitive",
      body: [
        "Personal and general advice generates information that the Act treats with extra care. Health information is sensitive information, and a client who is buying life, income protection or trauma cover will describe diagnoses, medications and family history. APP 3.3 requires consent to collect sensitive information, and that consent should be recorded in the fact find.",
        "Super and SMSF work brings tax file numbers, member balances, trustee details and rollover forms, which engage the Privacy (Tax File Number) Rule 2015 for every adviser, large or small, because holding a TFN makes you a file number recipient under section 11. The best interests duty in section 961B of the Corporations Act, with its requirement to identify the client's relevant circumstances and make reasonable inquiries where information is incomplete, also pushes advisers to collect a great deal. Collect what the advice needs and record why.",
      ],
    },
    {
      h2: "From a data incident to a reportable situation",
      body: [
        "Section 912A(1)(h) requires a financial services licensee to have adequate risk management systems. Section 912D makes a significant breach of a core obligation, which includes section 912A, a reportable situation, and a breach is treated as significant if it involves a civil penalty provision or is likely to cause material loss or damage to a client. Section 912DAA(3) requires a report to ASIC within 30 days after the licensee first knows, or is reckless as to whether, there are reasonable grounds to believe a reportable situation has arisen.",
        "A serious data failure may therefore trigger two clocks at once: the 30-day assessment under section 26WH of the Privacy Act and the 30-day report to ASIC. If you are an authorised representative, tell your licensee at once so they can run both. Relevant providers must also comply with the Code of Ethics made under section 921E of the Corporations Act.",
      ],
    },
    {
      h2: "AML/CTF status and the SMSF example",
      body: [
        "AUSTRAC states that AML/CTF obligations apply if you provide a designated service in table 6 from 1 July 2026. Its guidance works through an adviser who recommends an SMSF, introduces the client to a solicitor, instructs the solicitor to set up the trust, reviews the trust deed and helps with rollover and application forms. AUSTRAC concludes that this conduct is making arrangements as an AFSL holder for a person to receive a designated service (item 54 of table 1) and is not a table 6 service, because the adviser never holds or controls the money and does not create the trust.",
        "Reporting entity status matters for privacy because section 6E(1A) brings a small reporting entity into the Privacy Act for its AML/CTF activities, and because enrolment brings identity evidence you must store securely. Check AUSTRAC's guidance against your actual services rather than assuming either way.",
      ],
    },
    {
      h2: "Client communications and marketing",
      body: [
        "Newsletters, review invitations and market updates are direct marketing. APP 7.1 restricts an organisation's use of personal information for it, with exceptions that need a clear opt-out. Before you send a campaign, check that the collection notice at onboarding covered it and that sensitive details, such as a client's health, are never used for it without consent (APP 7.4).",
      ],
    },
  ],
  checklistHeading: "Financial adviser privacy checklist",
  checklist: [
    "Map where client files live across your advice software, CRM, email, paraplanning tools and shared drives.",
    "Record in each fact find that the client consented to collection of health and other sensitive information, and why it is needed.",
    "Read your licensee's information security and incident policy, and write down who you call first.",
    "Send statements of advice, ID and TFN documents through a secure portal rather than ordinary email.",
    "Review paraplanners, outsourced staff and software vendors for access and for where they store data.",
    "Check each referral arrangement for fees, and obtain written client consent before passing details on.",
    "Check your services against AUSTRAC's table 6 guidance and your existing AML/CTF status, and enrol if required.",
    "Rehearse a data incident once a year, including the 30-day Privacy Act assessment and ASIC reporting question.",
    "Remove departing staff and former paraplanners from every system on their last day.",
    "Use a collection notice at onboarding that covers marketing, referrals and any overseas processing.",
  ],
  faqs: [
    {
      q: "Do I have to follow the Privacy Act if my practice earns under AU$3 million?",
      a: "Possibly not the APPs, but TFN rules apply to any holder of TFN information, and your licensee and the Corporations Act risk duties still apply. A referral fee or related-entity structure can also remove the exemption.",
    },
    {
      q: "Is a data breach reportable to ASIC?",
      a: "It can be. If it amounts to a significant breach of a core obligation such as the risk management duty, section 912DAA requires a report within 30 days. Your licensee normally lodges it.",
    },
    {
      q: "Can I use client health information for a marketing email?",
      a: "Only with the client's consent for that purpose. APP 7.4 sets that rule for sensitive information, and health information is sensitive.",
    },
    {
      q: "Are statements of advice subject to the Privacy Act?",
      a: "They contain personal information, so they follow the same security rules as the rest of the file, and clients can ask for access to the underlying records.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6E, 6EA, 11, 26WH and APPs 3 and 7 (legislation.gov.au)", url: ACT },
    { label: "Corporations Act 2001, sections 912A, 912D, 912DAA, 921E and 961B (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A00818/latest/text" },
    { label: "Privacy (Tax File Number) Rule 2015 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2015L00249/latest/text" },
    { label: "AUSTRAC: professional designated services", url: "https://www.austrac.gov.au/new-austrac/designated-services-newly-regulated-entities/professional-designated-services" },
    { label: "ASIC: financial services regulatory resources", url: "https://asic.gov.au/regulatory-resources/financial-services/" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/privacy-act", "/privacy-act/for/mortgage-brokers", "/compare/small-business-exemption-vs-app-entity", "/products/breach-response-runbook", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
