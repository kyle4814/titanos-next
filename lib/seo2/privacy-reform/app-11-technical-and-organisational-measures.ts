import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "app-11-technical-and-organisational-measures",
  label: "APP 11 security measures",
  title: "APP 11.3: Technical and Organisational Measures",
  metaDescription: "APP 11.3 now says reasonable steps to secure personal information include technical and organisational measures. What that means, and how to evidence it.",
  h1: "APP 11.3 and technical and organisational measures: what counts as reasonable steps",
  intro: [
    "Since 11 December 2024, clause 11.3 of Australian Privacy Principle 11 has said that the reasonable steps an organisation must take to protect personal information, and to destroy or de-identify it when no longer needed, include technical and organisational measures. The standard itself did not change. The steps must still be reasonable in the circumstances. What changed is that nobody can argue a written policy alone is a step.",
    "This page covers the exact wording, when it started, what the Act does and does not list, how a breach of APP 11 is penalised, and how a small organisation can build an evidence file that shows its measures are real. It applies to APP entities. Many small businesses under AU$3 million turnover are outside the Act, with exceptions such as health service providers, so check that first.",
  ],
  sections: [
    {
      h2: "The wording and the date",
      body: [
        "APP 11.1 requires an APP entity holding personal information to take such steps as are reasonable in the circumstances to protect it from misuse, interference and loss, and from unauthorised access, modification or disclosure. APP 11.2 requires reasonable steps to destroy the information or ensure it is de-identified once it is no longer needed, unless it sits in a Commonwealth record or a law or order requires you to keep it. The new clause 11.3 says that, for the purposes of 11.1 and 11.2 and without limiting them or any other provision of the Act, such steps include technical and organisational measures.",
        "The amendment came from Schedule 1, Part 5 of the Privacy and Other Legislation Amendment Act 2024 and started on 11 December 2024. The Act provides that it applies to information held after that date, regardless of whether the information was acquired or created before or after it. So the whole database you hold today is in scope, not only data collected since the start date.",
      ],
    },
    {
      h2: "What the Act leaves undefined",
      body: [
        "The Act does not define technical measures or organisational measures, and it does not list any. It also does not name a standard to meet. The phrase is a prompt to look at both layers, not a checklist. A regulator or court will still ask what was reasonable for this organisation: its size, the sensitivity of what it holds, how many people are affected and what a breach would do to them.",
        "That is where practical reference points help. The Australian Signals Directorate's Essential Eight is the Government's baseline set of eight mitigation strategies for organisations, with a maturity model for assessing progress. Using a recognised framework does not guarantee compliance, but it gives you a defensible way to explain why your measures were chosen.",
      ],
    },
    {
      h2: "Two layers, with examples",
      body: [
        "Technical measures are controls built into systems. Organisational measures are the people and process side that keeps those controls in place. The table gives examples of each against an everyday risk. These are examples of the kind of step an organisation might take, not requirements the Act imposes.",
      ],
      table: {
        caption: "Examples of technical and organisational measures",
        head: ["Risk", "Technical measure", "Organisational measure"],
        rows: [
          ["Stolen password", "Multi-factor authentication on email and cloud systems", "A joiner, mover and leaver process that removes access the day someone leaves"],
          ["Unpatched software", "Automatic updates on devices and servers", "A named person who checks that updates actually applied"],
          ["Staff phishing", "Email filtering and DMARC on your domain", "Short training, with a way to report a suspicious message"],
          ["Ransomware", "Backups kept separate from the network, with restores tested", "A written incident response plan and a contact list"],
          ["Data kept for years", "Scheduled deletion in the system", "A retention schedule that names who approves destruction"],
          ["A supplier is breached", "Limited, logged access for the supplier account", "Contract terms and a security questionnaire before onboarding"],
        ],
      },
    },
    {
      h2: "What breaching APP 11 can cost",
      body: [
        "A breach of an APP is an interference with privacy. Section 13G makes a serious interference a civil penalty provision, with a maximum for a body corporate of the greatest of AU$50 million, three times the benefit obtained, or 30 percent of adjusted turnover during the breach period. One factor a court may weigh is whether the entity failed to take steps to implement practices, procedures and systems to comply with privacy obligations in a way that contributed to the interference. Section 13H covers other interferences, with a lower maximum.",
        "APP 11 is not on the short list in section 13K of principles that attract infringement notices or compliance notices. That list covers items like a missing privacy policy or an ignored opt-out. A security failure is not eligible for those notices and is dealt with through the other routes, including the civil penalty provisions. In AIC v Australian Clinical Labs Limited (No 2) [2025] FCA 1224, the Federal Court ordered a civil penalty of AU$5.8 million in a case that included a finding on APP 11.1, the first civil penalty under the Privacy Act. That conduct pre-dated the 2024 amendments.",
      ],
    },
    {
      h2: "Building the evidence file",
      body: [
        "After a breach, the question is whether your steps were reasonable at the time. The best answer is a dated record, not a recollection. Keep one folder with your list of systems that hold personal information, the measures on each, who owns each measure, the date each was last checked and the result. A short quarterly review that updates the dates is worth more than a long policy no one reads.",
        "Tie the file to your breach duties. Under section 26WH you must assess a suspected eligible data breach and take reasonable steps to finish within 30 days, and under section 26WK you must give the Commissioner a statement as soon as practicable once you have reasonable grounds to believe a breach occurred. The same records you keep for APP 11 will answer the first questions in both.",
      ],
    },
  ],
  checklistHeading: "A working APP 11 programme for a small organisation",
  checklist: [
    "Confirm whether the Privacy Act applies to you, using the AU$3 million turnover test and the exceptions in section 6D.",
    "List every system, device and supplier that holds personal information, and mark the sensitive ones.",
    "For each, write the technical measure in place, such as multi-factor authentication, encryption, patching or backups.",
    "For each, write the organisational measure, such as an owner, a policy staff have read, a training date or a contract clause.",
    "Test one control each quarter, for example a backup restore, and record the date and result.",
    "Set a retention period for each record type, and schedule destruction or de-identification under APP 11.2.",
    "Choose a reference point such as the Essential Eight and record where you sit against it.",
    "Write a one-page incident response plan with the 30-day assessment step and who decides on notification.",
    "Review the folder every year and after any change of supplier, system or office.",
  ],
  faqs: [
    {
      q: "Does clause 11.3 add new security obligations?",
      a: "It clarifies rather than replaces the test. The steps must still be reasonable in the circumstances, but the clause confirms that technical and organisational measures are part of what reasonable steps include.",
    },
    {
      q: "Which technical measures does the Act require?",
      a: "None by name. The Act does not list controls. What is reasonable depends on your size, the sensitivity of the information and the risks you face.",
    },
    {
      q: "Does the clause cover old data collected before December 2024?",
      a: "Yes. The Act applies the amendment to information held after it started, regardless of when the information was acquired or created.",
    },
    {
      q: "Does a small business need to follow APP 11?",
      a: "Only if the Privacy Act applies. Businesses over AU$3 million turnover are covered, and some smaller ones are too, such as health service providers and those that trade in personal information. Check section 6D.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Schedule 1 APP 11 and sections 13G, 13H, 13K, 26WH, 26WK (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 5 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "ASD: the Essential Eight (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "AIC v Australian Clinical Labs Limited (No 2) [2025] FCA 1224 (Federal Court of Australia)", url: "https://www.judgments.fedcourt.gov.au/judgments/Judgments/fca/single/2025/2025fca1224" },
  ],
  related: ["/privacy-reform/privacy-amendment-act-2024-overview", "/privacy-reform/oaic-penalty-tiers-and-infringement-notices", "/templates/incident-response-plan-template", "/essential-eight", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
