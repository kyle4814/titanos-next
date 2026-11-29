import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "medical-practices",
  label: "Medical practices",
  title: "Essential Eight for Medical and General Practices",
  metaDescription: "How the ASD Essential Eight applies to a medical or GP practice, tied to the Privacy Act, the My Health Records Rules 2026, a clinic checklist and sources.",
  h1: "The Essential Eight for medical and general practices",
  intro: [
    "A medical practice should reach Essential Eight maturity level one on all eight strategies, then use the My Health Records Rules and its patient mix to decide whether to go further. The Essential Eight is the Australian Signals Directorate's (ASD) list of eight mitigation strategies. Level one covers the attacker who tries stolen passwords and unpatched software first.",
    "Health practices cannot treat the Privacy Act as optional. A business that provides a health service and holds health information is not a small business operator under section 6D(4)(b), so the Australian Privacy Principles apply however low the turnover is. This page connects the eight strategies to the duties a clinic already carries.",
  ],
  sections: [
    {
      h2: "What makes a clinic a different target",
      body: [
        "A clinic holds identity details, diagnoses, medication lists, referral letters, pathology and imaging results, and the notes that explain why a patient is being treated. That mix is hard to replace and can embarrass a patient for years, so ransomware crews and credential thieves find it worth the effort.",
        "The working day adds its own weaknesses. Consulting room computers are often left logged in and shared between GPs, nurses and locums. The front desk opens attachments all day, and clinical software may sit on an older server nobody wants to touch. A locked appointment book and a locked clinical record stop care on the same morning, which is why backups and recovery matter more here than in most small offices.",
      ],
    },
    {
      h2: "The duties that already apply to the practice",
      body: [
        "APP 11.1 requires reasonable steps to protect personal information from misuse, interference, loss and unauthorised access, modification or disclosure. The notifiable data breaches scheme asks you to assess a suspected eligible data breach within 30 days (section 26WH) and notify when serious harm is likely.",
        "Practices that use My Health Record carry extra duties. Section 75 of the My Health Records Act 2012 requires a registered healthcare provider organisation to notify the System Operator and the Information Commissioner as soon as practicable after it becomes aware of a data breach or event that compromises, or may compromise, the system. It is a civil penalty provision at 1,500 penalty units. Section 27 of the Healthcare Identifiers Act 2010 requires reasonable steps to protect healthcare identifiers from misuse, loss and unauthorised access.",
        "Patient records may also fall under state law: the Health Records Act 2001 (Victoria), the Health Records and Information Privacy Act 2002 (NSW) and the Health Records (Privacy and Access) Act 1997 (ACT). Check which applies to each site.",
      ],
    },
    {
      h2: "Rule 21 of the My Health Records Rules 2026, read against the eight",
      body: [
        "The My Health Records Rules 2026 commenced on 1 April 2026. Rule 21 requires a healthcare provider organisation to hold a written security and access policy that can be audited, covering user accounts, training before access and annually, backups, encryption and review. The rule never mentions the Essential Eight, so this table is our reading of the closest match, not a legal equivalence.",
      ],
      table: {
        caption: "Closest Essential Eight strategy for each rule 21 requirement",
        head: ["Rule 21 requirement", "Closest Essential Eight strategy"],
        rows: [
          ["Restrict access to users who need it for their duties (21(4)(a))", "Restrict administrative privileges"],
          ["Unique user identity, with passwords or an equivalent mechanism (21(4)(b) and (c))", "Multi-factor authentication"],
          ["Regular system maintenance (21(2)(d)(ii))", "Patch applications and patch operating systems"],
          ["Data protection, including encryption and regular back-up (21(2)(d)(iii))", "Regular backups"],
          ["Deactivate leavers and suspend compromised accounts (21(4)(d) and (e))", "Restrict administrative privileges and multi-factor authentication"],
        ],
      },
    },
    {
      h2: "Applying maturity level one in a clinic",
      body: [
        "Level one requires multi-factor authentication for online services holding sensitive data, so start with the clinical system, email, the patient portal and any remote access. Patch internet-facing software within 48 hours when a vulnerability is critical or exploited, otherwise within two weeks, and workstations within one month. Operating systems that are out of support must be replaced.",
      ],
      bullets: [
        "**Consulting rooms and front desk.** Individual logins, short screen locks and no shared practitioner accounts. Application control keeps unapproved installers from running on reception machines.",
        "**Clinical and medical devices.** If a device or its software cannot be patched or replaced yet, document the exception with a compensating control such as network separation, and set a review date. ASD allows documented exceptions.",
        "**Administrator accounts.** The practice manager and the IT provider use a separate administrator login that never reads email or browses the web.",
        "**Backups.** Back up the clinical database, scanned documents and settings, keep a copy staff accounts cannot alter, and time a real restore.",
      ],
    },
    {
      h2: "When to aim for level two",
      body: [
        "ASD ties the target level to how desirable you are to attackers and what a compromise costs your patients. A multi-site group, a practice running specialist clinics or one that stores sensitive categories of care has a stronger case for level two, which adds phishing-resistant multi-factor authentication, central logging of authentication and privileged events, and stricter limits on who can touch backups. Document the decision and review it each year.",
      ],
    },
  ],
  checklistHeading: "Medical practice Essential Eight checklist",
  checklist: [
    "List every system holding patient data: clinical software, email, imaging and pathology links, messaging, backups and each workstation and phone.",
    "Turn on multi-factor authentication for email, the clinical system, the patient portal and remote access, preferring an authenticator app or key over text messages.",
    "Give every doctor, nurse, locum and receptionist a personal login and remove leavers on their last day.",
    "Write or update the My Health Record security and access policy, and train each user before access and again each year.",
    "Move administrator work to separate accounts that never handle email or web browsing.",
    "Switch on automatic updates, replace unsupported operating systems and record any device that cannot be patched with its compensating control.",
    "Block macros in files from the internet and apply application control on reception and consulting machines.",
    "Back up the clinical database, keep an offline or immutable copy and restore a test file each quarter.",
    "Write a one page breach plan naming who assesses, who calls the IT provider and who notifies the Information Commissioner and System Operator.",
    "Record your maturity level on each strategy and set a review date.",
  ],
  faqs: [
    {
      q: "Does a small medical practice have to follow the Privacy Act?",
      a: "Yes. A business that provides a health service and holds health information is outside the small business exemption under section 6D(4)(b), whatever its turnover.",
    },
    {
      q: "Is the Essential Eight compulsory for GP clinics?",
      a: "No law names it for private clinics. Rule 21 of the My Health Records Rules 2026 asks for a written security and access policy that covers similar ground, and a contract, accreditation body or insurer may ask for more.",
    },
    {
      q: "Who must we tell if the clinical system is breached?",
      a: "Assess under the notifiable data breaches scheme and, if you are registered for My Health Record and the event may compromise that system, notify the System Operator and the Information Commissioner as soon as practicable under section 75.",
    },
    {
      q: "Can our IT provider do all of this?",
      a: "They can do the technical work, but the practice stays responsible for reasonable steps under APP 11. Ask them for a written statement of your level on each strategy.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "My Health Records Rules 2026, rule 21 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2026L00392/latest/text" },
    { label: "My Health Records Act 2012, section 75 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2012A00063/latest/text" },
    { label: "Healthcare Identifiers Act 2010, section 27 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2010A00072/latest/text" },
    { label: "Privacy Act 1988, sections 6D, 6FB, 26WH and APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Australian Digital Health Agency: Cyber security for healthcare providers", url: "https://www.digitalhealth.gov.au/healthcare-providers/cyber-security" },
    { label: "Health Records (Privacy and Access) Act 1997 (ACT)", url: "https://www.legislation.act.gov.au/a/1997-125" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/privacy-care", "/industries/medical-and-allied-health", "/privacy-act/for/physiotherapy-clinics", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
