import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "act-health-records-privacy-and-access-act",
  label: "ACT Health Records Act",
  title: "ACT Health Records (Privacy and Access) Act 1997",
  metaDescription: "The ACT Health Records (Privacy and Access) Act 1997 and private health providers: who keeps records, patient access, the regulator and a checklist.",
  h1: "ACT Health Records (Privacy and Access) Act 1997: duties for private health providers",
  intro: [
    "If you run a health service in the Australian Capital Territory, the Health Records (Privacy and Access) Act 1997 is likely to apply to you in addition to the federal Privacy Act. It is a Territory law that sets privacy principles for health information and gives people a right to see their own records. Unlike the Territory's Information Privacy Act 2014, it is not limited to government.",
    "This page covers who counts as a record keeper, what the principles ask for, access and fees, and the regulator. It is general information, not legal advice. The Act is amended often, and the ACT Legislation Register shows the current version, which at the time of writing was republished in November 2025.",
  ],
  sections: [
    {
      h2: "What the Act covers",
      body: [
        "The Act regulates health records: information about a person's health, a disability they have, or a health service provided to them, along with related personal information. It commenced on 1 February 1998. It applies to a health service provider that holds a health record, which reaches private clinics, allied health practices, pharmacies, counsellors and similar services in the Territory.",
        "It also reaches other people who collect health information in the course of their work, so an employer or an insurer that holds a health record may be a record keeper for those records. Check the definitions in the Act against your own situation.",
      ],
    },
    {
      h2: "Privacy principles for health information",
      body: [
        "The Act sets out privacy principles for health records. They cover how information is collected and what the person is told, how it is used and disclosed, how accurate and secure it is, and how a person can see and correct it. Where a principle in this Act is stricter than the federal Australian Privacy Principles for the same record, follow the stricter one.",
        "A service that is covered by the federal Act because it provides a health service must therefore keep two sets of obligations in view. The practical approach is to write one policy to the higher standard.",
      ],
    },
    {
      h2: "Access, correction and fees",
      body: [
        "A person can ask to see their health record, and the record keeper must generally respond within set times and may charge a fee up to an amount the Territory sets by disallowable instrument each year. The fee schedule is published on the ACT Legislation Register and changes from 1 January, so check the current figure rather than relying on an old one.",
        "A person can also ask for a correction. If you decline, you should tell them why and offer to attach their statement to the record.",
      ],
    },
    {
      h2: "Closing or selling a practice",
      body: [
        "Health records have long retention periods and a practice that closes or changes hands still carries duties for the records. Plan ahead for who will hold them, how patients will be told, and how access requests will be handled after the change.",
      ],
    },
    {
      h2: "The regulator and complaints",
      body: [
        "Complaints about a health record are made to the ACT Human Rights Commission, which can seek to resolve them by conciliation. The Information Privacy Commissioner deals with the separate Information Privacy Act 2014 for public agencies.",
      ],
    },
  ],
  checklistHeading: "ACT health records checklist",
  checklist: [
    "Confirm whether you hold health records as a service provider in the Territory.",
    "List where each health record is kept, on paper and in software, and who can open it.",
    "Check your patient information notice against the collection principle in the Act.",
    "Write a one-page process for access requests, with the response time and the current fee.",
    "Write a correction process, including attaching a patient's statement when you decline to amend.",
    "Check your security measures against the principle on protection of records.",
    "Set retention periods for each record type and a safe destruction method.",
    "Plan for closing, selling or retiring from the practice, including who will hold the records.",
    "Put the same standards in your agreements with IT and storage providers.",
    "Review the list each year and when the fee schedule changes.",
  ],
  faqs: [
    {
      q: "Does the Act bind private providers?",
      a: "Yes. It applies to health service providers that hold health records in the Territory, not just government bodies.",
    },
    {
      q: "Is it the same as the Information Privacy Act 2014?",
      a: "No. That Act is for public agencies. The Health Records Act concerns health information and applies to private providers.",
    },
    {
      q: "Who handles complaints?",
      a: "The ACT Human Rights Commission handles complaints about health records.",
    },
    {
      q: "Can I charge for access?",
      a: "Within the limits set by the Territory fee instrument. Check the current instrument on the ACT Legislation Register.",
    },
  ],
  sources: [
    { label: "Health Records (Privacy and Access) Act 1997, ACT Legislation Register", url: "https://www.legislation.act.gov.au/a/1997-125" },
    { label: "ACT Human Rights Commission", url: "https://hrc.act.gov.au/" },
    { label: "OAIC: health service providers", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/health-service-providers" },
  ],
  related: ["/privacy-law/australian-capital-territory", "/privacy-law/health-records-laws-by-state", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
