import type { Seo2Entry } from "@/lib/seo2/types";

const POLA = "https://www.legislation.gov.au/C2024A00128/latest/text";

const entry: Seo2Entry = {
  slug: "statutory-tort-serious-invasions-of-privacy",
  label: "The statutory tort for serious invasions of privacy",
  title: "Statutory Tort for Serious Invasions of Privacy",
  metaDescription: "Since 10 June 2025 a person can sue over a serious, intentional or reckless invasion of privacy. See the elements, defences, damages cap and business steps.",
  h1: "The statutory tort for serious invasions of privacy: what a business needs to know",
  intro: [
    "Since 10 June 2025, an individual in Australia can sue another person for a serious invasion of their privacy, whether or not they can prove financial loss. The cause of action is Schedule 2 of the Privacy Act 1988, inserted by the Privacy and Other Legislation Amendment Act 2024.",
    "The tort is aimed at any person, not only at APP entities, so a business under the AU$3 million small business threshold is not outside it. It is narrower than it sounds: the plaintiff must clear five hurdles, and the conduct must be intentional or reckless.",
  ],
  sections: [
    {
      h2: "The five elements",
      body: [
        "Clause 7 says an individual has a cause of action in tort if all of these are true. The defendant invaded the plaintiff's privacy by intruding upon their seclusion or misusing information that relates to them. A person in the plaintiff's position would have had a reasonable expectation of privacy in all the circumstances. The invasion was intentional or reckless. It was serious. And the public interest in the plaintiff's privacy outweighed any countervailing public interest.",
        "Negligence is not enough. A business that leaks data through an honest mistake is dealing with the APPs and the notifiable data breaches scheme, not usually this tort, because the invasion must be intentional or reckless. Recklessness has the meaning given in the Criminal Code.",
      ],
    },
    {
      h2: "What counts as intrusion and misuse",
      body: [
        "Intruding upon seclusion includes physically entering a person's private space, and watching, listening to or recording their private activities or private affairs. Misusing information includes collecting, using or disclosing it. It does not matter whether the information is true.",
        "For a business, the realistic scenarios involve staff behaviour: an employee who browses a customer file out of curiosity, a manager who forwards a client's health details to others, a covert recording of a conversation, or tracking a person's location without a valid reason. A single employee's act is a risk to manage through access rules and training.",
      ],
    },
    {
      h2: "Defences and exemptions",
      body: [
        "Clause 8 lists defences: the conduct was required or authorised by Australian law or a court order; the plaintiff or someone with lawful authority consented, expressly or impliedly; the defendant reasonably believed it necessary to prevent a serious threat to life, health or safety; or it was incidental to a proportionate, necessary and reasonable defence of persons or property. Certain defamation defences apply if the invasion was a publication.",
        "Part 3 exempts journalists in relation to journalistic material, agencies and authorities acting in good faith, law enforcement bodies, intelligence agencies and anyone under 18. Clause 21 keeps State and Territory laws operating alongside the tort.",
      ],
    },
    {
      h2: "Remedies, caps and time limits",
      body: [
        "The court can award damages, including for emotional distress, but not aggravated damages. Exemplary or punitive damages are only for exceptional circumstances. Damages for non-economic loss plus any punitive damages must not exceed the greater of AU$478,550 and the defamation cap for non-economic loss.",
        "Other remedies include an injunction, an account of profits, an apology order, a correction order, destruction or delivery of material and a declaration. An apology is not an admission of fault under clause 13. Proceedings must start within 1 year of the plaintiff becoming aware, and no later than 3 years after the invasion, with a longer period for people under 18 and a court power to extend to 6 years.",
        "Jurisdiction sits with the Federal Circuit and Family Court of Australia (Division 2), State courts and the Federal Court. The Information Commissioner may intervene with the court's leave.",
      ],
    },
    {
      h2: "How this differs from an APP breach",
      body: [
        "A complaint under the Privacy Act goes to the OAIC and covers APP entities. The tort is a private civil claim in court by the person affected. The two can run side by side. Keeping the APP rules in view, such as those in our page on the [2024 amendments](/privacy-reform/privacy-amendment-act-2024-overview), is the best practical defence, because it shows lawful purposes, consent and limited access.",
      ],
    },
  ],
  checklistHeading: "Practical steps to reduce tort exposure",
  checklist: [
    "Restrict customer records to the staff who need them, and review that list every quarter.",
    "Turn on access logging for systems that hold health, financial or family information.",
    "Write a one-page rule that bans looking up customers, staff or acquaintances without a work reason.",
    "Brief new staff on the rule at induction and record that they read it.",
    "Check that any recording, camera or location tracking has a lawful purpose and a notice.",
    "Obtain and record consent before collecting sensitive information or sharing it outside normal use.",
    "Decide who investigates a suspected snooping incident and how quickly.",
    "Keep a record of apologies, corrections and remedial steps taken after an incident.",
    "Ask your insurer in writing whether a claim under Schedule 2 is covered.",
    "Review the controls above whenever you add a new system that holds personal information.",
  ],
  faqs: [
    {
      q: "Does the tort apply to small businesses?",
      a: "Yes. Schedule 2 is read separately from the rest of the Act and applies to a defendant who is any person, so the AU$3 million exemption does not remove it.",
    },
    {
      q: "Can someone sue for a data breach caused by a hacker?",
      a: "Rarely under this tort. The invasion must be intentional or reckless by the defendant. A breach through a criminal attack is mainly dealt with under APP 11 and the notifiable data breaches scheme.",
    },
    {
      q: "Is a person who sues required to prove financial loss?",
      a: "No. Clause 7(2) says the invasion is actionable without proof of damage.",
    },
    {
      q: "Does it apply to things that happened before June 2025?",
      a: "The Schedule commenced on 10 June 2025. Ask a lawyer about earlier conduct, as this page does not cover transitional questions.",
    },
  ],
  sources: [
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 2 (legislation.gov.au)", url: POLA },
    { label: "Privacy Act 1988, Schedule 2, current compilation (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: statutory tort for serious invasions of privacy", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/more-privacy-rights/statutory-tort-for-serious-invasions-of-privacy" },
  ],
  related: ["/privacy-reform/privacy-amendment-act-2024-overview", "/privacy-reform/oaic-penalty-tiers-and-infringement-notices", "/compare/small-business-exemption-vs-app-entity", "/privacy-care", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
