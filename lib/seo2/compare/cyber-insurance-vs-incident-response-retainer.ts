import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "cyber-insurance-vs-incident-response-retainer",
  label: "Cyber insurance or incident response retainer",
  title: "Cyber Insurance or an Incident Response Retainer?",
  metaDescription: "Cyber insurance pays for losses after a cyber event, a retainer buys a responder's time before one. See what each covers, when each starts and who needs which.",
  h1: "Cyber insurance or an incident response retainer: what each one pays for",
  intro: [
    "Cyber insurance is a financial promise: if a covered event happens, the insurer pays defined costs, up to limits, after you meet the policy's conditions. An incident response retainer is a service promise: a named firm agrees to take your call and start work within an agreed time, usually for a fee paid up front or for a block of hours. One moves money after the event. The other moves people during it. They answer different questions, and many insurance policies already include a panel of responders, which changes how much of a separate retainer you need.",
    "This page compares the two on what they pay for, when they start, what they leave out and who is likely to need which. It is general information, not insurance, financial or legal advice. Read your own policy wording and any retainer contract before deciding.",
  ],
  sections: [
    {
      h2: "What each one actually buys",
      body: [
        "A cyber policy is a contract of insurance. Typical policies split cover into first-party costs, such as forensic investigation, restoring data, business interruption and notifying affected people, and third-party liability, such as claims and regulatory defence. The exact list, the limits, the excess and the exclusions sit in the wording and the schedule, and they differ between insurers. Because it is insurance, the duty of disclosure under the Insurance Contracts Act 1984 applies when you apply and renew.",
        "A retainer is an ordinary services contract with a security firm. You pay to have a responder on call: a phone number that is answered, a stated response time, sometimes pre-agreed rates, onboarding so the firm already knows your environment, and sometimes a number of included hours for planning or exercises. A retainer does not pay your losses. It does not reimburse lost sales, notification costs or a legal claim unless the contract says so, and most do not.",
      ],
    },
    {
      h2: "Side by side",
      body: ["Both are tools for the same bad day, but they start at different points and pay for different things."],
      table: {
        caption: "Cyber insurance compared with an incident response retainer",
        head: ["Question", "Cyber insurance", "Incident response retainer"],
        rows: [
          ["What it is", "A contract of insurance with limits, an excess and exclusions.", "A services contract with a security firm for response time and hours."],
          ["What it pays for", "Defined costs after a covered event, as the wording lists them.", "The responder's time and expertise, at agreed rates or from prepaid hours."],
          ["When it starts", "When you notify the insurer and it accepts the claim under the policy.", "When you call the firm, within the response time in the contract."],
          ["Before an event", "Little, apart from the proposal process and any advice the insurer offers.", "Onboarding, a response plan, contacts and sometimes exercises."],
          ["Choice of responder", "Often a panel the insurer requires you to use.", "A firm you chose and already briefed."],
          ["Main risk", "A condition or exclusion that removes cover for the event you suffer.", "A firm that is busy or unfamiliar when many clients are hit at once."],
          ["Regulatory defence", "May respond if the wording covers it, within limits.", "Not provided, though the firm can supply evidence for your lawyer."],
        ],
      },
    },
    {
      h2: "The legal clock does not wait for either",
      body: [
        "If you are covered by the Privacy Act and you suspect an eligible data breach, you must carry out a reasonable and expeditious assessment, taking all reasonable steps to complete it within 30 days (section 26WH). If you form the view that serious harm is likely, you must then prepare a statement and notify the Commissioner and affected individuals as soon as practicable. The OAIC explains the scheme on its notifiable data breaches pages.",
        "Neither product removes that duty. A retainer helps you work out what happened and what was taken, which is the evidence the assessment needs. Insurance may fund the investigation and notification. Check one point in particular before an event: many policies ask you to notify the insurer promptly and to avoid engaging vendors or admitting liability without consent. If you call a retainer firm first and your policy requires its panel, the work may not be reimbursed. A clause like that is worth reading now, not during an incident.",
      ],
    },
    {
      h2: "How they fit together",
      body: [
        "They are not substitutes. Insurance transfers part of the financial risk. A retainer reduces the chance that the first hours go badly, and those hours often decide how large the loss becomes. Some insurers include incident response in the policy through a panel, so a business with that cover may find a separate retainer adds mostly planning and a firm that already knows its systems.",
        "Insurers also ask what controls you have, such as multi-factor authentication, tested backups, patching and a written response plan. Those controls lower the chance of needing either product. Our guide to the [Essential Eight for small business](/guides/essential-eight-small-business) lists the ASD baseline most of those questions draw on, and ASD's own guidance on responding to incidents is at cyber.gov.au.",
      ],
    },
    {
      h2: "Who is likely to need which",
      body: ["These are tendencies, not rules. Your wording, sector and data decide."],
      bullets: [
        "A very small business with no sensitive data may do well with strong basics and a written plan, and add insurance when a client or contract asks for it.",
        "A business holding health, financial or identity records faces higher harm if breached, so insurance with a clear first-party and notification section is usually worth pricing.",
        "A business that runs its own servers or a larger network, or that would lose revenue quickly if offline, gains most from a retainer or a policy whose panel is a firm it has met.",
        "A business that sells to larger clients should expect questionnaires that ask about both an incident response plan and insurance.",
        "A business already insured through a panel should ask the broker what the panel's response time and scope are before paying for a second layer.",
      ],
    },
    {
      h2: "Where TITANOS fits",
      body: [
        "We do not sell insurance and we are not an insurer or broker. We help with the layer underneath: a [free privacy policy audit](/free-audit), a [free email security scan](/scan), and [Titanos Monitor](/monitor) for ongoing external checks. Evidence of those controls is the kind of material insurers and retainer firms ask to see. If you want to talk through where you stand before you buy anything, [book a call](/book).",
      ],
    },
  ],
  checklistHeading: "How to decide, step by step",
  checklist: [
    "Write down what personal and business data you hold, where it lives and which suppliers touch it.",
    "Estimate how many days your business could trade without its main systems.",
    "Read any existing cyber policy for limits, excess, exclusions and the notification conditions.",
    "Ask the broker or insurer whether a panel responder is required and how fast it responds.",
    "Ask any retainer firm for the response time, the hours included and what happens when they are busy.",
    "Check whether the retainer covers on-site work, evidence handling and a report your lawyer can use.",
    "Write a one-page response plan with phone numbers, the insurer's notification line and who decides.",
    "Run a short exercise once a year so the plan and contacts still work.",
    "Keep the plan, policy and contract somewhere reachable when your systems are down.",
  ],
  faqs: [
    {
      q: "Does cyber insurance include incident response?",
      a: "Often, through a panel of approved responders, but it depends on the wording. Ask your broker what the panel covers, how quickly it responds and whether you must use it to be reimbursed.",
    },
    {
      q: "Can a retainer replace insurance?",
      a: "No. A retainer pays a firm to respond. It does not reimburse lost income, notification costs or claims against you unless the contract says so, and most do not.",
    },
    {
      q: "Do I need both?",
      a: "Not always. Many small businesses are well served by sound basics, a written plan and a policy with a panel. Larger or more exposed businesses may add a retainer for a firm that already knows their systems.",
    },
    {
      q: "Who should I call first in an incident?",
      a: "Read your policy now. Many require prompt notice to the insurer and consent before you engage vendors. Then call your responder. Either way, the 30 day assessment period under the notifiable data breaches scheme starts when you suspect a breach.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC and section 26WH (legislation.gov.au)", url: ACT },
    { label: "Insurance Contracts Act 1984, duty of disclosure (legislation.gov.au)", url: "https://www.legislation.gov.au/C1984A00080/latest/text" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "ASD: Essential Eight", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
  ],
  related: ["/compare/one-off-audit-vs-monthly-monitoring", "/compare/managed-service-provider-vs-compliance-specialist", "/monitor", "/scan", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
