import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "namecheap-dns-email-security-records",
  label: "Namecheap DNS",
  title: "Namecheap DNS: Add SPF, DKIM and DMARC TXT Records",
  metaDescription: "Add SPF, DKIM and DMARC records in Namecheap's Advanced DNS tab: the Host field rule, the @ symbol, save behaviour and the roughly 30 minute wait.",
  h1: "Adding SPF, DKIM and DMARC TXT records in Namecheap",
  intro: [
    "Namecheap keeps email authentication records on the Advanced DNS tab of the domain. You add a new record, choose TXT, set a Host and paste a Value. Its knowledge base article says the Host field is where most mistakes happen, because the domain name itself should not be typed into it.",
    "This page walks through the Namecheap fields, the three Host patterns an Australian small business needs, and the check that confirms the records are public. Your email provider still supplies the actual strings.",
  ],
  sections: [
    {
      h2: "The route to Advanced DNS",
      body: [
        "Namecheap's article says to go to the Domain List, click Manage next to the domain, open the Advanced DNS tab and click Add new record. Set the type to TXT and paste the value your provider gave you into the Value field.",
        "That route applies when the domain uses Namecheap's BasicDNS, PremiumDNS or FreeDNS. The article adds that if the domain points to Namecheap web hosting DNS, you make the changes in cPanel instead. Look at the Nameservers setting on the domain page to see which applies.",
      ],
    },
    {
      h2: "What goes in the Host field",
      body: [
        "The article's rule is plain: enter @ for the root domain, or a subdomain label such as 3434._domainkey, and do not include the domain name itself in the Host field. Following that rule gives these entries.",
      ],
      table: {
        caption: "Host and Value patterns in Namecheap",
        head: ["Record", "Host", "Value"],
        rows: [
          ["SPF", "@", "One v=spf1 string covering every sender"],
          ["DKIM", "selector._domainkey, with your provider's selector", "The key text your provider supplies"],
          ["DMARC", "_dmarc", "A v=DMARC1 string with policy and report address"],
        ],
      },
    },
    {
      h2: "CNAME records for DKIM",
      body: [
        "Some providers, including newsletter and invoicing tools, give you CNAME records instead of a key. Namecheap's TXT article does not cover CNAME, so use the same Add new record screen, choose CNAME, and follow the Host rule above for the name, with the target taken from your provider. If the screen shows a different label to the one described here, go by your screen.",
      ],
    },
    {
      h2: "Saving, waiting and checking",
      body: [
        "After entering a record, click Save all changes. Namecheap says new host records take about 30 minutes to take effect, which is quicker than many registrars quote. The article does not mention TTL, so look for that setting on the Advanced DNS page itself.",
        "When half an hour has passed, look the record up on a public DNS tool at the root, at _dmarc and at the DKIM host. Our [SPF builder](/tools/spf-builder) is useful before you save, to make sure you publish a single combined SPF record rather than adding a second.",
      ],
    },
    {
      h2: "Common Namecheap mix-ups",
      body: [
        "Typing the full domain into Host creates a record at the wrong name, so it can never match. Leaving an old parked-page record in place can also confuse people, because the Advanced DNS tab can list default records alongside yours. A default SPF-like TXT record is worth reading before you add another.",
        "Finally, publish DMARC at p=none first. The Australian Cyber Security Centre recommends getting authentication in place and reviewing results before enforcing. See [our guide to DMARC record problems](/email-security/errors/dmarc-record-not-found-or-invalid) if a lookup shows nothing at _dmarc.",
      ],
    },
  ],
  checklistHeading: "Add email records in Namecheap",
  checklist: [
    "Check the domain's nameservers are Namecheap's own, not a web host's.",
    "Open Domain List, click Manage, then the Advanced DNS tab.",
    "Click Add new record.",
    "Choose TXT, or CNAME where your provider says so.",
    "Enter @, _dmarc or the DKIM selector in Host, never the full domain.",
    "Paste the provider's string into Value without extra spaces.",
    "Click Save all changes.",
    "Look for any existing SPF TXT record and merge into one.",
    "Check the record on a public DNS tool after about 30 minutes.",
    "Send a test email and read the authentication results in its headers.",
  ],
  faqs: [
    { q: "Should I include my domain in the Host field?", a: "No. Namecheap's article says the domain name itself should not be included. Use @ for the root or only the label, such as _dmarc." },
    { q: "How long does Namecheap take to apply a record?", a: "Its article says about 30 minutes for new host records. Allow longer if a resolver cached an older answer." },
    { q: "Why can't I find the Advanced DNS tab?", a: "The domain may use web hosting DNS or another provider's nameservers. Namecheap says to use cPanel in the hosting case, and the other provider's panel otherwise." },
    { q: "Do I need TXT or CNAME for DKIM?", a: "Whichever your email provider specifies. Some give a TXT key and some give CNAME records pointing at keys they host." },
  ],
  sources: [
    { label: "Namecheap, how do I add TXT, SPF, DKIM and DMARC records", url: "https://www.namecheap.com/support/knowledgebase/article.aspx/317/2237/how-do-i-add-txtspfdkimdmarc-records-for-my-domain/" },
    { label: "Australian Cyber Security Centre, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "RFC 6376, DKIM signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
  ],
  related: ["/tools/spf-builder", "/tools/dmarc-generator", "/email-security/setup", "/email-security/errors/dmarc-record-not-found-or-invalid", "/book"],
  updated: "2026-12-01",
};

export default entry;
