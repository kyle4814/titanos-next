import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "marketing-subdomain-vs-main-domain-for-bulk-email",
  label: "Marketing subdomain or main domain for bulk email",
  title: "Marketing Subdomain vs Main Domain for Bulk Email",
  metaDescription: "Sending newsletters from a subdomain keeps their reputation apart from your everyday mail. See how DMARC treats each choice and which one suits your business.",
  h1: "Marketing subdomain or main domain: where should bulk email come from?",
  intro: [
    "Most businesses sending regular newsletters or promotions are better off using a subdomain such as news.example.com.au, with its own SPF, DKIM and DMARC setup. It keeps the sending reputation of bulk mail apart from the day-to-day mail your staff send, and it limits the fallout if a campaign goes badly. Very small senders can stay on the main domain if they keep it properly authenticated.",
    "This page compares the two options, explains how DMARC and the Spam Act apply to each and gives a pick by business type. General information, not legal advice. Mailbox providers set their own rules, so neither choice decides inbox placement.",
  ],
  sections: [
    {
      h2: "How DMARC treats a subdomain",
      body: [
        "RFC 7489 builds on the idea of an organisational domain. If a subdomain has no DMARC record of its own, a receiver falls back to the record on the organisational domain. That record can carry a separate sp tag that sets the policy for subdomains. A subdomain can also publish its own record, which then takes precedence.",
        "Alignment follows the same logic. Under the default relaxed setting, a message sent from news.example.com.au can align with a signature or SPF domain of example.com.au, because they share an organisational domain. Strict alignment would require an exact match. See [the sp tag](/email-security/errors/dmarc-subdomain-policy-sp-tag) for how to set it deliberately.",
      ],
    },
    {
      h2: "The two options side by side",
      body: ["The reputation points describe common practice among mailbox providers, which do not publish their scoring."],
      table: {
        caption: "Bulk email from a subdomain compared with the main domain",
        head: ["Question", "Marketing subdomain", "Main domain"],
        rows: [
          ["Reputation", "Builds its own history, so a poor campaign does not directly drag down staff mail.", "Shared with every message staff send, so one bad campaign affects all of it."],
          ["DMARC policy", "Can have its own record, so you can step it to reject at its own pace.", "One record covers all senders, so every tool must be aligned before you raise it."],
          ["Set-up work", "A new set of DNS records and a new sending identity to authenticate.", "No new records, but the existing ones must include the bulk sender."],
          ["Recognition by recipients", "Looks slightly different from your usual address.", "Matches the address people know."],
          ["New domain warm-up", "A new subdomain starts without history, so volume should grow gradually.", "Already has a history, good or bad."],
          ["Risk if the platform is compromised", "Limited to the subdomain's identity.", "Can affect the main domain's identity."],
          ["Spam Act duties", "Same as the main domain.", "Same as the subdomain."],
        ],
      },
    },
    {
      h2: "The law does not change with the address",
      body: [
        "The Spam Act 2003 applies to commercial electronic messages whatever domain sends them. You need consent, accurate sender identification and a working unsubscribe facility that is honoured within five working days. A subdomain does not make any of those optional. Read [express and inferred consent](/spam-act/express-vs-inferred-consent) and [sender identification](/spam-act/sender-identification-requirements) before the first campaign.",
        "ACMA enforces the Act. Its guidance for businesses sets out what a compliant message looks like. Authentication records help your mail get delivered, but they are not a defence to a missing unsubscribe link.",
      ],
    },
    {
      h2: "Pick by business type",
      body: ["Send volume and the number of tools matter more than the size of the business."],
      bullets: [
        "A business sending a monthly newsletter to a short list: either option can work. Use the main domain only if the platform signs with your own DKIM key and your DMARC reports are clean.",
        "A retailer or club sending frequent promotions: use a subdomain, so promotions and order confirmations do not share reputation.",
        "A business using several platforms for different purposes: give each purpose its own subdomain, for example one for marketing and one for billing.",
        "A business with a poor sending history on the main domain: a subdomain is a way to restart, but with low volume at first.",
        "A business that has never authenticated its domain: fix SPF, DKIM and DMARC on the main domain first, whichever you then choose.",
      ],
    },
  ],
  checklistHeading: "Setting up a marketing subdomain",
  checklist: [
    "Choose a plain subdomain name such as news or updates, and avoid anything that looks like a lookalike.",
    "Add the subdomain in your email platform and publish the SPF and DKIM records it provides.",
    "Publish a DMARC record on the subdomain or confirm the sp tag on the main domain suits it.",
    "Set a rua address and read the reports for the subdomain separately.",
    "Make sure the From name and address identify your business clearly.",
    "Include a working unsubscribe link and a postal or contact address in every message.",
    "Start with your most engaged contacts and increase volume gradually.",
    "Remove addresses that unsubscribe or bounce, and honour opt-outs within five working days.",
  ],
  faqs: [
    {
      q: "Does a subdomain stop my main domain being blocked?",
      a: "It reduces the chance that bulk mail problems spill over, but it is no promise. Mailbox providers can still treat related domains with suspicion.",
    },
    {
      q: "Do I need a separate DMARC record for the subdomain?",
      a: "Not always. Without one, receivers use the sp tag or the main record. A separate record gives you finer control.",
    },
    {
      q: "Can I send marketing mail through staff mailboxes instead?",
      a: "It is not suitable at scale. Your mailbox platform has sending limits, and bulk sending from it risks your everyday mail.",
    },
    {
      q: "Does this apply to SMS and other messages?",
      a: "The Spam Act covers email, SMS and some other electronic messages. See [SMS marketing](/spam-act/sms-marketing-and-the-spam-act).",
    },
  ],
  sources: [
    { label: "RFC 7489: DMARC (organisational domain, sp tag and alignment)", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "Spam Act 2003 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA: Avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "RFC 6376: DKIM Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
  ],
  related: ["/email-security/errors/dmarc-subdomain-policy-sp-tag", "/spam-act/express-vs-inferred-consent", "/spam-act/unsubscribe-requirements-five-working-days", "/scan", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
