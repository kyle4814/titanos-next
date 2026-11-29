import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "charities-and-not-for-profits",
  label: "Charities and not-for-profits",
  title: "Privacy Act for Charities and Not-for-Profits in Australia",
  metaDescription: "Charities and not-for-profits are not exempt from the Privacy Act. See when it applies, how donor and client data is treated, and what to put in place.",
  h1: "The Privacy Act for charities and not-for-profits",
  intro: [
    "The Privacy Act 1988 has no general exemption for charities or not-for-profits. Whether it applies to yours depends on the same tests as any other organisation: annual turnover above AU$3 million, a health service, a Commonwealth contract, trading in personal information, or a related body that meets one of those tests. The ACNC's own guidance for charities lists the same criteria.",
    "Below those lines you may be outside the Act but still inside state laws, funding agreements and the expectations of donors. This page covers donor and client data, fundraising contact rules, sensitive information and a checklist.",
  ],
  sections: [
    {
      h2: "Does the Act apply to your charity?",
      body: [
        "Section 6D(1) sets the small business line at turnover of AU$3,000,000 or less for the previous financial year, and section 6DA counts income such as sales, commissions, government subsidies and other operating income. Section 6D(4) then removes a body from the exemption if it provides a health service and holds health information, discloses personal information to anyone else for a benefit, service or advantage, pays for the collection of personal information from others, or is a contracted service provider for a Commonwealth contract.",
        "The ACNC guide Managing people's information and data summarises these as turnover over AU$3 million, a health service, selling or buying personal information, a Commonwealth contract, or a related body corporate. A charity that meets none of them can opt in under section 6EA by giving the Commissioner written notice, which is a visible way to show donors and funders you take care of their details.",
        "Section 7B(2) can leave activities that are not for a Commonwealth contract in the small business position. Read your agreement for a privacy clause, because many require compliance with the APPs whatever your size.",
      ],
    },
    {
      h2: "What charities hold",
      body: [
        "Charity records mix donor data with service data, and the second group is often the more sensitive.",
      ],
      bullets: [
        "Donor names, addresses, giving histories, bank and card details, bequest enquiries and tax receipt records.",
        "Client and beneficiary files that can include health, disability, family violence, housing and immigration details.",
        "Volunteer and board records, including identity documents and working with children or police check results.",
        "Member lists, which may reveal religious or philosophical beliefs or political association, all of which are sensitive information under the Act.",
        "Event photos and stories, where a photo of a client can reveal health or a vulnerable situation.",
      ],
    },
    {
      h2: "Sensitive information and the not-for-profit rule",
      body: [
        "APP 3.3 requires consent to collect sensitive information, with exceptions. APP 3.4(e) lets a nonprofit organisation collect it without consent if it relates to the organisation's activities and solely to members, or to people who have regular contact with it in connection with those activities. The Act defines a nonprofit organisation for this purpose as one engaged in activities for cultural, recreational, political, religious, philosophical, professional, trade or trade union purposes. A welfare or health charity may not fit that list, so do not assume the exception covers a client file. Collect with consent.",
      ],
    },
    {
      h2: "Fundraising contact and donor lists",
      body: [
        "APP 7 stops an organisation using personal information for direct marketing unless an exception applies. For people who gave you their details and would expect to hear from you, APP 7.2 asks for a simple way to opt out, and sensitive information needs consent under APP 7.4. Under APP 7.8 the principle yields to the Spam Act 2003 and the Do Not Call Register Act 2006 where those apply.",
        "Both Acts have a charity rule. Schedule 1 item 3 of the Spam Act treats a message from a registered charity as exempt from the consent and unsubscribe rules only if it relates to goods or services the charity supplies or proposes to supply. Schedule 1 item 2 of the Do Not Call Register Act allows calls authorised by a registered charity, with the same goods and services condition and subject to regulations. A pure fundraising appeal may not meet those conditions, so get consent and add an unsubscribe link on every email.",
        "Swapping or selling a donor list for any benefit engages section 6D(4)(c) unless the donor consented. If you use an outside call centre or agency, section 12 of the Do Not Call Register Act requires a contract for telemarketing calls to say the other party will comply with that Act.",
      ],
    },
    {
      h2: "Breaches, vendors and your board",
      body: [
        "Where the Act applies, an eligible data breach under section 26WE must be assessed within 30 days of reasonable suspicion and reported to the OAIC and the people affected if serious harm is likely. ACNC guidance says a charity can outsource data work but cannot outsource the responsibilities, and links the topic to Governance Standard 5, which requires Responsible People to act with reasonable care and diligence. A board member should have read the terms of every fundraising, CRM and payment vendor.",
      ],
    },
  ],
  checklistHeading: "Charity and not-for-profit privacy checklist",
  checklist: [
    "Work through the six tests in section 6D and record the result, including your turnover figure and the date you checked.",
    "If you are under every line, decide whether to opt in under section 6EA, and tell funders which way you went.",
    "Read every funding agreement for privacy and data clauses, and keep a list of the ones that bind you to the APPs.",
    "Publish a plain privacy policy and give clients a short collection notice at intake, in the languages you serve.",
    "Separate client files from the donor database, and limit access by role.",
    "Add consent and an unsubscribe link to every fundraising email, and keep a dated record of consent.",
    "Check any list swap, rental or purchase against section 6D(4) before it happens.",
    "Put a privacy and security clause in contracts with your CRM, mailhouse, call centre and payment vendors.",
    "Turn on multi-factor authentication for email, the CRM and the bank portal, and remove volunteers' access when they leave.",
    "Set a retention schedule for donors, clients and volunteers, and review it each year.",
    "Brief the board once a year on privacy risks and any incident, and keep the minute.",
  ],
  faqs: [
    {
      q: "We run on volunteers and a small grant. Does the Privacy Act apply?",
      a: "It may not, if you meet none of the section 6D tests. A health service, a Commonwealth contract, trading in personal information or a related larger body each change that. Check your grant agreement, which may impose the APPs by contract.",
    },
    {
      q: "Can we email past donors about our next appeal?",
      a: "If the Act applies, APP 7.2 allows it where you collected the details from them, they would expect it and you offer a simple opt out. The Spam Act still needs consent and an unsubscribe facility for most messages, so keep records of both.",
    },
    {
      q: "Is a client's name in a newsletter a privacy issue?",
      a: "Yes, if it identifies them and they did not agree. Get written consent that says where the story or photo will appear, and honour a withdrawal. Never publish a story that reveals health or family circumstances without it.",
    },
    {
      q: "What does opting in involve?",
      a: "Section 6EA lets a small business operator give the Commissioner written notice that it chooses to be treated as an organisation. The OAIC enters its name and ABN in a public register, and you can revoke the choice in writing.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6DA, 6EA, 7B, 26WE and Schedule 1 (legislation.gov.au)", url: ACT },
    { label: "Spam Act 2003, Schedule 1 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "Do Not Call Register Act 2006, sections 11 and 12 and Schedule 1 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2006A00088/latest/text" },
    { label: "ACNC: Managing people's information and data", url: "https://www.acnc.gov.au/tools/guides/managing-peoples-information-and-data" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
  related: ["/privacy-act", "/compare/small-business-exemption-vs-app-entity", "/templates/collection-notice-template", "/questions/do-i-need-a-privacy-policy", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
