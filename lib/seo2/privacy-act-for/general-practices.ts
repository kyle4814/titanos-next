import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "general-practices",
  label: "General practices",
  title: "Privacy Act for General Practices in Australia",
  metaDescription: "GP clinics hold the most sensitive records in the country. See how the Privacy Act, My Health Record, RACGP standards and AI scribes shape what you must do.",
  h1: "The Privacy Act for general practices",
  intro: [
    "Yes, every general practice that provides health services and holds patient records is covered by the Privacy Act 1988, whatever its turnover. Beyond the Act, a GP practice answers to the Medical Board's code of conduct, to the My Health Records Act 2012 if it uploads to My Health Record, and to the RACGP Standards if it is accredited.",
    "This page is for practice owners, practice managers and principal GPs. It covers who holds the record, how those layers fit together, how to answer record requests and data extract requests, what to ask before switching on an AI scribe, and a checklist.",
  ],
  sections: [
    {
      h2: "Who holds the record, and why it matters",
      body: [
        "The Act places duties on the entity that holds personal information. In a general practice that is often a company or trust that owns the practice, while the GPs work as employees or contractors. The RACGP advises that a subpoena or court order should be addressed to the holder of the record, usually the practice and sometimes an individual GP. If it names the wrong person, the recipient should ask the issuer to correct it.",
        "Settle the holder question in writing: who is responsible for the privacy policy, security, access requests and breach decisions, and what happens to records when a doctor leaves or the practice is sold. The Medical Board's code expects doctors to transfer records promptly when a patient or authorised third party asks.",
      ],
    },
    {
      h2: "The layers on top of the Act",
      body: [
        "Doctors are not covered by the shared Code of conduct that applies to many other health professions. They follow Good medical practice. Section 4.4 requires confidentiality, accessing a record only with a legitimate need, and care with email, text messages and social media. Section 10.5 requires records to be held securely, changes to be dated, and records to be kept for the period the law requires and destroyed securely afterwards.",
        "The RACGP Standards for general practices (5th edition) set Criterion C6.3, confidentiality and privacy of health and other information, and Criterion C6.4, information security. Accreditation assessors look for evidence that you do these things, which makes the standards a practical audit script for the Act's APP 11 duty to take reasonable steps.",
      ],
    },
    {
      h2: "My Health Record",
      body: [
        "If your practice is a registered healthcare provider organisation, the My Health Records Act applies as well. Section 78A requires prescribed organisations to share specified information with the system when providing certain kinds of care, with a civil penalty of 30 penalty units. Section 75 requires you to notify both the System Operator and the Information Commissioner as soon as practicable if you become aware of an unauthorised collection, use or disclosure involving a My Health Record, or an event that compromises the system's security. That civil penalty is 1,500 penalty units. This duty is separate from the notifiable data breaches scheme and can apply even where the other scheme does not.",
      ],
    },
    {
      h2: "Patient requests, third parties and data extracts",
      body: [
        "APP 12.1 gives a patient access on request. An organisation must respond within a reasonable period, give access in the manner requested where reasonable, and may not charge an excessive fee. Refusal is allowed only on listed grounds, such as a reasonable belief that access would pose a serious threat to life, health or safety, or an unreasonable impact on other people's privacy, and a refusal needs written reasons under APP 12.9.",
        "Requests from insurers, lawyers and employers are different, because the patient has not necessarily asked. The RACGP suggests asking whether consent was obtained, whether the whole record is needed, and whether to seek advice from your medical defence organisation. Preparing a report falls outside Medicare, so fees are agreed with the requester.",
        "Data extracts for research or analytics are a secondary use. The RACGP says any party using practice data for a secondary purpose should sign a formal data sharing agreement or contract, and the practice should nominate someone to approve requests and keep a log.",
      ],
    },
    {
      h2: "AI scribes and recorded consultations",
      body: [
        "Ahpra's guidance on artificial intelligence says a practitioner using an AI scribe remains responsible for checking the accuracy of the record, should tell the patient about the tool, and generally needs informed consent, ideally noted in the health record. It warns that recording a private conversation without consent can have criminal implications and that the tool should ask for consent as its first step.",
        "Ask the vendor where audio and transcripts are stored, whether they train models on your data, how long they are kept and whether any processing is overseas, because APP 8 and section 16C make you answerable for what an overseas recipient does with the information. From 10 December 2026, APP 1.7 also adds a privacy policy line for decisions made by computer programs that significantly affect individuals.",
      ],
    },
  ],
  checklistHeading: "General practice privacy checklist",
  checklist: [
    "Name the record holder, the privacy officer and the person who decides breach questions, and write it down.",
    "Compare your procedures against RACGP Criteria C6.3 and C6.4, and list the gaps.",
    "Give every staff member and locum a named login, multi-factor authentication and the minimum access their role needs.",
    "Switch on audit logging in the clinical software and review unusual record access each month.",
    "Check results and reminder messages go to a verified number or address, and confirm identity before releasing results by phone.",
    "Write a one-page procedure for patient access requests, subpoenas and third party requests, with a named approver.",
    "Sign a data sharing agreement before any extract leaves the practice.",
    "Review every AI tool for storage location, model training, retention and consent wording before it is used on patients.",
    "If you upload to My Health Record, add the section 75 notification step to your breach plan.",
    "Rehearse a breach once a year, including the 30-day assessment record and the OAIC statement.",
  ],
  faqs: [
    {
      q: "Is a solo GP in a rented room covered by the Privacy Act?",
      a: "Yes. Providing a health service and holding health information removes a business from the small business exemption, so size and turnover do not matter. Employee records are the only carve-out.",
    },
    {
      q: "Can I refuse a patient a copy of their record?",
      a: "Only on a ground listed in APP 12.3, for example a reasonable belief that access would pose a serious threat to life, health or safety. You must give written reasons and tell the patient how to complain, and look for another way to meet their needs.",
    },
    {
      q: "Do I need consent to use an AI scribe?",
      a: "Ahpra's guidance says informed consent is generally required where a generative AI scribe takes in personal data, and it should be noted in the record. Do not start recording before the patient agrees.",
    },
    {
      q: "Which breach rules apply if a My Health Record is involved?",
      a: "Both schemes may apply. The notifiable data breaches scheme covers eligible data breaches of the practice, while section 75 of the My Health Records Act separately requires notice to the System Operator and the Information Commissioner.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Schedule 1 (APP 1, 8, 11, 12) and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "My Health Records Act 2012, sections 75 and 78A (legislation.gov.au)", url: "https://www.legislation.gov.au/C2012A00063/latest/text" },
    { label: "Medical Board of Australia: Good medical practice", url: "https://www.medicalboard.gov.au/Codes-Guidelines-Policies/Code-of-conduct" },
    { label: "RACGP: Standards for general practices, 5th edition", url: "https://www.racgp.org.au/running-a-practice/practice-standards/standards-5th-edition/standards-for-general-practices-5th-ed" },
    { label: "RACGP: Managing third party and patient requests for a medical record", url: "https://www.racgp.org.au/running-a-practice/security/managing-practice-information/managing-third-party-and-patient-requests" },
    { label: "RACGP: Secondary use of general practice data", url: "https://www.racgp.org.au/running-a-practice/security/managing-practice-information/the-secondary-use-of-general-practice-data" },
    { label: "Ahpra: Artificial intelligence in healthcare", url: "https://www.ahpra.gov.au/Resources/Artificial-Intelligence-in-healthcare" },
  ],
  related: ["/privacy-act/for/dental-practices", "/privacy-act/for/physiotherapy-clinics", "/privacy-reform/automated-decision-making-transparency", "/products/breach-response-runbook", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
