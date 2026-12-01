import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "essential-eight-vs-cis-controls-vs-nist-csf",
  label: "Essential Eight, CIS Controls or NIST CSF",
  title: "Essential Eight vs CIS Controls vs NIST CSF",
  metaDescription: "Choose a cyber framework by what your buyer requires. Compare the Essential Eight, CIS Controls and NIST CSF on scope, size and who in Australia asks for each.",
  h1: "Essential Eight, CIS Controls or NIST CSF: choose by buyer requirement",
  intro: [
    "Pick the framework your buyer names. If an Australian government customer or its prime contractor is asking, use the Essential Eight. If a United States customer or a parent company asks, they may name the NIST Cybersecurity Framework or the CIS Controls. When nobody has named one, the Essential Eight is the smallest to adopt and sits well with the other two.",
    "The three frameworks differ in size, in how prescriptive they are and in who publishes them. This page lays out those differences, the reason behind each, and a pick by business type. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What each one is",
      body: [
        "The Essential Eight is ASD's list of eight mitigation strategies with a maturity model that runs from Maturity Level Zero to Three. It is short and specific, and it targets the techniques attackers use most.",
        "The CIS Critical Security Controls come from the Center for Internet Security. Version 8 groups safeguards into 18 controls and sorts them into three Implementation Groups, so a small business can start with the first group and add more as it grows.",
        "The NIST Cybersecurity Framework is a voluntary framework from the United States National Institute of Standards and Technology. Version 2.0 organises outcomes under six functions: Govern, Identify, Protect, Detect, Respond and Recover. It describes outcomes and leaves the choice of method to you.",
      ],
    },
    {
      h2: "Side by side",
      body: ["None of these produces a certificate on its own. Each is a reference you measure yourself against."],
      table: {
        caption: "Essential Eight, CIS Controls and NIST CSF compared",
        head: ["Question", "Essential Eight", "CIS Controls", "NIST CSF"],
        rows: [
          ["Publisher", "ASD, Australian Government.", "Center for Internet Security.", "NIST, United States."],
          ["Size", "Eight strategies.", "18 controls with three Implementation Groups.", "Six functions with categories and outcomes."],
          ["Style", "Prescriptive, with maturity levels.", "Prescriptive safeguards, ranked by group.", "Outcome based, you choose the method."],
          ["Best at", "Stopping common intrusions on business networks.", "A full list of safeguards a small team can phase in.", "Talking about risk with executives and boards."],
          ["Typical asker", "Australian government buyers and suppliers.", "Managed service providers and some United States buyers.", "United States buyers, parent companies and regulators."],
          ["Effort shape", "Smallest. Mostly settings and patching.", "Medium. Needs an asset inventory and logging.", "Varies, since you define your own target profile."],
        ],
      },
    },
    {
      h2: "The rule behind each difference",
      body: [
        "The Essential Eight is short because ASD wanted a baseline an organisation could finish. It does not try to describe a whole security programme. CIS Controls are longer because they aim to list the safeguards a programme would contain, and the Implementation Groups exist so a small firm is not asked to do everything at once.",
        "NIST CSF does not tell you how to patch a server. It says that vulnerabilities should be identified and managed, and leaves you to pick the tool. That makes it flexible and a good fit for planning and reporting, but it also means two businesses can both claim to follow it and look very different. The Govern function added in version 2.0 puts leadership and policy in plain view, which is useful when a board or lender asks what you are doing.",
        "Mapping is possible. The Essential Eight strategies line up with parts of the CIS Controls and the Protect function of NIST CSF, so one piece of work can serve more than one request. A buyer may still want its own named framework in the contract, so read the clause before you assume.",
      ],
    },
    {
      h2: "A pick by business type",
      body: ["The deciding fact is who is asking, so read the contract or questionnaire first."],
      bullets: [
        "A supplier to Australian government or a defence prime: the Essential Eight, at the maturity level the buyer states.",
        "A software or services firm with United States customers: expect NIST CSF language, and map your work to it.",
        "An IT provider or a small team that wants a ranked to-do list: CIS Controls, starting at Implementation Group 1.",
        "A business with no buyer requirement: the Essential Eight, then the Govern and Respond ideas from NIST CSF as you grow.",
        "A firm with a parent company overseas: ask the parent which framework its group policy names.",
      ],
    },
  ],
  checklistHeading: "How to choose and apply one",
  checklist: [
    "Collect the security clauses from your three most valuable contracts or tenders.",
    "Note which framework each names and at what level.",
    "Where none is named, adopt the Essential Eight as your baseline.",
    "Score yourself against the baseline and list the gaps in order of risk.",
    "If CIS Controls are requested, start with Implementation Group 1 only.",
    "If NIST CSF is requested, write a short current profile and a target profile.",
    "Map each fix to every framework it serves, so work is counted once.",
    "Keep evidence for each control in one dated folder.",
    "Review the mapping when a buyer or a framework version changes.",
  ],
  faqs: [
    {
      q: "Is the Essential Eight enough on its own?",
      a: "It is a strong baseline against common attacks, but it does not cover governance, supplier management or physical security. Add those as your size and contracts require.",
    },
    {
      q: "Is NIST CSF mandatory in Australia?",
      a: "No. It is a United States framework that is voluntary for private businesses. It matters in Australia when a customer or parent company asks for it.",
    },
    {
      q: "Which framework suits a small team with no security staff?",
      a: "The Essential Eight is the shortest. CIS Controls Implementation Group 1 is also written for small organisations with limited resources.",
    },
    {
      q: "Can one project satisfy all three?",
      a: "Largely, for the technical parts. Multi-factor authentication, patching and tested backups appear in each. Governance and documentation differ, so check each buyer's wording.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD: Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "Center for Internet Security: CIS Critical Security Controls", url: "https://www.cisecurity.org/controls" },
    { label: "NIST: Cybersecurity Framework", url: "https://www.nist.gov/cyberframework" },
  ],
  related: ["/compare/essential-eight-vs-iso-27001-vs-soc-2", "/essential-eight/controls/maturity-level-one-checklist", "/compare/essential-eight-self-assessment-vs-independent-assessment", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
