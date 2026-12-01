import type { Seo2Entry } from "@/lib/seo2/types";

const MODEL = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model";
const GUIDE = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-assessment-process-guide";
const FAQ = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model-faq";

const entry: Seo2Entry = {
  slug: "moving-from-maturity-level-one-to-two",
  label: "Level one to level two",
  title: "Essential Eight: Moving From Level One to Level Two",
  metaDescription: "What changes control by control when moving from Essential Eight maturity level one to level two, which steps are small, which are projects, and the best order.",
  h1: "Moving from Essential Eight maturity level one to level two",
  intro: [
    "Level two is not level one with the dials turned up. Comparing the two appendices of ASD's maturity model line by line, some controls barely move and others gain a dozen new requirements, most of them about logging, privileged accounts and phishing-resistant sign-in. ASD describes level two attackers as more selective in their targeting, though still conservative about the time and money they spend, rather than those who take whatever is easy.",
    "This page lists what is new at level two for each control, rates the effort in our own judgement, and suggests an order. It assumes you have already worked through the [level one checklist](/essential-eight/controls/maturity-level-one-checklist), because ASD says each level should be implemented and assessed before the next.",
  ],
  sections: [
    {
      h2: "What changes, control by control",
      body: [
        "We compared the level one and level two requirement lists in the model. The effort column is our judgement for a small office, not an ASD rating.",
      ],
      table: {
        caption: "New requirements at maturity level two compared with level one",
        head: ["Control", "New at level two", "Effort for a small office"],
        rows: [
          ["Patch applications", "Fortnightly scanning and one-month patching for other applications, beyond browsers, office suites and similar", "Low"],
          ["Patch operating systems", "No change in the version we compared", "None"],
          ["Multi-factor authentication", "MFA for all users of systems, phishing-resistant methods, central logging of MFA events", "Medium"],
          ["Restrict administrative privileges", "Revalidation every 12 months, disable after 45 days idle, jump servers, managed break glass and service account credentials, central logging", "High"],
          ["Application control", "Internet-facing servers, all locations, Microsoft's recommended blocklist, annual ruleset review, central logging", "High"],
          ["Restrict Microsoft Office macros", "Macros blocked from making Win32 API calls", "Low"],
          ["User application hardening", "Hardened browsers, Office and PDF software, blocked child processes, PowerShell and command line logging", "High"],
          ["Regular backups", "Privileged accounts, other than backup administrators, also limited to their own backups", "Low"],
        ],
      },
    },
    {
      h2: "The logging and incident requirements run through everything",
      body: [
        "Four of the eight controls at level two (multi-factor authentication, administrative privileges, application control and user application hardening) carry the same tail: event logs are protected from unauthorised modification and deletion, logs from internet-facing servers are analysed in a timely manner, security events are analysed to identify incidents, incidents are reported to the chief information security officer or a delegate and to ASD as soon as possible, and the incident response plan is enacted.",
        "A small business without a security team still needs a person who is named as the delegate, a place logs go that attackers cannot easily wipe, and a written plan. A [data breach response plan](/templates/data-breach-response-plan-template) is a start, but it has to name who reviews logs and who reports to ASD.",
      ],
    },
    {
      h2: "Where the real effort sits",
      body: [
        "Administrative privileges is the largest jump. At level two privileged access lapses after 45 days of inactivity and after 12 months unless someone revalidates it, administrative work goes through jump servers, and the credentials of break glass, local administrator and service accounts must be long, unique, unpredictable and managed. In practice that means a password manager or a local administrator password tool, a calendar of reviews and an agreed list of who holds privilege.",
        "User application hardening is the second largest. Office and PDF software must be blocked from creating child processes, and Office from creating executable content or injecting code. These are usually set by group policy or a device management tool, then tested against the line-of-business software you actually run, which is where surprises appear.",
        "Application control gets larger because it must cover all locations rather than only user profiles and temporary folders, and it must add Microsoft's recommended blocklist. Run it in audit mode for a few weeks so the allowed set reflects real work.",
      ],
    },
    {
      h2: "A sensible order",
      body: [
        "Take the cheap wins first: the extra macro rule, the fortnightly scan and one-month patch rule for other applications, and the extension of backup limits to privileged accounts. They finish quickly and shorten the assessment.",
        "Then move sign-in to phishing-resistant methods, because it makes many later controls simpler. ASD's FAQ gives the reasoning: rather than buying one-time password tokens for level one and replacing them at level two, an organisation may choose security keys or passkeys straight away.",
        "Leave logging and the three heavy controls until the foundations hold. Set up central logging first, since it feeds the privileged access, application control and hardening requirements, then work through privileged access, hardening and application control in that order.",
      ],
    },
  ],
  checklistHeading: "Preparing for level two",
  checklist: [
    "Confirm in writing that level one was assessed and every control met it.",
    "Decide whether level two is justified by the data you hold; ASD's FAQ suggests level one for many small and medium businesses.",
    "Name the person who receives security incident reports and the contact route to ASD.",
    "Choose a central log store that ordinary and administrative accounts cannot edit or delete.",
    "Move administrators and anyone who handles payments or client records to phishing-resistant sign-in.",
    "Review all privileged accounts, remove the idle ones and record the revalidation date.",
    "Move break glass, local administrator and service account passwords into a managed store.",
    "Add the extra scanning and patching cadence for other applications.",
    "Pilot hardening and application control in audit mode on one team, then roll out.",
    "Re-run your evidence collection and test the logging with a harmless event.",
  ],
  faqs: [
    { q: "Do small businesses need level two?", a: "ASD's FAQ says level one may suit small to medium enterprises and level two large ones, but the right target depends on your threat environment and the consequences of a breach. A small firm that holds health or payment data, or is a supplier to government, can reasonably choose level two." },
    { q: "Can we skip level one and aim straight for level two?", a: "ASD advises progressive implementation, because each level lets you check your work before adding more. You may adopt individual level two requirements early when that is cheaper in the long run, but the final assessment still checks every level one and level two control." },
    { q: "What is the biggest cost jump?", a: "In our reading, administrative privileges and user application hardening add the most new requirements, followed by application control. The cost is usually staff time to test and tune policies rather than licence fees." },
    { q: "Does level two require a security operations team?", a: "The model asks that events are analysed in a timely manner and incidents reported, but does not prescribe an in-house team. A managed service can carry the analysis if it covers the required logs and you can show the reports." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model, Appendix A and Appendix B", url: MODEL },
    { label: "ASD Essential Eight maturity model FAQ, targeting and staging", url: FAQ },
    { label: "ASD Essential Eight assessment process guide, maturity level two guidance", url: GUIDE },
  ],
  related: ["/essential-eight/controls", "/templates/essential-eight-self-assessment-checklist", "/templates/data-breach-response-plan-template", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
