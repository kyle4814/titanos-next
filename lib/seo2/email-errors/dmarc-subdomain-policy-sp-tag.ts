import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "dmarc-subdomain-policy-sp-tag",
  label: "DMARC subdomain policy (sp tag)",
  title: "DMARC Subdomain Policy: How the sp Tag Works",
  metaDescription: "How the DMARC sp tag sets policy for subdomains, what happens when it is missing, how receivers find a subdomain's record and a safe order to roll it out.",
  h1: "DMARC subdomain policy: how the sp tag protects (or exposes) your subdomains",
  intro: [
    "The sp tag in a DMARC record sets the policy for every subdomain of your domain. If you leave it out, subdomains follow the p tag. If you add it, subdomains can be stricter or looser than the main domain. A subdomain can also publish its own DMARC record, which takes precedence over both.",
    "It matters because attackers do not have to spoof your exact domain. A message from billing.yourbusiness.com.au or a subdomain that never existed can look just as convincing, and the policy on the main domain is the only thing standing in the way unless you have thought about subdomains. This page explains how receivers choose the record, what each setting does and the order in which to tighten things.",
  ],
  sections: [
    {
      h2: "How a receiver finds the policy",
      body: [
        "RFC 7489 section 6.6.3 sets the lookup order. The receiver first looks for a DMARC record at _dmarc on the exact domain in the From address. Only when none is found does it look at the organisational domain, which is the registered name one level below the public suffix, so for mail.sales.yourbusiness.com.au that is yourbusiness.com.au.",
        "If that second lookup finds a record, it applies to the subdomain, and the receiver uses the sp tag if one is present or the p tag if not. If the subdomain has its own record, the receiver uses that and the parent's sp tag plays no part. The standard says explicitly that sp is ignored in a record published on a subdomain of an organisational domain.",
      ],
    },
    {
      h2: "What the sp tag changes",
      body: [
        "Section 6.3 of RFC 7489 defines sp as the requested policy for all subdomains. It applies only to subdomains of the domain queried and not to the domain itself, and its values are the same as for p: none, quarantine and reject. With p=reject on its own, every subdomain is also rejected, since missing sp means p is used.",
        "That default is often not what a business wants in the early stages. A record such as p=quarantine with sp=none protects the main domain while leaving subdomains in monitoring, which is useful when marketing, support or an old application sends from a subdomain you have not audited. The opposite pattern is useful too: p=none on a domain you are still learning, with sp=reject to shut down spoofing of subdomains that never send.",
      ],
      table: {
        caption: "Policy by setting",
        head: ["Record at the main domain", "Policy on the main domain", "Policy on subdomains with no record of their own"],
        rows: [
          ["p=reject", "reject", "reject, because sp is absent so p applies"],
          ["p=reject; sp=none", "reject", "none, monitoring only"],
          ["p=quarantine; sp=reject", "quarantine", "reject"],
          ["p=none; sp=reject", "none", "reject"],
        ],
      },
    },
    {
      h2: "Subdomains that send and subdomains that do not",
      body: [
        "Most small businesses have a few real subdomains: a newsletter platform on news.yourbusiness.com.au, a help desk, an invoicing system. Each of those is a distinct sender with its own SPF and DKIM setup. Giving a busy subdomain its own record at _dmarc.news lets you move it through the stages at its own pace without changing the main domain.",
        "Subdomains that do not send are the best case for a strict sp. No legitimate mail uses them, so reject costs nothing and removes the easiest spoofing route. If a name has to be fully locked, the guidance in our page on [parked and non sending domains](/email-security/errors/null-spf-and-dmarc-for-parked-domains) applies to subdomains as well, with an SPF record of v=spf1 -all published at the name itself because SPF does not inherit.",
      ],
    },
    {
      h2: "A safe rollout order",
      body: [
        "Start by reading your aggregate reports at p=none to list every subdomain that really sends mail. Then lock the subdomains that send nothing, using sp=reject once the reports show no legitimate traffic from them. Next, bring each sending subdomain to its own aligned SPF or DKIM and give it its own record, and only after that raise the main domain's p to quarantine and then reject.",
        "Use the pct tag to ease each step. Defined in RFC 7489, it applies the policy to only a stated percentage of failing mail, so pct=25 on a quarantine step affects a quarter of failures. Leave it at 100 by default, which is what it means when absent, and lift it in stages while you watch the reports.",
      ],
    },
    {
      h2: "Mistakes that leave subdomains open",
      body: [
        "A typo in sp is costly. RFC 7489 says that if a record contains an sp tag that is not valid, the receiver treats the record as invalid for policy purposes, and falls back to p=none only when a valid reporting address is present. Otherwise no DMARC processing applies at all. Test the record after every edit.",
        "Another trap is assuming sp covers the root. It does not, and it also does nothing for a subdomain that publishes its own record, so a forgotten old record at _dmarc.shop can quietly keep a subdomain at p=none long after you tightened the parent.",
      ],
    },
  ],
  checklistHeading: "Set a subdomain policy in a safe order",
  checklist: [
    "Publish p=none with a reporting address and collect two to four weeks of aggregate reports.",
    "List every subdomain that appears as a source in the reports.",
    "Mark each as sending or not sending, and confirm sending ones with the people who own them.",
    "Check each subdomain for its own _dmarc record and note what it says.",
    "Set sp=reject once the reports show no legitimate mail from non sending subdomains.",
    "Align SPF or DKIM on each sending subdomain, then give it its own record if it needs a different pace.",
    "Raise p to quarantine with a low pct, then lift pct while watching reports.",
    "Move p to reject only when failures from real senders are gone.",
    "Re-test the published record with a DMARC checker after each change.",
  ],
  faqs: [
    { q: "Do I need an sp tag at all?", a: "No. If it is absent, subdomains use the p tag. Add it when you want subdomains treated differently from the main domain, for example stricter for names that never send mail." },
    { q: "Does sp protect the main domain too?", a: "No. RFC 7489 says it applies only to subdomains and not to the domain itself, so the main domain relies on p." },
    { q: "Can a subdomain have its own DMARC record?", a: "Yes. A record at _dmarc on the subdomain is found first and replaces the parent's policy for that subdomain." },
    { q: "Does a subdomain policy need its own SPF record?", a: "SPF is checked per domain name and does not inherit, so every sending subdomain needs its own SPF and DKIM setup. A non sending subdomain should publish v=spf1 -all." },
  ],
  sources: [
    { label: "RFC 7489, DMARC, sections 6.3 and 6.6.3", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208, SPF, section 2.1 on domains that send no mail", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "ASD, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
    { label: "Google, email sender guidelines", url: "https://support.google.com/a/answer/81126" },
  ],
  related: ["/tools/dmarc-generator", "/email-security/errors/null-spf-and-dmarc-for-parked-domains", "/email-security/errors", "/scan"],
  updated: "2026-12-01",
};

export default entry;
