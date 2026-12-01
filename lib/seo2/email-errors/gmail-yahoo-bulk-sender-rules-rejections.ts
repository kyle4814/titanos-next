import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "gmail-yahoo-bulk-sender-rules-rejections",
  label: "Gmail and Yahoo bulk sender rules",
  title: "Gmail and Yahoo Bulk Sender Rules and Rejection Codes",
  metaDescription: "What Gmail and Yahoo require of bulk senders: the 5,000 per day threshold, one click unsubscribe, the 0.30 percent spam rate, and how to read the bounce codes.",
  h1: "Gmail and Yahoo bulk sender rules: what they require and how to read the rejections",
  intro: [
    "Since February 2024 Gmail and Yahoo have required more from anyone sending marketing or subscribed email in volume: SPF and DKIM, a published DMARC record, aligned domains, one click unsubscribe and a spam complaint rate that stays low. Google defines a bulk sender as one that sends more than 5,000 messages a day to Gmail addresses. Yahoo publishes its own list of bulk sender requirements without a stated number.",
    "Most Australian small businesses send far fewer than 5,000 a day, so the strictest rules may not apply to you, but several apply to everyone, and Gmail's status as a bulk sender is permanent once reached. This page sets out what each provider asks, what the numbers mean and how to decode the error messages when mail is refused.",
  ],
  sections: [
    {
      h2: "What applies to every sender",
      body: [
        "Google's email sender guidelines ask all senders to set up SPF or DKIM for the sending domain, to have valid forward and reverse DNS records for sending servers, to use a TLS connection, to keep spam rates reported in Postmaster Tools below 0.3 percent, to follow the Internet Message Format standard, RFC 5322, and not to impersonate Gmail From headers.",
        "That already catches many small senders. A website contact form that sends through a shared hosting server with no authentication, a scanner emailing from a personal address on your domain or an old CRM using its own relay can fail these basics regardless of volume.",
      ],
    },
    {
      h2: "What applies once you pass 5,000 a day",
      body: [
        "Google adds for senders above 5,000 messages a day: SPF and DKIM together, a DMARC record for the sending domain (a policy of none is allowed), alignment between the From domain and either the SPF or the DKIM domain, and support for one click unsubscribe plus a clearly visible link in the body of marketing and subscribed messages. Transactional messages such as receipts and password resets are not required to carry the one click mechanism.",
        "Google's FAQ explains how counting works. Messages from the same primary domain are added together, including subdomains, so 2,500 from the main domain and 2,500 from a newsletter subdomain add up to 5,000 for the same sender, and a sender that reaches the threshold even once is permanently treated as a bulk sender. Yahoo asks bulk senders for SPF and DKIM, a valid DMARC policy of at least p=none that passes, a functioning list unsubscribe header that supports one click, and unsubscribes honoured within two days.",
      ],
    },
    {
      h2: "One click unsubscribe, in practice",
      body: [
        "One click unsubscribe is a pair of message headers, List-Unsubscribe and List-Unsubscribe-Post, defined for this purpose in RFC 8058. The second carries the fixed value List-Unsubscribe=One-Click, and the first holds an HTTPS address that the mail program contacts to remove the person without asking them to log in or answer anything. RFC 8058 also requires that a DKIM signature cover both headers. Most newsletter platforms add these for you, so check the platform's setting rather than building it by hand.",
        "The visible footer link is a separate requirement, and Yahoo asks that unsubscribes are honoured within two days. Google's FAQ recommends fulfilling requests within 48 hours.",
      ],
    },
    {
      h2: "The 0.30 percent spam rate",
      body: [
        "Both providers use 0.3 percent as the line. Google measures it daily in Postmaster Tools, and its guidance is to stay below 0.10 percent and to avoid ever reaching 0.30 percent. Yahoo's guidance is to keep it below 0.3 percent, calculated from mail delivered to the inbox. In plain terms, three complaints per thousand messages is the ceiling, and one per thousand is the target.",
        "The number only means something with volume. A list of 400 people can reach 0.30 percent with a single complaint, so small senders should treat it as a reason to send only to people who asked, remove non responders and make unsubscribing easy.",
      ],
    },
    {
      h2: "Reading the bounce",
      body: [
        "Gmail's reference for SMTP errors separates temporary codes, which start with 4 and mean the message was delayed or rate limited, from permanent codes starting with 5, which mean it was rejected. A 550 5.7.26 means the message was blocked because the sender is unauthenticated, having failed both SPF and DKIM, and 421 4.7.26 is the delayed version of the same problem. A 550 5.7.1 can indicate a message that Gmail judges likely to be unsolicited or that it has rate limited, and a 421 4.7.28 points to an unusual rate of unsolicited mail from the source. The 5.7.25 family relates to missing reverse DNS on the sending server.",
        "Yahoo groups its errors by category. Codes in the TS series are temporary, and Yahoo's advice is that a server may retry later. A 5xx error is permanent and should not be retried. For causes such as failed DMARC or DKIM, a blocklist listing or poor reputation, read the full text of the response, because the readable sentence names the reason.",
      ],
    },
  ],
  checklistHeading: "Get ready for Gmail and Yahoo as a small sender",
  checklist: [
    "List every system that sends email as your domain, including forms, scanners, CRM and invoicing.",
    "Confirm each sender is covered by SPF or DKIM that aligns with your From domain.",
    "Publish a DMARC record, even at p=none, with a reporting address you read.",
    "Check that your newsletter platform adds List-Unsubscribe and List-Unsubscribe-Post headers.",
    "Put a visible unsubscribe link in every marketing message and honour requests within two days.",
    "Register your domain in Google Postmaster Tools and watch the spam rate.",
    "Remove people who have not opened anything in a long period from marketing lists.",
    "Send marketing from a subdomain, with its own authentication, to keep its reputation separate.",
    "Keep a copy of any rejection text and match it to the code in the provider's error reference.",
    "Re-check these settings each time you add a new sending service.",
  ],
  faqs: [
    { q: "Do these rules apply to me if I send fewer than 5,000 emails a day?", a: "The bulk sender rules do not, but Google's all sender rules do, and the spam rate target applies to everyone. Yahoo does not state a number for its bulk sender requirements, so follow them as a baseline." },
    { q: "What counts toward the 5,000?", a: "Google counts messages sent from the same primary domain to Gmail addresses, including its subdomains, and a sender that has met the threshold once is permanently treated as bulk." },
    { q: "Does this affect invoices and password resets?", a: "Authentication rules apply to them. Google's one click unsubscribe requirement is for marketing and subscribed messages, not transactional ones." },
    { q: "Where do I see my spam rate?", a: "Google Postmaster Tools shows it for a domain you have verified. Yahoo publishes its sender requirements and links a sender support request form for problems." },
  ],
  sources: [
    { label: "Google, email sender guidelines", url: "https://support.google.com/a/answer/81126" },
    { label: "Google, email sender guidelines FAQ", url: "https://support.google.com/a/answer/14229414" },
    { label: "Google, Gmail SMTP errors and codes", url: "https://knowledge.workspace.google.com/admin/support/troubleshooting/gmail-smtp-errors-and-codes" },
    { label: "Yahoo, sender best practices", url: "https://senders.yahooinc.com/best-practices/" },
    { label: "RFC 8058, one click unsubscribe", url: "https://www.rfc-editor.org/rfc/rfc8058" },
    { label: "ACMA, how to avoid sending spam under the Spam Act 2003", url: "https://www.acma.gov.au/avoid-sending-spam" },
  ],
  related: ["/tools/dmarc-generator", "/tools/spf-builder", "/email-security/errors", "/scan", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
