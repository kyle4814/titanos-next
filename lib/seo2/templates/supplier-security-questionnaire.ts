import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "supplier-security-questionnaire",
  label: "Supplier security questionnaire",
  title: "Supplier Security Questionnaire Template for Small Business",
  metaDescription: "A supplier security questionnaire for Australian small business: questions on data, access, breaches and overseas storage, with what a good answer looks like.",
  h1: "A supplier security questionnaire for Australian small business",
  intro: [
    "A supplier security questionnaire is a short list of questions you send to any provider that will hold, process or reach your customer data, such as cloud software, an IT provider, a payroll service or a marketing platform. Twelve to twenty questions is enough for a small business, and the answers give you something to compare, file and revisit when the contract renews.",
    "The questions below are grouped by what matters under Australian law and ASD guidance. They are a starting template, not a substitute for reading the contract. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why you ask: your duties do not move to the supplier",
      body: [
        "Under APP 11.1 an APP entity that holds personal information must take reasonable steps to protect it. Section 26WC of the Privacy Act can treat information held by an overseas recipient as still held by you for the breach notification rules, where APP 8.1 applied to the disclosure. APP 8.1 requires reasonable steps to ensure the overseas recipient does not breach the Australian Privacy Principles, and section 16C can treat the recipient's breach as yours in some circumstances.",
        "A supplier may not be bound by the Act at all, for example a business under the AU$3 million small business threshold. In that case the contract and the questionnaire are how you obtain the commitments the law will not impose on them. ASD's guidance on the cloud shared responsibility model says the same in practical terms: the provider and the customer each hold part of the job, and you should understand your part before you sign.",
      ],
    },
    {
      h2: "The questions, with what a good answer looks like",
      body: [
        "Send the questions in a form the supplier can complete in under an hour. A refusal to answer anything at all is itself an answer.",
      ],
      table: {
        caption: "Supplier security questions and what to look for in the answer",
        head: ["Area", "Question", "A good answer includes"],
        rows: [
          ["Data location", "In which countries is our data stored, processed and accessed by support staff?", "A named list of countries and any change notice period"],
          ["Access", "Who at your company can see our data, and is access logged and reviewed?", "Role-based access and logs kept for a stated period"],
          ["Authentication", "Is multi-factor authentication enforced for your staff and offered to ours?", "Yes for both, with the method stated"],
          ["Encryption", "Is our data encrypted in transit and at rest?", "Named standard or setting, not just the word secure"],
          ["Sub-suppliers", "Which other companies handle our data on your behalf?", "A current list and a promise to notify changes"],
          ["Breach notice", "How fast will you tell us about a breach affecting our data, and who do we call?", "A stated number of hours and a 24 hour contact"],
          ["Backups", "How often is our data backed up and when was a restore last tested?", "Frequency and a dated restore test"],
          ["Independent assurance", "Do you hold an independent security report or certification?", "Name, scope and date of the latest report"],
          ["Exit", "How do we get our data back, and when do you delete it after we leave?", "Export format and a deletion date confirmed in writing"],
          ["Incidents", "Have you had a breach in the last three years that affected customers, and what changed?", "An honest summary rather than a blanket no"],
        ],
      },
    },
    {
      h2: "Turning answers into a decision",
      body: [
        "Score each answer as acceptable, needs a contract term or unacceptable, and note the reason. Match the effort to the risk: a supplier that holds health or financial records needs a closer look than one that schedules social posts. A short breach notice period matters because your own assessment clock under section 26WH is 30 days from when you become aware, and a supplier that tells you three weeks late has used most of it.",
        "Where an answer is weak but the supplier is otherwise right for you, write the fix into the contract: a notice period, a sub-supplier list, a deletion commitment and a right to receive the independent report each year. Under APP 11.2 you must take reasonable steps to destroy or de-identify information you no longer need, which is why the exit and deletion row matters.",
      ],
    },
    {
      h2: "Keeping it current",
      body: [
        "Keep a register with supplier name, what data they hold, the date of the last questionnaire and the date it is next due. Review the high-risk suppliers every year, and ask again after any breach announcement or change of ownership.",
      ],
    },
  ],
  checklistHeading: "Supplier review checklist",
  checklist: [
    "List every supplier that holds, processes or can reach your customer or staff data.",
    "Rank each by the sensitivity of the data and by how badly an outage would hurt, and review the top tier first.",
    "Send the questionnaire with a reply date and a named contact on your side.",
    "Check the supplier's data location against APP 8 if any storage or support sits outside Australia.",
    "Read the contract for breach notice time, sub-supplier changes, audit or report rights and data return and deletion.",
    "Score each answer and record the reason, including any answer you accepted as a known risk.",
    "Ask for the independent security report and check its date and scope.",
    "Write agreed fixes into the contract or an addendum before you sign or renew.",
    "Add the supplier to your register with the next review date.",
  ],
  faqs: [
    {
      q: "Am I responsible if my supplier is breached?",
      a: "Possibly. If you hold the information, APP 11.1 and the breach notification rules still apply to you. Section 26WM means that if the supplier complies with its own notification duties for the same breach, you may not need to repeat them, but check with advice first.",
    },
    {
      q: "Do I need a questionnaire for every tool I use?",
      a: "No. Focus on suppliers that hold personal or financial data or have access to your systems. A tool that touches no customer data needs only a quick check.",
    },
    {
      q: "What if a supplier will not complete my questionnaire?",
      a: "Ask for their standard security documentation instead, then compare it with your questions. If you still cannot get clear answers on data location, breach notice and deletion, treat that as a reason to look at other providers.",
    },
    {
      q: "Is a certification enough?",
      a: "A recent independent report with a scope covering the service you use is useful evidence, but read what it covers. It does not replace asking about your data, your contract and the way your own staff use the service.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Schedule 1 (APP 8, APP 11), sections 16C and 26WC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD: Cloud shared responsibility model for individuals and small and medium businesses (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/cloud-shared-responsibility-model-guidance-for-individuals-and-small-and-medium-businesses" },
    { label: "ASD: Small business cyber security handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "OAIC: APP guidelines, Chapter 8, APP 8 cross-border disclosure of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information" },
  ],
  related: ["/templates/incident-response-plan-template", "/templates/essential-eight-self-assessment-checklist", "/templates/collection-notice-template", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
