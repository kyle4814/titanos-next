import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-security-audit-vs-essential-eight-assessment",
  label: "Cyber audit or Essential Eight assessment",
  title: "Cyber Security Audit vs Essential Eight Assessment",
  metaDescription: "A cyber security audit is broad and set by its scope, an Essential Eight assessment tests eight named strategies against a maturity level. Compare what each covers.",
  h1: "Cyber security audit or Essential Eight assessment: how the scope differs",
  intro: [
    "An Essential Eight assessment tests eight named mitigation strategies against ASD's maturity model and reports a maturity level for each. A cyber security audit is wider and looser. Its scope is whatever you and the auditor agree, and it can cover policies, suppliers, staff practices and physical security as well as technical settings.",
    "If a buyer asks for an Essential Eight maturity level, you need the assessment. If you want to know your overall position, you want an audit, and it can include the Essential Eight as one part. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What each one covers",
      body: [
        "The Essential Eight covers application control, patching applications, restricting Microsoft Office macros, user application hardening, restricting administrative privileges, patching operating systems, multi-factor authentication and regular backups. ASD's maturity model sets out what each level expects of each strategy, and an assessment checks evidence against those lines.",
        "A cyber security audit has no single official definition. Some are checks against a framework such as ISO 27001, some are privacy and security reviews tied to the Privacy Act, and some are a consultant's own checklist. The first thing to ask is what the scope and the reference standard are.",
      ],
    },
    {
      h2: "Side by side",
      body: ["Both can be done by an outside party, and both give a better result when evidence is ready."],
      table: {
        caption: "Cyber security audit compared with an Essential Eight assessment",
        head: ["Question", "Cyber security audit", "Essential Eight assessment"],
        rows: [
          ["Scope", "Whatever is agreed, which can include policy, people, suppliers and technology.", "Eight named strategies, scored against the maturity model."],
          ["Reference", "Chosen by the auditor or client, such as a framework or the Privacy Act.", "ASD's Essential Eight maturity model."],
          ["Output", "A report with findings and recommendations, in the auditor's format.", "A maturity level per strategy and the gaps to the next level."],
          ["Evidence", "Documents, interviews, configuration review.", "Configuration evidence and testing against each level's lines."],
          ["Comparable between firms", "Hard to compare, since scopes differ.", "Easier to compare, since the levels are defined."],
          ["Good fit", "A full view of risk, or a review ahead of a breach, merger or tender.", "A buyer or insurer asking for a maturity level."],
        ],
      },
    },
    {
      h2: "The rule behind each difference",
      body: [
        "The assessment is narrow because the maturity model is. ASD defines Maturity Level One, Two and Three for each strategy, so an assessor can say whether a line is met. A line such as multi-factor authentication for online services is either in place for users or it is not.",
        "The audit is broad because risk is broader than eight strategies. The Privacy Act asks for reasonable steps, which can include staff training, supplier checks and a response plan. None of those is an Essential Eight strategy, so a business can reach a good maturity level and still have a gap an audit would find.",
        "That also explains how to combine them. Run the assessment where a buyer needs a level. Use the audit to decide where else to spend effort. Scope the audit so it reuses the assessment evidence and does not repeat the work.",
      ],
    },
    {
      h2: "A pick by business type",
      body: ["The right choice follows the request in front of you, and the budget you can commit."],
      bullets: [
        "A supplier answering a government tender: the assessment, at the level the tender names.",
        "A firm that has never been reviewed: a scoped audit first, since it shows which gaps matter most.",
        "A business renewing cyber insurance: an assessment or self-check of the controls the proposal form names, then an audit if the answers are unclear.",
        "A firm preparing for a merger or sale: an audit, because the other side will ask about people, process and data as well.",
        "A small team with limited time: do a self-assessment against the Essential Eight, then buy an independent check of the result.",
      ],
    },
  ],
  checklistHeading: "How to scope and run one",
  checklist: [
    "Write down the reason for the review, such as a tender, an insurer or your own planning.",
    "Ask the requester which standard and level they accept.",
    "Define systems, sites and staff in scope, and what is out of scope.",
    "Collect configuration evidence for each Essential Eight strategy before the assessor starts.",
    "For an audit, collect policies, supplier lists and your incident response plan.",
    "Ask the assessor how they treat partial controls and exceptions.",
    "Agree the report format and whether you get a remediation plan.",
    "Fix findings in order of risk and record dates.",
    "Re-test the fixed items so the result reflects reality.",
    "Keep both reports with their evidence in one dated folder.",
  ],
  faqs: [
    {
      q: "Is an Essential Eight assessment an audit?",
      a: "It is a kind of assessment with a fixed reference. A general audit has a wider and more flexible scope. Read the engagement letter to see which you are buying.",
    },
    {
      q: "Does ASD certify my assessment?",
      a: "ASD publishes the maturity model but does not issue certificates to private businesses. Independent assessors report their findings against it.",
    },
    {
      q: "Which is better value for a small business?",
      a: "It depends on who is asking. If a buyer names a maturity level, the assessment. If you want a full picture, a scoped audit, ideally one that reuses assessment evidence.",
    },
    {
      q: "Can I do either myself?",
      a: "You can self-assess. An independent result usually counts for more with buyers. See [self-assessment against independent assessment](/compare/essential-eight-self-assessment-vs-independent-assessment).",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: Essential Eight maturity model FAQ", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model-faq" },
    { label: "OAIC: APP 11 Security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
    { label: "ISO: ISO/IEC 27001 information security management", url: "https://www.iso.org/standard/27001" },
  ],
  related: ["/compare/essential-eight-self-assessment-vs-independent-assessment", "/compare/one-off-audit-vs-monthly-monitoring", "/essential-eight/controls/how-asd-assesses-essential-eight-evidence", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
