import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "what-is-business-email-compromise",
  label: "What is business email compromise?",
  title: "What Is Business Email Compromise? Examples and Defences",
  metaDescription: "Business email compromise is fraud where a criminal uses a real or faked business email to redirect payments or steal data. Examples and practical defences.",
  h1: "What is business email compromise?",
  intro: [
    "Business email compromise, often shortened to BEC, is fraud in which a criminal uses a real or imitated business email account to trick someone into sending money or sensitive information. The message looks routine: an invoice with new bank details, a boss asking for gift cards, a supplier asking to update payment instructions. Because no malicious file is involved, filters often miss it, and it relies on trust rather than technology.",
    "Both the Australian Cyber Security Centre on cyber.gov.au and the ACCC's Scamwatch describe this type of scam and publish current guidance, which is where to confirm up-to-date advice and report incidents.",
  ],
  sections: [
    {
      h2: "How it usually works",
      body: [
        "There are two routes. In the first, the criminal takes over a genuine mailbox, for example through a stolen password, and reads the mail for a while. They learn who pays whom and when, then step in at the right moment with changed bank details. In the second, they never get in. They register a lookalike domain or forge your exact domain and send messages that appear to be from you or a supplier.",
        "A third variant impersonates an executive and asks an accounts or payroll officer to act quickly and keep it quiet. The pressure is part of the technique.",
      ],
    },
    {
      h2: "Examples to recognise",
      body: [
        "A tradie receives an email from a builder's usual address with a corrected invoice and a new account number. A bookkeeper gets a message from the owner asking for an urgent transfer while travelling. A staff member asks payroll to change their pay account, from a personal webmail address. A customer receives your invoice, but the account number has been swapped by someone who was sitting in your mailbox.",
        "In each case the fix is the same: confirm the change by another route before you pay. Call a number you already hold, not one in the message.",
      ],
    },
    {
      h2: "Defences that work",
      body: [
        "Turn on multi-factor authentication for every mailbox, since stolen passwords are a common way in. Publish SPF, DKIM and a DMARC policy so that mail forging your exact domain is refused. Keep a written rule that bank detail changes need a call-back, and that no single person can approve a large unusual payment alone. Train staff to look at the full sender address and domain, not only the display name.",
        "See [how to stop someone spoofing your address](/questions/how-do-i-stop-someone-spoofing-my-email-address) for the technical side and [how to tell if an account has been hacked](/questions/how-do-i-know-if-my-email-account-has-been-hacked) for the signs of takeover.",
      ],
    },
    {
      h2: "If it happens to you",
      body: [
        "Contact your bank straight away and ask for the payment to be recalled, because speed matters. Then report through ReportCyber and to Scamwatch, secure the affected mailbox, and keep copies of the messages. If personal information was exposed, assess whether the incident is notifiable under the Privacy Act. See [what a notifiable data breach is](/questions/what-is-a-notifiable-data-breach). Insurance may also respond, so check your policy and notify the insurer early.",
        "Reports to ReportCyber and Scamwatch also help authorities see patterns across many victims. Keep your own record of the dates, amounts, account numbers and message headers, because your bank, insurer and any investigator will ask for them, and they are easy to lose once the mailbox is cleaned up.",
      ],
    },
  ],
  checklistHeading: "BEC defence checklist",
  checklist: [
    "Turn on multi-factor authentication for all mailboxes.",
    "Publish SPF and DKIM and move DMARC to quarantine, then reject.",
    "Write a rule that bank detail changes need a call-back to a known number.",
    "Require two people to approve large or unusual payments.",
    "Show staff how to read the full sender address and domain.",
    "Watch for lookalike domains and unusual inbox rules.",
    "Tell customers how you will and will not ask for payment changes.",
    "Keep a one-page incident plan with your bank and insurer contacts.",
    "Report incidents to ReportCyber and Scamwatch.",
  ],
  faqs: [
    {
      q: "Is business email compromise the same as phishing?",
      a: "They overlap. Phishing often steals the password that lets a criminal in, while BEC is the fraud that follows, using the mailbox or the company's name to redirect money.",
    },
    {
      q: "Can small businesses be targeted?",
      a: "Yes. Any business that pays invoices or holds customer information can be, and small firms often lack a second approval step, which makes the request easier to push through.",
    },
    {
      q: "Can I get the money back?",
      a: "Sometimes, if your bank is told quickly enough. Recovery gets harder with every hour, so call the bank first and report afterwards.",
    },
    {
      q: "Does DMARC stop BEC?",
      a: "It stops one route, forgery of your exact domain. It does not stop lookalike domains or a genuinely hijacked mailbox, so pair it with multi-factor authentication and call-back rules.",
    },
  ],
  sources: [
    { label: "Scamwatch (ACCC): scam types and reporting", url: "https://www.scamwatch.gov.au/" },
    { label: "ReportCyber (cyber.gov.au)", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "ASD ACSC: Information Security Manual, guidelines for email", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism/cyber-security-guidelines/guidelines-email" },
    { label: "RFC 7489: DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/questions/how-do-i-stop-someone-spoofing-my-email-address", "/questions/how-do-i-know-if-my-email-account-has-been-hacked", "/questions/what-is-a-notifiable-data-breach", "/questions/what-is-dmarc-and-do-i-need-it", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
