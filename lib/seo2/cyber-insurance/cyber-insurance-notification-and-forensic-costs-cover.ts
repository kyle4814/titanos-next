import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-notification-and-forensic-costs-cover",
  label: "Breach response costs cover",
  title: "Cyber Insurance: Notification and Forensic Costs Cover",
  metaDescription: "What breach response cover usually pays for, including forensic investigation and notifying people and the OAIC, and what to check in your own wording.",
  h1: "Notification and forensic costs in a cyber policy: what is usually covered",
  intro: [
    "When a business has a data breach, the first bills are rarely a ransom or a lawsuit. They are the costs of working out what happened, deciding whether people must be told and telling them properly. Cyber policies often describe this as breach response or incident response cover, and for many small businesses it is the part they actually use.",
    "This page explains what those costs are, how they connect to the Privacy Act notification duties, and what to read in your own policy. TITANOS does not sell insurance or give financial product advice. This is general information, not insurance or legal advice, and your policy wording controls what is paid.",
  ],
  sections: [
    {
      h2: "What forensic investigation involves",
      body: [
        "A forensic investigation tries to answer four questions: how the attacker got in, what they reached, whether personal information was accessed or taken, and whether they are still there. Specialists collect logs, images of affected machines and email records. The findings feed the decision on whether the breach is notifiable, and they matter for any later claim.",
        "Many policies say the insurer will appoint or approve the provider and may supply a panel. If you hire your own provider before contacting the insurer, the cost may not be recovered. Check the notice conditions before you act, unless safety demands you contain the problem first.",
      ],
    },
    {
      h2: "What notification costs cover",
      body: [
        "Under the notifiable data breach scheme in the Privacy Act, an organisation that has an eligible data breach must notify the OAIC and affected individuals as soon as practicable. An eligible breach is one where unauthorised access or disclosure is likely to result in serious harm to an individual and remedial action has not prevented that harm. Our page on [what counts as a notifiable data breach](/questions/what-is-a-notifiable-data-breach) sets out the test.",
        "Policies commonly describe cover for the cost of preparing and sending notices, running a call line and, in some cases, credit or identity monitoring for affected people. Whether monitoring is included, and for how long, varies by policy.",
      ],
    },
    {
      h2: "Other costs that sit nearby",
      body: [
        "Breach response sections can also list legal advice on notification, public relations support, data restoration and extra costs of working while systems are down, though some of these sit in other sections with their own limits. A policy can look generous on the front page and treat each item as a separate sublimit. List each item you expect to need and find where it is paid from.",
        "Time limits and waiting periods can apply. A business interruption section, for example, may not pay for the first several hours of an outage.",
      ],
    },
    {
      h2: "What the insurer will expect from you",
      body: [
        "Most policies require prompt notice of a claim or a circumstance that may give rise to one, and some set a hotline you must call. They usually ask you to take reasonable steps to limit loss, keep records and avoid admitting liability without consent. The [first 24 hours of a cyber claim](/cyber-insurance/first-24-hours-of-a-cyber-claim) page lists the order of work.",
        "The assessment of whether to notify is yours to make under the Privacy Act, and an insurer cannot take that duty away. If the policy and the law pull in different directions, get advice from a lawyer rather than waiting on the claim.",
      ],
    },
    {
      h2: "Records that speed up a claim",
      body: [
        "Keep a breach register, a timeline of what you saw and when, copies of notices sent and invoices from each provider. A [data breach response plan](/templates/data-breach-response-plan-template) written in advance makes these records easier to produce under pressure.",
      ],
    },
  ],
  checklistHeading: "Check your breach response cover",
  checklist: [
    "Find the breach response section and note its limit, sublimits and retention.",
    "Check whether the insurer appoints the forensic provider or you may choose.",
    "Find the notice conditions and the hotline number and save it offline.",
    "Check whether notification costs include mail, a call line and monitoring.",
    "Note any waiting period before interruption cover starts.",
    "Confirm whether legal advice on notification is covered and from whom.",
    "Prepare a breach register and a template notification for the OAIC and individuals.",
    "Know who in the business makes the notify decision and who calls the insurer.",
    "Keep invoices and a dated timeline of every step.",
    "Rehearse the plan once a year.",
  ],
  faqs: [
    { q: "Does cyber insurance pay for the OAIC notification?", a: "Policies often cover the costs around notification, such as legal advice, preparing notices and contacting people. The duty to notify remains yours under the Privacy Act, and the policy does not remove it. Check which costs your wording lists." },
    { q: "Can I use my own IT provider for forensics?", a: "Sometimes, but many policies require insurer approval or a panel provider. Using an unapproved provider can leave you unable to recover the cost, so ask before you engage anyone unless you must act at once to contain harm." },
    { q: "Who pays for credit monitoring for affected customers?", a: "It depends on the policy. Some include it for a stated period and number of people, and others do not. Treat it as something to confirm in writing before you rely on it." },
    { q: "Is notification always required after a breach?", a: "No. Notification is required for eligible data breaches, meaning those likely to cause serious harm that remedial action has not prevented. You must assess a suspected breach promptly, within 30 days under the scheme." },
  ],
  sources: [
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "Privacy Act 1988, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD, report cyber security incidents", url: "https://www.cyber.gov.au/report-and-recover/report" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/first-24-hours-of-a-cyber-claim", "/templates/ndb-notification-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
