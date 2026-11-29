import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "dental-practices",
  label: "Dental practices",
  title: "Privacy Act for Dental Practices in Australia",
  metaDescription: "A dental practice is covered by the Privacy Act whatever its turnover. See what x-rays, photos, labs and recalls mean for consent, records and breaches.",
  h1: "The Privacy Act for dental practices",
  intro: [
    "Yes, the Privacy Act 1988 applies to your dental practice, including a single-chair practice with turnover far below AU$3 million. Treating teeth is a health service, and a business that provides a health service and holds health information sits outside the small business exemption.",
    "This page covers what dental information the law is concerned with, how photos and before-and-after marketing are handled, how the Dental Board's expectations and state records laws set retention, what changes when a lab or scanning service is overseas, and a checklist for the practice manager.",
  ],
  sections: [
    {
      h2: "Why a booking form is already health information",
      body: [
        "Section 6D(4)(b) removes a business from the small business exemption if it \"provides a health service to another individual and holds any health information except in an employee record\". Section 6FB treats an activity as a health service if it is intended to assess, maintain or improve health, or to diagnose or treat an illness, disability or injury. A check-up, a filling and an extraction all qualify.",
        "The definition of health information in section 6FA is wider than clinical notes. It includes any other personal information collected to provide, or in providing, a health service. A patient's address, mobile number and the reason for their booking therefore count, and because health information is sensitive information, collecting it generally needs the patient's consent under APP 3.3, or another listed ground such as a permitted health situation.",
      ],
    },
    {
      h2: "What a dental practice holds",
      body: ["Dental records are visual and bulky, which makes them easy to copy and easy to lose."],
      bullets: [
        "Panoramic and intraoral radiographs, CBCT scans, intraoral and extraoral photos, and digital impressions.",
        "Medical history forms listing medications, allergies, anaesthetic reactions and conditions that affect treatment or sedation.",
        "Treatment plans, quotes, payment plan agreements and health fund claim details.",
        "Recall lists, text and email reminders, and parent or guardian details for child patients.",
        "Referral letters to specialists, laboratory scripts and correspondence with insurers.",
      ],
    },
    {
      h2: "Photos and before-and-after marketing",
      body: [
        "The shared Code of conduct that applies to dentists tells practitioners not to transmit, share, reproduce or post any person's information or images, even if the person is not named, without first getting written and informed consent. A cosmetic case photo on Instagram needs that consent, and the same code says advertising should not use testimonials about clinical aspects of a service.",
        "Marketing to your own patient list is a separate question. APP 7 generally bars direct marketing with personal information, and for sensitive information such as health information the exception in APP 7.4 needs the individual's consent. Commercial text and email messages are also governed by the Spam Act 2003, which APP 7.8 leaves to operate. A recall reminder for a check-up is part of care, while a whitening promotion is marketing and needs its own consent and an easy opt-out.",
      ],
    },
    {
      h2: "Records: Board expectations and how long to keep them",
      body: [
        "The Dental Board retired its separate Guidelines on dental records on 1 October 2020 and relies on the Code of conduct. Section 8.3 of that code asks for accurate records sufficient for continuity of care, held securely, and for prompt transfer or management of records when a patient asks or when a practice closes or relocates. That last duty matters when you sell the practice or a principal retires.",
        "APP 11.2 requires you to destroy or de-identify information you no longer need, unless a law requires you to keep it. The retention law is state based. In Victoria, Health Privacy Principle 4.2 stops a provider deleting health information until the later of 25 years of age, for information collected in childhood, or seven years after the last service, and requires a written note of each deletion. Check the equivalent rule in your own state or territory before clearing archives.",
      ],
    },
    {
      h2: "Overseas labs, cloud imaging and AI tools",
      body: [
        "Before sending patient details to a recipient outside Australia, APP 8.1 requires reasonable steps to make sure they do not breach the APPs. Section 16C goes further: if the overseas recipient does something that would breach the APPs, the act is treated as yours. Common examples are an overseas prosthetics laboratory, a cloud imaging archive hosted offshore and a dictation or scribing tool. Ask each vendor where data is stored and processed, and put the answer in your privacy policy under APP 1.4(f).",
        "Ahpra's guidance on artificial intelligence says the practitioner stays accountable for AI output and should tell patients when AI is used. For AI that reads radiographs, the practitioner is not expected to explain the model, but a tool that records consultations needs explicit informed consent. From 10 December 2026, APP 1.7 also requires a privacy policy to describe certain decisions made by computer programs that significantly affect people, so list any such tool you use.",
      ],
    },
    {
      h2: "Breaches in a dental setting",
      body: [
        "Typical events are ransomware on the practice management server, an imaging workstation that is stolen, a treatment plan emailed to the wrong patient and a former employee who keeps access. Under section 26WH, a suspected eligible data breach needs a reasonable and expeditious assessment, completed within 30 days. If you believe a breach has happened, section 26WK requires a statement to the OAIC and section 26WL requires you to notify affected patients. A serious interference with privacy can attract the penalties in section 13G, and sensitivity of the information is one of the listed factors.",
      ],
    },
  ],
  checklistHeading: "Dental practice privacy checklist",
  checklist: [
    "Map where images, charts and recalls live: practice software, imaging server, cloud backup, phones, email and the lab portal.",
    "Give new patients a short collection notice covering the APP 5 matters, and publish a privacy policy that meets APP 1.4.",
    "Add a written photo consent that says where images may appear, and keep a copy in the chart.",
    "Keep recall reminders separate from promotions, and add a working opt-out to every marketing message.",
    "Use individual logins with multi-factor authentication, and remove access the day a team member leaves.",
    "Test a restore of your backup each quarter, and keep one copy offline.",
    "Record where each lab, cloud vendor and finance provider stores data, and whether any is outside Australia.",
    "Write a retention schedule that follows your state's health records law, and log each destruction.",
    "Agree a records handover plan for a practice sale, a closure or a principal retiring.",
    "Run a breach drill once a year, using a stolen imaging workstation as the scenario.",
  ],
  faqs: [
    {
      q: "Do I need patient consent to send an x-ray to a specialist?",
      a: "Usually the patient would reasonably expect it, so APP 6.2(a) can cover a referral that is directly related to their care. Say so in your collection notice, and obtain consent for any use that goes beyond treatment.",
    },
    {
      q: "Can I post a patient's smile photo if I crop out the face?",
      a: "Not safely. The shared Code of conduct covers images of a person even when they are not named, and teeth can identify someone to people who know them. Get written, informed consent first.",
    },
    {
      q: "How long must I keep a child's dental record?",
      a: "It depends on your state or territory. Victoria, for example, requires information collected in childhood to be kept until the person turns 25, or seven years after the last service if later. Check your own jurisdiction's rule.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6FA, 6FB, 13G, 16C, Part IIIC and Schedule 1 (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "Ahpra: Shared Code of conduct", url: "https://www.ahpra.gov.au/Resources/Code-of-conduct/Shared-Code-of-conduct" },
    { label: "Dental Board of Australia: Dental records", url: "https://www.dentalboard.gov.au/Codes-Guidelines/Dental-records" },
    { label: "Ahpra: Meeting your professional obligations when using artificial intelligence in healthcare", url: "https://www.ahpra.gov.au/Resources/Artificial-Intelligence-in-healthcare" },
    { label: "Health Records Act 2001 (Vic), Schedule 1 (legislation.vic.gov.au)", url: "https://www.legislation.vic.gov.au/in-force/acts/health-records-act-2001" },
  ],
  related: ["/privacy-act/for/physiotherapy-clinics", "/privacy-act/for/general-practices", "/questions/do-i-need-a-privacy-policy", "/privacy-law", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
