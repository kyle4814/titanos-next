import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-vs-professional-indemnity",
  label: "Cyber vs professional indemnity",
  title: "Cyber Insurance vs Professional Indemnity: Who Pays",
  metaDescription: "Where cyber insurance and professional indemnity overlap, where each leaves a gap, and which policy responds to a data breach, an outage or a client claim.",
  h1: "Cyber insurance vs professional indemnity: which policy pays for what",
  intro: [
    "Professional indemnity (PI) insurance covers claims against you for loss caused by your professional advice or service. Cyber insurance covers the costs and liabilities that follow a cyber event such as a breach, ransomware or a network outage. A single incident can touch both, and the two policies are written to different triggers, so a gap between them is easy to miss.",
    "This page compares them by trigger, by who pays, and by the way claims are notified, then shows the usual overlaps and gaps. General information, not advice. Policy wording and endorsements differ, so confirm each point with your broker.",
  ],
  sections: [
    {
      h2: "The trigger is the difference",
      body: [
        "A PI policy responds to a claim from a client or other person who says your professional work caused them a financial loss, through negligence, error, omission or breach of professional duty. The wording often excludes loss of data, or limits it, and many PI policies exclude liability arising from a cyber event, or only cover it in a narrow form.",
        "A cyber policy responds to a defined cyber event: unauthorised access, a malicious attack, an operational outage or a privacy breach. It pays first party costs, such as investigation, restoration and lost income, and third party costs, such as claims from people whose data you held and regulatory defence costs where the law allows insurance for them.",
      ],
    },
    {
      h2: "Where they overlap and where they leave a gap",
      body: [
        "A bookkeeping firm that is hacked and loses client data triggers cyber cover. If the same firm then files a wrong lodgement because corrupted records were used, the client's claim for that error looks like a PI claim. One event, two policies, and each insurer may point to the other.",
        "The gaps tend to sit in the middle: an error caused by a security failure, a contractual indemnity you gave a client for data security, and claims that mix a breach with bad advice. Ask each insurer in writing whether its policy responds to a mixed claim and which policy is primary.",
      ],
      table: {
        caption: "Typical split of responsibility, subject to wording",
        head: ["Situation", "Usually looks to", "Check for"],
        rows: [
          ["Client sues over negligent advice", "Professional indemnity", "A cyber exclusion in the PI wording"],
          ["Ransomware halts your systems", "Cyber insurance", "Waiting period and sublimits"],
          ["Client data stolen from your cloud account", "Cyber insurance", "Privacy liability and notification costs"],
          ["Error made using corrupted data after an attack", "Possibly both", "Which policy treats it as primary"],
          ["Fraudulent payment after a spoofed supplier email", "Crime or social engineering extension", "The verification condition"],
        ],
      },
    },
    {
      h2: "Claims-made cover and notifying early",
      body: [
        "PI policies, and many cyber liability sections, are written on a claims-made basis: they respond to claims first made, and notified, during the policy period. That puts weight on notifying the insurer in time. Section 40 of the Insurance Contracts Act 1984 deals with liability policies that limit cover because notice of a claim was not given before the period ended. If you give written notice of facts that might give rise to a claim as soon as reasonably practicable after becoming aware of them, and before the cover expires, the insurer is not relieved of liability only because the claim was made after expiry.",
        "That protection can help you across a renewal, but it does not replace reading the notification clause. When an incident could lead to a client claim later, notify under both policies, not only the one you think is primary.",
      ],
    },
    {
      h2: "Who pays what after a breach",
      body: [
        "After a data breach, the Privacy Act 1988 requires an entity to carry out a reasonable and expeditious assessment within 30 days of becoming aware of reasonable grounds to suspect an eligible data breach, and to notify as soon as practicable once it believes there has been one. Cyber insurance commonly pays for the forensic work, the legal advice and the cost of notifying individuals. PI insurance generally does not, since notification costs are not a claim against you for professional advice.",
        "If your clients later claim that you failed in your duty in handling their information, the claim's character decides which policy answers. PI is typically the one for the professional duty, cyber for the privacy liability. Ask your broker where each is covered in your specific wording.",
      ],
    },
    {
      h2: "Contract requirements and what to buy",
      body: [
        "Some clients and tender documents require both covers, with minimum limits stated. Check the contract wording, since it may require cyber cover that includes a specific extension, or PI that is not excluded for data loss.",
        "A small business with limited budget sometimes gets cyber cover as an extension to its PI policy. That is cheaper but may share one limit with your PI cover, so a cyber claim could erode the limit available for a professional claim. Ask whether the extension has its own limit or shares one.",
      ],
    },
  ],
  checklistHeading: "Compare your two policies",
  checklist: [
    "Put the PI and cyber policy wording side by side.",
    "Search the PI wording for exclusions mentioning data, cyber, computer or electronic loss.",
    "Check whether any cyber cover is an extension that shares the PI limit.",
    "Ask each insurer in writing which policy is primary for a mixed claim.",
    "Note the notification clause and the claims-made dates of each policy.",
    "Check client contracts for insurance and minimum limit requirements.",
    "Check whether contractual indemnities for data security are covered by either policy.",
    "Give your broker an example scenario and ask which policy would respond.",
    "Store both policy numbers and claims lines together offline.",
    "Review both policies at the same time each renewal.",
  ],
  faqs: [
    { q: "Does professional indemnity cover a data breach?", a: "Often not directly. PI covers claims against you for professional errors, and many wordings exclude or limit data and cyber losses. A breach usually looks to cyber cover for response costs and privacy liability." },
    { q: "Do I need both?", a: "Many professional firms hold both, since they respond to different events. Whether you need both depends on your contracts, the data you hold and your own tolerance for loss. Your broker can model the scenarios." },
    { q: "What if both insurers decline?", a: "Ask each for the declinature in writing, citing the clause relied on, and give them the same facts. Your broker can then take the dispute up with the insurer, and you can ask about the insurer's internal dispute process." },
    { q: "Should I notify both insurers after an incident?", a: "Where an incident could lead to a client claim, notifying both is the safer course, because notification clauses are strict and claims-made. Check each policy's wording and ask your broker." },
  ],
  sources: [
    { label: "Insurance Contracts Act 1984, section 40, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "Privacy Act 1988, sections 26WE to 26WL, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD, protecting against business email compromise", url: "https://www.cyber.gov.au/publication/protecting-against-business-email-compromise" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/first-24-hours-of-a-cyber-claim", "/cyber-insurance/social-engineering-and-invoice-fraud-cover", "/templates/ndb-notification-checklist"],
  updated: "2026-12-01",
};

export default entry;
