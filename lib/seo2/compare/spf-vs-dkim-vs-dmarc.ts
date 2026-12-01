import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spf-vs-dkim-vs-dmarc",
  label: "SPF, DKIM and DMARC compared",
  title: "SPF vs DKIM vs DMARC: What Each Does and Why All Three",
  metaDescription: "SPF lists who may send for your domain, DKIM signs each message and DMARC decides what happens when checks fail. See how the three work as one set.",
  h1: "SPF, DKIM and DMARC: what each one does and why you need all three",
  intro: [
    "SPF says which servers may send mail for your domain. DKIM adds a signature that proves a message was not altered and came from a key you control. DMARC ties both to the address people see and tells receivers what to do when the checks fail. Each one covers a gap the others leave, so a business that wants to stop its domain being faked needs all three.",
    "This page compares them in a table, explains the rule behind each difference and gives a plain pick by business type. General information for a non-technical owner, not legal advice.",
  ],
  sections: [
    {
      h2: "The three checks in one table",
      body: ["Think of SPF as a guest list, DKIM as a wax seal and DMARC as the instruction to the door staff."],
      table: {
        caption: "SPF, DKIM and DMARC compared",
        head: ["Question", "SPF", "DKIM", "DMARC"],
        rows: [
          ["Defined in", "RFC 7208", "RFC 6376", "RFC 7489"],
          ["What it checks", "Whether the sending server's address is on your published list.", "Whether a cryptographic signature in the message header matches a public key in your DNS.", "Whether SPF or DKIM passed in a way that lines up with the From address."],
          ["Where it lives", "A TXT record on your domain.", "A TXT record at a selector name, plus a signing step in your mail system.", "A TXT record at _dmarc on your domain."],
          ["What it does not do", "Does not look at the visible From address by itself.", "Does not say what to do when a signature is missing.", "Does not authenticate anything itself. It relies on SPF and DKIM."],
          ["Weak spot", "Breaks when mail is forwarded.", "Breaks if a mailing list changes the body or headers.", "Does nothing useful without a working SPF or DKIM underneath."],
          ["Gives you reports", "No.", "No.", "Yes, aggregate reports to an address you choose."],
        ],
      },
    },
    {
      h2: "Why SPF alone is not enough",
      body: [
        "RFC 7208 checks the domain used in the envelope of the message, the part that mail servers exchange behind the scenes. People read the From header instead, and the two can differ. A scammer can pass SPF on a domain they own while showing your name in the From line.",
        "SPF also has a limit of ten DNS lookups during evaluation, set out in the RFC. Businesses that add a new tool every year often cross it without noticing, and the result is a permanent error that makes SPF useless. See [too many DNS lookups](/email-security/errors/spf-too-many-dns-lookups) for how that happens.",
      ],
    },
    {
      h2: "Why DKIM alone is not enough",
      body: [
        "DKIM signs selected headers and the body, and the receiver fetches your public key to check the signature. It survives forwarding well because the signature travels with the message. But a message with no signature is simply unsigned, and DKIM has no way to ask the receiver to treat it badly. A signature can also belong to any domain, so by itself it does not prove the From address is yours.",
      ],
    },
    {
      h2: "What DMARC adds",
      body: [
        "DMARC adds alignment: the domain that passed SPF or DKIM must match the From domain, strictly or in the relaxed sense the RFC defines. It also adds a policy of none, quarantine or reject and a reporting address. The reports are how you find a forgotten sender before it becomes a delivery problem. [Reading aggregate reports](/email-security/errors/reading-dmarc-aggregate-reports) explains them.",
        "ASD recommends all three in its advice on combating fake emails, and treats them as one set.",
      ],
    },
    {
      h2: "Pick by business type",
      body: ["Every business that sends from its own domain needs all three. The difference is where to spend the effort."],
      bullets: [
        "One mail platform and nothing else: publish the platform's SPF and DKIM, then add DMARC at none and read the reports.",
        "A business that also sends invoices, bookings and newsletters through other tools: give each tool its own DKIM signing and confirm alignment before raising the DMARC policy.",
        "A business with a domain that never sends mail: publish an SPF record that allows nothing and a DMARC reject policy.",
        "A business that relies heavily on forwarding or mailing lists: lean on DKIM, since SPF will fail there.",
      ],
    },
  ],
  checklistHeading: "Setting up all three in order",
  checklist: [
    "List every system that sends email with your domain in the From address.",
    "Publish one SPF record that covers those systems, and keep it under ten lookups.",
    "Turn on DKIM signing in each system and publish the public keys it gives you.",
    "Send a test message to a mailbox you control and read the authentication results in its headers.",
    "Publish a DMARC record at p=none with a reporting address you will read.",
    "Read the reports and fix any sender that passes SPF or DKIM but does not align.",
    "Move the DMARC policy up to reject in stages once reports are clean.",
    "Re-check all three whenever you add or drop a sending tool.",
  ],
  faqs: [
    {
      q: "If I have DMARC, do I still need SPF and DKIM?",
      a: "Yes. DMARC passes only when SPF or DKIM passes with alignment. Without them underneath, every message fails.",
    },
    {
      q: "Do I need both SPF and DKIM to pass for DMARC?",
      a: "No. One aligned pass is enough. Publishing both is still sensible because forwarding breaks SPF and some list software breaks DKIM.",
    },
    {
      q: "Are these settings something my mail provider does for me?",
      a: "Providers usually give you the records to publish, but the records live in your own DNS. Someone with access to your DNS has to add them and keep them current.",
    },
    {
      q: "Can I check mine without technical knowledge?",
      a: "Yes. The [free scan](/scan) reads your public DNS and reports what is published, in plain language.",
    },
  ],
  sources: [
    { label: "RFC 7208: Sender Policy Framework (SPF)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376: DomainKeys Identified Mail (DKIM) Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "RFC 7489: DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ASD: How to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
  ],
  related: ["/email-security/errors/spf-too-many-dns-lookups", "/email-security/errors/dmarc-alignment-failure-spf-vs-dkim", "/email-security/errors/reading-dmarc-aggregate-reports", "/scan", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
