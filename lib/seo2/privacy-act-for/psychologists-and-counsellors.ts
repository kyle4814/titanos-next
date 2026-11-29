import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "psychologists-and-counsellors",
  label: "Psychologists and counsellors",
  title: "Privacy Act for Psychologists and Counsellors",
  metaDescription: "Session notes are among the most sensitive records there are. See how the Privacy Act, the Psychology Board code and state rules apply to private practice.",
  h1: "The Privacy Act for psychologists and counsellors",
  intro: [
    "If you run a private practice as a psychologist or counsellor, the Privacy Act 1988 almost certainly applies to you, even when your turnover is under AU$3 million. Mental health information is health information, and the Act treats it as sensitive information that needs consent to collect and extra care to hold.",
    "This page separates the rules that bind registered psychologists from those that apply to counsellors who are not nationally registered, then covers session notes, access requests, subpoenas, recorded sessions and the new statutory tort for serious invasions of privacy.",
  ],
  sections: [
    {
      h2: "Is counselling a health service under the Act?",
      body: [
        "Section 6FB says an activity is a health service if the person providing it, or the client, intends or claims it to assess, maintain or improve the individual's health, and subsection (3) confirms that health includes psychological health. Therapy aimed at anxiety, grief, trauma or relationship difficulty fits comfortably. Section 6D(4)(b) then removes any business that provides a health service and holds health information from the small business exemption.",
        "A service that is genuinely something else, such as a purely performance-focused coaching programme, may sit differently, so look at what you promise clients rather than your job title. If your marketing mentions healing, treatment or mental health, assume you are covered. Counsellors who are not registered with a National Board are not outside regulation either. In Queensland, for example, the Health Ombudsman lists counsellors among the health care workers who must follow the National Code of Conduct for Health Care Workers, which includes complying with privacy laws and keeping appropriate records. Check whether your state or territory has its own version.",
      ],
    },
    {
      h2: "The Psychology Board's code and the seven-year rule",
      body: [
        "The Psychology Board of Australia issued its first regulatory code of conduct, which took effect on 1 December 2025. It replaces the APS Code of Ethics, which had served as the regulatory code since 2010. Psychologists are not covered by the shared Code of conduct used by other professions.",
        "Section 3.3 expects you to explain the limits of confidentiality at the start of a service, tell clients how information will be recorded, stored and used before you collect it, and get consent before disclosing information gained in one role for use in another. Section 8.5 deals with client records, including security and handover. The seven-year and age-25 retention pattern comes from the earlier APS Code of Ethics (at least seven years after last client contact for adults, and until the client turns 25 for records made while they were under 18), so confirm the exact retention wording in the Board's final code before you fix your schedule. Victoria's Health Records Act uses a similar pattern, so for most psychologists the same schedule works. Counsellors should follow their state's rules and insurer's advice.",
      ],
    },
    {
      h2: "Notes, access and the serious threat exception",
      body: [
        "APP 12.1 gives a client access to their information on request, and the response must come within a reasonable period. Refusal is allowed only on the grounds in APP 12.3. Two matter here. One is a reasonable belief that access would pose a serious threat to the life, health or safety of any individual. The other is that access would have an unreasonable impact on the privacy of others, which is common when notes from couples or family sessions mention other people.",
        "A refusal needs written reasons and complaint options under APP 12.9, and APP 12.5 and 12.6 expect you to look for another route, such as access through a mutually agreed intermediary. Separate your working notes from the formal clinical record where your professional standards allow, and keep information about third parties easy to redact.",
      ],
    },
    {
      h2: "Subpoenas, funders and reports for others",
      body: [
        "Disclosure to a court under a subpoena is covered by APP 6.2(b), because it is required or authorised by law. Do not release more than the order covers, and check who it is addressed to. For disclosures that are not compelled, APP 6.1 needs the client's consent unless an exception applies. Collect information from the client themselves unless that is unreasonable or impracticable under APP 3.6, which matters when a parent, employer or insurer wants to be your source.",
        "Where a third party engages you to assess someone who is not your client, section 8.8 of the Board's code applies, so be clear about who your client is and what will be reported.",
      ],
    },
    {
      h2: "Telehealth, AI notes and the statutory tort",
      body: [
        "Ahpra's guidance on artificial intelligence says tools that record consultations need informed consent, and that recording a private conversation without it may carry criminal implications. For therapy, add where the audio is stored and whether a vendor can see it, and avoid public generative tools for session content.",
        "Schedule 2 of the Act creates a cause of action in tort for a serious invasion of privacy. It requires that the defendant intruded on seclusion or misused information, that the plaintiff had a reasonable expectation of privacy, that the conduct was intentional or reckless and serious, and that privacy outweighed any competing public interest. Misusing information includes collecting, using or disclosing it. It is actionable without proof of damage, so a leaked note could be pursued even where no financial loss follows.",
      ],
    },
  ],
  checklistHeading: "Private practice privacy checklist",
  checklist: [
    "Write a plain-language confidentiality statement covering limits, mandatory reporting and who sees notes, and discuss it at the first session.",
    "Record consent for each additional use, such as telehealth, recorded sessions, supervision and reports to a referrer.",
    "Keep notes in a system with individual logins, multi-factor authentication and an audit trail, and not in general email or shared drives.",
    "Encrypt laptops and phones, and use a telehealth platform you have checked for storage location and access.",
    "Set a retention schedule of at least seven years for adults and to age 25 for minors, and log each destruction.",
    "Prepare a one-page procedure for access requests, with a way to redact information about other people.",
    "Write down what to do on receiving a subpoena, including who is the record holder and who to ask for advice.",
    "Arrange a records custodian in case of illness, death or closure, and tell clients how to reach them.",
    "Assess any AI note taker for storage, training use, consent wording and overseas processing before use.",
    "Prepare a breach plan that treats lost session notes as a likely serious harm event.",
  ],
  faqs: [
    {
      q: "I am a counsellor and not registered with Ahpra. Does the Privacy Act still apply?",
      a: "Probably yes. Counselling to improve psychological health fits the health service definition, and a business providing a health service and holding health information is outside the small business exemption whatever its turnover.",
    },
    {
      q: "Can I refuse a client access to their notes?",
      a: "Only on a ground in APP 12.3, such as a serious threat to anyone's life, health or safety or an unreasonable impact on others' privacy. You must give written reasons and consider an intermediary rather than a flat refusal.",
    },
    {
      q: "How long must I keep records?",
      a: "The long-standing professional standard, carried over from the APS Code of Ethics, is at least seven years after last contact for adults and until age 25 for records made while the client was under 18. Check the Psychology Board's final code for its exact wording. Counsellors should follow their state's rule and professional body advice.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6FB, Schedule 1 (APP 3, 6, 12, 13) and Schedule 2 (legislation.gov.au)", url: ACT },
    { label: "Psychology Board of Australia: Code of conduct", url: "https://www.psychologyboard.gov.au/Standards-and-Guidelines/Professional-practice-standards/Code-of-conduct" },
    { label: "Ahpra: Managing health records", url: "https://www.ahpra.gov.au/Resources/Managing-health-records" },
    { label: "Ahpra: Artificial intelligence in healthcare", url: "https://www.ahpra.gov.au/Resources/Artificial-Intelligence-in-healthcare" },
    { label: "Queensland Office of the Health Ombudsman: National Code of Conduct for Health Care Workers", url: "https://www.oho.qld.gov.au/for-providers/national-code-of-conduct-for-health-care-workers" },
    { label: "Health Records Act 2001 (Vic) (legislation.vic.gov.au)", url: "https://www.legislation.vic.gov.au/in-force/acts/health-records-act-2001" },
  ],
  related: ["/privacy-act/for/general-practices", "/privacy-act/for/allied-health-practices", "/privacy-law", "/templates/collection-notice-template", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
