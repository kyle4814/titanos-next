import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "aged-care-providers",
  label: "Aged care providers",
  title: "Essential Eight for Aged Care Providers and Care Homes",
  metaDescription: "How aged care providers can use Essential Eight maturity level one to protect resident records under the Aged Care Act 2024 and the Privacy Act.",
  h1: "The Essential Eight for aged care providers",
  intro: [
    "An aged care provider should aim for Essential Eight maturity level one, with backups and access control first. The Aged Care Act 2024, which commenced on 1 November 2025, gives every person receiving funded aged care a right to have their personal information protected, and level one is a practical way to meet that right on your computers.",
    "Care homes and in-home providers run on resident records that must be available at every shift and cannot be lost. This page covers what the Act says, how the Privacy Act applies, and which controls matter most when downtime affects care.",
  ],
  sections: [
    {
      h2: "What the Aged Care Act 2024 says",
      body: [
        "Section 23 of the Act sets out the Statement of Rights. Under it, an individual has a right to have their personal privacy respected and their personal information protected, and a right to seek and be given records and information about the services they receive. Sections 146 and 147 add conditions of registration: a provider of a kind prescribed by the rules must comply with the Aged Care Quality Standards and demonstrate a commitment to continuous improvement.",
        "The Act itself names no technical control. The Aged Care Quality and Safety Commission regulates providers, so read its current guidance on the Quality Standards for what it expects about records and governance.",
      ],
    },
    {
      h2: "Resident information is health information",
      body: [
        "Section 6FB of the Privacy Act 1988 provides that activities in the course of providing aged care are a health service, and section 6FA treats information collected in providing a health service as health information. A provider holding it is therefore outside the small business exemption in section 6D, whatever its turnover.",
        "That brings APP 11 into play: reasonable steps to protect information from misuse, interference, loss and unauthorised access, including technical and organisational measures, and reasonable steps to destroy or de-identify it when no longer needed unless a law requires retention.",
      ],
    },
    {
      h2: "Where availability matters as much as secrecy",
      body: [
        "For most businesses a locked-out system is an inconvenience. For a care home it can mean staff cannot see medication charts, allergies, care plans or contact details for family. That shifts the emphasis within level one.",
      ],
      bullets: [
        "**Backups first.** Level one asks that backups are retained securely, that restoration to a common point in time is tested as part of disaster recovery exercises, and that ordinary accounts cannot modify or delete them. Test restoring the clinical system, not only shared files.",
        "**Offline procedures.** Keep a printed or offline copy of the information a nurse needs to continue safe care for a day, and drill it.",
        "**Multi-factor authentication** on remote access used by vendors, agency staff, visiting practitioners and head office.",
        "**Administrative privileges.** Software vendors often ask for permanent administrator access to servers. Level one requires privileged access to be validated when first requested, and a dedicated account used only for privileged duties.",
        "**Patching with a plan.** Clinical software can break after updates, so test on one machine, schedule the rest and keep the 48 hour and monthly windows in mind.",
      ],
    },
    {
      h2: "Shared computers and a changing workforce",
      body: [
        "Nurses' stations commonly share a computer between shifts, and agency and casual staff rotate through. Shared logins are convenient and make it impossible to show who opened a resident's record. Give each worker a personal login with a short automatic lock, and remove agency staff accounts at the end of each placement.",
        "Application control also suits these machines. Staff station computers need a small number of programs, so an approved list is realistic and stops an unapproved download running.",
      ],
    },
    {
      h2: "If something goes wrong",
      body: [
        "If unauthorised access or disclosure of resident information is likely to cause serious harm, the notifiable data breaches scheme applies to an APP entity, and it must finish assessing a suspected breach within 30 days of becoming aware. The Act also deals with incident management in Division 1 of Part 4 of Chapter 3, so write a plan that covers both and names who makes each decision, including how you will tell residents and families.",
      ],
    },
  ],
  checklistHeading: "Aged care provider Essential Eight checklist",
  checklist: [
    "Identify the systems that hold resident care plans, medication records, rosters and billing, and who supports each one.",
    "Restore the clinical system from backup on a test machine and record how long it took.",
    "Keep a current offline summary of critical resident information for each unit.",
    "Enable multi-factor authentication for remote access, email and every cloud service holding resident data.",
    "Replace shared station logins with personal logins and a short automatic screen lock.",
    "Remove agency and casual staff accounts when their placement ends.",
    "Require vendors to use named, time-limited administrator access and review it every quarter.",
    "Apply updates on a schedule, trial them on one machine first and retire unsupported operating systems.",
    "Limit station computers to an approved set of programs and block macros in files from the internet.",
    "Write one incident plan that covers breach assessment, aged care incident reporting and communication with families.",
  ],
  faqs: [
    {
      q: "Does the Aged Care Act 2024 require the Essential Eight?",
      a: "No. The Act sets a right to have personal information protected and requires compliance with the Aged Care Quality Standards. The Essential Eight is a recognised way to evidence protection but is not named.",
    },
    {
      q: "Are small aged care providers exempt from the Privacy Act?",
      a: "Generally not. Providing aged care counts as a health service under the Act, so a provider holding health information is outside the small business exemption.",
    },
    {
      q: "What matters most for a care home?",
      a: "Tested backups and access control. Losing access to records during a shift is a care risk as well as a privacy risk.",
    },
    {
      q: "Do home care providers need different steps?",
      a: "The principles are the same, but mobile devices, travelling staff and personal phones need extra written rules, because the level one text addresses computers and online services.",
    },
  ],
  sources: [
    { label: "Aged Care Act 2024, sections 23, 146 and 147 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00104/latest/text" },
    { label: "Privacy Act 1988, sections 6D, 6FA, 6FB and Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "Aged Care Quality and Safety Commission", url: "https://www.agedcarequality.gov.au/" },
    { label: "ASD: Essential Eight", url: CYBER },
  ],
  related: ["/essential-eight/for/ndis-providers", "/guides/essential-eight-small-business", "/privacy-act", "/offers/privacy-essential-eight-pack", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
