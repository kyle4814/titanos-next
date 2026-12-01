import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "privacy-reform-timeline-2026-2027",
  label: "Privacy reform timeline 2026 to 2027",
  title: "Australian Privacy Reform Timeline 2026 to 2027",
  metaDescription: "A dated table of Australian privacy reform: what is in force, what has passed but not commenced, and what is only proposed, checked on 1 December 2026.",
  h1: "Australian privacy reform timeline: in force, passed but not commenced, and proposed",
  intro: [
    "Checked on 1 December 2026: the one passed change still waiting to start is Part 15 of Schedule 1 to the Privacy and Other Legislation Amendment Act 2024, on 10 December 2026. Everything else in that Act has commenced. The larger second round of reforms, agreed in principle in September 2023, is **proposed**, and we found no passed Act or fixed date for it.",
    "The table below uses three labels only: commenced, passed but not commenced, and proposed. Every row names the legislation.gov.au or Attorney-General's Department page behind it. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "The dated table",
      body: [
        "Read the status column first. A row marked proposed has no legal effect, however often it is reported as coming.",
      ],
      table: {
        caption: "Privacy reform items by status, checked 1 December 2026",
        head: ["Date", "Item", "Status", "Source"],
        rows: [
          ["28 Sep 2023", "Government response to the Privacy Act Review Report published", "Published, not law", "ag.gov.au"],
          ["29 Nov 2024", "Parliament passed the 2024 Amendment Act; Royal Assent 10 Dec 2024", "Passed", "ag.gov.au; legislation.gov.au"],
          ["11 Dec 2024", "Schedule 1 Parts 1 to 14 and Schedule 3: APP 11.3, APP 8.3 mechanism, penalty tiers, infringement notices, children's code duty, doxxing offences", "Commenced", "legislation.gov.au C2024A00128"],
          ["10 Jun 2025", "Schedule 2: statutory tort for serious invasions of privacy", "Commenced", "legislation.gov.au C2004A03712 version history"],
          ["14 Nov 2025", "Privacy Regulations 2025 in force, replacing the 2013 Regulation", "Commenced", "legislation.gov.au F2025L01377"],
          ["10 Dec 2026", "Part 15: APP 1.7 to 1.9, automated decision disclosures in privacy policies", "Passed but not commenced", "legislation.gov.au C2024A00128, section 2"],
          ["By 10 Dec 2026", "Deadline for the Commissioner to develop and register the Children's Online Privacy Code", "Commenced duty; check the OAIC register for the code", "legislation.gov.au C2024A00128"],
          ["No date", "Removal of the small business exemption", "Proposed", "ag.gov.au response, proposals 6.1 and 6.2"],
          ["No date", "Fair and reasonable test", "Proposed", "ag.gov.au response, proposal 12"],
          ["No date", "Right to erasure and other individual rights", "Proposed", "ag.gov.au response, proposal 18"],
          ["No date", "Direct marketing opt-out and targeting rules", "Proposed", "ag.gov.au response, proposal 20"],
          ["No date", "Employee records exemption reform", "Proposed", "ag.gov.au response, proposal 7.1"],
        ],
      },
    },
    {
      h2: "How we checked the table",
      body: [
        "For passed law we read the commencement table in section 2 of the 2024 Act on legislation.gov.au, and the version history of the Privacy Act 1988. That history shows versions starting on 11 December 2024 and 10 June 2025, and a version starting on 10 December 2026 that implements Part 15. A version listed from 1 January 2027 comes from an unrelated gambling reform Act and is not part of the privacy package.",
        "For proposals we used the Attorney-General's Department privacy page and the Government response. That page, checked on 1 December 2026, says the 2024 Act progressed 23 proposals and that the Attorney-General has committed to continue advancing the others agreed in principle. It does not give dates.",
      ],
    },
    {
      h2: "What 2026 and 2027 mean for a small business",
      body: [
        "In the next fortnight, one thing changes for APP entities: from 10 December 2026, a privacy policy must describe certain automated decisions. See [automated decisions and your privacy policy](/privacy-reform/automated-decision-making-transparency). If you are under the AU$3 million line, check first whether you are an APP entity.",
        "Beyond that, plan for the proposed items in order of cost. Data mapping, access control and deletion schedules are useful whichever reform arrives. Spending on a response to a rule that has no text yet is harder to justify.",
      ],
    },
    {
      h2: "How to keep this table honest",
      body: [
        "Check the sources on a fixed date each quarter and change a row only when a primary source changes it. If a bill is introduced, its section 2 commencement table is the first thing to read. If a bill passes, the version history on legislation.gov.au shows the date each part starts.",
        "Our pages on each proposal repeat this method: [the small business exemption](/privacy-reform/small-business-exemption-removal-tranche-two), [fair and reasonable test](/privacy-reform/fair-and-reasonable-test-proposal), [erasure](/privacy-reform/right-to-erasure-and-deletion-proposal) and [direct marketing](/privacy-reform/direct-marketing-opt-out-and-targeting-reforms).",
      ],
    },
  ],
  checklistHeading: "What to do now",
  checklist: [
    "Decide whether you are an APP entity, and record the reason and the date.",
    "Before 10 December 2026, list any software that makes or supports decisions about people.",
    "If you are an APP entity, update the privacy policy for those decisions before that date.",
    "Check whether your business offers an online service that children are likely to use.",
    "Confirm your current privacy policy meets APP 1.4 and carries a review date.",
    "Check APP 11 evidence: access controls, updates, backups and staff training.",
    "Map overseas suppliers and the steps you took under APP 8.",
    "Set a quarterly diary date to re-check this timeline against the primary sources.",
    "Keep a register of each check, with date and source, so you can show your process.",
  ],
  faqs: [
    {
      q: "What starts on 10 December 2026?",
      a: "Part 15 of Schedule 1 to the 2024 Act. It adds APP 1.7 to 1.9, which require certain automated decisions to be described in an APP entity's privacy policy.",
    },
    {
      q: "Is a second tranche of reforms law?",
      a: "No. As at 1 December 2026 we found no passed Act for the proposals agreed in principle in 2023, and no start date.",
    },
    {
      q: "Where can I verify a date?",
      a: "On legislation.gov.au, in the commencement table of the Act and the version history of the Privacy Act 1988. The Attorney-General's Department privacy page covers proposals.",
    },
    {
      q: "Will this page change?",
      a: "Yes. The date shown at the top of the page is the date we last checked. Re-check the sources before relying on any row.",
    },
  ],
  sources: [
    { label: "Privacy and Other Legislation Amendment Act 2024, section 2 commencement table (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Privacy Act 1988, compilation and version history (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Privacy Regulations 2025 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2025L01377/latest/text" },
    { label: "Attorney-General's Department: privacy (checked 2026-12-01)", url: "https://www.ag.gov.au/rights-and-protections/privacy" },
    { label: "Government response to the Privacy Act Review Report (ag.gov.au)", url: "https://www.ag.gov.au/rights-and-protections/publications/government-response-privacy-act-review-report" },
  ],
  related: ["/privacy-reform/privacy-amendment-act-2024-overview", "/privacy-reform/automated-decision-making-transparency", "/privacy-reform/childrens-online-privacy-code", "/privacy-reform/statutory-tort-serious-invasions-of-privacy", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
