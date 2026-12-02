import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "fair-and-reasonable-test-proposal",
  label: "The fair and reasonable test proposal",
  title: "The Fair and Reasonable Test: Proposal Status",
  metaDescription: "The proposed fair and reasonable test for personal information is not law yet. See its status, the Government's wording and how APP 3 and APP 6 work today.",
  h1: "The proposed fair and reasonable test: status and what applies today",
  intro: [
    "Status on 1 December 2026: the fair and reasonable test is **proposed**, not law. The Government agreed in principle to it in September 2023, and the Privacy and Other Legislation Amendment Act 2024 did not insert it. Today the Australian Privacy Principles still decide what you may collect, use and disclose.",
    "This page explains what the test would do, what the Government has said about it, and which rules apply while it remains a proposal. Each statement carries its status and the date we checked (1 December 2026). General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What is proposed",
      body: [
        "The Government response to the Privacy Act Review Report, released on 28 September 2023, agreed in principle to a requirement that collections, uses and disclosures of personal information must be fair and reasonable in the circumstances (proposal 12.1). It also agreed in principle to a list of legislated factors for judging that (proposal 12.2). Status: **proposed**.",
        "The response says the test would apply whether or not the person consented (proposal 12.3), and that it would not apply to the exceptions in APP 3.4 and APP 6.2(b) to (e). It would also repeal the reference to a fair means of collection in APP 3.5. Status: **proposed**.",
        "In the Government's words, an entity would still be allowed to collect personal information, but the impact on individuals and the public interest in privacy would be weighed beside the entity's own interest. It names complex processing such as screen scraping and AI as the reason. The response also links the test to dark patterns, where a design nudges people towards more intrusive settings.",
      ],
    },
    {
      h2: "What we checked for a passed Act",
      body: [
        "The legislation.gov.au version history for the Privacy Act 1988, checked on 1 December 2026, shows no amending Act that inserts a general fair and reasonable requirement. The Attorney-General's Department privacy page, checked the same day, describes the proposals agreed in principle as still to be progressed.",
        "A bill could be introduced at any time, so treat this as a dated snapshot. Parliament's bills search is where a new bill would first appear.",
      ],
    },
    {
      h2: "The rules that apply today",
      body: [
        "Status: **commenced**. APP 3.2 says an organisation may collect personal information only if it is reasonably necessary for one or more of its functions or activities. APP 3.5 requires collection by lawful and fair means, and APP 3.6 requires collection from the individual unless it is unreasonable or impracticable to do so.",
        "APP 6 limits use and disclosure to the purpose of collection unless an exception applies, such as consent or a related secondary purpose the person would reasonably expect. APP 5 requires you to tell people about collection. Together these give a regulator a way to challenge poor practice now, even though no general fairness test exists.",
        "The existing page on [APP 1 and privacy policies](/templates/privacy-policy-checklist) shows what your notice must say, and the [collection notice template](/templates/collection-notice-template) turns that into wording.",
      ],
    },
    {
      h2: "What a small firm can do before it arrives",
      body: [
        "If the test is enacted, the questions it asks are ones you can already answer. Why do we collect this item, what does the customer expect, what could go wrong for them, and could we do the job with less? Writing the answers now costs an afternoon and also supports your APP 3 position.",
        "Pay attention to tools that gather data in the background, such as tracking pixels, call recording, loyalty schemes and AI notetakers. They are the areas the Government response singles out.",
      ],
    },
  ],
  checklistHeading: "What to do now",
  checklist: [
    "List every item of personal information you collect on forms, calls and apps.",
    "Beside each item, write the business purpose that makes it reasonably necessary.",
    "Remove fields that you collect out of habit and never use.",
    "Check that your collection notice says what you collect, why, and who gets it.",
    "Review any tracking pixels, session recording or analytics tools on your website.",
    "Check consent wording is plain and not pre-ticked or buried in terms.",
    "List uses that a customer might not expect, and either stop them or tell people.",
    "Record the date of each review and who did it.",
    "Check the Attorney-General's Department privacy page each quarter for a bill.",
  ],
  faqs: [
    {
      q: "Is the fair and reasonable test law?",
      a: "No. As at 1 December 2026 it is a proposal the Government agreed to in principle in September 2023. We found no passed Act that creates it.",
    },
    {
      q: "Does consent make something fair and reasonable?",
      a: "Under the proposal, no. The Government response says the test would apply even where consent was obtained. Today, consent is a separate matter under APP 3 and APP 6.",
    },
    {
      q: "Does the test apply to small businesses?",
      a: "Only if the small business exemption is also removed, or the business falls into an exception. Neither has happened as at the date we checked.",
    },
    {
      q: "What should I do while it is only a proposal?",
      a: "Follow the current APPs, keep collection to what you need and record the reasons. That position already helps under APP 3.",
    },
  ],
  sources: [
    { label: "Government response to the Privacy Act Review Report, proposals 12.1 to 12.3 (ag.gov.au)", url: "https://www.ag.gov.au/sites/default/files/2023-09/government-response-privacy-act-review-report.PDF" },
    { label: "Attorney-General's Department: privacy (checked 2026-12-01)", url: "https://www.ag.gov.au/rights-and-protections/privacy" },
    { label: "Privacy Act 1988, Schedule 1 APPs 3 and 6 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: Australian Privacy Principles guidelines, chapter 3 (APP 3)", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-3-app-3-collection-of-solicited-personal-information" },
  ],
  related: ["/templates/collection-notice-template", "/templates/privacy-policy-checklist", "/privacy-reform/privacy-amendment-act-2024-overview", "/privacy-reform/privacy-reform-timeline-2026-2027", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
