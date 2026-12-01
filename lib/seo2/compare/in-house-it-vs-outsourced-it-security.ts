import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "in-house-it-vs-outsourced-it-security",
  label: "In-house or outsourced IT security",
  title: "In-House IT vs Outsourced IT Security for 20 to 100 Staff",
  metaDescription: "Should a 20 to 100 person firm hire security staff or outsource it? Compare coverage, accountability and fit, with the duties that stay with you either way.",
  h1: "In-house IT or outsourced IT security: staffing a 20 to 100 person firm",
  intro: [
    "A firm of 20 to 100 people usually cannot justify a full security team, so the realistic choices are one general IT hire, an outsourced provider, or a mix of the two. A mix is the most common answer: a person inside who knows the business, with an outside provider covering monitoring, after-hours response and specialist work.",
    "Outsourcing moves the work, not the accountability. Your business still holds the legal duty to protect personal information. This page compares the options on coverage, cost shape and control, and gives a pick by business type. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What stays with you either way",
      body: [
        "Under APP 11 of the Privacy Act 1988, an organisation must take reasonable steps to protect personal information it holds. When a service provider handles that information for you, the OAIC treats the arrangement as something you remain responsible for managing. A contract can share the work, but it does not transfer the duty.",
        "That has a practical effect on how you hire or buy. Whoever you pick, you need to know who has administrator access, where data sits, and who decides when to notify under the notifiable data breaches scheme. Write those answers down before you sign anything.",
      ],
    },
    {
      h2: "Side by side",
      body: ["Cost is described by shape, since pay rates and provider fees vary by city and scope."],
      table: {
        caption: "In-house IT compared with outsourced IT security for a 20 to 100 person firm",
        head: ["Question", "In-house", "Outsourced"],
        rows: [
          ["Coverage", "Business hours, plus whatever leave and rosters allow.", "Defined by the agreement, and may include after-hours monitoring."],
          ["Skills", "One or two people, so depth in a few areas.", "A bench of specialists you borrow by the hour."],
          ["Business knowledge", "High. They know your staff, systems and quirks.", "Builds over time, and depends on documentation."],
          ["Key person risk", "High. Illness, leave or resignation can leave a gap.", "Lower, if the provider rotates staff, but check who actually does the work."],
          ["Cost shape", "Salary and on-costs, training and tools whether or not there is an incident.", "A recurring fee, plus project work billed separately."],
          ["Control", "Direct. You set priorities daily.", "Through the agreement, reports and review meetings."],
          ["Access risk", "One person may hold all the keys.", "A third party holds privileged access, so it needs tight limits."],
        ],
      },
    },
    {
      h2: "The rule behind each difference",
      body: [
        "Coverage differs because security work does not follow office hours. ASD's Essential Eight expects patches for online services within 48 hours when a vulnerability is critical or has a working exploit, and expects regular backups to be tested. A single employee can meet that on a good week and miss it on a bad one. An agreement with a service level makes the timing explicit.",
        "Access differs because of ASD's guidance on restricting administrative privileges. Whoever administers your systems should use a separate account for that work and should not browse the web or read email with it. Apply that test to both models. An outsourced provider with a shared admin login is a weaker setup than an employee with a named, logged account.",
        "The question of who owns incident decisions matters in both. ASD's small business guidance recommends having an incident response plan that names who decides what and who is called. A provider can run the technical response, but the call to notify clients or the OAIC is yours.",
      ],
    },
    {
      h2: "A pick by business type",
      body: ["Headcount is only one input. Data sensitivity and regulation weigh as much."],
      bullets: [
        "20 to 40 staff with ordinary data: outsource the security layer, and keep one internal person as the contact for access and approvals.",
        "40 to 100 staff with an existing IT generalist: keep the generalist, and buy outside monitoring, patching reports and a yearly review.",
        "Any size holding health or financial records: use an outside provider for monitoring and incident support, since coverage outside business hours matters.",
        "A firm with a tender or contract requiring Essential Eight evidence: use an independent assessor, since evidence from the people who run the systems is weaker.",
        "A growing firm with strong in-house IT: add a security specialist by the hour for design reviews and response practice.",
      ],
    },
  ],
  checklistHeading: "How to decide and set it up",
  checklist: [
    "List the systems and data you must protect and who currently looks after each.",
    "Write down what must be covered outside business hours.",
    "Name one internal owner for security decisions, whatever you choose.",
    "Ask every provider who will do the work, where, and with what access.",
    "Require named administrator accounts with multi-factor authentication for anyone who touches your systems.",
    "Agree timeframes for patching, backup testing and incident response in writing.",
    "Ask for a monthly report in plain language, and read it.",
    "Check that you can get your data and credentials back if you end the agreement.",
    "Test the arrangement with a practice incident within the first quarter.",
    "Review the split between in-house and outsourced yearly.",
  ],
  faqs: [
    {
      q: "Does outsourcing remove my Privacy Act responsibility?",
      a: "No. You remain responsible for taking reasonable steps to protect personal information, including when a provider handles it. Choose and supervise the provider with that in mind.",
    },
    {
      q: "Can one IT person cover security for 50 staff?",
      a: "They can cover the basics, but there is key person risk and limited coverage out of hours. Pair them with outside monitoring and a periodic independent review.",
    },
    {
      q: "What should a provider agreement include?",
      a: "Scope, response times, named staff, access limits, reporting, data handling, breach notification to you and exit terms. Have a lawyer review the contract if the stakes are high.",
    },
    {
      q: "Is a managed provider the same as a compliance specialist?",
      a: "No. A provider runs systems and security tools, while a specialist assesses and documents compliance. Our [comparison of the two](/compare/managed-service-provider-vs-compliance-specialist) sets out the difference.",
    },
  ],
  sources: [
    { label: "OAIC: APP 11 Security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
    { label: "ASD: Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: Small business cyber security handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/compare/managed-service-provider-vs-compliance-specialist", "/essential-eight/controls/restricting-administrative-privileges", "/monitor", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
