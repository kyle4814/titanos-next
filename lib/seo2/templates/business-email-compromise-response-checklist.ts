import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "business-email-compromise-response-checklist",
  label: "Business email compromise response checklist",
  title: "Business Email Compromise Response Checklist",
  metaDescription: "A business email compromise response checklist for Australian small business: contain the account, protect payments, report to ReportCyber, check breach duties.",
  h1: "A business email compromise response checklist for the first day",
  intro: [
    "Business email compromise is when someone takes over, or convincingly imitates, a business mailbox to redirect payments or steal information. The first hours decide how much can be recovered, so this checklist puts containment first, then the money, then reporting.",
    "It is a starting structure for your own checklist, general information and not legal advice. Print it and keep a copy somewhere that does not depend on the mailbox you may have lost.",
  ],
  sections: [
    {
      h2: "When this checklist applies",
      body: [
        "Use it when a mailbox is accessed by someone else, when a payment was sent to details later found to be false, or when customers or suppliers receive messages that appear to come from you but did not. The two cases need different first steps: a taken-over mailbox needs containment, while an imitation needs the spoofed domain steps.",
        "Decide in advance who leads. In a small business that is usually the owner, with a named IT contact. Write both names and phone numbers at the top of the page.",
      ],
    },
    {
      h2: "Section by section structure",
      body: [
        "Arrange the checklist in the order things should happen.",
      ],
      bullets: [
        "Contain: reset the password from a clean device, sign out all sessions and turn on multi-factor authentication.",
        "Inspect: check for forwarding rules, new delegates, connected apps and sent items that the user did not write.",
        "Protect money: phone your bank at once about any suspect payment, using a number from the bank's website or a card, not from the email.",
        "Preserve: keep the suspicious messages and sign in logs, and avoid deleting evidence.",
        "Warn: tell the people who may have received messages from the account.",
        "Report: ReportCyber, and the police or bank as directed through that process.",
        "Assess: whether personal information was accessed, and what that means for notification.",
      ],
    },
    {
      h2: "Reporting and notification",
      body: [
        "ASD's ReportCyber service is the national channel for reporting cyber crime, including business email compromise. Report as soon as you have the basic facts, since early reporting gives agencies the best chance of acting on payment details.",
        "Separately, the Notifiable Data Breaches scheme in Part IIIC of the Privacy Act 1988 applies to entities covered by the Act. It requires an assessment of any suspected eligible data breach, and notification where there is likely serious harm. The OAIC publishes guidance on the assessment. Many small businesses are outside the Act, so check whether you are covered.",
      ],
    },
    {
      h2: "Mistakes that make a copied checklist fail",
      body: [
        "The biggest failure is resetting the password and stopping. Attackers commonly leave a forwarding rule or a connected app, so access continues after the reset. Inspect the mailbox settings every time.",
        "The second is calling a number from the fraudulent email. Always use contact details you already trust.",
        "The third is silence. Staff and suppliers who do not hear about the compromise keep acting on false instructions. Warn them through another channel such as the phone.",
        "Finally, the checklist is useless if it is stored only in the compromised mailbox. Keep a paper or offline copy.",
      ],
    },
  ],
  checklistHeading: "First day response steps",
  checklist: [
    "Write down the time you noticed, who noticed and what looked wrong.",
    "Reset the password from a device you trust and sign out all active sessions.",
    "Turn on multi-factor authentication for the account if it was off.",
    "Check forwarding rules, delegates, connected apps and recovery details, and remove anything unfamiliar.",
    "Phone your bank about any payment sent to changed details, using a number you already trust.",
    "Save copies of the suspicious messages and the sign in history before changing anything else.",
    "Warn customers, suppliers and staff by phone or another channel not using the affected mailbox.",
    "Lodge a report with ReportCyber and record the reference number.",
    "Assess whether personal information was accessed and follow your notifiable data breach checklist.",
    "Run a short review after a week and record what to change.",
  ],
  faqs: [
    {
      q: "Where do I report business email compromise in Australia?",
      a: "Report through ASD's ReportCyber service at cyber.gov.au. Include the dates, the amounts and the account details involved, and keep the reference number it gives you.",
    },
    {
      q: "Can we get the money back?",
      a: "Sometimes, which is why calling your bank immediately matters. Recovery is not certain, and the sooner the bank is told the better the chance of freezing funds.",
    },
    {
      q: "Do we have to notify the OAIC?",
      a: "Only if the Privacy Act applies to you and the incident is an eligible data breach, meaning likely serious harm from access to personal information. Do an assessment and record your reasoning either way.",
    },
    {
      q: "Is multi-factor authentication enough to prevent this?",
      a: "It stops many takeovers, but not all, and it does not stop imitation. Combine it with payment verification and email authentication.",
    },
  ],
  sources: [
    { label: "ASD: Report cyber crime and incidents, ReportCyber (cyber.gov.au)", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "OAIC: Notifiable Data Breaches scheme (oaic.gov.au)", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Privacy Act 1988, Part IIIC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD: Securing accounts and identities, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities" },
  ],
  related: ["/templates/incident-response-plan-template", "/templates/ndb-notification-checklist", "/templates/supplier-payment-change-verification-procedure-template", "/templates/password-and-mfa-policy-template", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
