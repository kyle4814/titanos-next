import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "optometrists",
  label: "Optometrists",
  title: "Privacy Act for Optometrists and Optical Practices",
  metaDescription: "Optometrists hold health information, so the Privacy Act applies whatever your turnover. See your duties, the Optometry Board's role and a practical checklist.",
  h1: "The Privacy Act for optometrists",
  intro: [
    "An optometry practice that tests sight, prescribes lenses or manages eye disease is providing a health service, and the Privacy Act 1988 applies to it whatever the annual turnover. The usual small business exemption stops at businesses that hold health information.",
    "This page sets out what an optical practice keeps, which parts of the Act matter most, what the Optometry Board of Australia and AHPRA expect on top, and ten jobs to finish. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why a small optical practice is still covered",
      body: [
        "Under section 6D, a business with turnover of AU$3 million or less is generally outside the Act. The same section brings back any business that provides a health service and holds health information, and section 6FB describes a health service as any activity that assesses, maintains or improves someone's health or treats a disability. An eye examination and a retinal scan are both inside that description.",
        "The edge case worth knowing is the retail side. A dispensing-only optical shop may not be registered with a National Board, but if it holds eye test results and prescriptions as part of fitting glasses, it holds health information too. Treat the whole premises as covered.",
      ],
    },
    {
      h2: "What an optical practice holds",
      body: [
        "Eye health data is more revealing than it looks. A scan can hint at diabetes or hypertension, and a child's prescription history is a long record about a minor.",
      ],
      bullets: [
        "Prescriptions, visual field results, retinal and corneal images, and notes from dilated examinations.",
        "Referral letters to ophthalmologists and GPs, and the replies that come back.",
        "Medicare and health fund claim data, as well as DVA and workers compensation details.",
        "Frame fitting records, contact lens orders and delivery addresses.",
        "Recall lists, SMS reminders and online booking data, often held by a third-party vendor.",
      ],
    },
    {
      h2: "Duties that need attention first",
      body: [
        "Start with openness. APP 1 expects a current privacy policy, and APP 5 expects the patient to learn at the counter, not only on a website, what you collect and why. Where a parent books for a child, make sure your notice covers both of them.",
        "Next is security. APP 11 asks for reasonable steps to protect information from misuse, interference, loss and unauthorised access, which for a practice includes imaging servers, the recall database and every tablet used in the consulting room. Data you no longer need must be destroyed or de-identified unless a law says you keep it, and health records laws often do.",
        "Then access. Under APPs 12 and 13 a patient can ask for their prescription history or a scan, and ask for a mistake to be fixed. Plan how you will produce a complete copy, including images, within a reasonable time.",
      ],
    },
    {
      h2: "The Optometry Board and state law",
      body: [
        "Registered optometrists answer to the Optometry Board of Australia, supported by AHPRA, under the National Law. The Board's code of conduct covers confidentiality and its guidance covers records, so a breach of privacy can become a notification about professional conduct as well as an OAIC matter. Read the current versions on the Board's site instead of relying on a summary.",
        "New South Wales, Victoria and the ACT have separate health records laws that apply to private health providers, adding retention and access rules. Practices that join My Health Record also take on the security duties in the My Health Records Act 2012. Our [state privacy law pages](/privacy-law) explain where each statute applies.",
      ],
    },
    {
      h2: "Breaches in an optical practice",
      body: [
        "An eligible data breach under Part IIIC is unauthorised access or disclosure, or a loss that makes access likely, where serious harm to someone is likely. If you suspect one, you must assess it promptly and within 30 days, and notify the OAIC and affected people if it qualifies.",
        "Realistic examples include recall letters posted to the wrong address, an unlocked tablet in a waiting area, a supplier portal that exposed prescriptions and ransomware on the imaging server. The [breach response runbook](/products/breach-response-runbook) gives you a template to adapt.",
      ],
    },
  ],
  checklistHeading: "Optical practice privacy checklist",
  checklist: [
    "List every system holding patient data: practice management, imaging, recall, lens ordering, email, phones and backups.",
    "Publish a privacy policy and display a short notice at the front counter and on booking forms.",
    "Turn on multi-factor authentication for email, practice software and any supplier portal.",
    "Give each person a named account, remove shared logins and remove access when someone leaves the same day.",
    "Lock consulting room screens and tablets after a short idle time, and encrypt laptops.",
    "Ask recall and booking vendors in writing where data is stored and who can see it.",
    "Check that retinal images and scans are backed up and that you can retrieve them for an access request.",
    "Write a breach plan naming a decision maker and a contact for the OAIC and patients.",
    "Agree a retention and destruction schedule that meets your state health records rules.",
    "Run a yearly privacy briefing for optometrists, dispensers and reception staff.",
  ],
  faqs: [
    {
      q: "Is a dispensing optician with no optometrist on site covered?",
      a: "It can be. If the business holds health information such as prescriptions and eye test results while fitting glasses, section 6D can bring it inside the Act. Check your position against the text of the section.",
    },
    {
      q: "Are retinal images health information?",
      a: "Yes. Information about a person's health or a health service provided to them is health information, and images taken during an examination fall within it.",
    },
    {
      q: "How long must I keep records?",
      a: "It depends on your state or territory and on the patient's age. The Privacy Act asks you to destroy what you no longer need unless a law requires retention, so check state health records rules and your Board's guidance first.",
    },
    {
      q: "Do I have to tell patients about a recall system run by a vendor?",
      a: "Your collection notice should say that you pass details to service providers and for what purpose. You also stay responsible under the Act for how that vendor handles the data on your behalf in many cases.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6FB and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Optometry Board of Australia", url: "https://www.optometryboard.gov.au/" },
    { label: "AHPRA", url: "https://www.ahpra.gov.au/" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/products/breach-response-runbook", "/privacy-law", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
