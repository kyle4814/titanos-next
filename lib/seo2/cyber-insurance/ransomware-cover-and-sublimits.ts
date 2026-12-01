import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "ransomware-cover-and-sublimits",
  label: "Ransomware cover and sublimits",
  title: "Ransomware Cover and Sublimits in Cyber Insurance",
  metaDescription: "How ransomware cover is usually split into extortion, restoration and business interruption, why sublimits and waiting periods matter, and what to ask a broker.",
  h1: "Ransomware cover and sublimits: reading the part of the policy that gets used",
  intro: [
    "Ransomware is the event most small businesses buy cyber insurance for, yet the headline limit on the schedule is rarely the amount you can claim for it. Ransomware losses are usually paid under several separate insuring clauses, and many policies cap ransomware or extortion at a sublimit below the main limit, sometimes with a co-insurance share that you carry yourself.",
    "This page explains how those clauses are typically arranged, what a waiting period does to a business interruption claim, and how a ransom payment interacts with Australian reporting law. Wording differs between insurers and between policy versions, so treat this as a reading guide, not advice. Your broker and your policy wording decide what applies to you.",
  ],
  sections: [
    {
      h2: "Three losses, usually three clauses",
      body: [
        "A ransomware event tends to produce three different costs, and policies commonly deal with them in separate places. The first is the extortion itself: negotiation support and, where the policy allows it, the payment. The second is restoration: forensic investigation, rebuilding systems, recovering or re-creating data and replacing equipment the insurer accepts was damaged. The third is business interruption: the income you lose and the extra costs you incur while systems are down.",
        "Each clause can carry its own limit, its own excess and its own conditions. A policy with a stated limit of a round figure can therefore pay less for ransomware than the figure suggests, because the extortion sublimit, the restoration sublimit and the interruption cap are each lower and are not always additive.",
      ],
    },
    {
      h2: "What a sublimit and a co-insurance share do",
      body: [
        "A sublimit is a lower cap that applies to one type of loss inside the overall limit. A co-insurance clause makes you bear a stated percentage of the loss yourself, often only for ransomware. Both are stated in the schedule or in an endorsement, which is the part people skip.",
        "When you compare quotes, put the ransomware figures side by side, not the headline limit. Ask the broker for the maximum the policy would pay for one ransomware event, after the excess and after any co-insurance, assuming all three clauses are triggered.",
      ],
      table: {
        caption: "Questions to put to each quote about ransomware",
        head: ["Clause", "What to ask", "Why it changes the outcome"],
        rows: [
          ["Extortion", "Is there a sublimit, and are payments covered where lawful?", "The cap may be far below the main limit"],
          ["Restoration", "Does it cover rebuilding, or only forensic work?", "Rebuilding is often the larger bill"],
          ["Business interruption", "How long is the waiting period, and how is lost income measured?", "A long wait removes early losses from the claim"],
          ["Co-insurance", "Does a percentage apply to ransomware only?", "You pay a share of every claim"],
        ],
      },
    },
    {
      h2: "Waiting periods and how interruption is measured",
      body: [
        "Business interruption cover usually starts only after a waiting period, measured in hours, and losses inside that period are not paid. If your systems are down for most of a week, a waiting period of a day or two is a small deduction. If your revenue stops within hours, such as for an online shop, it matters more.",
        "Also ask how lost income is calculated and for how long the policy keeps paying after systems return. Customers who leave during an outage do not come back on the day the server does, and some policies stop the indemnity period when systems are restored.",
      ],
    },
    {
      h2: "Paying a ransom: cover is not the same as advice",
      body: [
        "Whether a policy responds to a ransom payment is a question of wording and of the law. The Australian Signals Directorate advises that you should never pay a ransom, because there is no certainty you will regain access and paying does not stop criminals sharing or selling stolen data.",
        "Separately, the Cyber Security Act 2024 requires a reporting business entity to give a ransomware payment report to the designated Commonwealth body within 72 hours of making the payment, or of becoming aware that someone paid on its behalf. The ASD guidance puts the threshold at annual turnover above $3 million, or responsible entity status for a critical infrastructure asset. A payment made by an insurer or incident response firm on your behalf can still trigger the duty, so ask your insurer who files the report.",
      ],
    },
    {
      h2: "Conditions that can cut a ransomware claim",
      body: [
        "Many policies attach conditions to ransomware cover, such as multi-factor authentication on remote access, backups kept separate from the network, or endpoint detection on servers. Where a condition is a genuine part of the contract, failing it can reduce or end cover for that event, subject to the Insurance Contracts Act 1984. Section 54 deals with acts or omissions after the contract starts: an insurer may refuse a claim only where the act could reasonably be regarded as capable of causing or contributing to the loss, and where you prove that part of the loss was not caused by it, the insurer may not refuse that part for that reason alone.",
        "Read the exclusions and conditions that mention unsupported or unpatched software, unencrypted backups and failure to maintain stated controls, then check whether you meet them today. See our guide on the [multi-factor authentication requirement](/cyber-insurance/multi-factor-authentication-requirement) for the commonest one.",
      ],
    },
  ],
  checklistHeading: "Check your ransomware cover",
  checklist: [
    "Find the ransomware or extortion sublimit on the schedule and in every endorsement.",
    "Write down the excess and any co-insurance percentage for ransomware events.",
    "Confirm whether restoration covers rebuilding and replacement hardware, or forensic work only.",
    "Note the business interruption waiting period in hours and the maximum indemnity period.",
    "Ask whether the policy responds to a ransom payment and under what conditions.",
    "Ask who files a ransomware payment report if your turnover is above the threshold.",
    "List every control the policy names as a condition and confirm each is in place.",
    "Find the insurer's 24 hour incident line and store it outside your own systems.",
    "Keep an offline copy of the policy wording and schedule.",
    "Review the sublimits again at each renewal, since they change.",
  ],
  faqs: [
    { q: "Does cyber insurance pay the ransom?", a: "Some policies cover an extortion payment where it is lawful and the insurer consents first, often under a sublimit. Others cover only negotiation and response costs. Read the extortion clause and ask your broker, and remember that ASD advises never paying." },
    { q: "Why is my ransomware limit lower than my policy limit?", a: "Insurers often apply a sublimit or co-insurance to ransomware because the losses are frequent and large. The schedule or an endorsement states it, so look there instead of the headline figure." },
    { q: "Do I have to report a ransom payment?", a: "If your business is a reporting business entity under the Cyber Security Act 2024, yes, within 72 hours of the payment or of learning it was made. ASD describes the turnover threshold as more than $3 million." },
    { q: "Does ransomware cover replace a backup?", a: "No. Insurance pays money after the event, and does not recover your files. Many policies also require tested backups kept separate from the network as a condition of cover." },
  ],
  sources: [
    { label: "Cyber Security Act 2024, Part 3 ransomware reporting, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2024A00098/asmade/2024-11-29/text" },
    { label: "ASD, steps to take following a ransomware attack", url: "https://www.cyber.gov.au/report-and-recover/recover-from/ransomware" },
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/first-24-hours-of-a-cyber-claim", "/cyber-insurance/multi-factor-authentication-requirement", "/templates/incident-response-plan-template"],
  updated: "2026-12-01",
};

export default entry;
