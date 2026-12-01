import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-p-none-to-quarantine-to-reject",
  label: "DMARC p=none to reject rollout",
  title: "DMARC p=none to quarantine to reject: a staged rollout",
  metaDescription: "How to move a DMARC policy from p=none to quarantine and then reject using the pct tag, and what to read in your aggregate reports before each step.",
  h1: "Moving DMARC from p=none to quarantine to reject, step by step",
  intro: [
    "A DMARC record with p=none only watches. It asks receiving servers to take no action on mail that fails, so it does not stop anyone sending as your domain. The protection starts at p=quarantine and is complete at p=reject. The risk is that switching too early turns your own invoices, booking confirmations or newsletters into spam, because one forgotten sender was never set up properly.",
    "The standard gives you a tool for this. The pct tag applies your policy to only a share of failing mail, so you can raise enforcement in stages and still catch mistakes while they are small. This page covers what to read in the reports first, how to use pct, and when to stop and go back a step.",
  ],
  sections: [
    {
      h2: "What each policy value asks receivers to do",
      body: [
        "RFC 7489 defines three values for the p tag. With none, the domain owner requests no specific action on delivery. With quarantine, failing mail should be treated as suspicious, which in practice can mean the spam folder, extra scrutiny or a warning flag, depending on the receiver. With reject, the receiver is asked to refuse the message, and the RFC says rejection should happen during the SMTP conversation.",
        "These are requests, not commands. The aggregate report format in the same RFC includes override reasons such as local_policy, forwarded and mailing_list, which record cases where a receiver did something other than what your record asked. The policy tells the receiver what you want and gives it a reason to act.",
        "A message passes DMARC when SPF or DKIM passes and the passing domain aligns with the domain in the visible From address. Only one of the two has to pass and align, which is why the reports tell you more than any single test message does.",
      ],
    },
    {
      h2: "What to read in the reports before you move",
      body: [
        "Stay at p=none long enough to see a full cycle of your business, which for most firms is at least a month so that month-end invoicing and any quarterly mailout appear. Add an rua address to the record so receivers send you aggregate reports. The reports list each sending IP address, how many messages it sent, and whether SPF and DKIM passed with alignment.",
        "Sort the sending sources into three groups. The first is mail you know about that already passes with alignment, which needs nothing. The second is mail you know about that fails, such as an accounting package or CRM sending as your domain without a DKIM signature for your domain; fix each of these at the sender before you enforce. The third is IP addresses you do not recognise, which are either a forgotten tool or someone spoofing you. Our guide to [reading DMARC aggregate reports](/email-security/errors/reading-dmarc-aggregate-reports) explains the fields.",
        "Move on when your legitimate mail passes consistently and the only failures left are sources you have decided to block.",
      ],
    },
    {
      h2: "Using pct to raise enforcement in stages",
      body: [
        "The pct tag is a whole number from 0 to 100 and defaults to 100 when absent. Under RFC 7489 section 6.6.4, a receiver must not apply your policy to more than the stated percentage of affected messages, and it must still include every message in its reports. A receiver implements it statistically, so you will see a close approximation of the figure rather than an exact split.",
        "The RFC also describes what happens to the share that is sampled out. If your policy is reject and a message falls outside the pct share, the receiver should treat it as though the quarantine policy applied. That means a pct below 100 on p=reject is gentler than none, not a free pass for failing mail. Microsoft's own rollout guidance for Microsoft 365 suggests the increments 10, 25, 50, 75 and 100 as a practical ladder.",
      ],
      table: {
        caption: "A cautious ladder from monitoring to full enforcement",
        head: ["Stage", "Record value", "What to check before the next step"],
        rows: [
          ["Monitor", "p=none; rua=mailto:...", "Every real sender passes with alignment in the reports"],
          ["First enforcement", "p=quarantine; pct=10", "No complaints of missing mail, no new failing real senders"],
          ["Build up", "p=quarantine; pct=25, 50, 100", "Quarantined volume matches the unknown sources you expected"],
          ["Reject", "p=reject; pct=25 to 100", "Bounces to genuine recipients stay at zero"],
        ],
      },
    },
    {
      h2: "When to hold or step back",
      body: [
        "Hold at the current stage if a new sender appears in the reports and fails. Fix the sender first, then continue. Step back one stage if staff report that mail from your domain is not arriving, since quarantine problems are easy to fix by lowering pct or returning to p=none while you repair the cause.",
        "Do not forget subdomains. A policy at the main domain also covers subdomains unless you publish an sp tag or a separate record, so check the reports for mail from subdomains before you move.",
      ],
    },
    {
      h2: "Why the final step is worth taking",
      body: [
        "At p=none, someone can send mail that appears to come from your exact domain and receivers have no request from you to treat it differently. At p=reject, that spoofed mail is refused at the door by receivers that honour the policy. For a trade business or clinic, that protects customers from fake invoices carrying your name.",
      ],
    },
  ],
  checklistHeading: "Staged DMARC rollout checklist",
  checklist: [
    "Publish v=DMARC1; p=none with an rua address you actually read.",
    "Wait at least one full business month, including month-end invoicing.",
    "List every sending IP address in the reports and name what each one is.",
    "Set up SPF or DKIM with alignment for every real sender that fails.",
    "Confirm the legitimate mail passes consistently over two weeks of reports.",
    "Change to p=quarantine; pct=10 and tell staff who to contact about missing mail.",
    "Raise pct to 25, 50 and then 100, waiting a week or more at each step.",
    "Check subdomains that send mail before you go further.",
    "Change to p=reject, again starting at a low pct and rising.",
    "Keep reading the reports monthly and recheck whenever a new tool is added.",
  ],
  faqs: [
    { q: "How long should I stay on p=none?", a: "Long enough to see every regular sender in your reports. For most small businesses that is at least a month, because occasional senders such as annual notices or end-of-quarter statements do not appear in a quiet week. There is no required minimum in the standard." },
    { q: "What does pct=0 do?", a: "RFC 7489 allows a value from 0 to 100. Read literally, a pct of 0 asks receivers to apply your policy to none of the failing mail, and the RFC says all message data must still be included in reports. Most guidance uses small values such as 10 rather than 0, so start there." },
    { q: "Will p=reject stop forwarded mail from arriving?", a: "It can affect forwarded mail, because forwarding often breaks SPF and can break DKIM when the forwarder changes the message. Reports usually label forwarded sources, so check them before you enforce." },
    { q: "Do I need a paid tool to do this rollout?", a: "No. The record is one line of DNS text and the reports are plain files. Paid tools mainly make the reports easier to read, which matters most when many senders use your domain." },
  ],
  sources: [
    { label: "RFC 7489, DMARC, sections 6.3 (policy tags) and 6.6.4 (message sampling)", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "Microsoft, set up DMARC in Microsoft 365 with a gradual roll-out", url: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure" },
    { label: "Google Workspace Help, set up DMARC", url: "https://support.google.com/a/answer/10032169" },
    { label: "ASD, Essential Eight overview", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
  ],
  related: ["/tools/dmarc-generator", "/email-security/errors", "/email-security/setup", "/scan"],
  updated: "2026-12-01",
};

export default entry;
