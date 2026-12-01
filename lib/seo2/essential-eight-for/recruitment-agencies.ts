import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "recruitment-agencies",
  label: "Recruitment agencies",
  title: "Essential Eight for Recruitment Agencies",
  metaDescription: "What the ASD Essential Eight means for a recruitment agency: candidate databases, ID documents, payroll, client expectations, threats and a numbered checklist.",
  h1: "The Essential Eight for recruitment agencies",
  intro: [
    "A recruitment agency should work towards maturity level one on all eight Essential Eight strategies, because its candidate and client data is exactly what identity thieves and fraudsters want. The Essential Eight is the Australian Signals Directorate's (ASD) list of eight mitigation strategies, and level one is aimed at attackers who use stolen passwords and unpatched software.",
    "An agency holds CVs, contact details, referee notes, identity documents for right to work checks and, for temporary staff, bank and tax details. This page covers the systems involved, the threats, what clients may ask and the first steps. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Where candidate data lives",
      body: [
        "Most agencies run an applicant tracking system or CRM, a job board integration, email, a phone system with call recordings, a timesheet and payroll platform for temporary workers, and shared drives holding contracts and identity scans. Consultants also export lists to spreadsheets, which then travel by email and sit on laptops.",
        "Those exports are the quiet risk. A single spreadsheet of candidates on a lost laptop can matter as much as a breach of the main database.",
      ],
    },
    {
      h2: "Threats that fit recruitment",
      body: [
        "Fraudsters pose as employers to collect identity documents, send fake job applications with malicious attachments to consultants, and take over a consultant's mailbox to redirect timesheet payments. Because your staff open attachments from strangers as part of the job, macro and application controls matter more here than in many offices.",
        "Scamwatch publishes information on job scams and payment redirection that you can use for training and for warning candidates.",
      ],
    },
    {
      h2: "Duties and what clients may ask",
      body: [
        "If the Privacy Act applies to your agency, Australian Privacy Principle 11 requires reasonable steps to protect personal information, and the notifiable data breaches scheme applies when serious harm is likely. The Office of the Australian Information Commissioner (OAIC) explains who is covered. Tax file number information has its own handling rules under the Privacy (Tax File Number) Rule, which the OAIC also explains.",
        "No general law names the Essential Eight for agencies. Corporate and government clients, however, often send supplier security questionnaires, and an agency placing people into regulated workplaces may be asked for evidence. State what you can show, record the model edition you used, and avoid claiming a level you have not checked.",
      ],
    },
    {
      h2: "Level one for a consultant floor",
      body: [
        "This page follows the November 2023 edition of the maturity model, the edition on ASD's page when we checked. Look for a newer edition before you commit to a target.",
      ],
      bullets: [
        "**Multi-factor authentication.** Required for the applicant tracking system, email, payroll and remote access.",
        "**Macros and attachments.** Block macros from the internet, and open unknown CVs in a protected or preview mode.",
        "**Exports.** Limit who can export candidate lists, log it and keep exports off personal devices.",
        "**Leavers.** Consultants who move to a competitor are a data risk, so remove access on their last day.",
        "**Backups.** Back up the tracking system and shared drives, keep an offline copy and test restoring a candidate record.",
      ],
    },
    {
      h2: "Retention and identity documents",
      body: [
        "Holding identity scans longer than needed raises the damage of any breach. Decide how long each document type stays, delete on schedule and keep scans in one controlled location rather than in inboxes.",
      ],
    },
  ],
  checklistHeading: "Recruitment agency Essential Eight checklist",
  checklist: [
    "Map where candidate data sits: tracking system, email, call recordings, payroll platform, shared drives, spreadsheets and laptops.",
    "Turn on multi-factor authentication for the tracking system, email, payroll and every remote connection.",
    "Give each consultant a personal login with access limited to their desks and close it on their final day.",
    "Restrict who can export candidate lists and keep an audit record of exports.",
    "Keep administrator rights on separate accounts held by a small number of named people.",
    "Switch on automatic updates for operating systems, browsers and PDF tools, and replace unsupported systems.",
    "Block macros from internet files and use application control on consultant machines.",
    "Back up the tracking system and drives, keep an offline copy and restore a test candidate record each quarter.",
    "Set retention periods for identity documents and delete them on schedule.",
    "Record your level on each strategy, the model edition used and the next review date, ready for client questionnaires.",
  ],
  faqs: [
    {
      q: "Do recruitment agencies need the Essential Eight?",
      a: "No general law requires it, but clients may ask for it in supplier questionnaires.",
    },
    {
      q: "Are identity documents treated differently?",
      a: "They are personal information and attract higher harm if lost, so limit how long you keep them and where they are stored.",
    },
    {
      q: "What should we tell a client who asks for our maturity level?",
      a: "Give your assessed level for each strategy, name the model edition you used and the date, and do not claim a level you have not checked.",
    },
    {
      q: "Is cloud software safe enough on its own?",
      a: "The provider secures the platform, but you control logins, exports and sharing, so those controls remain yours.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC: Tax file number guidance", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/tax-file-numbers" },
    { label: "Scamwatch: Report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/privacy-act/for/recruitment-agencies", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
