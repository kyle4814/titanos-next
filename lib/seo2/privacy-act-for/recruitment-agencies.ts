import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "recruitment-agencies",
  label: "Recruitment agencies",
  title: "Privacy Act for Recruitment Agencies in Australia",
  metaDescription: "A recruitment agency often loses the small business exemption because it passes candidate details to clients. See what that means for CVs, checks and screening.",
  h1: "The Privacy Act for recruitment agencies",
  intro: [
    "A recruitment agency with turnover of AU$3 million or less can still be bound by the Privacy Act 1988. The small business exemption is lost by any business that discloses personal information about another individual to anyone else for a benefit, service or advantage, and putting a candidate's CV in front of a paying client is the core of the trade. Consent from the candidate is the main way back into the exemption.",
    "This page covers what an agency holds, the principles that matter most, breach notification and a checklist.",
  ],
  sections: [
    {
      h2: "Why the exemption is a poor bet for an agency",
      body: [
        "Section 6D(1) treats a business as small when its turnover for the previous financial year is AU$3,000,000 or less. Section 6D(4)(c) then says a business is not a small business operator if it \"discloses personal information about another individual to anyone else for a benefit, service or advantage\". Section 6D(4)(d) catches a business that provides a benefit, service or advantage to collect personal information about someone from another party, which can describe buying lists or paying a job board for candidate data.",
        "Section 6D(7) and (8) soften both limbs where the individual consented, or where the disclosure or collection is required or authorised by legislation. A candidate who signs a clear consent to be put forward to named kinds of employers is therefore in a different position from one whose CV was scraped and sent on. Where your model sits depends on your facts, so run to the APP standard from day one. Our [small business exemption versus APP entity](/compare/small-business-exemption-vs-app-entity) page sets out the full test.",
      ],
    },
    {
      h2: "What a recruitment database really contains",
      body: [
        "Candidate files are rich personal records, and several fields are sensitive information, which the Act protects more strictly.",
      ],
      bullets: [
        "CVs with address, date of birth, work rights, employment history, referee names and sometimes photos.",
        "Criminal record check results, which are named as sensitive information in the Act, along with health details from pre-employment medicals and notes about disability or injury.",
        "Notes on religion, ethnicity or union membership that a consultant types in without thinking, all of which count as sensitive information.",
        "Interview recordings, psychometric results and scores from screening software.",
        "For temporary and contract staff placed through you, tax file numbers, bank details, super details and ID documents.",
      ],
    },
    {
      h2: "The principles that matter most for candidates",
      body: [
        "APP 3.2 limits collection to what is reasonably necessary for your functions, and APP 3.3 generally requires consent before you collect sensitive information. APP 3.6 expects you to collect from the candidate unless that is unreasonable or impracticable, so contacting referees and pulling a LinkedIn profile call for care. APP 5 requires you to tell candidates who you are, why you collect, and who you will pass details to.",
        "The employee records exemption in section 7B(3) covers an employer's acts directly related to a current or former employment relationship. It does not turn a pool of applicants into employees, so a candidate database sits outside it. Temporary staff you employ may fall inside it for some records, but a mixed file needs a decision on each part.",
        "APP 8 applies when you send CVs to a recruiting platform, offshore support team or cloud product located overseas, and APP 11.2 requires you to destroy or de-identify information you no longer need. TFN information is also governed by the Privacy (Tax File Number) Rule 2015.",
      ],
    },
    {
      h2: "Screening software and the December 2026 change",
      body: [
        "From 10 December 2026, APP 1.7 to 1.9 require a privacy policy to describe certain computer-made decisions. The test covers a program that makes, or does a thing substantially and directly related to making, a decision that could reasonably be expected to significantly affect a person's rights or interests, where personal information is used. Section 1.9 says refusing or failing to make a decision counts. Automated CV ranking, knock-out questions and scoring of video interviews deserve a look. Our [automated decision-making page](/privacy-reform/automated-decision-making-transparency) explains the wording the policy needs.",
      ],
    },
    {
      h2: "If a candidate database is breached",
      body: [
        "Section 26WE defines an eligible data breach as unauthorised access or disclosure likely to cause serious harm, or a loss that makes that likely. Section 26WG tells you to weigh the sensitivity of the information, and a file holding identity documents, work history and a criminal record check is a high-risk file. Section 26WH requires a reasonable and expeditious assessment, completed within 30 days of becoming aware of reasonable grounds to suspect a breach. If you then believe a breach has happened, sections 26WK and 26WL require a statement to the OAIC and notice to the people affected as soon as practicable.",
        "If a client who received a shortlist loses it, both of you may have an eligible data breach. Sections 26WJ and 26WM relieve an entity of its own duty where another entity has complied for the same breach, so agree in your terms of engagement which party notifies.",
      ],
    },
  ],
  checklistHeading: "Recruitment agency privacy checklist",
  checklist: [
    "Decide in writing whether you are inside or outside the small business exemption, and run to the APPs either way.",
    "Add a consent line to your candidate registration form that names the kinds of clients their details may be sent to.",
    "Publish a privacy policy that covers CV storage, referees, overseas tools and any automated screening.",
    "Remove free-text fields that invite notes on religion, health or union membership, and train consultants on what not to type.",
    "Collect criminal record checks and medical results only where the role needs them, and keep them apart from the general file.",
    "Map every system that holds candidate data, including job boards, applicant tracking, email, phones and video interview tools.",
    "Turn on multi-factor authentication and role-based access, and remove leavers from every system on their last day.",
    "Set a retention rule for unplaced candidates and a monthly job that deletes or de-identifies files past it.",
    "Agree with clients who notifies if a shortlist is breached, and write it into your terms.",
    "List every screening tool that scores or filters candidates and record what it decides alone.",
  ],
  faqs: [
    {
      q: "Is a CV I received without asking covered?",
      a: "Yes. APP 4 requires you, within a reasonable period, to decide whether you could have collected the information under APP 3. If you could not, APP 4.3 requires you to destroy or de-identify it as soon as practicable, where that is lawful and reasonable and the information is not in a Commonwealth record.",
    },
    {
      q: "Can I keep candidates for future roles?",
      a: "Yes, if the candidate expects it and you tell them at collection. APP 11.2 still requires you to destroy or de-identify information you no longer need, so set a review period and apply it.",
    },
    {
      q: "Do I need consent to run a police check?",
      a: "A criminal record is sensitive information, so APP 3.3 generally requires consent to collect it. The check provider will also ask for the candidate's own authority. Collect it only where the role needs it.",
    },
    {
      q: "Does the employee records exemption cover my temps?",
      a: "It can cover acts directly related to a current or former employment relationship and an employee record you hold. It does not cover candidates who never became employees, so keep the two sets of records separate.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 7B, 26WE to 26WM and Schedule 1 (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Privacy (Tax File Number) Rule 2015 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2015L00249/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/privacy-act", "/compare/small-business-exemption-vs-app-entity", "/privacy-reform/automated-decision-making-transparency", "/templates/collection-notice-template", "/privacy-act/for/physiotherapy-clinics", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
