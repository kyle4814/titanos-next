import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "overseas-disclosure-and-prescribed-countries",
  label: "Overseas disclosure and prescribed countries",
  title: "APP 8 Overseas Disclosure and Prescribed Countries",
  metaDescription: "The 2024 amendments added a prescribed countries exception to APP 8. What it says, why it has no effect yet, and what cloud and offshore support users must do.",
  h1: "Overseas disclosure after the 2024 Act: APP 8, prescribed countries and your cloud tools",
  intro: [
    "The Privacy and Other Legislation Amendment Act 2024 added a new way out of Australian Privacy Principle 8: if the overseas recipient is subject to the laws of a country prescribed by the regulations, or takes part in a prescribed binding scheme, the usual APP 8.1 steps do not apply. It started on 11 December 2024. It does nothing for you yet unless a country has actually been prescribed, and in the Privacy Regulations 2025 as made, none was.",
    "So for a business with an overseas software vendor, an offshore support desk or a cloud service that stores data abroad, the existing duties still decide what you must do. This page sets out APP 8.1, the accountability rule in section 16C, the full list of exceptions, how the new one is meant to work, and a practical way to map your overseas flows.",
  ],
  sections: [
    {
      h2: "What APP 8.1 requires",
      body: [
        "Before an APP entity discloses personal information about an individual to a person who is not in Australia or an external Territory, and who is not the entity or the individual, the entity must take such steps as are reasonable in the circumstances to ensure the overseas recipient does not breach the Australian Privacy Principles (other than APP 1) in relation to that information. In practice the usual step is a contract that binds the recipient to handle the information in line with the APPs.",
        "Section 16C backs this with accountability. If APP 8.1 applies, the APPs do not apply to the overseas recipient under the Act, and the recipient does something that would breach the APPs if they did apply, then the act is treated as done by your entity and as your breach. A supplier's mistake abroad can therefore become your contravention.",
      ],
    },
    {
      h2: "The exceptions in APP 8.2, including the new one",
      body: [
        "APP 8.1 does not apply where one of the APP 8.2 exceptions is met. The table lists those that matter to a private business and flags the one added in 2024.",
      ],
      table: {
        caption: "Main APP 8.2 exceptions for organisations",
        head: ["Exception", "What you need", "Practical note"],
        rows: [
          ["8.2(a) similar law or scheme", "A reasonable belief that the recipient is subject to a law or binding scheme at least substantially similar to the APPs, and that individuals can enforce it", "You carry the burden of forming and recording that belief"],
          ["8.2(aa) prescribed country or scheme (new)", "The recipient is subject to the laws of a country, or takes part in a binding scheme, prescribed by the regulations, and any conditions are met", "No use until a country or scheme is prescribed"],
          ["8.2(b) informed consent", "You expressly tell the individual that if they consent, APP 8.1 will not apply, and they then consent", "Must be express, informed and specific. A general line in terms and conditions does not meet it"],
          ["8.2(c) required by law", "The disclosure is required or authorised by or under an Australian law or a court order", "Rarely relevant to supplier choices"],
          ["8.2(d) permitted general situation", "One of the listed situations, such as a serious threat, applies", "Narrow and situational"],
        ],
      },
    },
    {
      h2: "How prescribing a country is meant to work",
      body: [
        "Section 100(1A) says that before regulations prescribe a country or binding scheme for APP 8.3, the Minister must be satisfied that its laws or the scheme protect personal information in a way that is, overall, at least substantially similar to the APPs, and that individuals can access mechanisms to enforce that protection. Section 100(1B) lets the regulations attach conditions, either to a specified entity or class of entities, or to a specified kind of personal information.",
        "The consequence is that a prescribed country could be limited, for example to certain sectors or data types. Do not assume that a country being prescribed would clear every disclosure to it. And note the subclause applies to disclosures made after 11 December 2024, regardless of when the information was collected.",
      ],
    },
    {
      h2: "The current position: no country is prescribed",
      body: [
        "The Privacy Regulation 2013 was replaced by the Privacy Regulations 2025, made on 13 November 2025 and starting on 1 April 2026. The regulations as made deal with credit reporting, personal information in emergencies and disasters, small business operators and state authorities treated as organisations, and some APP 9 exceptions. They do not prescribe any country or binding scheme for APP 8.3. The Federal Register of Legislation is where a later amendment would appear, so check it before you rely on this page.",
        "Until then, every overseas disclosure rests on APP 8.1 steps or another exception. A business cannot decide that a friendly country is safe on its own. It can form a reasonable belief under 8.2(a), but that is a judgement you must be able to defend.",
      ],
    },
    {
      h2: "Cloud tools, offshore support and your privacy policy",
      body: [
        "Whether handing information to a cloud or software provider counts as a disclosure rather than a use depends on facts such as how much control you keep, and OAIC guidance on APP 8 and the meaning of disclosure sets out its approach. Rather than argue the point after a breach, treat any service where data is stored or can be viewed outside Australia as an overseas flow, and document the contract steps you took. Offshore support staff who can see customer records through a remote session are worth including in that map.",
        "Transparency rules sit alongside. Your APP privacy policy must say whether you are likely to disclose personal information to overseas recipients and, if so, the countries where they are likely to be located if it is practicable to specify them. A collection notice under APP 5 must also say whether you are likely to disclose to overseas recipients. A tool added after the policy was written is the common gap.",
      ],
    },
  ],
  checklistHeading: "Mapping and controlling overseas flows",
  checklist: [
    "List every supplier that stores, processes or can view personal information, and note the country or countries involved.",
    "Separate suppliers that only hold data in Australia from those with any overseas storage, processing or support access.",
    "For each overseas supplier, read the contract for terms that bind them to APP-consistent handling, breach notice and deletion on exit.",
    "Where terms are weak, ask for an addendum or choose an Australian region in the product settings.",
    "Record the basis you rely on for each flow: APP 8.1 steps, a reasoned belief under 8.2(a), or another exception.",
    "Use consent under 8.2(b) sparingly. You must expressly tell the person that APP 8.1 will not apply if they consent, which is hard to do well at scale.",
    "Update the privacy policy and collection notices with the countries, where practicable.",
    "Check the Privacy Regulations each year in case a country or binding scheme has been prescribed, and note any conditions.",
    "Re-run the map whenever you add a new software tool or support provider.",
  ],
  faqs: [
    {
      q: "Which countries are prescribed under APP 8.3?",
      a: "None, in the Privacy Regulations 2025 as made. The Act allows the regulations to prescribe countries and binding schemes, but the Regulations did not do so when they started on 1 April 2026. Check the Federal Register for amendments.",
    },
    {
      q: "Is my data in an overseas cloud region a disclosure?",
      a: "It can be, and the answer turns on the facts, including the control you keep. The safer course is to treat it as an overseas flow, put contract terms in place and say so in your privacy policy.",
    },
    {
      q: "Does APP 8 apply to a small business under AU$3 million?",
      a: "Only if the Privacy Act applies to it. Some small businesses are covered, such as health service providers and businesses that disclose personal information for a benefit, service or advantage.",
    },
    {
      q: "If a supplier overseas is breached, am I liable?",
      a: "Possibly. Under section 16C an overseas recipient's act that would breach the APPs can be treated as your breach where APP 8.1 applied and the APPs do not otherwise apply to the recipient.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Schedule 1 APP 8, APP 1.4 and sections 16C and 100 (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 6 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Privacy Regulations 2025 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2025L01377/latest/text" },
    { label: "OAIC: APP Guidelines Chapter 8, cross-border disclosure of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information/" },
  ],
  related: ["/privacy-reform/privacy-amendment-act-2024-overview", "/privacy-reform/app-11-technical-and-organisational-measures", "/templates/supplier-security-questionnaire", "/templates/privacy-policy-checklist", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
