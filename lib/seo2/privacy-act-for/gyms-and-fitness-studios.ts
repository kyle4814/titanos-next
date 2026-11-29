import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "gyms-and-fitness-studios",
  label: "Gyms and fitness studios",
  title: "Privacy Act for Gyms and Fitness Studios",
  metaDescription: "Gyms hold injury histories, face or fingerprint access data and direct debits. Learn when the Privacy Act applies to a gym or studio and what to put in place.",
  h1: "The Privacy Act for gyms and fitness studios",
  intro: [
    "A gym is not obviously a health business, yet it collects health details, payment details and often biometric data about its members. Whether the Privacy Act 1988 applies to a particular gym depends on turnover and on what you actually do with member information, so the honest answer for most is: check, because the exemption is narrower than it looks.",
    "This page covers the four things that decide it, the member data a gym or studio typically holds, the rules for face and fingerprint entry systems, marketing limits and a short checklist.",
  ],
  sections: [
    {
      h2: "Four questions that decide whether the Act covers you",
      body: [
        "First, turnover. Under section 6D, a business with annual turnover of AU$3 million or less in the previous financial year is small, and a small business operator is generally outside the Act. A multi-site franchisee, or a studio owned by a company in a larger group, may be above the line once related bodies corporate are counted under section 6D(9).",
        "Second, health service. Section 6FB defines a health service as an activity that the person receiving or providing it intends or claims, expressly or otherwise, is to assess, maintain or improve health. A gym that screens members for medical conditions and promotes health outcomes, or a studio running rehabilitation or exercise physiology sessions, should assume it may fall in. Section 6D(4)(b) removes a health service provider that holds health information from the exemption. Third, trading in data: disclosing member details for a benefit, as in a paid partnership with a supplement brand, is another exception. Fourth, choice: a small operator can opt in under section 6EA.",
      ],
    },
    {
      h2: "What a gym or studio collects",
      body: [
        "The membership form is where it starts. Pre-exercise screening and joining forms tend to gather more than a gym needs to open the door.",
      ],
      bullets: [
        "Name, date of birth, address, phone, email and emergency contact, plus a parent or guardian for members under 18.",
        "Pre-exercise screening answers on heart conditions, injuries, pregnancy, medications and past surgery, plus trainer notes on injuries and goals.",
        "Body measurements, progress photos, weight, body composition scans and wearable data shared with a trainer.",
        "Bank or card details for direct debit, billing history and hold or cancellation requests.",
        "Access data: swipe or app check-ins, face or fingerprint templates, car park and entry CCTV.",
      ],
    },
    {
      h2: "Biometrics and cameras need extra care",
      body: [
        "Biometric information used for automated verification or identification, and biometric templates, are sensitive information under section 6(1). APP 3.3 generally requires the individual's consent to collect sensitive information, and the collection must be reasonably necessary for your functions. A face scan at the door is harder to defend as necessary when a key fob or app code does the same job, and members who decline need a real alternative.",
        "Cameras raise a second layer of law. State and territory surveillance laws regulate recording in spaces where people expect privacy, and the statutory tort in Schedule 2 of the Privacy Act lets an individual sue anyone, large or small, for a serious and intentional or reckless intrusion upon seclusion. A camera that can see into a change room or a shower is the clearest example. Place cameras at entrances and equipment floors, post signs, and keep them out of private areas.",
      ],
    },
    {
      h2: "Marketing to members and former members",
      body: [
        "Gyms live on retention offers, so marketing rules matter. Where the Privacy Act applies, APP 7 allows direct marketing in limited cases, offers a simple way to opt out and, for sensitive information such as injury or health details, requires consent under APP 7.4. So a campaign aimed at members who disclosed a knee injury, or a back-to-training email built on a screening answer, needs consent for that use.",
        "The Spam Act 2003 applies to every business. Section 16 bars unsolicited commercial emails and SMS, and section 18 requires a working unsubscribe facility. Keep consent records by date and source, and stop messaging when a person unsubscribes.",
      ],
    },
    {
      h2: "A data breach at a gym",
      body: [
        "Member databases are attractive because they combine contact details, payment details and sometimes health notes. Where the Act applies, section 26WH asks for an assessment of a suspected eligible data breach within 30 days, and notification of the OAIC and the individuals when serious harm is likely. Section 13G lets a court consider whether the affected person was a child or experiencing vulnerability, which matters for junior memberships. Practical prevention is dull and effective: unique logins for staff, multi-factor authentication on the membership platform and removal of access for ex-trainers.",
      ],
    },
  ],
  checklistHeading: "Gym and studio privacy checklist",
  checklist: [
    "Decide whether the Act applies by checking turnover, group structure, any health-related services and any data-sharing deals.",
    "Cut the joining form and screening questionnaire to what you need, and keep the health answers apart from the billing record.",
    "Offer a non-biometric way to enter, and obtain written consent before enrolling any face or fingerprint template.",
    "Publish a privacy policy that lists the data you collect, the platforms you use and how members can access or correct it.",
    "Keep trainer notes in the membership system, not in personal phones, notebooks or messaging apps.",
    "Place cameras only where members do not expect privacy, post signs and set a retention period for footage.",
    "Record marketing consent separately from membership consent, and exclude health-based segments unless the member agreed.",
    "Turn on multi-factor authentication for the membership platform, email and payment portals, and remove leavers the same day.",
    "Ask your software vendors where member data is stored and who can access it.",
    "Write down who to call, and what to check, when a laptop, phone or export file goes missing.",
  ],
  faqs: [
    {
      q: "Is a gym a health service under the Privacy Act?",
      a: "It depends on what you do. Section 6FB looks at whether an activity is intended or claimed to assess, maintain or improve health. A gym that screens for medical conditions or offers rehabilitation should treat itself as covered.",
    },
    {
      q: "Can we use fingerprint or face scans for entry?",
      a: "Biometric templates are sensitive information, so consent is the baseline and the system must be necessary for your functions. Offer a fob or app alternative so that saying no does not cost a member their access.",
    },
    {
      q: "How long can we keep a former member's details?",
      a: "Where the Act applies, APP 11.2 asks you to destroy or de-identify information you no longer need, unless a law requires you to keep it. Set a period after cancellation and apply it to the billing and health records separately.",
    },
    {
      q: "Do personal trainers need to follow this as well?",
      a: "A self-employed trainer is a business in their own right and may meet the same tests. A trainer working in your gym should use your systems and rules, which is simpler for everyone.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6, 6D, 6EA, 6FB, 13G and Schedules 1 and 2 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Spam Act 2003, sections 16 to 18 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/privacy-act", "/privacy-act/for/physiotherapy-clinics", "/privacy-act/for/childcare-centres", "/guides/privacy-act-small-business-australia", "/free-audit", "/privacy-care"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
