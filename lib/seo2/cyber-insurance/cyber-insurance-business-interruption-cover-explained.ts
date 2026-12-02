import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-business-interruption-cover-explained",
  label: "Business interruption cover",
  title: "Cyber Insurance Business Interruption Cover Explained",
  metaDescription: "How business interruption cover in a cyber policy pays lost income after an outage, what the waiting and indemnity periods mean, and what proof you need.",
  h1: "Business interruption cover in a cyber policy, explained",
  intro: [
    "Business interruption cover is the part of a cyber policy that responds to lost income when your systems are down after an attack or failure. For many small businesses it is the largest real cost of an incident, because it is the money you do not earn while you cannot trade.",
    "TITANOS does not sell insurance and does not give financial product advice. This is general information, not insurance or legal advice. Wording differs between insurers, so your own policy and a licensed broker are the source of truth.",
  ],
  sections: [
    {
      h2: "What it usually pays for",
      body: [
        "In general, the cover pays the reduction in your income, plus certain increased costs of working, caused by a covered cyber event that interrupts your business. Examples include a ransomware attack that stops your booking system, or a malicious outage of a cloud service you rely on. The trigger and what counts as covered vary, so check them.",
        "Some policies extend to an outage at a supplier or cloud provider, often called dependent business interruption, but often with a lower sublimit. Others cover only your own systems. Ask which applies.",
      ],
    },
    {
      h2: "The waiting period and indemnity period",
      body: [
        "Two timing terms shape how much you receive. The waiting period is the time your systems must be down before loss is counted, and income lost inside it is generally not paid. The indemnity period is how long after the event the insurer will count lost income, which can run past the day systems come back, because customers may not return at once.",
        "A short indemnity period leaves a gap if recovery drags on. Think about how long it would take your business to return to normal trading, not only to restore systems.",
      ],
    },
    {
      h2: "How loss is measured",
      body: [
        "The insurer will compare your actual income with what you would likely have earned without the event. To do this it asks for financial records, such as profit and loss reports, bank statements and invoices from the same period in earlier years. Seasonal businesses should keep records that show their peaks.",
        "Ask how the policy defines gross profit or income, and whether wages are covered. If you keep staff on during an outage, that is a cost you may want included.",
      ],
    },
    {
      h2: "Limits, sublimits and exclusions",
      body: [
        "Business interruption often has its own sublimit, which can be smaller than the headline limit. Check how it is set, whether it is a daily or total amount, and whether it is shared with other sections such as extortion. Typical exclusions include planned outages, infrastructure failures such as power or internet, and losses caused by a control you said you had but did not.",
        "Our pages on [excess and limits](/cyber-insurance/cyber-insurance-excess-and-limits-how-to-choose) and [waiting periods and retroactive dates](/cyber-insurance/cyber-insurance-waiting-periods-and-retroactive-dates) cover the terms in more detail.",
      ],
    },
    {
      h2: "Reducing the outage in the first place",
      body: [
        "The best interruption cover is a short interruption. Tested backups, a written recovery plan and clear priorities for which systems return first cut the time you are down. The ASD small business handbook and the ASD ransomware guidance describe the practical steps, and insurers often ask about them.",
        "Be careful with assumptions about what counts as an interruption. A slow system, a partial outage or a loss of a single feature may not meet the policy definition, which often needs a measured, near-total suspension of a named system. Read the definition, ask your broker for examples of claims it has and has not paid, and note the answer in writing so you can refer to it later.",
      ],
    },
  ],
  checklistHeading: "Prepare for an interruption claim",
  checklist: [
    "List the systems your income depends on.",
    "Estimate how long you could trade without each.",
    "Find the waiting period and indemnity period in your policy.",
    "Check whether supplier or cloud outages are covered.",
    "Check how gross profit or income is defined.",
    "Keep three years of profit and loss reports and bank statements.",
    "Note any seasonal peaks that affect the comparison.",
    "Test backups and record how long a restore takes.",
    "Write which systems return first after an incident.",
    "Keep the insurer's claim contact and policy number offline.",
  ],
  faqs: [
    { q: "Does it cover an outage that is not an attack?", a: "Sometimes. Some policies cover system failure, others cover only malicious events. Check the trigger wording." },
    { q: "Are wages covered during an outage?", a: "That depends on how the policy defines the loss it pays. Ask your broker whether continuing wages are included." },
    { q: "How soon must I tell the insurer?", a: "As soon as you can. Policies set reporting rules, and delay can reduce what is paid. Use the contact on your schedule." },
    { q: "Can TITANOS estimate my loss?", a: "No. TITANOS does not sell insurance or give financial product advice. We can help you get your recovery steps and evidence in order." },
  ],
  sources: [
    { label: "ASD Small Business Cyber Security Handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "ASD, ransomware", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "MoneySmart, insurance", url: "https://moneysmart.gov.au/insurance" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/ransomware-cover-and-sublimits", "/cyber-insurance/backups-requirement-for-cyber-insurance", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
