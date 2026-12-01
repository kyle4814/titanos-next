import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "how-do-i-know-if-my-email-has-been-hacked",
  label: "How do I know if my email has been hacked?",
  title: "How to Tell If Your Email Has Been Hacked",
  metaDescription: "Signs a business mailbox has been taken over, how to check forwarding rules and sign-in logs in Microsoft 365 and Gmail, and the first steps to take today.",
  h1: "How do I know if my business email has been hacked?",
  intro: [
    "The clearest signs are messages in your Sent folder that you did not write, contacts telling you they received odd emails from you, sign-in alerts from places you have not been, and inbox rules or forwarding you did not create. The last one matters most for a business, because a quiet forwarding rule lets someone read your mail for weeks without ever locking you out.",
    "This page lists the signs in order of how often they show up, shows where to check each one in Microsoft 365 and Google accounts, explains how to work out which mail the intruder could see, and sets out the first hour of response. It uses the Australian Cyber Security Centre's recovery guidance and the two vendors' own documentation.",
  ],
  sections: [
    {
      h2: "The signs, from loud to quiet",
      body: [
        "The Australian Cyber Security Centre lists these indicators: you are suddenly locked out, you see emails you did not send, other people report unusual messages from your account, you see logins or locations you do not recognise, you get alerts about activity you did not do, your account logs you out unexpectedly, or settings and account details have changed without your permission.",
        "Microsoft's guidance on a compromised Microsoft 365 mailbox adds signs that suit email specifically: suspicious inbox rules, such as rules that forward mail to unknown addresses or move messages to the Junk Email or RSS Subscriptions folders; recently added external forwarding; suspicious messages in Sent Items or Deleted Items, for example a plea to send money; changes to your entry in the address book; and a fake signature you did not write.",
        "Loud signs mean the intruder wants your contacts, usually to send a fake invoice or a payment-change request. Quiet signs mean they want information. A hidden rule that moves replies about a payment into a rarely used folder is a typical way to keep you from noticing a scam in progress.",
      ],
    },
    {
      h2: "Where to look in Microsoft 365",
      body: [
        "If your email is Microsoft 365, an administrator can check mailbox forwarding with Exchange Online PowerShell by listing the ForwardingAddress and ForwardingSmtpAddress values for the mailbox, and can list all inbox rules, including hidden ones, looking for RedirectTo, ForwardTo and ForwardAsAttachmentTo values. Any value you do not recognise is a red flag.",
        "Sign-in history is in the Microsoft Entra sign-in logs, where you compare IP addresses, locations, times and success or failure. The audit log in the Microsoft Defender portal records mailbox activity from the day the problem started, and message trace shows what the account actually sent. Your Sent Items folder alone is not enough, since an intruder can delete what they sent.",
      ],
    },
    {
      h2: "Where to look in a Google account",
      body: [
        "In a Google account, open the account's Security page and review recent security events. Mark anything you did not do as not you, which starts Google's guided steps. Then open the list of devices and look for any you do not recognise. In Gmail itself, the forwarding settings show whether mail is being copied to another address, and the filters list shows rules that skip the inbox or delete messages.",
        "For Google Workspace, an administrator can also search user log events. Google's own help page for a compromised account walks through each step, including turning on 2-Step Verification afterwards.",
      ],
    },
    {
      h2: "Working out what the intruder could read",
      body: [
        "Hacked mail is not just an IT problem. Under the Privacy Act 1988, unauthorised access to personal information you hold, where serious harm is likely, is an eligible data breach. That means you need to know which messages sat in the mailbox: client emails with identity documents, health notes, tax file numbers, bank details and attachments of customer lists. Our page on [what is a notifiable data breach](/questions/what-is-a-notifiable-data-breach) sets out the test, and the 30-day assessment starts when you become aware of the grounds to suspect it.",
        "Record the date you first noticed, the date the first suspicious sign-in occurred in the log, and everything the account could open. A mailbox with years of history is a much larger exposure than a freshly created one.",
      ],
    },
  ],
  checklistHeading: "The first hour",
  checklist: [
    "Change the password from a device you trust, and do not email the new one to anyone.",
    "Sign out all sessions and revoke tokens, because a password reset alone may not end an active session.",
    "Remove any forwarding address and any inbox rule you did not create.",
    "Review multi-factor methods and registered devices, and delete any you do not recognise.",
    "Turn on multi-factor authentication if it was not on, preferring an authenticator app or passkey to SMS.",
    "Check the sign-in log and note the first unfamiliar sign-in date and location.",
    "Warn your contacts, by phone or another channel, that mail from you may be fake and not to act on payment changes.",
    "Call your bank straight away if any payment was redirected.",
    "Start your breach assessment notes and report to ReportCyber on cyber.gov.au.",
    "Look for the same weakness in other accounts, because people reuse passwords.",
  ],
  faqs: [
    {
      q: "Can my email be hacked without me noticing?",
      a: "Yes. A forwarding rule or an app with delegated access can read mail with no visible change. Check forwarding, inbox rules, connected apps and sign-in history on a schedule, and do not rely on noticing odd behaviour.",
    },
    {
      q: "Is a password change enough?",
      a: "Not on its own. Remove the forwarding and rules, revoke active sessions, delete unknown devices and multi-factor methods, and review app consents. Otherwise the intruder keeps whichever route they set up.",
    },
    {
      q: "Do I have to report a hacked mailbox to anyone?",
      a: "You can report to the Australian Cyber Security Centre at any time. Whether you must notify the OAIC and affected people depends on whether personal information was accessed and whether serious harm is likely. Assess promptly and keep notes.",
    },
    {
      q: "Where can I get help with the stress of this?",
      a: "IDCARE is a national identity and cyber support service named in ACSC guidance, and the ACSC hotline on 1300 CYBER1 (1300 292 371) is open every day, all day.",
    },
  ],
  sources: [
    { label: "Australian Cyber Security Centre: Recover from hacking", url: "https://www.cyber.gov.au/guidance/recover-from-hacking" },
    { label: "Microsoft Learn: Responding to a compromised email account in Microsoft 365", url: "https://learn.microsoft.com/en-us/defender-office-365/responding-to-a-compromised-email-account" },
    { label: "Google Account Help: Secure a hacked or compromised Google Account", url: "https://support.google.com/accounts/answer/6294825" },
    { label: "Google Gmail Help: Automatically forward Gmail messages to another account", url: "https://support.google.com/mail/answer/10957" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/questions/what-is-a-notifiable-data-breach", "/data-breach/email-sent-to-the-wrong-person", "/essential-eight/controls/multi-factor-authentication", "/scan", "/privacy-care", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
