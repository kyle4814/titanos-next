import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "what-is-a-cyber-security-audit-for-small-business",
  label: "What is a cyber security audit?",
  title: "What Is a Cyber Security Audit for a Small Business?",
  metaDescription: "A cyber security audit checks your systems and practices against a stated standard and reports the gaps. Scope, evidence and deliverables explained simply.",
  h1: "What is a cyber security audit for a small business?",
  intro: [
    "A cyber security audit is a structured check of your systems, settings and practices against a stated standard, ending in a written report of what is in place, what is missing and what to fix first. For a small business the standard is often the ASD Essential Eight, and the audit asks for evidence of each control rather than taking anyone's word.",
    "Audits differ in depth. Some are a questionnaire reviewed by a specialist, some inspect actual settings and some test systems directly. This page explains what scope to ask for, what you should receive at the end and how to tell a useful audit from a box-ticking one.",
  ],
  sections: [
    {
      h2: "What an audit is and is not",
      body: [
        "An audit measures against a benchmark. It differs from a penetration test, where a tester tries to break in, and from a one-off scan, which lists technical flaws without judging your practices. Some engagements combine them, so confirm in writing what is included.",
        "An audit also differs from a self-assessment. In a self-assessment you answer the questions yourself. An independent audit adds a second person who checks the evidence. Our page on [self-assessment and independent assessment](/compare/essential-eight-self-assessment-vs-independent-assessment) sets out when each fits.",
      ],
    },
    {
      h2: "What the scope should cover",
      body: [
        "A sensible scope for a small business names the people, systems and data in play, and the standard used. Typical items are listed below.",
      ],
      bullets: [
        "Devices and software: an inventory, patch status and unsupported items.",
        "Accounts and access: multi-factor authentication, administrator rights, leavers and shared logins.",
        "Email and web protection: filtering, domain protection and macro settings.",
        "Backups: what is covered, where copies live and whether a restore was tested.",
        "Cloud services: configuration of Microsoft 365, Google Workspace and similar tools.",
        "People and process: training, incident response and supplier handling.",
        "Personal information: where it is stored and who can reach it, if the Privacy Act applies to you.",
      ],
    },
    {
      h2: "What evidence an auditor looks at",
      body: [
        "Good audits examine settings, configurations, logs and records, not just policy documents. For the Essential Eight, ASD's guidance on assessment describes testing each control and recording the evidence, so the level you claim can be checked by someone else later.",
        "Expect to give read-only access to some admin consoles, or to share screenshots and exports. Agree beforehand how the auditor will handle your data, who may see it and how long it is kept. Nobody should need your passwords.",
      ],
    },
    {
      h2: "What you should receive",
      body: [
        "The deliverable should be a written report you can act on. At minimum it should state the standard and scope, the date and method, the finding for each control with the evidence behind it, a ranked list of fixes and an overall result such as the maturity level reached. It should say plainly what was not examined.",
        "A report that only lists a score, or a long list of unranked technical findings, leaves you to guess what to do. Ask for the fixes to be ranked by how much risk each removes and how much effort each takes, so that a small team can start in the right place.",
      ],
    },
    {
      h2: "After the audit",
      body: [
        "The audit is a snapshot. Plan a retest once the first fixes are done, and keep the report with your policies, because insurers and customers may ask for it. This is general information, not legal advice, and it does not promise security.",
      ],
    },
  ],
  checklistHeading: "Checklist for commissioning an audit",
  checklist: [
    "Decide why you need it: a customer, an insurer, a tender or your own assurance.",
    "Choose the standard, for example the Essential Eight at a named maturity level.",
    "Write the scope: systems, locations, accounts and data included and excluded.",
    "Ask what evidence the auditor will examine and how it will be collected.",
    "Agree how your data is handled, who sees it and how long it is kept.",
    "Confirm whether testing of live systems is included and get written consent for it.",
    "Ask for a sample report so you know what the deliverable looks like.",
    "Set the timing and who on your side supplies access and answers.",
    "Review the draft findings for accuracy before the final report is issued.",
    "Turn the ranked fixes into dated tasks and schedule a retest.",
  ],
  faqs: [
    {
      q: "Is a cyber security audit the same as a penetration test?",
      a: "No. An audit measures practices and settings against a standard. A penetration test tries to break into systems. Some providers offer both.",
    },
    {
      q: "Do I need an audit by law?",
      a: "Generally not for a small business. A customer, insurer or regulator may require one, so check your contracts and policies.",
    },
    {
      q: "Can I audit myself?",
      a: "Yes, as a start. An independent audit adds credibility when others need to rely on the result.",
    },
    {
      q: "How often should I repeat it?",
      a: "At least yearly, and after major changes such as a new system or an incident.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: small business cyber security guidance (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
    { label: "OAIC: guide to securing personal information", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/guide-to-securing-personal-information" },
  ],
  related: ["/free-audit", "/book", "/guides/essential-eight-small-business", "/compare/essential-eight-self-assessment-vs-independent-assessment", "/questions/what-is-essential-eight-maturity-level-one"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
