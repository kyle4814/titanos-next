import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "schools-and-rtos",
  label: "Schools and RTOs",
  title: "Essential Eight for Schools and Training Organisations",
  metaDescription: "Essential Eight maturity level one for independent schools and registered training organisations, with student identifier rules and VET data duties.",
  h1: "The Essential Eight for schools and registered training organisations",
  intro: [
    "A school or registered training organisation (RTO) should plan for Essential Eight maturity level one, then treat student data and student identifiers as the assets to protect first. Both kinds of institution hold identity documents, contact details and learning records for large numbers of people, often including children, and both have staff, students and visitors sharing the same network.",
    "This page sets out the privacy rules that apply, the specific duties an RTO has under the student identifier and data provision laws, and what level one asks for in a setting with student-owned devices and teaching software.",
  ],
  sections: [
    {
      h2: "Which privacy law applies to you",
      body: [
        "Government schools are covered by their state or territory's privacy law and education department policies, not the Commonwealth Privacy Act. A non-government school, a private college or an RTO is generally an organisation under the Privacy Act, and the small business exemption in section 6D applies only to a business with annual turnover of AU$3 million or less that meets none of the listed exceptions. A school that also provides a health service, for example a counselling or nursing service, should check the health service exception.",
        "Where the Act applies, APP 11 expects student records to be protected against misuse and unauthorised access and to be destroyed or de-identified once no longer needed, subject to the record-keeping periods your registration and funding conditions set.",
      ],
    },
    {
      h2: "What an RTO must do with student identifiers",
      body: [
        "The Student Identifiers Act 2014 puts duties on any entity that keeps a record of student identifiers. Section 16 requires reasonable steps to protect that record from misuse, interference and loss and from unauthorised access, modification or disclosure. Section 17 prohibits collecting, using or disclosing a person's identifier unless authorised. Section 11 requires an entity that collects personal information solely to apply for an identifier on someone's behalf to destroy it as soon as practicable afterwards, unless a law requires it to be kept.",
        "A breach of these rules is treated as an interference with privacy under the Privacy Act, so the Information Commissioner can act on it. That is a direct legal reason to control who can open the student management system.",
      ],
    },
    {
      h2: "VET data duties",
      body: [
        "The Data Provision Requirements Instrument 2020 requires an RTO registered under the national scheme to maintain a VET data system that can collect and store reportable data in digital form, and to provide a privacy notice to each person who enrols, before or at the time of enrolment, where their information may be included in reportable data. These duties sit alongside the Privacy Act, not in place of it.",
        "ASQA regulates the RTO standards. The Outcome Standards for NVR Registered Training Organisations 2025 contain requirements about student information and governance, so read the current text and check how your auditor expects records to be kept.",
      ],
    },
    {
      h2: "Level one in an education setting",
      body: [
        "Level one is written for networks of workstations, servers and online services, and it suits a school office and an RTO's admin team well. Teaching networks need a few adaptations.",
      ],
      bullets: [
        "**Separate staff and student access.** Level one requires dedicated privileged accounts and prevents unprivileged accounts from logging into privileged environments. Students and teachers must never share an environment with administrators.",
        "**Multi-factor authentication** for staff email, the student management system, finance, payroll and any online service holding sensitive data. Prioritise accounts that can see records of many students.",
        "**Macros.** Marks and attendance spreadsheets often use macros. Block them in files from the internet and keep them for named staff.",
        "**Backups.** Back up the student record system, assessment evidence and enrolment forms, and test the restore. Assessment evidence an RTO cannot produce is a compliance failure as well as a technical one.",
        "**Application control** on administrative computers and lab machines, so students cannot run software that has not been approved.",
      ],
    },
    {
      h2: "Reform to watch",
      body: [
        "The Privacy and Other Legislation Amendment Act 2024 requires the Information Commissioner to develop and register a Children's Online Privacy Code within 24 months of Royal Assent, which is by 10 December 2026. Check the code once registered to see whether any online service your school or RTO runs falls inside it. Separately, the new rules on automated decisions in privacy policies commence on 10 December 2026, which may matter if you use software to make decisions about students.",
      ],
    },
  ],
  checklistHeading: "School and RTO Essential Eight checklist",
  checklist: [
    "Decide which privacy law covers you, then list every system holding student records, identifiers and enrolment documents.",
    "Turn on multi-factor authentication for staff email, the student management system, finance and payroll.",
    "Limit student identifier records to named staff and review that list each term.",
    "Delete identity documents collected only to apply for a student identifier once the application is made, unless a law requires you to keep them.",
    "Give the privacy notice required by the data provision instrument to each enrolling student, before or at enrolment.",
    "Keep student, teacher and administrator accounts in separate environments.",
    "Block macros in internet files and apply updates to staff computers and browsers on a schedule.",
    "Back up student records and assessment evidence, keep one copy students and teachers cannot change and test a restore each term.",
    "Restrict software on administrative and lab computers to an approved list.",
    "Write an incident plan that names who assesses a suspected breach within 30 days and who tells students, parents and regulators.",
  ],
  faqs: [
    {
      q: "Do schools have to meet the Essential Eight?",
      a: "There is no general requirement. Government schools often follow education department security policy, and independent schools should treat level one as a reasonable baseline.",
    },
    {
      q: "Is a small RTO exempt from privacy law?",
      a: "Possibly from the Privacy Act if turnover is AU$3 million or less and no exception applies. The Student Identifiers Act and the data provision instrument apply regardless.",
    },
    {
      q: "Can we keep copies of student identity documents?",
      a: "Information collected solely to apply for a student identifier must be destroyed once no longer needed for that purpose, unless a law requires retention. Other records follow APP 11.",
    },
    {
      q: "Where should an RTO start?",
      a: "With multi-factor authentication on the student management system and a tested backup of assessment evidence. Both address risks that audits and the Student Identifiers Act treat seriously.",
    },
  ],
  sources: [
    { label: "Student Identifiers Act 2014, sections 11, 16 and 17 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2014A00036/latest/text" },
    { label: "NVETR Data Provision Requirements Instrument 2020 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2020L01517/latest/text" },
    { label: "Outcome Standards for NVR Registered Training Organisations 2025 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2025L00354/latest/text" },
    { label: "Privacy Act 1988, section 6D and Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "ASQA", url: "https://www.asqa.gov.au/" },
  ],
  related: ["/guides/essential-eight-small-business", "/privacy-reform/automated-decision-making-transparency", "/privacy-act", "/offers/privacy-essential-eight-pack", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
