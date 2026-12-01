import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "essential-eight-and-the-ism-how-they-relate",
  label: "Essential Eight and the ISM",
  title: "Essential Eight and the ISM: How They Relate",
  metaDescription: "How the Essential Eight differs from the Australian Government Information Security Manual, how they connect, and which one a small business should read first.",
  h1: "Essential Eight and the ISM: how the two documents relate",
  intro: [
    "The Essential Eight is a short list of eight mitigation strategies. The Information Security Manual (ISM) is the much larger set of security controls that the Australian Signals Directorate publishes for the whole of cyber security. The Essential Eight is drawn from the same body of ASD advice, and its maturity model points to ISM controls for detail. For a small business, start with the Essential Eight and treat the ISM as a reference you dip into.",
    "This page explains what each document is for, how they connect and where each one is mandatory or optional. This is general information, not legal advice, and both documents are updated by ASD from time to time, so always read the current version.",
  ],
  sections: [
    {
      h2: "What the ISM is",
      body: [
        "The ISM is a cyber security framework that ASD maintains for organisations that want to protect their systems and data. It is organised into guidelines and numbered controls covering topics from governance and personnel security to networks, databases and cryptography. It is written primarily for government and for organisations that handle government information, and it is long.",
        "Controls in the ISM are generally linked to a classification or system type, and each guideline sets out the reasoning behind its controls. Because of its length, nobody reads it from start to finish in the course of normal business. People search it for the topic they need.",
      ],
    },
    {
      h2: "What the Essential Eight is",
      body: [
        "The Essential Eight picks the eight mitigation strategies that ASD regards as the most effective baseline for making a system hard to compromise. They are application control, patching applications, Microsoft Office macro settings, user application hardening, restricting administrative privileges, patching operating systems, multi-factor authentication and regular backups.",
        "The maturity model attaches levels to each strategy, so an organisation can say how far it has got. It is short enough to read in an afternoon, which is the reason it suits small businesses.",
      ],
    },
    {
      h2: "How the two connect",
      body: [
        "The Essential Eight sits inside the wider body of ASD's guidance. The strategies it names are themselves backed by ISM controls, and ASD's assessment material for the Essential Eight refers to the ISM where an implementation detail is needed. Think of the Essential Eight as the short list of what to do first, and the ISM as the detailed manual behind each item and the many matters outside the eight.",
        "The practical effect is that implementing the eight does not cover the ISM. Topics such as incident response, staff vetting, physical security and database hardening are in the ISM and not in the eight. That is a reason to treat the Essential Eight as a starting line.",
      ],
      table: {
        caption: "Essential Eight and ISM compared",
        head: ["Question", "Essential Eight", "ISM"],
        rows: [
          ["Size", "Eight strategies with maturity levels", "A large set of guidelines and controls"],
          ["Main readers", "Business owners, IT providers, assessors", "Security specialists, government and its suppliers"],
          ["Purpose", "A baseline that makes compromise harder", "A full framework for risk-based security"],
          ["Starting point for a small business", "Yes", "Reference only"],
        ],
      },
    },
    {
      h2: "Where each is required",
      body: [
        "For private businesses neither document is law. Non-corporate Commonwealth entities are directed to implement the Essential Eight under the Protective Security Policy Framework, and government contracts can pass requirements to suppliers. If you supply government, read the contract and the PSPF material to see what applies and to which systems.",
        "Outside government, the documents carry weight in other ways. Cyber insurers ask about them, larger clients put them in supplier questionnaires, and the OAIC's guidance on taking reasonable steps to protect personal information is easier to meet if you can point to recognised practice.",
      ],
    },
    {
      h2: "How a small business should use both",
      body: [
        "Work through the eight, set a target level, and keep the evidence. When you meet something the eight does not cover, such as an incident plan or a supplier review, look for the matching ISM guideline or use a plain template. Do not try to implement the ISM as a whole. Choose the topics that match what you actually run.",
      ],
    },
  ],
  checklistHeading: "Using the Essential Eight and the ISM together",
  checklist: [
    "Read the Essential Eight maturity model and note its version date.",
    "Choose a target maturity level and write down why.",
    "Assess each of the eight controls against that level.",
    "List topics your business handles that the eight does not cover, such as incident response.",
    "Search the ISM for guidelines on those topics and read only those sections.",
    "Check contracts and insurance forms for any named framework or version.",
    "Keep a single register that links each control to its evidence.",
    "Record the date of each ASD document you used.",
    "Re-read both documents when ASD publishes an update.",
    "Ask your IT provider which ISM controls they already work to.",
  ],
  faqs: [
    { q: "Do I have to follow the ISM?", a: "Not as a private business, unless a contract or other requirement says so. It is a reference that ASD publishes to help organisations choose and apply security controls." },
    { q: "Is the Essential Eight part of the ISM?", a: "They are separate ASD publications that work together. The maturity model draws on ISM controls for detail, but the eight strategies are published and assessed on their own." },
    { q: "If I meet the Essential Eight, am I compliant with the ISM?", a: "No. The eight covers a small part of what the ISM addresses. Meeting the eight is a strong baseline but it is not a claim of ISM compliance." },
    { q: "Which should I give my IT provider?", a: "Give them the Essential Eight maturity model and your target level. Ask them to point to ISM guidance where a detail is unclear." },
  ],
  sources: [
    { label: "ASD Information Security Manual", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism" },
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "Protective Security Policy Framework", url: "https://www.protectivesecurity.gov.au/" },
  ],
  related: ["/essential-eight/controls", "/templates/essential-eight-self-assessment-checklist", "/essential-eight/controls/essential-eight-scoping-your-environment", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
