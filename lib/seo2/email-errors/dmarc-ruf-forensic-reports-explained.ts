import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-ruf-forensic-reports-explained",
  label: "DMARC ruf forensic reports",
  title: "DMARC ruf Forensic Reports: What They Are and Privacy",
  metaDescription: "What the DMARC ruf tag asks for, how failure reports differ from aggregate reports, why many receivers do not send them and the privacy points to weigh.",
  h1: "DMARC ruf forensic reports explained, with the privacy angle",
  intro: [
    "The ruf tag in a DMARC record names an address for failure reports, sometimes called forensic reports. Where an aggregate report is a daily summary of counts, a failure report is about one message that failed authentication, and it can carry parts of that message. Receivers are not obliged to send them, and many do not.",
    "For most small businesses the rua tag does the useful work and ruf is optional. This page explains what ruf does under RFC 7489, how the fo tag changes when reports are produced, and why you should think about privacy before turning it on.",
  ],
  sections: [
    {
      h2: "Two kinds of DMARC report",
      body: [
        "RFC 7489 describes aggregate reports in section 7.2 and failure reports in section 7.3. Aggregate reports go to the address in rua and show volumes and results by sending source. Failure reports go to the address in ruf and are produced per failing message, in a format based on the Abuse Reporting Format.",
        "The practical difference is detail against volume. Aggregate data tells you which servers send as you and how often they pass. A failure report might show headers from an individual message, which can help diagnose a single misconfigured sender or a targeted spoofing attempt.",
      ],
    },
    {
      h2: "The fo tag controls what triggers a report",
      body: [
        "Section 6.3 of RFC 7489 defines the fo tag, which sets when a failure report is generated. The default is 0, meaning a report only when all underlying checks fail to produce an aligned pass. Value 1 asks for a report when any underlying check fails to produce an aligned pass. Values d and s ask for a report when the DKIM or SPF evaluation fails regardless of alignment.",
        "Setting fo=1 gives the most detail and the most volume. If your reporting address belongs to a small team, that can become a flood during a spoofing run, so use it with a filter or a service built to handle the traffic.",
      ],
    },
    {
      h2: "Why few reports arrive",
      body: [
        "Sending failure reports is the receiver's choice. The standard leaves it to receivers, and its privacy discussion explains the worry, since a report can reproduce content from a message that was never meant for you. Some mailbox providers therefore send aggregate reports but not failure reports. Do not assume that an empty ruf mailbox means no failures. It may mean your receivers never send them.",
        "Because of that uneven support, do not rely on ruf for monitoring. Use aggregate reports as the main source and treat any failure reports as a bonus. Our page on [reading aggregate reports](/email-security/errors/reading-dmarc-aggregate-reports) covers the main workflow.",
      ],
    },
    {
      h2: "Privacy and Australian obligations",
      body: [
        "A failure report can include message headers and sometimes parts of the body, which may hold personal information about your customers or staff. If you collect it, you hold it. Under the Privacy Act 1988 the Australian Privacy Principles apply to entities covered by the Act, and the OAIC explains what that means for security of personal information. Whether your business is covered, and what you must do, depends on your circumstances, so this is general information, not legal advice.",
        "Sensible habits follow from that. Send ruf to a restricted mailbox, limit who can read it, keep reports no longer than you need, and say what you collect in your privacy policy if you are covered by the Act. If you outsource report handling, check how the provider stores them. Many businesses reasonably choose to publish rua only.",
      ],
    },
  ],
  checklistHeading: "Decide whether to enable ruf",
  checklist: [
    "Confirm your rua reports already arrive and are being read.",
    "Decide what problem failure reports would solve that aggregate reports do not.",
    "Check whether your Privacy Act obligations apply to your business.",
    "Choose a restricted mailbox for any ruf address and limit access.",
    "Check that a ruf address on another domain has the authorisation record in place.",
    "Start with the default fo value of 0 before asking for more.",
    "Add the ruf tag with mailto: and a full address to the DMARC record.",
    "Set a retention period and delete reports after it.",
    "Review volume after two weeks and reduce fo if the mailbox is flooded.",
    "Remove ruf if no receiver ever sends reports.",
  ],
  faqs: [
    { q: "Do I need a ruf tag for DMARC to work?", a: "No. Only the v and p tags are required. The ruf tag is optional, as defined in RFC 7489 section 6.3." },
    { q: "Why do I never get forensic reports?", a: "Sending them is up to each receiver, and many choose not to, often for privacy reasons." },
    { q: "Do failure reports contain personal information?", a: "They can, because they may include headers or parts of the original message. Treat them as sensitive." },
    { q: "Is ruf different from rua?", a: "Yes. The rua tag requests daily aggregate summaries. The ruf tag requests per-message failure reports." },
  ],
  sources: [
    { label: "RFC 7489, DMARC, sections 6.3, 7.2 and 7.3", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "OAIC, Australian Privacy Principles guidelines", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "ASD, email hardening guidance", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
  ],
  related: ["/email-security/errors/reading-dmarc-aggregate-reports", "/email-security/errors/dmarc-rua-report-address-not-authorised", "/tools/dmarc-generator", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
