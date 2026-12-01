import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "do-i-need-cyber-insurance-small-business",
  label: "Do I need cyber insurance",
  title: "Do I Need Cyber Insurance? A Small Business Guide",
  metaDescription: "A plain way for an Australian small business to decide whether cyber insurance is worth having, tied to Privacy Act duties and the real costs of a breach.",
  h1: "Do I need cyber insurance as a small business?",
  intro: [
    "No law requires every Australian small business to hold cyber insurance. Whether you need it is a business decision: how much a serious incident would cost you, how much of that you could pay yourself, and whether a client, lender or contract expects cover. This page gives you a way to work that out.",
    "TITANOS does not sell insurance and does not give financial product advice. This is general information, not insurance or legal advice. For a decision about a specific policy, speak to a licensed broker.",
  ],
  sections: [
    {
      h2: "Start with what an incident would cost you",
      body: [
        "Think in categories rather than a total. After a ransomware attack or email takeover you may face the cost of investigators, the cost of rebuilding systems, days or weeks of lost trading, legal advice, and the cost of telling customers. If money is taken by a fake invoice, you may also lose the payment itself.",
        "Put a rough range against each, using your own turnover and wages. If you could not absorb the larger figures without borrowing or closing, that is the case for transferring some of the risk.",
      ],
    },
    {
      h2: "Where the Privacy Act fits",
      body: [
        "Many small businesses are exempt from the Privacy Act 1988 because their annual turnover is $3 million or less, but there are exceptions. The OAIC lists them, and they include businesses that provide health services, trade in personal information or are related to a larger organisation. If you are covered, you must take reasonable steps to protect the personal information you hold and notify eligible data breaches.",
        "Insurance can fund the response, but it does not meet those duties for you. Being insured does not make a breach less notifiable, and a policy may expect you to have basic controls in place.",
      ],
    },
    {
      h2: "Reasons people choose to insure",
      body: [
        "The usual drivers are practical. A client contract may require a stated level of cyber cover. A lender or landlord may ask. You may rely on one system, such as a booking platform or accounting package, so that a few days offline would hurt. Or you may hold sensitive records, and the cost of a breach response would be large compared with your cash.",
        "Cover typically includes a response service, which gives you a phone number and specialists in the first hours. For a business with no IT staff, that access can matter as much as the money.",
      ],
    },
    {
      h2: "Reasons it may not be the first spend",
      body: [
        "If you have not turned on multi-factor authentication, tested your backups or trained staff, those steps cost little and cut the chance of a claim. Some insurers will also decline or restrict cover until they are in place. Cover is not a substitute for controls, and the [ASD small business handbook](https://www.cyber.gov.au/publication/small-business-cyber-security-handbook) is a free place to start.",
        "Read exclusions before you buy. Policies often exclude things owners assume are covered, such as an upgrade of systems beyond what was lost, or losses from a control you said you had but did not. Our page on [what cyber insurance covers and excludes](/cyber-insurance/what-cyber-insurance-covers-and-excludes) explains common patterns.",
      ],
    },
    {
      h2: "A simple decision test",
      body: [
        "If an incident would stop you trading for a week, if you hold personal information about customers, or if a contract asks for cover, get quotes and compare them. If none applies and your controls are weak, fix the controls first and revisit at renewal of your other policies.",
        "Review the decision once a year. A business that did not need cover at one size or with one set of customers can need it after a new contract, a larger customer list or a move to a cloud system that everyone depends on. Put a date in the calendar and rerun the cost estimate, so the choice stays a decision rather than a default.",
      ],
    },
  ],
  checklistHeading: "Decide whether to get cover",
  checklist: [
    "List the systems your business cannot trade without.",
    "Estimate the cost of a week without them.",
    "List the personal information you hold and where it lives.",
    "Check whether the Privacy Act applies to you using the OAIC small business guidance.",
    "Read client contracts and loan terms for insurance requirements.",
    "Work out what loss you could pay from your own cash.",
    "Turn on MFA and test your backups before you apply.",
    "Request quotes with the same limit and excess from more than one source.",
    "Read the exclusions and sublimits before comparing price.",
    "Record your decision and the date to review it.",
  ],
  faqs: [
    { q: "Is cyber insurance required by law?", a: "No general Australian law requires a small business to hold it. Contracts, lenders or industry bodies may, so check what you have agreed to." },
    { q: "Does my general business policy already cover cyber events?", a: "Often it does not, or only in a limited way. Ask your broker or read the wording for cyber, data and fraud exclusions." },
    { q: "Does insurance meet my Privacy Act duties?", a: "No. The Act requires reasonable steps to protect personal information and notification of eligible breaches whether or not you are insured." },
    { q: "Can TITANOS tell me which policy to buy?", a: "No. TITANOS does not sell insurance or give financial product advice. We help you understand your exposure and prepare your evidence." },
  ],
  sources: [
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "ASD Small Business Cyber Security Handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "Privacy Act 1988, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/what-cyber-insurance-covers-and-excludes", "/cyber-insurance/cyber-insurance-vs-professional-indemnity", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
