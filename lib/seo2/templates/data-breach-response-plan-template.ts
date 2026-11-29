import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "data-breach-response-plan-template",
  label: "Data breach response plan template",
  title: "Data Breach Response Plan Template for Australian SMEs",
  metaDescription: "A fill-in data breach response plan template with roles, a first-hour runbook, an evidence log and a decision table, tied to Australian Privacy Act duties.",
  h1: "A data breach response plan template for Australian small and mid-sized business",
  intro: [
    "A data breach response plan is a short internal document that says who does what, in what order, when personal information is lost or accessed by the wrong people. The Privacy Act does not use the words \"response plan\", but APP 11.1 requires reasonable steps to protect personal information from misuse, interference, loss and unauthorised access, and APP 1.2 requires reasonable practices and systems. Having a written plan is how most businesses show those steps exist.",
    "Use this page as the template. Replace each bracket, print the result and keep a copy off your main systems, so you can reach it when email is the thing that is down. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Part 1: roles and contacts",
      body: [
        "Decide the names before anything happens. In a small business one person often fills several roles, which is fine if the plan says so and names a backup.",
      ],
      table: {
        caption: "Response roles to fill in",
        head: ["Role", "Responsibility", "Name and phone"],
        rows: [
          ["Incident lead", "Runs the response, keeps the log, makes the call on escalation.", "[name] / [backup]"],
          ["Technical contact", "Isolates systems, resets credentials, preserves evidence. Often your IT provider.", "[name or provider]"],
          ["Decision maker", "Approves notification and spending. Usually an owner or director.", "[name]"],
          ["Communications", "Drafts messages to affected people, staff and clients.", "[name]"],
          ["External advisers", "Lawyer, cyber insurer hotline, forensic firm, bank fraud team.", "[names and policy number]"],
        ],
      },
    },
    {
      h2: "Part 2: the first hour",
      body: [
        "The first hour is about stopping further loss and recording facts, not working out blame. Write down the time you first learned of the problem and who told you, because the Act measures duties from the point you become aware.",
      ],
      bullets: [
        "Contain: disconnect the affected device or account, revoke exposed keys and passwords, recall a misdirected email where the system allows.",
        "Preserve: do not wipe or reimage machines until your technical contact has captured logs and copies.",
        "Record: open the incident log with time, what was seen, systems and people involved.",
        "Escalate: call the incident lead and, where your policy requires, your cyber insurer before engaging outside help.",
        "Do not delete evidence, and do not contact the suspected offender yourself.",
      ],
    },
    {
      h2: "Part 3: assess, decide, notify",
      body: [
        "Once contained, work out what information was involved, whose it is and whether serious harm is likely. Part IIIC of the Privacy Act sets the test, and the step-by-step is in our [notifiable data breach checklist](/templates/ndb-notification-checklist). In short, a breach that a reasonable person would conclude is likely to result in serious harm to an individual must be notified to that person and to the Commissioner. The Act requires a suspected breach to be assessed with reasonable expedition, and all reasonable steps taken to finish within 30 days of becoming aware.",
        "Your plan should say who makes that assessment, what evidence they review, and where the written reasoning is stored. A decision not to notify is as important to document as a decision to notify.",
      ],
    },
    {
      h2: "Part 4: other people who may need to hear",
      body: [
        "The OAIC is not the only audience. Add rows to your plan for each that fits your business: your bank or card provider if payment data was exposed, your insurer under policy notice terms, police for theft or extortion, the Australian Cyber Security Centre through its [report portal](https://www.cyber.gov.au/submit-a-report), clients whose data you hold under contract, and any regulator for your sector. If a supplier holds data on your behalf, the contract should require it to tell you promptly, so check that now.",
      ],
    },
    {
      h2: "Part 5: review and rehearse",
      body: [
        "After every incident, and at least once a year, run a short review: what happened, what slowed you down, what changes. Walk the team through a made-up scenario, such as a laptop left in a taxi or a staff member sending a client list to the wrong address, and time how long each step takes. Update the plan, then date and file the new version.",
      ],
    },
  ],
  checklistHeading: "Plan completion checklist",
  checklist: [
    "Fill in every role and contact in Part 1, with a backup for each, and print the page.",
    "List the systems and files that hold personal information, and who can switch each one off.",
    "Write the first-hour steps for your own setup, including how to disable accounts and phones.",
    "Name who assesses harm, the form the written assessment takes, and where it is kept.",
    "Draft a notification statement ahead of time, with blanks for the facts.",
    "Collect supplier contacts and check your contracts require prompt breach reports.",
    "Store a printed copy and an offline copy away from your main systems.",
    "Run a rehearsal within 90 days, record the timings and fix the weak steps.",
  ],
  faqs: [
    {
      q: "Is a data breach response plan required by law?",
      a: "The Privacy Act does not name a plan, but APP 1.2 and APP 11.1 require reasonable practices and security steps, and a written plan is the common way to show them. Part IIIC separately requires assessment and notification, which a plan makes far easier to meet on time.",
    },
    {
      q: "Does this apply if I am under the AU$3 million small business threshold?",
      a: "The notification scheme applies to entities with APP obligations, so check your status first. Even if you are exempt, a plan helps you protect customers, satisfy contracts and answer insurers.",
    },
    {
      q: "Who should be on the response team in a five-person business?",
      a: "At least an incident lead, someone with technical access, and a decision maker. One person can hold two roles, but nobody should be the only person who can reach a critical system.",
    },
    {
      q: "Should the plan be stored in the cloud?",
      a: "Keep one copy there for convenience and one offline or printed. A plan that sits inside the system you have just lost is hard to follow.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Schedule 1 APP 1, APP 11 and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "OAIC: data breach preparation and response", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
    { label: "OAIC: report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "Australian Cyber Security Centre: submit a report", url: "https://www.cyber.gov.au/submit-a-report" },
  ],
  related: ["/templates/ndb-notification-checklist", "/templates/privacy-policy-checklist", "/templates/privacy-impact-assessment-template", "/privacy-act", "/scan", "/privacy-care", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
