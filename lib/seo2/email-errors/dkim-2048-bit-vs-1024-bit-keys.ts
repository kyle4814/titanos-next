import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dkim-2048-bit-vs-1024-bit-keys",
  label: "DKIM 2048 bit vs 1024 bit keys",
  title: "DKIM 2048 Bit vs 1024 Bit Keys: Which to Choose",
  metaDescription: "Choosing between 1024 and 2048 bit DKIM keys: what the standard requires, why longer keys need split DNS records and how to switch without losing mail.",
  h1: "DKIM 2048 bit vs 1024 bit keys: which should you use?",
  intro: [
    "A DKIM key is an RSA key pair, and its length in bits sets how hard it is to forge. The two sizes small businesses meet are 1024 and 2048. Longer keys are stronger, but they produce a longer public key that has to fit in a DNS record, and some DNS hosts handle that badly.",
    "The standard sets a floor and leaves the rest to you. This page explains what RFC 6376 and its update RFC 8301 require, the trade-off with DNS, and a safe way to move from one size to the other.",
  ],
  sections: [
    {
      h2: "What the standards say",
      body: [
        "RFC 6376 originally told signers to use keys of at least 1024 bits for long-lived keys, and allowed verifiers to treat shorter ones as unsafe. RFC 8301, which updated it in 2018, tightened this: signers must use RSA keys of at least 1024 bits, and verifiers must be able to validate keys from 1024 up to 4096 bits. It also says keys under 1024 bits must not be used for verification, and it retired the old rsa-sha1 signing algorithm in favour of rsa-sha256.",
        "So 1024 bits is the minimum that complies, and 2048 is what the standard suggests when you can use it. A 512 bit key from an old setup is no longer acceptable and should be replaced now.",
      ],
    },
    {
      h2: "The trade-off with DNS",
      body: [
        "A 1024 bit public key encodes to a string a little over 200 characters, which fits inside one 255 character DNS string. A 2048 bit key encodes to roughly 400 characters, so it needs to be split into two strings inside the one TXT record. RFC 6376 allows this, and receivers join the strings, but some control panels do not split long values for you.",
        "When the split is done wrongly, the result is a record that cannot be read, and the failure looks like a missing selector or a bad key. Our page on [keys too long for a DNS TXT record](/email-security/errors/dkim-key-too-long-for-dns-txt) covers the splitting steps in detail.",
        "Some DNS providers also limit the size of a TXT value or of the response. If yours does, ask for support or choose a host that handles it, rather than dropping back to a shorter key.",
      ],
    },
    {
      h2: "Which size to choose",
      body: [
        "Choose 2048 when your DNS host and sending service both accept it. Most mainstream providers do. Keep 1024 only where a specific tool cannot publish or sign with a longer key, and plan to replace that tool or move the sender.",
        "Do not change length in place on a live selector. Treat the change as a rotation: create a new key at 2048 bits under a new selector, publish it, switch signing and keep the old key for an overlap period. The steps are in our guide to [rotating keys and selectors](/email-security/errors/dkim-rotating-keys-and-selectors).",
        "If a service manages the key for you through a CNAME, the size is the vendor's choice. Ask what it uses.",
      ],
    },
    {
      h2: "How to check what you have",
      body: [
        "Look up each selector's TXT record. A checker can decode the p= value and report the key size, and the Authentication-Results and DKIM-Signature headers on a real message tell you which selector was used. Record the size of every key in your selector register, so the next review begins with facts.",
      ],
    },
  ],
  checklistHeading: "Check and upgrade your DKIM key length",
  checklist: [
    "List every selector in use and the service that signs with it.",
    "Look up each public key and note its length, using a decoding checker.",
    "Replace any key shorter than 1024 bits immediately.",
    "Confirm your DNS host can publish a TXT value split into two strings.",
    "Ask each service whether it supports 2048 bit keys.",
    "Generate the new 2048 bit key under a new selector name.",
    "Publish it, then test the lookup returns the whole key.",
    "Switch signing, confirm dkim=pass and keep the old key for several days.",
    "Remove the old record and update your selector register.",
    "Re-check key lengths at each yearly review.",
  ],
  faqs: [
    { q: "Is a 1024 bit DKIM key still valid?", a: "Yes. RFC 8301 sets 1024 bits as the minimum for signers, and verifiers must accept keys from 1024 to 4096 bits. A longer key is the better choice where you can use it." },
    { q: "Why does my 2048 bit key fail to publish?", a: "Usually the DNS host did not split the value into strings of 255 characters or fewer, or it truncated the record. Re-enter it in two strings or ask the host for help." },
    { q: "Should I use 4096 bits?", a: "The standard says verifiers must handle up to 4096, but the key is long, needs more DNS space and gives little practical gain for most mail. 2048 is the usual choice." },
    { q: "Does a longer key slow my mail?", a: "Signing and checking take slightly more computing, which is not noticeable for a small business." },
  ],
  sources: [
    { label: "RFC 8301, Cryptographic Algorithm and Key Usage Update to DKIM", url: "https://www.rfc-editor.org/rfc/rfc8301" },
    { label: "RFC 6376, DomainKeys Identified Mail (DKIM) Signatures, section 3.3.3 and 3.6.2", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
  ],
  related: ["/email-security/errors/dkim-key-too-long-for-dns-txt", "/email-security/errors/dkim-rotating-keys-and-selectors", "/email-security/errors/dkim-selector-not-found", "/free-audit", "/book"],
  updated: "2026-12-01",
};

export default entry;
