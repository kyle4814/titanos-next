import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "incident-response-plan-template",
  label: "Incident response plan template",
  title: "Cyber Incident Response Plan Template for Small Business",
  metaDescription: "A cyber incident response plan template for Australian small business: roles, first-hour steps, the 30 day breach assessment, notices and contacts.",
  h1: "A cyber incident response plan template for Australian small business",
  intro: [
    "A cyber incident response plan is a short document that says who does what, in what order, when something goes wrong, and it should fit on a few pages. The three questions it must answer are who decides, who gets told and what is done in the first hour. It also has to cover the Privacy Act's data breach rules, because the assessment and notification timeframes start running from the moment you become aware.",
    "This template follows the legal steps in Part IIIC of the Privacy Act 1988 and the reporting channels run by the Australian Signals Directorate (ASD). Copy the structure, fill in names and numbers and test it. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What the law fixes, so your plan does not have to guess",
      body: [
        "An eligible data breach under section 26WE is unauthorised access to or disclosure of personal information, or a loss of it where unauthorised access is likely, that a reasonable person would conclude is likely to result in serious harm to an individual. Section 26WG lists what to weigh: the kinds and sensitivity of the information, whether it was protected and how likely the protection is to be overcome, who obtained it and the nature of the harm.",
        "If you suspect a breach but are not yet sure, section 26WH requires a reasonable and expeditious assessment and all reasonable steps to finish it within 30 days of becoming aware. If you believe a breach has happened, section 26WK requires a statement to the Information Commissioner as soon as practicable, and section 26WL requires you to notify the individuals, or those at risk, or publish the statement if that is not practicable. Section 26WF lets remedial action taken in time mean a breach is not eligible.",
        "These rules bind APP entities. A small business with AU$3 million or less in turnover is usually outside them unless an exception such as health service provision applies, but the same plan is sound practice for anyone.",
      ],
    },
    {
      h2: "The plan, section by section",
      body: [
        "Use this table as the skeleton and write one or two short paragraphs for each row.",
      ],
      table: {
        caption: "Incident response plan sections with what to write in each",
        head: ["Section", "What to write", "Example entry"],
        rows: [
          ["Purpose and scope", "Which systems, sites and data the plan covers.", "Our email, practice software, file storage and staff devices"],
          ["Roles", "An incident lead, a deputy, a person who speaks to customers and your IT provider's contact.", "Lead: [name], mobile [number]. Deputy: [name]"],
          ["Triage", "Questions that decide how serious it is, asked in a fixed order.", "Is personal information involved? Is a system down? Is money at stake?"],
          ["Contain", "First-hour actions to stop it spreading.", "Disconnect the device, reset passwords, revoke sessions, keep logs"],
          ["Assess", "How you decide if it is an eligible data breach, and who records the reasoning.", "Use the section 26WG factors and keep a dated note of the decision"],
          ["Notify", "Who must be told, in what order and by whom.", "Insurer, IT provider, the Commissioner, affected people, ASD"],
          ["Recover", "Restore from tested backups and confirm the cause is closed.", "Restore to a clean build, change all shared credentials"],
          ["Review", "A written review within a set time of closing.", "Meeting within two weeks, changes logged against this plan"],
        ],
      },
    },
    {
      h2: "The notification statement and external contacts",
      body: [
        "Section 26WK(3) sets out what the statement to the Commissioner must contain: your identity and contact details, a description of the breach, the kinds of information involved and recommendations about the steps individuals should take. Prepare a blank version in advance so you are filling in facts, not drafting from scratch.",
        "ASD runs a hotline on 1300 CYBER1 (1300 292 371), available 24 hours a day, 7 days a week, and asks that incidents be reported as early as possible, even if the threat is only suspected. Reports go through cyber.gov.au. Put the number, the reporting link, your insurer's claims line and your IT provider's after-hours contact on the first page.",
        "If your business carries on business in Australia with annual turnover above AU$3 million and a ransomware payment is made, Part 3 of the Cyber Security Act 2024 requires a ransomware payment report within 72 hours of the payment or of becoming aware that it was made. Smaller businesses are not covered, but your plan should say who decides whether to pay and that the report clock exists.",
      ],
    },
    {
      h2: "Test it before you need it",
      body: [
        "Run a one-hour tabletop exercise each year: read out a realistic scenario such as a mailbox takeover that sent fake invoices, and ask each person what they would do first. Record the gaps and fix the plan. ASD's Exercise in a Box resources can help structure it. A plan nobody has rehearsed tends to fail on the first unknown phone number.",
      ],
    },
  ],
  checklistHeading: "Plan checklist",
  checklist: [
    "Name an incident lead and a deputy, with mobile numbers that are reachable out of hours.",
    "Write the triage questions in a fixed order and print them on the first page.",
    "List first-hour containment steps for the three likeliest cases: a stolen login, a lost device and ransomware.",
    "Record the time you became aware of an incident, because the 30 day assessment period runs from then.",
    "Prepare a blank notification statement with the four items required by section 26WK(3).",
    "Add the ASD hotline, your insurer, your IT provider and your lawyer to the contact page.",
    "Decide in advance who may authorise a ransomware payment and who files any report within 72 hours.",
    "Keep an offline copy of the plan, since email may be down during an incident.",
    "Rehearse the plan once a year with a tabletop exercise and log the changes.",
  ],
  faqs: [
    {
      q: "How quickly must a data breach be reported in Australia?",
      a: "If you only suspect an eligible data breach, you must assess it within 30 days. Once you believe one has happened, you must give the Commissioner a statement and notify affected people as soon as practicable.",
    },
    {
      q: "Do I need an incident response plan if I am under the AU$3 million threshold?",
      a: "The Notifiable Data Breaches scheme generally applies to APP entities, which often excludes small businesses, but exceptions exist. A plan is still worth having, and clients and insurers may ask to see one.",
    },
    {
      q: "Who should I call first in a cyber incident?",
      a: "Contain the problem and contact your IT provider and insurer, then consider ASD's 24 hour hotline on 1300 CYBER1. ASD asks for reports early, even for suspected incidents, and says voluntary reports are protected by law.",
    },
    {
      q: "Does a ransomware payment have to be reported?",
      a: "Yes for a reporting business entity, which includes a business carrying on business in Australia with annual turnover above AU$3 million. The report is due within 72 hours under section 27 of the Cyber Security Act 2024.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC, sections 26WE to 26WL (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Cyber Security Act 2024, Part 3, sections 26 and 27 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00098/latest/text" },
    { label: "Cyber Security (Ransomware Payment Reporting) Rules 2025 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2025L00278/latest/text" },
    { label: "ASD: How we help during a cyber security incident (cyber.gov.au)", url: "https://www.cyber.gov.au/guidance/help-during-a-cyber-security-incident" },
    { label: "OAIC: Report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
  ],
  related: ["/products/breach-response-runbook", "/templates/staff-cyber-security-training-checklist", "/templates/supplier-security-questionnaire", "/privacy-act", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
