import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "reading-dmarc-aggregate-reports",
  label: "Reading DMARC aggregate reports",
  title: "How to Read DMARC Aggregate Reports (rua XML)",
  metaDescription: "A plain guide to the XML in DMARC aggregate reports: the key fields, how to spot unknown senders, what the override reasons mean and where free viewers help.",
  h1: "How to read DMARC aggregate reports and find senders you did not know about",
  intro: [
    "Once you publish a DMARC record with an rua address, receiving mail servers start sending you daily summaries of the mail they saw claiming to come from your domain. These are the aggregate reports, and they arrive as compressed XML files that are unfriendly to read raw. They are also the only reliable way to find the services sending as you before you tighten your policy.",
    "This page explains where the reports come from, what each field means, and how to turn a pile of XML into a list of senders you recognise, senders you need to fix and senders you should block.",
  ],
  sections: [
    {
      h2: "Where the reports come from and how they arrive",
      body: [
        "You request reports with the rua tag in your DMARC record, for example rua=mailto:dmarc@yourbusiness.com.au. RFC 7489 says each receiver generating a report must send it to the listed addresses, and every receiver must support mailto. Reports are normally generated about once a day, because the default interval is 86400 seconds, and different receivers send their own separate reports.",
        "The report is an XML file that should be compressed with gzip, so expect compressed attachments. The standard gives a typical filename built from the receiver, your domain and two timestamps. Large receivers tend to send them and many small ones send none, so the reports describe a share of your mail, not every message.",
        "If your rua address is on a different domain from the one being protected, the receiving side checks for permission first. RFC 7489 section 7.1 requires a TXT record at yourdomain._report._dmarc.reportdomain, so a missing record there is a common reason reports never arrive. Our guide to [DMARC records that are missing or invalid](/email-security/errors/dmarc-record-not-found-or-invalid) covers record faults in general.",
      ],
    },
    {
      h2: "The parts of the XML that matter",
      body: [
        "The file has a report_metadata block, a policy_published block and then one record element for each group of messages. The metadata names the receiver (org_name), a report_id and a date_range with start and end times as seconds since the Unix epoch. The policy_published block shows what the receiver found in your DNS: domain, adkim, aspf, p, sp, pct and fo. Check it first, because it tells you whether the receiver saw the policy you think you published.",
        "Each record has a row with three key values. The source_ip is the connecting server, the count is the number of messages from it, and policy_evaluated holds the disposition applied plus the aligned dkim and spf results, each pass or fail. Beside it sits identifiers, with header_from, the visible From domain, and auth_results, which lists the raw DKIM and SPF outcomes with the domains involved before alignment.",
      ],
      table: {
        caption: "Fields to read first in each record",
        head: ["Field", "What it tells you"],
        rows: [
          ["source_ip", "The server that connected to the receiver, your clue to who the sender is"],
          ["count", "How many messages that server sent in the period"],
          ["policy_evaluated dkim and spf", "Whether each check passed with alignment, which is what DMARC uses"],
          ["disposition", "What the receiver did: none, quarantine or reject"],
          ["auth_results domain", "The domain that actually passed DKIM or SPF, before alignment"],
          ["reason type", "Why the receiver overrode your policy, if it did"],
        ],
      },
    },
    {
      h2: "Reading the override reasons",
      body: [
        "A reason element appears when a receiver did not follow your policy. RFC 7489 defines six types: forwarded, sampled_out, trusted_forwarder, mailing_list, local_policy and other. Sampled_out simply means the pct tag excluded the message. Forwarded and mailing_list explain failures that come from legitimate relaying, which you cannot fix at your end. Local_policy means the receiver applied its own rules, and the optional comment may say more.",
      ],
    },
    {
      h2: "Finding unknown senders",
      body: [
        "Group the rows by source_ip and sort by count. For each address with meaningful volume, find the owner using a reverse DNS lookup or the network name from a public IP lookup. A name belonging to a major mail platform means a service you set up, a hosting company can mean a website form, and a network you have no link to can mean someone spoofing you.",
        "Then ask two questions of each source. Is it mine? If yes and it fails, fix its authentication at the sending service, which our guide to [alignment failures](/email-security/errors/dmarc-alignment-failure-spf-vs-dkim) walks through. If it is not mine, leave it failing, because blocking that mail is the reason you are moving to enforcement.",
      ],
    },
    {
      h2: "Free ways to read the files",
      body: [
        "You can open a single report in any text editor after unzipping, which is fine for the first week. As volume grows, a free report viewer is easier. Some DMARC services offer free tiers for small domains that read the mailbox for you and show a table of sources, and open source tools exist for those who prefer to host their own. Check what each stores before you use it, because the reports contain the IP addresses of your senders and the receivers' sampling of your mail.",
        "Whatever tool you choose, use a dedicated mailbox or group for the rua address so reports do not flood a person's inbox.",
      ],
    },
  ],
  checklistHeading: "Read your first DMARC reports",
  checklist: [
    "Create a dedicated mailbox or group for the rua address.",
    "Publish the rua tag in your DMARC record, starting with p=none.",
    "Wait one to two days for the first reports to arrive from the larger receivers.",
    "Unzip a report and check policy_published matches the record you think you set.",
    "List each source_ip with its count and note who owns it.",
    "Mark each source as mine and passing, mine and failing, or not mine.",
    "Fix the authentication for each of your own failing sources.",
    "Look at any reason elements to separate relaying problems from real failures.",
    "Repeat weekly until two reports in a row show every wanted source passing.",
    "Then plan your move to quarantine and reject.",
  ],
  faqs: [
    { q: "Why do I receive no reports at all?", a: "Common causes are a mistake in the rua address, a missing external-destination record when the mailbox is on another domain, a record published at the wrong name, or the wait itself, since receivers send reports roughly once a day." },
    { q: "Do aggregate reports contain the text of my emails?", a: "No. They contain counts, sending IP addresses, domains and authentication results. The separate failure reports, set with the ruf tag, can include more message detail, and many receivers do not send them." },
    { q: "What does a count mean?", a: "It is the number of messages matching that row during the reporting period. It is a sample from one receiver, so you cannot add reports from different receivers to get your total mail volume." },
    { q: "Can I send reports to two addresses?", a: "Yes. The rua tag accepts a comma separated list, and RFC 7489 requires receivers to support at least two addresses. Use this to send reports both to your own mailbox and to a viewer." },
  ],
  sources: [
    { label: "RFC 7489, DMARC, section 7.2 aggregate reports and appendix C XML schema", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "Google Workspace Help, set up DMARC", url: "https://support.google.com/a/answer/10032169" },
    { label: "Microsoft, set up DMARC in Microsoft 365", url: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure" },
    { label: "ASD, Essential Eight overview", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
  ],
  related: ["/tools/dmarc-generator", "/email-security/errors", "/email-security/setup", "/scan"],
  updated: "2026-12-01",
};

export default entry;
