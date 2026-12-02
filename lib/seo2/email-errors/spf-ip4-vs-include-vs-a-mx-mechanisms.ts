import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spf-ip4-vs-include-vs-a-mx-mechanisms",
  label: "SPF ip4 vs include vs a and mx",
  title: "SPF ip4 vs include vs a and mx: Which to Use",
  metaDescription: "Compare the SPF ip4, include, a and mx mechanisms: what each one authorises, which cost DNS lookups and which to choose for each kind of sender.",
  h1: "SPF ip4 vs include vs a and mx: which mechanism to use",
  intro: [
    "Every SPF record is built from a handful of mechanisms, and choosing the wrong one for a sender is a common reason records grow too large or authorise more than intended. The four you will meet most are ip4 (and its IPv6 twin ip6), include, a and mx. They differ in what they authorise and in how many DNS lookups they cost.",
    "The cost matters because RFC 7208 stops evaluation with a permerror once a record needs more than 10 lookups. This page explains each mechanism in plain terms and gives a rule of thumb for which to pick.",
  ],
  sections: [
    {
      h2: "ip4 and ip6: fixed addresses, no lookups",
      body: [
        "An ip4 term lists an address or a range, such as 203.0.113.10 or 203.0.113.0/28. A receiver compares the connecting address with the list and needs no DNS query to do it. The same applies to ip6.",
        "This is the cheapest and most precise mechanism. It suits a mail server you run yourself, or an office connection that sends scan-to-email, where the address is stable and you control it. The cost is maintenance: if the address changes, the record must change too.",
      ],
    },
    {
      h2: "include: borrow another domain's record",
      body: [
        "An include term tells the receiver to evaluate another domain's SPF record and to treat a pass there as a pass here. It is how almost every hosted service asks to be added: your mailbox suite, invoicing tool or newsletter platform gives you a domain to include.",
        "The benefit is that the provider keeps its own addresses current. The cost is lookups. The include itself counts as one, and every include, a, mx or exists inside the provider's record counts as well. Providers that chain several includes can use a large share of your 10 on their own. An include for a domain with no SPF record at all causes a permerror, so remove includes for services you cancel.",
      ],
    },
    {
      h2: "a and mx: your own web and mail hosts",
      body: [
        "The a term authorises the addresses that your domain name resolves to, and mx authorises the addresses of the hosts named in your MX records. Each costs one lookup, and mx can cost more, since RFC 7208 allows the receiver to resolve up to 10 MX names and then look up the address of each.",
        "They look convenient and often appear in older templates, but they can authorise more than you meant. If your web host and mail host share a server, the a term authorises everything that server sends. If your MX points to a filtering gateway, mx authorises that gateway, which may not send your outbound mail at all.",
        "Use them only when you know the answer to the question what actually sends mail from these addresses. Otherwise prefer a direct ip4 entry.",
      ],
    },
    {
      h2: "A rule of thumb",
      body: [
        "For a server you control with a fixed address, use ip4 or ip6. For a hosted service whose addresses change, use include and watch the count. For your own web or mail hosts, replace a and mx with the actual addresses once you have confirmed them. For bulk senders that would push you over the limit, give them a subdomain and their own record.",
        "Whatever you pick, end the record with an all term and keep it to one record per domain. Our [SPF builder](/tools/spf-builder) shows the lookup count for each choice, and our page on [too many DNS lookups](/email-security/errors/spf-too-many-dns-lookups) covers what to do once you are over.",
      ],
    },
  ],
  checklistHeading: "Choose the right SPF mechanism for each sender",
  checklist: [
    "List every system that sends mail as your domain, from DMARC reports and staff input.",
    "Mark each as self-run with a fixed address or as a hosted service.",
    "Use ip4 or ip6 for fixed addresses you control and write down who owns each.",
    "Use include for hosted services and copy the domain from the provider's own help page.",
    "Check each included domain publishes a valid SPF record.",
    "Replace a and mx terms with real addresses after confirming what sends from them.",
    "Count lookups across the whole record and keep it at 10 or fewer.",
    "Put the all term last and choose the qualifier on purpose.",
    "Publish a single record and test it with a message to an outside mailbox.",
    "Review the record whenever you add or cancel a service.",
  ],
  faqs: [
    { q: "Which SPF mechanisms cost a DNS lookup?", a: "Under RFC 7208 the include, a, mx, ptr and exists mechanisms and the redirect modifier each trigger a query. The ip4, ip6 and all mechanisms do not." },
    { q: "Is it safe to use the mx mechanism?", a: "It is safe if the hosts in your MX records are the same systems that send your outbound mail. If they only receive mail, as a filtering gateway often does, it authorises addresses you did not intend to." },
    { q: "Should I use ptr?", a: "No. RFC 7208 says the ptr mechanism should not be used because it is slow and unreliable, and it costs lookups." },
    { q: "Can I mix all four in one record?", a: "Yes. Terms are checked from left to right and the first match decides the result, so order them with the most common senders first." },
  ],
  sources: [
    { label: "RFC 7208, Sender Policy Framework, section 5 (mechanisms) and 4.6.4 (limits)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/tools/spf-builder", "/email-security/errors/spf-too-many-dns-lookups", "/email-security/errors/multiple-spf-records-permerror", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
