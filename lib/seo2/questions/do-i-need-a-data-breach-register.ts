import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "do-i-need-a-data-breach-register",
  label: "Do I need a data breach register?",
  title: "Do I Need a Data Breach Register in Australia?",
  metaDescription: "Australian law does not name a breach register, but the OAIC expects you to record incidents. Why a simple log protects you, and the minimum fields to keep.",
  h1: "Do I need a data breach register?",
  intro: [
    "Not by name. Part IIIC of the Privacy Act 1988 does not say you must keep a register of data breaches, and a business that has had no incident is not breaking any rule by having no log. In practice you should keep one anyway. The Office of the Australian Information Commissioner (OAIC) tells organisations to have a plan for recording data breach incidents, including those that are never escalated, so that they have documentation showing how they met their regulatory requirements.",
    "A register is a spreadsheet or a short form with one row per incident, from a misdirected email to a lost phone. It is the evidence behind every judgement call you make in the first 30 days, and it is the first thing a regulator, insurer or client asks to see after an event. This page explains why the log matters even when no notice is sent, what the minimum fields are, and how long to keep it.",
  ],
  sections: [
    {
      h2: "What the law requires and what it leaves to you",
      body: [
        "The notifiable data breach scheme requires an entity that suspects an eligible data breach to take all reasonable steps to complete an assessment within 30 days of becoming aware of the grounds, and to notify the OAIC and affected people as soon as practicable once it believes serious harm is likely. It does not prescribe a record format. What it does require is that your assessment be reasonable and expeditious, and you can only show that if there is a record of what you looked at and when.",
        "Other regimes are more explicit. Article 33(5) of the European Union's General Data Protection Regulation requires a controller to document any personal data breach, including the facts, its effects and the remedial action taken, so the supervisory authority can verify compliance. If you serve European customers, that duty may apply to you as well. Our register design below covers both.",
      ],
    },
    {
      h2: "Why keep one when nothing is notifiable",
      body: [
        "Most incidents will turn out not to be eligible data breaches, and the register is what proves that call was sound. Section 26WF of the Act removes a breach from the scheme if you take remedial action before serious harm results and a reasonable person would then conclude serious harm is no longer likely. If you recalled an email and the recipient confirmed deletion, the register holds the confirmation. Without it, you are asking a regulator to take your word.",
        "It also supports your APP 11 duty to take reasonable steps to protect personal information. Patterns show up in a log that no single incident reveals: the same staff member misdirecting emails, the same laptop model going missing, the same supplier failing. The OAIC notes that records of breaches and suspected breaches help you manage them and identify risks that make a breach more likely. Insurers often ask for incident history on a proposal form, and a clean, dated log answers that honestly in minutes.",
      ],
    },
    {
      h2: "The minimum fields",
      body: [
        "Keep it short enough that people will use it. One row per incident, with these columns: a reference number; the date and time the incident happened, if known; the date and time you became aware, because the 30 days run from that point; who reported it; a plain description; the systems and kinds of personal information involved; the approximate number of people affected; the containment steps and the time each was done; the assessment decision (not eligible, eligible, or still assessing) with a two-line reason; whether the OAIC and individuals were notified and when; and the lessons and the fix, with an owner and a due date.",
        "Store it somewhere restricted, because the register itself describes weaknesses. Do not put the affected people's details in it beyond what you need. A reference to the case file is enough.",
      ],
      table: {
        caption: "A minimal breach register, one row per incident",
        head: ["Column", "Why it is there"],
        rows: [
          ["Date aware", "Starts the 30-day assessment clock"],
          ["Description and data types", "Shows what the serious harm test was applied to"],
          ["Containment steps with times", "Evidence for remedial action under section 26WF"],
          ["Assessment decision and reason", "Shows the assessment was reasonable and expeditious"],
          ["Notifications and dates", "Proves the as soon as practicable duty was met"],
          ["Fix, owner and due date", "Turns an incident into a control improvement"],
        ],
      },
    },
    {
      h2: "How long to keep it",
      body: [
        "The Act sets no retention period for a breach log. A sensible rule is to keep it for as long as you keep the underlying client records, and at least for as long as a complaint or claim could arise, then review. Keep the register with your data breach response plan and test the plan once a year with a simple scenario, such as a lost phone.",
      ],
    },
  ],
  checklistHeading: "Setting up a register in under an hour",
  checklist: [
    "Create one restricted file or form, owned by a named person, with the columns listed above.",
    "Tell every staff member that a suspected breach goes into the log the same day, however small.",
    "Log near misses too, such as an email recalled before it was opened.",
    "Record the time you became aware, and set a calendar reminder for day 20 of the assessment.",
    "Write the reason for each assessment decision in two or three plain sentences.",
    "Attach or reference the evidence: the recall confirmation, the screenshot, the audit log extract.",
    "Review the log each quarter for repeat causes, and assign one fix per cause.",
    "Share the log with your insurer or advisers only through a secure channel.",
    "Rehearse the response plan once a year and update the register layout from what you learn.",
  ],
  faqs: [
    {
      q: "Is a data breach register mandatory in Australia?",
      a: "The Privacy Act does not name one. The OAIC does expect a response plan that records incidents, including ones that stay inside the business, so a register is the simplest way to meet that expectation.",
    },
    {
      q: "Should I log an incident that is not an eligible data breach?",
      a: "Yes. A logged incident with a documented reason for not notifying is much stronger than no record. Regulators and insurers can see you made a considered decision.",
    },
    {
      q: "Does the register itself hold personal information?",
      a: "It can, so keep descriptions minimal, point to a restricted case file for detail and limit who can open the log.",
    },
    {
      q: "Who should own the register?",
      a: "One named person, usually the privacy contact or the owner of a small business, with a deputy. The OAIC suggests a dedicated role or senior managers who decide when to escalate.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: Data breach preparation and response", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
    { label: "OAIC: Quick reference guide for responding to data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/quick-reference-guide-for-responding-to-data-breaches" },
    { label: "EU General Data Protection Regulation, Article 33 (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
  ],
  related: ["/questions/what-is-a-notifiable-data-breach", "/questions/how-long-to-keep-customer-records-australia", "/data-breach/email-sent-to-the-wrong-person", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
