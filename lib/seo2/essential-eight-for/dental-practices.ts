import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "dental-practices",
  label: "Dental practices",
  title: "Essential Eight for Dental Practices in Australia",
  metaDescription: "A practical guide to the ASD Essential Eight for dental practices: imaging computers, practice software, patient records, Privacy Act duties and a checklist.",
  h1: "The Essential Eight for dental practices",
  intro: [
    "A dental practice should aim for Essential Eight maturity level one on every strategy, with special attention to the imaging computers and the practice software, because those are the two places where dental clinics most often fall behind. The Essential Eight is the Australian Signals Directorate's (ASD) set of eight mitigation strategies, and level one is written against opportunistic attackers.",
    "Dentists are health service providers under the Privacy Act, so the small business exemption does not protect a practice that holds patient health information. This page covers the equipment and routines of a dental surgery, the rules that sit beside the Essential Eight, and a checklist you can work through in order.",
  ],
  sections: [
    {
      h2: "What a dental surgery holds",
      body: [
        "Beyond names, addresses and Medicare or health fund details, a practice keeps clinical charts, treatment plans, radiographs, intraoral photographs, scan files for crowns and aligners, medical history forms and recall lists for people who have not visited in months. Many patients are children, so a record can stay relevant for decades.",
        "That information lives in more places than a general office would expect: the practice management database, a separate imaging server, the computers attached to each X-ray unit or scanner, a claiming terminal, a phone used for photos and an email inbox full of quotes and referral letters. Every one of those is part of your attack surface, and the Essential Eight only protects what you have listed.",
      ],
    },
    {
      h2: "The legal baseline beside the Essential Eight",
      body: [
        "Section 6D(4)(b) of the Privacy Act 1988 removes the small business exemption for any operator that provides a health service and holds health information, and section 6FB defines a health service broadly enough to include treating or diagnosing an individual's illness, disability or injury. APP 11.1 then requires reasonable steps to protect that information from misuse, interference, loss and unauthorised access, modification or disclosure.",
        "If a suspected eligible data breach arises, you must carry out a reasonable and expeditious assessment and take reasonable steps to finish it within 30 days (section 26WH). When a lab or imaging service sits outside Australia, APP 8.1 asks you to take reasonable steps before disclosing patient information to it, so check where case files go.",
        "The Dental Board of Australia, regulated through Ahpra, says its Code of conduct is the key document for dental practitioners, including on dental records, which it calls health records. Practices owned by a group with annual turnover above AU$3 million that pays a ransomware demand may also have to report the payment to the designated Commonwealth body within 72 hours under section 27 of the Cyber Security Act 2024 and its 2025 rules.",
      ],
    },
    {
      h2: "The imaging computer problem",
      body: [
        "X-ray sensors, panoramic units and scanners often depend on a driver that only works with an older version of Windows. Practices keep the old machine running and it quietly becomes the weakest computer in the building. Level one expects operating systems that are no longer supported to be replaced.",
        "Where the vendor will not support a newer system yet, ASD allows a documented exception provided you keep its scope small. Put the machine on its own network segment, remove web browsing and email from it, allow only the imaging software to run, disable macros, and write down who owns the replacement date. Ask the vendor for a supported version in writing.",
      ],
    },
    {
      h2: "Maturity level one for a dental practice",
      body: [
        "Level one asks for each of the following. The dental detail is what makes them practical.",
      ],
      bullets: [
        "**Multi-factor authentication** on email, cloud practice software, the imaging portal and any remote access used by the practice owner or the IT provider.",
        "**Patching** of the practice software server, browsers and PDF readers within the ASD timeframes, with unsupported software removed.",
        "**Application control** on reception and surgery computers so only approved software runs, which also limits damage from a fake invoice attachment.",
        "**Macro and application hardening** for any recall spreadsheets, so macros from the internet stay blocked.",
        "**Administrator separation.** The principal dentist should not use an administrator login for everyday charting.",
        "**Backups** that include the imaging store, which is usually the largest and most neglected dataset, with one copy outside the practice's reach and a test restore.",
      ],
    },
    {
      h2: "Associates, contractors and shared systems",
      body: [
        "Many surgeries have associate dentists, hygienists and locums who work under different arrangements. Settle in writing who owns the practice systems, who may install software, and who is responsible when a personal laptop or phone is used for patient photos. Remove access the day an arrangement ends.",
      ],
    },
  ],
  checklistHeading: "Dental practice Essential Eight checklist",
  checklist: [
    "Draw a simple map of every device and service that touches patient data, including X-ray units, scanners, phones and the claiming terminal.",
    "Turn on multi-factor authentication for email, practice software, imaging portals and remote support tools.",
    "Replace unsupported operating systems, or isolate any imaging computer that cannot be replaced yet and record the exception with a review date.",
    "Set automatic updates for browsers, PDF readers and office software on every reception and surgery computer.",
    "Apply application control so only the practice's approved programs can run.",
    "Create a separate administrator account for the principal or IT provider and keep it out of email and browsing.",
    "Back up the practice database and the imaging store, keep one copy that staff accounts cannot delete, and restore a sample file each quarter.",
    "Agree in writing how associates and locums handle patient photos, personal devices and logins, and remove access at departure.",
    "Ask each overseas lab or cloud imaging supplier where case files are stored and under what terms.",
    "Write a short breach plan and record your level on each strategy.",
  ],
  faqs: [
    {
      q: "Is a solo dentist exempt from the Privacy Act because of low turnover?",
      a: "No. A practice that provides a health service and holds health information is not a small business operator under section 6D(4)(b), so the Australian Privacy Principles apply.",
    },
    {
      q: "What should we do about an old computer attached to an X-ray unit?",
      a: "Ask the vendor for a supported version, and until it arrives isolate the machine, remove email and web browsing, restrict what can run and document the exception with a review date.",
    },
    {
      q: "Does the Dental Board require the Essential Eight?",
      a: "No. The Board's Code of conduct covers health records and professional duties, and the Privacy Act sets the legal baseline. The Essential Eight is a practical yardstick for reasonable steps.",
    },
    {
      q: "Do we need level two?",
      a: "Level one is the sensible start for most surgeries. A large group, or a practice a contract or insurer pressures to go further, should consider level two and record the reason.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "Privacy Act 1988, sections 6D, 6FB, 26WH and APPs 8 and 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Dental Board of Australia: Dental records", url: "https://www.dentalboard.gov.au/Codes-Guidelines/Dental-records" },
    { label: "Dental Board of Australia: Code of conduct", url: "https://www.dentalboard.gov.au/Codes-Guidelines/Policies-Codes-Guidelines/Code-of-conduct.aspx" },
    { label: "Cyber Security Act 2024, section 27 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00098/latest/text" },
    { label: "Cyber Security (Ransomware Payment Reporting) Rules 2025 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2025L00278/latest/text" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC: APP 8, cross-border disclosure", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/privacy-care", "/industries/medical-and-allied-health", "/essential-eight/for/medical-practices", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
