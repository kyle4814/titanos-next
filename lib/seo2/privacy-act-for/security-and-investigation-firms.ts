import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "security-and-investigation-firms",
  label: "Security and investigation firms",
  title: "Privacy Act for Security and Investigation Firms",
  metaDescription: "Security and investigation firms collect footage, incident reports and background checks. See how the Privacy Act and state licensing apply, plus a checklist.",
  h1: "The Privacy Act for security and investigation firms",
  intro: [
    "Guards, patrol operators, alarm monitoring firms and private investigators work with other people's information as the core of the job. Whether the Privacy Act 1988 covers you depends on turnover and structure, but investigators who collect and pass on information for a fee often fall inside the exceptions to the small business exemption, and state licensing laws apply to everyone.",
    "This page covers the test, what you hold, how collection from third parties is limited, the state regimes, and a checklist.",
  ],
  sections: [
    {
      h2: "Are you covered?",
      body: [
        "Start with section 6D: a business with annual turnover of AU$3 million or less is generally exempt. Then read the exceptions. A firm that discloses personal information about another person for a benefit, service or advantage, or that gets it from someone else for one, can be pulled back inside, subject to consent and legal-requirement exceptions. Investigators, background screeners and monitoring firms need to test their business model against that wording.",
        "A firm related to a larger security group, or one that performs a contract for a government agency, is more likely to be covered. When the answer is unclear, assume the Act applies, since clients such as councils, banks and hospitals often require it in contracts.",
      ],
    },
    {
      h2: "What these firms hold",
      body: [
        "The data in this trade is varied, and much of it relates to people who never dealt with you directly.",
      ],
      bullets: [
        "CCTV and body-worn camera footage of staff, customers, trespassers and members of the public.",
        "Incident reports, patrol logs, access control records and alarm event histories.",
        "Guard and staff licence details, police checks, training records and rosters.",
        "Client files, surveillance notes, photos, statements and reports compiled by investigators.",
        "Background screening results, which can include criminal record and credit information.",
        "Key holder lists, home addresses and alarm codes for client premises.",
      ],
    },
    {
      h2: "Collection limits for investigators",
      body: [
        "APP 3 says you must collect personal information only by lawful and fair means, and generally from the person themselves unless that is unreasonable or impracticable. Sensitive information such as health or criminal history needs consent or an exception. APP 5 and APP 6 limit what you tell people and how you use what you gather, and a report prepared for one client should not become material for another purpose.",
        "Deceptive collection is a risk. Pretending to be someone else to obtain records can breach the Act and can also break the law on pretext and surveillance. State surveillance devices statutes limit listening, optical and tracking devices, and apply to firms outside the Privacy Act as well as inside it. Get advice before using a tracker or recording a conversation.",
      ],
    },
    {
      h2: "Licensing and regulators",
      body: [
        "Security and investigation work is licensed state by state. Examples include the Security Industry Act 1997 in New South Wales, the Private Security Act 2004 in Victoria, the Security Providers Act 1993 in Queensland, the Security and Related Activities (Control) Act 1996 in Western Australia and the Security and Investigation Industry Act 1995 in South Australia. Each has its own regulator, conduct rules and record requirements. Confirm the current law and the licence class for every state where you have staff.",
        "Licence conditions can restrict how you use and keep information about people you monitor, and your clients may add their own contract terms. These layers sit beside the Privacy Act and a breach of one can trigger the others.",
      ],
    },
    {
      h2: "Protecting what you collect",
      body: [
        "A firm that holds alarm codes, key holder lists and footage of client sites is a target. APP 11 expects reasonable steps: encrypted storage, role-based access, a log of who exports footage, and secure disposal. Body-worn cameras and patrol apps need a policy on how long recordings live and who can request them.",
        "If a covered firm has an eligible data breach, it has up to 30 days to assess and must notify the OAIC and affected people where serious harm is likely. Leaked guard rosters or alarm codes also create physical security risks, so call the client quickly and change codes at once. The [breach response runbook](/products/breach-response-runbook) is a good base for a plan.",
      ],
    },
  ],
  checklistHeading: "Security and investigation privacy checklist",
  checklist: [
    "Record whether you are an APP entity with turnover, group structure and the section 6D exceptions, and review it yearly.",
    "List every record type you hold: footage, logs, reports, rosters, key holder lists and client files.",
    "Write a collection policy for investigators that sets out lawful and fair methods and bans pretext.",
    "Check the surveillance devices law in each state before using cameras, trackers or recording equipment.",
    "Set retention periods for footage and logs, and enforce them through system settings, not memory.",
    "Control who can view and export footage, and keep a log of each export and request.",
    "Use multi-factor authentication and named logins for rostering, patrol apps and client portals.",
    "Store alarm codes and key holder lists in an encrypted vault, with access limited to monitoring staff.",
    "Draft a breach plan that includes immediate client contact and code changes.",
    "Train guards and investigators on privacy, licence conditions and handling requests from police or the public.",
  ],
  faqs: [
    {
      q: "Is my small guarding company exempt?",
      a: "It may be if turnover is AU$3 million or less and no section 6D exception applies. Contracts with government or large clients, and group ownership, can remove the exemption.",
    },
    {
      q: "Can an investigator record a phone call?",
      a: "Rules differ by state and depend on who consents. Surveillance devices laws can make recording a private conversation an offence, so take legal advice before you do it.",
    },
    {
      q: "Can I give footage to a client who asks for it?",
      a: "Only where use and disclosure fits APP 6 or your contract and the law allow it. Footage of other people needs particular care, so review it and keep a record.",
    },
    {
      q: "Does my security licence cover privacy duties?",
      a: "No. Licensing is a separate state regime. Privacy law and licence conditions apply side by side, so meet both.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Australian Cyber Security Centre", url: "https://www.cyber.gov.au/" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/products/breach-response-runbook", "/privacy-law", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
