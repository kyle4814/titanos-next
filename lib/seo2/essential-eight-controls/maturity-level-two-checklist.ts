import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";

const entry: Seo2Entry = {
  slug: "maturity-level-two-checklist",
  label: "Maturity Level Two checklist",
  title: "Essential Eight Maturity Level Two Checklist",
  metaDescription: "A plain checklist of what Essential Eight Maturity Level Two asks across all eight controls, written for small Australian businesses working from ASD's model.",
  h1: "Essential Eight Maturity Level Two: a checklist across the eight controls",
  intro: [
    "Maturity Level Two in the Australian Signals Directorate's Essential Eight is the level written for attackers who are willing to spend more time and effort than an opportunist, and it is the level the Australian Government sets as its baseline for its own agencies. For a small business it means every one of the eight controls is in place and working, with faster patching, stronger sign-in and tighter control over who can run what.",
    "This page walks through the eight controls one at a time, says what changes from level one, and finishes with a working checklist. The exact wording and timeframes live in ASD's published model, which is revised from time to time, so check the version date on ASD's page before you rely on any figure here. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "What level two means in practice",
      body: [
        "Level one asks you to stop the cheap, automated attacks. Level two assumes someone is aiming at your business specifically and is prepared to try more than one route. The model responds in three ways: it widens the set of systems each control covers, it shortens the time you have to fix problems, and it adds checking and logging so you can see whether a control is still working.",
        "You are assessed against a level only when all eight controls meet that level. Seven controls at level two and one at level one means you are at level one overall. That is why a level two plan is mostly about finding the weakest control and lifting it.",
      ],
    },
    {
      h2: "Application control, patching and macros",
      body: [
        "Application control moves from workstations alone to cover internet-facing servers as well, and the rules need to be validated at intervals so that they still match the software you really use. Patching of applications and operating systems keeps the same shape but with shorter timeframes for the systems most exposed to the internet, and vulnerability scanning becomes routine rather than occasional.",
        "For Microsoft Office, level two asks that macros in files that arrive from the internet are blocked, and that macro antivirus scanning is enabled. If nobody in your business needs macros, blocking them for everyone is the simplest way to meet this. See [configuring Microsoft Office macro settings](/essential-eight/controls/configuring-microsoft-office-macro-settings) for the settings involved.",
      ],
    },
    {
      h2: "User application hardening and administrative privileges",
      body: [
        "Hardening at level two keeps the level one browser settings, so web browsers still do not process Java from the internet or web advertisements, that Internet Explorer 11 is disabled or removed, and that hardening settings are applied to Office and PDF software and cannot be changed by users. Where the model gives a list, treat the list as the test, not the general idea.",
        "On privileges, requests for administrative access are validated when first made and again on a regular schedule, and administrators use a separate account for administrative work that cannot browse the web or read email. Accounts that have not been used for a period are disabled. The practical test is whether every admin account can be named, justified and switched off.",
      ],
    },
    {
      h2: "Multi-factor authentication and backups",
      body: [
        "Multi-factor authentication widens to cover all users of systems, not just remote or online ones, and the method must be phishing-resistant for the main services. Passkeys and hardware keys are the usual answer. Sign-in events from MFA are logged somewhere you can review them.",
        "Backups at level two add protection against a compromised user. Staff accounts should be able to read only their own backups, and administrator accounts should not be able to change or delete backups during their retention period. A restore test is not optional at this level: you need to show that a recovery works, not that a job ran.",
      ],
      bullets: [
        "Level one asks that backups exist and are tested once.",
        "Level two asks that access to them is restricted by account type.",
        "Level three asks that they cannot be modified or deleted at all within retention.",
      ],
    },
    {
      h2: "Evidence you will need",
      body: [
        "For each of the eight controls, keep one page that states the requirement, how you meet it, who owns it and the date you last checked. Screenshots of settings, exports of device lists and update logs, and dated restore test records are all acceptable as supporting material. See how ASD's guide describes [assessing evidence](/essential-eight/controls/how-asd-assesses-essential-eight-evidence) before you compile it.",
      ],
    },
  ],
  checklistHeading: "Maturity Level Two checklist",
  checklist: [
    "Confirm level one is fully met on all eight controls, using the [level one checklist](/essential-eight/controls/maturity-level-one-checklist).",
    "Extend application control to internet-facing servers and review the rules on a set schedule.",
    "Check each patching timeframe in the current model and compare it with your actual update log.",
    "Block Office macros from the internet and enable macro antivirus scanning.",
    "Apply the browser, Office and PDF hardening settings and lock them against user changes.",
    "Give every administrator a separate account for admin work, with no web or email access.",
    "Validate each administrative request on approval and review the list on a regular schedule.",
    "Move sign-in for all users to phishing-resistant MFA and log the MFA events.",
    "Restrict backup access so staff see only their own and administrators cannot delete during retention.",
    "Run and record a restore test, then file the evidence beside each control.",
  ],
  faqs: [
    { q: "Do I need level two if I am a small private business?", a: "The Essential Eight is guidance for private businesses, not a legal requirement. Level two is a common target because it is the baseline the Australian Government sets for its own agencies, and some clients, insurers or government contracts may ask for it by name. Check what your contracts say." },
    { q: "Can I be at level two on some controls and level one on others?", a: "Yes, and many businesses are. ASD's model assigns an overall level only when every control meets it, so your overall level is set by the weakest control. Tracking each control separately shows where the next effort should go." },
    { q: "How long does moving to level two take?", a: "It depends on your starting point, how many devices you run and how much of the work your IT provider can do. A realistic plan lists each control, who owns it and a date. See the [first 90 days roadmap](/essential-eight/controls/essential-eight-first-90-days-roadmap) for a sequence." },
    { q: "Is the model the same every year?", a: "No. ASD updates it from time to time, and timeframes and details can change between versions. Always read the current page and note the version date next to your assessment." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model", url: MODEL },
    { label: "ASD Essential Eight overview", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD Essential Eight assessment process guide", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/maturity-level-one-checklist", "/essential-eight/controls/moving-from-maturity-level-one-to-two", "/templates/essential-eight-self-assessment-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
