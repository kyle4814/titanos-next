import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "arc-authenticated-received-chain-explained",
  label: "ARC, Authenticated Received Chain",
  title: "ARC (Authenticated Received Chain) Explained",
  metaDescription: "What ARC under RFC 8617 does for forwarded mail and mailing lists, the three headers it adds, and what a small business can and cannot do about it.",
  h1: "ARC, the Authenticated Received Chain, explained for small business",
  intro: [
    "ARC is a method that lets a server that forwards or alters a message record what the authentication results were when the message arrived. It is defined in RFC 8617. It exists because forwarding often breaks SPF and DKIM, so a legitimate message can fail DMARC through no fault of the original sender.",
    "ARC is mostly a matter for mail providers and forwarders, not for a business owner's DNS. It is still worth understanding, because it explains some failures you cannot fix and a header you may see when you investigate.",
  ],
  sections: [
    {
      h2: "The problem ARC addresses",
      body: [
        "SPF checks that the server delivering a message is allowed by the sending domain. When a message is forwarded, the delivering server is the forwarder, which the original domain never listed, so SPF fails. DKIM can survive forwarding, but a mailing list that adds a footer or changes the subject breaks the signature.",
        "DMARC needs either SPF or DKIM to pass in alignment. After forwarding, both can fail. A strict policy then asks the final receiver to reject a message that was entirely legitimate when first sent. This is the reason the DMARC specification, RFC 7489, acknowledges that mailing lists and forwarders are a known difficulty.",
      ],
    },
    {
      h2: "What ARC adds to a message",
      body: [
        "Each ARC-aware server that handles the message adds a set of three headers, numbered in sequence with an instance number. ARC-Authentication-Results records the SPF, DKIM and DMARC outcome the server saw. ARC-Message-Signature signs the message as it stood when that server received it. ARC-Seal signs the previous ARC headers, so the chain cannot be edited without detection.",
        "The final receiver can validate the chain. If every link is intact and it trusts the servers that sealed it, it may decide to accept the message although its own SPF and DKIM checks fail. That decision stays with the receiver. ARC is evidence and not an override.",
      ],
    },
    {
      h2: "What ARC does not do",
      body: [
        "ARC does not make a message pass DMARC. The DMARC result still shows fail. ARC gives the receiver information it can weigh when deciding what to do with the failure. A receiver that does not trust the sealing server will ignore the chain, which is sensible, since a spammer can also create ARC headers.",
        "It also does nothing for your own sending. If your invoicing tool fails DMARC, ARC will not help, because the problem is at the source. Fix that with DKIM signing for your domain, as covered in our page on [DKIM and forwarding](/email-security/errors/dkim-fails-after-forwarding-and-mailing-lists).",
      ],
    },
    {
      h2: "What you can do as a business",
      body: [
        "You cannot publish an ARC record. There is nothing to add to your DNS. What you can do is choose mail providers that support ARC when they forward, and make sure your own outbound mail carries a DKIM signature for your domain, since an intact signature survives many forwards.",
        "If you run forwarding rules, for example a shared address that forwards to staff personal accounts, expect some of that mail to fail DMARC if your policy is reject. Where practical, deliver to a mailbox or shared inbox instead of forwarding to outside addresses. Our page on [forwarding and SPF](/email-security/errors/email-forwarding-breaks-spf) covers the options.",
        "When reading headers, ARC lines appear above or below the usual authentication results. They are a record of the path, useful when you are tracing why a forwarded message failed. See our guide to [reading headers](/email-security/errors/email-header-analysis-spf-dkim-dmarc-pass-fail).",
      ],
    },
    {
      h2: "Should you worry about it?",
      body: [
        "For most small businesses the answer is no. ARC is in the background and large providers handle it. The practical lesson is that a strict DMARC policy is safe when your own senders are properly signed, and that a small share of forwarded mail may still be affected. Watch your reports, since they show forwarding patterns.",
      ],
    },
  ],
  checklistHeading: "Living with forwarding and ARC",
  checklist: [
    "Check which mailboxes at your business automatically forward to outside addresses.",
    "Replace outside forwarding with delegated access or a shared mailbox where you can.",
    "Make sure every sending service signs with DKIM for your domain.",
    "Read aggregate DMARC reports and look for failures that come from large forwarders.",
    "If a recipient reports missing mail, ask for the full headers of a message that did arrive.",
    "Look for ARC-Seal lines in those headers to see the forwarding path.",
    "Confirm your mail provider says it supports ARC for forwarded mail.",
    "Keep the DMARC policy at quarantine for a while if forwarding failures are frequent.",
    "Raise to reject only after the reports show failures are small and explained.",
  ],
  faqs: [
    { q: "Do I need an ARC record in my DNS?", a: "No. ARC is added to messages by servers that handle them, so there is no domain record to publish." },
    { q: "Does ARC make forwarded mail pass DMARC?", a: "No. The DMARC result is unchanged. ARC lets a receiver see the earlier results and decide whether to trust them." },
    { q: "Which providers support ARC?", a: "Several large mailbox providers publish that they sign or validate ARC. Check your provider's documentation for the current position." },
    { q: "Is ARC the same as DKIM?", a: "No. DKIM signs a message from the original sender. ARC signs the record of authentication results by an intermediate server." },
  ],
  sources: [
    { label: "RFC 8617, The Authenticated Received Chain (ARC) Protocol", url: "https://www.rfc-editor.org/rfc/rfc8617" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208, Sender Policy Framework", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "Australian Cyber Security Centre, guidance for business", url: "https://www.cyber.gov.au/resources-business-and-government" },
  ],
  related: ["/email-security/errors", "/tools/dmarc-generator", "/email-security/setup", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
