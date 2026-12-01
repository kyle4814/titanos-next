import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "can-i-use-cctv-in-my-business",
  label: "Can I use CCTV in my business?",
  title: "Can I Use CCTV in My Business in Australia?",
  metaDescription: "Yes for security, with limits: signs, notice to staff, no cameras in toilets or change rooms, and no audio. What the Privacy Act and state laws require.",
  h1: "Can I use CCTV cameras in my Australian business?",
  intro: [
    "Yes. Cameras for security, safety and theft prevention are lawful in public-facing areas of a business, as long as you tell people, keep the footage secure and stay out of places where privacy is expected. The detail depends on who is being filmed and where. Customers and visitors are protected mainly by the Privacy Act (if it covers you) and by state surveillance laws. Staff are protected by those laws plus, in New South Wales and the ACT, dedicated workplace surveillance Acts with a 14-day written notice rule.",
    "Two traps catch honest owners. The first is audio: a camera that records sound can turn a lawful security system into a listening device offence. The second is the staff room, the change room or the toilet, where several Acts ban cameras outright. The sections below deal with each.",
  ],
  sections: [
    {
      h2: "The Privacy Act and footage of customers",
      body: [
        "The Office of the Australian Information Commissioner (OAIC) lists CCTV footage that identifies individuals as an example of personal information collected by an entity, so the collection principles apply to it. Where the Privacy Act covers your business, the OAIC says you must tell people their image may be captured before they are recorded, make sure recorded information is secure, and destroy or de-identify it when it is no longer needed. Those points come from APP 5.1, APP 11.1 and APP 11.2, and APP 3.2 limits collection to what is reasonably necessary for your functions.",
        "Section 6D exempts most businesses with turnover of $3,000,000 or less from the APPs, with exceptions such as health service providers. The exemption does not touch state surveillance laws or the statutory tort for serious invasions of privacy, which has applied since 10 June 2025 to intrusion upon seclusion by any person, not only APP entities. See [the small business turnover question](/questions/does-the-privacy-act-apply-under-3-million-turnover).",
      ],
    },
    {
      h2: "Cameras and staff: notice, signs and prohibited rooms",
      body: [
        "In New South Wales the Workplace Surveillance Act 2005 requires written notice to an employee at least 14 days before camera surveillance starts, or before a new starter's first day if cameras are already running. The notice must state the kind of surveillance, how it is carried out, when it starts, whether it is continuous or intermittent, and whether it is for a limited period or ongoing. Cameras or their casings must be clearly visible, and signs must be clearly visible at each entrance to the place. Section 15 bans surveillance of an employee in a change room, toilet facility or shower or bathing facility, with a maximum of 50 penalty units, and covert surveillance needs a covert surveillance authority from a magistrate.",
        "The ACT's Workplace Privacy Act 2011 follows the same shape. It requires written notice at least 14 days ahead, consultation in good faith for at least that period, a visible device and a sign at each entrance, and it bans surveillance in toilets, change rooms, showers, parent or nursing rooms, prayer rooms, sick bays and first-aid rooms. In Victoria, section 9B of the Surveillance Devices Act 1999 bars an employer from using an optical surveillance or listening device to monitor a worker in a toilet, washroom, change room or lactation room, with up to two years' imprisonment for an individual and 1,200 penalty units for a company. The OAIC says the Privacy Act does not specifically cover workplace surveillance and points employers to the state and territory laws.",
      ],
    },
    {
      h2: "The audio trap",
      body: [
        "A camera is an optical device. A microphone, including the audio channel on many cheap cameras and doorbells, is a listening device. Section 7 of the NSW Surveillance Devices Act 2007 makes it an offence to use a listening device to record a private conversation you are not a party to, with a maximum of 100 penalty units or five years' imprisonment for an individual, and the Victorian, Queensland, Western Australian, South Australian, Tasmanian, ACT and Northern Territory Acts have equivalent offences. A customer talking quietly at a counter, or two staff speaking in an office, can be a private conversation. Switch audio off unless a lawyer has advised you in writing that your use is covered.",
      ],
    },
    {
      h2: "Faces, retention and who sees the footage",
      body: [
        "Facial recognition is a different category. Section 6 of the Privacy Act classes biometric information used for automated biometric verification or identification, and biometric templates, as sensitive information, which under APP 3.3 needs consent plus a reasonably-necessary test. Ordinary CCTV without face matching does not trigger that. Keep footage for a short, written period, limit viewing to named people, and log exports. In NSW, section 18 of the Workplace Surveillance Act allows use or disclosure of surveillance records only for a legitimate purpose related to employment or business activities, for law enforcement, for legal proceedings or to avert an imminent threat of serious violence.",
      ],
    },
  ],
  checklistHeading: "CCTV compliance checklist",
  checklist: [
    "Write down why you need cameras and which areas each camera covers, then remove any camera that cannot be justified.",
    "Keep cameras out of toilets, change rooms, showers, lactation or parent rooms, prayer rooms and sick bays.",
    "Turn audio recording off on every camera and doorbell, and confirm the setting after firmware updates.",
    "Put clear signs at each entrance saying the premises are under camera surveillance.",
    "Give staff written notice at least 14 days before cameras start, and before day one for new starters, with the details the NSW and ACT Acts list.",
    "Make cameras visible, and do not use hidden cameras on staff without legal advice about authority.",
    "Add a short CCTV section to the privacy policy covering purpose, retention and who can view footage.",
    "Store footage on an access-controlled recorder, with strong passwords and multi-factor authentication on cloud viewers.",
    "Set a retention period, usually weeks rather than months, and delete automatically.",
    "Log every export and give footage to police or others only on a written request or lawful basis.",
  ],
  faqs: [
    {
      q: "Do I need a sign if I am a small business?",
      a: "Yes in practice. The Privacy Act notice duty may not bind a small business, but NSW and ACT workplace Acts require signs for staff cameras, and a sign is the simplest way to show customers they were told.",
    },
    {
      q: "How long can I keep CCTV footage?",
      a: "The Privacy Act sets no fixed number. APP 11.2 says destroy or de-identify footage you no longer need, so pick a short period that matches your purpose and keep footage longer only for a specific incident.",
    },
    {
      q: "Can I give footage to the police?",
      a: "Where the Privacy Act covers you, APP 6.2 allows disclosure that is required or authorised by law, or reasonably necessary for enforcement activities. Ask for a written request and record what you released.",
    },
    {
      q: "Can I film the car park or the street outside?",
      a: "Cameras aimed at your own boundary are common. Avoid capturing neighbouring windows or private yards, and check state law on private activities before pointing a camera past your boundary.",
    },
  ],
  sources: [
    { label: "OAIC: Security cameras", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/surveillance-and-monitoring/security-cameras" },
    { label: "OAIC: Workplace monitoring and surveillance", url: "https://www.oaic.gov.au/privacy/your-privacy-rights/surveillance-and-monitoring/workplace-monitoring-and-surveillance" },
    { label: "Workplace Surveillance Act 2005 (NSW), sections 10, 11, 15, 18 and 19", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2005-047" },
    { label: "Workplace Privacy Act 2011 (ACT), sections 13, 14, 15 and 41", url: "https://www.legislation.act.gov.au/a/2011-4/" },
    { label: "Surveillance Devices Act 1999 (Vic), sections 7 and 9B", url: "https://www.legislation.vic.gov.au/in-force/acts/surveillance-devices-act-1999" },
    { label: "Surveillance Devices Act 2007 (NSW), section 7", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2007-064" },
    { label: "Privacy Act 1988, section 6 and Schedules 1 and 2 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/questions/do-i-need-a-privacy-policy", "/questions/can-i-record-phone-calls-with-customers", "/questions/does-the-privacy-act-apply-under-3-million-turnover", "/privacy-law/new-south-wales", "/templates/collection-notice-template", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
