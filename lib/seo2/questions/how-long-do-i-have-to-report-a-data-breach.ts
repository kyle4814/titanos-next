import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "how-long-do-i-have-to-report-a-data-breach",
  label: "How long to report a data breach",
  title: "How Long Do I Have to Report a Data Breach?",
  metaDescription: "You get 30 days to assess a suspected breach, then must report as soon as practicable. How the two stages run, with day by day examples and common mistakes.",
  h1: "How long do I have to report a data breach?",
  intro: [
    "Reporting has two stages. The first is a 30 day limit on assessing whether a suspected breach is serious enough to report. The second starts when you believe it is: you must then lodge a statement with the Office of the Australian Information Commissioner (OAIC) and tell affected people as soon as practicable. The Privacy Act 1988 gives no fixed number of days for the second stage, and the 30 days is not a waiting period.",
    "This page walks through each stage with short examples, covers what counts as the starting point, and lists mistakes that cost businesses time. If you want the neighbouring question of European and ransomware deadlines, see [how long to notify a data breach](/questions/how-long-do-i-have-to-notify-a-data-breach). General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Stage one: assess within 30 days",
      body: [
        "Section 26WH applies when you suspect, but are not sure, that an eligible data breach has happened. You must carry out a reasonable and expeditious assessment, and take all reasonable steps to finish it within 30 days of becoming aware of the grounds for the suspicion. Expeditious is the working word: if the answer is clear in two days, waiting a month is a failure.",
        "The OAIC expects the assessment to be a documented process, covering what information was involved, who may have it, how likely harm is, and what you have done to reduce it. Containing the problem while you assess is allowed and encouraged.",
      ],
    },
    {
      h2: "Stage two: report as soon as practicable",
      body: [
        "Once you reasonably believe the breach is eligible, section 26WK requires you to prepare a statement and give a copy to the Commissioner as soon as practicable. Section 26WL then requires you to tell the affected people, or those at risk, after the statement is prepared. In practice, businesses send both on the same day.",
        "The Act sets no clock here, so the test is whether the time taken was reasonable in the circumstances. Finding contact details, confirming which records were taken and getting a clear picture of the incident are reasonable reasons. Waiting for a better cover story is not.",
      ],
    },
    {
      h2: "When the clock starts",
      body: [
        "The 30 days run from the day you become aware of the grounds for suspicion, not from the day of the attack. An intruder who sat in a mailbox for three months does not shorten your time, but the moment a staff member notices a strange forwarding rule does start it. Note the date and the time, and record who found it.",
        "For entities that hold the same information jointly, only one needs to assess and report, so agree early who will do it and write the agreement down.",
      ],
      table: {
        caption: "Two stages, two tests",
        head: ["Stage", "Trigger", "Time allowed", "Provision"],
        rows: [
          ["Assessment", "Grounds to suspect an eligible data breach", "All reasonable steps to finish within 30 days", "Section 26WH"],
          ["Statement to the OAIC", "Reasonable belief the breach is eligible", "As soon as practicable", "Section 26WK"],
          ["Notice to people", "Statement prepared", "As soon as practicable", "Section 26WL"],
        ],
      },
    },
    {
      h2: "Examples of the timing",
      body: [
        "A dental practice finds on a Tuesday that a laptop with unencrypted patient records was left on a train. It was reasonable to believe on day one that serious harm was likely for the patients, so reporting begins at once. Nothing in the Act suggests waiting for the full 30 days.",
        "A web agency sees odd log entries and cannot tell on day one whether any client data was read. It takes eight days of log analysis to confirm access to a contact list. The assessment ended on day eight, and the report followed shortly after.",
      ],
    },
    {
      h2: "Mistakes that waste time",
      body: [
        "Most delay comes from process, not law. Owners wait for an IT provider's report that never arrives, or treat the OAIC form as a task for later. Others forget that an insurer or a client contract may set a shorter notice period than the Act.",
      ],
      bullets: [
        "Treating 30 days as a deadline for reporting rather than for assessing.",
        "Starting the clock from the date of the attack, not the date of awareness.",
        "Waiting for perfect information before drafting the statement.",
        "Having no named person who can sign off a notification.",
        "Missing a shorter notice period in an insurance policy or contract.",
      ],
    },
  ],
  checklistHeading: "Keeping the clock under control",
  checklist: [
    "Write down the exact date and time you first became aware, and who raised it.",
    "Contain the incident before the assessment, for example reset passwords and cut access.",
    "Diarise day 10, day 20 and day 28 of the 30 day period.",
    "Collect facts on what data, how many people, and who now has it.",
    "Draft the OAIC statement and the people notice while the assessment runs.",
    "Decide who signs off the statement and who sends the notices.",
    "Check your insurance policy and client contracts for notice periods.",
    "Lodge and notify as soon as you form the belief, without waiting for a tidier picture.",
    "Record each decision and its reasons in your breach register.",
  ],
  faqs: [
    {
      q: "Is the deadline 72 hours in Australia?",
      a: "Not under the Privacy Act. The 72 hour figure comes from European law and from a separate ransomware payment report, not from the notifiable data breaches scheme.",
    },
    {
      q: "Can I wait the full 30 days before telling anyone?",
      a: "No. The 30 days is a ceiling on the assessment. If you reach a firm belief earlier, you must report as soon as practicable from that point.",
    },
    {
      q: "What if the assessment needs more than 30 days?",
      a: "The Act requires all reasonable steps to finish within 30 days. If you cannot, record why, what you did to move quickly, and report once you can.",
    },
    {
      q: "Who do I report to?",
      a: "You lodge a statement with the OAIC and notify the affected people, using the online form on the OAIC website.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 26WH, 26WK and 26WL (legislation.gov.au)", url: ACT },
    { label: "OAIC: Report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "OAIC: Data breach preparation and response", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
    { label: "OAIC: About the Notifiable Data Breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/about-the-notifiable-data-breaches-scheme" },
  ],
  related: ["/questions/how-long-do-i-have-to-notify-a-data-breach", "/questions/what-is-a-notifiable-data-breach", "/questions/do-i-need-a-data-breach-register", "/questions/do-small-businesses-have-to-report-a-data-breach", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
