import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "accounting-practices",
  label: "Accounting practices",
  title: "Essential Eight for Accounting and Bookkeeping Firms",
  metaDescription: "What the ASD Essential Eight asks of an accounting or bookkeeping practice at maturity level one, with the real timeframes, a sector checklist and sources.",
  h1: "The Essential Eight for accounting and bookkeeping practices",
  intro: [
    "An accounting practice should aim for Essential Eight maturity level one across all eight strategies first, then decide whether the data it holds justifies level two. The Australian Signals Directorate (ASD) wrote level one against the opportunistic attacker who reuses stolen passwords and exploits unpatched software.",
    "That attacker is the realistic threat for a practice of five to fifty people. This page covers what level one asks of an accounting practice, how that changes if you run mostly cloud services, where the Privacy Act and your professional duties connect, and a checklist.",
  ],
  sections: [
    {
      h2: "Why practices are worth attacking",
      body: [
        "A practice holds its clients' complete financial picture in one place: tax file numbers, bank details, payroll and superannuation records, identity documents and the email history showing how each client pays and approves things. A message from your address asking a client to change a bank account carries weight a stranger's does not.",
        "Two attacks are common in the sector. One is credential theft, where a staff member's email or ledger login is phished or reused from another breach. The other is business email compromise, where an attacker with a mailbox reads correspondence and redirects a payment. Both are level one problems: ASD describes level one attackers as using credentials that were \"stolen, reused, brute forced or guessed\".",
      ],
    },
    {
      h2: "The model in one paragraph",
      body: [
        "The model defines four maturity levels, zero to three. Level zero means weaknesses in your overall posture, and levels one to three mitigate increasing levels of attacker tradecraft and targeting. ASD advises choosing a target level and reaching the same level across all eight strategies before moving higher. It also says independent certification is not required, although a government directive, a regulator or a contract can require an assessment. This page follows the November 2023 model on cyber.gov.au, so check for a newer release before relying on a timeframe.",
      ],
    },
    {
      h2: "What maturity level one asks, strategy by strategy",
      body: [
        "Each item paraphrases the level one requirements. Read the model for the full wording.",
      ],
      bullets: [
        "**Multi-factor authentication.** Required for online services that process, store or communicate sensitive data, including third-party ones: email, the cloud ledger, tax and payroll software, document storage and remote access.",
        "**Patch applications.** Online services you run are patched within 48 hours when a vulnerability is critical or a working exploit exists, otherwise within two weeks. Office suites, browsers, email clients, PDF software and security products also within two weeks, and unsupported versions are removed.",
        "**Patch operating systems.** Internet-facing servers and devices follow the same 48 hour and two week rule. Workstations and internal servers are patched within one month, and unsupported systems are replaced.",
        "**Application control.** On workstations, so only an approved set of executables, scripts and installers can run.",
        "**Restrict Microsoft Office macros.** Disabled for users with no business need, blocked in files from the internet and locked against user changes.",
        "**User application hardening.** Browsers do not process Java or web advertisements, and users cannot change browser security settings.",
        "**Restrict administrative privileges.** Privileged access is validated on request, administrators use a dedicated account that cannot browse the web or read email, and everyday accounts cannot log in to privileged environments.",
        "**Regular backups.** Data, applications and settings are backed up, restoration is tested, and ordinary user accounts cannot modify or delete backups.",
      ],
    },
    {
      h2: "If your practice runs mostly on cloud software",
      body: [
        "Cloud ledgers, practice management and email shift the work rather than removing it. The vendor patches the platform, so patching falls mostly on your own laptops, browsers and any router you manage, while multi-factor authentication and administrative privileges become the centre of your effort, because a stolen login is the whole attack.",
        "Backups need a deliberate decision too. A cloud service keeps data available but is not automatically a backup you control, so decide how you would recover client files if an account were locked or encrypted, and test that route. ASD's guidance on [implementing multi-factor authentication](https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication) explains which methods resist phishing.",
      ],
    },
    {
      h2: "How this connects to the Privacy Act and your professional duties",
      body: [
        "A practice holding tax file numbers is a file number recipient under section 11 of the Privacy Act 1988, and the tax file number rules apply whatever its turnover. APP 11 requires reasonable steps to protect personal information, and the Act says those include technical and organisational measures. The Act does not name the Essential Eight, but as the Government's published baseline it is a sensible yardstick for what reasonable looks like.",
        "Registered tax practitioners also owe clients confidentiality under the Tax Agent Services Act 2009 and its code of professional conduct, overseen by the Tax Practitioners Board. If client records are accessed without authority and serious harm is likely, the notifiable data breaches scheme may require notification.",
      ],
    },
    {
      h2: "Choosing level one or level two",
      body: [
        "ASD ties the choice to how likely you are to be targeted and what a compromise would cost your clients. A small practice with a typical client base can settle on level one and hold it properly. Consider level two if you hold unusually valuable data, act for clients who are themselves targets, or a contract or insurer asks for it. Document any exceptions with a compensating control and a review date.",
      ],
    },
  ],
  checklistHeading: "Accounting practice Essential Eight checklist",
  checklist: [
    "List every system that holds client data: email, ledger, tax, payroll, practice management, storage, backups and every laptop and phone.",
    "Turn on multi-factor authentication for each, starting with email and the cloud ledger, and prefer an app or hardware key over SMS codes.",
    "Give each person their own login, remove former staff the same day and review who holds administrator rights.",
    "Use a separate administrator account for system work, never for email or browsing.",
    "Set automatic updates for operating systems, browsers, office software and PDF readers, and remove anything unsupported.",
    "Block macros in files from the internet and disable them for anyone who does not need them.",
    "Use application control or a managed device policy so unapproved software cannot run on workstations.",
    "Back up client data and settings, keep a copy staff cannot delete and test a real restore.",
    "Confirm bank detail changes by phone on a number you already hold, never from the email asking for the change.",
    "Record where you stand on each strategy, note exceptions and set a date to review your target level.",
  ],
  faqs: [
    {
      q: "Are accounting practices required to meet the Essential Eight?",
      a: "There is no general legal requirement for a private practice. ASD notes that an assessment can be required by a government directive, a regulator or a contract, so check your client agreements and insurance terms.",
    },
    {
      q: "Does the Essential Eight stop business email compromise?",
      a: "It lowers the odds, mainly through multi-factor authentication and restricted privileges. It cannot stop a client's own mailbox being compromised, so keep the phone confirmation rule for payment changes.",
    },
    {
      q: "Is maturity level one enough for a practice with a few staff?",
      a: "It is the sensible starting point and covers the opportunistic attacks small practices most often face. ASD says to reach the same level on all eight strategies before moving higher.",
    },
    {
      q: "Do I need an independent assessment?",
      a: "No. ASD states there is no requirement for independent certification. Self-assess, keep your evidence and bring in an assessor only if a regulator or contract asks.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "ASD: Implementing multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
    { label: "ASD: Small business hub", url: "https://www.cyber.gov.au/small-business-hub" },
    { label: "Privacy Act 1988, sections 11 and 17 and Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Tax Practitioners Board", url: "https://www.tpb.gov.au/" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/offers/privacy-essential-eight-pack", "/privacy-act", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
