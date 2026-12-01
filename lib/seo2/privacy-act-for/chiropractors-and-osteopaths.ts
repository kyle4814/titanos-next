import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "chiropractors-and-osteopaths",
  label: "Chiropractors and osteopaths",
  title: "Privacy Act for Chiropractors and Osteopaths",
  metaDescription: "Chiropractors and osteopaths are bound by the Privacy Act at any turnover. See what records you hold, what AHPRA boards expect and a checklist to work through.",
  h1: "The Privacy Act for chiropractors and osteopaths",
  intro: [
    "If you run a chiropractic or osteopathic practice, the Privacy Act 1988 almost certainly applies to you. A practice that provides a health service and holds health information is not allowed to use the small business exemption, so a one-chair practice with modest takings is in the same position as a multi-clinic group.",
    "Below is a plain account of what you hold, which duties come from the Act, what the Chiropractic Board of Australia and the Osteopathy Board of Australia add through AHPRA, and a numbered list of jobs you can work through at your own pace.",
  ],
  sections: [
    {
      h2: "How the Act reaches a practice of any size",
      body: [
        "Section 6D of the Privacy Act exempts many small operators, meaning businesses with annual turnover of AU$3 million or less. It then lists who stays inside the Act regardless, and a provider of a health service that holds health information is on that list. Section 6FB treats a health service as an activity meant to assess, maintain or improve a person's health, or to diagnose or treat an illness or disability. Spinal and musculoskeletal care fits that wording comfortably.",
        "What this means in practice is that the question of turnover can be set aside. The only carve-out is health information inside an employee record, such as a staff member's sick leave certificate.",
      ],
    },
    {
      h2: "What sits in your files and systems",
      body: [
        "Health information is sensitive information under the Act, and sensitive information gets a higher standard of care than names and phone numbers. Most practices hold more of it than they realise.",
      ],
      bullets: [
        "Case histories, examination findings, treatment notes, outcome questionnaires and care plans.",
        "X-ray and other imaging reports, plus referral letters to and from GPs, specialists and radiologists.",
        "Claims details for health funds, workers compensation insurers, motor accident schemes and the Department of Veterans' Affairs.",
        "Posture photos, intake forms about medications and past injuries, and notes on children, including consent from a parent or guardian.",
        "Booking history, reminder messages, card payment tokens and any telehealth recordings.",
      ],
    },
    {
      h2: "The principles that cause the most work",
      body: [
        "APP 3 asks you to collect sensitive information only with consent and only where it is reasonably necessary for your service. APP 5 means a patient should be told at intake who you are, why you collect the information and who you usually pass it to, which is the short collection notice many practices skip. APP 6 limits use and disclosure to the purpose of collection, with exceptions such as a reasonable expectation of the patient.",
        "APP 11 is about keeping information safe and getting rid of it when it is no longer needed. For a clinic this covers locked cabinets, patch management, unique logins and a disposal routine. APP 12 gives patients access to their own file, and APP 13 lets them ask for corrections, so your notes need to be findable on request.",
        "Penalties are real. A serious or repeated interference with privacy can lead to a civil penalty under section 13G, and a court may order up to the greater of AU$50 million, three times any benefit obtained, or 30 percent of adjusted turnover for a body corporate. Lower infringement notices exist for smaller failures.",
      ],
    },
    {
      h2: "What AHPRA and the National Boards add",
      body: [
        "Chiropractors and osteopaths are registered health practitioners under the National Law, and each profession has a National Board that works with AHPRA. Both boards publish a code of conduct that includes confidentiality and privacy, and they publish guidance on clinical records. A complaint about how you handled a record can go to the regulator even when the OAIC is not involved. Check the current code on your board's website because boards revise them.",
        "State and territory laws can stack on top. New South Wales, Victoria and the ACT have their own health records statutes for private providers, with their own access and retention rules. Our [state privacy law pages](/privacy-law) outline where each applies.",
      ],
    },
    {
      h2: "If something goes wrong",
      body: [
        "The notifiable data breaches scheme in Part IIIC requires you to notify the OAIC and the people affected when an eligible data breach is likely to cause serious harm. Health information raises that likelihood. You get up to 30 days to assess a suspected breach, but containment should start the same day.",
        "Common practice incidents include a clinic laptop left in a car, an email to the wrong patient and a compromised reception inbox. Write the response down before you need it, using our [breach response runbook](/products/breach-response-runbook) as a starting point.",
      ],
    },
  ],
  checklistHeading: "Chiropractic and osteopathy practice checklist",
  checklist: [
    "Draw a map of every location patient data lives, including paper, practice software, email, phones, imaging tools and backups.",
    "Publish a privacy policy that meets APP 1, and print a short collection notice for the intake form.",
    "Give every staff member their own login and require multi-factor authentication on email and practice software.",
    "Restrict who can open which records, and review the access log each month.",
    "Encrypt laptops and phones, set auto-lock and confirm you can wipe a lost device.",
    "Ask your software supplier where patient data is stored and whether any is sent overseas, which engages APP 8.",
    "Use secure messaging or password-protected attachments for referrals and reports, and check the recipient first.",
    "Write a one-page breach plan naming who decides, who contacts patients and who notifies the OAIC.",
    "Set a retention and destruction schedule that matches your state records rules and your board's guidance.",
    "Brief new starters in their first week, and refresh the whole team once a year using a real incident.",
  ],
  faqs: [
    {
      q: "I work alone from a rented room. Does the Act still apply?",
      a: "Yes, if you provide a health service and hold health information. Section 6D takes health service providers out of the small business exemption, so working alone changes nothing.",
    },
    {
      q: "Do I need consent to take a photo of a patient's posture?",
      a: "Health and other sensitive information generally needs the person's consent under APP 3, and the photo should be stored with the same care as the clinical file. Record the consent in the notes.",
    },
    {
      q: "Can I share notes with another clinician treating the same patient?",
      a: "Often yes, where the patient would reasonably expect it and it relates to their care, which is the APP 6 test. If in doubt, ask the patient and note the answer.",
    },
    {
      q: "Does AHPRA enforce the Privacy Act?",
      a: "No. The OAIC enforces the Privacy Act. AHPRA and your National Board handle professional conduct, which includes confidentiality, so one incident can be looked at by both.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6FB, 13G and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Chiropractic Board of Australia", url: "https://www.chiropracticboard.gov.au/" },
    { label: "Osteopathy Board of Australia", url: "https://www.osteopathyboard.gov.au/" },
    { label: "AHPRA", url: "https://www.ahpra.gov.au/" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/products/breach-response-runbook", "/privacy-law", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
