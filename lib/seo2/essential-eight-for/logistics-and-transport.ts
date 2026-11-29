import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "logistics-and-transport",
  label: "Logistics and transport",
  title: "Essential Eight for Logistics and Transport Firms",
  metaDescription: "ASD's Essential Eight maturity level one for freight, courier and transport operators: dispatch systems, drivers, customers, ransomware and sources.",
  h1: "The Essential Eight for logistics and transport businesses",
  intro: [
    "A freight, courier or transport operator should aim for Essential Eight maturity level one, starting with multi-factor authentication on the dispatch system, email and every customer portal. The Australian Signals Directorate (ASD) wrote level one for attackers who reuse stolen logins and exploit unpatched software, and a transport business is exposed because its systems are always online and always in a hurry.",
    "This page covers what level one asks of an operator with a depot, a fleet and a transport management system, how the data you hold relates to the Privacy Act, when critical infrastructure rules might reach you, and a checklist.",
  ],
  sections: [
    {
      h2: "Why the work is exposed",
      body: [
        "A logistics business runs on a live chain: customer orders arrive electronically, a transport or warehouse management system allocates the work, drivers receive jobs and proof of delivery on handhelds, and invoices follow. Every link is a login, and a delay at any link costs money. That makes downtime expensive, which is the pressure ransomware attackers rely on.",
        "Freight operators also deal with many outside parties: customers, subcontract owner drivers, depots, ports, carriers and software vendors. Each holds credentials to something of yours, or you hold theirs.",
      ],
    },
    {
      h2: "The data you hold",
      body: [
        "Consignment records contain the names, addresses, phone numbers and delivery instructions of recipients, many of them individuals rather than businesses, plus signatures and photos at the door. Driver files hold licence details, fatigue and work diary records, and sometimes health or medical information. Telematics data shows where a vehicle, and so a person, was and when.",
        "That is personal information, and a business covered by the Privacy Act 1988 must take reasonable steps to protect it under APP 11. A delivery address list sold or traded would also remove the small business exemption, because section 6D takes a business out of it if it discloses personal information about another individual for a benefit, service or advantage.",
      ],
    },
    {
      h2: "Level one, strategy by strategy, for an operator",
      body: [
        "These items summarise the level one requirements in ASD's November 2023 maturity model.",
      ],
      bullets: [
        "**Multi-factor authentication.** For email, the transport management system, accounting, telematics and fuel card portals. Level one also asks for it where customers log in to a customer service that holds their sensitive data, such as a tracking portal.",
        "**Patch applications.** Office software, browsers, PDF readers and security tools within two weeks. Your own web portal or booking site, as an online service, within 48 hours for critical flaws.",
        "**Patch operating systems.** Office and depot workstations and internal servers within one month, and internet-facing servers and devices within 48 hours for critical flaws. Replace unsupported systems, including depot PCs.",
        "**Application control.** Allow only approved software on office and depot workstations.",
        "**Restrict Microsoft Office macros.** Block them in files from the internet, since rate requests and customer orders arrive as spreadsheets.",
        "**User application hardening.** Set browsers on shared dispatch and weighbridge desks so they block Java and web advertisements, with settings locked, because a screen left logged in to the carrier portal is used by many hands.",
        "**Restrict administrative privileges.** Separate administrator accounts for IT work, and no shared dispatcher login with full rights.",
        "**Regular backups.** Job data, customer rate cards and system settings backed up, restoration tested, and out of reach of ordinary accounts.",
      ],
    },
    {
      h2: "Handhelds, drivers and subcontractors",
      body: [
        "Handheld scanners and driver phones are the awkward part. A handheld on an old operating system that the maker no longer updates cannot meet the patching expectation, so budget for replacement and, until then, keep it limited to the dispatch app with no email or browsing. Give each driver and owner driver a named account rather than a shared depot login, and remove it when the engagement ends.",
        "A subcontractor who connects to your system extends your attack surface. Ask for multi-factor authentication on their access, and check that your contract says what happens if their credentials are exposed.",
      ],
    },
    {
      h2: "Critical infrastructure and ransomware reporting",
      body: [
        "The Security of Critical Infrastructure Act 2018 covers a critical freight infrastructure asset, such as a road, rail or intermodal corridor of national importance (section 12B), and a critical freight services asset, being a network used by a business that is critical to moving goods by road, rail, inland waters or sea (section 12C). The rules prescribe which assets qualify, so most small and mid-sized operators are not captured, but a large operator or a subcontractor to one should check.",
        "Separately, under the Cyber Security Act 2024 a business above the turnover threshold set in the rules must report a ransomware payment within 72 hours (section 27). ASD's ransomware guidance explains how to prepare. General information, not legal advice.",
      ],
    },
  ],
  checklistHeading: "Transport operator's Essential Eight checklist",
  checklist: [
    "List every system that holds job, customer or driver data, including the transport management system, telematics, fuel cards, accounting and each handheld.",
    "Turn on multi-factor authentication for the dispatch system, email and every customer or supplier portal, and offer it on customer tracking logins.",
    "Create named accounts for dispatchers, drivers and owner drivers, and retire shared depot logins.",
    "Set a rule that a change to a customer or supplier bank account is confirmed by phone on a known number.",
    "Update office and depot computers within one month, and the web portal and router within 48 hours for critical flaws.",
    "Find handhelds and depot PCs that no longer receive updates and plan their replacement, limiting them to dispatch use in the meantime.",
    "Block Office macros in files from the internet, then test that a customer rate sheet still opens as a plain file before you roll it out to dispatch.",
    "Back up job data, rate cards and settings, keep a protected copy, and test restoring dispatch from it.",
    "Agree a manual fallback so you can dispatch for a day without the system, and rehearse it once.",
    "Check whether any customer contract, insurer or critical infrastructure rule places security duties on you.",
  ],
  faqs: [
    {
      q: "Is a small transport company a critical infrastructure operator?",
      a: "Probably not. The 2018 Act applies to assets the rules identify as critical, and the freight definitions are about nationally important corridors and networks. A larger operator should check the rules or ask Home Affairs.",
    },
    {
      q: "What is the first control for a dispatch business?",
      a: "Multi-factor authentication on email and on the transport management system. Most incidents at level one begin with a stolen or reused login.",
    },
    {
      q: "Do owner drivers count under our controls?",
      a: "If they connect to your systems, yes. Give each a named account with multi-factor authentication and the minimum access needed, and remove it at the end of the engagement.",
    },
    {
      q: "Does telematics data count as personal information?",
      a: "Location data tied to an identifiable driver can be. Treat it that way, and check your obligations if the Privacy Act covers you.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "ASD: Ransomware", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
    { label: "Cyber Infrastructure Security Centre (Home Affairs)", url: "https://www.cisc.gov.au/" },
    { label: "Security of Critical Infrastructure Act 2018, sections 12B and 12C (legislation.gov.au)", url: "https://www.legislation.gov.au/C2018A00029/latest/text" },
    { label: "Cyber Security Act 2024, section 27 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00098/latest/text" },
    { label: "Privacy Act 1988, section 6D and APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/guides/essential-eight-small-business", "/guides/invoice-fraud-email-scams-australia", "/products/essential-eight-ml1-checklist", "/essential-eight/for/accounting-practices", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
