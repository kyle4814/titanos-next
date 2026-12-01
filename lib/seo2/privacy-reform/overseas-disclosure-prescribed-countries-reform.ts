import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "overseas-disclosure-prescribed-countries-reform",
  label: "Overseas disclosure and prescribed countries",
  title: "APP 8 Overseas Disclosure and Prescribed Countries",
  metaDescription: "The 2024 Act added a way to prescribe countries and schemes under APP 8. See what commenced, what has not been prescribed, and what cloud users should check.",
  h1: "APP 8 and prescribed countries: what the 2024 Act changed and what has not happened",
  intro: [
    "Status on 1 December 2026: the 2024 Act added a mechanism to prescribe countries and binding schemes for disclosures under APP 8, and it **commenced** on 11 December 2024. The mechanism does nothing until regulations prescribe a country or scheme. The Privacy Regulations 2025, in force from 14 November 2025, contain no such prescription when we read them on 1 December 2026.",
    "So your cloud software, offshore support team and overseas contractors are still assessed under the existing APP 8 steps. Each statement below carries its status and the date we checked. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What changed in the Act",
      body: [
        "Part 6 of Schedule 1 to the Privacy and Other Legislation Amendment Act 2024 made three changes. It inserted a new APP 8.3, which applies where the overseas recipient is subject to the laws of a prescribed country, or is a participant in a prescribed binding scheme. It added a new paragraph 8.2(aa), which lists APP 8.3 among the cases where APP 8.1 does not apply. It also added subsections 100(1A) and 100(1B) to the Privacy Act. Status: **commenced**, 11 December 2024.",
        "Before regulations can prescribe a country or scheme, the Minister must be satisfied of two things. First, that its laws or scheme protect personal information in a way that is, overall, at least substantially similar to the APPs. Second, that individuals have mechanisms they can use to enforce that protection. The regulations may attach conditions about particular entities or kinds of information.",
      ],
    },
    {
      h2: "What we checked about prescribed countries",
      body: [
        "We read the text of the Privacy Regulations 2025 on legislation.gov.au on 1 December 2026. It contains no reference to a prescribed country or binding scheme for APP 8.3. The Act itself names none either. So today, no recipient qualifies under APP 8.3, and the new paragraph has no practical effect on you.",
        "Treat that as a dated snapshot. A later amendment to the regulations would be the way a country appears, and the compiled regulations on legislation.gov.au show it.",
      ],
    },
    {
      h2: "How APP 8 works today",
      body: [
        "Status: **commenced**. When you disclose personal information to an overseas recipient, APP 8.1 requires you to take reasonable steps to ensure the recipient does not breach the APPs. Section 16C of the Privacy Act can make you accountable for the recipient's acts in some cases.",
        "APP 8.2 sets out the exceptions. One is where you reasonably believe the recipient is bound by a law or scheme that is substantially similar to the APPs and that the person can enforce. Another is where the person consents after being told expressly that APP 8.1 will not apply. There are further exceptions, such as where an Australian law requires the disclosure.",
        "Many small firms meet APP 8 without noticing, through cloud email, accounting software, customer relationship tools and offshore support. Our page on [supplier security questionnaires](/templates/supplier-security-questionnaire) helps you ask suppliers where data sits and who can reach it.",
      ],
    },
    {
      h2: "What is still only proposed",
      body: [
        "The Government response to the Privacy Act Review Report, released on 28 September 2023, agreed in principle that standard contractual clauses for transfers to non-prescribed countries should be developed and made available, as an optional tool (proposal 23.3). It also agreed in principle to strengthen the informed consent exception so entities consider the risks of disclosing overseas (proposal 23.4). Status: **proposed**.",
        "We found no passed Act or published clauses for either one on the sources listed below.",
      ],
    },
  ],
  checklistHeading: "What to do now",
  checklist: [
    "List every supplier that holds or can see personal information and where it is based.",
    "Record which suppliers store data outside Australia and in which country.",
    "Read each supplier contract for privacy, security and subcontractor terms.",
    "Ask each supplier whether support staff abroad can open customer records.",
    "Write down the reasonable steps you took under APP 8.1 for each overseas supplier.",
    "If you rely on consent, check that people are told expressly and in plain words.",
    "Name overseas disclosures in your privacy policy, with the countries where practical.",
    "Check the Privacy Regulations each quarter for any prescribed country.",
    "Keep one register of suppliers with the date of each review.",
  ],
  faqs: [
    {
      q: "Which countries are prescribed under APP 8.3?",
      a: "None that we found. The Privacy Regulations 2025 contain no prescription as at 1 December 2026, and the Act names none.",
    },
    {
      q: "Did the 2024 Act change when I can send data overseas?",
      a: "It added a mechanism that may help later. Until a country or scheme is prescribed, your obligations under APP 8.1 and 8.2 are as before.",
    },
    {
      q: "Does using a cloud service count as an overseas disclosure?",
      a: "It can, depending on how the service handles the data. The OAIC guidelines on APP 8 explain when a disclosure or a use occurs.",
    },
    {
      q: "Do small businesses have to follow APP 8?",
      a: "Generally only if they are APP entities. A business under the AU$3 million line is outside it unless an exception applies.",
    },
  ],
  sources: [
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 6 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Privacy Regulations 2025 (legislation.gov.au, read 2026-12-01)", url: "https://www.legislation.gov.au/F2025L01377/latest/text" },
    { label: "Government response to the Privacy Act Review Report, proposals 23.2 to 23.4 (ag.gov.au)", url: "https://www.ag.gov.au/sites/default/files/2023-09/government-response-privacy-act-review-report.PDF" },
    { label: "OAIC: APP guidelines, chapter 8 (cross-border disclosure)", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information" },
  ],
  related: ["/templates/supplier-security-questionnaire", "/data-breach/supplier-or-cloud-provider-breach", "/privacy-reform/privacy-amendment-act-2024-overview", "/privacy-reform/privacy-reform-timeline-2026-2027", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
