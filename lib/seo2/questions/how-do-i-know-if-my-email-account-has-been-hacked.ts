import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "how-do-i-know-if-my-email-account-has-been-hacked",
  label: "How do I know if my email account has been hacked?",
  title: "How to Tell if Your Email Account Has Been Hacked",
  metaDescription: "Signs of a hacked email account include unknown sent mail, hidden forwarding rules and sign-ins from places you have not been. What to check and do first.",
  h1: "How do I know if my email account has been hacked?",
  intro: [
    "The clearest signs are messages in your sent folder you did not write, replies from contacts about mail you never sent, inbox rules you did not create, and sign-in alerts from places or devices you do not recognise. If you see any of these, change the password from a clean device, turn on multi-factor authentication and remove unknown rules and connected apps. Do that before you investigate further.",
    "Some attackers hide. They delete their own traces and set the mailbox to forward copies of your mail to themselves, so a quiet account is not proof of a safe one. This page lists what to check and what to do first, for a business mailbox.",
  ],
  sections: [
    {
      h2: "Signs worth checking",
      body: [
        "Look first at the sent and deleted folders for messages you do not recognise. Then check inbox rules, which attackers use to move replies out of sight or to forward mail elsewhere. In most mail systems the rules and forwarding settings are in the account's settings pages.",
        "Next look at the account's sign-in history and the list of devices and connected apps. Entries from unfamiliar countries, times you were asleep, or apps you never approved are warning signs. Other hints include a password that no longer works, contacts receiving odd links from you, and security alerts about changed recovery details.",
      ],
    },
    {
      h2: "What to do in the first hour",
      body: [
        "Use a device you trust and have not used for the affected account. Change the password to a long unique one, then sign out all other sessions. Turn on multi-factor authentication, preferably with an app or security key rather than text messages. Check recovery email addresses and phone numbers, because attackers add their own so they can get back in.",
        "Delete forwarding rules and unknown connected apps. If the same password was used elsewhere, change it on those accounts as well, starting with banking, your domain registrar and your accounting software. Tell your colleagues, because a hijacked mailbox is often used to send convincing requests to people who know you.",
      ],
    },
    {
      h2: "When it becomes a business problem",
      body: [
        "If the mailbox held personal information and someone outside the business could have seen it, you may have a data breach to assess under the Notifiable Data Breaches scheme. The assessment turns on whether the access is likely to result in serious harm. The OAIC sets out the steps, and our page on [what a notifiable data breach is](/questions/what-is-a-notifiable-data-breach) summarises them. Keep notes of what you found and when, because a record of the timeline helps you and any adviser.",
        "If money was requested or sent, contact your bank at once and report through ReportCyber. This type of fraud is covered under [business email compromise](/questions/what-is-business-email-compromise).",
      ],
    },
    {
      h2: "Hacked or spoofed?",
      body: [
        "A spoofed message only looks like it came from you. A hacked account sends real mail from your real mailbox, and you will find the evidence in the sent folder and sign-in history. The fixes differ, because spoofing is handled with SPF, DKIM and DMARC and hacking with password and multi-factor changes. See [how to stop someone spoofing your address](/questions/how-do-i-stop-someone-spoofing-my-email-address).",
        "If you cannot regain access, contact your email provider's support through its official site and, for a business domain, your IT provider or host. Do not use contact details from a message you received after the incident, since attackers sometimes pose as support to finish the takeover.",
      ],
    },
  ],
  checklistHeading: "Hacked mailbox checklist",
  checklist: [
    "Check the sent and deleted folders for mail you did not write.",
    "Review inbox rules and forwarding settings and remove any you did not set.",
    "Review sign-in history and signed-in devices for anything unfamiliar.",
    "Change the password from a trusted device and sign out all sessions.",
    "Turn on multi-factor authentication, using an app or security key.",
    "Check recovery email and phone details and remove any you do not recognise.",
    "Remove connected apps you did not approve.",
    "Change reused passwords on other important accounts.",
    "Warn colleagues and key contacts about any odd mail sent from the account.",
    "Report to ReportCyber and your bank if money or personal information is involved.",
  ],
  faqs: [
    {
      q: "Can someone read my email without me noticing?",
      a: "Yes. Forwarding rules and app access let an attacker read mail without sending anything. Checking rules, connected apps and sign-in history is the only reliable way to find it.",
    },
    {
      q: "Is a strange email from my own address proof I was hacked?",
      a: "Not on its own. It may be a spoof that never touched your account. Check the sent folder and sign-in history to tell which it is.",
    },
    {
      q: "Do I need to tell the OAIC?",
      a: "Only if the breach is eligible under the Notifiable Data Breaches scheme, meaning personal information was accessed and serious harm is likely. Assess it promptly and record the outcome.",
    },
    {
      q: "Should I delete the account?",
      a: "Usually not. Securing it and clearing the attacker's access is better, since deleting can destroy evidence and cut you off from services tied to that address.",
    },
  ],
  sources: [
    { label: "ReportCyber (cyber.gov.au)", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "OAIC: Notifiable Data Breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Privacy Act 1988, Part IIIC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Scamwatch (ACCC)", url: "https://www.scamwatch.gov.au/" },
  ],
  related: ["/questions/how-do-i-know-if-my-email-has-been-hacked", "/questions/what-is-a-notifiable-data-breach", "/questions/what-is-business-email-compromise", "/questions/how-do-i-stop-someone-spoofing-my-email-address", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
