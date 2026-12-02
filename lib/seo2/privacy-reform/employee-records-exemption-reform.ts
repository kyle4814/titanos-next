import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "employee-records-exemption-reform",
  label: "Employee records exemption reform",
  title: "Employee Records Exemption Reform: Status and Steps",
  metaDescription: "The employee records exemption in the Privacy Act is still in force. See the proposed reform, its status and what small employers can do now with staff records.",
  h1: "The employee records exemption: status of the reform and what small employers can do now",
  intro: [
    "Status on 1 December 2026: the employee records exemption in section 7B(3) of the Privacy Act 1988 is **commenced** and unchanged. The Government agreed in principle in September 2023 to consult on enhanced privacy protections for private sector employees, and that is a **proposed** reform. We found no passed Act that changes the exemption.",
    "This page explains what the exemption covers, what has been said about changing it and what a small employer can sensibly do with staff records today. Each statement carries its status and the date we checked (1 December 2026). General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What the exemption does today",
      body: [
        "Status: **commenced**. Under section 7B(3) of the Privacy Act, an act or practice of an organisation that is or was an employer is exempt if it is directly related to the employment relationship and to an employee record held by the organisation. An employee record is a record of personal information about the employment, such as health information, pay, leave, performance and discipline.",
        "The exemption has edges. It covers current and former employees, but the OAIC treats job applicants and unsuccessful candidates as outside it, so the APPs can apply to applicant records where the employer is an APP entity. Contractors, volunteers and information collected from staff for reasons unrelated to employment also sit outside the exemption.",
        "Other rules still apply to staff records. Tax file number information has its own protections, and a data breach involving it can be notifiable even for a small business. State laws on health records and workplace surveillance, and workplace relations law, may also apply. Check the [health records laws by state](/privacy-law/health-records-laws-by-state).",
      ],
    },
    {
      h2: "What the Government has said",
      body: [
        "The Government response to the Privacy Act Review Report, released on 28 September 2023, agreed in principle that further consultation should happen with employer and employee representatives on how enhanced privacy protections for private sector employees could be put into legislation (proposal 7.1). The response says the consultation should cover how privacy and workplace relations laws interact, and that implementation should consider the impact and timing for small businesses. Status: **proposed**.",
        "The response sets no date for any change, and says the timing of new duties for small businesses needs to be considered.",
      ],
    },
    {
      h2: "What we checked for a passed Act",
      body: [
        "The legislation.gov.au version history for the Privacy Act 1988, checked on 1 December 2026, lists no amending Act that narrows or removes the employee records exemption. The Attorney-General's Department privacy page, checked the same day, describes the proposals agreed in principle as still to be progressed. A bill, if introduced, would appear first on the Parliament of Australia website.",
      ],
    },
    {
      h2: "What a small employer can do now",
      body: [
        "A change, if it comes, would most likely ask employers to tell staff what they collect, keep it secure and let staff see their own file. Doing the groundwork now is cheap. It also helps in a dispute, because a tidy, limited file is easier to defend than a drawer of old papers.",
        "Be careful with monitoring. Cameras, email scanning, location tracking and biometric time clocks collect more than most staff expect. Our page on [CCTV in a business](/questions/can-i-use-cctv-in-my-business) covers the basics, and a plain staff notice is good practice whatever the Privacy Act says.",
      ],
    },
  ],
  checklistHeading: "What to do now",
  checklist: [
    "List what you keep about each employee and where each item is stored.",
    "Separate payroll, medical, performance and recruitment files.",
    "Limit file access to the people who need it, and review that each quarter.",
    "Tell staff in writing what you collect, why and who sees it.",
    "Treat job applicant records separately and delete unsuccessful ones on a set date.",
    "Keep tax file numbers only where the law requires, and protect them.",
    "Check state workplace surveillance and health records rules for your location.",
    "Write down how an employee can ask to see their own file and who answers.",
    "Set retention dates for each type of staff record, based on workplace law.",
    "Diary a quarterly check of the Attorney-General's Department privacy page.",
  ],
  faqs: [
    {
      q: "Is the employee records exemption being removed?",
      a: "The Government agreed in principle to consult on enhanced protections. As at 1 December 2026 we found no passed Act and no start date.",
    },
    {
      q: "Does the exemption cover job applicants?",
      a: "The OAIC treats applicants and unsuccessful candidates as outside the exemption, because they are not employees. Check its current guidance for your case.",
    },
    {
      q: "Can employees see their own records now?",
      a: "Not under the Privacy Act while the exemption applies. Workplace relations law gives some record rights, and an employer can choose to be open.",
    },
    {
      q: "Do tax file number rules apply to small employers?",
      a: "Yes, the TFN protections reach small businesses that hold the number, and a breach of TFN information can be notifiable. See the OAIC page on tax file numbers.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, section 7B(3) and the definition of employee record (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Government response to the Privacy Act Review Report, proposal 7.1 (ag.gov.au)", url: "https://www.ag.gov.au/sites/default/files/2023-09/government-response-privacy-act-review-report.PDF" },
    { label: "Attorney-General's Department: privacy (checked 2026-12-01)", url: "https://www.ag.gov.au/rights-and-protections/privacy" },
    { label: "OAIC: your tax file number", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/your-personal-information/your-tax-file-number" },
  ],
  related: ["/privacy-law/health-records-laws-by-state", "/questions/can-i-use-cctv-in-my-business", "/questions/can-i-keep-copies-of-staff-id-documents", "/privacy-reform/privacy-reform-timeline-2026-2027", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
