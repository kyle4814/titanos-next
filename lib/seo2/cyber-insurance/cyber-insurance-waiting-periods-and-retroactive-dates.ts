import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-waiting-periods-and-retroactive-dates",
  label: "Waiting periods and retro dates",
  title: "Cyber Insurance Waiting Periods and Retroactive Dates",
  metaDescription: "What a cyber insurance waiting period, retroactive date and claims made basis mean in Australia, and the mistakes that can leave a loss uncovered.",
  h1: "Cyber insurance waiting periods, retroactive dates and claims made cover",
  intro: [
    "Three terms in a cyber policy decide whether a loss is covered at all: the waiting period, the retroactive date and the claims made basis. They are easy to skim past, and they are the usual reason an owner who thought they were covered finds out they are not.",
    "TITANOS does not sell insurance and does not give financial product advice. This is general information, not insurance or legal advice. Your policy schedule and wording define these terms for your cover, so read them and ask your broker to explain any that are unclear.",
  ],
  sections: [
    {
      h2: "The waiting period",
      body: [
        "In cyber policies the term waiting period usually refers to business interruption. It is the time a system must be down before the insurer starts counting lost income, often stated in hours. Income lost inside the waiting period is generally not paid. Some policies also have a waiting period before cover begins on a new policy, so check both uses of the term.",
        "A longer waiting period can lower the premium but leaves you carrying more of the first loss. Compare it with how long your business could realistically survive an outage without cash coming in.",
      ],
    },
    {
      h2: "The retroactive date",
      body: [
        "The retroactive date is the earliest date from which an event can be covered. If an attacker got into your systems before that date, a loss from that intrusion may fall outside the policy, even if you only found it later. This matters because intrusions are often found weeks or months after they begin.",
        "A first-year policy may carry a retroactive date equal to the start date. A policy renewed with the same insurer often keeps the original date, while moving to a new insurer may reset it. Ask which applies to you, and ask for the date to be written on the schedule.",
      ],
    },
    {
      h2: "Claims made basis",
      body: [
        "Most cyber policies are written on a claims made basis. They respond to claims first made against you, and events first discovered, during the policy period, and you must report them within that period or any extended reporting window. A late report can mean no payment even for a real loss.",
        "The Insurance Contracts Act 1984 has provisions about claims made policies, including what happens when you notify the insurer of facts that might later give rise to a claim. Read the Act and your wording, and do not rely on a summary.",
      ],
    },
    {
      h2: "How these terms combine",
      body: [
        "Suppose an intruder is inside your email from a date before your retroactive date, and you discover it during the policy period. The insurer may argue the event began before cover did. If you also wait to report, a second argument opens. Each term is a separate test, and a claim must pass them all.",
        "That is why continuity matters. A gap between policies, or a change of insurer, can open a window in which an earlier event is no longer covered. Plan renewals with this in mind.",
      ],
    },
    {
      h2: "Questions to ask before you buy",
      body: [
        "Ask for the retroactive date in writing and what happens at renewal. Ask how long the waiting period is, in hours, and whether it applies to every cover section. Ask whether there is an extended reporting period if you cancel or do not renew, and how long it runs.",
        "Keep a simple timeline of your cover. Note each policy start date, the retroactive date, the insurer and any gap between policies, and update it at every renewal. If an incident is later traced back to an earlier date, that one page lets you and your broker see at once which policy and which terms apply, without digging through old emails.",
      ],
    },
  ],
  checklistHeading: "Check your timing terms",
  checklist: [
    "Find the retroactive date on your policy schedule.",
    "Find the waiting period for business interruption, in hours.",
    "Confirm whether cover is claims made and what the reporting rule is.",
    "Ask what happens to the retroactive date at renewal.",
    "Ask whether changing insurer resets the date.",
    "Ask about an extended reporting period.",
    "Diarise the policy end date and renewal early.",
    "Write down who must report an incident and to whom.",
    "Keep the insurer's emergency contact where you can reach it offline.",
    "Review the terms again whenever limits or insurers change.",
  ],
  faqs: [
    { q: "Is the waiting period the same as the excess?", a: "No. The excess is an amount you pay. The waiting period is a stretch of time before lost income starts to count, and the two can both apply." },
    { q: "What if I discover an old intrusion?", a: "Report it to your insurer promptly and let them assess it against the retroactive date and policy period. Do not delay while you investigate alone." },
    { q: "Does claims made mean I am covered for old policies?", a: "Usually only for what is reported within the current or extended reporting period. Your wording sets this out, so read it closely." },
    { q: "Can TITANOS check my policy?", a: "No. TITANOS does not sell insurance or give financial product advice. Ask your broker to explain the terms on your schedule." },
  ],
  sources: [
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "MoneySmart, insurance", url: "https://moneysmart.gov.au/insurance" },
    { label: "ASD, ransomware", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/first-24-hours-of-a-cyber-claim", "/cyber-insurance/ransomware-cover-and-sublimits", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
