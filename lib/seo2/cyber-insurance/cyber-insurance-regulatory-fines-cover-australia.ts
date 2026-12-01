import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-regulatory-fines-cover-australia",
  label: "Regulatory fines cover",
  title: "Does Cyber Insurance Cover Regulatory Fines in Australia?",
  metaDescription: "Whether privacy penalties can be insured in Australia, what regulatory cover usually pays for, and the wording to check before you rely on it.",
  h1: "Regulatory fines and cyber insurance in Australia: what is and is not covered",
  intro: [
    "After a data breach, owners often ask one question first: if the regulator fines us, will the insurer pay? The honest answer is that it depends on the wording of your policy, on the type of penalty and on whether the law allows that risk to be insured at all. Brochures say regulatory cover, and the detail sits in the definitions and exclusions.",
    "This page explains what the Privacy Act can impose, what regulatory sections of cyber policies tend to include, and the questions to put to your broker. TITANOS does not sell insurance or give financial product advice. This is general information, not insurance or legal advice, and it does not say whether any particular penalty is insurable.",
  ],
  sections: [
    {
      h2: "What the regulator can actually do",
      body: [
        "The Office of the Australian Information Commissioner (OAIC) regulates the Privacy Act 1988. Its powers include investigating a possible interference with privacy, making determinations, accepting enforceable undertakings and applying to the Federal Court for civil penalties for serious or repeated interferences with privacy. The Privacy Act sets the maximum amounts for a company, and they have been raised in recent years.",
        "More recent amendments added further enforcement tools, including infringement notices for some lesser breaches. Our page on the [OAIC penalty tiers and infringement notices](/privacy-reform/oaic-penalty-tiers-and-infringement-notices) summarises them. Read the Act itself for the current figures instead of relying on a summary, including ours.",
      ],
    },
    {
      h2: "What regulatory cover usually includes",
      body: [
        "Cyber policies that offer a regulatory section commonly describe cover for the costs of responding to a regulator's investigation or request, such as legal fees and the cost of producing documents. Some describe cover for fines and penalties, usually only where the law permits them to be insured. Many policies are silent or exclude penalties altogether.",
        "A sublimit may apply, which is a lower cap for that part of the policy. A policy with a large overall limit can still pay only a small amount for regulatory matters. Look for the sublimit and the retention, which is the amount you pay first, on the schedule.",
      ],
    },
    {
      h2: "Why insurability is not simple",
      body: [
        "Whether a penalty can be insured is a legal question, and it can depend on the nature of the penalty and the conduct behind it. Policies often use phrases such as where insurable by law, and that wording leaves the question open until a claim is made. A broker or lawyer can tell you how an insurer has treated the point, which is better evidence than the marketing summary.",
        "Defence costs and penalties are separate. A policy may pay to defend an investigation without paying any resulting penalty, so a yes to regulatory cover tells you little until you know which of the two is meant.",
      ],
    },
    {
      h2: "Cover does not replace compliance",
      body: [
        "The strongest protection against a penalty is a business that took reasonable steps to protect personal information and responded properly to a breach. Australian Privacy Principle 11 requires reasonable steps to secure personal information, and the notifiable data breach scheme requires an assessment and notification of eligible breaches. Insurance that pays a cost does not remove the obligation, and a late or missing notice is its own problem. See [how long you have to notify a data breach](/questions/how-long-do-i-have-to-notify-a-data-breach).",
      ],
    },
    {
      h2: "Questions to ask before you buy",
      body: [
        "Ask whether the policy covers regulatory defence costs, whether it covers penalties and on what basis, what the sublimit and retention are, and whether cover depends on the insurer's consent before you speak to the regulator. Ask for the answers in writing, and ask what would stop a regulatory claim from being paid, such as a misstatement on the application.",
      ],
    },
  ],
  checklistHeading: "Check your regulatory cover",
  checklist: [
    "Find the regulatory section in your policy schedule and wording.",
    "Note the sublimit and the retention that apply to it.",
    "Check whether it pays investigation defence costs, penalties or both.",
    "Look for the phrases where insurable by law or to the extent permitted.",
    "Check whether you must tell the insurer before contacting a regulator.",
    "Read the exclusions for deliberate acts and known circumstances.",
    "Ask your broker how the insurer has treated a privacy matter before.",
    "Confirm what your own notification duties are under the Privacy Act.",
    "Record your reasonable security steps with dated evidence.",
    "Review the wording again at renewal.",
  ],
  faqs: [
    { q: "Will my cyber policy pay an OAIC penalty?", a: "It may or may not. Some policies cover penalties where the law allows, and others exclude them. You cannot tell from a general product summary, so read the regulatory section and exclusions and ask your broker to confirm in writing." },
    { q: "Does cyber insurance pay for talking to the regulator?", a: "Some policies cover legal costs of responding to a regulator's investigation or enquiry. Check whether the insurer must approve the legal adviser and whether notifying the insurer first is a condition." },
    { q: "Is a small business exposed to privacy penalties?", a: "It can be. The Privacy Act applies to many businesses with annual turnover over three million dollars and to some smaller ones, such as health service providers. See the OAIC's small business guidance to check where you fall." },
    { q: "Can a misstatement on my application affect regulatory cover?", a: "Yes, it can affect any claim. The Insurance Contracts Act sets a duty of disclosure and gives insurers remedies if it is not met, so answer the application carefully and keep evidence." },
  ],
  sources: [
    { label: "Privacy Act 1988, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/what-cyber-insurance-covers-and-excludes", "/privacy-reform/oaic-penalty-tiers-and-infringement-notices", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
