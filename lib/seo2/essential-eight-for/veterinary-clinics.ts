import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "veterinary-clinics",
  label: "Veterinary clinics",
  title: "Essential Eight for Veterinary Clinics",
  metaDescription: "How the ASD Essential Eight applies to a veterinary clinic: practice software, imaging, payments, owner records, likely expectations and a numbered checklist.",
  h1: "The Essential Eight for veterinary clinics",
  intro: [
    "A veterinary clinic should work towards maturity level one on every strategy in the Essential Eight, the list of eight mitigation strategies from the Australian Signals Directorate (ASD). Level one targets the everyday attacker who relies on stolen passwords, out of date software and booby-trapped attachments.",
    "A clinic looks small to an attacker until you count what it holds: owner names, phone numbers, addresses, payment details, animal histories and often a reminder database that reaches thousands of households. This page covers what you run, what goes wrong and what to do first. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "What a clinic runs",
      body: [
        "The centre of most clinics is practice management software that holds appointments, patient histories, invoices and stock. Around it sit a digital X-ray or ultrasound system, a pathology link, a payment terminal, an SMS reminder service, email, a website booking form and the front desk computers. Group practices add a shared server and remote access for after-hours calls.",
        "Imaging and diagnostic machines are often tied to an old operating system because the supplier has not certified anything newer. That is the part of the clinic that most often needs a documented exception.",
      ],
    },
    {
      h2: "Threats seen in small practices",
      body: [
        "Typical incidents are ransomware that locks the practice database in the middle of a clinic day, a phished mailbox used to send fake invoices to owners, and a payment redirection scam aimed at the accounts person. Because a clinic cannot work without its appointment and records system, the pressure to pay a ransom is high, which is why a tested backup matters so much.",
        "Scamwatch publishes the common warning signs for these scams, and ASD's Essential Eight pages explain why the eight strategies suit this type of attack.",
      ],
    },
    {
      h2: "Do the Privacy Act and expectations apply?",
      body: [
        "Many clinics are small businesses with turnover of three million dollars or less and may fall outside the Privacy Act. Others, including larger groups or clinics that trade personal information, are covered. The Office of the Australian Information Commissioner (OAIC) sets out the test. Animal records are not health information about a person, but owner details are personal information.",
        "No general law names the Essential Eight for private clinics. Expectations come from an insurer, a corporate group owner, an accreditation body or a supplier agreement. Level one is a sensible baseline. We cannot say which level a particular insurer wants, so ask them for the clause.",
      ],
    },
    {
      h2: "Applying level one on the clinic floor",
      body: [
        "This page uses the November 2023 edition of the maturity model, the edition on ASD's page when checked. Look for a newer edition before settling on a target.",
      ],
      bullets: [
        "**Front desk.** Each person signs in with their own account, screens lock after a short time and unapproved programs cannot be installed.",
        "**Consult rooms.** Shared computers use a standard account, not an administrator account, and macros from emailed files are blocked.",
        "**Imaging and lab devices.** Where the operating system cannot be updated, keep the machine off the general network and away from email, and note the exception and review date.",
        "**Remote access.** Anyone dialling in after hours uses multi-factor authentication.",
        "**Backups.** The practice database is backed up daily, one copy is offline or immutable, and a restore is tested.",
      ],
    },
    {
      h2: "When to look at level two",
      body: [
        "ASD's guidance ties the target level to how attractive you are and what a compromise would cost. A large hospital group or a clinic that processes many card payments has a stronger case for level two, which adds logging and tighter controls on privileged accounts. Record the reasoning each year.",
      ],
    },
  ],
  checklistHeading: "Veterinary clinic Essential Eight checklist",
  checklist: [
    "List every system: practice software, imaging, pathology link, payment terminal, SMS reminders, email and the website booking form.",
    "Turn on multi-factor authentication for email, practice software if it supports it, and every remote access method.",
    "Give each vet, nurse and receptionist a personal login and remove casual and locum accounts when they finish.",
    "Keep administrator rights for the practice manager or IT provider on a separate account.",
    "Enable automatic updates on front desk and consult computers and replace operating systems that are no longer supported.",
    "Document every imaging or lab device that cannot be updated, with a network separation measure and a review date.",
    "Block macros from the internet and stop unapproved programs running on reception machines.",
    "Back up the practice database daily and restore a test copy every quarter.",
    "Agree that any change to a supplier's bank details is checked by phone using a known number.",
    "Write down your level on each strategy, the model edition used and the next review date.",
  ],
  faqs: [
    {
      q: "Does the Privacy Act apply to a vet clinic?",
      a: "It depends on turnover and activities. Many small clinics are exempt, but check with the OAIC test, and keep owner details safe either way.",
    },
    {
      q: "Is the Essential Eight required for veterinary practices?",
      a: "No general law requires it. An insurer, group owner or supplier may ask for it, so request the clause in writing.",
    },
    {
      q: "What do we do about an old X-ray computer?",
      a: "Record the exception, separate it from the general network, keep it away from email and web browsing, and plan its replacement.",
    },
    {
      q: "How often should we test our backups?",
      a: "Restore a real file or database copy regularly, for example each quarter, and after any major change to the system.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "OAIC: Small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/small-business" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Scamwatch: Report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/privacy-act/for/veterinary-clinics", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
