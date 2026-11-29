import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "physiotherapy-clinics",
  label: "Physiotherapy clinics",
  title: "Privacy Act for Physiotherapy Clinics in Australia",
  metaDescription: "Physiotherapists are covered by the Privacy Act whatever their turnover, because they hold health information. What that means for records, breaches and staff.",
  h1: "The Privacy Act for physiotherapy clinics",
  intro: [
    "Yes, the Privacy Act 1988 covers your physiotherapy clinic, and it does so even if your turnover is well under AU$3 million. A business that provides a health service and holds health information is carved out of the small business exemption by section 6D(4)(b) of the Act, so a sole practitioner renting one room is treated the same way as a large group practice.",
    "This page covers which records the law is about, what the notifiable data breaches scheme asks of you, where state laws and your registration board add to the federal rules, and a checklist you can finish in an afternoon.",
  ],
  sections: [
    {
      h2: "Why the small business exemption does not help you",
      body: [
        "Most Australian businesses with annual turnover of AU$3 million or less are outside the Privacy Act. Section 6D lists the exceptions, and the relevant one covers a business that \"provides a health service to another individual and holds any health information except in an employee record\". Section 6FB defines a health service broadly, including any activity intended to assess, maintain or improve health or to treat an injury. Physiotherapy sits squarely inside that.",
        "The test is not size. Holding one patient's file is enough, and only health information about your own staff in an employee record is left out. Turnover therefore changes nothing for your clinic, and the same exception catches a podiatrist or an exercise physiologist working from a studio.",
      ],
    },
    {
      h2: "What a physiotherapy clinic actually holds",
      body: [
        "Health information is a kind of sensitive information, which the Act protects more strictly than contact details. A clinic usually holds more than its owner first lists.",
      ],
      bullets: [
        "Identity details, date of birth, Medicare number, health fund details and, for some patients, veterans' or workers compensation claim numbers.",
        "Clinical notes, assessments, treatment plans, outcome measures and referral letters from GPs and specialists.",
        "Photos and video of posture or movement, imaging reports and intake forms covering injury history, medications and sometimes mental health.",
        "Payment records, SMS and email reminders, telehealth records and insurer or case manager correspondence.",
      ],
    },
    {
      h2: "The Australian Privacy Principles that bite hardest",
      body: [
        "APP 1 requires a clearly expressed, up-to-date privacy policy, and lacking one can attract an infringement notice under section 13K. APP 3 generally requires the patient's consent to collect sensitive information. APP 6 stops you using or disclosing a record for another purpose unless an exception applies, such as a reasonable expectation or a permitted health situation. Referring a patient to a GP is expected. Sending photos to a conference is not.",
        "APP 11 is the principle that causes most trouble in practice. You must take reasonable steps to protect personal information from misuse, interference, loss and unauthorised access, and the Act says those steps include technical and organisational measures. You must also destroy or de-identify information you no longer need, unless a law requires you to keep it. State health records laws set retention periods, so check yours before deleting anything.",
        "APP 12 and APP 13 give patients the right to see and correct their records, which is hard to honour if a file is spread across three systems. For a serious interference with privacy, section 13G sets a maximum penalty for a body corporate of the greatest of AU$50 million, three times the benefit obtained (if a court can work it out) or, if it cannot, 30 percent of adjusted turnover, and AU$2.5 million for anyone else.",
      ],
    },
    {
      h2: "Data breaches: the 30-day clock",
      body: [
        "Under the notifiable data breaches scheme in Part IIIC, an eligible data breach is unauthorised access to or disclosure of personal information, or a loss of it where access is likely, that is likely to result in serious harm to an individual. In judging serious harm the Act tells you to weigh the kind and sensitivity of the information, and clinical records rank at the top.",
        "If you suspect an eligible breach, section 26WH requires a reasonable and expeditious assessment and all reasonable steps to finish it within 30 days. If you then have reasonable grounds to believe a breach has happened, you must prepare a statement, give it to the OAIC and notify the affected individuals as soon as practicable. Typical clinic breaches are a referral emailed to the wrong address, a lost unencrypted laptop, a ransomware attack on reception and a staff member opening a record with no clinical reason.",
      ],
    },
    {
      h2: "Where state law and your registration board add to this",
      body: [
        "New South Wales, Victoria and the Australian Capital Territory each have a health records statute that applies to private providers, with its own principles and retention rules. It operates alongside the federal Act, so a clinic there may need to meet both. Our [privacy law by state](/privacy-law) pages cover each jurisdiction.",
        "As a registered health practitioner you also owe confidentiality duties under the National Law and your Board's code of conduct, enforced by AHPRA. A privacy breach can therefore reach a regulator as well as the OAIC. If you connect to My Health Record, the My Health Records Act 2012 adds its own security and reporting duties.",
      ],
    },
  ],
  checklistHeading: "Physiotherapy clinic privacy checklist",
  checklist: [
    "List every place patient information lives: practice software, email, phones, shared drives, paper files, backups and booking or payment tools.",
    "Publish a privacy policy that covers the matters in APP 1.4, and give new patients a short collection notice at intake.",
    "Turn on multi-factor authentication for email, practice software and cloud storage, and give each person their own login.",
    "Limit record access by role, and switch on audit logs so you can see who opened a file.",
    "Encrypt laptops and phones, set screen locks and enable remote wipe.",
    "Check where your software vendor stores data, because sending health information overseas engages APP 8.",
    "Send referrals and reports by secure messaging or an encrypted attachment, and confirm the address first.",
    "Write a one-page breach plan: who decides, how to contain it, how the 30-day assessment is recorded and who notifies the OAIC and patients.",
    "Set a retention schedule that matches your state's health records rules, and destroy or de-identify the rest.",
    "Train every new starter on privacy in week one, and repeat it yearly with a real example from the clinic.",
  ],
  faqs: [
    {
      q: "I am a sole practitioner earning under AU$3 million. Am I really covered?",
      a: "Yes. Section 6D(4)(b) removes any business that provides a health service and holds health information from the small business exemption, so turnover is irrelevant. Only health information held in an employee record is outside the test.",
    },
    {
      q: "Do I need a privacy policy if I only take bookings by phone?",
      a: "Yes. APP 1.3 requires every APP entity to have a clearly expressed, up-to-date policy, whatever channels it uses. Publish it online and keep a printed copy at reception.",
    },
    {
      q: "Is emailing a referral letter a breach?",
      a: "Not by itself. It is an eligible data breach if it reaches the wrong person and serious harm is likely. Because health information is sensitive, always assess a misdirected clinical email and record the assessment.",
    },
    {
      q: "Do the new automated decision rules affect a clinic?",
      a: "From 10 December 2026 a privacy policy must describe certain computer-made decisions that significantly affect people. Booking software alone is unlikely to be caught, but check any tool that screens or ranks patients.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6FB, 13G, 13H, 13K and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Physiotherapy Board of Australia", url: "https://www.physiotherapyboard.gov.au/" },
    { label: "AHPRA: privacy", url: "https://www.ahpra.gov.au/Resources/Privacy.aspx" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/products/breach-response-runbook", "/privacy-law", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
