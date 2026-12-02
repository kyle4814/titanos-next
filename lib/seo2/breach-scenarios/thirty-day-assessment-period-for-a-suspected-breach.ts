import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "thirty-day-assessment-period-for-a-suspected-breach",
  label: "Thirty day assessment period",
  title: "30 Day Assessment Period for a Suspected Data Breach",
  metaDescription: "Section 26WH requires a reasonable and expeditious assessment of a suspected breach, finished within 30 days. When the clock starts and how to document it.",
  h1: "The 30 day assessment period for a suspected data breach",
  intro: [
    "When you have reasonable grounds to suspect an eligible data breach, section 26WH of the Privacy Act requires you to carry out a reasonable and expeditious assessment, and to take all reasonable steps to complete it within 30 days after you became aware. The 30 days is an outer limit, not a target.",
    "This page explains when the clock starts, what a reasonable assessment involves, and how to document it so you can show your work. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "When the clock starts",
      body: [
        "The period runs from the day you become aware of the grounds for suspicion, not from the day you finish investigating. An alert from your IT provider, a staff report or a complaint from a customer can each be that day. Write down the date and how you learned of it, because everything else is counted from there.",
        "The law uses suspicion for the assessment and belief for notification. Once the assessment gives you reasonable grounds to believe an eligible data breach occurred, you must notify as soon as practicable, and you do not wait for the end of the 30 days.",
      ],
    },
    {
      h2: "What reasonable and expeditious means",
      body: [
        "Expeditious means the work starts promptly and is not left waiting. OAIC guidance says the assessment should be proportionate to the incident, so a misdirected email can be decided in a day or two while a system compromise may need the full period or more.",
        "If you cannot finish in 30 days, you need to be able to show that you took all reasonable steps to do so, and why more time was unavoidable. Delay for convenience does not qualify.",
      ],
    },
    {
      h2: "What the assessment must cover",
      body: [
        "The aim is to answer whether there was unauthorised access, disclosure or loss, whether serious harm is likely to result for any individual, and whether remedial action removes that likelihood. The factors are in section 26WG and are worked through in the [serious harm examples](/data-breach/serious-harm-assessment-worked-examples). The assessment should be done by someone with enough authority and knowledge, and, where the incident is technical, with input from the person who can read the logs.",
        "Containment runs in parallel. Do not hold back the steps that stop the incident while the assessment is under way.",
      ],
    },
    {
      h2: "Documenting the timeline",
      body: [
        "Keep a dated log. Record who was told and when, what evidence you collected, what you asked of third parties, and what each decision was based on. If the assessment ends in a not notifiable conclusion, this is the record that supports it.",
        "A good register entry has a start date, an end date and a short account of each step between them. Our page on [the register and assessment record](/data-breach/data-breach-register-and-assessment-record) shows a layout, and the [plain question page on notification timing](/questions/how-long-do-i-have-to-notify-a-data-breach) covers the other deadline.",
      ],
    },
    {
      h2: "When a supplier holds the data",
      body: [
        "If a supplier or cloud provider holds the data, the question of who assesses and who notifies can slow things down. Agree in your contract that the supplier tells you promptly, and start your own assessment as soon as you learn of the incident, rather than waiting for their report.",
      ],
    },
  ],
  checklistHeading: "Assessment timeline checklist",
  checklist: [
    "Record the date and time you first became aware of grounds to suspect a breach.",
    "Start containment on the same day.",
    "Name the person responsible for the assessment and set a target finish date.",
    "Gather logs, emails and statements before they are overwritten.",
    "List the personal information involved and the people affected.",
    "Apply the section 26WG factors and note the evidence for each.",
    "Check whether remedial action removes the likelihood of serious harm.",
    "Diarise day 20 as a check point and day 30 as the outer limit.",
    "Write the conclusion with reasons and date it.",
    "If notification is required, notify as soon as practicable, without waiting for day 30.",
  ],
  faqs: [
    { q: "Does the 30 days include weekends?", a: "The period is calendar days, as the Act does not count only business days. Plan around that." },
    { q: "What if I miss the 30 days?", a: "Show that you took all reasonable steps to finish in time. If you cannot, the missed deadline may be treated as a breach of the scheme, so keep a record of the reasons." },
    { q: "Can I assess the same breach twice?", a: "Yes. If new facts emerge, reassess and update the record and your notices." },
    { q: "Do I have to notify before the assessment ends?", a: "If the assessment reaches reasonable grounds to believe an eligible data breach occurred before day 30, you must notify as soon as practicable from that point." },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC (section 26WH)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, data breach preparation and response guide", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/questions/how-long-do-i-have-to-notify-a-data-breach", "/data-breach/serious-harm-assessment-worked-examples", "/data-breach/data-breach-register-and-assessment-record", "/data-breach/notifying-the-oaic-step-by-step", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
