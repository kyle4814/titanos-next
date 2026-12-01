import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-monitoring-review-log-template",
  label: "DMARC monitoring review log",
  title: "DMARC Monitoring Review Log Template",
  metaDescription: "A monthly DMARC review log template for Australian small business: what to record from aggregate reports, who signs it off and how to act on what you find.",
  h1: "A DMARC monitoring review log template for a monthly check",
  intro: [
    "A DMARC review log is a one-page record, kept each month, of what your aggregate reports showed and what you did about it. DMARC asks receiving mail servers to send reports to the address in your record, and RFC 7489 describes the aggregate report format. The log turns those files into a decision trail.",
    "Below is a structure you can copy, with the reasoning for each field. It is a starting structure, general information and not legal advice.",
  ],
  sections: [
    {
      h2: "Why keep a log at all",
      body: [
        "Aggregate reports arrive as compressed XML files and most people never open them. Without a routine, a new system that sends as your domain goes unnoticed until its mail starts failing, or a spoofer is seen in the data and nobody acts.",
        "A log makes the check a habit with a name against it. It also gives you evidence of ongoing oversight when a client, insurer or auditor asks how you monitor your domain. Nothing in RFC 7489 requires a log, so it is your own control, but it is cheap and it answers the question well.",
      ],
    },
    {
      h2: "Section by section structure",
      body: [
        "One entry per month, in this order, so entries can be compared at a glance.",
      ],
      bullets: [
        "Header: domain, month covered, reviewer name, date reviewed and the current policy (none, quarantine or reject).",
        "Volume: total messages reported, split into passing and failing.",
        "Known senders: each sender from your inventory, with whether it passed SPF, DKIM and alignment.",
        "Unknown sources: any sending IP address or service you cannot match to the inventory, with who is chasing it.",
        "Actions: what was changed, by whom and when, such as a new DKIM selector or an SPF include removed.",
        "Policy decision: stay, move up or step back, with a one line reason.",
        "Sign-off: the reviewer and a second person who read it.",
      ],
    },
    {
      h2: "How to read the numbers",
      body: [
        "A report line shows a source IP address, how many messages it sent, and whether SPF and DKIM passed and aligned with your From domain. DMARC passes when at least one of SPF or DKIM passes in aligned form, which is the rule set in RFC 7489.",
        "Failures from a platform you recognise usually mean a missing DKIM record or an SPF include that was never added. Failures from addresses you do not recognise may be forwarding, mailing lists or spoofing. Forwarding often breaks SPF but DKIM can survive it, which is why DKIM on every sender matters.",
      ],
      table: {
        caption: "What a failing source usually means and the first action to log",
        head: ["What you see", "Likely cause", "First action"],
        rows: [
          ["Your own platform failing alignment", "DKIM not enabled, or signing with the vendor's domain", "Enable custom domain signing and log the date"],
          ["Unknown IP, low volume, passes nothing", "Spoofing attempt or forwarding", "Note it; no change unless it grows"],
          ["Known sender passes SPF but not DKIM", "DKIM selector missing", "Publish the selector and recheck next month"],
          ["Sudden new source with high volume", "A new system was added without telling IT", "Find the owner within the week"],
        ],
      },
    },
    {
      h2: "Mistakes that make a copied log fail",
      body: [
        "A log fails when the reporting address is a shared inbox nobody reads, or when reports go to a person who has left. Check that rua points somewhere monitored and note the owner in the header.",
        "It also fails when every entry says no issues. If the volume and known-sender fields are blank, the log is a signature and not a review. Record numbers even in quiet months so a change is visible.",
        "Another trap is moving the policy up because a month looked clean. One month can miss a quarterly sender such as a payroll or tax system. Look at several cycles before enforcing.",
      ],
    },
  ],
  checklistHeading: "Monthly review steps",
  checklist: [
    "Confirm the rua address still receives reports and is read by a named person.",
    "Collect the month's aggregate reports for every domain in scope.",
    "Record total volume and the split between passing and failing mail.",
    "Match each source to the sending sources inventory and mark it known or unknown.",
    "Chase any unknown source with its likely owner and record who was asked.",
    "Fix failing legitimate senders, and write down the change and its date.",
    "Decide whether to stay, move up or step back on the policy and give a reason.",
    "Have a second person read and sign the entry.",
    "File the entry where the next reviewer will find it, and set next month's date.",
  ],
  faqs: [
    {
      q: "Do I need a paid tool to read DMARC reports?",
      a: "No. The reports are XML and can be read by hand for a small domain, but a free or paid parser makes the volume easier to follow. The log works the same whichever you use.",
    },
    {
      q: "How often should I review?",
      a: "Monthly is a sensible default while you are moving toward enforcement, and after any new sending system is added. Once at reject and stable, you can keep monthly entries short.",
    },
    {
      q: "What if I see unknown sources failing?",
      a: "That is what DMARC is built to show. Log it, work out whether it is forwarding or a spoofed sender, and if you are at an enforcing policy receivers will already be acting on the policy you published.",
    },
    {
      q: "Is a review log a legal requirement?",
      a: "No. It is good practice and useful evidence of oversight if you are asked about your controls.",
    },
  ],
  sources: [
    { label: "RFC 7489: DMARC, aggregate reporting and alignment", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208: Sender Policy Framework (SPF)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376: DomainKeys Identified Mail (DKIM) Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ASD: Cyber security guidance for small business (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-and-medium-business" },
  ],
  related: ["/templates/email-authentication-rollout-plan-template", "/templates/email-sending-sources-inventory-template", "/email-security/errors/reading-dmarc-aggregate-reports", "/email-security/errors/dmarc-alignment-failure-spf-vs-dkim", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
