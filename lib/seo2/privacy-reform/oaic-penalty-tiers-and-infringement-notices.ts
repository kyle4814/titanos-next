import type { Seo2Entry } from "@/lib/seo2/types";

const PA = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "oaic-penalty-tiers-and-infringement-notices",
  label: "OAIC penalty tiers and infringement notices",
  title: "OAIC Penalty Tiers and Infringement Notices Explained",
  metaDescription: "Privacy Act penalties now have three tiers plus infringement and compliance notices. See what triggers each, the maximums in the Act and how to reduce exposure.",
  h1: "OAIC penalty tiers and infringement notices: what each one means for a business",
  intro: [
    "Since 11 December 2024 the Privacy Act has had three enforcement tiers instead of one. A serious interference with privacy can attract a penalty of up to AU$50 million for a company. An interference that is not serious can attract up to 2,000 penalty units. And a list of basic administrative failures can be met with an infringement notice or a compliance notice instead of court action.",
    "The figures below come from sections 13G, 13H, 13K, 80UB and 80UC of the Privacy Act 1988 as amended by the Privacy and Other Legislation Amendment Act 2024. The maximum is a ceiling set for a court, not a price list.",
  ],
  sections: [
    {
      h2: "Tier one: serious interference, section 13G",
      body: [
        "A person who is not a body corporate faces a maximum of AU$2.5 million. A body corporate faces the greatest of three amounts: AU$50 million; three times the value of the benefit obtained that is reasonably attributable to the conduct, if the court can determine it; or, if it cannot, 30 percent of the entity's adjusted turnover during the breach turnover period.",
        "Subsection 13G(1B) lists what a court may weigh in deciding whether an interference is serious: the kind and sensitivity of the information, the consequences for the individual, how many people were affected, whether a child or a person experiencing vulnerability was involved, whether it was repeated or continuous, and whether the entity failed to put in place practices, procedures and systems to comply.",
      ],
    },
    {
      h2: "Tier two: any interference, section 13H",
      body: [
        "Section 13H makes any interference with the privacy of an individual a civil penalty provision, with a maximum of 2,000 penalty units. If a court finds an interference but is not satisfied that it is serious, section 13J lets it make an order under 13H instead. The value of a penalty unit is set by section 4AA of the Crimes Act 1914 and changes over time, so check the current figure before you quote a dollar amount.",
      ],
    },
    {
      h2: "Tier three: listed breaches, section 13K",
      body: [
        "Section 13K lists the failures that can be handled by infringement notice or compliance notice: not having an APP privacy policy (1.3), policy content (1.4), allowing anonymity where lawful (2.1), written notice of certain uses or disclosures (6.5), the opt-out rules for direct marketing (7.2(c), 7.3(c), 7.3(d), 7.7(a), 7.7(b)), and responding to correction requests (13.5). APP 1.7, the automated decision wording starting 10 December 2026, was added to the list by Part 15. A non-compliant eligible data breach statement under section 26WK is also covered.",
        "The maximum for a section 13K contravention is 200 penalty units. For a listed corporation, an infringement notice for one alleged contravention states 200 penalty units, and for several it states 200 multiplied by the number of contraventions.",
      ],
    },
    {
      h2: "Compliance notices and court orders",
      body: [
        "Under section 80UC the Commissioner, or a senior staff member, who reasonably believes an entity breached section 13K can give a notice specifying the actions or steps required within a reasonable period. The entity may apply to the Federal Court or the Federal Circuit and Family Court for review. Complying is not an admission, and a compliance notice and an infringement notice cannot both stand for the same contravention.",
        "Separately, section 80UA lets a court that has found a civil penalty provision breached order the entity to redress loss, pay damages to affected people, change its practices or publish a statement. Applications can be made within 6 years by an affected person or the Commissioner.",
      ],
      table: {
        caption: "Enforcement tiers at a glance",
        head: ["Tier", "Provision", "Maximum", "Typical trigger"],
        rows: [
          ["Serious", "13G", "AU$50m, 3x benefit, or 30% adjusted turnover if benefit cannot be determined (company); AU$2.5m (other)", "Large, sensitive, repeated or careless failures"],
          ["Any interference", "13H", "2,000 penalty units", "An interference that is not serious"],
          ["Listed breach", "13K", "200 penalty units", "No policy, ignored opt-out, ignored correction request"],
        ],
      },
    },
    {
      h2: "What this means for a small firm",
      body: [
        "For an APP entity with modest turnover, the tier most likely to matter is the third. A missing or stale privacy policy and an unsubscribe link that does not work are easy for a regulator to show. They are also easy to fix, which is why the [privacy policy question](/questions/do-i-need-a-privacy-policy) is a good first check. The penalty scale is a reason to document your steps, since a failure to have practices and systems is itself a factor in the serious tier.",
      ],
    },
  ],
  checklistHeading: "Steps that lower enforcement exposure",
  checklist: [
    "Confirm your APP privacy policy exists, is current and covers every APP 1.4 item.",
    "Test every unsubscribe link and confirm opt-outs are honoured within a reasonable period.",
    "Name who handles access and correction requests, and record each request and its outcome.",
    "Where lawful, let people deal with you without giving their name.",
    "Check written notice is given when you use or disclose information for an enforcement purpose.",
    "Record the practices, procedures and systems you use to comply, with dates.",
    "Prepare a breach statement template so any notification is complete the first time.",
    "Plan for the 10 December 2026 automated decision disclosure if it applies to you.",
    "If you receive a notice, record the date and get legal advice before the period ends.",
  ],
  faqs: [
    {
      q: "What is the top penalty available under the Privacy Act today?",
      a: "For a serious interference by a company, the greatest of AU$50 million, three times the benefit obtained where a court can determine it, or otherwise 30 percent of adjusted turnover in the breach turnover period. For other persons it is AU$2.5 million.",
    },
    {
      q: "Can the OAIC fine me directly?",
      a: "For the listed section 13K breaches it can issue an infringement notice. For the higher tiers a court makes the penalty order after proceedings.",
    },
    {
      q: "Does the AU$3 million small business exemption cover these penalties?",
      a: "Penalties follow the obligations. An exempt small business is generally not bound by the APPs, but exceptions such as health providers apply, so confirm your status first.",
    },
    {
      q: "What is a compliance notice?",
      a: "A written notice from the Commissioner requiring set action within a stated period. Failing to comply can itself be a civil penalty contravention of up to 200 penalty units.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 13G, 13H, 13J, 13K, 80UA, 80UB and 80UC (legislation.gov.au)", url: PA },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Parts 8, 9 and 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Crimes Act 1914, section 4AA, value of a penalty unit (legislation.gov.au)", url: "https://www.legislation.gov.au/C1914A00012/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
  related: ["/privacy-reform/privacy-amendment-act-2024-overview", "/privacy-reform/automated-decision-making-transparency", "/questions/do-i-need-a-privacy-policy", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
