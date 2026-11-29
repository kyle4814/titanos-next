import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "financial-advice-firms",
  label: "Financial advice firms",
  title: "Essential Eight for Financial Advice Firms",
  metaDescription: "How the ASD Essential Eight supports an AFS licensee's duty to keep adequate risk management systems, with advice firm risks, breach reporting and a checklist.",
  h1: "The Essential Eight for financial advice firms",
  intro: [
    "A financial advice firm should use the Essential Eight as the technical core of the risk management systems that section 912A(1)(h) of the Corporations Act 2001 requires of an Australian financial services licensee. The law asks for adequate systems and does not name a framework. The Essential Eight, published by the Australian Signals Directorate (ASD), is a government-endorsed way to show what adequate looks like for cyber risk.",
    "This page covers advice firms and the authorised representatives who work under a licence. It sets out the licensee duties that matter, the client data an adviser holds, how to divide responsibility between licensee and practice, and a checklist.",
  ],
  sections: [
    {
      h2: "The licensee duties behind the technical work",
      body: [
        "Section 912A(1) obliges a licensee to provide financial services efficiently, honestly and fairly, to have available adequate resources including technological resources (paragraph (d)), and to have adequate risk management systems (paragraph (h)). Paragraph (ca) adds that the licensee must take reasonable steps to ensure its representatives comply with the financial services laws. A weak laptop policy in a representative's practice is therefore the licensee's concern too.",
        "Breach reporting raises the stakes. Under section 912DAA a licensee must lodge a report with ASIC within 30 days after it first knows, or is reckless about whether, there are reasonable grounds to believe a reportable situation has arisen. A breach of a section 912A obligation is a core obligation under section 912D(3), and it is reportable when significant. Whether a given cyber incident meets that test is a legal judgement, so involve your compliance lead and lawyer early.",
      ],
    },
    {
      h2: "What an adviser's files contain",
      body: [
        "A client file is unusually complete: identity documents, tax file numbers, bank and super account details, insurance policies, estate planning wishes, a family tree of dependants and a statement of advice that explains how much money exists and where it sits. Life and income protection advice can also involve health information, which the Privacy Act classes as sensitive information.",
        "That combination supports payment fraud. An attacker who reads a mailbox can impersonate a client and ask for a withdrawal, or pose as the adviser and ask a client to move money. Because the adviser's instruction often carries trust, ASD's level one threats of stolen passwords and unpatched software are enough to cause real loss.",
      ],
    },
    {
      h2: "Putting the eight strategies where an advice firm needs them",
      body: [
        "Level one is the starting point for most firms, and larger licensees or those with many representatives should look at level two.",
      ],
      bullets: [
        "**Multi-factor authentication** on email, the client relationship system, advice software, the research and platform portals and the document signing service. These are third-party online services holding sensitive data, which level one covers.",
        "**Patching** of laptops, browsers and PDF software used to open client documents and statements of advice, within the ASD timeframes.",
        "**Administrator privileges.** Limit who can create users in the client system or change mailbox rules, because hidden forwarding rules are a common trace of a mailbox takeover.",
        "**Application control and macro blocking** on staff machines that open spreadsheets from clients and platforms.",
        "**Backups** of the client system and document store, with a copy that staff accounts cannot delete, because the firm must still be able to evidence advice years later.",
      ],
    },
    {
      h2: "Dividing the work between licensee and practice",
      body: [
        "Where authorised representatives use the licensee's systems, the licensee can standardise controls and prove them. Where each practice runs its own devices, the licensee still has to take reasonable steps under paragraph (ca), which usually means a minimum standard, a way to check it and a record of exceptions. Write the standard around the eight strategies, state the target level, and ask each practice to confirm it in writing each year. Keep the evidence, since ASIC may ask how you decided that your arrangements were adequate.",
        "ASIC publishes cyber resilience material for regulated entities, including reports on how firms manage cyber risk. Read it when you set your target level.",
      ],
    },
  ],
  checklistHeading: "Financial advice firm Essential Eight checklist",
  checklist: [
    "Write a licensee standard that names the target Essential Eight level and who confirms it each year.",
    "List every system holding client data, including platforms, research tools, document signing and the client relationship system.",
    "Require multi-factor authentication on each of those systems, with an authenticator app or security key rather than text messages where available.",
    "Review mailbox forwarding and delegation rules monthly and after any suspicious sign-in.",
    "Adopt a call-back rule: confirm every withdrawal or bank detail change by phoning a number already on file.",
    "Patch laptops, browsers and PDF software on the ASD timeframes and remove unsupported systems.",
    "Restrict administrator rights, using separate accounts for administration.",
    "Back up client files and advice records, store a copy that staff cannot delete and test a restore.",
    "Add a cyber incident step to your breach register so someone assesses within the 30 day reporting window.",
    "Record exceptions, compensating controls and review dates for each practice or representative.",
  ],
  faqs: [
    {
      q: "Does the Corporations Act require the Essential Eight?",
      a: "No. Section 912A(1)(h) requires adequate risk management systems. The Essential Eight is a recognised way to evidence the technical part, and the adequate standard still depends on the licensee's size and activities.",
    },
    {
      q: "Is a cyber incident a reportable situation to ASIC?",
      a: "It can be if it involves a significant breach of a core obligation. Section 912DAA sets a 30 day period, so assess promptly and take legal advice on the facts.",
    },
    {
      q: "Who is responsible when a representative's laptop is breached?",
      a: "The licensee must take reasonable steps to ensure representatives comply with the financial services laws, and the practice still owes privacy duties under APP 11 for the data it holds. Write down who does what.",
    },
    {
      q: "Is level one enough for an advice firm?",
      a: "It is a sensible floor. Firms with many representatives, significant client assets or sensitive categories of data should consider level two and record the reasoning.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "Corporations Act 2001, sections 912A, 912D and 912DAA (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A00818/latest/text" },
    { label: "Privacy Act 1988, section 6 sensitive information and APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASIC: Cyber resilience", url: "https://asic.gov.au/regulatory-resources/corporate-governance/cyber-resilience/" },
    { label: "ASIC: RG 104 AFS licensing, meeting the general obligations", url: "https://www.asic.gov.au/regulatory-resources/find-a-document/regulatory-guides/rg-104-afs-licensing-meeting-the-general-obligations/" },
    { label: "ASIC: Report 429 Cyber resilience health check", url: "https://asic.gov.au/regulatory-resources/find-a-document/reports/rep-429-cyber-resilience-health-check/" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/offers/privacy-essential-eight-pack", "/essential-eight/for/accounting-practices", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
