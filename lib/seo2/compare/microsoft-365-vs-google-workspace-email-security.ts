import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "microsoft-365-vs-google-workspace-email-security",
  label: "Microsoft 365 or Google Workspace email security",
  title: "Microsoft 365 vs Google Workspace Email Security",
  metaDescription: "Both platforms filter spam and phishing and support SPF, DKIM and DMARC, but plan tiers and admin work differ. Compare the built-in controls and what you set.",
  h1: "Microsoft 365 or Google Workspace: which has better built-in email security?",
  intro: [
    "Both platforms filter spam and phishing out of the box and both support SPF, DKIM and DMARC. Neither switches on every protection for you. The honest answer is that the safer platform is the one whose controls your team has actually configured, and the differences that matter are which features sit in which plan and how much admin work each needs.",
    "This page compares the built-in controls, points to each vendor's own documentation and gives a pick by business type. Plans and features change, so confirm details on the vendor pages before you buy. General information, not a product endorsement.",
  ],
  sections: [
    {
      h2: "What both platforms give you",
      body: [
        "Each platform filters inbound mail for spam, malware and phishing, checks inbound SPF, DKIM and DMARC results, and lets an administrator publish the matching records for outbound mail. Each supports multi-factor authentication for sign-in. In both, much of the strength comes from settings an administrator must review, not from the default state.",
        "That matters for the law as well. Australian Privacy Principle 11 requires reasonable steps to protect personal information, and email is where most of it moves. A platform that is available but not configured is hard to defend as a reasonable step.",
      ],
    },
    {
      h2: "Built-in controls side by side",
      body: ["The table is limited to what the vendors document in general terms. Check your own plan for the specifics."],
      table: {
        caption: "Built-in email security controls compared",
        head: ["Area", "Microsoft 365", "Google Workspace"],
        rows: [
          ["Baseline filtering", "Exchange Online Protection filters inbound mail for plans that include Exchange Online.", "Gmail filtering is part of the service on every plan."],
          ["Advanced phishing and attachment protection", "Defender for Office 365 adds safer links and attachment checks. It is a separate plan or an add-on depending on your licence.", "Advanced protections are documented as admin settings in the Admin console, with some depending on edition."],
          ["Sending authentication", "You publish SPF yourself and turn on DKIM signing per domain in the Defender portal.", "You publish SPF yourself and generate a DKIM key in the Admin console, then publish it."],
          ["DMARC", "You publish the record. Microsoft documents how its inbound handling treats a sender's policy.", "You publish the record. Google's sender guidelines set requirements for bulk senders."],
          ["Admin console", "Several portals, which suit larger teams and can overwhelm a small one.", "One Admin console, which is simpler to learn."],
          ["Where it fits best", "Businesses already using Windows, Office apps and Entra sign-in.", "Businesses that work mostly in a browser with Docs and Drive."],
        ],
      },
    },
    {
      h2: "What neither does for you",
      body: [
        "Neither platform publishes your DNS records. Neither stops a lookalike domain, a compromised supplier account or a staff member who is persuaded to pay a fake invoice. Neither sets a DMARC policy beyond none unless you do it. Those gaps are the same on both sides, which is why the choice between them is smaller than the quality of the set-up on either.",
        "ASD's email hardening advice describes controls an organisation should apply on top of its provider's defaults, including authentication records and attention to how mail is routed.",
      ],
    },
    {
      h2: "Pick by business type",
      body: ["These are leanings, not rules."],
      bullets: [
        "A small office already on Windows and Office apps: Microsoft 365, with Defender features checked against the licence you hold.",
        "A small team that lives in a browser and wants one admin screen: Google Workspace.",
        "A business with no technical staff: whichever platform your support person already knows, because a familiar console gets configured.",
        "A business that must show controls to an insurer or a client: either, provided you can export settings and show them. Our [cyber insurance pages](/cyber-insurance) cover what insurers ask.",
        "Any business sending bulk mail: whichever platform, check the vendor's sender requirements first.",
      ],
    },
  ],
  checklistHeading: "Configuring either platform",
  checklist: [
    "Confirm which security features your current plan includes, using the vendor's own plan page.",
    "Turn on multi-factor authentication for every account, starting with administrators.",
    "Publish a single SPF record that covers the platform and your other senders.",
    "Enable DKIM signing for each domain and publish the key.",
    "Publish DMARC at p=none with a reporting address, then work towards reject.",
    "Review inbound anti-phishing and attachment settings and write down what you chose.",
    "Remove old accounts and unused mailboxes.",
    "Review the settings again each quarter and after any plan change.",
  ],
  faqs: [
    {
      q: "Which platform is more secure?",
      a: "Neither wins in general. The result depends on the plan, the settings applied and how closely the admin console is watched.",
    },
    {
      q: "Do I need an add-on on top of either?",
      a: "Not always. For many small businesses, correct set-up of the built-in controls comes first. See [gateway or built-in protection](/compare/email-security-gateway-vs-built-in-protection).",
    },
    {
      q: "Can I check my domain without logging into the admin console?",
      a: "Yes. The [free scan](/scan) reads your public DNS and shows your SPF, DKIM and DMARC status from outside.",
    },
    {
      q: "Is switching platform worth it for security alone?",
      a: "Rarely. Migration has its own risks. Fix the configuration on the platform you already use first.",
    },
  ],
  sources: [
    { label: "ASD: Email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "OAIC: APP 11, security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
    { label: "Microsoft Learn: Microsoft Defender for Office 365 overview (vendor documentation)", url: "https://learn.microsoft.com/en-us/defender-office-365/mdo-about" },
    { label: "Google: Email sender guidelines (vendor documentation)", url: "https://support.google.com/a/answer/81126" },
  ],
  related: ["/email-security/senders/microsoft-365-third-party-senders", "/email-security/senders/google-workspace-third-party-senders", "/compare/email-security-gateway-vs-built-in-protection", "/scan", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
