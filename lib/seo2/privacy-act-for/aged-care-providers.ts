import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "aged-care-providers",
  label: "Aged care providers",
  title: "Privacy Act for Aged Care Providers in Australia",
  metaDescription: "Aged care providers hold some of the most sensitive records in the country. How the Privacy Act and the Aged Care Act 2024 apply to residential and home care.",
  h1: "The Privacy Act for aged care providers",
  intro: [
    "Yes, the Privacy Act 1988 applies to your aged care service whatever your size. The Act treats activities carried out in the course of providing aged care as a health service, so a provider that holds health information cannot rely on the AU$3 million small business exemption.",
    "The Aged Care Act 2024 now sits beside it. It gives each person receiving funded aged care a right to have their privacy respected and their personal information protected. This page walks through what residential and home care providers hold, which duties collide, and a checklist to work through.",
  ],
  sections: [
    {
      h2: "How the two Acts fit together",
      body: [
        "Section 6FB(3)(b) of the Privacy Act says that an assessment, maintenance or treatment activity that takes place in the course of providing aged care is a health service. Section 6D(4)(b) takes a health service provider that holds health information out of the small business exemption. A family-run home care agency with six clients is therefore bound in the same way as a national residential operator.",
        "The Aged Care Act 2024 adds a second layer. Under section 23(5), an individual has a right to have their personal privacy respected and their personal information protected, and section 23(6) gives them a right to be given records and information about the services they use. Registered providers must show they understand the Statement of Rights and have practices that act consistently with it, so a privacy failure can become a registration question as well as an OAIC one.",
      ],
    },
    {
      h2: "What an aged care provider holds",
      body: [
        "Much of what you hold is health information, and some of it concerns people who cannot easily speak up for themselves.",
      ],
      bullets: [
        "Care assessments, care and support plans, clinical notes, wound and pain charts, medication records and end-of-life wishes.",
        "Cognitive and mental health assessments, behaviour records and any record of a restrictive practice.",
        "Details of supporters, guardians and family contacts, plus financial and funding information for each person.",
        "Photographs and video from activities, falls monitoring or call systems, and CCTV in common areas.",
        "Staff records, including worker screening results and visa or identity documents.",
      ],
    },
    {
      h2: "Decision makers, supporters and who may see what",
      body: [
        "Aged care brings a recurring question: who can ask for, or receive, a resident's information? The Aged Care Act allows a person to be registered as a supporter of an individual under section 37, and a person with a guardian or similar position can be registered. Treat the supporter register and any legal authority documents as the starting point for disclosure, not a family member's assertion at the front desk.",
        "For the Privacy Act, APP 6 limits use and disclosure to the purpose of collection or a permitted exception, and APP 12 gives the person the right of access to their own records. A supporter or representative helping someone exercise that right should be recorded in the file, along with the date.",
      ],
    },
    {
      h2: "Incidents, records and when they overlap",
      body: [
        "Section 16 of the Aged Care Act lists reportable incidents, including unreasonable use of force, neglect, unexpected death and unexplained absence. Section 164 makes an incident management system a condition of registration for prescribed providers. An incident file contains names, injuries and sometimes allegations about staff, so it needs tighter access than the general care record.",
        "A data breach is a separate test. Under Part IIIC of the Privacy Act, an eligible data breach is one that is likely to result in serious harm, and the Act asks you to weigh how sensitive the information is. Care records about a person with dementia, a sexual health condition or a family dispute score high. Section 26WH expects an assessment within 30 days, and notification to the OAIC and the individuals as soon as practicable once you believe a breach is eligible.",
      ],
    },
    {
      h2: "The technology that causes the most privacy risk",
      body: [
        "Care software, rostering, medication systems and nurse call devices are now networked. Review who at the vendor can see the data, and where it is stored, because APP 8 makes you accountable for an overseas recipient. Cameras and sensors in resident rooms raise the new statutory tort for serious invasions of privacy in Schedule 2 of the Privacy Act, which applies to anyone, including a small provider, where the intrusion is intentional or reckless and serious.",
        "From 10 December 2026, APP 1.7 requires a privacy policy to describe computer programs that make, or substantially help make, decisions that significantly affect a person's rights or interests. If your software scores residents for risk, allocates care hours or ranks complaints, document it.",
      ],
    },
  ],
  checklistHeading: "Aged care provider privacy checklist",
  checklist: [
    "List every system and device holding resident or client data, including nurse call, medication, rostering, family portals and cameras.",
    "Keep a register of each person's supporter, guardian or representative and the written authority behind it.",
    "Publish an APP 1 privacy policy and give each new resident a short notice at entry in plain language.",
    "Restrict incident, restrictive practice and complaint files to named senior staff, and record who opens them.",
    "Use role-based logins, multi-factor authentication and automatic logoff on shared clinical workstations.",
    "Write a photo and video rule for staff and visitors that says when consent is needed and where images may be stored.",
    "Ask each software vendor where data is stored and who can reach it, and record the answer.",
    "Draft a breach runbook that covers the 30-day assessment, OAIC notice, resident notices and an incident report where the Aged Care Act requires one.",
    "Set retention periods that respect clinical, tax and aged care record duties, and destroy or de-identify the rest.",
    "Check whether any tool makes or shapes decisions about residents, and add it to the privacy policy before 10 December 2026.",
  ],
  faqs: [
    {
      q: "Does a small home care provider fall under the Privacy Act?",
      a: "Yes. Aged care activities are treated as a health service, and a health service provider that holds health information is outside the small business exemption in section 6D, whatever its turnover.",
    },
    {
      q: "Can I give a resident's daughter their care plan?",
      a: "Only if the resident agrees, or she holds a recorded legal authority or supporter role that covers it. Check your supporter register and the resident's wishes before you release anything.",
    },
    {
      q: "Is a camera in a common area allowed?",
      a: "Often, with clear signs and a stated purpose. Cameras in bedrooms, bathrooms or other private spaces raise serious privacy and state surveillance law questions, so get specific advice.",
    },
    {
      q: "Who regulates privacy in aged care?",
      a: "The OAIC regulates the Privacy Act. The Aged Care Quality and Safety Commission regulates registered providers under the Aged Care Act, and both can look at the same event.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6FB, 26WH and Schedule 1 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Aged Care Act 2024, sections 16, 23, 37 and 164 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00104/latest/text" },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Aged Care Quality and Safety Commission", url: "https://www.agedcarequality.gov.au/" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/privacy-act", "/privacy-act/for/ndis-providers", "/privacy-act/for/physiotherapy-clinics", "/products/breach-response-runbook", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
