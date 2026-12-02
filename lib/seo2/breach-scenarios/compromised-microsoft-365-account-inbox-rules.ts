import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "compromised-microsoft-365-account-inbox-rules",
  label: "Malicious inbox rules in Microsoft 365",
  title: "Hidden Forwarding Rules in Microsoft 365: Breach Steps",
  metaDescription: "You found an unknown forwarding or delete rule in a Microsoft 365 mailbox. How to contain it, scope what was read and decide whether you must notify.",
  h1: "You found a malicious inbox rule in Microsoft 365: containment and scoping",
  intro: [
    "An inbox rule you did not create, one that forwards mail to an outside address or moves messages to a folder you never use, is strong evidence that someone else has controlled that account. Treat it as a suspected data breach until you have shown otherwise. The rule tells you the account was open long enough for an attacker to set up quiet access, so the questions are how long, and what they could see.",
    "Containment comes before investigation, and scoping comes before any decision about notification. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Contain before you clean up",
      body: [
        "Reset the password from a device you trust, and sign the user out of all sessions so a stolen token stops working. Then remove the rule, but first take a screenshot or export it, because its creation time and destination address are evidence.",
        "Check for other persistence: forwarding set at the mailbox level, delegated access, connected apps with mail permissions, and newly registered authentication methods. Attackers often add their own phone number so they can get back in.",
      ],
    },
    {
      h2: "Find the window of access",
      body: [
        "Use the Microsoft 365 audit and sign-in logs to find the first suspicious sign-in and the time the rule was created. Look for sign-ins from unfamiliar countries, legacy protocols and impossible travel. The period between the first suspicious event and your containment is the window you must scope.",
        "If audit logging was not switched on, say so in your record. Missing logs do not end the assessment, but they mean you may have to assume the whole mailbox could have been read.",
      ],
    },
    {
      h2: "Scope what could have been read",
      body: [
        "A forwarding rule often copies every message that matched a keyword, such as invoice or payment, to the attacker. Work out which messages matched, then look at what they contained. Search the mailbox for identity documents, bank details, tax file numbers and health information, and note how many individuals are involved.",
        "Check sent items and deleted items for messages the user did not write, because the same access is often used to send fraud requests to your customers or suppliers.",
      ],
      table: {
        caption: "What the logs and the mailbox can tell you",
        head: ["Evidence", "What it shows"],
        rows: [
          ["Sign-in log", "Where and when the attacker used the account"],
          ["Rule creation record", "The start of quiet access and where mail was sent"],
          ["Mailbox contents in the window", "Which personal information could have been seen"],
          ["Sent and deleted items", "Whether the account was used to defraud others"],
        ],
      },
    },
    {
      h2: "Decide on notification",
      body: [
        "Under the Privacy Act, you must notify affected individuals and the Office of the Australian Information Commissioner (OAIC) when unauthorised access to personal information is likely to result in serious harm and you could not prevent that likelihood by remedial action. Forwarded identity documents or bank details usually weigh heavily. This duty binds APP entities, which generally means businesses with annual turnover above AU$3 million, health service providers and a few other groups. A smaller business outside it still has the same exposure to its customers and insurer, so use the same steps.",
        "The steps and the 30 day assessment limit are set out in our [notifiable data breach explainer](/questions/what-is-a-notifiable-data-breach). Write the decision down, whichever way it goes.",
      ],
    },
    {
      h2: "Close the door for good",
      body: [
        "Enforce multi-factor authentication on every account, block legacy authentication, and alert on new forwarding rules so the next one is seen within minutes rather than weeks. Our page on [multi-factor authentication](/essential-eight/controls/multi-factor-authentication) explains what ASD expects.",
      ],
    },
  ],
  checklistHeading: "Malicious inbox rule response checklist",
  checklist: [
    "Export or screenshot the rule, including its creation time and destination.",
    "Reset the password and revoke all active sessions for the user.",
    "Remove the rule, any mailbox forwarding and any unknown delegates.",
    "Review connected apps and registered authentication methods.",
    "Pull the sign-in and audit logs and find the first suspicious event.",
    "Define the window between that event and containment.",
    "Search the mailbox for personal information within the window and count the people.",
    "Check sent items for fraud messages and warn any recipients.",
    "Decide on notification and record the reasoning.",
    "Turn on MFA, block legacy sign-in and alert on new forwarding rules.",
  ],
  faqs: [
    { q: "Is a forwarding rule alone a notifiable data breach?", a: "Not by itself. It shows unauthorised access, which you must assess. The decision turns on what personal information the forwarded and readable messages held and whether serious harm is likely." },
    { q: "Can I just delete the rule and carry on?", a: "That removes the symptom only. Without resetting credentials, revoking sessions and checking other access methods, the attacker may still be in. Keep a copy of the rule as evidence before removing it." },
    { q: "What if our logs only go back a few weeks?", a: "Say so in your assessment and, where you cannot show what was read, treat the whole mailbox contents as potentially accessed. Switching on longer audit retention helps next time." },
    { q: "Where do I report it?", a: "Lodge a report with ReportCyber through the Australian Cyber Security Centre. Notify the OAIC separately if the breach is notifiable under the Privacy Act." },
  ],
  sources: [
    { label: "ACSC, report and recover: ReportCyber", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "ACSC, guidance on securing Microsoft 365", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Privacy Act 1988, Part IIIC", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/data-breach/phishing-mailbox-takeover-breach", "/essential-eight/controls/multi-factor-authentication", "/questions/what-is-a-notifiable-data-breach", "/templates/incident-response-plan-template", "/scan"],
  updated: "2026-12-01",
};

export default entry;
