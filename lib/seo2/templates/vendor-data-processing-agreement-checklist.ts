import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "vendor-data-processing-agreement-checklist",
  label: "Vendor data processing agreement checklist",
  title: "Vendor Data Processing Agreement Checklist (APP 8, APP 11)",
  metaDescription: "Clauses to ask IT, software and cloud suppliers for when they handle personal information, linked to APP 8 and APP 11, and the gaps in standard terms.",
  h1: "A vendor data processing agreement checklist for Australian small business",
  intro: [
    "A data processing agreement is the part of a supplier contract that says what the supplier may do with the personal information you give it and what it must do to protect it. Australian law has no single required form, so this checklist is built from two duties in the Privacy Act: APP 8 on disclosing information overseas and APP 11 on keeping it secure.",
    "It is a starting list for a conversation with your supplier, not a legal document. General information, not legal advice. Have a lawyer review any contract you sign.",
  ],
  sections: [
    {
      h2: "Why the clauses matter",
      body: [
        "APP 11.1 requires reasonable steps to protect personal information from misuse, interference, loss and unauthorised access. When a supplier holds the data for you, your steps include choosing the supplier and setting terms. APP 8.1 requires reasonable steps to make sure an overseas recipient does not breach the APPs, and the usual way to meet it is a contract with enforceable terms.",
        "Standard terms from large cloud providers are often not negotiable by a small customer. The checklist still helps because it shows which gaps you are accepting and lets you choose a supplier with eyes open.",
      ],
    },
    {
      h2: "Clauses to ask for",
      body: [
        "Look for each item in the contract or the supplier's linked data terms. A missing clause is a question to ask, not always a reason to walk away.",
      ],
      table: {
        caption: "Data processing clauses and the duty each supports",
        head: ["Clause", "What to ask for", "Duty it supports"],
        rows: [
          ["Purpose limit", "Supplier uses the data only to provide the service to you", "APP 6 and APP 11"],
          ["Data location", "Named countries for storage, processing and support access", "APP 8"],
          ["Sub-suppliers", "A list, and notice before a change", "APP 8 and APP 11"],
          ["Security measures", "Encryption, access control, logging and staff screening stated", "APP 11.1"],
          ["Breach notice", "A stated time to tell you, and a contact", "Part IIIC, section 26WH"],
          ["Staff confidentiality", "People with access are bound to confidentiality", "APP 11.1"],
          ["Assurance", "Right to receive an independent report each year", "APP 11.1"],
          ["Return and deletion", "Export in a usable form and deletion with written confirmation", "APP 11.2"],
          ["Cooperation", "Help with access, correction and complaint requests", "APP 12 and 13"],
          ["Compliance with the APPs", "Supplier agrees to handle the data as the APPs require", "APP 8.1"],
        ],
      },
    },
    {
      h2: "Reading what the supplier gives you",
      body: [
        "Start with the terms of service, then the privacy policy, then any separate data protection addendum. Many suppliers keep the real commitments in a linked addendum that must be requested or signed. Note the version and date of each document you rely on.",
        "Check how the contract treats a breach on the supplier side. Your own 30 day assessment window under section 26WH starts when you have reasonable grounds to suspect, so a supplier that promises notice only after its own investigation can leave you short of time. Ask for a clear number of hours for the first notice.",
      ],
    },
    {
      h2: "Mistakes that make a copied checklist fail",
      body: [
        "A checklist borrowed from a European or American template often cites laws that do not apply to you and misses the Australian ones. It may also assume the supplier is a processor in the European sense, whereas the Privacy Act talks about disclosure and holding. Rewrite each row in terms of your own duties.",
      ],
      bullets: [
        "Accepting a promise of strong security with no stated measures.",
        "Missing the sub-supplier list, which is where overseas storage often hides.",
        "Forgetting exit terms until the day you want to leave.",
        "Filing the signed contract and never checking for updated terms.",
      ],
    },
  ],
  checklistHeading: "Supplier agreement checklist",
  checklist: [
    "List what personal information the supplier will receive and why.",
    "Find the contract, data addendum and privacy policy and record their versions.",
    "Confirm the countries where data is stored, processed and accessed.",
    "Ask for the current list of sub-suppliers and how changes are notified.",
    "Check the security measures are stated and match what your risk needs.",
    "Confirm the breach notice time and the contact for it.",
    "Ask for the latest independent security report and check its scope and date.",
    "Check return and deletion terms and the form of the export.",
    "Confirm the supplier will help with access, correction and complaints.",
    "Record accepted gaps with a reason and set a review date.",
  ],
  faqs: [
    {
      q: "Do I need a separate data processing agreement for every supplier?",
      a: "Only for suppliers that hold or can see personal information. A supplier that never touches it needs less.",
    },
    {
      q: "What if the supplier will not negotiate?",
      a: "Record what the standard terms give you and what they do not, then decide if the risk is acceptable. If it is not, look for a supplier whose terms fit.",
    },
    {
      q: "Does APP 8 stop me using overseas suppliers?",
      a: "No. APP 8.1 asks for reasonable steps, usually a contract, and APP 8.2 sets out limited exceptions. Many Australian businesses use overseas cloud services with the right terms.",
    },
    {
      q: "Is the supplier liable for a breach?",
      a: "Liability depends on the contract and the facts. The Act can still treat you as responsible for information you disclosed, so do not assume it moves to the supplier.",
    },
  ],
  sources: [
    { label: "OAIC: APP guidelines, Chapter 8, APP 8 cross-border disclosure of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information" },
    { label: "OAIC: APP guidelines, Chapter 11, APP 11 security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
    { label: "Privacy Act 1988, Schedule 1 and Part IIIC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD: Cloud shared responsibility model (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/cloud-shared-responsibility-model-guidance-for-individuals-and-small-and-medium-businesses" },
  ],
  related: ["/templates/supplier-security-questionnaire", "/templates/data-retention-and-destruction-schedule-template", "/templates/incident-response-plan-template", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
