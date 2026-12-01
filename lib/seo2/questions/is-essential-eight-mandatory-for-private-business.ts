import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "is-essential-eight-mandatory-for-private-business",
  label: "Is Essential Eight mandatory?",
  title: "Is the Essential Eight Mandatory for Private Business?",
  metaDescription: "No law makes the Essential Eight mandatory for most private businesses. See who is required to use it, who is asked to, and when a contract makes it a must.",
  h1: "Is the Essential Eight mandatory for a private business?",
  intro: [
    "For most private businesses in Australia, no. The Essential Eight is a set of mitigation strategies published by the Australian Signals Directorate (ASD), and no Commonwealth law requires an ordinary private company to adopt it. It is mandatory in a narrower set of places: parts of the Commonwealth government, and any business that has signed a contract or insurance condition that names it.",
    "That answer comes with a catch. The Essential Eight is the most widely cited yardstick for what a reasonable level of cyber security looks like, so a business that ignores it can still end up measured against it. This page explains who is required, who is asked, and how to find out which group you are in.",
  ],
  sections: [
    {
      h2: "Who is required to use it",
      body: [
        "ASD describes the Essential Eight as its recommended baseline for all organisations. A requirement is a different thing, and it sits mainly in government policy. The Protective Security Policy Framework (PSPF) directs non-corporate Commonwealth entities to implement the Essential Eight to a stated maturity level, and it reports on progress. That requirement binds those agencies, not the businesses that sell to them.",
        "State and territory governments set their own rules for their own agencies. Some require alignment to the Essential Eight or to a similar standard, and the details vary by jurisdiction, so check the policy of the agency you deal with rather than assuming one national rule.",
      ],
    },
    {
      h2: "Who is asked to, without a law behind it",
      body: [
        "Several groups are not bound by statute but meet the Essential Eight anyway, because someone with influence over them asks.",
      ],
      bullets: [
        "Suppliers to government. A tender or panel contract can require a stated maturity level as a condition of doing the work, and a supplier that cannot show it may not be shortlisted.",
        "Larger private customers. Banks, hospitals, universities and large enterprises often send security questionnaires to suppliers, and the Essential Eight is a common reference point for the answers.",
        "Cyber insurance applicants. Proposal forms ask about controls such as multi-factor authentication, patching and backups, which overlap heavily with the Essential Eight.",
        "Regulated entities. Industry regulators, for example in finance and critical infrastructure, publish their own standards. These are separate from the Essential Eight, though the controls often overlap.",
      ],
    },
    {
      h2: "How the Privacy Act connects to it",
      body: [
        "If the Privacy Act 1988 covers your business, Australian Privacy Principle 11 requires you to take reasonable steps to protect personal information from misuse, interference, loss and unauthorised access. The Act does not name the Essential Eight. The Office of the Australian Information Commissioner (OAIC) does publish guidance on securing personal information, and the controls it describes sit in the same territory as the Essential Eight.",
        "In practice, if a breach is investigated, asking whether you had patching, multi-factor authentication and backups in place is a natural way to test whether your steps were reasonable. So the Essential Eight is not mandatory in law, but it is useful evidence of reasonable steps. Our page on [fines for poor cyber security](/questions/can-i-be-fined-for-poor-cyber-security-in-australia) covers the legal test in more detail.",
      ],
    },
    {
      h2: "How to find out which group you are in",
      body: [
        "Look at three documents. First, any government or large-customer contract you hold or are bidding for, and search it for Essential Eight, ASD, PSPF or maturity level. Second, your cyber insurance proposal and policy wording. Third, any industry regulator standard that applies to your sector.",
        "If none of the three names the Essential Eight, you are not required to use it. Adopting it is still a sound choice, because it gives you a short, ordered list of controls and a clear way to say what you have done.",
      ],
    },
    {
      h2: "Starting without a mandate",
      body: [
        "Aiming for maturity level one is a practical first target for a small business. It covers all eight strategies at a basic level, and it is a defined target rather than a vague aim to be more secure. Our explanation of [what maturity level one means](/questions/what-is-essential-eight-maturity-level-one) sets out what that involves.",
      ],
    },
  ],
  checklistHeading: "Checklist to confirm your position",
  checklist: [
    "Search every government and large-customer contract you hold for Essential Eight, ASD, PSPF and maturity level.",
    "Read your cyber insurance proposal and policy for named controls and any stated standard.",
    "Check whether an industry regulator publishes a security standard for your sector.",
    "Ask any government agency you supply which maturity level it expects, and in writing.",
    "Record the answer for each source, including the date you checked.",
    "Work out whether the Privacy Act covers you, because APP 11 applies if it does.",
    "List the eight strategies and note which you already meet in a basic form.",
    "Choose maturity level one as a first target unless a contract names another level.",
    "Set a review date, because requirements change when contracts renew.",
  ],
  faqs: [
    {
      q: "Is the Essential Eight a law?",
      a: "No. It is guidance published by ASD. It becomes binding only where a government policy, a contract or an insurance condition requires it.",
    },
    {
      q: "Does a small business have to follow the Essential Eight?",
      a: "Not by law in general. A small business that supplies government or large customers may be asked to show it, and that request is contractual.",
    },
    {
      q: "Which maturity level is required?",
      a: "There is no single level for private business. Where a level is required, the contract or policy states it. If it does not name one, ask the other party.",
    },
    {
      q: "Is following the Essential Eight enough to satisfy the Privacy Act?",
      a: "It is not a legal safe harbour. It is useful evidence of reasonable steps, but the Act asks whether your steps were reasonable in your circumstances.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "Protective Security Policy Framework (protectivesecurity.gov.au)", url: "https://www.protectivesecurity.gov.au/" },
    { label: "Privacy Act 1988, Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: guide to securing personal information", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/guide-to-securing-personal-information" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/questions/what-is-essential-eight-maturity-level-one", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
