import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "self-storage-operators",
  label: "Self-storage operators",
  title: "Privacy Act for Self-Storage Operators in Australia",
  metaDescription: "Self-storage operators keep ID, payment details, gate logs and CCTV. See whether the Privacy Act covers your facility, which other laws apply and a checklist.",
  h1: "The Privacy Act for self-storage operators",
  intro: [
    "A self-storage business collects identity documents, bank details, gate codes and hours of camera footage, and often works unmanned. Whether the Privacy Act 1988 applies depends on turnover and on who owns the business: a single independent facility under AU$3 million is likely to be exempt, while a multi-site operator or a franchise of a larger group is likely to be covered.",
    "This page walks through the test, what your systems record, the surveillance and state rules that apply to everyone, and a checklist for locking things down.",
  ],
  sections: [
    {
      h2: "Checking your status under section 6D",
      body: [
        "The small business exemption turns on annual turnover in the previous financial year. If it was AU$3 million or less, you start outside the Act. Then look at the exceptions: a business related to a body corporate that is not small is not exempt, and nor is one that discloses personal information for a benefit or is a contracted service provider under a Commonwealth contract.",
        "Group ownership catches many facilities. A site that earns little on its own can still be covered if it is related to a company that, with its related companies, turns over more than AU$3 million. Franchisees and managed sites should ask head office how the group is structured. Any operator can opt in under section 6EA.",
      ],
    },
    {
      h2: "What your systems record about customers",
      body: [
        "Customer data in this industry is mostly commercial, but it adds up to a good picture of someone's life.",
      ],
      bullets: [
        "Driver licence or passport copies, addresses, emergency contacts and vehicle registration numbers.",
        "Rental agreements, payment cards or direct debit details and arrears history.",
        "Gate and door access logs showing when each customer was on site, with unit numbers.",
        "CCTV footage of faces, vehicles and people loading or unloading.",
        "Inventory declarations and insurance details, and in some cases records about a house move, a separation or a bereavement.",
        "Notices sent when an account is in default, including lien and sale correspondence.",
      ],
    },
    {
      h2: "Cameras and access logs",
      body: [
        "Camera footage of an identifiable person is personal information, and a facility that records it needs a reason, a sign and a retention rule. Under the Act, APP 3 limits collection to what is reasonably necessary, and APP 5 means customers should be told about it, which is why signs at the gate and in the office matter. Keep footage only as long as a security purpose supports, then overwrite it.",
        "State and territory surveillance devices laws apply whether or not the Privacy Act does, and they are stricter on audio recording and on cameras that look into private spaces. Check the rules in each state where you operate before adding a new camera.",
        "Limit who can view live and recorded footage, log each export and never post clips on social media to identify a person without legal advice.",
      ],
    },
    {
      h2: "Systems, vendors and security",
      body: [
        "Storage businesses depend on a handful of platforms: management software, a gate system, online payments and an app. Each holds a slice of customer data and each is a place where a weak password or an unpatched controller can expose it. APP 11 expects reasonable steps, which in practice means unique logins, multi-factor authentication, up-to-date firmware on gate controllers and CCTV recorders, and a supplier contract that says who may access the data.",
        "Where a vendor is offshore, APP 8 applies to a covered operator. Ask for the hosting country and for a written statement of how data is protected. The Australian Cyber Security Centre publishes practical guidance for small business that suits an unmanned site.",
      ],
    },
    {
      h2: "Breaches and customer contact",
      body: [
        "For a covered operator, an eligible data breach under Part IIIC needs assessment within 30 days and notice to the OAIC and affected customers where serious harm is likely. A leak of identity scans and addresses clearly meets that mark. For an exempt operator there is no duty under the Act, but a notice to customers is still sensible when ID copies leave your control.",
        "Scams are another worry: fake rental listings and fake overdue-fee messages are common, so tell customers how you contact them and what you never ask for by text. Scamwatch has current examples.",
      ],
    },
  ],
  checklistHeading: "Self-storage privacy checklist",
  checklist: [
    "Confirm your status by checking turnover, related companies and the exceptions, and record the result with the date.",
    "List every system holding customer data: management software, gate controller, payments, CCTV, app and email.",
    "Stop keeping copies of ID you do not need, and store the ones you do in the management system, not in email.",
    "Post clear CCTV signs at the gate, in the office and in corridors, and write a short retention rule for footage.",
    "Restrict who can view and export footage, and keep a log of exports.",
    "Change every default password on gate controllers and recorders, and update their firmware on a schedule.",
    "Enable multi-factor authentication on the management platform, email and payment accounts.",
    "Ask vendors where data is hosted and put access terms in writing.",
    "Write a short incident plan for a lost laptop, a gate system compromise or a footage leak.",
    "Train managers on privacy, scams and what to do with a police request for footage.",
  ],
  faqs: [
    {
      q: "Do I need a sign for CCTV?",
      a: "If you are covered by the Privacy Act, APP 5 expects customers to know about collection, and a sign is the usual way. Some state surveillance laws add their own requirements, so check each state.",
    },
    {
      q: "Can I hand CCTV footage to the police?",
      a: "Often yes where a law requires or authorises it, or where it is reasonably necessary for an enforcement body's function. Ask for the request in writing and keep a record.",
    },
    {
      q: "Is a gate code personal information?",
      a: "On its own a code may not be, but an access log linking a code to a named customer and times is. Treat the log as personal information.",
    },
    {
      q: "I am a franchisee with small turnover. Am I covered?",
      a: "Possibly, if you are related to a larger company or the group is not small. Ask your franchisor how the structure is set up and check section 6D.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6EA and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Australian Cyber Security Centre", url: "https://www.cyber.gov.au/" },
    { label: "Scamwatch", url: "https://www.scamwatch.gov.au/" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/products/breach-response-runbook", "/privacy-law", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
