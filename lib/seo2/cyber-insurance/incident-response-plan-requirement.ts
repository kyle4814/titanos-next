import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "incident-response-plan-requirement",
  label: "Incident response plan requirement",
  title: "Incident Response Plan for Cyber Insurance",
  metaDescription: "What to write in an incident response plan that satisfies a cyber insurance form, who to call, and how it fits the 30 day notifiable data breach assessment.",
  h1: "The incident response plan question on a cyber insurance form",
  intro: [
    "Cyber insurance forms ask whether you have a written incident response plan and, more and more, whether you have tested it. A plan answers the question every business asks too late: when something goes wrong at 4pm on a Friday, who does what, who is called and in what order. A two-page plan that people have read beats a forty-page template in a drawer.",
    "This page covers what ASD recommends putting in a plan, who belongs on the call list, how the plan connects to the Privacy Act's notifiable data breaches scheme, and how to test it. It is about the plan itself; our separate [incident response plan template](/templates/incident-response-plan-template) gives you a document to fill in. General information, not insurance or legal advice.",
  ],
  sections: [
    {
      h2: "What ASD says a plan should contain",
      body: [
        "ASD's small business handbook says a plan should identify the threats your business is most likely to face, such as phishing, ransomware and business email compromise. It should set out step by step procedures for how to detect, contain, respond and recover, define how and when to escalate, communicate and report, and say clearly who does what during an incident.",
        "It also expects the plan to be kept alive: reviewed and updated as the business changes, with contact details refreshed and lessons from past incidents and near misses included. On storage, the handbook says a copy should be available offline in case systems are inaccessible. A plan saved only on the file server that has just been encrypted is a common and avoidable failure.",
      ],
    },
    {
      h2: "A call list that works at 4pm on a Friday",
      body: [
        "The most valuable page of the plan is a contact list with names, mobile numbers and a deputy for each role. ASD suggests including key contacts such as your IT provider and your bank. Build yours from the first hours of a likely incident:",
      ],
      bullets: [
        "A decision maker with authority to take systems offline and spend money, and a named deputy.",
        "Your IT provider or security contact, with an after-hours number.",
        "Your insurer or broker and the claims line from the policy. Many policies require prompt notice and may expect you to use the insurer's approved providers, so check the wording now.",
        "Your bank, for payment fraud that must be recalled quickly.",
        "A lawyer, and someone responsible for customer and staff communication.",
        "ASD's ReportCyber portal, or the 24 hour hotline 1300 CYBER1 (1300 292 371), for reporting a cyber security incident.",
      ],
    },
    {
      h2: "How the plan connects to the data breach rules",
      body: [
        "If your business is covered by the Privacy Act 1988 and an incident involves personal information, the notifiable data breaches scheme applies. ASD's guidance describes an eligible data breach as one where personal information is accessed, disclosed or lost without authorisation, is likely to result in serious harm to individuals, and cannot be prevented through remedial action.",
        "The OAIC's guidance says that when an entity has reasonable grounds to suspect an eligible data breach it must assess the suspicion expeditiously, and take all reasonable steps to complete the assessment within 30 days. Your plan should therefore include a step that starts the clock, a person who owns the assessment and a place to record what you found and decided. If the assessment finds an eligible data breach, notification goes to affected individuals and to the OAIC as soon as practicable.",
        "Our guide to the [notifiable data breach checklist](/templates/ndb-notification-checklist) goes through those steps. The point for insurance is that the plan connects the technical response, the legal assessment and the notice to your insurer into one sequence, so nothing waits on someone who is unreachable.",
      ],
    },
    {
      h2: "How it differs from the Essential Eight",
      body: [
        "ASD's Essential Eight maturity model expects, at higher maturity levels, that cyber security events are analysed in a timely manner to identify incidents, that incidents are reported to ASD as soon as possible after they are discovered, and that the incident response plan is enacted after an incident is identified. Those are the actions a good plan triggers, which makes the plan a practical way to meet them.",
      ],
    },
    {
      h2: "Test it, then record the test",
      body: [
        "Untested plans fail on small details: a phone number that has changed, a password the plan assumes you can reach, an insurer's claims line nobody wrote down. ASD recommends running simple drills periodically, checking response times and decision making, identifying gaps and refining the plan, and points to its Exercise in a Box tool for testing.",
        "A one hour tabletop exercise is enough to start. Pick a realistic scenario such as a staff member reporting that their mailbox is sending odd messages, and walk through each step on the plan. Note what was unclear, fix it within a week, and record the date, who took part and the changes made. That record is what you point to when the form asks whether the plan has been tested.",
      ],
    },
  ],
  checklistHeading: "Write a plan insurers can see you have used",
  checklist: [
    "List the three incidents most likely to hit you: for example phishing, ransomware and payment fraud.",
    "Write one page of steps for each: detect, contain, respond, recover.",
    "Name the decision maker, a deputy and each person's role during an incident.",
    "Build a contact list with after-hours numbers for IT, insurer, bank, lawyer and communications.",
    "Add the insurer's claims line and the notice conditions from your policy.",
    "Add a step that records the time you first suspected a data breach and starts the 30 day assessment.",
    "Include how to report to ReportCyber and how you will notify the OAIC and individuals if required.",
    "Keep a printed copy and an offline copy, and tell staff where they are.",
    "Run a one hour tabletop test and record what you changed.",
    "Review the plan every year and after any real incident or staff change.",
  ],
  faqs: [
    { q: "How long should an incident response plan be?", a: "For a small business, two to five pages that people have read is better than a long document. Put the call list and first-hour steps at the front." },
    { q: "Do I need a separate data breach response plan?", a: "You can combine them. What matters is that the plan covers the technical response and the privacy assessment and notification steps together, with named owners for each." },
    { q: "Should I tell my insurer before I do anything else?", a: "Check your policy before an incident, because wording differs. Many policies require prompt notice and may expect you to use the insurer's providers, so put the claims line and the notice conditions in the plan." },
    { q: "Do small businesses have to notify the OAIC?", a: "Only if the Privacy Act applies to the business and an eligible data breach has occurred. Some small businesses are outside the Act, though many, including health service providers, are covered. Check the OAIC's guidance or take advice." },
  ],
  sources: [
    { label: "ASD small business cyber security handbook, implement and test incident response plans", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/implement-and-test-cyber-security-incident-response-plans" },
    { label: "ASD small business cyber security handbook, people, training and incident readiness", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/people-training-and-incident-readiness" },
    { label: "ASD small business cyber security handbook, protecting business and customer data", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-business-customer-data" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Privacy Act 1988 (Part IIIC, notification of eligible data breaches)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
  ],
  related: ["/cyber-insurance", "/templates/incident-response-plan-template", "/templates/ndb-notification-checklist", "/questions/what-is-a-notifiable-data-breach", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
