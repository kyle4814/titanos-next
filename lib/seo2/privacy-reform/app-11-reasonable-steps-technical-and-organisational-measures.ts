import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "app-11-reasonable-steps-technical-and-organisational-measures",
  label: "APP 11 reasonable steps: technical and organisational measures",
  title: "APP 11 Reasonable Steps: Technical and Organisational",
  metaDescription: "The 2024 Act clarified that reasonable steps under APP 11 include technical and organisational measures. See the wording, start date and what to put in place.",
  h1: "APP 11 reasonable steps: what the 2024 clarification says and what to put in place",
  intro: [
    "Status on 1 December 2026: the clarification is law. Clause 11.3 of the Australian Privacy Principles, inserted by the Privacy and Other Legislation Amendment Act 2024, says the reasonable steps required by APP 11.1 and 11.2 include technical and organisational measures. It **commenced** on 11 December 2024.",
    "The clause does not list the measures. This page sets out the wording, what the Government and regulator have said, what is still only proposed, and how a small firm can show its steps. Each statement carries its status and the date we checked (1 December 2026). General information, not legal advice.",
  ],
  sections: [
    {
      h2: "The exact change",
      body: [
        "Part 5 of Schedule 1 to the 2024 Act added clause 11.3 to APP 11. It reads that, for the purposes of subclauses 11.1 and 11.2, without limiting those subclauses or any other provision of the Act, such steps include technical and organisational measures. Status: **commenced**, 11 December 2024.",
        "APP 11.1 requires an APP entity to take reasonable steps to protect personal information from misuse, interference and loss, and from unauthorised access, modification or disclosure. APP 11.2 requires reasonable steps to destroy or de-identify information the entity no longer needs. Clause 11.3 applies to both limbs.",
        "The Act says the amendment applies to information held after commencement, whether the information was collected before or after that date. So old records are covered, not only new ones.",
      ],
    },
    {
      h2: "What technical and organisational mean",
      body: [
        "The Act does not define the two words. In ordinary use, a technical measure is something built into systems, such as access controls, multi-factor authentication, patching, encryption, logging and backups. An organisational measure is a way of working, such as policies, role-based access, staff training, supplier checks, an incident plan and a retention schedule.",
        "The Government response to the Privacy Act Review Report agreed with this clarification (proposal 21.1) and agreed that the OAIC should issue guidance on what reasonable steps look like (proposal 21.3). The OAIC's guidelines on APP 11 are the place to read the regulator's current position.",
        "What counts as reasonable depends on the circumstances, including the sensitivity of the information, the harm if it leaks and the cost of the control. A clinic holding health records is expected to do more than a business with a customer mailing list.",
      ],
    },
    {
      h2: "What is still only proposed",
      body: [
        "The Government response agreed in principle that entities should meet a set of baseline privacy outcomes aligned with the 2023 to 2030 Australian Cyber Security Strategy (proposal 21.2), and that entities should set and publish maximum and minimum retention periods (proposals 21.7 and 21.8). Status: **proposed**.",
        "We found no passed Act creating a baseline outcomes list or a retention period duty, in the Privacy Act version history on legislation.gov.au on 1 December 2026.",
      ],
    },
    {
      h2: "Showing your steps",
      body: [
        "A regulator or a court looks for evidence, not good intentions. Keep a dated record of each control, who owns it and when it was last tested. The Australian Government's Essential Eight, published by the Australian Signals Directorate, is a practical set of technical controls. The Privacy Act does not name it, so treat it as a useful benchmark rather than a legal test. Our page on the [Essential Eight self-assessment checklist](/templates/essential-eight-self-assessment-checklist) is a place to begin.",
        "Since 11 December 2024, failing to act on a listed administrative duty can lead to an infringement notice, though APP 11 is not on that list. A serious interference with privacy can bring a civil penalty. See [penalty tiers and infringement notices](/privacy-reform/oaic-penalty-tiers-and-infringement-notices).",
      ],
    },
  ],
  checklistHeading: "What to do now",
  checklist: [
    "List the systems that hold personal information and who owns each one.",
    "Turn on multi-factor authentication for email, cloud storage and admin accounts.",
    "Apply operating system and application updates on a set schedule, and record them.",
    "Limit each person's access to what their role needs, and review it every quarter.",
    "Back up key data, keep one copy offline, and test a restore.",
    "Train staff on phishing and record who attended and when.",
    "Write a short incident plan that names who decides on notification.",
    "Ask key suppliers how they protect your data and keep their answers.",
    "Set destruction dates for records you no longer need, and carry them out.",
    "Record every control and every test date in one register.",
  ],
  faqs: [
    {
      q: "Is clause 11.3 in force?",
      a: "Yes. It commenced on 11 December 2024 and applies to information held after that date, whenever it was collected.",
    },
    {
      q: "Does clause 11.3 list specific controls?",
      a: "No. It says reasonable steps include technical and organisational measures and leaves the detail to the circumstances and to OAIC guidance.",
    },
    {
      q: "Is the Essential Eight required by the Privacy Act?",
      a: "No. It is a benchmark published by the Australian Signals Directorate. A regulator may treat it as a sign of reasonable steps, but the Act does not name it.",
    },
    {
      q: "Does this apply to small businesses?",
      a: "APP 11 binds APP entities. A small business operator is generally outside it unless an exception applies, though the same controls reduce breach risk for everyone.",
    },
  ],
  sources: [
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 5 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Privacy Act 1988, Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Government response to the Privacy Act Review Report, proposals 21.1 to 21.8 (ag.gov.au)", url: "https://www.ag.gov.au/sites/default/files/2023-09/government-response-privacy-act-review-report.PDF" },
    { label: "OAIC: APP guidelines, chapter 11 (security of personal information)", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
    { label: "Australian Cyber Security Centre: Essential Eight", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
  ],
  related: ["/templates/essential-eight-self-assessment-checklist", "/templates/data-breach-response-plan-template", "/privacy-reform/oaic-penalty-tiers-and-infringement-notices", "/privacy-reform/privacy-amendment-act-2024-overview", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
