import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dkim-rotating-keys-and-selectors",
  label: "Rotating DKIM keys and selectors",
  title: "Rotating DKIM Keys and Selectors Without Breaking Mail",
  metaDescription: "How and when to rotate DKIM keys using a new selector, with the overlap period that keeps mail signing and passing while the old key is retired.",
  h1: "Rotating DKIM keys and selectors without breaking your mail",
  intro: [
    "A DKIM private key sits on a mail server or with a sending service, and it can stay in use for years. The longer one key is in use, the more places it has been copied, and the more people who have had access to it have come and gone. Rotation means replacing it on purpose, before anything goes wrong.",
    "Done in the right order, rotation is invisible to your customers. Done in the wrong order, it makes every message fail DKIM until someone notices. RFC 6376 builds the mechanism in through selectors, and this page shows how to use them.",
  ],
  sections: [
    {
      h2: "Why selectors make rotation safe",
      body: [
        "A DKIM signature names its key with a selector, and the public key is published in DNS under that selector. Because the selector is part of the name, two keys can exist side by side: the old one at one selector and the new one at another. Signers choose which one to use, and receivers fetch whichever one the signature names.",
        "That gives you an overlap period. Publish the new key first, switch signing to it, then retire the old one only after mail signed with it has had time to be delivered and checked. RFC 6376 section 3.6.2 describes this arrangement.",
      ],
    },
    {
      h2: "The order of steps",
      body: [
        "First, generate a new key pair and choose a new selector, for example one that includes the year. Second, publish the new public key in DNS and test that it can be looked up. Do not touch the signer yet. Third, change the signer to use the new selector and private key, and send test messages to confirm dkim=pass.",
        "Fourth, leave the old public key in place for a period after the switch. Messages signed just before the change may sit in queues, be delayed by greylisting, or be re-checked later by a receiver, and they need the old key to verify. A few days is a common choice, though the standard sets no figure. Fifth, remove the old record. Removing it earlier, or overwriting it with the new key under the same selector, is the usual way rotation breaks mail.",
      ],
    },
    {
      h2: "When to rotate",
      body: [
        "There is no mandated schedule in the standard. Reasonable triggers are a fixed interval chosen by your IT provider, a staff member or supplier with key access leaving, a suspected leak of the private key, or a move to a new mail platform. Rotate straight away if you suspect the key has been exposed, and also remember to publish the old key as revoked by setting an empty p= value, so nobody can use it to forge signatures.",
        "If a sending service manages your key through a CNAME record, it normally rotates the key for you, and your job is only to keep the CNAME in place. Ask the vendor how often it does this.",
      ],
    },
    {
      h2: "What to record",
      body: [
        "Keep a small register: each selector, the service that signs with it, the key length, the date it was created and the date for review. When a selector appears in a failing message, the register tells you who owns it. Consider whether the new key should also be longer, which our page on [1024 versus 2048 bit keys](/email-security/errors/dkim-2048-bit-vs-1024-bit-keys) covers.",
      ],
    },
  ],
  checklistHeading: "Rotate a DKIM key safely",
  checklist: [
    "List every selector now in use and which service signs with each.",
    "Generate a new key pair and pick a new, dated selector name.",
    "Publish the new public key in DNS and confirm it can be looked up.",
    "Switch the signer to the new selector and private key.",
    "Send tests to outside mailboxes and confirm dkim=pass with the new selector.",
    "Keep the old public key published for several days after the switch.",
    "Check DMARC reports for any DKIM failures from your own sources.",
    "Remove the old record, or publish it with an empty p= if it may have leaked.",
    "Update your selector register with dates and owners.",
    "Set the next review date in the calendar.",
  ],
  faqs: [
    { q: "How often should DKIM keys be rotated?", a: "The standard sets no schedule. Pick an interval your IT provider can keep to, and rotate at once after a suspected leak or when someone with access leaves." },
    { q: "Can I reuse the same selector with a new key?", a: "It works only if you can swap the DNS record and the signer at the same instant, which you cannot. Using a new selector gives you an overlap and avoids a window of failures." },
    { q: "What happens to mail signed with the old key?", a: "It verifies as long as the old record is still published. Remove the record too soon and delayed messages fail." },
    { q: "Does my email service rotate keys for me?", a: "Some do, particularly when you publish a CNAME that points to their key. Check the vendor's help pages and keep the record in place." },
  ],
  sources: [
    { label: "RFC 6376, DomainKeys Identified Mail (DKIM) Signatures, sections 3.6.1 and 3.6.2", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/email-security/errors/dkim-selector-not-found", "/email-security/errors/dkim-2048-bit-vs-1024-bit-keys", "/email-security/errors/dkim-key-too-long-for-dns-txt", "/free-audit", "/book"],
  updated: "2026-12-01",
};

export default entry;
