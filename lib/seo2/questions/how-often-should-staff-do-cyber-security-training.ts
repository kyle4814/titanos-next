import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "how-often-should-staff-do-cyber-security-training",
  label: "How often should staff do cyber training?",
  title: "How Often Should Staff Do Cyber Security Training?",
  metaDescription: "Do it when staff start, then on a regular cycle with short reminders between. What ASD and the OAIC say, and how to pick a rhythm you will keep.",
  h1: "How often should staff do cyber security training?",
  intro: [
    "Train every new starter in their first days, then repeat a refresher on a regular cycle, with short reminders between. Many businesses choose once a year for the full session, but the number is a judgement, not a rule. The guidance we cite from the Australian Signals Directorate (ASD) and the Office of the Australian Information Commissioner (OAIC) treats staff training as a reasonable step without setting one interval for every business.",
    "So the better question is what rhythm you can keep up and what triggers an extra session. This page explains what the two agencies say, what a sensible schedule looks like and how to record the training so you can show it happened.",
  ],
  sections: [
    {
      h2: "What ASD and the OAIC say",
      body: [
        "ASD's small business guidance treats staff awareness as a core part of protecting a business, particularly against phishing and scams. The OAIC's guide to securing personal information lists training as one of the steps an organisation should consider when it takes reasonable steps under Australian Privacy Principle 11, and says training should suit the role and be kept current.",
        "Neither source in this list gives a fixed number of months that applies to every small business. If a contract, insurer or regulator names an interval, that document sets the minimum for you, so read the clause before you plan.",
      ],
    },
    {
      h2: "A rhythm that works for a small team",
      body: [
        "A simple pattern has three layers. The first is induction training for each new starter, done before they have wide access, covering passwords, multi-factor authentication, phishing and how to report something odd. The second is a fuller refresher on a regular cycle, commonly yearly. The third is short, frequent prompts, such as a monthly note or a five-minute example of a real scam.",
        "Frequent small doses tend to stick better than one long session, because people forget content they do not use. The aim is that staff know what to do on the day a suspicious message arrives.",
      ],
    },
    {
      h2: "Triggers for extra training",
      body: [
        "Some events justify training outside the cycle, and you should write them into your plan.",
      ],
      bullets: [
        "A near miss or a real incident, such as a staff member who clicked a phishing link.",
        "A new tool or process, for example a new payment platform or sign-in method.",
        "A change in role, such as someone taking on finance duties or administrator rights.",
        "A new scam pattern reported by Scamwatch or ASD that affects your kind of business.",
        "A change in rules, such as a new customer contract or a legal change that alters duties.",
      ],
    },
    {
      h2: "What to cover by role",
      body: [
        "Everyone needs the basics: spotting phishing, using multi-factor authentication, handling personal information carefully and reporting incidents quickly. People who pay invoices need extra on payment redirection fraud and verifying bank detail changes by a known phone number. Administrators need training on safe use of privileged accounts. Managers need to know the incident plan and who decides about notifying customers.",
        "Our [staff cyber security training checklist](/templates/staff-cyber-security-training-checklist) lays out topics by role, and the insurance angle is covered in [the staff training requirement for cyber insurance](/cyber-insurance/staff-security-awareness-training-requirement).",
      ],
    },
    {
      h2: "Keep a record",
      body: [
        "Record who was trained, when, on what and how they were tested. If the Privacy Act covers you, those records are evidence of reasonable steps. If an insurer or customer asks, you can answer from the record rather than from memory. This is general information, not legal advice.",
      ],
    },
  ],
  checklistHeading: "Checklist for a training schedule",
  checklist: [
    "Check contracts and insurance for any stated training interval and note it.",
    "Train each new starter in their first week, before wide access is granted.",
    "Choose a yearly date for the full refresher and put it in the calendar.",
    "Plan a short monthly reminder using a real or realistic example.",
    "Add role-specific modules for finance, administrators and managers.",
    "Run a simulated phishing exercise if you have a tool, and use it to teach rather than to blame.",
    "Write down the triggers for extra sessions, such as an incident or a new system.",
    "Make reporting easy: one named mailbox or contact that staff can use without fear.",
    "Keep a training record with names, dates, topics and results.",
    "Review the content each year against current scams and your own incidents.",
  ],
  faqs: [
    {
      q: "Is yearly training enough?",
      a: "It is a common baseline, but the guidance we cite sets no single interval. Short reminders between sessions help knowledge last.",
    },
    {
      q: "Do casual and part-time staff need training?",
      a: "Yes, if they use your systems or handle your data. Treat them the same as full-time staff for the basics.",
    },
    {
      q: "Does training satisfy the Privacy Act?",
      a: "It is one of the steps the OAIC lists for reasonable steps. It does not on its own meet the whole of APP 11.",
    },
    {
      q: "Should the owner be trained too?",
      a: "Yes. Owners and managers are frequent targets because they hold wide access and can approve payments.",
    },
  ],
  sources: [
    { label: "ASD: small business cyber security guidance (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
    { label: "OAIC: guide to securing personal information", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/guide-to-securing-personal-information" },
    { label: "Scamwatch (scamwatch.gov.au)", url: "https://www.scamwatch.gov.au/" },
  ],
  related: ["/templates/staff-cyber-security-training-checklist", "/cyber-insurance/staff-security-awareness-training-requirement", "/guides/invoice-fraud-email-scams-australia", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
