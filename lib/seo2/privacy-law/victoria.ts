import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "victoria",
  label: "Victoria",
  title: "Victorian Privacy Law for Small Business",
  metaDescription: "Victorian privacy law for small business: the Health Records Act 2001 and its 11 principles, the Privacy and Data Protection Act for government contractors.",
  h1: "Privacy law in Victoria for small business",
  intro: [
    "Victoria has two state privacy laws, and they reach private businesses in very different ways. The Health Records Act 2001 covers health information held in both the public and private sectors, so a Victorian business that handles health information has direct duties under it. The Privacy and Data Protection Act 2014 covers the public sector and reaches a private business only when it handles personal information on behalf of a Victorian public sector organisation.",
    "This page explains where each law stops, what the 11 health privacy principles ask of you, and who to deal with if something goes wrong. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "The Health Records Act 2001 binds private organisations",
      body: [
        "The Health Records Act defines health information broadly. It covers information or an opinion about a person's physical, mental or psychological health, a disability, the health services they have received or will receive, and other personal information collected to provide a health service. A health service provider is an organisation that provides a health service in Victoria. The Act's contents show a division for private sector organisations (section 11) and a rule on outsourcing (section 12).",
        "The Health Complaints Commissioner (HCC) explains that health records are held by health service providers and by other organisations, and its examples include sick leave certificates and medication lists. Applying the Act's definition, a business such as a fitness studio that records injuries and medical conditions holds health information and sits in the same legal space as a clinic, although its retention duty is the lighter one for holders that are not health service providers.",
      ],
    },
    {
      h2: "The 11 Health Privacy Principles",
      body: [
        "The HCC summarises the principles as collection, use and disclosure, data quality, data security and retention, openness, access and correction, unique identifiers, anonymity, transborder data flows, transfer or closure of a practice, and making information available to another health service provider. Collection needs consent unless an exception applies, and information should come from the individual where practicable.",
        "Retention differs by type of holder. A health service provider must keep records for the period set by HPP 4.2. The HCC states that a provider may delete a record only when at least 7 years have passed since the last service, or, for someone treated as a child, once they have turned 25. Any other holder must destroy or de-identify health information it no longer needs.",
        "Two principles surprise small practices. HPP 10 requires notice to clients, by a public notice, a notice in the practice and letters to current clients, when a practice is sold, transferred or closed. HPP 11 requires you to make a person's information available to another provider on their request.",
      ],
    },
    {
      h2: "Access requests, fees and breaches",
      body: [
        "A person can ask to see or correct health information you hold. The HCC says to respond as quickly as possible and no later than 45 days after receiving the request. Fees are capped by the Health Records Regulations 2023, and for 2026 to 2027 the HCC lists copying at 20 cents per page for A4 black and white. Correcting information is free of charge.",
        "The Act does not impose mandatory breach reporting, but the HCC encourages organisations to report breaches involving health information and considers that notice should reach it within 14 days of identifying the breach. A business that is an APP entity under the federal Privacy Act may still have notification duties under the Notifiable Data Breaches scheme, so check both.",
      ],
    },
    {
      h2: "The Privacy and Data Protection Act 2014 and government work",
      body: [
        "The Office of the Victorian Information Commissioner (OVIC) states that this Act applies to departments, Ministers, councils, statutory offices, government schools, universities and TAFEs, and to private and not-for-profit organisations that handle personal information on behalf of a Victorian public sector organisation, called contracted service providers. It sets 10 Information Privacy Principles and does not apply to health information, which falls under the Health Records Act.",
        "If you win a contract with a Victorian agency, the agency will usually bind you to the Information Privacy Principles for the information you handle for it. OVIC also notes that the Victorian Protective Data Security Standards require contracted service providers with access to public sector information to adhere to them, and that agencies must notify OVIC of information security incidents under its incident notification scheme.",
      ],
    },
    {
      h2: "Where the federal Privacy Act fits",
      body: [
        "Victorian law sits beside the federal Privacy Act 1988, not in place of it. A business over AU$3 million turnover, or one that falls into an exception to the small business exemption in section 6D such as providing a health service, must also follow the Australian Privacy Principles. A Victorian clinic can therefore owe two sets of duties, with the OAIC and the HCC as separate regulators.",
      ],
    },
  ],
  checklistHeading: "Victorian small business privacy checklist",
  checklist: [
    "List every kind of health information you hold, including sick leave certificates, injury notes and medication lists.",
    "Work out whether you are a health service provider, because that decides your retention duty.",
    "Publish an easy to find privacy policy that explains what you hold, why, and how it is stored and used (HPP 5).",
    "Collect health information with valid consent: voluntary, informed, current and specific.",
    "Set a retention rule: at least 7 years after the last service, or until the person turns 25 if they were a child, and destroy or de-identify information you no longer need if you are not a provider.",
    "Name who handles access and correction requests, and aim to reply well inside 45 days.",
    "Write a closure plan so you can give the public and personal notices HPP 10 requires if the practice is sold or closed.",
    "Check each contract with a Victorian agency for privacy, security standards and incident reporting duties.",
    "Plan how you would report a breach involving health information to the HCC within 14 days, and check the federal scheme as well.",
    "Review the list each year.",
  ],
  faqs: [
    {
      q: "Does the Privacy and Data Protection Act 2014 apply to a private business in Victoria?",
      a: "Only when the business handles personal information for a Victorian public sector organisation as a contracted service provider. Otherwise OVIC says the Act does not apply to private organisations, and it excludes health information entirely.",
    },
    {
      q: "I run a gym and keep injury notes. Is the Health Records Act relevant?",
      a: "Yes. The HCC says health records are held by health service providers and by other organisations, and the Act applies to both. Your retention rule is the lighter one for non-providers.",
    },
    {
      q: "How long must I keep client records as a Victorian health service provider?",
      a: "The HCC states a provider cannot delete a record until at least 7 years after the last service, or, for someone last treated as a child, until they have turned 25.",
    },
    {
      q: "Who handles a health privacy complaint in Victoria?",
      a: "The Health Complaints Commissioner handles complaints under the Health Records Act. Complaints about a Victorian public sector organisation under the Privacy and Data Protection Act go to OVIC.",
    },
  ],
  sources: [
    { label: "Health Records Act 2001 (Vic), Victorian Legislation", url: "https://www.legislation.vic.gov.au/in-force/acts/health-records-act-2001" },
    { label: "Privacy and Data Protection Act 2014 (Vic), Victorian Legislation", url: "https://www.legislation.vic.gov.au/in-force/acts/privacy-and-data-protection-act-2014" },
    { label: "Health Complaints Commissioner: health records for providers", url: "https://hcc.vic.gov.au/providers/health-records-providers" },
    { label: "Health Complaints Commissioner: reporting privacy breaches", url: "https://hcc.vic.gov.au/providers/reporting-privacy-breaches-or-incidents-hcc" },
    { label: "OVIC: your privacy rights", url: "https://ovic.vic.gov.au/privacy/your-privacy-rights/" },
    { label: "Privacy Act 1988, section 6D (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/privacy-law/new-south-wales", "/privacy-law/queensland", "/privacy-act/for", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
