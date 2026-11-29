import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "health-records-laws-by-state",
  label: "Health records laws by state",
  title: "Health Records Laws by State and Territory",
  metaDescription: "Which Australian states have a health records Act for private providers (NSW, Victoria, ACT), who is covered, who regulates it, and what the others rely on.",
  h1: "Health records laws by state and territory",
  intro: [
    "Three Australian jurisdictions have a dedicated health records Act that binds private health providers: New South Wales (Health Records and Information Privacy Act 2002), Victoria (Health Records Act 2001) and the Australian Capital Territory (Health Records (Privacy and Access) Act 1997). Everywhere else, a private provider relies on the federal Privacy Act 1988, which treats any health service provider as covered whatever its turnover.",
    "This page compares the three Acts, explains the overlap with the federal Act, and covers what clinics in Queensland, Western Australia, South Australia and the Northern Territory should do. Tasmania was not checked for this page. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why health information is treated differently",
      body: [
        "Health information is sensitive information under the federal Act, with tighter rules on collection and use. A health service provider is outside the small business exemption in section 6D, so a sole practitioner turning over AU$200,000 is bound in the same way as a large hospital group. The state Acts add duties on top, and the strictest rule that applies should set your practice.",
      ],
    },
    {
      h2: "New South Wales: HRIP Act 2002",
      body: [
        "The Health Records and Information Privacy Act 2002 sets 15 Health Privacy Principles in Schedule 1, covering collection, storage, use, disclosure and access. The Information and Privacy Commission says the principles are legal obligations for NSW public sector agencies and for private sector organisations. The Act has a separate Part for private sector persons, and complaint procedures differ depending on whether the respondent is public or private.",
        "A private clinic in Sydney, Newcastle or Wagga Wagga that holds patient records must therefore follow the NSW principles as well as the federal Australian Privacy Principles.",
      ],
    },
    {
      h2: "Victoria: Health Records Act 2001",
      body: [
        "The Victorian Department of Health says the Act covers health, disability and aged care information handled by public and private organisations, including GP clinics, psychologists, dietitians, universities, researchers, and employers (for employee personnel records). The page states there is no small business exemption. Complaints about a breach of Part 5 or a Health Privacy Principle go to the Health Complaints Commissioner.",
        "Employers are named on that list, so a Victorian business that keeps health information about its staff in personnel records should check the Act, even if it never treats a patient.",
      ],
    },
    {
      h2: "ACT: Health Records (Privacy and Access) Act 1997",
      body: [
        "The Act's stated objects include privacy rights in relation to personal health information and the integrity of the records. The dictionary defines a record keeper as any entity that has possession or control of a health record, so a private provider is caught. The Act sets out 12 privacy principles in Schedule 1, and the ACT Human Rights Commission handles complaints about access to and the integrity of health records. People can also seek access to their records under the federal Act, and the provider keeps ownership of the record.",
      ],
    },
    {
      h2: "Queensland, Western Australia, South Australia and the Northern Territory",
      body: [
        "None of these has a private sector health records Act of the NSW or Victorian kind. A private provider relies on the federal Act. Public health services follow state rules: Queensland's Hospital and Health Boards Act 2011 carries confidentiality duties, South Australia's guidance points to the Health Care Act 2008 and the Mental Health Act 2009, and Western Australia's PRIS Act and the Northern Territory's Information Act cover public bodies and their contractors.",
        "If you run a private clinic that also does work for a public hospital or health service, the contract can import state privacy duties for the records you hold under it.",
      ],
      table: {
        caption: "Health records rules at a glance",
        head: ["Jurisdiction", "Dedicated health records Act", "Binds private providers"],
        rows: [
          ["New South Wales", "Health Records and Information Privacy Act 2002", "Yes"],
          ["Victoria", "Health Records Act 2001", "Yes, with no small business exemption"],
          ["ACT", "Health Records (Privacy and Access) Act 1997", "Yes, any record keeper with possession or control of a health record"],
          ["Queensland, WA, SA, NT", "None of this kind found", "Federal Act applies"],
        ],
      },
    },
  ],
  checklistHeading: "Health records checklist for a small provider",
  checklist: [
    "Treat yourself as covered by the federal Privacy Act from your first patient or client, whatever your turnover.",
    "Confirm where you operate and, if it is New South Wales, Victoria or the ACT, read that jurisdiction's principles.",
    "Publish a privacy policy that says what health information you collect, why, who sees it and how a person can request access.",
    "Set a written process for access and correction requests, with a named person and a response time you can meet.",
    "Restrict records to the staff who need them and log who views or changes them.",
    "Use a written retention rule and a secure disposal method for old records.",
    "Check each cloud or software supplier that stores records, including where the data is held.",
    "Keep records held under a public hospital or health service contract separate and follow the contract's privacy clause.",
    "Write a breach plan that names who assesses an incident and who tells patients.",
    "Review the lot each year and after any new service or system.",
  ],
  faqs: [
    {
      q: "Does the federal Privacy Act apply to a small clinic?",
      a: "Yes. A private health service provider that holds health information is outside the small business exemption, so the Australian Privacy Principles apply whatever the turnover.",
    },
    {
      q: "Which states have their own health records law?",
      a: "New South Wales, Victoria and the ACT have dedicated health records Acts. Queensland, Western Australia, South Australia and the Northern Territory did not, in the materials checked for this page.",
    },
    {
      q: "Do I follow two sets of rules in NSW or Victoria?",
      a: "Yes, the federal Act and the state health privacy principles both apply. The practical approach is one set of procedures built to the stricter rule.",
    },
    {
      q: "Who handles a complaint about health records?",
      a: "It depends on the jurisdiction: the Health Complaints Commissioner in Victoria, the ACT Human Rights Commission in the ACT, the Information and Privacy Commission in New South Wales, and the OAIC under the federal Act.",
    },
  ],
  sources: [
    { label: "Health Records and Information Privacy Act 2002 (NSW), legislation.nsw.gov.au", url: "https://legislation.nsw.gov.au/view/whole/html/inforce/2010-11-16/act-2002-071" },
    { label: "Victorian Department of Health: Health Records Act", url: "https://health.vic.gov.au/legislation/health-records-act" },
    { label: "Health Records (Privacy and Access) Act 1997 (ACT), legislation.act.gov.au", url: "https://www.legislation.act.gov.au/a/1997-125/current/pdf/1997-125.pdf" },
    { label: "ACT Government: health records for health businesses", url: "https://www.act.gov.au/business/guides-for-health-businesses/health-records" },
    { label: "ACT Human Rights Commission: health services", url: "https://hrc.act.gov.au/health" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-law/queensland", "/privacy-law/state-vs-federal-privacy-law", "/privacy-law/south-australia", "/privacy-act/for/physiotherapy-clinics", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
