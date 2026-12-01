import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-rua-report-address-not-authorised",
  label: "DMARC rua address not authorised",
  title: "DMARC Reports Not Arriving: rua Address Not Authorised",
  metaDescription: "Why DMARC aggregate reports never reach a rua address on another domain, how the external destination check in RFC 7489 works and the record that fixes it.",
  h1: "DMARC reports not arriving: the rua address is not authorised",
  intro: [
    "If your DMARC record sends reports to a mailbox on a different domain and nothing ever turns up, the usual cause is a missing authorisation record. A receiver will only send aggregate reports to an outside domain once that domain has published a small DNS record saying it agrees to receive them. Without it the receiver quietly drops the reports.",
    "This is common when a business hands report reading to an IT provider or a monitoring service. This page explains the rule in RFC 7489, shows what the authorising record looks like, and lists the other reasons reports go missing so you can rule them out in order.",
  ],
  sections: [
    {
      h2: "The rule behind the missing reports",
      body: [
        "Section 7.1 of RFC 7489 covers verifying external destinations. The idea is simple. Anyone can publish a DMARC record that names any address in the rua tag. If receivers sent reports wherever a record told them to, a stranger could point reports for thousands of domains at one innocent mailbox and flood it.",
        "So when the domain in the rua address differs from the domain being reported on, the receiver looks for permission first. The domain that will receive the reports must publish a TXT record that proves it is willing. If the receiver finds no such record, it should not send the report. Nothing bounces back to you, which is why the problem is silent.",
      ],
    },
    {
      h2: "What the authorising record looks like",
      body: [
        "Suppose your domain is yourbusiness.com.au and your reports go to reports@monitor.example. The monitoring domain, monitor.example, publishes a TXT record at the name yourbusiness.com.au._report._dmarc.monitor.example with the value v=DMARC1. That single tag is enough for the check described in section 7.1.",
        "Notice who publishes it. The record lives in the DNS zone of the receiving domain, not yours. If your IT provider or reporting service runs that domain, they add it, and a good service does this for each customer or publishes one wildcard record that covers every customer. If the reports go to a mailbox on your own domain, no extra record is needed, because the domains match.",
      ],
    },
    {
      h2: "Other reasons reports go missing",
      body: [
        "Check the basics before blaming the authorisation record. The rua value must start with mailto: and be a full address, with several addresses separated by commas. A stray space, a missing colon or a typo in the domain stops the tag working.",
        "Reports are also sent in batches, usually covering a 24 hour period, so a brand new record can take a day or two to produce anything. Some small receivers send no aggregate reports at all, which is allowed. Finally, the destination mailbox might be rejecting or filing the messages. Reports arrive as compressed attachments, and a strict mail filter may discard them.",
      ],
      bullets: [
        "Record name must be exactly _dmarc at your domain, with one v=DMARC1 TXT record.",
        "The rua tag must use mailto: followed by a valid address.",
        "Cross-domain reports need the authorisation TXT record on the receiving domain.",
        "The receiving mailbox must accept zip or gzip attachments of reasonable size.",
      ],
    },
    {
      h2: "How to test it",
      body: [
        "Look up the authorisation name with any DNS lookup tool. If you get no TXT answer, the check has failed and the reports will not arrive. Fix that first, then wait for the next daily batch. Our [DMARC generator](/tools/dmarc-generator) can build the main record, and the guide on [reading aggregate reports](/email-security/errors/reading-dmarc-aggregate-reports) explains what to do once files start landing.",
      ],
    },
    {
      h2: "A safer pattern for small businesses",
      body: [
        "If you are unsure who will manage the reports in two years, consider sending them to a mailbox on your own domain and forwarding that mailbox to the service. The domains match, so no authorisation record is needed, and you can change the reporting service later without touching DNS. The cost is a mailbox that fills with attachments, so set a filter or a shared folder for it.",
      ],
    },
  ],
  checklistHeading: "Get DMARC reports arriving at an outside address",
  checklist: [
    "Look up the TXT record at _dmarc on your domain and copy the full value.",
    "Confirm the rua tag begins with mailto: and holds a complete, correctly spelled address.",
    "Compare the domain in the rua address with your own domain.",
    "If they differ, work out who controls the receiving domain.",
    "Ask that party to publish a TXT record named yourdomain._report._dmarc.theirdomain with the value v=DMARC1.",
    "Look the authorisation name up yourself and confirm the TXT answer appears.",
    "Check the receiving mailbox accepts compressed attachments and is not full.",
    "Wait for at least two daily report cycles before judging the result.",
    "Search the mailbox spam folder for messages with a DMARC report subject line.",
    "Re-test after any change of reporting provider.",
  ],
  faqs: [
    { q: "Do I need the authorisation record if reports go to my own domain?", a: "No. The check in RFC 7489 section 7.1 only applies when the domain in the rua address differs from the domain being reported on." },
    { q: "Who publishes the authorisation record?", a: "The domain that will receive the reports. It sits in that domain's DNS zone, so a reporting service or IT provider adds it, not you." },
    { q: "Will I get an error if the check fails?", a: "Usually not. The receiver simply does not send the reports, so the only sign is that nothing arrives." },
    { q: "How long until reports appear after I fix it?", a: "Aggregate reports are normally sent once a day by each receiver, so allow a day or two. Some receivers send nothing at all." },
  ],
  sources: [
    { label: "RFC 7489, DMARC, section 7.1 verifying external destinations", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ASD, email hardening guidance", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
  ],
  related: ["/email-security/errors/reading-dmarc-aggregate-reports", "/email-security/errors/dmarc-record-not-found-or-invalid", "/tools/dmarc-generator", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
