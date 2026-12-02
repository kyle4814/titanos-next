import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "what-is-the-penalty-for-a-data-breach-in-australia",
  label: "Penalty for a data breach in Australia",
  title: "Penalty for a Data Breach in Australia",
  metaDescription: "A data breach itself is not fined. Penalties follow a failure to protect, assess or report. The three Privacy Act tiers, up to AU$50 million, explained.",
  h1: "What is the penalty for a data breach in Australia?",
  intro: [
    "Having a data breach is not, on its own, an offence. The Privacy Act 1988 penalises the failures around it: not taking reasonable steps to protect personal information, not assessing a suspected breach, or not telling people and the Office of the Australian Information Commissioner (OAIC) when you must. For a company, the ceiling for a serious interference with privacy is the greatest of AU$50 million, three times the benefit obtained, or 30 per cent of adjusted turnover in the breach period.",
    "Those figures took effect on 11 December 2024 under the Privacy and Other Legislation Amendment Act 2024. This page sets out the three tiers as written in the Act, who can apply them, what else can follow a breach, and how a small business keeps its own exposure low. Amounts and section numbers were read against the Act's current compilation on legislation.gov.au and the OAIC's published guidance. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "A breach is not the penalty, the failure is",
      body: [
        "The Act regulates how an entity handles personal information. A criminal attacker who steals your customer file has committed an offence, but you have only interfered with privacy if you fell short of an obligation, such as the security duty in Australian Privacy Principle (APP) 11 or the notification duties in Part IIIC. That is why two businesses hit by the same attack can face very different outcomes.",
        "The OAIC looks at what you did before, during and after the event. Records that show sensible controls, quick containment and honest notification count in your favour. Gaps in all three are what regulators and courts have pointed to.",
      ],
    },
    {
      h2: "The three tiers in the Act",
      body: [
        "Section 13G covers a serious interference with privacy. A body corporate faces the greatest of AU$50 million, three times the value of the benefit obtained from the conduct if a court can work it out, or 30 per cent of adjusted turnover during the breach turnover period if it cannot. A person who is not a body corporate faces up to AU$2.5 million. A court weighs matters such as the sensitivity of the information, the number of people affected, and whether practices were missing.",
        "Section 13H is the middle tier: an interference that is not serious, with a maximum of 2,000 penalty units. Section 13K is the lowest, listing specific administrative failures such as a missing privacy policy or a failed breach statement, each with a maximum of 200 penalty units and open to an infringement notice. The value of a penalty unit is set by section 4AA of the Crimes Act 1914 and changes over time, so check the current figure before quoting dollars.",
      ],
      table: {
        caption: "Privacy Act penalty tiers as amended from 11 December 2024",
        head: ["Tier", "Section", "Maximum", "Decided by"],
        rows: [
          ["Serious interference", "13G", "Body corporate: AU$50 million, 3 times the benefit, or 30% of adjusted turnover. Others: AU$2.5 million", "A court"],
          ["Interference, not serious", "13H", "2,000 penalty units", "A court"],
          ["Listed administrative failure", "13K", "200 penalty units", "Infringement notice or a court"],
        ],
      },
    },
    {
      h2: "Who applies a penalty",
      body: [
        "The OAIC investigates, but only a court orders a civil penalty under the higher tiers. The Commissioner can apply to the Federal Court or the Federal Circuit and Family Court, and can also issue an infringement notice for a listed section 13K failure. The Commissioner can also accept an enforceable undertaking or make a determination after a complaint.",
        "Affected people have their own path. They can complain to the OAIC, and a court that finds a civil penalty provision breached can order the entity to compensate people for loss. Our page on [OAIC penalty tiers and infringement notices](/privacy-reform/oaic-penalty-tiers-and-infringement-notices) goes through the notice process in more detail.",
      ],
    },
    {
      h2: "Costs that are not penalties",
      body: [
        "For most small firms the largest bill after a breach is not a penalty. It is the forensic work, the lost days, customer churn, legal fees and the time spent notifying people. Cyber insurance may cover some of these, though policies often exclude fines where the law does not allow them to be insured, so read the wording.",
      ],
      bullets: [
        "Investigation and clean-up of affected systems.",
        "Notifying people and, where relevant, credit monitoring for them.",
        "Legal advice and regulator correspondence.",
        "Lost trading time and reputational damage.",
        "Claims from people who suffered loss.",
      ],
    },
    {
      h2: "Do these penalties reach small businesses",
      body: [
        "Penalties follow the obligations, so they reach any business bound by the Act. An organisation with annual turnover of AU$3 million or less is usually outside the APPs, but not if it provides a health service, trades in personal information, or falls under another listed exception. See [whether the Privacy Act applies under AU$3 million](/questions/does-the-privacy-act-apply-under-3-million-turnover) before assuming you are exempt.",
      ],
    },
  ],
  checklistHeading: "Lowering your penalty exposure",
  checklist: [
    "Confirm whether your business is bound by the Australian Privacy Principles.",
    "Write down the practices and systems that protect personal information, with dates.",
    "Turn on multi-factor authentication for email and any system holding customer data.",
    "Keep a current privacy policy and test your opt-out and correction processes.",
    "Prepare a breach response plan with named roles before you need it.",
    "Keep a breach register and record each assessment and its reasoning.",
    "Know your insurer's notice period and its exclusions for fines.",
    "Review how long you keep personal information and delete what you no longer need.",
    "If a notice arrives from the OAIC, record the date and get legal advice before the deadline.",
  ],
  faqs: [
    {
      q: "What is the maximum fine for a data breach in Australia?",
      a: "For a company, the greatest of AU$50 million, three times the benefit obtained, or 30 per cent of adjusted turnover in the breach period, for a serious interference with privacy. That ceiling is set for a court, not an automatic fine.",
    },
    {
      q: "Can the OAIC fine me on the spot?",
      a: "Only for the listed section 13K failures, through an infringement notice. The higher tiers need court proceedings.",
    },
    {
      q: "Is there a penalty if I report a breach?",
      a: "Reporting is a legal duty for an eligible data breach, and honest, prompt notification is the safest position. Failing to report is what the Act treats as a further interference with privacy.",
    },
    {
      q: "Do these figures apply to sole traders?",
      a: "The AU$2.5 million cap applies to a person who is not a body corporate, but only where the Act applies to the business at all, which is often not the case below AU$3 million turnover.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 13G, 13H and 13K (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Crimes Act 1914, section 4AA, penalty unit (legislation.gov.au)", url: "https://www.legislation.gov.au/C1914A00012/latest/text" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/privacy-reform/oaic-penalty-tiers-and-infringement-notices", "/questions/what-is-a-notifiable-data-breach", "/questions/does-the-privacy-act-apply-under-3-million-turnover", "/questions/do-i-need-a-data-breach-register", "/privacy-care", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
