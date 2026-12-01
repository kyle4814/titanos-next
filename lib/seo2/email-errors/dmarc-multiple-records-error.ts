import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-multiple-records-error",
  label: "Multiple DMARC records error",
  title: "Multiple DMARC Records Error: How to Merge Them",
  metaDescription: "Why two DMARC TXT records on one domain make DMARC stop working, how they get there and a safe way to merge them into a single record without losing reports.",
  h1: "Multiple DMARC records error: why it happens and how to merge them",
  intro: [
    "A domain must publish exactly one DMARC record. If a lookup at the _dmarc name returns two or more TXT records that start with v=DMARC1, receivers do not pick one. They treat the domain as having no usable DMARC policy, so your protection switches off and your reports may stop.",
    "It is a common mistake after a change of IT provider or when a reporting service says to add a record and someone adds it beside the old one. This page explains the rule in RFC 7489, how to find the duplicates, and how to combine them into a single record that keeps the settings you want.",
  ],
  sections: [
    {
      h2: "What the standard says",
      body: [
        "Section 6.6.3 of RFC 7489 describes how a receiver discovers the policy. It collects the TXT records at the _dmarc name, discards any that do not begin with a valid version tag, and then looks at what remains. If the remaining set holds more than one record, or none, discovery ends and DMARC processing is not applied to the message.",
        "That is stricter than most people expect. Two records do not combine into a joint policy, and the stricter one does not win. The receiver simply behaves as if no policy exists, so a spoofer sending as your domain is no longer filtered by DMARC. The result can look fine in a casual check because each record is valid on its own.",
      ],
    },
    {
      h2: "How duplicates get there",
      body: [
        "The usual causes are a new reporting service whose setup guide says add this TXT record, a second administrator who did not see the first record, and a domain moved between providers where the old zone export was imported on top of the new one. Some panels also hide records from other tools, so the person editing sees only half the picture.",
        "Another cause is a record at the right name plus one pasted by mistake at a different name, which does not break anything but confuses the next person. Our page on a [DMARC record published on the wrong hostname](/email-security/errors/dmarc-record-published-on-wrong-hostname) covers that case.",
      ],
    },
    {
      h2: "How to merge them",
      body: [
        "Start by listing every record at the _dmarc name, using a DNS lookup tool and the panel at the provider that holds your live name servers. Copy each value into a text file. Then build one record by choosing a single policy and combining the reporting addresses.",
        "The p tag takes one value, so decide between none, quarantine and reject, usually keeping whichever your recent reports support. The rua tag accepts several addresses separated by commas, for example rua=mailto:first@yourbusiness.com.au,mailto:second@reporting.example. Keep the other tags, such as sp or pct, only if you chose them on purpose. If a reporting address is on another domain, make sure its authorisation record exists, as covered in our page on [rua authorisation](/email-security/errors/dmarc-rua-report-address-not-authorised).",
        "Edit one record to hold the merged value and delete the others. Do not add a third record first and delete later, because the overlap period leaves DMARC switched off. A low TTL on the record, set ahead of time, makes the change take effect quickly.",
      ],
    },
    {
      h2: "Check it worked",
      body: [
        "Look up the _dmarc name again and confirm a single answer. Test from a second resolver in case an old answer is cached. After a day or two, check that aggregate reports arrive for the merged record. If your reports used to land at two services, confirm both still receive them.",
      ],
    },
  ],
  checklistHeading: "Merge duplicate DMARC records",
  checklist: [
    "Look up all TXT records at _dmarc followed by your domain.",
    "Copy every value into a text file for safekeeping.",
    "Confirm which provider holds your live name servers and edit there.",
    "Choose one policy value based on your latest reports.",
    "Combine the rua addresses into one comma separated list.",
    "Keep optional tags only if they were set on purpose.",
    "Edit one record to hold the merged value.",
    "Delete the other record or records.",
    "Look the name up again and confirm exactly one answer.",
    "Check reports arrive at every address after a day or two.",
  ],
  faqs: [
    { q: "Which record wins if I publish two?", a: "Neither. Under RFC 7489 section 6.6.3 a receiver that finds more than one record stops policy discovery and does not apply DMARC." },
    { q: "Can I keep two records if one is for a different purpose?", a: "Not at the same name. Use the rua tag with several addresses to send reports to more than one place." },
    { q: "Is a second SPF record the same problem?", a: "It is a similar rule. A domain should publish only one SPF record, covered in our page on multiple SPF records." },
    { q: "Does a record at a subdomain count as a duplicate?", a: "No. Records at different names, such as the root and a subdomain, are separate and the subdomain record takes precedence for its own mail." },
  ],
  sources: [
    { label: "RFC 7489, DMARC, section 6.6.3 policy discovery", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208, SPF, section 4.5 one record per domain", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "ASD, email hardening guidance", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
  ],
  related: ["/email-security/errors/multiple-spf-records-permerror", "/email-security/errors/dmarc-record-published-on-wrong-hostname", "/email-security/errors/dmarc-record-not-found-or-invalid", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
