import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "how-long-do-i-have-to-notify-a-data-breach",
  label: "How long do I have to notify a data breach?",
  title: "How Long Do I Have to Notify a Data Breach?",
  metaDescription: "Australia has a 30 day assessment limit and an as soon as practicable duty to notify, not a 72 hour deadline. How the clocks run and where 72 hours comes from.",
  h1: "How long do I have to notify a data breach in Australia?",
  intro: [
    "There are two separate clocks, and neither is 72 hours. If you only suspect an eligible data breach, you must take all reasonable steps to finish your assessment within 30 days after the day you become aware of the grounds for suspicion. Once you have reasonable grounds to believe an eligible data breach has happened, you must notify affected people and the Office of the Australian Information Commissioner (OAIC) as soon as practicable.",
    "The 72-hour figure comes from European law, and it appears in other Australian rules for different events, which is why it keeps getting repeated. This page separates the clocks, shows a worked timeline, explains what to do when 30 days is not enough, and lists the other deadlines that may run beside the Privacy Act. For the legal test of what counts as eligible, see our page on [what is a notifiable data breach](/questions/what-is-a-notifiable-data-breach).",
  ],
  sections: [
    {
      h2: "Clock one: the assessment, 30 days at most",
      body: [
        "The OAIC's quick reference guide says that if your entity suspects it may have experienced an eligible data breach, it must quickly assess the situation, and must take all reasonable steps to complete the assessment within 30 calendar days after the day you become aware of the grounds that caused the suspicion. This is section 26WH of the Privacy Act. The limit is a ceiling for the assessment, not an allowance to wait. Where you can see the answer on day two, the duty is to act on day two.",
        "If you reasonably cannot finish in 30 days, the OAIC has separate guidance on assessing a suspected breach, and the safe course is to record why more time was needed and what you did to move fast. If several entities jointly hold the information, only one needs to carry out the assessment, so agree which one at the start.",
      ],
    },
    {
      h2: "Clock two: notification, as soon as practicable",
      body: [
        "When the assessment confirms an eligible data breach, or it is obvious from the start, you must give affected individuals the content of your statement and lodge the statement with the OAIC as soon as practicable, unless an exception applies. The exceptions the OAIC lists relate to eligible breaches of other entities, enforcement-related activities, secrecy provisions and declarations by the OAIC. There is no fixed number of days, so delay needs a reason you could explain to a regulator, such as time to find the people affected or to confirm what was taken.",
        "Notifying people early can reduce harm, because they can change passwords, cancel cards and watch for scams. The OAIC encourages containment and mitigation to run alongside the assessment, and recovering the data before it is accessed can take the event outside the scheme entirely.",
      ],
    },
    {
      h2: "Where the 72 hours comes from",
      body: [
        "Article 33(1) of the European Union's General Data Protection Regulation requires a controller to notify the supervisory authority without undue delay and, where feasible, not later than 72 hours after becoming aware of a personal data breach, unless the breach is unlikely to result in a risk to people's rights and freedoms. That rule applies to organisations within the GDPR's reach, which can include an Australian business that offers goods or services to people in the EU.",
        "Australia also uses 72 hours elsewhere. The Cyber Security Act 2024 requires a larger business to report a ransomware or extortion payment within 72 hours of making it, but that is a payment report to the Australian Signals Directorate, not a breach notice. Our page on [paying a ransomware demand](/questions/should-i-pay-a-ransomware-demand) covers it. Treating the Privacy Act as having a 72-hour deadline is a myth, though a prompt response is wise.",
      ],
      table: {
        caption: "Clocks that can run at the same time",
        head: ["Clock", "Source", "Length", "Starts"],
        rows: [
          ["Assessment of a suspected breach", "Privacy Act, section 26WH", "All reasonable steps to finish within 30 calendar days", "The day after you become aware of the grounds"],
          ["Notify people and the OAIC", "Privacy Act, Part IIIC", "As soon as practicable", "When you believe an eligible data breach occurred"],
          ["Notify an EU supervisory authority", "GDPR Article 33", "Where feasible, within 72 hours", "When you become aware of the breach"],
          ["Report a ransomware payment", "Cyber Security Act 2024", "72 hours", "When the payment is made or you learn of it"],
          ["Tell your insurer", "Your policy", "Set by the policy wording", "As the policy states"],
        ],
      },
    },
    {
      h2: "A worked timeline",
      body: [
        "A bookkeeping firm learns on a Monday that a staff member's mailbox forwarded client mail to an outside address for several weeks. Monday: contain it by removing the rule and resetting the password, and record the time of awareness. Tuesday: pull sign-in logs to see what was readable. By the end of that week the firm knows the mailbox held tax file numbers and bank details for about 90 clients, so a reasonable person would see serious harm as likely. The firm now has reasonable grounds to believe the breach is eligible and starts notifying immediately, long before day 30.",
        "If the logs had shown the forwarding rule was created the same morning and never fired, the firm could document that remedial action removed the likelihood of serious harm. The point is that the facts, not the calendar, set the speed.",
      ],
    },
  ],
  checklistHeading: "Keeping both clocks under control",
  checklist: [
    "Write down the exact time you first became aware, and who told you.",
    "Contain the breach before you start assessing, because containment can change the outcome.",
    "Set reminders for day 10, day 20 and day 28 of the assessment.",
    "Collect the facts that decide serious harm: data types, number of people, who has the data, and whether it was encrypted.",
    "Decide early whether another entity jointly holds the data, and agree who assesses.",
    "Draft the statement for the OAIC and the individual notice while the assessment is running.",
    "Check your insurance policy for its notice period and call the insurer first.",
    "Check whether the GDPR or a contract with a client sets a shorter deadline.",
    "Notify as soon as you form the belief, and do not hold the notice for a tidier picture.",
    "Record every decision and its reason in your breach register.",
  ],
  faqs: [
    {
      q: "Is there a 72 hour limit under the Privacy Act?",
      a: "No. The Privacy Act asks for an assessment within 30 days and notification as soon as practicable. The 72-hour limit belongs to the GDPR, and appears in the ransomware payment report under the Cyber Security Act.",
    },
    {
      q: "Does the 30 days mean I can wait 30 days to tell people?",
      a: "No. The 30 days limits how long the assessment can take. Once you believe an eligible data breach has occurred, you must notify as soon as practicable, even if that is on day three.",
    },
    {
      q: "What if I miss the deadline?",
      a: "Failing to assess or notify as required is an interference with privacy under the Act and can lead to OAIC investigation and regulatory action. If you are late, notify now, record why, and fix the process.",
    },
    {
      q: "Do I tell the OAIC or my customers first?",
      a: "Both are required once an eligible data breach is confirmed. In practice lodge the statement and notify individuals without waiting for the OAIC to respond.",
    },
  ],
  sources: [
    { label: "OAIC: Quick reference guide for responding to data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/quick-reference-guide-for-responding-to-data-breaches" },
    { label: "OAIC: About the Notifiable Data Breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/about-the-notifiable-data-breaches-scheme" },
    { label: "Privacy Act 1988, Part IIIC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Department of Home Affairs: ransomware payment reporting factsheet", url: "https://www.homeaffairs.gov.au/cyber-security-subsite/files/factsheet-ransomware-payment-reporting.pdf" },
    { label: "EU General Data Protection Regulation, Article 33 (EUR-Lex)", url: "https://eur-lex.europa.eu/eli/reg/2016/679/oj" },
  ],
  related: ["/questions/what-is-a-notifiable-data-breach", "/questions/should-i-pay-a-ransomware-demand", "/questions/do-i-need-a-data-breach-register", "/data-breach/email-sent-to-the-wrong-person", "/privacy-care", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
