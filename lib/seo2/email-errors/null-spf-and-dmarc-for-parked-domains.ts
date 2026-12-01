import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "null-spf-and-dmarc-for-parked-domains",
  label: "Parked and non sending domains",
  title: "Null SPF and DMARC for Parked Domains That Never Send",
  metaDescription: "Lock down domains you own but never send from, with a null SPF record, DMARC p=reject and a null MX. The exact records, why each helps and what to check first.",
  h1: "Null SPF and DMARC for parked domains that never send email",
  intro: [
    "If you own a domain that never sends email, publish three DNS records for it: an SPF record of v=spf1 -all, a DMARC record with p=reject, and optionally a null MX that says it accepts no mail. Together they tell the world that nothing legitimate comes from that name, which removes it from the list of easy domains for a scammer to borrow.",
    "Many Australian businesses own several: the .com as well as the .com.au, a misspelling bought to stop copycats, an old trading name, a campaign site. Attackers prefer these because nobody watches them. The Australian Signals Directorate's cyber.gov.au guidance names this exact case as best practice. Below are the records, what each does and the check to run before locking anything.",
  ],
  sections: [
    {
      h2: "The three records",
      body: [
        "The ASD guidance, How to combat fake emails, says that organisations following its best practice strategy should explicitly state when a domain does not send email by specifying v=spf1 -all in the SPF record. That tells receivers there are no authorised sending servers for the name, so any message claiming to come from it should be rejected. Its example for a domain that does not send pairs that SPF record with a DMARC record at p=reject and report addresses.",
        "RFC 7208 section 2.1 gives the same principle: a domain that wants to say no hosts are authorised should publish records ending in -all, and domain owners can do so for names that are neither used in email addresses nor expected to originate mail. The third record is a null MX, defined in RFC 7505 as a single MX record with preference 0 and a target of a single dot. It tells a sender that the domain accepts no email, so delivery attempts fail at once instead of retrying for days.",
      ],
      table: {
        caption: "Records for a domain that never sends or receives email",
        head: ["Record name", "Type", "Value"],
        rows: [
          ["yourdomain.com", "TXT", "v=spf1 -all"],
          ["_dmarc.yourdomain.com", "TXT", "v=DMARC1; p=reject; rua=mailto:reports@yourbusiness.com.au"],
          ["yourdomain.com", "MX", "0 ."],
        ],
      },
    },
    {
      h2: "What each record does",
      body: [
        "The null SPF record has no mechanisms and ends in -all, so every SPF check on that domain returns fail. The DMARC record asks receivers to reject any message from the domain that fails authentication. Because nothing can pass SPF and nothing signs with DKIM, every message using the domain in its From address fails, which is exactly the intent.",
        "The reporting address in rua matters. ASD notes that the DMARC record is needed so you are told when someone tries to impersonate the domain, and the reports are how you find out. Point it to a mailbox you already watch, on a domain you control and that does receive mail.",
      ],
    },
    {
      h2: "Check before you lock a domain",
      body: [
        "A domain you think of as parked may still be doing work. Before publishing p=reject, check five things: whether any website form, scanner or application sends as an address at the domain; whether email for the domain is forwarded anywhere; whether staff or suppliers have it saved as a contact; whether a subscription or ordering system uses it as a sender; and whether another person administers the name.",
        "If you are not sure, publish p=none with a reporting address for two to four weeks first and read the aggregate reports. Our [email errors guides](/email-security/errors) cover how to read them. A domain with no senders will show nothing, and one with a forgotten sender will show it.",
      ],
    },
    {
      h2: "Subdomains and the records that do not inherit",
      body: [
        "A DMARC record at the main domain applies to subdomains through the policy discovery rules in RFC 7489, using sp if present and p otherwise, so the parked domain's DMARC record already covers its subdomains. SPF is different: it is checked name by name and does not inherit. A message from shop.yourdomain.com is checked against SPF at that name, so unused subdomains that have no SPF record are not protected by the record on the parent. ASD's example publishes v=spf1 -all on each subdomain that does not send mail.",
        "Do this for any subdomain you know exists and has a website or other records. You cannot list names that do not exist, but DMARC at the parent covers those for policy, which is why p=reject is the part to get right.",
      ],
    },
    {
      h2: "What this does and does not protect",
      body: [
        "These records stop the exact domain being used in the From address of email that goes to receivers who check authentication. They do not stop lookalike names, such as a letter swapped, and they do not stop fraud by display name, where a message shows your business name beside a different address. They are one cheap and permanent layer, set once and then forgotten, with the reports as the alarm.",
      ],
    },
  ],
  checklistHeading: "Lock down a domain you never send from",
  checklist: [
    "List every domain you own, including old trading names and misspelling domains.",
    "Mark each as sends mail, receives mail or neither, and confirm with whoever uses the name.",
    "Check for forwarding, website forms and subscription tools that might send as the domain.",
    "Publish v=spf1 -all as the TXT record at the domain, and check there is only one SPF record.",
    "Publish v=DMARC1; p=reject with a rua address you watch, at _dmarc on the domain.",
    "If the domain receives no mail, publish a null MX of 0 and a single dot.",
    "Publish v=spf1 -all on any subdomain with its own records that sends nothing.",
    "Look up all records with a DNS tool and confirm each reads back exactly.",
    "Read the first aggregate reports and investigate any source you did not expect.",
    "Add the new domain to your register so it is not left unprotected next renewal.",
  ],
  faqs: [
    { q: "Is -all too strict for a domain that sends nothing?", a: "No. For a domain with no senders there is nothing to protect with a looser setting. RFC 7208 and ASD both say a record that authorises no hosts should end in -all." },
    { q: "Do I still need DKIM on a domain that never sends?", a: "No signing is needed, because the domain sends nothing. SPF failing and DMARC p=reject are enough to make every message claiming that domain fail." },
    { q: "Will a null MX cause problems with domain verification?", a: "It stops the domain receiving email, so any verification code or confirmation sent to an address at that name will not arrive. Publish it only on a domain with no mailboxes." },
    { q: "Is it safe to go straight to p=reject?", a: "Only when you are sure nothing uses the domain. Watch reports for two to four weeks at p=none if you are not, because a forgotten website form can go quiet." },
  ],
  sources: [
    { label: "ASD, how to combat fake emails (domains that do not send email)", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "RFC 7208, SPF, section 2.1", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 7505, A Null MX No Service Resource Record", url: "https://www.rfc-editor.org/rfc/rfc7505" },
    { label: "RFC 7489, DMARC, policy discovery", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/tools/dmarc-generator", "/tools/spf-builder", "/email-security/errors/dmarc-subdomain-policy-sp-tag", "/email-security/errors", "/scan"],
  updated: "2026-12-01",
};

export default entry;
