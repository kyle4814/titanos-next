import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-reports-from-unknown-senders-what-to-do",
  label: "Unknown senders in DMARC reports",
  title: "Unknown Senders in DMARC Reports: How to Triage Them",
  metaDescription: "What to do when a DMARC aggregate report lists sending sources you do not recognise, how to tell a forgotten tool from a spoofer and what to do first.",
  h1: "Unknown senders in DMARC reports: what to do about them",
  intro: [
    "Opening a DMARC aggregate report for the first time often shows addresses you cannot place. Most are one of three things: a service your own staff set up and forgot, a forwarder or mailing list passing real mail along, or someone sending mail that pretends to be your domain. The report cannot tell you which, so the work is to identify each source before you decide.",
    "Do not enforce a policy until the unknown sources are accounted for. This page gives a calm triage routine, explains what the report fields mean using RFC 7489, and shows what to do with each outcome.",
  ],
  sections: [
    {
      h2: "What a report row tells you",
      body: [
        "An aggregate report, defined in section 7.2 of RFC 7489, groups messages by the sending server address. For each group you get a message count, the policy the receiver applied, and the SPF and DKIM results, including whether each one aligned with your From domain. The row does not include message content or recipients.",
        "That is enough to start. A source with a high count and passing DKIM is probably a real tool. A source with a small count, failing both checks, and an address in a region where you have no customers deserves a closer look. Our guide to [reading aggregate reports](/email-security/errors/reading-dmarc-aggregate-reports) walks through the file layout in more detail.",
      ],
    },
    {
      h2: "Work out who owns the address",
      body: [
        "Run a reverse DNS lookup on the sending address and an ownership lookup on the network block. The result often names a provider such as a marketing platform, a web host or a cloud server. Then ask the obvious question inside the business: does anyone use that product? Check accounting software, the booking system, the website contact form, the CRM and any printer or scanner that emails documents.",
        "Look at the DKIM signing domain too. If a message is signed by a platform's own domain but not yours, the tool is probably legitimate and simply not set up for your domain. That is a fix on your side: complete the platform's domain authentication so it signs with a key at your domain.",
      ],
    },
    {
      h2: "Sort each source into a bucket",
      body: [
        "Known and legitimate: make it pass alignment through SPF or DKIM, then leave it. Forwarders and lists: expect some SPF failures, because forwarding changes the sending address, and rely on DKIM where possible, as covered in our page on [DKIM after forwarding](/email-security/errors/dkim-fails-after-forwarding-and-mailing-lists). Unknown and failing: treat as unauthorised for now and keep watching.",
        "Unauthorised sources are exactly what a reject policy is designed to stop, so their presence is not a reason to panic. It is a reason to finish the legitimate senders first so that enforcement blocks only the strangers. If a spoofing campaign is hitting your customers, you can also report it through Scamwatch, and ASD publishes advice on fake emails.",
      ],
    },
    {
      h2: "What not to do",
      body: [
        "Do not add an unknown address to your SPF record just to make the report clean. That authorises whoever controls that server to send as you. Do not delete a source because the count is low, either: one invoicing run a quarter can look tiny and still matter. Keep a short register of each source, who owns it, and the date it was confirmed, and review it whenever the business adopts a new tool.",
      ],
    },
  ],
  checklistHeading: "Triage the sources in a DMARC report",
  checklist: [
    "Export the sources from the report into a simple list with counts and results.",
    "Run a reverse DNS lookup on each address and note the owner.",
    "Ask staff and your IT provider which tools send mail as your domain.",
    "Check the DKIM signing domain on each row.",
    "Mark each source as known, forwarder, or unknown.",
    "Complete domain authentication for each known tool that is not aligned.",
    "Leave unknown failing sources out of SPF and watch them for several weeks.",
    "Record each confirmed sender in a register with a date.",
    "Move toward enforcement only after the register matches the reports.",
    "Report persistent spoofing of your brand to Scamwatch or your IT provider.",
  ],
  faqs: [
    { q: "Does an unknown source mean I have been hacked?", a: "Not by itself. Most unknown rows are forgotten tools or forwarders. Spoofing a domain does not require access to your systems." },
    { q: "Can the report tell me who the recipient was?", a: "No. RFC 7489 aggregate reports carry counts and authentication results by sending address, not message content or recipients." },
    { q: "Should I block the unknown address?", a: "Blocking by address is rarely practical. The effective control is a DMARC policy of quarantine or reject once your real senders pass." },
    { q: "How long should I watch before deciding?", a: "Long enough to cover a full business cycle, including monthly and quarterly sends. A few weeks is a sensible minimum." },
  ],
  sources: [
    { label: "RFC 7489, DMARC, section 7.2 aggregate reports", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "Scamwatch, protect your small business from invoice email scams", url: "https://www.scamwatch.gov.au/about-us/news-and-alerts/protect-your-small-business-from-invoice-email-scams" },
  ],
  related: ["/email-security/errors/reading-dmarc-aggregate-reports", "/email-security/errors/dkim-fails-after-forwarding-and-mailing-lists", "/email-security/errors/dmarc-p-none-to-quarantine-to-reject", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
