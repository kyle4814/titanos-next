import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "google-workspace-third-party-senders",
  label: "Google Workspace and other senders",
  title: "Google Workspace: SPF and DKIM for Third-Party Senders",
  metaDescription: "How to add other services to a Google Workspace domain's SPF record, turn on Workspace DKIM with the google selector, and run several DKIM selectors together.",
  h1: "Adding other senders to a Google Workspace domain: SPF and DKIM",
  intro: [
    "If your staff use Google Workspace and a separate service also sends mail as your domain, such as a booking tool, a shop or a newsletter platform, each of them needs its own place in your DNS. Workspace itself needs one SPF include and one DKIM key. Every other sender adds either an SPF include, its own DKIM selector, or both, and the records have to sit together without breaking each other.",
    "This page follows Google's Workspace help pages for SPF and DKIM, Google's email sender guidelines, and the DKIM and SPF standards. It covers what Workspace publishes, what a second sender adds, and how to see which selector signed a given message.",
  ],
  sections: [
    {
      h2: "What Workspace needs on its own",
      body: [
        "Google's SPF page gives the record for a domain that sends only through Workspace as v=spf1 include:_spf.google.com ~all. The v=spf1 tag opens the record, the include names Google's sending servers, and Google recommends ending with ~all, which tells receivers to treat mail from unlisted servers as suspect.",
        "For DKIM, you generate the key in the Admin console under email authentication, publish it as a TXT record, then return and choose Start authentication. The default selector prefix is google, so the record name is google._domainkey on your domain. Google lets you choose a 2048 bit key when your DNS host supports it and a 1024 bit key when it does not. If the domain already has a key under the google prefix, you enter a different prefix instead.",
      ],
    },
    {
      h2: "What a second sender adds",
      body: [
        "Google's SPF page says to put an include in front of each sender's domain, and its own example for Workspace plus Amazon is v=spf1 include:_spf.google.com include:amazonses.com ~all. There is still only one SPF record. A second TXT record starting with v=spf1 on the same name makes SPF fail with a permanent error, so you merge senders into the existing record instead of adding a new one.",
        "The DKIM side works differently, because DKIM keys do not compete for one slot. RFC 6376 describes selectors as the way a domain supports multiple concurrent public keys. Workspace signs with google, a newsletter service may sign with a selector it names in its own DNS records, and a billing tool may use a third. Each signature names your domain in its d= tag, so each can align with your From address independently.",
      ],
      table: {
        caption: "Where each type of sender usually appears in your DNS",
        head: ["Sender", "SPF record", "DKIM record"],
        rows: [
          ["Google Workspace mailboxes", "include:_spf.google.com", "TXT at google._domainkey, or the prefix you chose"],
          ["A service that signs with your domain", "An include only if the vendor says so", "CNAME or TXT at the selector the vendor names"],
          ["A service that signs with its own domain", "Its include or IP ranges", "None that helps your From address; DMARC alignment then depends on SPF"],
        ],
      },
    },
    {
      h2: "The ten lookup ceiling",
      body: [
        "SPF allows ten DNS lookups while a receiver evaluates your record, and each include counts as one plus whatever it pulls in. Google's own page puts the practical cap at ten include tags in a record. Microsoft's SPF documentation spells out that nested includes add lookups beyond the ones you can see, so fewer than ten visible includes does not prove you are under the limit.",
        "If you reach it, our guide to [too many DNS lookups](/email-security/errors/spf-too-many-dns-lookups) covers the fixes. The cleanest one for a small business is usually to give a high volume sender its own subdomain, because each name gets its own budget and its own SPF record.",
      ],
    },
    {
      h2: "What Gmail expects from senders",
      body: [
        "Google's sender guidelines require every sender to Gmail personal accounts to set up SPF or DKIM, and a DKIM key of 1024 bits or longer for mail sent to personal accounts. A sender above 5,000 messages a day to Gmail also needs SPF, DKIM and a DMARC record, and the From domain has to align with either the SPF domain or the DKIM domain.",
        "The same page tells you to confirm that any email service provider authenticates your domain with SPF and DKIM, and warns that third-party senders missing from your SPF record are more likely to be marked as spam. A small business sits below the bulk threshold, but a DMARC record is the only way to find out which services are sending as you.",
      ],
    },
    {
      h2: "Checking which selector signed a message",
      body: [
        "Send yourself a message from each service, open it in Gmail and choose Show original. In the Authentication-Results lines, the dkim result carries header.d, which is the signing domain, and the DKIM-Signature header carries s=, the selector. For a Workspace message you expect d=yourdomain and s=google. For the newsletter you expect your domain with the vendor's selector. A d= value that names the vendor means the signature will not help DMARC for your From address.",
      ],
    },
  ],
  checklistHeading: "Add a new sender to Workspace without breaking anything",
  checklist: [
    "Look up your current SPF record and count how many includes it already has.",
    "Open the new sender's documentation and note whether it asks for an SPF include, DKIM records, or both.",
    "Edit the existing SPF record to add the new include; never publish a second v=spf1 record.",
    "Confirm Workspace DKIM shows as authenticating in the Admin console, and note the selector prefix.",
    "Publish the sender's DKIM records exactly as shown, entering only the host part if your DNS screen appends the domain.",
    "Wait for the sender to report the domain as verified; Google says DKIM can take up to 48 hours to start.",
    "Send a test from the new service and read the Authentication-Results in Show original.",
    "Check that d= is your domain and that dmarc=pass appears.",
    "Publish a DMARC record at p=none with a reporting address if you do not have one.",
    "Review reports for two to four weeks before moving to quarantine.",
  ],
  faqs: [
    { q: "Can I have more than one DKIM selector on a domain?", a: "Yes. Selectors exist so a domain can hold several keys at once, and each service you authenticate gets its own. Workspace uses google by default, and other vendors publish at selectors they name, so the records do not clash." },
    { q: "Should I use ~all or -all with Google Workspace?", a: "Google's own page recommends ~all. Microsoft's guidance for its service leans to -all once DKIM and DMARC are in place. Whichever you pick, DMARC carries the real enforcement, so the order that matters is to publish DKIM and DMARC first." },
    { q: "Does a 2048 bit DKIM key cause problems?", a: "Google recommends 2048 bits where your DNS host supports it. Some hosts cannot store a record that long in a single field, in which case Google's page says to use 1024 bits, which still meets Gmail's minimum." },
    { q: "Do I need a separate SPF record for each sender?", a: "No. One record per domain lists every sender. A service that sends from a subdomain you give it can have its own SPF record on that subdomain, which also spares your main record's lookup budget." },
  ],
  sources: [
    { label: "Google Workspace Admin, set up SPF", url: "https://knowledge.workspace.google.com/admin/security/set-up-spf" },
    { label: "Google Workspace Admin, set up DKIM", url: "https://knowledge.workspace.google.com/admin/security/set-up-dkim" },
    { label: "Google, email sender guidelines", url: "https://support.google.com/a/answer/81126" },
    { label: "RFC 6376, DKIM signatures (selectors and key sizes)", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "Australian Signals Directorate, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
  ],
  related: ["/email-security/senders/mailchimp-spf-dkim-dmarc", "/email-security/errors/spf-too-many-dns-lookups", "/tools/spf-builder", "/tools/dmarc-generator", "/scan"],
  updated: "2026-12-01",
};

export default entry;
