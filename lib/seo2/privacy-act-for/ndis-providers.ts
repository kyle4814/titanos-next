import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "ndis-providers",
  label: "NDIS providers",
  title: "Privacy Act for NDIS Providers: What Applies",
  metaDescription: "NDIS providers hold health and disability records, so the Privacy Act applies whatever your turnover. Here is how it sits beside the NDIS Commission rules.",
  h1: "The Privacy Act for NDIS providers",
  intro: [
    "Yes, the Privacy Act 1988 applies to your NDIS business, registered or not, and a turnover under AU$3 million does not change that. The Act says that an activity in the course of providing care for a person with a disability is a health service, and a provider that delivers a health service and holds health information is outside the small business exemption.",
    "NDIS providers answer to two sets of rules at once: the Privacy Act, enforced by the OAIC, and the NDIS Act 2013 with its Code of Conduct and Practice Standards, enforced by the NDIS Quality and Safeguards Commission. This page shows where they overlap and what to put in place.",
  ],
  sections: [
    {
      h2: "Why disability supports count as a health service",
      body: [
        "Section 6FB(3)(b) of the Privacy Act confirms that an activity such as assessing, maintaining or improving someone's health is a health service when it takes place in the course of providing care for a person with a disability. Section 6D(4)(b) then removes any business that provides a health service and holds health information from the small business exemption. A sole trader who provides community access support to two participants is in the same position as a large disability organisation.",
        "This catches support coordinators, therapy providers, plan managers who see clinical reports, and supported independent living providers. If your records describe a participant's diagnosis, medication, behaviour or functional capacity, you hold health information.",
      ],
    },
    {
      h2: "The records an NDIS provider typically holds",
      body: [
        "Health information is sensitive information under section 6(1), and so are criminal record details. A participant file often combines several of these, and a worker file adds more.",
      ],
      bullets: [
        "NDIS number, plan details, goals, funding categories and service agreements, plus any guardian or nominee details.",
        "Diagnoses, functional assessments, therapy reports, behaviour support plans, medication charts and mealtime or seizure management plans.",
        "Progress notes, shift handover notes, incident reports and photographs of injuries or equipment.",
        "Worker screening outcomes, identity documents, qualifications and bank details for your own staff and contractors.",
        "Invoices and claims, which reveal the supports a participant uses even when no clinical detail is shown.",
      ],
    },
    {
      h2: "How the NDIS rules add to the privacy rules",
      body: [
        "The NDIS Code of Conduct Rules 2018 require every person covered by the Code, registered or unregistered, to respect the privacy of people with disability. Breaching the Code is a civil penalty matter under section 73V of the NDIS Act. Registered providers also meet the Practice Standards, including the privacy and dignity standard and the information management standard, which asks that each participant's information is accurately recorded, current and confidential.",
        "The Incident Management and Reportable Incidents Rules 2018 require registered providers to keep incident records for 7 years and to notify the Commissioner of certain reportable incidents within 24 hours and others within 5 business days. Retention under the Privacy Act (APP 11.2) yields to a legal duty to keep records, so your destruction schedule has to respect that 7-year period for incident files.",
      ],
    },
    {
      h2: "Three APPs where providers most often slip",
      body: [
        "APP 6 limits sharing. A participant's support worker, plan manager and therapist each need different parts of the file, and sending the whole profile to all of them is a use beyond need. Consent from the participant or the person authorised to act for them should be recorded, with its scope.",
        "APP 11 is about protecting what you hold. Disability providers run on shared phones, messaging apps and rostering software, often with casual staff who change frequently. Access should follow the shift, and end the day a worker leaves.",
        "APP 12 gives a participant the right to see their own information. The Act asks an organisation to respond within a reasonable period, and a participant who communicates differently may need the response in an accessible format, which is part of reaching the intent of the principle.",
      ],
    },
    {
      h2: "When a privacy breach is also a participant safety issue",
      body: [
        "A notifiable data breach under Part IIIC is one likely to cause serious harm, and for a participant the harm can be physical: a leaked address of a person under a protection arrangement, or a care plan that reveals when someone is home alone. Section 26WH requires a reasonable and expeditious assessment, with all reasonable steps to complete it within 30 days. Where the breach also involves abuse, neglect or an unlawful contact, section 73Z of the NDIS Act sets the separate reportable incident track, so run both assessments in parallel and record each decision.",
      ],
    },
  ],
  checklistHeading: "NDIS provider privacy checklist",
  checklist: [
    "Map where participant information lives: care software, email, shared drives, worker phones, paper files and plan manager portals.",
    "Publish an APP 1 privacy policy in plain language, and offer an easy-read or translated version for participants who need one.",
    "Record who may act for each participant and what they may see, and check this before every disclosure to a family member.",
    "Give each worker their own login, restrict records to the participants on their roster and remove access on the last shift.",
    "Ban personal messaging apps for handover notes and photographs, and supply an approved secure alternative.",
    "Turn on multi-factor authentication for care software, email and cloud storage, and review the audit log monthly.",
    "Set a retention table that keeps incident records for 7 years and clears other files once no law requires them.",
    "Write one breach and incident runbook that covers both the OAIC notification test and the NDIS Commission reportable incident test.",
    "Check each software vendor's storage location and any offshore support access before you rely on APP 8.",
    "Train every new worker on privacy in their first week, using a real handover or photo scenario from your service.",
  ],
  faqs: [
    {
      q: "Is an unregistered NDIS provider covered by the Privacy Act?",
      a: "Yes, if you provide care for a person with a disability and hold health information. Registration affects which NDIS Commission rules apply to you. It has no bearing on the Privacy Act test.",
    },
    {
      q: "Do I need participant consent to share a file with a support coordinator?",
      a: "Collection and sharing of health information generally rely on consent or another APP exception. Record what the participant agreed to, who it covers and for how long, and share only the parts the recipient needs.",
    },
    {
      q: "How long must I keep incident records?",
      a: "Registered providers must keep incident records for 7 years from the day each record is made under the Incident Management and Reportable Incidents Rules 2018. State or Territory laws may require longer for some records.",
    },
    {
      q: "Does a worker photographing a participant's injury breach privacy?",
      a: "It can, if the image is taken on a personal phone, stored without protection or sent through an unapproved app. Use an approved device or app, record why the photo was needed and delete the copy on the personal phone.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6FB, 13G and Part IIIC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "National Disability Insurance Scheme Act 2013, sections 73T, 73V and 73Z (legislation.gov.au)", url: "https://www.legislation.gov.au/C2013A00020/latest/text" },
    { label: "NDIS (Code of Conduct) Rules 2018 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2018L00629/latest/text" },
    { label: "NDIS (Provider Registration and Practice Standards) Rules 2018 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2018L00631/latest/text" },
    { label: "NDIS (Incident Management and Reportable Incidents) Rules 2018 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2018L00633/latest/text" },
    { label: "NDIS Quality and Safeguards Commission", url: "https://www.ndiscommission.gov.au/" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/privacy-act", "/privacy-act/for/physiotherapy-clinics", "/privacy-act/for/aged-care-providers", "/products/breach-response-runbook", "/free-audit", "/privacy-care"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
