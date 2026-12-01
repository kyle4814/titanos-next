import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-none-vs-quarantine-vs-reject",
  label: "DMARC none, quarantine or reject",
  title: "DMARC None, Quarantine or Reject: Which Policy?",
  metaDescription: "DMARC p=none only watches, quarantine sends failing mail to spam and reject blocks it. See what each policy does and which fits your business right now.",
  h1: "DMARC none, quarantine or reject: which policy should you publish?",
  intro: [
    "Start at p=none, read the reports until every genuine sender passes, then move to quarantine and finally reject. Reject is the goal for any domain that people could be fooled by, because it is the only policy that tells receiving servers to refuse mail that pretends to be you. Staying on none forever is the most common mistake, since it records problems but stops nothing.",
    "This page sets the three policies side by side, explains the rule behind each difference and gives a pick by business type. General information, not legal advice, and no policy settles where mail lands.",
  ],
  sections: [
    {
      h2: "What the policy tag actually controls",
      body: [
        "DMARC is defined in RFC 7489. A receiving server checks whether the message passed SPF or DKIM and whether the passing domain lines up with the visible From address. If neither check passes with alignment, the server looks at the p tag in your DMARC record to learn what you want done with the message.",
        "The policy is a request to the receiver, not a command it must obey. Most large mail providers honour it, but the RFC leaves the final handling to the receiver. That is why a policy move should follow evidence from your reports, not a calendar.",
      ],
    },
    {
      h2: "The three policies side by side",
      body: ["The table assumes a domain that already has SPF and DKIM published for its real senders."],
      table: {
        caption: "DMARC policy values compared",
        head: ["Question", "p=none", "p=quarantine", "p=reject"],
        rows: [
          ["What the receiver is asked to do", "Deliver as normal and send reports.", "Treat failing mail as suspicious, usually the spam folder.", "Refuse failing mail at the gateway."],
          ["Rule behind it", "RFC 7489 calls this a monitoring mode that requests no special handling.", "The domain owner asks for failing mail to be treated with suspicion.", "The domain owner asks for failing mail to be rejected during the SMTP conversation."],
          ["Protects against spoofing", "No. Spoofed mail still lands.", "Partly. It may sit in spam, where people sometimes still open it.", "Yes, for receivers that honour the policy."],
          ["Risk to your own mail", "None.", "A forgotten sender may land in spam.", "A forgotten sender may be bounced."],
          ["Main use", "Discovery of who sends as you.", "A stepping stone while you fix stragglers.", "The finished state."],
        ],
      },
    },
    {
      h2: "Moving up without losing mail",
      body: [
        "The pct tag lets you apply a policy to a share of failing mail while you gain confidence. The sp tag sets a separate policy for subdomains, and the rua tag names where aggregate reports go. A common path is none with reports, then quarantine at a small pct, then quarantine at full pct, then reject at a small pct and finally reject.",
        "Only move when the reports show every legitimate source passing. Look for invoicing software, booking tools, a marketing platform, a website form and any older system that sends as your domain. Our guide to [moving from none to reject](/email-security/errors/dmarc-p-none-to-quarantine-to-reject) walks through the order, and [reading aggregate reports](/email-security/errors/reading-dmarc-aggregate-reports) explains what the XML is telling you.",
      ],
    },
    {
      h2: "Pick by type of business",
      body: ["These are starting points. Your own reports decide the timing."],
      bullets: [
        "A domain that sends no email at all, such as a parked or spare domain: go straight to reject, since no genuine mail exists to lose.",
        "A sole trader or small office with one mail platform and one or two other tools: expect to reach reject within a few reporting cycles once the tools are aligned.",
        "A business with many third-party senders, such as a franchise, a clinic group or a retailer using several apps: stay on none until each sender is aligned, then step up in stages.",
        "A business whose staff send from several old systems nobody can account for: use none to find them first, and fix or retire each one before quarantine.",
        "A domain used for invoices or payment requests: treat reject as the priority, because fake invoices are the scam this policy is best placed to stop.",
      ],
    },
    {
      h2: "What ASD says",
      body: [
        "ASD's guidance on fake emails and email hardening lists SPF, DKIM and DMARC together as the controls that make spoofing of your domain harder. A published record at p=none is a start, but the protective effect comes from a policy that asks receivers to act. Our [free scan](/scan) shows which policy your domain publishes today.",
      ],
    },
  ],
  checklistHeading: "Steps from none to reject",
  checklist: [
    "Check what DMARC record your domain publishes now and write down the p value.",
    "Add a rua address that reaches a mailbox or processor you will actually read.",
    "List every tool and supplier that sends mail with your domain in the From address.",
    "Publish SPF and DKIM for each genuine sender and confirm they align.",
    "Read at least a few weeks of reports before changing the policy.",
    "Move to quarantine at a low pct, then raise the pct as reports stay clean.",
    "Set the sp tag on purpose, so subdomains are not left on a weaker policy by accident.",
    "Move to reject at a low pct, then to full reject.",
    "Keep reading reports after each change and when you add a new tool.",
    "Record the date and the reason for every policy change.",
  ],
  faqs: [
    {
      q: "Will p=reject block my own genuine email?",
      a: "Only mail that fails both SPF and DKIM alignment. That is why the reports come first: they show any genuine sender that would fail before you ask receivers to refuse it.",
    },
    {
      q: "Is quarantine good enough to stop at?",
      a: "It reduces exposure but leaves failing mail in the spam folder, where people can still find it. Reject is the clearer instruction to receivers, so treat quarantine as a step.",
    },
    {
      q: "How long should I stay on p=none?",
      a: "Until the reports show every genuine sender passing. For a simple setup that can be a few weeks. For a business with many tools it can take longer.",
    },
    {
      q: "Does DMARC stop all phishing?",
      a: "No. It stops others sending as your exact domain. Lookalike domains and compromised real accounts are separate problems.",
    },
  ],
  sources: [
    { label: "RFC 7489: Domain-based Message Authentication, Reporting, and Conformance (DMARC)", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ASD: How to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "ASD: Email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
  ],
  related: ["/email-security/errors/dmarc-p-none-to-quarantine-to-reject", "/email-security/errors/reading-dmarc-aggregate-reports", "/email-security/errors/dmarc-subdomain-policy-sp-tag", "/scan", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
