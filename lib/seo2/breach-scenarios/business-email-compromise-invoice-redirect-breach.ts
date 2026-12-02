import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "business-email-compromise-invoice-redirect-breach",
  label: "Invoice redirect fraud",
  title: "Invoice Redirect Fraud: Is It a Notifiable Data Breach?",
  metaDescription: "A fraudster changed a supplier's bank details and a payment went to the wrong account. What to do in the first day and when the Privacy Act requires a notice.",
  h1: "A supplier's bank details were changed by a fraudster: what to do",
  intro: [
    "Invoice redirect fraud, often called business email compromise, happens when someone pretends to be a supplier or a staff member and asks you to pay a different bank account. Whether it is also a notifiable data breach depends on one question: did the fraudster gain access to personal information held by your business, for example by getting into a mailbox, or did they only send a convincing request from outside?",
    "The payment loss and the privacy question are separate problems with separate clocks. Deal with the money first, because bank recall windows are short, then work out what the fraudster could see. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "The money: act within the hour",
      body: [
        "Phone your bank on a number you already hold, not one from the suspicious email, and ask them to recall or freeze the payment. Banks can sometimes hold funds in the receiving account if they are told quickly, and the chance falls with each hour.",
        "Then report the fraud through ReportCyber, the Australian Government's online reporting service run by the Australian Signals Directorate. Keep copies of the original emails with their full headers, the invoice, the payment receipt and any phone notes.",
      ],
    },
    {
      h2: "Work out how the fraudster got in",
      body: [
        "There are two common patterns. In the first, the fraudster controls a real mailbox, yours or your supplier's, and writes inside genuine conversations. In the second, they sit outside and send lookalike messages from a similar domain or a free account.",
        "Check for signs of the first pattern: unfamiliar inbox rules, sign-ins from places you do not work, messages in sent items you did not write, and a reply-to address that differs from the sender. Our page on [compromised Microsoft 365 inbox rules](/data-breach/compromised-microsoft-365-account-inbox-rules) covers the checks in detail.",
      ],
    },
    {
      h2: "Is it a notifiable data breach?",
      body: [
        "The Privacy Act notification scheme applies to unauthorised access to or disclosure of personal information, where serious harm to an individual is likely. A fake request from outside, with no access to your systems, is a fraud against your business but may not involve personal information being accessed at all. That scheme binds APP entities, which generally means businesses with annual turnover above AU$3 million, health service providers and a few other groups. A smaller business outside it should still treat a mailbox takeover seriously, because contracts, insurers and customers may expect the same steps.",
        "If a mailbox was taken over, the fraudster could read everything in it. Work out whether that included customer or staff details such as identity documents, bank details or health information. If it did, follow the assessment steps in our guide to [what makes a data breach notifiable](/questions/what-is-a-notifiable-data-breach).",
      ],
      table: {
        caption: "Two common patterns and the privacy question each raises",
        head: ["What happened", "Privacy question"],
        rows: [
          ["Lookalike email from outside, no access to your systems", "Usually no personal information accessed; record the reasoning"],
          ["Your mailbox taken over and read", "Assess what personal information was in the mailbox and whether serious harm is likely"],
          ["Supplier's mailbox taken over", "Their breach to assess; tell them, and check what of your customers' data they hold"],
        ],
      },
    },
    {
      h2: "Tell the right people",
      body: [
        "Tell the supplier whose identity was used, using a phone number you already trust, because their systems may be compromised too. If your insurer offers cyber cover, check the policy for notice periods, since some require prompt notification before you take certain steps.",
        "If you are unsure whether the event is notifiable, the Office of the Australian Information Commissioner (OAIC) publishes guidance and takes enquiries. A documented decision that no notice was needed is a sound outcome.",
      ],
    },
    {
      h2: "Stop it happening again",
      body: [
        "The strongest control is dull: never change bank details on the strength of an email alone. Confirm every change by calling a number from your own records, and require a second person to approve any new payee. Multi-factor authentication on every mailbox closes the most common door.",
      ],
    },
  ],
  checklistHeading: "Invoice redirect response checklist",
  checklist: [
    "Call your bank on a known number and ask for a recall or hold on the payment.",
    "Report the fraud to ReportCyber and keep the reference number.",
    "Save the original emails with full headers, the invoice and the payment receipt.",
    "Check your mailbox for unfamiliar inbox rules and unusual sign-ins.",
    "Reset passwords and sign out all sessions on any account that looks affected.",
    "Phone the real supplier on a number you already hold and tell them what happened.",
    "List any personal information held in affected mailboxes.",
    "Apply the serious harm test and write down your reasons.",
    "Notify affected people and the OAIC if the breach is notifiable.",
    "Add a call-back rule and a second approver for bank detail changes.",
  ],
  faqs: [
    { q: "Can I get the money back?", a: "Sometimes. A prompt call to your bank gives the best chance, because funds may still be held in the receiving account. Recovery is not certain, so report to ReportCyber and your bank straight away and keep the evidence." },
    { q: "Is paying a fake invoice a data breach on its own?", a: "Not necessarily. It is a fraud loss. It becomes a data breach question if the fraudster accessed personal information, for example through a compromised mailbox. Assess that part separately and record the outcome." },
    { q: "Do I have to tell the OAIC about the payment loss?", a: "No. The notification scheme covers eligible data breaches involving personal information. A payment lost to fraud, with no personal information accessed, is reported to the bank and ReportCyber instead." },
    { q: "Who should I contact first, the bank or the police?", a: "Your bank, first, because timing matters most for recall. Then lodge a ReportCyber report, which is the national channel and can be passed to the relevant police service." },
  ],
  sources: [
    { label: "ReportCyber, Australian Signals Directorate", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "Australian Cyber Security Centre, business email compromise", url: "https://www.cyber.gov.au/publication/protecting-against-business-email-compromise" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Scamwatch, business email compromise and invoice scams", url: "https://www.scamwatch.gov.au/types-of-scams/attempts-to-gain-your-personal-information/false-billing" },
    { label: "Privacy Act 1988, Part IIIC", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/data-breach/compromised-microsoft-365-account-inbox-rules", "/essential-eight/controls/multi-factor-authentication", "/questions/what-is-a-notifiable-data-breach", "/templates/ndb-notification-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
