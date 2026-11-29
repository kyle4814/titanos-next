import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "one-off-audit-vs-monthly-monitoring",
  label: "One-off audit or monthly monitoring",
  title: "One-Off Audit or Monthly Monitoring for Compliance?",
  metaDescription: "A one-off privacy and security audit gives you a dated baseline, monthly monitoring catches what changes after it. See what each covers, misses and costs.",
  h1: "One-off audit or monthly monitoring: which does your business need?",
  intro: [
    "A one-off audit tells you where you stand on a given day and what to fix. Monthly monitoring tells you when something changes after that day. Most small businesses need the audit first, because monitoring a mess only produces a regular list of the same problems. After the fixes, a light recurring check keeps the baseline from drifting.",
    "Neither replaces the other, and neither replaces the work of fixing what they find. This page compares what each covers, what the law and ASD guidance say about keeping things current, and how to choose. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What the law and ASD say about staying current",
      body: [
        "Several obligations are about keeping pace, not one-time effort. Australian Privacy Principle 1.3 asks for a policy that is up to date, and APP 11.2 requires reasonable steps to destroy or de-identify personal information when you no longer need it. Under the notifiable data breaches scheme, an entity that suspects an eligible data breach must make a reasonable and expeditious assessment, with all reasonable steps taken to finish within 30 days (section 26WH). None of that can be met by a document written once and filed.",
        "ASD's Essential Eight maturity model works the same way. At Maturity Level One it expects an automated method of asset discovery at least fortnightly, a vulnerability scanner used at least daily for online services, and patches for online services applied within 48 hours when a vulnerability is critical or has a working exploit, and within two weeks otherwise. Its own key actions tell organisations to review and update controls regularly. A single audit cannot show you are meeting a timing requirement next month.",
      ],
    },
    {
      h2: "What each option covers",
      body: ["The monitoring described here is the external kind, based on public information. It does not look inside your network."],
      table: {
        caption: "One-off compliance audit compared with monthly external monitoring",
        head: ["Question", "One-off audit", "Monthly monitoring"],
        rows: [
          ["What you get", "A dated baseline of policy wording, data flows and controls, with a fix list.", "A short monthly note on what changed since the last check."],
          ["Depth", "Can include internal review of settings, suppliers and practices.", "External only, so it sees what an outsider can see, not your internal controls."],
          ["Best at finding", "Gaps between what you say and what you do.", "Newly visible services, certificate changes and newly published software flaws."],
          ["Limits", "Out of date as soon as a tool or process changes.", "Cannot confirm internal practices such as who has admin rights or whether backups restore."],
          ["Cost shape", "One fee for a defined piece of work.", "A small monthly fee, which Titanos Monitor sets at AU$149 a month with cancellation any time."],
          ["Good fit", "Before a tender, a contract, a breach response or a change in turnover.", "After the fixes, to hold the line between reviews."],
        ],
      },
    },
    {
      h2: "Events that should trigger a fresh look",
      body: ["Monitoring watches the calendar. These events do not follow it, so treat each one as a reason to re-audit part of the business."],
      bullets: [
        "A new booking, payment, marketing or practice management tool, or a change of supplier.",
        "A move into health services or holding health information, which can remove the small business exemption under section 6D(4)(b).",
        "Turnover nearing AU$3 million, since one completed year above it ends the exemption for good.",
        "A client, insurer or tender asking for evidence of controls.",
        "A staff change that affects who holds administrator access.",
        "The 10 December 2026 commencement of the automated decision-making transparency rule, if you use software to make decisions about people.",
      ],
    },
    {
      h2: "How to sequence them",
      body: [
        "Start with the audit, because it tells you what monitoring should watch. Our [free scan](/scan) is the lightest first step for email and domain settings, and a [free privacy policy audit](/free-audit) compares your wording with your site. A fuller review gives you the baseline and the list of fixes.",
        "Add [Titanos Monitor](/monitor) once the first round of fixes is done. It reads public information and touches nothing of yours, and the monthly email says plainly when nothing has changed. It does not replace an internal review of practices, so keep a yearly or change-triggered review as well. Online stores can use [Privacy Care](/privacy-care), which updates the policy when the store's apps change.",
      ],
    },
  ],
  checklistHeading: "How to decide and set it up",
  checklist: [
    "List the tools, suppliers and websites that touch personal information today.",
    "Commission or run a baseline audit and date it.",
    "Rank the findings by what could expose personal information soonest, and fix those first.",
    "Name an owner for each fix and a date, and record completion.",
    "Decide what you want watched between reviews: domain and email settings, certificates, software versions.",
    "Start monthly monitoring only after the first fixes, so each note shows real change.",
    "Write down the events that trigger a fresh review, including new tools and turnover milestones.",
    "Diarise a full review once a year and before 10 December 2026.",
    "Keep every report and decision in one folder you can hand to a client, insurer or the OAIC.",
  ],
  faqs: [
    {
      q: "Is monthly monitoring enough on its own?",
      a: "No. External monitoring sees what a stranger can see. It cannot tell you whether staff use multi-factor authentication, whether backups restore, or whether your policy matches your practice. Those need an internal review.",
    },
    {
      q: "Can I skip the audit and just monitor?",
      a: "You can, but you will be monitoring against no baseline. An audit first makes each monthly note meaningful because it shows what changed from a known starting point.",
    },
    {
      q: "How often should a full audit be repeated?",
      a: "There is no legal interval. A yearly review plus a fresh look at each trigger event is a common rhythm. ASD advises reviewing and updating controls regularly as threats change.",
    },
    {
      q: "Does monitoring help with the data breach scheme?",
      a: "It can show exposure that raises breach risk, such as a certificate change or a newly visible service. It does not detect a breach inside your systems, so you still need a plan under the scheme. Our guide on [Essential Eight for small business](/guides/essential-eight-small-business) covers internal controls.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988: APPs 1 and 11, and sections 6D and 26WH (legislation.gov.au)", url: ACT },
    { label: "ASD: Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: Essential Eight maturity model FAQ", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model-faq" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/monitor", "/scan", "/compare/managed-service-provider-vs-compliance-specialist", "/compare/small-business-exemption-vs-app-entity", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
