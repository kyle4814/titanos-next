import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "funeral-directors",
  label: "Funeral directors",
  title: "Does the Privacy Act Apply to Funeral Directors?",
  metaDescription: "Many funeral directors sit under the AU$3 million small business line, but not all do. See when the Privacy Act applies, what you hold and a checklist.",
  h1: "Does the Privacy Act apply to funeral directors?",
  intro: [
    "It depends on the business. A funeral director is not a health service provider in the way a clinic is, so the small business exemption in section 6D can apply: if your annual turnover is AU$3 million or less and no exception fits, the Australian Privacy Principles may not bind you. Larger firms and groups with a bigger parent company are inside the Act.",
    "Even where the Act does not apply, you hold some of the most sensitive moments in a family's life, and your clients expect care. This page covers the test, what you actually collect, the other rules that apply, and a checklist that works either way.",
  ],
  sections: [
    {
      h2: "Working out whether you are an APP entity",
      body: [
        "Begin with turnover. Section 6D treats a small business operator as one whose annual turnover for the previous financial year was AU$3 million or less. Then check the exceptions. A business stays covered if it is related to a larger body corporate, is a contracted service provider for a Commonwealth contract, deals in personal information for a benefit, is a credit reporting body, or receives tax file numbers.",
        "A small firm can also choose to be covered by registering under section 6EA. Some do so because a bigger client, a funder or an insurer asks for it, or simply to show families that a recognised standard applies.",
        "The OAIC has a small business self-check tool, and the page on [privacy for small business](/guides/privacy-act-small-business-australia) summarises the exceptions in plain words.",
      ],
    },
    {
      h2: "What a funeral director collects",
      body: [
        "The person who has died is not the only one whose details you hold. Often it is the living relatives who give you the most.",
      ],
      bullets: [
        "Names, addresses, phone numbers and relationships of the family members who instruct you.",
        "Bank, card and payment plan details, and records of insurance or pre-paid plan claims.",
        "Medical certificates and cause of death information needed for registration or cremation paperwork.",
        "Notes on religion, culture, family disputes and special requests, which can be sensitive information.",
        "Online tribute page data, guest lists, live-stream viewers and photos supplied by the family.",
      ],
    },
    {
      h2: "Rules that apply even outside the Act",
      body: [
        "Each state and territory regulates burial, cremation and funeral services in its own way, and several require records of the arrangements. Those laws can force you to keep documents longer than you would like, so retention decisions need a local check before anything is shredded.",
        "A serious invasion of privacy can also be actionable under the statutory tort added by the Privacy and Other Legislation Amendment Act 2024, which is not limited to businesses covered by the APPs. Contract terms with insurers and funeral funds often impose their own confidentiality and security conditions.",
        "If you are covered, the principles that matter most are APP 5 (telling families what you collect), APP 6 (using it only for the funeral or a closely related purpose), APP 11 (security and destruction) and APP 8 for any cloud tool that stores data overseas.",
      ],
    },
    {
      h2: "The cyber risks specific to this work",
      body: [
        "Funeral firms handle large payments under time pressure, which makes them a target for invoice fraud. A message pretending to be a celebrant, supplier or family member asks you to change bank details, and the money is gone before anyone checks. The Australian Cyber Security Centre describes how business email compromise works, and the same advice applies here: confirm any change of payment details by phone using a number you already hold.",
        "Grieving families are also targets, including with fake notices and fake ticket links around a service. Scamwatch publishes current warnings you can share.",
      ],
    },
    {
      h2: "If personal information is exposed",
      body: [
        "Where you are an APP entity, the notifiable data breaches scheme applies: a breach likely to cause serious harm must be assessed within 30 days and reported to the OAIC and the people affected. Where you are not, there is no legal duty to notify under the Act, but telling affected families promptly is still the right call and protects your name.",
        "Treat a misdirected email with an order of service, a lost phone full of family contacts and a compromised tribute page as incidents worth recording, whatever your status.",
      ],
    },
  ],
  checklistHeading: "Funeral director privacy checklist",
  checklist: [
    "Work out your status: check turnover, related companies and the exceptions in section 6D, and write down the answer and the date.",
    "List where family details are kept, including arrangement forms, email, phones, accounting software and tribute page tools.",
    "Write a short privacy notice for the arrangement conference that says what you collect and who you share it with.",
    "Use multi-factor authentication on email, accounting and booking systems.",
    "Add a rule that any change to bank details is confirmed by phone on a known number.",
    "Limit access to medical certificates and cause of death information to those who need it.",
    "Check each tribute and live-stream tool for where data is stored and who can see viewer lists.",
    "Agree a retention schedule that matches your state funeral and cremation record rules, then destroy the rest safely.",
    "Prepare a one-page incident plan, even if you are not an APP entity.",
    "Brief all staff, including casual and contract drivers, on privacy and on payment fraud once a year.",
  ],
  faqs: [
    {
      q: "My turnover is under AU$3 million. Can I ignore privacy?",
      a: "You may be outside the Privacy Act, but you should check the exceptions in section 6D first. Even if you are outside, state laws, contracts and the statutory tort for serious invasions of privacy can still apply, and families expect careful handling.",
    },
    {
      q: "Does information about the deceased count as personal information?",
      a: "The Act protects information about identifiable individuals, and the family members who arrange the funeral are clearly covered. For information about the deceased, take care and read the OAIC guidance, because the position is more nuanced.",
    },
    {
      q: "Should I register to be covered voluntarily?",
      a: "It is optional. Section 6EA lets a small business opt in, which brings the duties with it. Some firms do so for contract reasons or to reassure clients.",
    },
    {
      q: "Who do I tell if a family's details are leaked?",
      a: "If you are an APP entity and the breach is likely to cause serious harm, the OAIC and the affected people. Otherwise, tell the families directly and fix the cause.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6EA and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "Australian Cyber Security Centre", url: "https://www.cyber.gov.au/" },
    { label: "Scamwatch", url: "https://www.scamwatch.gov.au/" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/products/breach-response-runbook", "/privacy-law", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
