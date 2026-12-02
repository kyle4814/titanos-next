import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "free-vs-paid-dmarc-monitoring-tools",
  label: "Free or paid DMARC monitoring tools",
  title: "Free vs Paid DMARC Monitoring Tools: How to Choose",
  metaDescription: "DMARC reports arrive as unreadable XML, so a report processor helps. Compare free and paid tools by the criteria that matter, with no vendor ranking.",
  h1: "Free or paid DMARC monitoring tools: criteria for choosing",
  intro: [
    "A free report processor is enough for a business with a handful of senders and someone willing to look at it weekly. A paid one earns its fee when you have many domains, many senders or no one with the time to read reports. This page names no vendors and takes no placement fees. It gives you the criteria, so you can judge any tool yourself.",
    "General information, not a product recommendation. Prices change, so check each vendor's own page before you decide.",
  ],
  sections: [
    {
      h2: "What a processor does for you",
      body: [
        "When you publish a DMARC record with a rua address, receiving mail systems send daily aggregate reports to it. RFC 7489 describes these as XML files listing, for each sending address, how many messages were seen and whether SPF, DKIM and alignment passed. Read raw, they are very hard to use. A processor collects them and turns them into a view of who is sending as your domain and who is failing.",
        "The reporting address can also point to a different domain from the one being reported on. The RFC requires the receiving side to publish a record that authorises this, which good processors set up with you.",
      ],
    },
    {
      h2: "Free and paid compared by criteria",
      body: ["The columns describe typical differences, not any one product. Check each claim against the tool you are considering."],
      table: {
        caption: "Free and paid DMARC monitoring tools by criterion",
        head: ["Criterion", "Typical free tool", "Typical paid tool", "Why it matters"],
        rows: [
          ["Aggregate report processing", "Usually included, often with a cap on volume or domains.", "Included, with higher or no caps.", "This is the core job."],
          ["Sender identification", "Shows source IP addresses, sometimes with names.", "Often groups sources into named services.", "Naming a sender saves you hours of guesswork."],
          ["Alerts", "Limited or none.", "Often alerts on new senders or failures.", "A new sender is the signal you most want early."],
          ["History kept", "May be short.", "Often longer.", "You need enough history to prove a sender is stable."],
          ["Multiple domains and users", "Often one domain or one user.", "Built for several.", "Matters for groups and agencies."],
          ["Support", "Community or documentation.", "Staff you can contact.", "Matters when you are stuck on a stubborn sender."],
          ["Where reports are stored", "Varies, and may be overseas.", "Varies, and may be overseas.", "Reports hold sender addresses, so read the privacy terms."],
        ],
      },
    },
    {
      h2: "Questions to put to any tool",
      body: ["These apply equally to free and paid options, and they will tell you more than a feature list."],
      bullets: [
        "Does it process aggregate reports, or only failure reports? Aggregate reports are the ones sent daily and sensibly sized.",
        "Where does it store your report data, and for how long?",
        "Can you export your data and leave without losing history?",
        "Does it explain what to change, or only show raw figures?",
        "Does the vendor earn money from the tool, from a service tied to it, or from selling your data? Ask directly.",
        "Will the tool still be useful once you reach p=reject? You will need monitoring after that to catch new senders.",
      ],
    },
    {
      h2: "Pick by business type",
      body: [
        "A sole trader with one mail platform can start with a free processor and a weekly look, then reassess after the move to reject. A growing business with several tools should consider paid sender naming and alerts, because the cost is small next to a day of someone's time. An agency or a group with many domains needs multi-domain views, and should price the paid tools against the hours it currently spends.",
        "If you would rather not read reports at all, a managed check is another route. [Titanos Monitor](/monitor) reads public records monthly. It does not process DMARC aggregate reports, so it complements a processor and does not replace one.",
      ],
    },
    {
      h2: "What the standards say",
      body: [
        "The standards do not require any tool. RFC 7489 only requires that a reporting address can accept the reports. ASD's guidance on fake emails recommends publishing DMARC but is silent on products, which is the right place for it to be. Treat vendor claims about security outcomes with the same care you would any sales claim.",
      ],
    },
  ],
  checklistHeading: "Choosing a processor in order",
  checklist: [
    "Count your domains and the tools that send as them.",
    "Decide who will read the reports and how often.",
    "Shortlist two or three tools, free and paid, without ranking them by who advertises most.",
    "Read each vendor's privacy terms on report storage and retention.",
    "Check that you can export your data.",
    "Set up the reporting address and any authorisation record the tool asks for.",
    "Run it for a month and note how many senders it could not name.",
    "Reassess at the point you move to reject, and again each year.",
  ],
  faqs: [
    {
      q: "Is a free tool safe to use?",
      a: "It depends on the vendor. Reports contain sending addresses and volumes, not message content. Read where the data is stored and who can see it before you point your records at any tool.",
    },
    {
      q: "Do I need a processor at all?",
      a: "For anything beyond a very simple setup, yes in practice. The raw XML arrives in volume and is difficult to read by hand.",
    },
    {
      q: "What about failure reports?",
      a: "RFC 7489 describes failure reports separately from aggregate reports. They can carry more detail about individual messages, and many receivers do not send them, so do not rely on them.",
    },
    {
      q: "Can you recommend a vendor?",
      a: "No. We take no payment for placement and have not ranked vendors. Use the criteria above.",
    },
  ],
  sources: [
    { label: "RFC 7489: DMARC (reporting and external destination verification)", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ASD: How to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "ASD: Email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
  related: ["/email-security/errors/reading-dmarc-aggregate-reports", "/compare/dmarc-none-vs-quarantine-vs-reject", "/monitor", "/scan", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
