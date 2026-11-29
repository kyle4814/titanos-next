import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "accountants",
  label: "Accountants",
  title: "Privacy Act for Accountants and Tax Agents in Australia",
  metaDescription: "Even a small accounting practice can be bound by the Privacy Act through tax file numbers, AML/CTF duties or opt-in. See what applies and a checklist.",
  h1: "The Privacy Act for accountants and tax agents",
  intro: [
    "Whether the Privacy Act 1988 binds your accounting practice depends on your turnover, but a practice under AU$3 million is rarely free of privacy law altogether. Every firm that holds client tax file numbers is a file number recipient under section 11, and the rules and breach scheme attached to that status do not turn on size.",
    "Most firms also owe a separate duty of confidentiality as a registered tax agent. This page sets out where the Act reaches a small practice, what the Tax File Number Rule and the Tax Practitioners Board add, how the new AML/CTF duties fit in, and a checklist for a two-person firm or a ten-person one.",
  ],
  sections: [
    {
      h2: "Where the small business exemption stops",
      body: [
        "Section 6D treats a business as small when its turnover for the previous financial year was AU$3 million or less, and small business operators are generally outside the Australian Privacy Principles. A practice of that size is therefore not automatically an APP entity. The exemption has edges, though. It is lost if the firm discloses personal information for a benefit, service or advantage (section 6D(4)(c)), if it is related to a body corporate that is not small (section 6D(9)), or if it chooses to opt in under section 6EA and is entered on the OAIC's register.",
        "A fourth route matters more for accountants than for most sectors. Section 6E(1A) says that a small business operator that is a reporting entity under the AML/CTF Act is treated as an organisation for its activities connected with that Act. Once you provide a designated service, the Privacy Act applies to that part of your work whatever your turnover.",
      ],
    },
    {
      h2: "Tax file numbers: the part no firm escapes",
      body: [
        "Section 11 makes anyone who possesses or controls a record containing tax file number information a file number recipient. Section 18 forbids a file number recipient from breaching the rules issued under section 17, and section 13(4) makes a breach an interference with privacy. The current rules are the Privacy (Tax File Number) Rule 2015, which governs the collection, storage, use, disclosure, security and disposal of individuals' TFN information.",
        "The Rule only covers the TFNs of individuals, not those of companies, trusts or super funds. The Taxation Administration Act 1953 goes further: sections 8WA and 8WB create offences for unauthorised requests for a TFN and for unauthorised recording or disclosure of one, and they protect every TFN. A client's tax return, a payment summary, a TFN declaration and a super rollover form all count, so a firm's document archive is nearly always a store of TFN information.",
        "The breach scheme follows. Under section 26WE(1)(d), a file number recipient that suffers unauthorised access to TFN information, where serious harm is likely, has an eligible data breach, and section 26WB treats a file number recipient as an entity for the scheme.",
      ],
    },
    {
      h2: "Confidentiality, records and the Tax Practitioners Board",
      body: [
        "If you are a registered tax agent or BAS agent, item 6 of the Code of Professional Conduct in section 30-10 of the Tax Agent Services Act 2009 says you must not disclose information relating to a client's affairs to a third party without the client's permission, unless you have a legal duty to. The rule applies to a one-person firm as it does to a national network.",
        "The Code made by determination in 2024 adds two practical points. Section 30 requires client records to be kept for at least five years after the service, so destruction under APP 11.2 has to wait for that window. Section 40 requires a documented system of quality management, and its note lists protecting the confidentiality of information as part of that system, so your privacy controls belong in the same written system as your supervision and conflict policies.",
      ],
    },
    {
      h2: "New AML/CTF duties from 1 July 2026",
      body: [
        "The Anti-Money Laundering and Counter-Terrorism Financing Amendment Act 2024 added table 6, professional services, to section 6 of the AML/CTF Act. AUSTRAC states that obligations apply if you provide a table 6 designated service from 1 July 2026, such as assisting with a transaction to sell or transfer a company, or with creating or restructuring a company or trust. A firm that does so must enrol, build a program and verify customers, which means collecting and keeping more identity documents.",
        "That extra material is personal information held under a statutory purpose, so it needs the same security and retention care as the tax files, and it puts the firm inside the Privacy Act through section 6E(1A).",
      ],
    },
    {
      h2: "Offshore teams, cloud software and APP 8",
      body: [
        "Many practices use offshore staff or cloud tools that store data overseas. Where the practice is an APP entity, APP 8.1 requires reasonable steps to make sure the overseas recipient does not breach the APPs, and section 16C treats the recipient's breach as the practice's own breach.",
      ],
    },
  ],
  checklistHeading: "Accounting practice privacy checklist",
  checklist: [
    "Search email, shared drives and practice software for tax file numbers, and decide where each belongs and who may open it.",
    "Stop emailing TFNs in the body of a message, and use the portal or encrypted attachments for returns and TFN declarations.",
    "Write down whether you are an APP entity, a file number recipient only, or both, and record the reason.",
    "Check whether any service you give is a table 6 designated service, and enrol with AUSTRAC if it is.",
    "Never use a client's TFN as its file reference or account number, because APP 9.1 restricts adopting a government related identifier as your own.",
    "Set retention dates at five years from the service for tax agent records, then destroy or de-identify what is left.",
    "Require multi-factor authentication on email, practice software and the ATO portals for every person.",
    "Remove access on the day a staff member or contractor leaves, and review offshore accounts monthly.",
    "Draft a breach plan that names who assesses within 30 days, who prepares the statement and who tells clients.",
    "Add a short privacy and confidentiality section to your engagement letter, so clients know how their information moves.",
  ],
  faqs: [
    {
      q: "My practice turns over AU$800,000. Do I need to follow the Privacy Act?",
      a: "Probably in part. You are likely outside the APPs, but you are a file number recipient for any TFN information, and you are covered for AML/CTF work if you provide a designated service. You also still owe confidentiality under the Tax Agent Services Act.",
    },
    {
      q: "Does a stolen laptop with client returns have to be reported?",
      a: "It must be assessed. If the data was not strongly encrypted and serious harm is likely, it is an eligible data breach for a file number recipient, and a statement goes to the OAIC and to the affected people.",
    },
    {
      q: "How long must I keep client files?",
      a: "Section 30 of the Code determination requires at least five years after the service for tax agent records. Other laws may set longer periods, so check before destroying anything.",
    },
    {
      q: "Is a bookkeeper in my team treated differently?",
      a: "A registered BAS agent is bound by the same Code of Professional Conduct, including client confidentiality. Our [bookkeepers page](/privacy-act/for/bookkeepers) covers what differs for payroll and bank feeds.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6E, 6EA, 11, 13, 16C, 18, 26WB, 26WE (legislation.gov.au)", url: ACT },
    { label: "Privacy (Tax File Number) Rule 2015 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2015L00249/latest/text" },
    { label: "Tax Agent Services Act 2009, section 30-10 Code of Professional Conduct (legislation.gov.au)", url: "https://www.legislation.gov.au/C2009A00013/latest/text" },
    { label: "Tax Agent Services (Code of Professional Conduct) Determination 2024 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2024L00849/latest/text" },
    { label: "AUSTRAC: professional designated services", url: "https://www.austrac.gov.au/new-austrac/designated-services-newly-regulated-entities/professional-designated-services" },
    { label: "Tax Practitioners Board", url: "https://www.tpb.gov.au/" },
  ],
  related: ["/privacy-act", "/essential-eight/for/accounting-practices", "/compare/small-business-exemption-vs-app-entity", "/guides/privacy-act-small-business-australia", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
