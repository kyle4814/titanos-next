import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-record-not-found-or-invalid",
  label: "DMARC record not found or invalid",
  title: "DMARC Record Not Found or Invalid: Causes and Fixes",
  metaDescription: "Why a checker says your DMARC record is missing or invalid: wrong host name, typos, tag order, bad p values and quoting. Learn how receivers treat each fault.",
  h1: "DMARC record not found or invalid: the common causes and how to fix them",
  intro: [
    "A DMARC checker that says no record found, or invalid record, usually means the record exists but a receiver cannot read it. The fault is typically small: it is published at the wrong host name, the first tag is not v=DMARC1, the p value is spelled wrongly or two records sit at one name. Each of these has a defined result under RFC 7489, and some quietly switch DMARC off, so mail is unprotected even though you believe it is set up.",
    "This page lists the faults in the order they occur in practice and says how a receiver treats each. Work through them in order and you will find the cause in a few minutes.",
  ],
  sections: [
    {
      h2: "Where the record has to live",
      body: [
        "DMARC records are TXT records published at a host named _dmarc under your domain, so the full name for yourbusiness.com.au is _dmarc.yourbusiness.com.au. Many DNS panels add the domain automatically, so the entry you type is just _dmarc. If you type _dmarc.yourbusiness.com.au into a panel that appends the domain, the record ends up at _dmarc.yourbusiness.com.au.yourbusiness.com.au and is never found.",
        "A receiver first queries the exact domain in the From address. If nothing valid comes back, RFC 7489 section 6.6.3 has it query the organisational domain instead. So a record at the main domain covers subdomains that have none of their own, but a record placed on the main domain's name rather than at _dmarc is not found by anyone.",
      ],
    },
    {
      h2: "Tag order and the version tag",
      body: [
        "The record must begin with v=DMARC1. RFC 7489 says the value must match exactly, it must be the first tag, and if it is wrong or absent the entire record is ignored. The p tag must appear second. A record such as p=none; v=DMARC1 is therefore invalid even though it contains the right words, and a record beginning with a space, a stray quote mark or v=DMARC 1 is ignored.",
        "Tags are separated by semicolons, not commas. Unknown tags are ignored, and syntax errors in the rest of the record are meant to be discarded in favour of defaults. That is forgiving for optional tags and not at all forgiving for v and p.",
      ],
    },
    {
      h2: "Errors in the p tag",
      body: [
        "The p tag takes three values: none, quarantine and reject. A misspelling such as quarentine, or a value like p=block, is not valid. RFC 7489 section 6.6.3 says what a receiver does next. If the record has no valid p tag but the rua tag holds at least one valid reporting address, the receiver should behave as if p=none had been published. If there is no usable rua either, it applies no DMARC processing to the message at all.",
        "The result is easy to miss. A typo in p of a record with a good rua means you get reports but no enforcement, and a typo with no rua means neither. A similar rule applies when the sp tag is invalid.",
      ],
    },
    {
      h2: "Duplicates, quotes and long records",
      body: [
        "If the receiver finds more than one valid DMARC record, discovery stops and DMARC is not applied to the message. Check that you have one TXT record at _dmarc, not an old and a new one. Look at this alongside our guide to [multiple SPF records](/email-security/errors/multiple-spf-records-permerror), since the mistake is similar.",
        "Quote marks cause trouble when they are pasted twice. Most DNS panels add quotes themselves, so a value you typed with quotes can become a literal quote inside the text. Paste the plain value without quotes first, then read it back from a lookup tool. Long records with many rua addresses can be split into several quoted strings in one TXT entry, which RFC 7489 says a receiver must join together, but a panel that cuts mid-tag will break the record.",
      ],
    },
    {
      h2: "Check it the way a receiver does",
      body: [
        "Look up the TXT record at _dmarc.yourdomain with a DNS tool, copy exactly what it returns, and test it against the rules above: one record, starts with v=DMARC1, p second, valid p value, semicolons between tags, a valid mailto in rua. Our [DMARC generator](/tools/dmarc-generator) builds a record in the right order if you would rather start clean. Allow for DNS caching after any change, since a corrected record may take up to the old time to live before every receiver sees it.",
      ],
    },
  ],
  checklistHeading: "Diagnose a missing or invalid DMARC record",
  checklist: [
    "Look up the TXT record at _dmarc.yourdomain and note exactly what comes back.",
    "Confirm there is only one TXT record that begins with v=DMARC1.",
    "Check the host name your panel stored is _dmarc and not a doubled domain.",
    "Confirm the value starts with v=DMARC1 with no leading space or quote mark.",
    "Check that p is the second tag and holds none, quarantine or reject.",
    "Check that tags are separated by semicolons.",
    "Check that every rua address starts with mailto: and is a valid address.",
    "Remove stray quote marks pasted into the value.",
    "Save the change, wait for the time to live to pass and look it up again.",
    "Send a test message and confirm a DMARC result appears in the receiving headers.",
  ],
  faqs: [
    { q: "What happens to my mail if I have no DMARC record?", a: "RFC 7489 says receivers should not apply DMARC to messages from a domain that has no record. SPF and DKIM still run, but you have no stated policy and you receive no reports." },
    { q: "Does the order of tags really matter?", a: "Yes for the first two. The v tag must be first and the p tag second under the record format in RFC 7489. Other tags may appear in any order after them." },
    { q: "Can I have a DMARC record on a subdomain?", a: "Yes. A record at _dmarc.sub.yourdomain applies to that subdomain and takes priority over the main domain's record for mail from it." },
    { q: "Why does my checker say valid but receivers behave as if I have no policy?", a: "A checker may accept a record that a strict receiver rejects, such as one with a duplicate beside it, or the DNS answer may be cached. Look up the record from more than one resolver and check the reports for the policy a receiver actually saw." },
  ],
  sources: [
    { label: "RFC 7489, DMARC, sections 6.3 record format and 6.6.3 policy discovery", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "Google Workspace Help, set up DMARC", url: "https://support.google.com/a/answer/10032169" },
    { label: "Microsoft, set up DMARC in Microsoft 365", url: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure" },
    { label: "ASD, Essential Eight overview", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
  ],
  related: ["/tools/dmarc-generator", "/email-security/setup", "/email-security/errors", "/scan"],
  updated: "2026-12-01",
};

export default entry;
