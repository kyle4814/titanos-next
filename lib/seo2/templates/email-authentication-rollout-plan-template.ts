import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "email-authentication-rollout-plan-template",
  label: "Email authentication rollout plan",
  title: "Email Authentication Rollout Plan Template",
  metaDescription: "A staged SPF, DKIM and DMARC rollout plan template for Australian small business, with named owners, dates and the mistakes that stall a copied plan.",
  h1: "An email authentication rollout plan template for SPF, DKIM and DMARC",
  intro: [
    "A rollout plan for email authentication is a short document that says which systems will be set up for SPF, DKIM and DMARC, who does each step, and when the DMARC policy moves from watching to enforcing. No law names the document, but the three standards behind it are public: RFC 7208 for SPF, RFC 6376 for DKIM and RFC 7489 for DMARC.",
    "This template gives you the structure, section by section, and the reasons each part is there. It is a starting structure for your own plan, general information and not legal advice.",
  ],
  sections: [
    {
      h2: "What the plan has to settle",
      body: [
        "The three standards do different jobs. SPF lets a domain publish which servers may send mail for it. DKIM lets a sending system sign each message so the receiver can check it was not altered and that the signing domain approves it. DMARC ties the two together, tells receivers what to do when both fail to line up with the visible From address, and asks them to send reports back.",
        "A plan matters because DMARC is the step that can block real mail if it is switched on before the other two are ready. RFC 7489 defines three policies: none, quarantine and reject. Starting at none is how you learn what is sending as you before anything is refused.",
      ],
    },
    {
      h2: "Section by section structure",
      body: [
        "Use one page per section heading below, or a single page with these headings in order.",
      ],
      bullets: [
        "Scope: the domains in the plan, including the ones you do not send from. Parked domains need a plan too.",
        "Owners: one named person for DNS changes, one for each sending system, and one for reading reports.",
        "Inventory reference: a link to your sending sources register, so the plan never lists systems twice.",
        "Stages and dates: the phases in the table below, each with a target date and an exit condition.",
        "Rollback: who can remove or relax a record quickly if legitimate mail starts failing.",
        "Sign-off: the date the plan was approved and the date of the next review.",
      ],
    },
    {
      h2: "The stages",
      body: [
        "Keep stages small enough that each can be checked from reports rather than from hope.",
      ],
      table: {
        caption: "A staged DMARC rollout, with the exit condition for each stage",
        head: ["Stage", "Action", "Exit condition"],
        rows: [
          ["1 Discover", "Publish DMARC at p=none with an rua reporting address", "Reports are arriving and a sending list exists"],
          ["2 Authenticate", "Add SPF includes and DKIM signing for each legitimate sender", "Legitimate sources pass SPF or DKIM in aligned form"],
          ["3 Quarantine", "Move to p=quarantine, optionally using the pct tag to apply it to part of the mail", "No legitimate source is failing in the reports"],
          ["4 Reject", "Move to p=reject", "Reports reviewed for a full cycle with no new unknown senders"],
          ["5 Maintain", "Review monthly and after any new system", "Review log kept up to date"],
        ],
      },
    },
    {
      h2: "Mistakes that make a copied plan fail",
      body: [
        "The most common failure is a plan with no owner for the sending systems. DNS is usually held by one person, but each platform that sends your invoices, newsletters or booking confirmations is held by someone else, and nobody asks them.",
        "The second is jumping to reject because a checklist said to. SPF has a limit of 10 DNS lookups in RFC 7208, and adding includes for several platforms can break the record without any obvious sign. The third is forgetting subdomains and unused domains, which can still be spoofed unless a policy covers them.",
        "Finally, many copied plans have dates but no exit conditions. A date alone tells you when you meant to move, not whether it is safe to.",
      ],
    },
  ],
  checklistHeading: "Rollout checklist",
  checklist: [
    "List every domain you own and mark which ones send mail and which do not.",
    "Name one owner for DNS, one for reports and one for each sending platform.",
    "Build the sending sources register before touching any record.",
    "Publish a DMARC record at p=none with an rua address that a person actually reads.",
    "Check the existing SPF record is a single record and stays within 10 DNS lookups.",
    "Turn on DKIM signing in every platform that sends as your domain and publish the selector records.",
    "Write an exit condition for each stage, based on what the reports show.",
    "Move to quarantine only when no legitimate source is failing in aligned form.",
    "Move to reject after a full reporting cycle with nothing unexplained.",
    "Set a date for the first review and record the plan approval date.",
  ],
  faqs: [
    {
      q: "How long should each stage last?",
      a: "There is no fixed duration in the standards. Stay at each stage until the reports show every legitimate source passing, then move. Businesses with a few systems may be quick, while those with many senders need longer at the discovery stage.",
    },
    {
      q: "Can I skip straight to p=reject?",
      a: "RFC 7489 allows it, but any legitimate mail that is not authenticated in aligned form will then be refused. Starting at none and using reports is the safer path.",
    },
    {
      q: "Who should own the plan in a small business?",
      a: "Whoever controls the domain's DNS is the natural owner, with the owner of each sending platform named beside them. If an outside provider manages your DNS, record that provider and how to reach them.",
    },
    {
      q: "Does this plan need to be approved by anyone?",
      a: "No law requires approval, but a signed-off date makes the plan easier to defend to insurers and clients who ask how your domain is protected.",
    },
  ],
  sources: [
    { label: "RFC 7489: Domain-based Message Authentication, Reporting, and Conformance (DMARC)", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208: Sender Policy Framework (SPF)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376: DomainKeys Identified Mail (DKIM) Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "ASD: Report cyber crime and incidents through ReportCyber (cyber.gov.au)", url: "https://www.cyber.gov.au/report-and-recover/report" },
  ],
  related: ["/templates/email-sending-sources-inventory-template", "/templates/dmarc-monitoring-review-log-template", "/email-security/errors/dmarc-p-none-to-quarantine-to-reject", "/email-security/errors/spf-too-many-dns-lookups", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
