import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "do-i-have-to-tell-customers-if-their-data-is-leaked",
  label: "Telling customers about a data leak",
  title: "Do I Have to Tell Customers If Their Data Is Leaked?",
  metaDescription: "If a leak is likely to cause serious harm and the Privacy Act covers you, you must tell those affected. What the notice says, who gets it and how to send it.",
  h1: "Do I have to tell customers if their data is leaked?",
  intro: [
    "Yes, if the leak is an eligible data breach and your business is covered by the Privacy Act 1988. That means personal information was accessed, disclosed or lost without authority, and a reasonable person would conclude that serious harm to at least one person is likely. When both tests are met, you must tell the people affected, and the Office of the Australian Information Commissioner (OAIC) as well.",
    "A leak that does not meet the serious harm test, or that you stopped before harm became likely, does not trigger the duty. Even so, many businesses choose to tell customers because it helps them act. This page covers who must be told, what the notice must contain, the three ways to deliver it, and when you can skip it. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "When the duty to tell people applies",
      body: [
        "Section 26WL sits inside the notifiable data breaches scheme. It applies after you have prepared a statement for the OAIC under section 26WK, which itself follows a belief that an eligible data breach occurred. If you want the test for eligibility, read [what a notifiable data breach is](/questions/what-is-a-notifiable-data-breach).",
        "Not every leak qualifies. A mailing list of names and public business emails exposed to one trusted party is very different from a spreadsheet of licence numbers and bank details posted to a public site. The Act asks you to consider the kind of information, how sensitive it is, whether it was protected, who may have it and what they could do with it.",
      ],
    },
    {
      h2: "Who has to be told",
      body: [
        "You choose one of three routes. The first is to tell each individual whose information was involved in the breach. The second, if that is not practicable, is to tell only the individuals who are at risk of serious harm. The third, if neither is practicable, is to publish a copy of the statement on your website and take reasonable steps to publicise it.",
        "Telling everyone is usually the simplest, and it avoids arguments about who was at risk. Narrowing the list makes sense when only a small portion of a large database was exposed and you can show which records.",
      ],
    },
    {
      h2: "What the notice must say",
      body: [
        "The statement has four required parts: your identity and contact details, a description of the breach, the kinds of information involved, and the steps you recommend people take in response. Plain words work best. Say what happened, what was taken, what you have done, what the person can do now and how to reach you.",
        "The recommended steps should be practical, for example changing a password, watching a bank statement, or contacting a card provider. Avoid blame and avoid downplaying, because customers compare notes and a vague notice invites more questions.",
      ],
      table: {
        caption: "The three ways to deliver the notice",
        head: ["Route", "When it fits", "Delivery"],
        rows: [
          ["All affected individuals", "The default, where contact details are held", "The channel you normally use with them, such as email"],
          ["Only individuals at risk", "Everyone cannot practicably be told but risk can be narrowed", "As above, to the at-risk group"],
          ["Publish on your website", "Neither route above is practicable", "Copy of the statement online, plus reasonable steps to publicise it"],
        ],
      },
    },
    {
      h2: "When you may not have to tell people",
      body: [
        "If you act fast enough that serious harm is no longer likely, the breach is not eligible, so no notice is needed. A common example is a misdirected email that the wrong recipient confirms in writing they deleted unread. The Act also contains exceptions for breaches already notified by another entity, for enforcement related activities, for certain secrecy laws and for declarations by the Commissioner.",
        "Document the reasoning. A note stating who did what and when is your proof later that you did not ignore the issue.",
      ],
    },
    {
      h2: "Telling people when the law does not require it",
      body: [
        "A business outside the scheme can still tell people. Customers who learn about a leak from a stranger rather than from you often lose more trust than those who hear from you quickly. If you are a small operator outside the scheme, check [whether small businesses must report](/questions/do-small-businesses-have-to-report-a-data-breach) first, then consider a voluntary notice and a voluntary notification to the OAIC.",
      ],
    },
  ],
  checklistHeading: "Sending a clear notice",
  checklist: [
    "Stop the leak first, so the notice describes a contained event.",
    "Confirm which people and which fields of information were involved.",
    "Decide whether harm is likely, and write down why.",
    "Pick the delivery route: all affected people, at-risk people only, or website.",
    "Draft the four required parts in short, plain sentences.",
    "Include one practical action a person can take today.",
    "Give a real phone number or monitored email for questions.",
    "Send the OAIC statement and the people notice around the same time.",
    "Train staff to refer questions to one named person.",
    "Keep a copy of every notice and the date it went out.",
  ],
  faqs: [
    {
      q: "Do I have to tell customers about every leak?",
      a: "No. The duty applies to eligible data breaches, where serious harm is likely and the business is covered by the Act.",
    },
    {
      q: "Can I tell customers by email?",
      a: "Yes. The Act allows you to use the channel you normally use to communicate with the person, which is often email.",
    },
    {
      q: "What if I do not have contact details for the affected people?",
      a: "If notifying them individually is not practicable, publish the statement on your website and take reasonable steps to publicise it.",
    },
    {
      q: "Do I tell the OAIC first or customers first?",
      a: "Both are required once you hold the belief. In practice you prepare one statement and send it to both without waiting for a reply from the OAIC.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 26WK and 26WL (legislation.gov.au)", url: ACT },
    { label: "OAIC: Report a data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/report-a-data-breach" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC: Part 4, Notifiable Data Breach scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response/part-4-notifiable-data-breach-ndb-scheme" },
  ],
  related: ["/questions/what-is-a-notifiable-data-breach", "/questions/how-long-do-i-have-to-report-a-data-breach", "/questions/do-small-businesses-have-to-report-a-data-breach", "/questions/do-i-need-a-data-breach-register", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
