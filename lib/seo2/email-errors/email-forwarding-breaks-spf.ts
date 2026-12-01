import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "email-forwarding-breaks-spf",
  label: "Forwarding breaks SPF",
  title: "Why Email Forwarding Breaks SPF (and What SRS Does)",
  metaDescription: "Why an auto forwarded email fails SPF even when the sender did everything right, how sender rewriting helps, and what it means for your DMARC results.",
  h1: "Why forwarding breaks SPF, and what that means for DMARC",
  intro: [
    "SPF checks the machine that handed the message to the receiver, not the person who wrote it. When a message is forwarded, that machine is the forwarder's server, which your SPF record has never authorised. The check fails at the final destination even though the original sender did nothing wrong.",
    "This is a design property of SPF, noted in RFC 7208 itself, and it is why DKIM exists as the second route to a DMARC pass. Below is what happens step by step, how a forwarder can repair its half with sender rewriting, and how you should read the failures that show up in your own reports.",
  ],
  sections: [
    {
      h2: "What happens to a forwarded message",
      body: [
        "Say a client at a business address writes to you at your domain, and your domain automatically forwards everything to a personal mailbox. The client's mail server delivers to your server, which passes with the client's SPF record because the client's server is on the list. Your server then relays the same message to the personal mailbox, keeping the original envelope sender, the address in MAIL FROM that SPF reads.",
        "The personal mailbox provider now runs the SPF check. It sees a connection from your server's address and looks up the client's SPF record for the client's domain. Your server is not in it, so the result is fail or softfail. The message is genuine and the original authentication was fine; the path changed after the check that mattered.",
      ],
    },
    {
      h2: "What the standard says about it",
      body: [
        "Section 10.3 of RFC 7208 describes mediators, a category that includes forwarders and mailing lists. It states that SPF evaluation is based on the address of the last sending server, so the mediator's address is used rather than the original sender's, and that if the mediator keeps the original envelope address the evaluation will fail unless mitigations are applied.",
        "Appendix D.2 lists those mitigations. The main one is for the forwarder to rewrite MAIL FROM into its own domain, so the check runs against a record the forwarder controls. The standard adds that bounces then have to be passed back to the original sender by the forwarding service, and that schemes to do so vary in complexity. The common name for such a scheme is the Sender Rewriting Scheme, or SRS.",
      ],
    },
    {
      h2: "What sender rewriting fixes and what it does not",
      body: [
        "With rewriting, the forwarded copy carries an envelope sender at the forwarder's domain. The forwarder's SPF record authorises its own servers, so SPF passes at the final destination. That prevents the plain SPF failure and the rejections that can follow from a hard fail.",
        "It does not give the message a DMARC pass by itself. DMARC compares the domain SPF authenticated with the domain in the visible From address. After rewriting, SPF authenticated the forwarder's domain, which differs from the client's From domain, so SPF passes without aligning. The only route left to DMARC is a DKIM signature from the client's domain that survived the trip, which it will if the forwarder left the message unchanged.",
      ],
    },
    {
      h2: "What it means for DMARC",
      body: [
        "For the original sender, forwarded mail is a known blind spot. If their DKIM is valid and aligned, DMARC passes through the forwarder. If they relied on SPF alone, or the forwarder edited the message, both identifiers fail and the policy in their DMARC record applies. That is one reason senders on p=reject sometimes hear that forwarded mail went missing.",
        "RFC 7489 says a receiver can consult outside information before enforcing a policy, and gives the example of a message from a known and trusted forwarder that happens to break both SPF and DKIM, where the receiver may choose to ignore the domain owner's policy. Large providers also apply their own heuristics, so the outcome varies by destination.",
        "For you as a forwarder, the practical advice is to prefer a copy over an automatic forward where you can. Mailbox providers often offer shared mailboxes, delegated access or add the second address as an account, which avoids relaying under someone else's identity.",
      ],
    },
    {
      h2: "How to read it in your own reports",
      body: [
        "In DMARC aggregate reports, forwarding appears as rows where SPF failed, DKIM passed and the source address belongs to a service you do not recognise, often a university, a professional association or a personal mailbox provider. Treat those as the forwarding noise to expect. A row where both fail from an address you cannot account for is the one to investigate, because that is what spoofing looks like.",
      ],
    },
  ],
  checklistHeading: "Handle forwarded mail without weakening your protection",
  checklist: [
    "Confirm every sender on your domain signs with DKIM using your own domain, so forwarded copies still pass.",
    "Keep SPF correct for direct mail, but do not expect it to survive a forward.",
    "Read your DMARC aggregate reports for rows where SPF failed and DKIM passed from unfamiliar sources.",
    "Treat those rows as forwarding, and treat rows where both fail from unknown sources as suspicious.",
    "If your own staff auto forward to personal mailboxes, ask them to stop and use delegated access instead.",
    "If you run a forwarding service, check whether it rewrites the envelope sender before relaying.",
    "Do not publish a permissive SPF record to compensate, such as adding forwarder addresses to it.",
    "Move DMARC to enforcement only after DKIM alignment is confirmed for every real sender.",
  ],
  faqs: [
    { q: "Is my SPF record wrong if forwarded mail fails?", a: "No. SPF authorises your servers only, and a forwarder's server is not yours. RFC 7208 describes this as an expected effect of mediators." },
    { q: "Should I add the forwarder to my SPF record?", a: "Generally no. You would be authorising a third party to send as your domain, which widens who can impersonate you. Rely on DKIM for forwarded mail instead." },
    { q: "Does a softfail still get delivered?", a: "Often yes, but the outcome depends on the receiving provider and on your DMARC policy. Hard fail records and enforced DMARC policies are where forwarded mail is most at risk of being rejected." },
    { q: "Does SRS fix DMARC for forwarded mail?", a: "It fixes the SPF failure at the destination, but the rewritten address is in the forwarder's domain, so SPF does not align with your From address. A surviving DKIM signature is what carries the DMARC pass." },
  ],
  sources: [
    { label: "RFC 7208, SPF, section 10.3 and appendix D.2 on mediators", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 7489, DMARC, section 10 and policy enforcement", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "Google, email sender guidelines FAQ", url: "https://support.google.com/a/answer/14229414" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
  ],
  related: ["/tools/spf-builder", "/email-security/errors/dkim-fails-after-forwarding-and-mailing-lists", "/email-security/errors", "/scan"],
  updated: "2026-12-01",
};

export default entry;
