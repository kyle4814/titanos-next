import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-txt-record-too-long-or-split-quotes",
  label: "DMARC TXT record too long or split",
  title: "DMARC TXT Record Too Long: 255 Characters and Quotes",
  metaDescription: "How the 255 character limit on a DNS TXT string affects long DMARC records, how to split a value into quoted strings and the quoting mistakes DNS panels cause.",
  h1: "DMARC TXT record too long: the 255 character limit and quotes",
  intro: [
    "A single string inside a DNS TXT record can hold at most 255 characters. A DMARC record with several report addresses can run past that, and then the panel either rejects it, truncates it or stores it badly. A record that is cut off or has stray quote marks inside the value fails DMARC syntax checks, and receivers may ignore it.",
    "Most DMARC records are short, so this only affects domains with long address lists or extra tags. This page explains the limit, how splitting works, and the quoting habits of common DNS panels, so you can publish a long record that reads correctly.",
  ],
  sections: [
    {
      h2: "The limit and how splitting works",
      body: [
        "DNS stores a TXT record as one or more character strings, each limited to 255 bytes, as set out in RFC 1035. A record that needs more room is written as several strings in a row. A receiving system joins the strings together, with nothing added between them, before reading the value. RFC 7208 section 3.3 states this for SPF and RFC 6376 section 3.6.2.2 does so for DKIM keys, and DMARC records are read the same way in practice.",
        "In zone file notation the strings are shown as separate quoted pieces on one line. The quotes belong to DNS, not to the record value. The text a DMARC parser sees is the contents of the strings joined together, so the version tag must still start the joined text, as in v=DMARC1.",
      ],
    },
    {
      h2: "When a DMARC record gets long",
      body: [
        "A basic record is well under the limit. The usual cause of length is the rua and ruf tags holding several mailto addresses, particularly when a reporting service gives long addresses. Adding an sp tag, a pct tag and two alignment tags makes it longer again. If your record is approaching 255 characters, ask whether every address earns its place. One reporting address is often enough, and a service can forward to others.",
        "Our [DMARC generator](/tools/dmarc-generator) lets you see the length as you build the value. For the opposite problem of long keys, our page on [DKIM keys that are too long for a DNS TXT record](/email-security/errors/dkim-key-too-long-for-dns-txt) covers the same splitting rule for signatures.",
      ],
    },
    {
      h2: "How DNS panels handle quotes",
      body: [
        "Panels differ, and this is where most breakage happens. Some add the surrounding quotes for you, so typing your own produces literal quote characters inside the value and breaks the version tag. Some split long values automatically. Some require you to do the splitting yourself by entering quoted pieces separated by a space. A few reject anything over 255 characters outright.",
        "Never paste a value with smart quotes from a word processor or email, since curly quotes are different characters from straight ones and will be stored as part of the text. Do not add a space inside a piece unless the space belongs in the value, and do not break a string in the middle of a tag name or an address if the panel does not join pieces cleanly.",
      ],
    },
    {
      h2: "Checking the result",
      body: [
        "Look up the TXT record with a DNS tool and read the answer. Some tools show the separate strings and some show the joined value. Make sure the joined value starts with v=DMARC1, has no quote characters inside it and ends with the last tag you intended. If your record is a single string under the limit, none of this applies, and you can publish it as it is.",
      ],
    },
  ],
  checklistHeading: "Publish a long DMARC record correctly",
  checklist: [
    "Count the characters in your intended DMARC value.",
    "Shorten it first by removing tags or addresses you do not need.",
    "If it is still over 255, check your panel's help for how it handles long values.",
    "Copy the value from a plain text editor, not a word processor.",
    "Type quotes only if the panel does not add them for you.",
    "If splitting by hand, break the value into pieces of up to 255 characters.",
    "Put each piece in straight quotes with a space between pieces.",
    "Save and look the record up with a DNS tool.",
    "Confirm the joined value starts with v=DMARC1 and has no quote marks inside.",
    "Check that reports and policy still work after a day.",
  ],
  faqs: [
    { q: "Is the 255 limit for the whole record or one string?", a: "For one string. A TXT record can hold several strings, and receivers join them together, as RFC 1035 and RFC 7208 describe." },
    { q: "Why does my DMARC record show quote marks in the value?", a: "The panel probably added its own quotes around yours, so the stored text contains literal quote characters. Remove the ones you typed." },
    { q: "Should I split a short record to be safe?", a: "No. A value under 255 characters should be a single string. Splitting adds a chance of error." },
    { q: "Does splitting affect how receivers read the policy?", a: "Not when done correctly, because the strings are joined before parsing. A split in the wrong place or an added space can still break a tag." },
  ],
  sources: [
    { label: "RFC 1035, Domain Names, character strings", url: "https://www.rfc-editor.org/rfc/rfc1035" },
    { label: "RFC 7208, SPF, section 3.3 multiple strings", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376, DKIM, section 3.6.2.2", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ASD, email hardening guidance", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
  ],
  related: ["/email-security/errors/dkim-key-too-long-for-dns-txt", "/email-security/errors/dmarc-record-not-found-or-invalid", "/tools/dmarc-generator", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
