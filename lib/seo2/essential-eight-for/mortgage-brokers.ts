import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "mortgage-brokers",
  label: "Mortgage brokers",
  title: "Essential Eight for Mortgage Brokers and Aggregators",
  metaDescription: "What the ASD Essential Eight means for a mortgage broker or credit representative, with credit licence duties, loan file risks, a checklist and primary sources.",
  h1: "The Essential Eight for mortgage brokers",
  intro: [
    "A mortgage broker should aim for Essential Eight maturity level one on every strategy, and the credit licensee behind the broker should be able to show that it took reasonable steps to make that happen. The National Consumer Credit Protection Act 2009 does not mention the Essential Eight, but it does require adequate technological resources and risk management systems, which is where the framework earns its place.",
    "This page is written for brokers, credit representatives and the small aggregator-linked businesses around them. It covers the loan file as a target, the credit licence duties, a plain way to share responsibility with your licensee, and a checklist.",
  ],
  sections: [
    {
      h2: "A loan file is a ready-made identity kit",
      body: [
        "To lodge an application a broker collects payslips, bank statements, tax returns, licence and passport scans, employment and rental history, details of debts and sometimes a credit report. Together those documents are enough to impersonate a person, and they arrive by email, upload links and phone photos in volumes few other small businesses see.",
        "Two attacks fit the trade closely. In the first, an attacker who controls a broker's mailbox reads live deals and changes bank details or settlement instructions in messages that look genuine. In the second, a stolen login to a lender or aggregator portal lets someone submit or alter applications under the broker's name. Both start with credentials, which is the level one threat.",
      ],
    },
    {
      h2: "What the credit licence asks",
      body: [
        "Under section 15B of the National Consumer Credit Protection Act, a mortgage broker is a licensee or credit representative that provides credit assistance for residential mortgages across more than one credit provider. Section 47(1) then requires a licensee to take reasonable steps to ensure its representatives comply with the credit legislation (paragraph (e)), to have adequate resources including technological resources (paragraph (l)(i)) and adequate risk management systems (paragraph (l)(ii)), and to be an AFCA member (paragraph (i)). Subsection 47(2) says adequacy is judged by the nature, scale and complexity of the credit activities.",
        "A broker owes clients a best interests duty under section 158LA (for the licensee) and 158LE (for a credit representative). A client who loses money because of a compromised file can say the duty was not met in the way it was handled. That is a legal argument for a court or AFCA to decide, so treat it as a reason to keep your evidence tidy, not as a prediction.",
      ],
    },
    {
      h2: "The Privacy Act side",
      body: [
        "The small business exemption turns on turnover of AU$3 million or less and on the activities listed in section 6D(4), such as disclosing personal information for a benefit, service or advantage. Disclosure with the individual's consent or as required by law does not remove the exemption under section 6D(7), so the answer differs between businesses. Credit reporting is separately regulated under Part IIIA of the Act. Get advice on your own position instead of assuming either way.",
        "If you are covered, APP 11.1 requires reasonable steps to protect personal information, and the notifiable data breaches scheme requires assessment within 30 days of a suspected eligible data breach. Read your aggregator and lender agreements as well, because they may set security terms beyond the law.",
      ],
    },
    {
      h2: "The eight strategies, applied to a broker's day",
      body: [
        "Level one asks for these controls. The examples show what they look like in a broker office.",
      ],
      bullets: [
        "**Multi-factor authentication** on email, the CRM, the aggregator platform and each lender portal, so a stolen password alone does not open a deal.",
        "**Patching** of the laptop, browser and PDF reader that handle bank statements, within two weeks, and operating systems within a month.",
        "**Application control and macro blocking** so a spreadsheet or installer sent as a fake payslip cannot run.",
        "**Administrator separation.** Do the setup work from a separate account and keep everyday email on a standard one.",
        "**Backups** of the CRM export and document store, with a copy that your everyday account cannot delete.",
      ],
    },
    {
      h2: "Sharing the work with your licensee",
      body: [
        "If you are a credit representative, ask your licensee or aggregator which controls it provides, which it expects from you, and how you should confirm them. If you run your own licence, put the target level and an owner for each strategy in your compliance plan, which section 47(1)(k) requires to be written. Note any exception with its compensating control and review date.",
      ],
    },
  ],
  checklistHeading: "Mortgage broker Essential Eight checklist",
  checklist: [
    "List every place client documents live: email, CRM, aggregator platform, lender portals, phones and cloud folders.",
    "Switch on multi-factor authentication for each, preferring an authenticator app or security key.",
    "Adopt a call-back rule for any change to settlement or bank details, using a phone number already on file.",
    "Use upload links with expiry instead of emailing identity documents where your platform allows it.",
    "Set automatic updates for the operating system, browser and PDF software and remove unsupported devices.",
    "Block macros in files from the internet and restrict which programs can run on work machines.",
    "Keep one administrator account for the CRM, aggregator and email tenant that is never used for browsing, and name who holds it when the principal is away.",
    "Back up the CRM and document store, keep one copy that your daily account cannot change and test a restore.",
    "Delete or archive loan documents on a schedule your licensee agrees to, and record the schedule.",
    "Agree with your licensee which controls each side covers, and record exceptions with a review date.",
  ],
  faqs: [
    {
      q: "Does the credit licence require the Essential Eight?",
      a: "No. Section 47(1) requires adequate technological resources and risk management systems. The Essential Eight is a recognised way to evidence the technical side of that duty.",
    },
    {
      q: "Is a broker covered by the Privacy Act if turnover is under AU$3 million?",
      a: "It depends on the activities in section 6D(4) and on how information is handled. Credit reporting has its own rules in Part IIIA. Take advice on your own position.",
    },
    {
      q: "Who is responsible for security when I work under an aggregator licence?",
      a: "The licensee must take reasonable steps to ensure representatives comply with the credit legislation, and you still hold the data. Agree the split in writing.",
    },
    {
      q: "What is the quickest fix for the highest risk?",
      a: "Multi-factor authentication on email and every lender and aggregator login, plus a call-back rule for changes to bank details.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "National Consumer Credit Protection Act 2009, sections 15B, 47 and 158LA (legislation.gov.au)", url: "https://www.legislation.gov.au/C2009A00134/latest/text" },
    { label: "Privacy Act 1988, sections 6D, 26WH, Part IIIA and APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASIC: RG 205 Credit licensing, general conduct obligations", url: "https://www.asic.gov.au/regulatory-resources/find-a-document/regulatory-guides/rg-205-credit-licensing-general-conduct-obligations/" },
    { label: "ASIC: Cyber resilience", url: "https://asic.gov.au/regulatory-resources/corporate-governance/cyber-resilience/" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/essential-eight/for/financial-advice-firms", "/guides/invoice-fraud-email-scams-australia", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
