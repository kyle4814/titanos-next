import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";
const SIA = "https://www.legislation.gov.au/C2014A00036/latest/text";

const entry: Seo2Entry = {
  slug: "training-organisations-rtos",
  label: "Training organisations (RTOs)",
  title: "Privacy Act for Training Organisations (RTOs) in Australia",
  metaDescription: "A registered training organisation holds student identifiers, health details and reporting data. See how the Privacy Act and the USI rules apply to small RTOs.",
  h1: "The Privacy Act for registered training organisations",
  intro: [
    "A registered training organisation of any size has privacy duties that do not depend on the AU$3 million turnover line. The Student Identifiers Act 2014 treats a breach of its own record-keeping rules as an interference with privacy under the Privacy Act 1988, and it says an entity that is not otherwise an organisation is treated as one for the Commissioner's investigation. So the Unique Student Identifier (USI) data you keep is regulated even where the rest of your records are not.",
    "This page covers the records an RTO holds, how the USI rules work, where the Privacy Act reaches the rest, what reporting to NCVER adds, and a checklist.",
  ],
  sections: [
    {
      h2: "Two layers: the USI rules and the Privacy Act",
      body: [
        "Section 17 of the Student Identifiers Act says an entity must not collect, use or disclose a person's protected information unless the Act authorises it. Section 19(1) authorises collection, use or disclosure with the individual's consent, express or implied, and section 19(2) says a student cannot consent to you using their USI as your own identifier for them. So your student number must be your own, not the USI. Section 16(2) requires any entity that keeps a record of student identifiers to take reasonable steps to protect it from misuse, interference, loss and unauthorised access, modification or disclosure. Section 11 requires you to destroy personal information collected solely to make a USI application on a student's behalf, as soon as practicable after the application, unless a law requires you to keep it.",
        "Section 23 treats a contravention of sections 11, 16 or 17 as an interference with privacy, and section 23(2) treats the entity as an organisation for the Commissioner's complaint and investigation process. Separately, a business that is not a small business operator under section 6D of the Privacy Act is bound by the APPs for everything else it holds.",
      ],
    },
    {
      h2: "When the Privacy Act covers the rest of your records",
      body: [
        "Section 6D(1) sets the small business line at turnover of AU$3,000,000 or less, and section 6D(4) removes a business that provides a health service and holds health information, discloses personal information for a benefit, or is a contracted service provider for a Commonwealth contract. An RTO delivering training under a Commonwealth agreement should read the contract before assuming it is exempt. Section 7B(5) can instead exempt acts a contractor does to meet obligations under a State contract, which means the state agreement and state law become the main rules for that work.",
        "Even where the Act does not apply, regulators, funders, employers who send students and the students themselves will expect APP standards. The statutory tort for serious invasions of privacy applies to any person, so a small RTO that misuses student information is not beyond reach.",
      ],
    },
    {
      h2: "What an RTO holds",
      body: [
        "Student files are broader than a name and an enrolment form.",
      ],
      bullets: [
        "Identity documents, USIs, contact details and, for apprentices and trainees, employer and contract details.",
        "Language, literacy and numeracy results and, where the student discloses it, disability or health details used to arrange support, all of which are health information or sensitive information under the Act.",
        "Cultural background and Indigenous status collected for national reporting, which can be racial or ethnic origin.",
        "Assessment evidence such as photos, videos of practical tasks, workplace logbooks and third party reports from supervisors.",
        "Payment, funding eligibility and concession records, and trainer files with qualifications and checks.",
      ],
    },
    {
      h2: "Reporting data and who sees it",
      body: [
        "ASQA states that all RTOs must collect and report information about students, training activity and outcomes under the Data Provision Requirements and the National VET Data Policy. It also states that reporting is moving from AVETMISS to the VET Information Standard, and that the amended Data Provision Requirements instrument took effect on 1 October 2026. Data may go to NCVER directly or through a state or territory authority, so check which pathway you are on and what your student notice says about it.",
        "Keep the audience in mind when you build a student management system. APP 11 expects technical and organisational measures. A trainer, an assessor, a finance officer and a student support worker do not all need the same view of a file, and disability notes in particular should sit behind a tighter permission. Where a vendor hosts the system overseas, APP 8 applies to any disclosure to it, and you will need to tell students under APP 5.",
      ],
    },
    {
      h2: "When something goes wrong",
      body: [
        "If the Act applies, the notifiable data breaches scheme asks you to assess a suspected eligible data breach within 30 days under section 26WH. A file with identity documents, a USI and a disability note is the kind the Act says to treat as sensitive when it judges serious harm. Sections 26WK and 26WL then require a statement to the OAIC and notice to those affected. Even where the scheme does not apply, tell the affected students, tell the Registrar if USI records are involved, and keep a written record.",
      ],
    },
  ],
  checklistHeading: "RTO privacy checklist",
  checklist: [
    "Record whether you are inside or outside section 6D, and whether any Commonwealth or State contract changes the answer.",
    "Use your own student number, never the USI, as your internal identifier.",
    "Ask for consent before you collect or use a student's USI, and explain what you will do with it.",
    "Destroy the personal information you collected solely to make a USI application once it is no longer needed.",
    "Give students a plain privacy notice at enrolment that names NCVER and the state or territory authority reporting pathway.",
    "Restrict disability, health and language, literacy and numeracy records to the staff who arrange support.",
    "Check where your student management system and learning platform store data and who can reach it.",
    "Turn on multi-factor authentication for the student management system, email and the cloud drive, and log who opens files.",
    "Set a retention schedule that matches your registration and funding contract rules, and destroy what falls outside it.",
    "Write a breach plan that names who assesses, who notifies students and who tells the OAIC or Registrar.",
  ],
  faqs: [
    {
      q: "We are a small RTO under AU$3 million. Do we need privacy compliance?",
      a: "You need it for USI records regardless, because the Student Identifiers Act ties its record rules to the Privacy Act. For other records it depends on section 6D, including any health service you provide or Commonwealth contract you hold.",
    },
    {
      q: "Can we store a student's USI in our student number field?",
      a: "No. Section 19(2) of the Student Identifiers Act says the student cannot consent to you using their USI as your own identifier. Keep your own number and store the USI in a separate protected field.",
    },
    {
      q: "Can a trainer see everything on a student's file?",
      a: "Only if the role needs it. APP 11 asks for reasonable technical and organisational steps, and role-based permissions for health and disability notes are an ordinary way to meet that expectation.",
    },
    {
      q: "Does reporting to NCVER need student consent?",
      a: "Reporting is required of RTOs under the Data Provision Requirements and the National VET Data Policy, as ASQA explains. That is why the enrolment notice must be clear about what is reported and where it goes.",
    },
  ],
  sources: [
    { label: "Student Identifiers Act 2014, sections 11, 16, 17, 19 and 23 (legislation.gov.au)", url: SIA },
    { label: "Privacy Act 1988, sections 6D, 7B, 26WE to 26WL and Schedule 1 (legislation.gov.au)", url: ACT },
    { label: "ASQA: VET activity data reporting", url: "https://www.asqa.gov.au/for-providers/provider-obligations/data-collection-provision/vet-activity-data-reporting" },
    { label: "NCVER: Privacy policy", url: "https://www.ncver.edu.au/privacy" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/privacy-act", "/compare/small-business-exemption-vs-app-entity", "/templates/collection-notice-template", "/products/breach-response-runbook", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
