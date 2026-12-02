import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "right-to-erasure-and-deletion-proposal",
  label: "Right to erasure and deletion",
  title: "Right to Erasure in Australia: Proposal and APP 11.2",
  metaDescription: "A general right to erasure is proposed for Australia, not law. See its status, the Government's wording and the destruction duty in APP 11.2 that applies now.",
  h1: "Right to erasure in Australia: the proposal and the duty that applies today",
  intro: [
    "Status on 1 December 2026: a general right for individuals to have their personal information erased is **proposed**, not law. The Government agreed in principle in September 2023, and no Act we found has created it. What does apply today is APP 11.2, which requires an entity to destroy or de-identify personal information it no longer needs.",
    "This page keeps the two apart, because people often quote the proposal as if it were in force. Each statement carries its status and the date we checked (1 December 2026). General information, not legal advice.",
  ],
  sections: [
    {
      h2: "The proposed right",
      body: [
        "The Government response to the Privacy Act Review Report, released on 28 September 2023, lists a group of new individual rights. One is a right to require an entity to delete or de-identify personal information (proposal 18.3). The response agrees in principle with the rights as a group, but says further consideration will be given to their scope and application because stakeholders worried they could be burdensome. Status: **proposed**.",
        "The response says the rights would be subject to exceptions (proposal 18.6). Those include requests that would be contrary to the public interest, such as freedom of expression and law enforcement, requests inconsistent with another law or a contract with the person, and requests that are technically impossible, unreasonable, frivolous or vexatious. It also lists specific erasure exceptions for law enforcement and national security. Status: **proposed**.",
        "A related proposal would have entities set their own maximum and minimum retention periods and state them in the privacy policy (proposals 21.7 and 21.8). Status: **proposed**.",
      ],
    },
    {
      h2: "What we checked for a passed Act",
      body: [
        "The legislation.gov.au version history for the Privacy Act 1988, checked on 1 December 2026, shows no amending Act that creates a right to erasure. The 2024 amending Act, which changed APP 11 in Part 5, added clause 11.3 about technical and organisational measures. It did not add a request right. The Attorney-General's Department privacy page describes the other proposals as agreed in principle and still to be progressed.",
      ],
    },
    {
      h2: "What APP 11.2 requires today",
      body: [
        "Status: **commenced**. Under APP 11.2, an APP entity that holds personal information must take reasonable steps to destroy the information or ensure it is de-identified once it no longer needs it for any purpose permitted by the APPs. There are limits: the duty does not apply to information in a Commonwealth record, or where Australian law or a court or tribunal order requires you to keep it.",
        "That duty exists without anyone asking. The proposed right would add a way for an individual to trigger deletion by request. Today an individual can ask for correction under APP 13 and for access under APP 12, and you must respond. A request to delete is not a stand-alone right, though it can prompt you to check whether you still need the data.",
        "Retention laws can pull the other way. Tax, employment and work health records have their own minimum periods, which is why a destruction schedule matters. See our page on [how long to keep customer records](/questions/how-long-to-keep-customer-records-australia) and the [retention and destruction schedule template](/templates/data-retention-and-destruction-schedule-template).",
      ],
    },
    {
      h2: "Who is bound",
      body: [
        "APP 11 binds APP entities. A small business operator under the AU$3 million turnover line is generally outside it, unless an exception applies, such as a health service provider. The [comparison of the small business exemption and APP entity status](/compare/small-business-exemption-vs-app-entity) explains the test. A business outside the APPs still gains from disposing of data it does not need, because old records are what an attacker finds in a breach.",
      ],
    },
  ],
  checklistHeading: "What to do now",
  checklist: [
    "List each kind of personal record you hold and the reason you keep it.",
    "Write the legal minimum retention period beside each kind, with the source law.",
    "Set a destroy or de-identify date for every record that has no legal reason to stay.",
    "Include backups, archived email and old devices in the schedule.",
    "Name one person who carries out destruction and records the date.",
    "Write a short procedure for when a customer asks you to delete their details.",
    "Check each deletion request against legal holds before you act on it.",
    "Tell the customer in writing what you deleted and what you kept, and why.",
    "Review the schedule once a year and after any system change.",
  ],
  faqs: [
    {
      q: "Do Australians have a right to erasure today?",
      a: "Not as a general right. APP 11.2 requires destruction or de-identification of information an entity no longer needs, but it is a duty on the entity, not a request right.",
    },
    {
      q: "Is the right to erasure going to be law?",
      a: "The Government agreed in principle in September 2023. As at 1 December 2026 we found no passed Act and no start date.",
    },
    {
      q: "Can I refuse a deletion request?",
      a: "Today there is no general right to refuse or grant, but you cannot destroy information that the law requires you to keep. Respond promptly and explain what you kept and why.",
    },
    {
      q: "Does de-identifying count as destroying?",
      a: "APP 11.2 allows either. De-identified must mean the person is no longer reasonably identifiable, which is harder to meet than it sounds.",
    },
  ],
  sources: [
    { label: "Government response to the Privacy Act Review Report, proposals 18.3, 18.6 and 21.7 (ag.gov.au)", url: "https://www.ag.gov.au/sites/default/files/2023-09/government-response-privacy-act-review-report.PDF" },
    { label: "Privacy Act 1988, Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: APP guidelines, chapter 11 (security of personal information)", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
    { label: "Attorney-General's Department: privacy (checked 2026-12-01)", url: "https://www.ag.gov.au/rights-and-protections/privacy" },
  ],
  related: ["/questions/how-long-to-keep-customer-records-australia", "/templates/data-retention-and-destruction-schedule-template", "/compare/small-business-exemption-vs-app-entity", "/privacy-reform/privacy-reform-timeline-2026-2027", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
