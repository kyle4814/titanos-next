import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "essential-eight-vs-iso-27001-vs-soc-2",
  label: "Essential Eight, ISO 27001 or SOC 2",
  title: "Essential Eight vs ISO 27001 vs SOC 2 for a Supplier",
  metaDescription: "Which framework does a small supplier need? Compare the Essential Eight, ISO 27001 and SOC 2 on scope, who checks you and which buyer asks for each.",
  h1: "Essential Eight, ISO 27001 or SOC 2: which does a small supplier need?",
  intro: [
    "Choose by who is asking. Australian government buyers and many of their suppliers point to the Essential Eight. Large corporate and international buyers more often ask for ISO 27001 certification or a SOC 2 report. If nobody has asked yet, the Essential Eight is the cheapest and most useful place to start, because its controls overlap with the other two.",
    "The three are not alternatives in a strict sense. One is a set of eight mitigation strategies, one is a management system standard that can be certified, and one is an attestation report issued by an auditor. This page sets out what each is, the rule behind each difference and a pick by business type. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What each one is",
      body: [
        "The Essential Eight is ASD's baseline of eight mitigation strategies, including patching, multi-factor authentication, application control and backups. ASD's maturity model describes Maturity Levels Zero to Three. It is guidance published by the Australian Government, so there is no certificate issued by ASD to a private business.",
        "ISO/IEC 27001 is an international standard for an information security management system. An accredited certification body audits the business against it and can issue a certificate. SOC 2 is an AICPA reporting framework. A licensed CPA firm examines your controls against the Trust Services Criteria and issues a report, either at a point in time (Type 1) or over a period (Type 2).",
      ],
    },
    {
      h2: "Side by side",
      body: ["Costs and timelines vary widely, so the table speaks in terms of effort and shape, not dollars."],
      table: {
        caption: "Essential Eight, ISO 27001 and SOC 2 compared for a small supplier",
        head: ["Question", "Essential Eight", "ISO 27001", "SOC 2"],
        rows: [
          ["Origin", "ASD, Australian Government.", "ISO and IEC, international.", "AICPA, United States."],
          ["Form", "Eight technical strategies with maturity levels.", "A management system with a risk process and controls.", "An auditor's report on your controls."],
          ["Who checks", "You, or an independent assessor you hire. No official certificate.", "An accredited certification body, with surveillance audits.", "A licensed CPA firm."],
          ["Focus", "Stopping common cyber attacks on Windows-style networks.", "Managing information risk across people, process and technology.", "Controls relevant to security and any other criteria you choose."],
          ["Typical asker", "Australian government buyers and their suppliers.", "Corporate and international buyers.", "Software and service buyers, especially in the United States."],
          ["Effort shape", "Smallest. Mostly technical settings.", "Largest. Needs documented policies, risk register and internal audit.", "Large. Needs evidence gathered over a period for Type 2."],
        ],
      },
    },
    {
      h2: "The rule behind each difference",
      body: [
        "The Essential Eight stays narrow on purpose. ASD built it to make intrusions harder and to limit damage, so it does not cover supplier management, physical security or governance in the way a management system does. That is why ISO 27001 asks for more documents and why a business can reach Maturity Level One without writing a thick policy set.",
        "SOC 2 follows from how reports are used. A customer's own auditor wants a third party's opinion, and the CPA firm's opinion is the product. You choose which Trust Services Criteria are in scope, and security is the common criterion. A Type 2 report needs controls to operate over a period, so you cannot buy it in a week.",
        "Overlap is real. Multi-factor authentication, patching and tested backups appear in all three, so work done for one usually counts toward the others. A control listed in the Essential Eight is a head start, not a pass, because the other two ask for governance and evidence as well.",
      ],
    },
    {
      h2: "A pick by business type",
      body: ["Read the buyer's actual requirement before you spend. A questionnaire often names the framework outright."],
      bullets: [
        "A supplier to an Australian government agency: start with the Essential Eight and ask the buyer which maturity level applies.",
        "A software or data services firm selling to larger companies, especially overseas: SOC 2 is often the named request.",
        "A firm in a corporate supply chain with a procurement team: ISO 27001 appears often, so ask whether a questionnaire or a certificate is required.",
        "A small firm with no buyer asking: do the Essential Eight first, then add a short written policy set, and revisit ISO 27001 or SOC 2 when a contract needs it.",
        "A firm that does not know yet: write down the next three deals you want and what each procurement team asks for.",
      ],
    },
  ],
  checklistHeading: "How to choose and start",
  checklist: [
    "Ask each buyer or tender which framework and which level they require.",
    "Record the answers in one place with the contract value attached.",
    "Run a self-check against the Essential Eight and note the maturity level for each strategy.",
    "Fix multi-factor authentication, patching and backups first, since all three frameworks use them.",
    "Write the policies a buyer will ask for in plain language and date them.",
    "Decide whether a certificate or report is required or whether a completed questionnaire is enough.",
    "If a certificate or report is required, ask two bodies or firms about scope and timeline.",
    "Keep evidence as you go, such as screenshots, logs and review notes.",
    "Review the choice yearly or when a new buyer asks for something different.",
  ],
  faqs: [
    {
      q: "Can I be certified in the Essential Eight?",
      a: "ASD does not issue a certificate to private businesses. You can complete a self-assessment or hire an independent assessor, and share the report with buyers who accept it.",
    },
    {
      q: "Does ISO 27001 replace the Essential Eight?",
      a: "No. ISO 27001 is a management system and does not prescribe the Essential Eight strategies. A government buyer may still ask for a maturity level.",
    },
    {
      q: "What is the difference between SOC 2 Type 1 and Type 2?",
      a: "Type 1 reports on the design of controls at a point in time. Type 2 reports on whether they worked over a period, so it takes longer and carries more weight with buyers.",
    },
    {
      q: "Do I need all three?",
      a: "Rarely. Most small suppliers need whichever framework their biggest buyer names. Start with the Essential Eight, which gives the technical base for the others.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD: Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ISO: ISO/IEC 27001 information security management", url: "https://www.iso.org/standard/27001" },
    { label: "AICPA: SOC 2 and the Trust Services Criteria", url: "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2" },
  ],
  related: ["/compare/essential-eight-self-assessment-vs-independent-assessment", "/essential-eight/controls/maturity-level-one-checklist", "/compare/essential-eight-vs-cis-controls-vs-nist-csf", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
