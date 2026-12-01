import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "phishing-mailbox-takeover-breach",
  label: "Phishing mailbox takeover",
  title: "Phishing Mailbox Takeover: Data Breach Steps for Business",
  metaDescription: "A staff email account taken over by phishing can be a notifiable data breach. Remove forwarding rules, read sign-in logs and work out which mail was exposed.",
  h1: "Someone's email account was taken over after a phishing email: the breach steps",
  intro: [
    "A taken-over mailbox is a data breach question because the attacker can read everything in it. The answer to whether you must notify depends on what the mailbox held and on whether the attacker actually viewed it, which is why this scenario is won or lost on evidence from your sign-in and audit logs.",
    "Moving quickly matters twice: to cut the attacker out, and to preserve the logs you need to prove what they saw. Below is the order that works for Microsoft 365, with the Google Workspace equivalents named where the idea is the same.",
  ],
  sections: [
    {
      h2: "Spot the takeover and cut the attacker out",
      body: [
        "Microsoft lists the signs of a compromised cloud mailbox: inbox rules that forward mail to unknown addresses or move messages into folders like RSS Subscriptions or Junk, strange messages in Sent Items such as a plea to send money, recently added external forwarding, frequent password changes or lockouts, and changes to the user's details in the address list. A client telling you they received a strange invoice from your staff member is often the first sign.",
        "The order Microsoft recommends is to disable the account while you investigate, or reset the password if you cannot, then revoke the user's active sessions, review multi-factor authentication methods and remove any the attacker added, review applications the user has consented to, check the administrative roles on the account and remove mail forwarding. Revoking sessions matters because a password reset alone does not end sessions that already hold a token, and app passwords are not automatically revoked when the password changes.",
        "Do not send the new password by email, because the attacker may still be reading that mailbox.",
      ],
    },
    {
      h2: "Forwarding rules are the persistence trick",
      body: [
        "An attacker who is locked out of the account will often have left a rule behind that quietly copies incoming mail to an outside address. Check both mailbox-level forwarding and inbox rules, including hidden ones. In Exchange Online, the ForwardingAddress and ForwardingSmtpAddress properties show forwarding to internal and external recipients, and the inbox rule list shows redirect, forward and forward-as-attachment targets. A rule that exists on the date of the incident tells you the attacker's interest and gives you a start date for the exposure.",
        "In Google Workspace, the same idea is checked in the Gmail settings for forwarding addresses and filters, and in the admin console for any new routing rules.",
      ],
    },
    {
      h2: "Read the logs to date the exposure",
      body: [
        "In the Microsoft Entra sign-in logs, look at IP address, location, time and success or failure of each sign-in, from just before the first suspicious activity until you finished remediation. Microsoft advises not to filter on specific activities at the start of an audit log search, so you see everything first, then narrow. Mailbox audit logging is on by default in Microsoft 365 organisations, and Microsoft documents a MailItemsAccessed audit record for investigating compromised accounts. Check which records your licence retains before you rely on them.",
        "Message trace shows what the account sent. The goal is a timeline: when the attacker first signed in, which devices and locations they used, which rules they created and which messages were sent from the account. If your logs only cover recent days, export them immediately.",
      ],
    },
    {
      h2: "Which mail and files were accessible",
      body: [
        "Microsoft's own guidance notes that once an attacker has an account, they can reach the associated mailbox, SharePoint folders and OneDrive files. So the exposure is wider than the inbox. Build the list from the account: the mailbox and its archive, shared mailboxes the user can open, cloud storage the user can reach and any apps they authorised.",
        "Then sample what was in them. Search for identity documents, bank details, tax file numbers, contracts, health information and password reset emails for other systems. A mailbox that holds years of client correspondence is a very different exposure from one opened a day after it was created.",
        "Under section 26WG the harm test looks at the kind and sensitivity of the information and at who has obtained it. A fraud group that uses the account to send false invoices has shown its purpose, which weighs in favour of finding serious harm likely when the mailbox held financial or identity details.",
      ],
      table: {
        caption: "Evidence that moves a mailbox takeover assessment",
        head: ["Evidence", "What it suggests"],
        rows: [
          ["Forwarding rule to an external address, active for days", "Mail was copied out; treat the covered period as disclosed"],
          ["Sign-in from an unknown country, no rule, caught within an hour, audit shows no mail opened", "A strong argument that no meaningful access occurred; document the logs"],
          ["Attacker sent invoices to your clients", "Fraud aim confirmed; assess both the staff mailbox and your clients' payment risk"],
          ["Logs unavailable or too short", "You cannot rule out access; assess on the worst reasonable case"],
        ],
      },
    },
    {
      h2: "Decide, notify and warn",
      body: [
        "Suspecting an eligible data breach starts the 30 day assessment limit in section 26WH. If you reasonably believe one occurred, prepare a statement for the OAIC and notify affected people as soon as practicable. Where the attacker sent fraudulent messages to your clients, warn them straight away, separate from the formal notice, with a short plain note telling them not to act on those messages and how to check an invoice by phone.",
        "Report the incident through ASD's reporting page and check whether your cyber policy requires notice before you appoint a forensic provider.",
      ],
    },
  ],
  checklistHeading: "Mailbox takeover checklist",
  checklist: [
    "Disable the account or reset the password from a clean device, and do not send the new password by email.",
    "Revoke all active sessions so existing tokens stop working.",
    "Remove unknown multi-factor methods, app passwords, consented apps and extra roles.",
    "Check forwarding settings and every inbox rule, including hidden ones, and remove anything the user did not create.",
    "Export sign-in and audit logs from before the first suspicious event until you finished cleaning up.",
    "Run a message trace on what the account sent and warn recipients who were targeted.",
    "List the mailbox, shared mailboxes, cloud files and apps the account could reach.",
    "Sample the contents for identity, financial, tax file number and health information.",
    "Decide whether the attacker read sensitive mail, write the reasons and notify under the statutory process if required.",
    "Turn on multi-factor authentication for every account and record the incident in your register.",
  ],
  faqs: [
    { q: "Does a phished password always mean a notifiable breach?", a: "No. A quick lockout with logs that show nothing was opened can support a conclusion that harm is not likely. You still need the written assessment, and you need the logs to back it." },
    { q: "Why is resetting the password not enough?", a: "Existing sessions and refresh tokens may stay valid, and attackers often add forwarding rules, multi-factor methods or app consents. Microsoft's steps include revoking sessions and checking each of those." },
    { q: "How far back should we look in the logs?", a: "From just before the first suspicious activity to the end of your remediation. If you cannot see far enough back, record that limit and assess on the worst reasonable assumption." },
    { q: "What if the attacker only sent spam from the account?", a: "Sending alone does not show that stored information was read. Check for forwarding and mail access, and look at whether contacts and message history were exposed before you conclude." },
  ],
  sources: [
    { label: "Microsoft Learn, respond to a compromised cloud email account", url: "https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account" },
    { label: "Microsoft Learn, revoke user access in an emergency", url: "https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access" },
    { label: "Microsoft Learn, manage mailbox auditing", url: "https://learn.microsoft.com/en-us/purview/audit-mailboxes" },
    { label: "Privacy Act 1988, sections 26WE to 26WL (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD, recover from account compromise", url: "https://www.cyber.gov.au/recover-from-account-compromise" },
  ],
  related: ["/data-breach", "/scan", "/essential-eight/controls/multi-factor-authentication", "/templates/ndb-notification-checklist"],
  updated: "2026-12-01",
};

export default entry;
