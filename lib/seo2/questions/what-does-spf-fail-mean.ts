import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "what-does-spf-fail-mean",
  label: "What does SPF fail mean?",
  title: "What Does SPF Fail Mean? Reading the Result",
  metaDescription: "An SPF fail means the server that sent a message is not on the sender domain's approved list. What fail, softfail and neutral mean, and how to fix it.",
  h1: "What does an SPF fail mean?",
  intro: [
    "An SPF fail means the mail server that delivered a message is not on the list of servers the sending domain has approved. The receiving server looked up the domain's SPF record, checked the sending address against it, and found no match. A fail does not prove fraud. It is either a forged message or a genuine sender that nobody added to the record.",
    "SPF is defined in RFC 7208. You normally see the result in the headers of a message, on a line that begins Received-SPF or inside Authentication-Results, and in bounce messages that quote the reason a message was refused.",
  ],
  sections: [
    {
      h2: "The results you may see",
      body: [
        "RFC 7208 defines seven results. Pass means the sender is authorised. Fail means the domain says the sender is not authorised, which is the strongest negative. Softfail means the sender is probably not authorised, but the domain is not asking receivers to reject. Neutral means the domain makes no statement. None means no SPF record was found. Temperror is a temporary lookup problem, and permerror means the record itself is broken.",
        "The ending of the record sets the difference between fail and softfail. A record ending in -all produces a fail for unlisted senders, and one ending in ~all produces a softfail. The two are compared in [softfail versus hardfail](/email-security/errors/spf-softfail-vs-hardfail).",
      ],
    },
    {
      h2: "Why a genuine email can fail",
      body: [
        "The most common cause is a service that sends for you but is missing from your record, such as an invoicing tool, a CRM or a website form. The second is forwarding. When a message is forwarded, the forwarding server becomes the connecting server, and it is not in the original domain's list, so SPF fails even though the message is real. That is why SPF alone is unreliable and why DKIM exists. See [how forwarding breaks SPF](/email-security/errors/email-forwarding-breaks-spf).",
        "Other causes include more than one SPF record on the domain, a record that needs more than ten DNS lookups, a typo in an address or include, and a record that was never updated after you changed providers.",
      ],
    },
    {
      h2: "What SPF actually checks",
      body: [
        "SPF checks the address used in the hidden envelope of the message, called the return path or MAIL FROM, and sometimes the name a server gives when it connects. It does not check the From address people see in their inbox. That gap is why attackers can pass SPF with their own domain while showing yours, and why DMARC adds a check that the SPF domain matches the visible From domain.",
      ],
    },
    {
      h2: "How to find out which sender failed",
      body: [
        "Open the full headers of a failing message and find the connecting IP address in the Received-SPF or Authentication-Results line. Look that address up to see which provider it belongs to. If it is a service you use, add that service's include to your SPF record. If you do not recognise it, you may be looking at forgery, and a DMARC policy is the control that deals with it. Keep one record and edit it, rather than adding a second.",
        "Keep in mind that SPF only describes one hop of the journey. Mailing lists, forwarding rules and security gateways can all change the connecting server, so judge a single failure in context, and look at DKIM and DMARC results from the same message before deciding anything is wrong.",
      ],
    },
  ],
  checklistHeading: "How to fix an SPF fail",
  checklist: [
    "Open the failing message and copy its full headers.",
    "Find the SPF result line and note the IP address that was checked.",
    "Look up who owns that IP address, using a lookup tool or your provider.",
    "Decide whether it is a service you genuinely use.",
    "Look up your domain's current SPF record and confirm there is only one.",
    "Add the sending service's SPF include to that single record.",
    "Check the record stays within ten DNS lookups.",
    "Send a test message and confirm the result now reads pass.",
    "Enable DKIM for the same service so forwarded mail still authenticates.",
  ],
  faqs: [
    {
      q: "Is an SPF fail the same as being hacked?",
      a: "No. It means a server was not on your approved list. That might be a forger, or it might be a legitimate tool you forgot to add. Check the sending address before drawing conclusions.",
    },
    {
      q: "Will a failing message always be rejected?",
      a: "No. Receivers decide for themselves. Many treat a fail as one signal among several, and a DMARC policy from the sending domain tells them how strictly to act.",
    },
    {
      q: "What is the difference between SPF fail and DMARC fail?",
      a: "SPF fail is one check failing. DMARC fails only when both SPF and DKIM fail to pass in a way that matches the visible From domain.",
    },
    {
      q: "Can I fix SPF without touching DNS?",
      a: "No. SPF lives in a TXT record on your domain, so any fix means editing DNS or asking whoever manages it to make the change.",
    },
  ],
  sources: [
    { label: "RFC 7208: Sender Policy Framework (SPF)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 7489: DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 6376: DomainKeys Identified Mail (DKIM) Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ASD ACSC: Information Security Manual, guidelines for email", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism/cyber-security-guidelines/guidelines-email" },
  ],
  related: ["/email-security/errors/spf-softfail-vs-hardfail", "/email-security/errors/multiple-spf-records-permerror", "/email-security/errors/email-forwarding-breaks-spf", "/questions/what-is-dmarc-and-do-i-need-it", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
