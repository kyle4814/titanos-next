import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dkim-body-hash-did-not-verify",
  label: "DKIM body hash did not verify",
  title: "DKIM Body Hash Did Not Verify: Footers and Gateways",
  metaDescription: "A DKIM body hash failure means the message changed after signing. Find the footer, disclaimer or gateway that edits mail and fix the order of steps.",
  h1: "DKIM body hash did not verify: what changed the message",
  intro: [
    "A DKIM signature includes a hash of the message body, written in the bh= tag. The receiver recalculates that hash on what arrived, and if the two differ it reports body hash did not verify. The plain meaning is that the body was altered after it was signed, even by a single character.",
    "In a small business the cause is almost always a system that adds something to outgoing mail: a legal disclaimer, a marketing footer, a link scanner or a mail archive. This page shows how to find the step that edits the message and how to put signing in the right place. The rules are in RFC 6376.",
  ],
  sections: [
    {
      h2: "What the hash covers",
      body: [
        "The signer takes the body, applies a canonicalisation, and hashes it. Canonicalisation smooths over trivial changes. The relaxed setting ignores differences in white space and folds trailing spaces, while the simple setting treats almost any change as a difference. Many services sign with relaxed for the body, but you cannot assume it.",
        "A signature can also carry an l= tag, which limits the hash to the first number of bytes of the body. This allows text to be added at the end without breaking the check, but RFC 6376 section 8.2 warns that it opens a way for others to add content to a signed message, so most senders leave it out.",
      ],
    },
    {
      h2: "Common places the body changes",
      body: [
        "Footers and disclaimers are the usual cause. If your mailbox platform signs the message and then a separate gateway appends a disclaimer on the way out, the body no longer matches. The same happens with tracking pixels added by a marketing tool, and with link rewriting by a security filter that replaces each URL with its own.",
        "Mailing lists and forwarding services edit subject lines and bodies. A list that adds a footer breaks the signature of every message it relays, which is the subject of our page on [DKIM after forwarding](/email-security/errors/dkim-fails-after-forwarding-and-mailing-lists).",
        "Line endings and encoding also matter. A system that converts the body between character sets, re-wraps long lines or changes line endings can alter bytes while the text looks identical to a reader. A device that sends by email through a relay can do this too.",
      ],
    },
    {
      h2: "How to find the culprit",
      body: [
        "Send a message from the affected system to a mailbox you control and look at the full headers. Count the Received lines to see every hop the message took. If a hop sits between your signer and the outside world, that hop is a suspect. Many mailbox platforms also show the failing reason in a header such as Authentication-Results, with body hash did not verify spelled out.",
        "Then test with the footer or filter switched off. If the result changes to pass, you have found the editor of the message.",
      ],
    },
    {
      h2: "Putting the steps in the right order",
      body: [
        "The fix is to make every change before the signature is applied. Configure the disclaimer or link rewriting to run first, and let the signing step be the last one before the message leaves your control. If the gateway that edits mail cannot go first, have it do the signing itself with a key published for your domain.",
        "If the system that changes the body is outside your control, such as a recipient's own filter, nothing you do can prevent it. Make sure SPF passes and aligns so DMARC still has one good route, and use the [DMARC alignment guide](/email-security/errors/dmarc-alignment-failure-spf-vs-dkim) to confirm.",
      ],
    },
  ],
  checklistHeading: "Trace and fix a DKIM body hash failure",
  checklist: [
    "Send a test message to an outside mailbox and open its full headers.",
    "Confirm the failure reads body hash did not verify and not a missing key.",
    "Note the c= canonicalisation setting in the DKIM-Signature header.",
    "List every system that touches outgoing mail after the mailbox platform.",
    "Switch off footers, link rewriting and tracking one at a time and re-test.",
    "Move the editing step ahead of the signing step.",
    "If an edit cannot move, make that system sign with your domain's key.",
    "Check printers and apps that send through a relay are routed through signing.",
    "Confirm dkim=pass on a fresh test and that the domain aligns with From.",
    "Re-test after any change to disclaimers or security filters.",
  ],
  faqs: [
    { q: "Is a body hash failure a security attack?", a: "Usually not. In small businesses it is nearly always a footer, filter or relay that edits the message. A message changed on purpose by an attacker would fail the same way, which is why the check exists." },
    { q: "Does relaxed canonicalisation solve it?", a: "It tolerates small changes in spacing and line folding, but not added text or rewritten links. Check what your signer uses, and still fix the order of steps." },
    { q: "Should I use the l= tag so footers are allowed?", a: "RFC 6376 warns against relying on it because it lets others add content to a signed message. Fixing the order of steps is safer." },
    { q: "Will SPF still pass if DKIM fails?", a: "It can. SPF checks the sending address, not the body, so a message may pass SPF and fail DKIM. DMARC needs one aligned pass." },
  ],
  sources: [
    { label: "RFC 6376, DomainKeys Identified Mail (DKIM) Signatures, sections 3.4, 3.5 and 8.2", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/email-security/errors/dkim-selector-not-found", "/email-security/errors/dkim-fails-after-forwarding-and-mailing-lists", "/email-security/errors/dmarc-alignment-failure-spf-vs-dkim", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
