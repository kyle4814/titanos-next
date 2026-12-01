import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "mta-sts-and-tls-rpt-for-small-business",
  label: "MTA-STS and TLS-RPT",
  title: "MTA-STS and TLS-RPT for Small Business Explained",
  metaDescription: "What MTA-STS (RFC 8461) and TLS-RPT (RFC 8460) protect, how they differ from SPF and DMARC, and whether a small business should publish them.",
  h1: "MTA-STS and TLS-RPT for small business: what they protect",
  intro: [
    "MTA-STS and TLS-RPT protect the journey of email between servers, not the sender's identity. They answer a different question from SPF, DKIM and DMARC. Where those three ask whether a message is genuine, these two ask whether the message travelled over an encrypted connection that cannot be quietly downgraded.",
    "MTA-STS is defined in RFC 8461 and TLS-RPT in RFC 8460. Both are optional, and both apply to mail coming in to your domain. This page explains what each does and how to decide whether to publish them.",
  ],
  sections: [
    {
      h2: "The problem: opportunistic encryption",
      body: [
        "Servers normally encrypt mail in transit with TLS when both sides support it, using a command called STARTTLS. The weakness is that this is opportunistic. If an attacker on the network path interferes with the negotiation, the sending server can fall back to plain text, and neither side is told.",
        "A sender cannot safely ask whether a domain supports TLS by connecting to it, because that question can be tampered with too. MTA-STS solves this by publishing the rule in a place the sender can check over HTTPS.",
      ],
    },
    {
      h2: "What MTA-STS does",
      body: [
        "MTA-STS has two parts. A TXT record at _mta-sts on your domain announces that a policy exists and carries an identifier that changes when the policy changes. The policy itself is a small text file served over HTTPS at a fixed address on a host called mta-sts under your domain.",
        "The file lists your mail servers, sets a mode and a maximum age. In testing mode, senders deliver as usual and report problems. In enforce mode, a sender that supports MTA-STS will deliver only to a listed server using a valid TLS certificate, and will not deliver in plain text. The HTTPS certificate on the policy host must be valid and renewed on time, or the policy breaks.",
      ],
    },
    {
      h2: "What TLS-RPT does",
      body: [
        "TLS-RPT is a TXT record at _smtp._tls that gives an address for reports. Sending servers that support it send daily summaries of the TLS connections they tried to make to your domain and any failures, in JSON. Those reports show certificate problems, expired certificates or downgrade attempts before you switch to enforce mode.",
        "The reports are machine readable, and many small businesses use a reporting service to turn them into something readable, as is common with DMARC reports. Our page on [reading DMARC aggregate reports](/email-security/errors/reading-dmarc-aggregate-reports) covers a similar workflow.",
      ],
    },
    {
      h2: "Limits to keep in mind",
      body: [
        "MTA-STS protects mail sent to you by senders that support it. It does nothing for mail you send, and it does not stop spoofing, so it does not replace DMARC. A sender that does not check MTA-STS will still use opportunistic TLS. Support is wider among large providers than among small ones, so check current provider documentation for coverage.",
        "It also relies on your mail provider. If you use a hosted service, the provider's server names and certificates are what you list, and some providers already publish MTA-STS for their own domains. Ask your provider whether they support it for custom domains.",
      ],
    },
    {
      h2: "Is it worth publishing?",
      body: [
        "For many small businesses, the priority order is SPF, DKIM and DMARC first, then MTA-STS. Businesses that receive sensitive material, such as clinics, accountants and law practices, get a clearer benefit. The Australian Cyber Security Centre treats encryption in transit as a standard control, and the Privacy Act expects reasonable steps to secure personal information. This is general information, not legal advice. Our [email security setup](/email-security/setup) page covers the full set.",
      ],
    },
  ],
  checklistHeading: "Setting up MTA-STS and TLS-RPT safely",
  checklist: [
    "Confirm your mail provider and the names of its inbound mail servers.",
    "Check each server presents a valid, current TLS certificate.",
    "Create a mta-sts host under your domain with an HTTPS certificate that will renew itself.",
    "Write the policy file with mode set to testing and a short max_age.",
    "Publish the _mta-sts TXT record with a new identifier.",
    "Publish a _smtp._tls TXT record with a mailbox for reports.",
    "Read the reports for several weeks and fix any certificate problems.",
    "Change the mode to enforce and raise max_age once reports are clean.",
    "Change the policy identifier every time the policy file changes.",
    "Diary a reminder to check the certificates on the policy host.",
  ],
  faqs: [
    { q: "Does MTA-STS stop spoofing?", a: "No. It protects the encryption of mail sent to your domain. SPF, DKIM and DMARC handle sender identity." },
    { q: "What happens if my policy host certificate expires?", a: "Senders that cached your policy keep using it until it expires, but new senders cannot fetch it, and in enforce mode mail may be delayed or refused. Keep certificates renewing automatically." },
    { q: "Do I need both MTA-STS and TLS-RPT?", a: "They work together. TLS-RPT shows what is going wrong, so use it first and then move MTA-STS from testing to enforce." },
    { q: "Does it protect mail I send?", a: "No. It protects inbound mail to your domain. For outbound mail the receiving domain's own policy applies." },
  ],
  sources: [
    { label: "RFC 8461, SMTP MTA Strict Transport Security (MTA-STS)", url: "https://www.rfc-editor.org/rfc/rfc8461" },
    { label: "RFC 8460, SMTP TLS Reporting", url: "https://www.rfc-editor.org/rfc/rfc8460" },
    { label: "Australian Cyber Security Centre, guidance for business", url: "https://www.cyber.gov.au/resources-business-and-government" },
    { label: "OAIC, guide to securing personal information", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/guide-to-securing-personal-information" },
  ],
  related: ["/email-security/setup", "/email-security/errors", "/tools/dmarc-generator", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
