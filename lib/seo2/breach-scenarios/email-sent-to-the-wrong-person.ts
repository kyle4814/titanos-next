import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "email-sent-to-the-wrong-person",
  label: "Email sent to the wrong person",
  title: "Email Sent to the Wrong Person: Is It a Data Breach?",
  metaDescription: "A misdirected email with personal information can be a notifiable data breach. How to apply the serious harm test and recall steps, and when you must notify.",
  h1: "You emailed personal information to the wrong person: what to do",
  intro: [
    "A misdirected email is a data breach under the Privacy Act if it discloses personal information to someone who should not have it. Whether it is a notifiable one depends on the serious harm test: if a reasonable person would conclude the disclosure is likely to cause serious harm to the people concerned, and you cannot remove that likelihood, you must notify them and the Office of the Australian Information Commissioner (OAIC).",
    "Most wrong-recipient emails are not notifiable once you act quickly. This page works through the decision with the facts that change the answer, so you can reach a documented conclusion in the first day.",
  ],
  sections: [
    {
      h2: "First hour: contain it",
      body: [
        "Ask the recipient, in a short polite message, to delete the email and any attachment without opening it or forwarding it, and to confirm in writing that they have done so. If the message went out through a platform with a recall function, use it, but treat recall as a bonus, because it only works inside the same organisation and only if the message is unread.",
        "Write down what happened while it is fresh: the time, who sent it, who received it, what it contained and what you did. This note is the start of your assessment record.",
      ],
    },
    {
      h2: "Work out what was exposed",
      body: [
        "List the personal information in the email and attachments by type: names, contact details, dates of birth, identity document numbers, bank or card details, tax file numbers, health information, employment or credit information. Count the people. A single client name with a polite reminder is a different event from a spreadsheet of 200 customers with licence numbers.",
        "Note who the recipient is. A known professional contact who confirms deletion in writing is a lower risk than an unknown address at a free mail provider, or a competitor.",
      ],
    },
    {
      h2: "Apply the serious harm test",
      body: [
        "The Privacy Act asks whether a reasonable person would conclude that the access or disclosure is likely to result in serious harm to any individual. OAIC guidance says to weigh the sensitivity of the information, whether it was protected, who has it and the kind of harm: financial loss, identity fraud, physical safety, humiliation or discrimination. Sensitive information, including health information, and identity documents raise the weight sharply.",
        "Likely means more probable than not, not merely possible. If you can show the recipient deleted it unread and is a trustworthy person, you have a strong argument that harm is not likely. If you cannot reach the recipient, the argument is much weaker.",
      ],
      table: {
        caption: "How facts move a wrong-recipient email on the serious harm test",
        head: ["Facts", "Likely outcome"],
        rows: [
          ["One name and a general appointment reminder, recipient deleted it", "Not likely to cause serious harm; record the decision"],
          ["Invoice with bank details sent to a known supplier who confirmed deletion", "Remedial action probably removes the likelihood; record evidence"],
          ["Spreadsheet of client identity numbers sent to an unknown address", "Likely notifiable if you cannot get it back"],
          ["Health or counselling notes sent to an unrelated person", "High weight on sensitivity; treat as notifiable unless contained quickly and confirmed"],
        ],
      },
    },
    {
      h2: "Remedial action and the notice",
      body: [
        "If you take action before serious harm results, and as a result a reasonable person would conclude harm is no longer likely, the event is not an eligible data breach. Keep the evidence: the recipient's written confirmation, your containment steps and your reasoning.",
        "If the breach is notifiable, tell the affected people and lodge a statement with the OAIC as soon as practicable. Our page on [what a notifiable data breach is](/questions/what-is-a-notifiable-data-breach) sets out what the statement must contain.",
      ],
    },
    {
      h2: "Fix the cause",
      body: [
        "Wrong-recipient emails repeat. Turn off email autocomplete for external addresses or add a delay on send, use a secure link instead of attachments for sensitive files, and require a second check for bulk sends. Include the incident in your breach register, whether or not it was notifiable.",
      ],
    },
  ],
  checklistHeading: "Misdirected email response checklist",
  checklist: [
    "Contact the recipient and ask them to delete the email unopened and confirm in writing.",
    "Try recall if the message went to someone inside your own organisation.",
    "Write a dated note of what happened and what you did.",
    "List each type of personal information in the message and attachments.",
    "Count the affected people and note any sensitive information.",
    "Record who the recipient is and how you know they can be trusted.",
    "Apply the serious harm test and write down the reasons for your conclusion.",
    "Notify affected people and the OAIC if harm is likely and not remedied.",
    "Add the event to your breach register even if no notice is needed.",
    "Change the process that allowed the error, then tell staff what changed.",
  ],
  faqs: [
    { q: "Do I have to report every wrong-recipient email to the OAIC?", a: "No. You must notify only eligible data breaches, where serious harm is likely and has not been removed by remedial action. You should still assess each one and keep a record of your reasoning." },
    { q: "How long do I have to decide?", a: "If you suspect an eligible data breach, you must carry out a reasonable and expeditious assessment and take reasonable steps to complete it within 30 days of becoming aware. Do it much faster for a simple email." },
    { q: "Does it matter if the recipient says they did not open the attachment?", a: "It helps. A written statement that they deleted it unread, from someone you have good reason to trust, supports a conclusion that harm is not likely. It is not proof, so weigh it against how sensitive the information is." },
    { q: "Does the small business exemption mean I need not worry?", a: "Possibly, if your annual turnover is AU$3 million or less and no exception applies, but health service providers, businesses that trade in personal information and tax file number recipients are among those that are covered anyway. Check before relying on the exemption." },
  ],
  sources: [
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "Privacy Act 1988, Part IIIC", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, data breach preparation and response guide", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
  ],
  related: ["/questions/what-is-a-notifiable-data-breach", "/templates/ndb-notification-checklist", "/templates/data-breach-response-plan-template", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
