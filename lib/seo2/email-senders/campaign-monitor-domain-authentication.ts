import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "campaign-monitor-domain-authentication",
  label: "Campaign Monitor",
  title: "Campaign Monitor Domain Authentication: DKIM and DMARC",
  metaDescription: "Authenticate a sending domain in Campaign Monitor with a cm._domainkey TXT record and a DMARC record, and understand why its default SPF does not align.",
  h1: "Campaign Monitor: authenticating your sending domain with DKIM and DMARC",
  intro: [
    "Campaign Monitor, now part of Marigold, authenticates your domain with a single DKIM TXT record at cm._domainkey, plus a DMARC record that its help centre says is required. SPF is recommended but not required. It is the one sender in this series that asks for a TXT public key and not CNAME records.",
    "The page below follows Campaign Monitor's current help articles. Older blog posts still describe a different screen, so follow what your account generates and not a copy of someone else's record.",
  ],
  sections: [
    {
      h2: "What Campaign Monitor requires",
      body: [
        "Campaign Monitor's email authentication article says you must be sending from a domain that belongs to you or your organisation, and that both DKIM and DMARC are required, while SPF is strongly recommended. It also says that without DKIM, Outlook 2016 shows a different sent by address and Gmail shows via next to the sender.",
        "The article describes the default SPF behaviour plainly: Campaign Monitor provides an SPF record for the domains in the Return-Path address, which are its own. That does not align with your From domain, but it still allows mail to pass DMARC provided DKIM is set up, because DMARC needs only one of SPF or DKIM to pass with alignment, per RFC 7489. In other words, DKIM is the record doing the work.",
      ],
    },
    {
      h2: "The DKIM record",
      body: [
        "Choose a subdomain you own, such as mail.yourbusiness.com.au. Campaign Monitor notes that authenticating a second-level domain does not authenticate its subdomains, and that generic domains like gmail.com are rejected. In Account settings, add the sending domain and generate a key. The help article recommends generating new keys instead of reusing old ones.",
        "Publish a TXT record named cm._domainkey, or the full cm._domainkey.mail.yourbusiness.com.au depending on whether your DNS host appends the domain. The value is the public key Campaign Monitor displays. The default TTL is 300 seconds, though some hosts need more, and Campaign Monitor gives GoDaddy's minimum as 600.",
        "Two practical traps are in the article. Hosts that cannot store semicolons or underscores cannot hold this record, and Campaign Monitor suggests replacing each semicolon with a backslash and semicolon as a possible workaround, or moving to a different DNS provider. A troubleshooting article also reports a multiple records found error when two DKIM records share the same name.",
      ],
    },
    {
      h2: "DMARC and SPF as Campaign Monitor describes them",
      body: [
        "For DMARC, add a TXT record named _dmarc with the value v=DMARC1; p=none; unless the domain already has a valid DMARC record, in which case Campaign Monitor says to keep it, because changing it could have serious consequences. It does not offer DMARC consulting, so a stricter policy or reporting is your job or your IT provider's. Our [DMARC generator](/tools/dmarc-generator) adds a reporting address.",
        "For SPF, the recommended addition is include:_spf.createsend.com. If a v=spf1 record exists, insert it straight after v=spf1 and a space. If none exists, create one at the host with the value v=spf1 include:_spf.createsend.com ~all. Adding it costs a DNS lookup, which matters if you already merge several senders, so [compare with the lookup limit guide](/email-security/errors/spf-too-many-dns-lookups).",
      ],
    },
    {
      h2: "What authentication does not cover",
      body: [
        "Campaign Monitor says mail from other providers using the same domain is not authenticated by this process, so your mailbox provider and any invoicing or shop tool still need their own records. Our [Mailchimp page](/email-security/senders/mailchimp-spf-dkim-dmarc) shows the same principle with different record types.",
        "Authentication also does not satisfy the Spam Act 2003. The help centre separately asks that you have permission to email recipients and honour unsubscribes, which is what the law requires.",
      ],
    },
    {
      h2: "Verify it",
      body: [
        "Back in Campaign Monitor, click that you have added the records, or use Re-check record under Sending domains. Once the domain verifies you can pick it as the sender in a campaign. Send a test to Gmail, open Show original, and look for dkim=pass with your own domain and dmarc=pass.",
      ],
    },
  ],
  checklistHeading: "Campaign Monitor authentication checklist",
  checklist: [
    "Choose a sending subdomain you own and use it in your From address.",
    "Confirm your DNS host accepts underscores and semicolons in TXT records.",
    "Add the sending domain in Account settings and generate fresh keys.",
    "Publish the cm._domainkey TXT record with the exact public key.",
    "Check whether any older DKIM record has the same name and remove duplicates.",
    "Keep an existing DMARC record, or add v=DMARC1; p=none; at _dmarc.",
    "Optionally add include:_spf.createsend.com to your one SPF record.",
    "Verify in Campaign Monitor and select the domain for your campaigns.",
    "Test to Gmail and read dkim and dmarc results.",
  ],
  faqs: [
    { q: "Why does Campaign Monitor use a TXT record when others use CNAMEs?", a: "Its DKIM setup publishes the public key itself as a TXT record at cm._domainkey, while services like HubSpot and Klaviyo point CNAMEs at keys they host." },
    { q: "Is SPF required for Campaign Monitor?", a: "Campaign Monitor says SPF is strongly recommended but DKIM and DMARC are required. Its default SPF covers its own Return-Path domain, so DMARC passes through DKIM." },
    { q: "Does authenticating mail.example.com cover example.com?", a: "No. Campaign Monitor says authenticating a domain does not authenticate its subdomains, so authenticate the exact domain in your From address." },
    { q: "Where do I enter the record if my host adds the domain itself?", a: "Enter only cm._domainkey. Some hosts need the full cm._domainkey.mail.example.com, so check how your DNS screen displays existing records." },
  ],
  sources: [
    { label: "Campaign Monitor Help, authenticate your sending domains", url: "https://help.campaignmonitor.com/s/article/manage-your-own-authentication" },
    { label: "Campaign Monitor Help, email authentication", url: "https://help.campaignmonitor.com/s/article/email-authentication" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
  ],
  related: ["/tools/dmarc-generator", "/tools/spf-builder", "/email-security/setup", "/email-security/senders/mailchimp-spf-dkim-dmarc"],
  updated: "2026-12-01",
};

export default entry;
