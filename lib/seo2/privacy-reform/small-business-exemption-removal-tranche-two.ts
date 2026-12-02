import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "small-business-exemption-removal-tranche-two",
  label: "Small business exemption removal: where it stands",
  title: "Small Business Exemption Removal: Status and Dates",
  metaDescription: "Has Australia removed the small business exemption from the Privacy Act? See what is law, what is only agreed in principle, and what to do in the meantime.",
  h1: "Small business exemption removal: what is law, what is proposed, and what to do now",
  intro: [
    "Status on 1 December 2026: the small business exemption has not been removed. Section 6D of the Privacy Act 1988 still treats a business with annual turnover of AU$3 million or less as a small business operator, and the 2024 amending Act did not change that. Removal is a **proposed** reform that the Government has agreed to in principle, with no passed Act and no start date that we could find.",
    "This page separates the three things people mix together: what is in force, what is passed but not yet in force, and what is only proposed. Each statement carries its status and the date we checked it (1 December 2026). General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What the Government has actually said",
      body: [
        "On 28 September 2023 the Government released its response to the Privacy Act Review Report. It agreed in principle that the small business exemption should be removed (proposal 6.1), but only after further consultation with small businesses and their representatives. The response also says removal should come with a transition period and with support such as guidance and e-learning. Status: **proposed**.",
        "The same response agreed in principle to a shorter-term step (proposal 6.2): small businesses that carry out high-risk activities, such as collecting biometric information for automated verification or identification, and small businesses that trade in personal information, would lose the right to rely on the exemption. Status: **proposed**. The trade in personal information limb already exists in the Act today, so the practical new piece is the biometric one.",
        "The Attorney-General's Department privacy page, checked on 1 December 2026, says the Privacy and Other Legislation Amendment Act 2024 progressed 23 proposals from the response, and that the Attorney-General has committed to continue advancing the proposals agreed in principle. It does not list a second bill for removal of the exemption.",
      ],
    },
    {
      h2: "What we checked for a passed Act",
      body: [
        "The legislation.gov.au version history for the Privacy Act 1988, checked on 1 December 2026, lists these amending instruments since 2024: the 2024 Amendment Act (commenced in stages from 11 December 2024, with the tort from 10 June 2025 and Part 15 from 10 December 2026), a 2025 national intelligence oversight Act, and a 2026 gambling reform Act. None of them is a package removing the small business exemption.",
        "That is a check of passed law. It does not tell you whether a bill has been introduced, which you can follow on the Parliament of Australia website. If a bill appears, the commencement table in its section 2 is the document that matters, because it sets the date.",
      ],
    },
    {
      h2: "What applies to a small business today",
      body: [
        "Status: **commenced**. A small business operator is generally outside the Australian Privacy Principles, but the exemption has exceptions. These include businesses that provide a health service and hold health information, businesses that trade in personal information, contractors under Commonwealth contracts, and those that are credit reporting bodies. Our comparison of [the small business exemption and APP entity status](/compare/small-business-exemption-vs-app-entity) walks through each limb.",
        "Two obligations sit outside the exemption for many small firms. The tort for serious invasions of privacy, commenced on 10 June 2025, applies to any person, and the Notifiable Data Breaches scheme reaches small businesses that hold tax file number information. See our page on the [statutory tort](/privacy-reform/statutory-tort-serious-invasions-of-privacy).",
      ],
      bullets: [
        "Turnover test: annual turnover of AU$3 million or less for a financial year.",
        "A business can be inside the exemption for most things and outside it for one activity.",
        "Voluntary opt-in is possible, and some businesses choose it to win larger customers.",
      ],
    },
    {
      h2: "How to prepare without waiting for a start date",
      body: [
        "The Government response itself says small businesses would need time and support, so a sensible plan is modest and cheap. Know what personal information you hold, where it lives, who can reach it and when you delete it. Those four answers cover most of what any future obligation would ask of you, and they already help against a breach.",
        "Customers and larger buyers do not wait for the law. Many ask suppliers to show how they handle personal information, which is a commercial reason to be ready early. See the page on [whether the Privacy Act applies under AU$3 million turnover](/questions/does-the-privacy-act-apply-under-3-million-turnover).",
      ],
    },
  ],
  checklistHeading: "What to do now",
  checklist: [
    "Write down your annual turnover for the last financial year and the date you checked it.",
    "Check each exception to the exemption against your activities, and record the result.",
    "List the personal information you hold, in one register, with where it is stored.",
    "Note who can access each system and remove access that is no longer needed.",
    "Turn on multi-factor authentication for email and any system holding customer records.",
    "Set a deletion date for each kind of record, with the legal reason for keeping it.",
    "Check if you collect biometrics, such as face scans for entry or timekeeping.",
    "Draft a short privacy policy, even though you may not yet be required to have one.",
    "Add a diary date each quarter to check the Attorney-General's Department privacy page.",
    "Record each check in the register so you can show what you knew and when.",
  ],
  faqs: [
    {
      q: "Is the small business exemption gone?",
      a: "No. As at 1 December 2026 the exemption in the Privacy Act 1988 is unchanged. Removal is an agreed in principle proposal from September 2023, with no passed Act we could find.",
    },
    {
      q: "Is there a date when small businesses will be covered?",
      a: "We found no date. The Government response says removal should follow consultation and include a transition period, so any start date would be set in a future Act.",
    },
    {
      q: "Does the exemption protect me from the privacy tort?",
      a: "No. The statutory tort for serious invasions of privacy has applied since 10 June 2025 and is aimed at any person, whatever their turnover.",
    },
    {
      q: "Where do I check for changes?",
      a: "The Attorney-General's Department privacy reform page, the OAIC small business page and the Parliament of Australia bills search. Legislation.gov.au shows the compiled Act and its version history.",
    },
  ],
  sources: [
    { label: "Attorney-General's Department: privacy and the Privacy Act review (checked 2026-12-01)", url: "https://www.ag.gov.au/rights-and-protections/privacy" },
    { label: "Government response to the Privacy Act Review Report, proposals 6.1 and 6.2 (ag.gov.au)", url: "https://www.ag.gov.au/sites/default/files/2023-09/government-response-privacy-act-review-report.PDF" },
    { label: "Privacy Act 1988, current compilation and version history (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/compare/small-business-exemption-vs-app-entity", "/questions/does-the-privacy-act-apply-under-3-million-turnover", "/privacy-reform/privacy-amendment-act-2024-overview", "/privacy-reform/privacy-reform-timeline-2026-2027", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
