import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-vs-self-insuring-small-business",
  label: "Cyber insurance or self-insuring",
  title: "Cyber Insurance vs Self-Insuring for a Small Business",
  metaDescription: "Cyber insurance moves part of a loss to an insurer, self-insuring means you carry it. See when each fits a small Australian business, with the rules behind it.",
  h1: "Cyber insurance or self-insuring: which suits a small business?",
  intro: [
    "Cyber insurance pays for defined costs after an incident, up to a limit, in return for a premium and a set of conditions. Self-insuring means you set money aside and carry the cost yourself. Neither one stops an incident, and neither removes your legal duties after a breach. The choice is about who holds the financial loss when something goes wrong.",
    "This page compares the two on how they work, what the law still requires of you, and which kind of business tends to fit each. It is general information, not legal advice and not financial advice. A licensed insurance broker or accountant can price your own position.",
  ],
  sections: [
    {
      h2: "What does not change either way",
      body: [
        "Your obligations under the Privacy Act 1988 stay the same whether you hold a policy or not. APP 11 requires reasonable steps to protect personal information from misuse, interference and loss, and unauthorised access. If you are covered by the Act and an eligible data breach occurs, the notifiable data breaches scheme applies to you, and the OAIC and affected people may need to be told.",
        "An insurer does not take over those duties. A policy can help pay for forensic work, legal advice or notification costs, but the decision to notify and the content of the notice remain yours. A business that self-insures carries the same duties with no one else paying for the response.",
      ],
    },
    {
      h2: "Side by side",
      body: ["The table describes how each approach usually works. Policy wording varies by insurer, so read your own schedule."],
      table: {
        caption: "Cyber insurance compared with self-insuring for a small business",
        head: ["Question", "Cyber insurance", "Self-insuring"],
        rows: [
          ["Who pays after an incident", "The insurer pays covered costs above any excess, up to the limit.", "You pay from reserves, cash flow or borrowing."],
          ["What you give up", "A premium each year and compliance with the proposal form's conditions.", "Money held back that cannot be spent elsewhere."],
          ["Conditions", "Insurers commonly ask about multi-factor authentication, backups and patching, and a wrong answer can affect a claim.", "None from an insurer, though your clients or contracts may set their own."],
          ["Limits", "Sublimits and exclusions apply, for example to some fraud or to unpatched systems.", "Your reserve is the limit."],
          ["Access to help", "Some policies include an incident response line or panel firms.", "You find and pay for help yourself."],
          ["Good fit", "A loss that would hurt cash flow and a business that can meet the proposal's controls.", "A small, predictable exposure and the means to absorb a loss."],
        ],
      },
    },
    {
      h2: "The rule behind each difference",
      body: [
        "The proposal form is where the insurer's rules show up. Questions about multi-factor authentication, backups and patching are the same controls ASD lists in the Essential Eight, so a business that has them in place answers more questions cleanly. Our guide on [how to read a cyber insurance proposal form](/cyber-insurance/how-to-read-a-cyber-insurance-proposal-form) walks through the wording, and [what cyber insurance covers and excludes](/cyber-insurance/what-cyber-insurance-covers-and-excludes) explains the usual limits.",
        "Self-insuring has no form, but it is not free of rules. The OAIC expects reasonable steps to prevent harm and a plan for responding to a breach, and your accountant will treat any reserve as your own money, not a deductible expense. Whether a reserve is enough depends on what a bad week would cost you in lost trade, response work and client contact, which only you can estimate.",
      ],
    },
    {
      h2: "A pick by business type",
      body: ["These are starting points, not advice. Your contracts and risk appetite can change the answer."],
      bullets: [
        "A professional services firm holding client files, health data or financial records: usually worth pricing a policy, because the cost of a breach response can outrun a small reserve.",
        "A retailer or clinic that takes payments and holds customer details: ask a broker for a quote and compare the conditions with the controls you already have.",
        "A sole trader with little stored data and a simple setup: self-insuring may be reasonable if you can absorb a short stoppage and a rebuild of your accounts.",
        "A supplier whose client contract demands cover: you need a policy, whatever your own preference.",
        "A business that cannot meet the proposal's controls: fix the controls first, since a policy bought on inaccurate answers can fail when you claim.",
      ],
    },
    {
      h2: "A middle path",
      body: [
        "Many small businesses do both in part. They hold a policy with a higher excess and keep a reserve to cover the excess and costs the policy excludes. A higher excess lowers the premium but raises what you carry, so it only makes sense if the reserve is real. Cover for invoice fraud and social engineering often carries a lower sublimit than the headline limit, so check it separately.",
      ],
    },
  ],
  checklistHeading: "How to decide",
  checklist: [
    "List the personal and financial information you hold and where it is stored.",
    "Estimate what a week without email, payments or your files would cost you.",
    "Check whether any client contract, lease or tender requires cyber cover.",
    "Ask a licensed broker for at least two quotes with the same limit and excess.",
    "Read each proposal form and mark the questions you cannot yet answer yes to.",
    "Fix the control gaps before you sign, and answer every question accurately.",
    "Read the exclusions and sublimits for ransomware, invoice fraud and unpatched systems.",
    "If you self-insure, set a written reserve figure and where the money sits.",
    "Write a short incident response plan that names who you call first.",
    "Diarise a yearly review of both the cover and the reserve.",
  ],
  faqs: [
    {
      q: "Does a policy satisfy my Privacy Act duties?",
      a: "No. Insurance can pay for some response costs, but the duty to take reasonable steps to protect personal information and to notify an eligible data breach stays with your business.",
    },
    {
      q: "Can I be refused a claim?",
      a: "Yes, if the policy excludes the event or if answers on the proposal form were inaccurate. Read the exclusions and keep your answers true to your actual controls.",
    },
    {
      q: "Is self-insuring cheaper?",
      a: "It avoids a premium, but a serious incident can cost far more than a small reserve. The comparison depends on your data, your controls and your cash position, so ask a broker and an accountant.",
    },
    {
      q: "Do better controls lower what I pay?",
      a: "They can improve your answers on the proposal form, and insurers may price on them, but we cannot say by how much. Quotes differ between insurers.",
    },
  ],
  sources: [
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC: APP 11 Security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
    { label: "ASD: Essential Eight", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD: Small business cyber security handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
  ],
  related: ["/cyber-insurance/cyber-insurance-vs-professional-indemnity", "/cyber-insurance/how-to-read-a-cyber-insurance-proposal-form", "/cyber-insurance/what-cyber-insurance-covers-and-excludes", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
