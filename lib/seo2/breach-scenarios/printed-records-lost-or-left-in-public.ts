import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "printed-records-lost-or-left-in-public",
  label: "Paper records lost or left in public",
  title: "Paper Records Lost or Left in Public: Breach Steps",
  metaDescription: "Client files left on a train, in a bin or in an unlocked car. How the Privacy Act treats paper records, how to retrieve them and when to notify.",
  h1: "Paper records were lost or left somewhere public: what to do",
  intro: [
    "The Privacy Act covers personal information in any form, so a lost folder of client forms is a data breach in the same way as a lost laptop. The difference is that paper has no encryption: whoever finds it can read it. That makes the recovery of the paper, and what you can show about who handled it, the centre of the assessment.",
    "This is general information, not legal advice. Many paper losses are recovered and resolved without a notice, but only if you act and keep a record.",
  ],
  sections: [
    {
      h2: "Try to get it back",
      body: [
        "Retrace the route and contact the places the records may have been left: transport lost property, the venue, the car park operator, the courier and the local council if bins were involved. Leave your business contact details with each of them, and ask staff and clients if they saw the documents.",
        "If the papers were taken from a car or premises, report the theft to the police and keep the event number. It supports your record of what happened.",
      ],
    },
    {
      h2: "Reconstruct what was on the paper",
      body: [
        "Work out exactly which documents were lost. Use the file register, your scanned copies and the client list for that visit or run. Note the types of information: names and addresses, dates of birth, signatures, identity documents, financial details and health or service notes.",
        "Count the individuals. A day sheet of appointment names is a very different event from a box of signed application forms with licence copies attached.",
      ],
      table: {
        caption: "Paper records and the weight they carry in an assessment",
        head: ["What was lost", "Weight in the assessment"],
        rows: [
          ["Appointment list with names only", "Low, unless names reveal sensitive services"],
          ["Signed forms with address and date of birth", "Moderate to high, as they support identity fraud"],
          ["Copies of licences, passports or bank statements", "High"],
          ["Clinical, counselling or case notes", "High, because sensitive information carries more weight"],
        ],
      },
    },
    {
      h2: "Apply the serious harm test",
      body: [
        "Under Part IIIC of the Privacy Act you must notify affected people and the Office of the Australian Information Commissioner (OAIC) if a reasonable person would conclude that serious harm is likely and you could not prevent that likelihood through remedial action. Recovery counts as remedial action: if the papers come back and you have good reason to believe they were not read or copied, harm may no longer be likely. Part IIIC binds APP entities, which generally means businesses with annual turnover above AU$3 million, health service providers and some other groups. If you sit outside it, a lost folder is still worth the same recovery effort, and your contracts may set their own duty to tell clients.",
        "If you cannot find the papers and they held sensitive or identifying information, plan for notification. Our [notifiable data breach explainer](/questions/what-is-a-notifiable-data-breach) sets out what to say, and our [notification checklist](/templates/ndb-notification-checklist) helps you draft it.",
      ],
    },
    {
      h2: "Tell the people involved",
      body: [
        "Where you notify, be direct and brief: what was lost, when, what information was on it and what they can do. Offer a contact who can answer questions. Do not wait for certainty about who found the papers if the likelihood of harm is already clear.",
      ],
    },
    {
      h2: "Keep paper off the road",
      body: [
        "The best fix is to carry less. Use tablets or secure portals for field work, scan and shred at the office, and where paper must travel use a locked case that never stays in a vehicle. Set a rule for how long printed records may be held and how they are destroyed, as in a [retention and destruction schedule](/templates/data-retention-and-destruction-schedule-template).",
      ],
    },
  ],
  checklistHeading: "Lost paper records checklist",
  checklist: [
    "Retrace the route and contact venues, transport and lost property services.",
    "Report any theft to police and keep the event number.",
    "Write a dated note of what was lost, when and how.",
    "Identify the exact documents using registers and scanned copies.",
    "List the types of personal information and count the people.",
    "Record whether the papers were recovered and whether they appear opened.",
    "Apply the serious harm test and write down your reasons.",
    "Notify affected people and the OAIC if harm is likely.",
    "Add the event to your breach register.",
    "Reduce paper in the field and set a destruction schedule.",
  ],
  faqs: [
    { q: "Do paper records count under the Privacy Act?", a: "Yes. The Act covers personal information whether it is held on paper or digitally, so a lost paper file is assessed in the same way as a lost device." },
    { q: "What if the records are found in a bin or a public place?", a: "Treat the finder as having had access. Consider how long the papers were out of your control and whether they were handled. Recovery helps, but you still need to decide whether harm is likely." },
    { q: "Is a shredded bin bag a breach?", a: "Proper shredding is not. Putting intact papers in general waste can be. Securely destroy printed personal information and keep a record of when you do." },
    { q: "Do I have to tell the OAIC when papers are found unopened?", a: "Not if the recovery removes the likelihood of serious harm. Keep evidence of the recovery and of why you believe the papers were not read." },
  ],
  sources: [
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, guide to securing personal information", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/guide-to-securing-personal-information" },
    { label: "OAIC, report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "Privacy Act 1988, Part IIIC", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/data-breach/wrong-patient-or-wrong-client-document-sent-by-post-or-portal", "/templates/data-retention-and-destruction-schedule-template", "/templates/ndb-notification-checklist", "/questions/what-is-a-notifiable-data-breach", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
