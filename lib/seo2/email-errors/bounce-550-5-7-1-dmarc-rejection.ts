import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "bounce-550-5-7-1-dmarc-rejection",
  label: "Bounce 550 5.7.1 DMARC rejection",
  title: "Bounce 550 5.7.1 DMARC Rejection: Read and Fix It",
  metaDescription: "How to read a 550 5.7.1 bounce that mentions DMARC, what the receiving server is telling you, and how to fix the sender so your mail is accepted again.",
  h1: "Bounce 550 5.7.1 DMARC rejection: how to read it and fix the sender",
  intro: [
    "A bounce that starts with 550 5.7.1 and mentions DMARC means the receiving server refused your message because it failed authentication and the policy on the sending domain asked for rejection. The message was not lost in transit. It was turned away at the door, and the bounce tells you why.",
    "This page explains the parts of the code, where to find the useful line in the bounce, and how to fix the sending service. It is general information for owners and IT providers.",
  ],
  sections: [
    {
      h2: "What the numbers mean",
      body: [
        "The first number, 550, is an SMTP reply code. A 5 at the start marks a permanent failure, so the sending server will not retry. The enhanced status code 5.7.1 sits in a class of codes for delivery that is refused on policy grounds, and receivers use it for many reasons, not only DMARC. The wording after it matters more than the number.",
        "Look for text such as unauthenticated email is not accepted from this domain, or message rejected due to DMARC policy, or a reference to the sender's domain publishing a reject policy. Providers write their own messages, so the phrasing differs between Google, Microsoft and smaller receivers.",
        "The same code appears for other causes, such as a blocklisted sending address or a relay that needs authentication. If the bounce does not mention DMARC, SPF or DKIM, do not assume it is a DMARC problem.",
      ],
    },
    {
      h2: "Work out whose domain failed",
      body: [
        "DMARC acts on the domain in the visible From address. If the bounce is for mail you sent as your own domain, your DMARC policy may be rejecting your own failing sender. If you are a customer replying to a business that has strict DMARC, the failure may sit in how your mail system re-sends their messages.",
        "Open the bounce message and find any Authentication-Results or diagnostic lines the receiver included. A line such as dmarc=fail with spf=pass but not aligned tells you the exact fault. Our page on [reading headers](/email-security/errors/email-header-analysis-spf-dkim-dmarc-pass-fail) explains these fields.",
      ],
    },
    {
      h2: "The usual causes",
      body: [
        "The most common cause is a third party sending as your domain without DKIM signing set up for it. Typical examples are an invoicing tool, a CRM, a marketing platform or a website form plugin. The mail passes for the service's own domain, but not for yours, so DMARC fails on alignment.",
        "A second cause is a mail system that rewrites messages, for example by adding a footer after signing, which breaks the DKIM signature. A third is a new SPF record that dropped a sender or went over the 10 lookup limit described in RFC 7208.",
        "Mail forwarded through another address can also fail. The forwarder's server is not in your SPF record and the receiver may not see an intact signature.",
      ],
    },
    {
      h2: "Fix the sending service",
      body: [
        "Check the sender's setup page for a domain authentication option. It will give you DNS records, normally CNAME or TXT entries, to publish on your domain. After they propagate, switch signing on in the service and send a test. The goal is dkim=pass with d= set to your domain, which is enough on its own for DMARC to pass.",
        "While you repair it, you can reduce the policy from reject to quarantine so that mail is filtered instead of refused. See our page on [mail going to spam after reject](/email-security/errors/emails-going-to-spam-after-dmarc-reject) for the recovery order. After the fix, resend the messages that bounced, since they will not be retried by themselves.",
      ],
    },
    {
      h2: "When the problem is not yours",
      body: [
        "If you sent from a correctly authenticated system and still receive 550 5.7.1, ask the recipient's administrator for the full rejection text. Receivers sometimes combine DMARC with their own reputation checks. Quote the time, the message ID and the sending address, which helps their team find the log entry.",
      ],
    },
  ],
  checklistHeading: "Fixing a 550 5.7.1 DMARC bounce",
  checklist: [
    "Copy the full bounce text, including any lines the receiver added.",
    "Confirm the bounce mentions DMARC, SPF or DKIM and is not a blocklist or relay message.",
    "Note which domain is in the From line of the failed message.",
    "Identify the service or server that actually sent it.",
    "Look up the _dmarc record on the From domain and note p=.",
    "Check whether the sender signs with DKIM using your domain in d=.",
    "Publish the DKIM records the service supplies and enable signing.",
    "Check SPF includes the service and stays within 10 lookups.",
    "Send a test message and read Authentication-Results for dmarc=pass.",
    "Resend the messages that bounced.",
  ],
  faqs: [
    { q: "Does 5.7.1 always mean DMARC?", a: "No. It is a general policy refusal code. Only the text of the bounce tells you whether DMARC, SPF, DKIM, a blocklist or a relay rule caused it." },
    { q: "Will the sending server retry a 550 bounce?", a: "No. A 5 class reply is a permanent failure, so you need to fix the cause and send the message again." },
    { q: "Can I fix this by changing my DMARC policy?", a: "Lowering the policy lets mail through while you repair the sender, but the lasting fix is to authenticate the sender so DMARC passes." },
    { q: "Why did mail work last month?", a: "The policy may have moved to reject, a service may have changed its sending servers, or a DNS edit may have broken SPF. Compare your records with an earlier copy." },
  ],
  sources: [
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208, Sender Policy Framework", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 5322, Internet Message Format", url: "https://www.rfc-editor.org/rfc/rfc5322" },
    { label: "Australian Cyber Security Centre, guidance for business", url: "https://www.cyber.gov.au/resources-business-and-government" },
  ],
  related: ["/email-security/errors", "/tools/dmarc-generator", "/tools/spf-builder", "/book"],
  updated: "2026-12-01",
};

export default entry;
