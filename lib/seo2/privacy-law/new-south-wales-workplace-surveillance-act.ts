import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "new-south-wales-workplace-surveillance-act",
  label: "NSW Workplace Surveillance Act",
  title: "NSW Workplace Surveillance Act 2005: Employer Guide",
  metaDescription: "What the NSW Workplace Surveillance Act 2005 asks of an employer: 14 days written notice, the rules for cameras, computers and GPS, and covert surveillance.",
  h1: "The NSW Workplace Surveillance Act 2005: what an employer has to do before watching staff",
  intro: [
    "If you employ people in New South Wales and you use cameras, monitor computers or track vehicles or phones with GPS, the Workplace Surveillance Act 2005 applies to you, whatever your size. The core duty is written notice to each employee at least 14 days before the surveillance starts, unless the employee agrees to a shorter time. Surveillance that skips the notice is treated as covert, and covert surveillance is an offence unless a court has issued an authority.",
    "This page walks through the three kinds of surveillance the Act names, the extra rule for each, what is banned outright, and how covert surveillance works. It is general information, not legal advice. The Act's own text is linked at the bottom, and the Judicial Commission and NSW Government summaries we checked it against are listed with it.",
  ],
  sections: [
    {
      h2: "Why this Act matters even if the Privacy Act exists",
      body: [
        "Many small employers assume the Privacy Act 1988 governs staff monitoring. Often it does not. Section 7B(3) of that Act exempts an act or practice by a private employer that is directly related to a current or former employment relationship and an employee record. Watching staff is not a privacy law question in the same way as handling customer data, which leaves the state Act as the main rulebook for employee monitoring in New South Wales.",
        "The Act came into force in October 2005. It replaced the Workplace Video Surveillance Act 1998, extended the rules from cameras to computers and tracking, and applies wherever an employee is at work, not only at a fixed workplace. An employee is at work when at a workplace of the employer, or anywhere else while performing work for the employer. That includes a home office, a customer's site and a vehicle on the road.",
      ],
    },
    {
      h2: "The three kinds of surveillance",
      body: [
        "Camera surveillance means a camera or other device that monitors or records visual images of activities. Computer surveillance means software or other equipment that monitors or records the information input or output, or other use, of a computer, including sending and receiving emails and visiting websites. Tracking surveillance means an electronic device whose main purpose is to monitor or record geographical location or movement, such as a vehicle GPS unit.",
        "The definitions have limits that matter in practice. Mobile phone or credit card records that only happen to show where someone was are not tracking surveillance. Routine IT activities such as central backups, network monitoring, antivirus and spam filtering are not meant to be caught, only activity aimed at watching staff. A camera that also records sound brings in a second statute, the Surveillance Devices Act 2007, covered on our [page about recording conversations by state](/privacy-law/surveillance-and-listening-devices-laws-by-state).",
      ],
    },
    {
      h2: "The notice: what it must say and when",
      body: [
        "Section 10 requires written notice to the employee at least 14 days before surveillance starts, or less if the employee agrees. Email counts as writing. The notice must state the kind of surveillance (camera, computer or tracking), how it will be carried out, when it will start, whether it will be continuous or intermittent, and whether it is for a limited period or ongoing.",
        "A person who starts work after surveillance has begun must be given the notice before they start. For computer surveillance you notify the policy, not every individual act of monitoring, but it must be reasonable to assume staff know and understand it. Handbook acknowledgements, sign-in banners and induction sign-off are the usual evidence.",
      ],
    },
    {
      h2: "The extra rule for each type",
      body: [
        "Each type adds its own requirement on top of the notice, and the table sets them side by side.",
      ],
      table: {
        caption: "Extra requirements by surveillance type",
        head: ["Type", "Beyond the notice", "Typical gap"],
        rows: [
          ["Camera", "Cameras or their casings clearly visible; signs telling people they may be under surveillance", "Hidden or dummy-looking units, no signage"],
          ["Computer", "Carried out under a policy notified to staff in advance", "Monitoring software installed with no written policy"],
          ["Tracking", "A notice clearly visible on the vehicle or item being tracked", "GPS fitted to vans with no label"],
        ],
      },
    },
    {
      h2: "What the Act prohibits outright",
      body: [
        "Three bans cannot be fixed by notice. Surveillance in a change room, toilet or shower facility is prohibited (section 15). Surveillance of an employee who is not at work is prohibited (section 16), except computer surveillance of the employee's use of equipment or resources the employer provides or pays for. And an employer must not block email delivery or website access except under a policy notified in advance (section 17). Even then, an email may not be blocked just because it comes from a union, and a website may not be blocked just because it carries industrial relations material.",
        "When an email is blocked, the employee must generally be told, with exemptions for spam, material believed to contain a virus, and offensive or harassing content. Each of these three offences carries a maximum of 50 penalty units.",
      ],
    },
    {
      h2: "Covert surveillance: the narrow door",
      body: [
        "Surveillance without proper notice is covert, and doing it without a covert surveillance authority is an offence carrying 50 penalty units (section 19). The authority comes from the court on an application that must be verified on oath, affirmation or affidavit, and it can run for no longer than 30 days. It is a tool for investigating suspected unlawful activity at work, not for general monitoring or a hunch about time-wasting.",
        "Strict follow-on duties apply. The employer must report on the use of the authority within 30 days, and the records must be kept protected against loss or unauthorised use. Using or disclosing a covert record outside the permitted reasons is a separate offence.",
      ],
    },
    {
      h2: "What you may do with the footage or logs",
      body: [
        "Notified surveillance records may be used or disclosed for a legitimate purpose connected with employing staff or running the business, to law enforcement officials in certain circumstances, for civil or criminal proceedings, or to avert an imminent threat of serious violence or substantial damage to property. Using footage for an unrelated purpose, such as passing a clip around the office, falls outside that and carries up to 20 penalty units.",
        "Enforcement does not rely on a regulator alone. A prosecution may be started with the Minister's written consent, by a prescribed officer, by the secretary of a union with members involved, or by the person who was watched. If a company breaks the Act, a director or manager who knowingly authorised or permitted it can also be held to have contravened it.",
      ],
    },
  ],
  checklistHeading: "Before you switch surveillance on",
  checklist: [
    "List every camera, monitoring tool and tracker you use, and tag each as camera, computer or tracking.",
    "Write one policy per type that covers how it works, when it starts, whether it runs continuously and whether it has an end date.",
    "Give each current employee the written notice at least 14 days before the start date, by email if you like, and keep the sent copy.",
    "Add the notice and policy to the offer letter for every new hire, to be received before their first shift.",
    "Make cameras or their casings visible, and put up signs at the entrances.",
    "Label every tracked vehicle or device with a visible notice.",
    "Check that nothing records in a toilet, shower or change room, and that nothing monitors staff outside work, apart from your own computers and accounts.",
    "Write down the email and web blocking rules, publish them to staff, and set up a message for blocked mail.",
    "Limit who can view footage and logs, and record the reasons any record is released.",
    "If you suspect unlawful conduct, stop and take legal advice about a covert authority instead of installing a hidden camera.",
  ],
  faqs: [
    {
      q: "Do I need 14 days notice for a new camera in an existing workplace?",
      a: "Yes, for each employee, unless that employee agrees to a shorter period. Notice is needed before the surveillance starts, and a new employee must receive it before they begin work.",
    },
    {
      q: "Can I monitor staff email and internet use?",
      a: "Yes, if you have a written computer surveillance policy and have notified staff in advance in a way that makes it reasonable to assume they know and understand it. You cannot block emails or websites except under a notified policy.",
    },
    {
      q: "Can I use a hidden camera to catch a thief?",
      a: "Only with a covert surveillance authority from the court. Without one, covert surveillance is an offence, and the authority is limited to investigating suspected unlawful activity at work for up to 30 days.",
    },
    {
      q: "Does this apply to staff working from home?",
      a: "Yes. An employee is at work when performing work for the employer anywhere, so computer monitoring of a work laptop at home needs a notified policy, though surveillance when the person is not at work is banned except for your own computer resources.",
    },
    {
      q: "Does the Act cover recording phone calls?",
      a: "Not on its own. Recording a private conversation is governed by the Surveillance Devices Act 2007, and the consent rules there are separate from the notice rules here.",
    },
  ],
  sources: [
    { label: "Workplace Surveillance Act 2005 (NSW), NSW legislation", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2005-047" },
    { label: "Judicial Commission of NSW: Workplace Surveillance Act 2005 summary and penalty table", url: "https://www.judcom.nsw.gov.au/publications/benchbks/local/act-2005-47.html" },
    { label: "NSW Government circular C2005-37: Workplace Surveillance Act 2005 (archived)", url: "https://arp.nsw.gov.au/c2005-37-workplace-surveillance-act-2005" },
    { label: "Privacy Act 1988, section 7B(3) employee records exemption (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Surveillance Devices Act 2007 (NSW), NSW legislation", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2007-064" },
  ],
  related: ["/privacy-law/new-south-wales", "/privacy-law/surveillance-and-listening-devices-laws-by-state", "/privacy-law/state-vs-federal-privacy-law", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
