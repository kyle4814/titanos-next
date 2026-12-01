import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "what-is-the-difference-between-spf-dkim-and-dmarc",
  label: "SPF, DKIM and DMARC: the difference",
  title: "SPF vs DKIM vs DMARC: What Is the Difference?",
  metaDescription: "SPF lists who may send for your domain, DKIM signs each message, and DMARC checks both against the From address and sets the rule. How the three combine.",
  h1: "What is the difference between SPF, DKIM and DMARC?",
  intro: [
    "SPF, DKIM and DMARC are three separate DNS-based checks that work as one system. SPF publishes which servers may send email for your domain. DKIM attaches a digital signature to each message so the receiver can tell it was not altered and who vouched for it. DMARC connects both to the address a person sees in the From line, tells receivers what to do when the checks fail, and sends you reports.",
    "Each one answers a different question, and none of them is enough alone. This page explains what each record does, the one idea that ties them together (alignment), where each is weak, and the order to set them up in a small business.",
  ],
  sections: [
    {
      h2: "An analogy: the venue door, the wax seal and the house rule",
      body: [
        "Think of an email as a letter delivered to a corporate building. SPF is the guest list at the loading dock: the dock checks that the courier arriving is on the list of couriers your company uses. DKIM is the wax seal on the envelope: it shows who sealed the letter and that nobody opened it on the way. DMARC is the front desk rule: the name on the letterhead must match either the courier list or the seal, and if it matches neither, the desk follows your instruction to deliver, set aside or refuse it, then posts you a daily note about what happened.",
        "The analogy shows why DMARC exists. A courier can be on a list for a different company, and a seal can be genuine yet from a stranger. Without a rule that ties the check back to the name on the letterhead, a check can pass while the letter is still pretending to come from you.",
      ],
    },
    {
      h2: "SPF: who may send",
      body: [
        "Sender Policy Framework is defined in RFC 7208. You publish one TXT record on your domain that lists the servers and services allowed to send mail for it, for example your Microsoft 365 or Google Workspace tenant and your invoicing tool. The receiving server looks at the connecting server's IP address and the domain used in the hidden envelope sender (the MAIL FROM, or the HELO name if there is none), then reads that domain's record.",
        "The result is pass, fail, softfail, neutral, none or an error. SPF has two practical weaknesses. It checks the envelope domain, which is not the From address a person reads, so a scammer can pass SPF on their own domain while displaying yours. And it breaks when a message is forwarded, because the forwarding server is not on your list. RFC 7208 also limits a record to ten DNS lookups, a common cause of silent failure that our page on [too many DNS lookups in SPF](/email-security/errors/spf-too-many-dns-lookups) covers.",
      ],
    },
    {
      h2: "DKIM: who vouched for this message",
      body: [
        "DomainKeys Identified Mail is defined in RFC 6376. Your mail system signs selected headers and a hash of the body with a private key, and adds the signature to the message. The matching public key sits in your DNS at a name built from a selector, for example selector1._domainkey.yourbusiness.com.au. The receiver fetches the key and checks the signature. The domain that signed is named in the d= tag of the signature.",
        "DKIM survives forwarding when the message is unchanged, which SPF cannot do. Its weakness is that a valid signature only proves that some domain signed the message. The signing domain does not have to match the From address, so a criminal can sign mail with their own domain and still show yours. Each sending service you use, such as a newsletter tool, normally has its own selector and key. Our [Mailchimp walkthrough](/email-security/senders/mailchimp-spf-dkim-dmarc) shows how that looks for one provider.",
      ],
    },
    {
      h2: "DMARC: the rule that ties them together",
      body: [
        "Domain-based Message Authentication, Reporting and Conformance is specified in RFC 9989, published in May 2026 as the current standard, replacing the older RFC 7489. DMARC does not authenticate anything new. It asks whether SPF or DKIM passed and whether the domain they authenticated lines up with the domain in the visible From header. That match is called alignment. One aligned pass is enough, so a message passes DMARC if SPF passes and aligns, or DKIM passes and aligns.",
        "Alignment is relaxed by default, meaning mail.yourbusiness.com.au aligns with yourbusiness.com.au because they share the same organisational domain. Strict alignment demands an exact match. Your DMARC record also states a policy: p=none (monitor only), p=quarantine (treat as suspicious, usually the spam folder) or p=reject (refuse). The rua tag names the mailbox that receives aggregate reports, which show every system sending as your domain.",
      ],
      table: {
        caption: "What each record checks and where it is weak",
        head: ["Record", "Question it answers", "Where it lives", "Main weakness"],
        rows: [
          ["SPF", "Is this server allowed to send for the domain?", "One TXT record on the domain", "Breaks on forwarding; checks the envelope, not the From address"],
          ["DKIM", "Was this message signed, and is it unchanged?", "A TXT or CNAME record per selector", "The signing domain need not match the From address"],
          ["DMARC", "Does SPF or DKIM align with the From address, and what should happen if not?", "A TXT record at _dmarc", "Only protects you if receivers enforce it, and only after you move past p=none"],
        ],
      },
    },
    {
      h2: "Why the Australian Government asks for all three",
      body: [
        "The Australian Signals Directorate's Australian Cyber Security Centre says organisations should implement DMARC together with SPF and DKIM to stop criminals faking an email domain, and then monitor and enforce a quarantine or reject policy. The reason is practical. Fake invoices that appear to come from a supplier or from you are a standard way to move money or steal logins. The three records do not stop every phishing message, but they make exact impersonation of your own domain much harder.",
      ],
    },
  ],
  checklistHeading: "Setting up all three in the right order",
  checklist: [
    "List every service that sends email as your domain: your mailbox provider, invoicing, newsletters, booking, helpdesk and website forms.",
    "Publish a single SPF record that includes each of those services, and check that it stays within ten DNS lookups.",
    "Turn on DKIM signing in your mailbox provider and in each other sending service, using each one's own selector.",
    "Send a test message to a mailbox you control and read the headers for spf=pass and dkim=pass.",
    "Publish a DMARC record with p=none and a rua address you can read.",
    "Review the aggregate reports for two to four weeks and fix every legitimate sender that fails alignment.",
    "Move to p=quarantine, then to p=reject, once the reports show only mail you recognise failing.",
    "Add a no-senders policy (SPF -all and DMARC reject) to any domain you own but never send from.",
    "Re-check after you add a new sending tool, because each one needs its own authentication.",
  ],
  faqs: [
    {
      q: "Do I need all three, or is one enough?",
      a: "You need all three. SPF and DKIM supply the evidence, and DMARC is the only one of the three that ties that evidence to the From address and tells receivers what to do. Without DMARC, a pass on SPF or DKIM does not stop someone displaying your name.",
    },
    {
      q: "Will DMARC stop all fake emails pretending to be me?",
      a: "It stops exact-domain spoofing at receivers that enforce it, once your policy is quarantine or reject. It does not stop look-alike domains such as yourbusiness-au.com, or phishing sent from a genuine compromised mailbox. Staff training and multi-factor authentication cover those.",
    },
    {
      q: "What does p=none actually do?",
      a: "Nothing to delivery. It tells receivers to take no action on failures but still send you reports. It is the safe starting point, and the Australian Cyber Security Centre advises deploying it even before other controls are finished. Protection starts when you move to quarantine or reject.",
    },
    {
      q: "Can I check my own setup for free?",
      a: "Yes. Our free [email security scan](/scan) checks the public email security records on your domain, including SPF, DKIM and DMARC, using public DNS only.",
    },
  ],
  sources: [
    { label: "RFC 7208: Sender Policy Framework (SPF), IETF", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376: DomainKeys Identified Mail (DKIM) Signatures, IETF", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "RFC 9989: Domain-Based Message Authentication, Reporting, and Conformance (DMARC), IETF", url: "https://www.rfc-editor.org/rfc/rfc9989" },
    { label: "Australian Cyber Security Centre: How to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "Microsoft Learn: How email authentication works in Microsoft 365", url: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about" },
  ],
  related: ["/scan", "/tools/dmarc-generator", "/tools/spf-builder", "/email-security/errors/spf-too-many-dns-lookups", "/email-security/senders/mailchimp-spf-dkim-dmarc", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
