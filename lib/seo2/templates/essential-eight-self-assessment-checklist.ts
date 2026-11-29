import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "essential-eight-self-assessment-checklist",
  label: "Essential Eight self-assessment checklist",
  title: "Essential Eight Self-Assessment Checklist (Maturity Level 1)",
  metaDescription: "A working checklist to self-assess your business against the ASD Essential Eight at Maturity Level One, with the test for each strategy and evidence to keep.",
  h1: "An Essential Eight self-assessment checklist for Australian small business",
  intro: [
    "You can self-assess against the Essential Eight in an afternoon: take each of the eight strategies, ask the Maturity Level One question for it, record yes, no or partly, and keep one piece of evidence beside the answer. The Australian Signals Directorate (ASD) publishes the maturity model, and it states that there is no requirement for an organisation to have its implementation certified by an independent party.",
    "This page turns the Maturity Level One requirements into plain test questions. It is a way to find gaps, not a formal assessment, and it does not replace the ASD text. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What the model is and what a self-assessment can show",
      body: [
        "The Essential Eight is a set of eight mitigation strategies from ASD, with four maturity levels from Zero to Three. ASD's page for the model was last reviewed on 27 November 2023 and links the November 2023 version, so check it for anything newer before you rely on a specific timeframe. Level One is aimed at attackers using widely available methods who are looking for any victim, such as an unpatched online service or a reused password. Level Two assumes a modest step up in effort, including targeted phishing.",
        "A self-assessment shows where you stand and what to fix first. It does not prove compliance to a client, insurer or government buyer, who may ask for an independent assessment if a contract or policy requires one. The model also notes that documented, approved exceptions with compensating controls do not stop you being assessed as meeting a level.",
        "The Privacy Act does not name the Essential Eight. APP 11.1 requires reasonable steps to protect personal information, and APP 11.3 says those steps include technical and organisational measures, so a documented Level One position is useful evidence of reasonable steps for any business bound by the Act.",
      ],
    },
    {
      h2: "The eight strategies as test questions",
      body: [
        "Answer each row for the systems that hold your business and customer data. Keep one screenshot, report or policy extract as the evidence, with the date.",
      ],
      table: {
        caption: "Maturity Level One test questions for each Essential Eight strategy",
        head: ["Strategy", "Test question at Maturity Level One", "Evidence to keep"],
        rows: [
          ["Patch applications", "Are critical fixes for online services applied within 48 hours, other fixes for online services and for office software, browsers, email clients and PDF readers within two weeks, and unsupported software removed?", "Vulnerability scanner report or update log with dates"],
          ["Patch operating systems", "Are internet-facing servers and network devices patched within 48 hours for critical fixes and two weeks otherwise, and workstations within one month, with unsupported systems replaced?", "Update compliance report from your management tool"],
          ["Multi-factor authentication", "Is MFA required on online services holding sensitive data, including third-party ones such as email, accounting and customer systems?", "Admin console screenshot showing MFA enforced"],
          ["Restrict administrative privileges", "Do administrators have a separate account used only for admin tasks, blocked from email and web browsing, and is admin access validated when first requested?", "List of admin accounts and who approved each"],
          ["Application control", "Is application control on workstations, limiting executables, scripts and installers to an approved set, including user profile and temporary folders?", "Policy export from your endpoint tool"],
          ["Restrict Microsoft Office macros", "Are macros disabled for users with no business need, blocked in files from the internet, scanned, and locked so users cannot change the setting?", "Group policy or Intune settings export"],
          ["User application hardening", "Do browsers refuse Java and web advertisements from the internet, with Internet Explorer 11 removed and settings locked?", "Browser policy export"],
          ["Regular backups", "Are data, applications and settings backed up, restored to a common point in time as part of tested exercises, and protected so ordinary users cannot change or delete backups?", "Last restore test record with date and result"],
        ],
      },
    },
    {
      h2: "Scoring, exceptions and what to fix first",
      body: [
        "Score a strategy as met only when every requirement in its Level One list is true across the whole scope. Partly met is a gap, and a staff laptop that skips updates counts. Record each gap with an owner, a date and, if you accept the risk for now, a written exception with the compensating control.",
        "Fix order matters more than perfection. For a small office, multi-factor authentication, patching and tested backups reduce the most common risks, which is why ASD's small business handbook leads with them. Application control and macro settings usually take longer because they need a policy decision about which software people may run.",
      ],
    },
    {
      h2: "How often to repeat it",
      body: [
        "Repeat the assessment at least every year and after a change such as a new cloud service, a new office or a staff member leaving with admin rights. Keep each completed sheet. A dated series shows direction of travel, which a buyer or insurer can read in a minute.",
      ],
    },
  ],
  checklistHeading: "Self-assessment steps",
  checklist: [
    "Write down your scope: the devices, servers, cloud services and people that touch customer or business data.",
    "Open the ASD maturity model and confirm which version is current before you start.",
    "Run the eight test questions for each scope item and mark met, partly met or not met.",
    "Attach one dated piece of evidence to every answer, such as a report, screenshot or policy export.",
    "List every gap with an owner, a target date and a rough effort of hours or dollars.",
    "Document any accepted exception with its compensating control and who approved it.",
    "Fix multi-factor authentication, patching and a tested restore first, then application control and macros.",
    "Re-test each fixed item and update the sheet, then store it where a client or insurer can be shown it.",
    "Book the next review for twelve months out and after any major system change.",
  ],
  faqs: [
    {
      q: "Is the Essential Eight mandatory for private businesses?",
      a: "Not under the Privacy Act. ASD's maturity model says independent assessment may be needed where a government direction, a regulator or a contract requires it, so a customer or tender can still ask for it.",
    },
    {
      q: "Which maturity level should a small business aim for?",
      a: "Most small offices start with Level One and move to Level Two as clients, insurers or tenders ask. ASD suggests choosing a target by thinking about how attractive you are to attackers and how much you depend on your data and systems.",
    },
    {
      q: "Can I assess myself, or do I need an assessor?",
      a: "You can assess yourself, and the model does not require certification. An independent assessor adds credibility when a third party asks for it, and a prior self-assessment makes that review quicker.",
    },
    {
      q: "Does meeting Level One make my business secure?",
      a: "No. ASD says the Essential Eight will not mitigate every threat, and points to its wider mitigation strategies and the Information Security Manual for additional measures where your environment warrants them.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model (cyber.gov.au)", url: MODEL },
    { label: "ASD: Small business cyber security handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "Privacy Act 1988, Schedule 1, APP 11 security of personal information (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: APP guidelines, Chapter 11, APP 11 security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/offers/privacy-essential-eight-pack", "/essential-eight/for/accounting-practices", "/scan", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
