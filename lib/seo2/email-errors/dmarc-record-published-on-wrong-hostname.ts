import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-record-published-on-wrong-hostname",
  label: "DMARC record on the wrong hostname",
  title: "DMARC Record on the Wrong Hostname: Fix the _dmarc Name",
  metaDescription: "Why a DMARC record that looks right is not found, how the _dmarc host name works and the common DNS panel mistake that adds your domain to the name twice.",
  h1: "DMARC record published on the wrong hostname: how to fix it",
  intro: [
    "A DMARC record only works when it sits at exactly the right DNS name: _dmarc, then your domain. A record at the root of the domain, at a name like dmarc, or at _dmarc.yourbusiness.com.au.yourbusiness.com.au is invisible to receivers, so the domain looks as if it has no DMARC at all.",
    "The mistake is easy to make because DNS control panels differ in how they treat the host field. This page shows where receivers look, how to spot a doubled domain, and how to enter the host name in the common panel styles.",
  ],
  sections: [
    {
      h2: "Where receivers look",
      body: [
        "Section 6.6.3 of RFC 7489 sets out policy discovery. The receiver takes the domain in the From address of the message and asks for a TXT record at the name _dmarc followed by that domain. If it finds none, it repeats the query at _dmarc followed by the organisational domain, which is the registered domain without any subdomain labels.",
        "For a business at yourbusiness.com.au, mail from the root domain is checked at _dmarc.yourbusiness.com.au. Mail from a subdomain such as news.yourbusiness.com.au is checked at _dmarc.news.yourbusiness.com.au first and then falls back to the root record. Our page on the [subdomain policy tag](/email-security/errors/dmarc-subdomain-policy-sp-tag) covers how that fallback behaves.",
      ],
    },
    {
      h2: "The mistakes that cause it",
      body: [
        "The most common fault is the doubled domain. Many panels automatically add your domain to whatever you type in the host or name field. If you type _dmarc.yourbusiness.com.au into such a panel, it may store _dmarc.yourbusiness.com.au.yourbusiness.com.au. Other panels expect the full name and would store _dmarc alone as a record on the wrong label. Which behaviour you have depends on the provider, so read the panel's own help text.",
        "Other wrong names are also frequent: dmarc without the underscore, _dmarc with a typo, the record placed at the apex of the domain, or a record published on the website host name such as www instead. A record published as a CNAME to a hosted DMARC service is only correct when that service told you to do so, and it needs to resolve to a real DMARC TXT record.",
        "Finally, check that the record is published in the zone that is actually live. If your name servers were moved to a new provider, edits in the old provider's panel change nothing.",
      ],
    },
    {
      h2: "How to check what is published",
      body: [
        "Use a DNS lookup tool to query the TXT record for _dmarc.yourbusiness.com.au, using your real domain, and read the answer exactly. You want a single result that begins with v=DMARC1. If the lookup returns nothing, query the doubled name as well, in case the panel appended your domain. If that returns your record, delete it and re-enter it with the short host value.",
        "Remember that the value must also be valid. Our guide to a [DMARC record that is not found or invalid](/email-security/errors/dmarc-record-not-found-or-invalid) lists the syntax faults to look for once the name is right.",
      ],
    },
    {
      h2: "Entering the host name in your panel",
      body: [
        "If the panel shows your domain as a fixed suffix beside the host box, type only _dmarc. If the panel shows an empty field with no suffix, type the full name. When unsure, enter the short form, save, and look the full name up. A wrong guess costs a few minutes, while the correct entry is confirmed by the lookup, not by the panel's display.",
        "Allow for caching. Resolvers may hold an old negative answer for a while, so a fixed record might not show everywhere at once. The time depends on the TTL of the zone, so a lookup straight after saving may still fail.",
      ],
    },
  ],
  checklistHeading: "Find and fix a misplaced DMARC record",
  checklist: [
    "Query the TXT record at _dmarc followed by your domain and note the result.",
    "If nothing returns, query the same name with your domain added twice.",
    "Check you are editing the zone at the provider that holds your live name servers.",
    "Delete any DMARC record sitting at the root, at dmarc, or at a website host name.",
    "Read your panel's help to see whether it adds your domain to the host field.",
    "Enter the host as _dmarc or as the full name, matching the panel.",
    "Paste the value starting with v=DMARC1 and a p= policy.",
    "Save and wait for the zone TTL before testing.",
    "Look the name up again and confirm one record is returned.",
    "Send a test message and confirm a DMARC result appears in the headers.",
  ],
  faqs: [
    { q: "Does the DMARC record go on my root domain or on a subdomain?", a: "At _dmarc followed by your root domain. Receivers fall back to that record for subdomains that do not publish their own, as described in RFC 7489 section 6.6.3." },
    { q: "Why does my panel show the record but a lookup finds nothing?", a: "The panel may have appended your domain twice, or you may be editing a zone that is not live at your current name servers." },
    { q: "Can I publish DMARC as a CNAME?", a: "Only if your DMARC service instructs you to, and the target must resolve to a valid DMARC TXT record. Otherwise publish a TXT record." },
    { q: "Do I need a DMARC record on every subdomain?", a: "No. A record at the organisational domain covers subdomains unless you add a more specific one." },
  ],
  sources: [
    { label: "RFC 7489, DMARC, section 6.6.3 policy discovery", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ASD, email hardening guidance", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
  ],
  related: ["/email-security/errors/dmarc-record-not-found-or-invalid", "/email-security/errors/dmarc-subdomain-policy-sp-tag", "/tools/dmarc-generator", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
