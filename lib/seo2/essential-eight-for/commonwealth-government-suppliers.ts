import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "commonwealth-government-suppliers",
  label: "Commonwealth government suppliers",
  title: "Essential Eight for Commonwealth Government Suppliers",
  metaDescription: "What a supplier to the Australian Government should know about the Essential Eight, contract security terms, the Privacy Act and DISP, plus a checklist.",
  h1: "The Essential Eight for suppliers to the Commonwealth Government",
  intro: [
    "A supplier to the Australian Government should read its contract first, then aim for at least Essential Eight maturity level one, because the security terms that apply to you come from the contract rather than from a single law. The Essential Eight is not a universal supplier rule, yet agencies and prime contractors increasingly ask for evidence of it.",
    "This page explains how security obligations reach a supplier, what the Privacy Act does to a small business that holds a Commonwealth contract, how the Defence Industry Security Program fits, and a checklist for being ready when a tender or a contract manager asks.",
  ],
  sections: [
    {
      h2: "How government security reaches a supplier",
      body: [
        "The Protective Security Policy Framework (PSPF) sets what Australian Government entities must do to protect their people, information and resources. It binds those entities, not their suppliers. A supplier meets security expectations through the tender conditions and the contract, which may require specific controls, personnel checks, reporting of incidents or flow-down terms to subcontractors.",
        "Read the security schedule, the data handling clauses and any incident notification clause before you sign, and keep a copy of the version you agreed to. If a prime contractor passes terms down, ask for them in writing.",
      ],
    },
    {
      h2: "Where the Essential Eight comes in",
      body: [
        "ASD says there is no requirement for independent certification of the Essential Eight, but that an independent assessment may be needed if a government directive or policy, a regulator or a contract requires it. That is the supplier scenario: a contract or tender sets the target maturity level and sometimes an assessment.",
        "ASD advises choosing a target level from your likelihood of being targeted and the consequences of an incident, reaching the same level across all eight strategies before moving up, and minimising exceptions. If a contract says level two and you are at level one, plan the gap strategy by strategy rather than as one project.",
      ],
    },
    {
      h2: "The Privacy Act when you hold a Commonwealth contract",
      body: [
        "A small business with AU$3 million turnover or less is normally exempt from the Privacy Act, but section 6D excludes a contracted service provider for a Commonwealth contract, whether or not it is a party to the contract. The Act also requires the agency to put contractual measures in place so the provider does not breach an Australian Privacy Principle (section 95B), and subcontracts must carry the same protection.",
        "Section 7B(2) narrows the effect: acts or practices that are not for the purposes of meeting the contract are exempt for a business that would otherwise be a small business operator. So the APPs bind you for contract work, including APP 11 on security of personal information and the notifiable data breaches scheme, but not necessarily for the rest of your business. Treat the boundary carefully, because keeping government personal information in a shared system blurs it.",
      ],
    },
    {
      h2: "Defence work and DISP",
      body: [
        "Defence says its Defence Industry Security Program (DISP) is a multi-level, membership-based program that helps Australian entities meet their security obligations in Defence tenders, contracts and projects. There is no membership fee, but there are costs in meeting the requirements. Defence states membership may be mandated depending on the work or contractual requirements, and is highly recommended for entities working with or seeking to partner with Defence.",
        "If Defence work is on your horizon, read the DISP eligibility criteria and the level you need before you tender, and plan a cyber uplift alongside it. Membership does not win a contract by itself.",
      ],
    },
    {
      h2: "Procurement rules and ethical conduct",
      body: [
        "Commonwealth procurement runs under the Commonwealth Procurement Rules published by the Department of Finance, which also publishes the Commonwealth Supplier Code of Conduct. A security failure that affects government information can also become a contract performance matter. Keep evidence of the controls you run, such as your target level, a dated self-assessment and exception records, so you can answer a request quickly. General information, not legal advice.",
      ],
    },
  ],
  checklistHeading: "Commonwealth supplier readiness checklist",
  checklist: [
    "Read every security schedule, data handling clause and incident reporting clause in your contracts and keep the agreed versions.",
    "List which systems hold government information or personal information handled for a contract, and separate it from the rest of your data where practical.",
    "Self-assess against the Essential Eight maturity model, strategy by strategy, and record the result with a date.",
    "Set a target level from the contract or tender, and write a plan for any strategy below it.",
    "Turn on multi-factor authentication for email and every cloud tool that touches contract data.",
    "Record each exception, its compensating control, an owner and a review date.",
    "Confirm how and when you must notify the agency of an incident, and who in your business makes that call.",
    "Check subcontractors and software providers handling contract data are bound by the same terms.",
    "Test a restore from backups, and keep a copy ordinary accounts cannot change.",
    "Read the DISP eligibility criteria if Defence work is likely, and note what a membership level would cost in time and controls.",
  ],
  faqs: [
    {
      q: "Is the Essential Eight mandatory for government suppliers?",
      a: "Not as a general rule. The contract or tender decides, and some require a stated maturity level or an independent assessment. Read your terms.",
    },
    {
      q: "Does the Privacy Act apply to my small business if I hold a Commonwealth contract?",
      a: "For work under the contract, yes: section 6D removes the small business exemption for a contracted service provider. For activities unrelated to the contract, section 7B(2) can leave you in the same position as other small businesses.",
    },
    {
      q: "Do I need an independent Essential Eight assessment?",
      a: "Only if your contract, a regulator or a government directive requires it. ASD states certification is not otherwise required.",
    },
    {
      q: "Is DISP membership required to win Defence work?",
      a: "Sometimes. Defence says membership may be mandated depending on the type of work or contract. Check the tender documents and the DISP criteria.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "Protective Security Policy Framework (Attorney-General's Department)", url: "https://www.protectivesecurity.gov.au/" },
    { label: "Defence Industry Security Program (Department of Defence)", url: "https://www.defence.gov.au/security/industry" },
    { label: "Commonwealth Procurement Rules (Department of Finance)", url: "https://www.finance.gov.au/government/procurement/commonwealth-procurement-rules" },
    { label: "Privacy Act 1988, sections 6D, 7B and 95B (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/guides/government-tenders-small-business-australia", "/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/offers/privacy-essential-eight-pack", "/privacy-act", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
