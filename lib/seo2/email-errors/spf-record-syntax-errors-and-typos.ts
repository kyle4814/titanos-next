import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spf-record-syntax-errors-and-typos",
  label: "SPF syntax errors and typos",
  title: "SPF Syntax Errors and Typos: Reading a Failing Record",
  metaDescription: "A single typo can turn your SPF record into a permerror. See the common syntax mistakes, how to read a failing record and how to fix it safely.",
  h1: "SPF syntax errors and typos: how to read a failing record",
  intro: [
    "An SPF record is a single line of text, and receiving servers read it strictly. If the line contains a term the standard does not recognise, the whole check ends in a permanent error, called a permerror. Receivers treat that as a failure, so mail from a perfectly legitimate sender can be filtered or refused because of one stray character.",
    "This page walks through the mistakes we see most often in small business DNS, how to read a failing record from left to right, and how to correct it without taking your email offline. The rules come from RFC 7208, the SPF standard.",
  ],
  sections: [
    {
      h2: "What a valid record looks like",
      body: [
        "A record starts with the version tag v=spf1, followed by a space, then a list of terms separated by single spaces, and usually ends with an all term. Each term is a mechanism such as ip4, include, a or mx, or a modifier such as redirect. Mechanisms can carry a qualifier in front: plus, minus, tilde or question mark. If no qualifier is given, plus is assumed.",
        "RFC 7208 section 4.6 sets out this grammar. Anything that does not fit it, including an unknown mechanism name, makes evaluation stop with a permerror. The parser does not skip what it does not understand, which is why a small slip has such a large effect.",
      ],
    },
    {
      h2: "The mistakes we see most",
      body: [
        "Typing the version wrongly is the first. The tag must be exactly v=spf1 in lower case with nothing in front of it. A stray space, a missing equals sign or v=spf2 means receivers do not treat the record as SPF at all, so the result is none rather than a pass.",
        "Misspelt mechanisms come next, such as includes instead of include, or ip4 followed by a colon and a hostname instead of an address. Related to that are bad address ranges: an ip4 value needs a dotted address with an optional slash and a prefix length from 0 to 32, so a value like 203.0.113.256 is invalid.",
        "DNS editors cause a third group of errors. Some control panels wrap long values in quotation marks and split them into several strings. That is normal and receivers join the pieces, but a quote mark pasted inside the value, or smart quotes copied from a word processor, will corrupt it. A missing space between two terms, or two spaces typed where one belongs in a copied template, can also cause trouble depending on how the value was stored.",
        "Finally, the all term must be last. Terms placed after it are never evaluated, which hides sender entries you thought were active.",
      ],
    },
    {
      h2: "How to read a failing record",
      body: [
        "Copy the TXT value exactly as published, then split it at each space so that every term sits on its own line. Check the first term is v=spf1. For each remaining term, ask three questions: is the mechanism name one the standard defines, does it have the value it needs, and is the value well formed. A hostname after include or a should look like a domain, and an address after ip4 should be four numbers from 0 to 255.",
        "Then test the mechanisms that point elsewhere. An include that names a domain with no SPF record produces a permerror under RFC 7208, because the standard says the included domain must publish one. So a typo in a provider's domain name, or an include for a service that has since removed its record, fails in the same way as bad syntax.",
      ],
    },
    {
      h2: "Fixing it without breaking mail",
      body: [
        "Keep a copy of the current value before changing anything. Correct one thing at a time and re-test between edits, because DNS changes can take up to the time to live of the old record to reach every receiver. Lower the TTL to a few minutes before you start if your DNS host allows it.",
        "If you cannot tell which term is wrong, rebuild the record from a known list of senders instead of editing the broken line. Our [SPF builder](/tools/spf-builder) produces the string for the common providers and counts lookups, so you avoid the separate [10 lookup limit](/email-security/errors/spf-too-many-dns-lookups) while you are there.",
        "A syntax repair is only one layer. Once SPF evaluates cleanly, check that your sending services also sign with DKIM, because DMARC needs only one of the two to pass and aligned.",
      ],
    },
  ],
  checklistHeading: "Check an SPF record for syntax errors",
  checklist: [
    "Copy the published TXT value exactly and save it as a backup.",
    "Confirm the domain has one SPF record only, not two.",
    "Check the value begins with v=spf1 in lower case, with no leading characters.",
    "Split the value at each space and put one term on every line.",
    "Check every mechanism name against the list in RFC 7208 section 5.",
    "Check each ip4 address has four numbers from 0 to 255 and a valid prefix length.",
    "Look for pasted smart quotes, stray quote marks or double spaces.",
    "Check that each include names a domain that publishes its own SPF record.",
    "Move the all term to the end and pick the qualifier you intend.",
    "Publish the fix, wait out the old TTL, then send a test and read spf=pass in the headers.",
  ],
  faqs: [
    { q: "What is the difference between a permerror and a fail?", a: "A fail means the record was read correctly and the sending server is not authorised. A permerror means the record could not be evaluated at all, for example because of a syntax fault. Receivers treat both as failures, but only a permerror points to a mistake in your record." },
    { q: "Does a typo in SPF stop all my email?", a: "Not necessarily. Many receivers deliver the message and mark it down, and DKIM may still carry a DMARC pass. Strict receivers and a DMARC policy of quarantine or reject can filter or refuse the mail, so treat it as urgent." },
    { q: "Can I use more than one string in the TXT value?", a: "Yes. RFC 7208 says receivers join multiple strings in one record without adding spaces. This is how long records are published. Keep each string within the 255 character limit and check the joined result reads correctly." },
    { q: "Why does my checker say none instead of an error?", a: "A record that does not start with exactly v=spf1 is not recognised as SPF, so the result is none. Check for a misspelt tag or extra characters in front of it." },
  ],
  sources: [
    { label: "RFC 7208, Sender Policy Framework, sections 4.6 and 5 (syntax and mechanisms)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/tools/spf-builder", "/email-security/errors/spf-too-many-dns-lookups", "/email-security/errors/multiple-spf-records-permerror", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
