import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-pct-tag-gradual-rollout",
  label: "DMARC pct tag rollout",
  title: "DMARC pct Tag: How to Phase In Quarantine and Reject",
  metaDescription: "How the DMARC pct tag lets you apply quarantine or reject to part of your mail first, a sensible staging plan and the limits of pct that catch people out.",
  h1: "The DMARC pct tag: phasing in quarantine and reject safely",
  intro: [
    "The pct tag tells receivers what share of failing messages your policy should apply to. Set p=quarantine with pct=10 and about one in ten failing messages is treated as quarantine, while the rest are handled under the next weaker policy. It is a way to move toward enforcement without betting the whole domain on one change.",
    "It helps most when you are nervous that a forgotten sender, such as an old invoicing system, will start failing. This page explains how pct is defined in RFC 7489, a staging plan that suits a small business, and the cases where pct does not do what people expect.",
  ],
  sections: [
    {
      h2: "What pct means in the standard",
      body: [
        "Section 6.3 of RFC 7489 defines pct as the percentage of messages subject to filtering. The value is a whole number from 0 to 100 and the default is 100, so a record with no pct tag applies the policy to everything that fails.",
        "Section 6.6.4 describes what receivers do with the messages left over. If your policy is reject, the messages outside the sample should be treated as quarantine. If your policy is quarantine, they are treated as none. The sampling is applied by each receiver on its own, so the figure is an approximation, not an exact count.",
        "Pct has no effect when the policy is none, because there is nothing to apply. It also does not change reporting. You keep receiving aggregate reports at every stage.",
      ],
    },
    {
      h2: "A staging plan that works",
      body: [
        "Start from a clean p=none record with reports flowing, as described in our guide on [moving from none to quarantine to reject](/email-security/errors/dmarc-p-none-to-quarantine-to-reject). Only change the policy once the reports show that your genuine senders pass. Then raise enforcement in small steps, and leave each step in place long enough to see a full business cycle, including month end when invoices and statements go out.",
        "A common ladder is quarantine at 10, 25, 50 and then 100 percent, followed by reject at the same steps if you want the stronger policy. There is no required number of steps or period. Fewer steps are fine for a domain with one mailbox provider and no other senders, while a domain with many third party tools deserves more caution.",
      ],
      table: {
        caption: "Example staging for a small business domain",
        head: ["Stage", "Record policy", "What you watch"],
        rows: [
          ["Observe", "p=none", "Every real sender appears and passes in reports"],
          ["First sample", "p=quarantine; pct=10", "Complaints of missing mail, spam folder reports"],
          ["Wider sample", "p=quarantine; pct=50", "Same, plus any new failing sources"],
          ["Full quarantine", "p=quarantine; pct=100", "A clean month with no legitimate failures"],
          ["Reject", "p=reject, stepped if needed", "Bounces and sender complaints"],
        ],
      },
    },
    {
      h2: "Where pct disappoints",
      body: [
        "Pct samples at random, so it cannot be aimed at one sender. A failing newsletter tool may be caught on 10 percent of its sends, which means problems show up slowly and unevenly. Treat a quiet week as weak evidence, not proof.",
        "Receivers also differ in how well they honour it. RFC 7489 describes the behaviour but leaves implementation to each receiver, so you cannot assume every large provider applies the sample the same way.",
        "Finally, a low pct is not a security control. While pct is under 100, most spoofed messages still go through at the weaker policy. Use it as a rollout aid and move on to 100 once the reports are clean.",
      ],
    },
    {
      h2: "Rolling back",
      body: [
        "Because DNS changes take effect as the old record expires, set a short TTL on the DMARC record before you start, such as 300 seconds. If a legitimate sender begins to fail, lowering pct or returning to p=none is a one line edit. Keep a copy of the previous record before each change so the rollback is a paste, not a rebuild.",
      ],
    },
  ],
  checklistHeading: "Roll out DMARC enforcement in steps",
  checklist: [
    "Confirm you have at least two weeks of aggregate reports at p=none.",
    "List every service that sends mail as your domain and check each one passes.",
    "Fix or retire any legitimate source that fails SPF or DKIM alignment.",
    "Lower the TTL on the DMARC record to 300 seconds.",
    "Save a copy of the current record somewhere safe.",
    "Publish p=quarantine with pct=10.",
    "Tell staff to report any missing or misfiled mail to IT straight away.",
    "Review reports and complaints after a full business cycle.",
    "Raise pct in steps to 100, repeating the review each time.",
    "Repeat the ladder for reject if you want the stronger policy.",
  ],
  faqs: [
    { q: "What is the default value of pct?", a: "100. A record without a pct tag applies its policy to all failing messages, as set out in RFC 7489 section 6.3." },
    { q: "Does pct change which reports I receive?", a: "No. Aggregate reports keep arriving at every stage, so you can watch the effect of each step." },
    { q: "Do all receivers apply pct in the same way?", a: "Not necessarily. RFC 7489 describes the intended behaviour but each receiver implements its own sampling, so treat the percentage as approximate." },
    { q: "Can I leave pct below 100 permanently?", a: "You can, but only part of your failing mail is then covered by the stronger policy. Treat it as temporary and finish the rollout." },
  ],
  sources: [
    { label: "RFC 7489, DMARC, sections 6.3 and 6.6.4", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ASD, email hardening guidance", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
  ],
  related: ["/email-security/errors/dmarc-p-none-to-quarantine-to-reject", "/email-security/errors/reading-dmarc-aggregate-reports", "/tools/dmarc-generator", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
