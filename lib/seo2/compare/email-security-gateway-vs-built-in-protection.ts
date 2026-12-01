import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "email-security-gateway-vs-built-in-protection",
  label: "Email security gateway or built-in protection",
  title: "Email Security Gateway vs Built-In Protection",
  metaDescription: "A third-party gateway filters mail before it reaches your platform, while built-in protection is already in your mailbox plan. See when an add-on is worth it.",
  h1: "Email security gateway or built-in protection: when is an add-on worth it?",
  intro: [
    "For most small businesses, correctly configured built-in protection from the mailbox provider comes first, and a gateway is an extra layer to add when a specific need justifies it. A gateway earns its place when you need controls your plan lacks, such as archiving, extra reporting or filtering policy that differs from your platform's. It does not earn it as a substitute for publishing SPF, DKIM and DMARC.",
    "This page compares the two, explains the rule behind each difference and gives a pick by business type. It names no products. General information, not a vendor recommendation.",
  ],
  sections: [
    {
      h2: "How each one sits in the mail path",
      body: [
        "A gateway sits in front of your mail platform. You change your domain's MX records so inbound mail goes to the gateway first, and the gateway passes clean mail on. Built-in protection runs inside the platform after the mail arrives from the internet and needs no change to MX records.",
        "That routing is the main practical difference. A gateway adds a hop, a vendor and a set of records to keep right. Built-in protection adds none of those, but it limits you to what the platform offers.",
      ],
    },
    {
      h2: "Side by side",
      body: ["Features vary widely by product, so treat the table as a set of questions to ask, not a verdict."],
      table: {
        caption: "Email security gateway compared with built-in protection",
        head: ["Question", "Gateway add-on", "Built-in protection"],
        rows: [
          ["Where it filters", "Before mail reaches your platform.", "Inside your platform's own filtering."],
          ["Set-up", "MX change, plus allow-listing the gateway at the platform.", "Admin settings in the platform you already use."],
          ["Cost shape", "An extra subscription, usually per user.", "Included in the plan, with some features in higher tiers."],
          ["Risk if set up badly", "Attackers may deliver directly to your platform and bypass the gateway.", "Settings left on defaults give less protection than your plan allows."],
          ["Effect on SPF", "Forwarding through a gateway changes the connecting server, which affects how the receiving platform evaluates SPF.", "No change."],
          ["Added capabilities", "Often archiving, continuity during an outage, extra policy controls.", "Whatever your plan includes."],
          ["Vendor count", "Two vendors to manage.", "One."],
        ],
      },
    },
    {
      h2: "The rule behind the bypass risk",
      body: [
        "Receiving servers look up your MX records to decide where to deliver, but nothing stops a sender connecting straight to your platform's published address. If the platform still accepts mail from anywhere, the gateway can be skipped. A correct gateway set-up tells the platform to accept inbound mail only from the gateway. ASD's email hardening guidance deals with mail flow and filtering as a whole, and this is the part owners most often miss.",
        "SPF is defined in RFC 7208 around the connecting server's address. When mail passes through a gateway, the platform sees the gateway's address, so the platform has to be told to look past it or to rely on DKIM instead. This is one reason DKIM signing matters in a gateway set-up.",
      ],
    },
    {
      h2: "Pick by business type",
      body: ["Start from the problem you are trying to solve, not the product."],
      bullets: [
        "A small office with one mailbox platform and no special needs: built-in protection, configured properly.",
        "A business that must keep every message for a regulatory or contract reason: consider whether archiving is included in your plan before adding a gateway for it.",
        "A business that has already been hit by a phishing campaign that built-in filters let through: review your platform's advanced settings first, then consider a gateway if gaps remain.",
        "A business with several domains and mail systems: a gateway can give one policy point, at the price of more records to maintain.",
        "A business with no one to manage MX records: avoid adding a gateway you cannot maintain.",
      ],
    },
    {
      h2: "What a gateway does not fix",
      body: [
        "A gateway does not publish your DNS records, does not stop others spoofing your domain at other organisations and does not replace staff awareness. Those are covered by SPF, DKIM and DMARC and by training. See [SPF, DKIM and DMARC compared](/compare/spf-vs-dkim-vs-dmarc).",
      ],
    },
  ],
  checklistHeading: "Deciding and, if needed, deploying",
  checklist: [
    "Write down the specific gap you want a gateway to close.",
    "Check whether your current plan already offers that control.",
    "Review and tighten the built-in settings you already pay for.",
    "If you add a gateway, plan the MX change for a quiet period and keep the old values on record.",
    "Restrict your platform to accept inbound mail only from the gateway.",
    "Confirm SPF, DKIM and DMARC still pass for mail you send and receive.",
    "Send test messages, including one with a harmless test attachment, to confirm filtering works.",
    "Diarise a review of both layers each quarter.",
  ],
  faqs: [
    {
      q: "Does a gateway replace SPF, DKIM and DMARC?",
      a: "No. Those records protect your domain's name at other organisations. A gateway filters what comes in to you.",
    },
    {
      q: "Will a gateway slow down my email?",
      a: "It adds a processing step, which is usually small. Ask the vendor how outages are handled, since mail now depends on two services.",
    },
    {
      q: "Is built-in protection enough for a clinic or law firm?",
      a: "It may be, when fully configured, but regulated work often calls for evidence of controls. Check your obligations, including the [Privacy Act](/privacy-act), and consider an independent review.",
    },
    {
      q: "How do I know if a bypass is possible?",
      a: "Ask your IT provider whether the platform accepts inbound mail from sources other than the gateway. If the answer is yes, the gateway can be skipped.",
    },
  ],
  sources: [
    { label: "ASD: Email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "ASD: How to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "RFC 7208: Sender Policy Framework (SPF)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376: DKIM Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
  ],
  related: ["/compare/microsoft-365-vs-google-workspace-email-security", "/compare/spf-vs-dkim-vs-dmarc", "/email-security/errors/email-forwarding-breaks-spf", "/scan", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
