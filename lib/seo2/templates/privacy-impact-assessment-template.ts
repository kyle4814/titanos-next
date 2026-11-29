import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "privacy-impact-assessment-template",
  label: "Privacy impact assessment template",
  title: "Privacy Impact Assessment (PIA) Template for Australia",
  metaDescription: "A fill-in privacy impact assessment template for Australian organisations: threshold questions, data flow map, APP risk table and a recommendations log.",
  h1: "A privacy impact assessment template for Australian organisations",
  intro: [
    "A privacy impact assessment (PIA) is a written assessment of a project that identifies how it might affect people's privacy and sets out recommendations to manage, reduce or remove that effect. The Privacy Act defines it in section 33D, which lets the Information Commissioner direct a Commonwealth agency to give one for a significant activity. Private businesses are not subject to that direction, but a PIA is a practical way to show the reasonable steps expected under APP 1.2 and APP 11.1.",
    "The template below is built for a business adopting new software, a new data collection or a new use of existing data. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "When a PIA is worth doing",
      body: [
        "Run one before you launch, not after. Triggers include a new customer database or booking system, an AI tool that processes client data, cameras or location tracking, a plan to share data with a partner, moving data to an overseas supplier, collecting health, biometric or identity documents, and projects involving children or people experiencing vulnerability. Section 13G(1B) lists these same factors, such as sensitivity, the number of people affected and vulnerability, as matters a court may weigh when deciding whether an interference with privacy is serious, which is a useful guide to what regulators care about.",
        "A small change, such as swapping one email tool for another with the same data and the same recipients, needs only a short threshold check. Keep the check on file.",
      ],
    },
    {
      h2: "Part A: threshold questions",
      body: [
        "Answer these first. Two or more yes answers means complete the full template.",
      ],
      bullets: [
        "Does the project collect personal information you do not collect today?",
        "Does it use existing information for a new purpose?",
        "Does it involve sensitive information, such as health, biometric or identity data?",
        "Will a supplier outside Australia store or process the data?",
        "Will software make or drive decisions about people?",
        "Does it affect more than a few hundred people, or any children?",
      ],
    },
    {
      h2: "Part B: describe the data flow",
      body: [
        "Write a short description of the project, then map each flow: what is collected, from whom, by what channel, where it is held, who can see it, who it is disclosed to, how long it is kept and how it is destroyed or de-identified. One simple diagram or table is enough. The map is what lets you spot the problems in Part C, such as a recipient nobody mentioned in your privacy policy.",
      ],
    },
    {
      h2: "Part C: test against the principles",
      body: [
        "Take the flow map through the principles that usually matter most for a business project. Score each line low, medium or high and record the reason.",
      ],
      table: {
        caption: "APP risk table for a PIA",
        head: ["Principle", "Question to ask", "Evidence to record"],
        rows: [
          ["APP 1", "Will the privacy policy still be accurate after launch?", "Policy section to amend, owner, date."],
          ["APP 3 and 5", "Is each item necessary, and will a notice be given at collection?", "Data minimisation decisions, notice wording."],
          ["APP 6", "Is every use and disclosure within the purpose the person expects?", "Purpose list, consent where needed."],
          ["APP 8", "If data goes offshore, what steps make the recipient treat it consistently with the APPs?", "Supplier contract terms, location."],
          ["APP 11", "What protects the data, and when will it be destroyed or de-identified?", "Access controls, retention schedule, backups."],
          ["APP 12 and 13", "Can you find, give and correct one person's data quickly?", "Search method, response time."],
        ],
      },
    },
    {
      h2: "Part D: recommendations and sign-off",
      body: [
        "Section 33D describes a PIA as a written assessment that identifies the impact and sets out recommendations for managing, minimising or eliminating it. Finish with a numbered recommendations log: action, owner, due date and status. The decision maker signs, records which recommendations were accepted and gives reasons for any rejected. Review the PIA again if the project changes scope, supplier or data type, and at least annually while it runs.",
        "A PIA does not replace a data breach plan. Link the two, so the new system is covered by your [response plan](/templates/data-breach-response-plan-template) before go-live.",
      ],
    },
  ],
  checklistHeading: "PIA checklist",
  checklist: [
    "Name the project, the owner and the launch date, and complete the Part A threshold questions.",
    "Describe the purpose in two sentences a customer would understand.",
    "Map every data flow from collection to destruction, including suppliers and backups.",
    "Identify the personal information involved and mark anything sensitive.",
    "Test each flow against the APPs in the Part C table, and score the risks.",
    "Consult affected staff or customers where practical, and record what they said.",
    "Write recommendations with an owner and due date, and rank them by risk.",
    "Update the privacy policy, collection notices and supplier contracts that the findings change.",
    "Obtain sign-off before launch, then schedule a review at six and twelve months.",
  ],
  faqs: [
    {
      q: "Is a PIA mandatory for private businesses?",
      a: "Not under the Privacy Act. Section 33D lets the Commissioner direct Commonwealth agencies to give one. For private business it is a voluntary tool, though it is strong evidence of the reasonable steps expected under APP 1.2 and APP 11.1.",
    },
    {
      q: "How long does a PIA take?",
      a: "A threshold check takes minutes. A full PIA for a small project is often a few hours of work spread over a week, because most of the effort is mapping data flows and checking supplier terms.",
    },
    {
      q: "Do I publish the PIA?",
      a: "There is no requirement for a private business to publish it. Some organisations publish a summary to build trust. Keep the full document internal if it contains security details.",
    },
    {
      q: "Who should write it?",
      a: "The person who owns the project, with input from whoever runs your IT and anyone who handles the data. An outside adviser can review it, but ownership should stay inside the business.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, section 33D, section 13G and Schedule 1 APPs (legislation.gov.au)", url: ACT },
    { label: "OAIC: privacy for organisations and the Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: APP guidelines, Chapter 8, cross-border disclosure of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information" },
    { label: "OAIC: APP guidelines, Chapter 11, security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
  ],
  related: ["/templates/data-breach-response-plan-template", "/templates/privacy-policy-checklist", "/privacy-reform/automated-decision-making-transparency", "/privacy-act", "/free-audit", "/privacy-care"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
