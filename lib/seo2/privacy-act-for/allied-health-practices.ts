import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "allied-health-practices",
  label: "Allied health practices",
  title: "Privacy Act for Allied Health Practices",
  metaDescription: "Occupational therapists, podiatrists, dietitians, speech pathologists and others hold health records. See which privacy rules apply and what NDIS work adds.",
  h1: "The Privacy Act for allied health practices",
  intro: [
    "Yes, the Privacy Act 1988 covers an allied health practice that provides a health service and holds health information, whatever its turnover. That includes occupational therapists, podiatrists, chiropractors, osteopaths, speech pathologists, dietitians and exercise physiologists. Physiotherapy has its own page, so this one looks at the rest of the group.",
    "The difficulty is that allied health is not one profession. Some of these practitioners answer to an Ahpra National Board and some do not, and many also work under NDIS rules. This page sorts out which rules apply to whom and how to run one set of habits that covers all of them.",
  ],
  sections: [
    {
      h2: "Three regulatory situations, one Act",
      body: [
        "The first group is registered with a National Board and follows the shared Code of conduct. Ahpra lists chiropractic, occupational therapy, osteopathy and podiatry among the professions it covers. The code asks you to hold records securely, never to open a record without a professional reason, and to pass records on properly when a patient asks or when you close or relocate.",
        "The second group is not covered by any of the fifteen National Boards. Speech pathology, dietetics and exercise physiology are the usual examples. They are bound by the Privacy Act and by the codes of their professional associations, and in Queensland the Health Ombudsman lists dietitians among the health care workers who must comply with the National Code of Conduct for Health Care Workers. Check whether your state has an equivalent.",
        "The third situation is overlap. A podiatrist and a speech pathologist can work in the same clinic under different codes, so write one clinic-wide privacy procedure and apply the stricter standard to everyone.",
      ],
    },
    {
      h2: "NDIS participants and funded work",
      body: [
        "If you are a registered NDIS provider, the NDIS Practice Standards add requirements. The Rights and Responsibilities module includes a privacy and dignity outcome. The indicators say each participant is advised of confidentiality policies in language and a mode of communication they understand, and that each participant understands and agrees to what personal information will be collected and why, including recorded material in audio or visual format.",
        "For a therapist, that means an NDIS client's consent covers more than a signed form at intake. Explain, in a way the participant or their decision-maker can follow, why you take video of a task or a swallow, who will see reports, and how the participant can ask for a copy. Keep the explanation in the file.",
      ],
    },
    {
      h2: "Video, photos and movement or swallowing assessments",
      body: [
        "Allied health uses recordings more than most health work: gait video for a podiatrist, a handwriting sample for an occupational therapist, a mealtime recording for a speech pathologist, a food diary photo for a dietitian. Each is health information and sensitive information, so APP 3.3 generally requires consent for the collection.",
        "The shared Code of conduct adds a specific rule against sharing or posting any person's information or images, even unnamed, without written and informed consent. Case studies and social media posts need that written consent, and a parent or guardian's consent for a child. If a recording tool stores files offshore, APP 8.1 and section 16C apply, so choose where the footage lives and put the answer in your privacy policy.",
      ],
    },
    {
      h2: "Group sessions, shared spaces and mobile work",
      body: [
        "Many allied health services run in shared spaces: a hydrotherapy pool, a school, an aged care facility or a client's home. The code's confidentiality section expects surroundings that allow private discussions, particularly where several people are being seen at once. APP 11.1 requires reasonable steps to protect information from unauthorised access, and APP 11.3 confirms those steps include technical and organisational measures.",
        "For mobile work, that means a locked device with its own encryption, no paper notes left in a car and no client details in a group chat. If a school or facility staff member wants a copy of your report, consider what they need to know and whether the family has agreed, because APP 6.1 limits use and disclosure to the purpose of collection unless consent or another exception applies.",
      ],
    },
    {
      h2: "Reports, children and retention",
      body: [
        "Reports to insurers, employers, schools and funders are disclosures. Decide before you write whether you are doing so with consent or because a scheme requires it, and keep to what was asked for. When you collect a family history from a client to provide care, section 16B(1A) treats the third-party health details in that history as a permitted collection, as long as the history is necessary for the care and comes from the patient or, if the patient cannot give it, a responsible person.",
        "Records for children need a longer shelf life. Victoria's Health Records Act, for example, bars a provider from deleting information collected in childhood until the person turns 25, or seven years after the last service if later. Other jurisdictions differ, so confirm your state's rule, keep a deletion log and make sure APP 11.2 destruction waits for that period to end.",
      ],
    },
  ],
  checklistHeading: "Allied health privacy checklist",
  checklist: [
    "Work out which rules bind each clinician: National Board code, state health care worker code, association code and NDIS standards.",
    "Write one clinic privacy procedure that follows the strictest applicable standard for every team member.",
    "Update the intake form with consent wording for recordings, photos, shared reports and telehealth, in plain language.",
    "Create an NDIS consent explanation that covers audio and visual material, and note it in the participant's file.",
    "Control who can open each record, and switch on logging so unexpected access shows up.",
    "Set rules for mobile work: encrypted devices, no paper in vehicles and no client details in personal messaging apps.",
    "Check where any video, scheduling or notes tool stores data, and record the answer for your privacy policy.",
    "Record retention periods for adults and children, and keep a log of each destruction.",
    "Put a records handover plan in place for staff leaving and for a practice closing or being sold.",
    "Brief new starters on privacy in their first week, using one real example from your clinic.",
  ],
  faqs: [
    {
      q: "I am a dietitian with no Ahpra registration. Do I still have to follow the Privacy Act?",
      a: "Yes, if you provide a health service and hold health information. Registration is not the test, and turnover is not either. Several states also apply a code of conduct to unregistered health workers.",
    },
    {
      q: "Do NDIS rules replace the Privacy Act for my NDIS clients?",
      a: "No. The NDIS Practice Standards add expectations for registered providers on top of the Act, including how you explain what you collect and why, so you must satisfy both.",
    },
    {
      q: "Can I use a child's session video in a staff training presentation?",
      a: "Only with written, informed consent from the child's parent or guardian, and the child's own views where appropriate, covering that exact use. Otherwise de-identify thoroughly or use a different example.",
    },
    {
      q: "Does a small allied health clinic need a privacy policy?",
      a: "Yes. APP 1.3 requires every APP entity to have a clearly expressed, up-to-date privacy policy that covers the matters in APP 1.4, and breaching that requirement can lead to an infringement notice under section 13K.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6FB, 13K, 16B and Schedule 1 (legislation.gov.au)", url: ACT },
    { label: "Ahpra: Shared Code of conduct", url: "https://www.ahpra.gov.au/Resources/Code-of-conduct/Shared-Code-of-conduct" },
    { label: "Ahpra: Managing health records", url: "https://www.ahpra.gov.au/Resources/Managing-health-records" },
    { label: "NDIS Quality and Safeguards Commission: Core module, Rights and Responsibilities", url: "https://www.ndiscommission.gov.au/rules-and-standards/ndis-practice-standards/core-module-rights-and-responsibilities" },
    { label: "Queensland Office of the Health Ombudsman: National Code of Conduct for Health Care Workers", url: "https://www.oho.qld.gov.au/for-providers/national-code-of-conduct-for-health-care-workers" },
    { label: "Health Records Act 2001 (Vic) (legislation.vic.gov.au)", url: "https://www.legislation.vic.gov.au/in-force/acts/health-records-act-2001" },
  ],
  related: ["/privacy-act/for/physiotherapy-clinics", "/privacy-act/for/psychologists-and-counsellors", "/industries/medical-and-allied-health", "/privacy-law", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
