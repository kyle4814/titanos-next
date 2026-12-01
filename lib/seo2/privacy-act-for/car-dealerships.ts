import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "car-dealerships",
  label: "Car dealerships",
  title: "Privacy Act for Car Dealerships in Australia",
  metaDescription: "Car dealers collect licences, finance applications and trade-in data. Learn whether the Privacy Act covers your dealership, the credit rules and a checklist.",
  h1: "The Privacy Act for car dealerships",
  intro: [
    "A dealership sees a customer's driver licence, home address, income, credit history and what they drive, often all in one afternoon. Whether the Privacy Act 1988 binds you depends on your turnover and group structure, but most dealer groups are well above AU$3 million and many independents are caught by an exception, so the safe starting point is that it does.",
    "This page covers the test, what a deal file holds, the extra rules that apply when you arrange finance, the vehicle data issue and a checklist you can use with your sales and finance teams.",
  ],
  sections: [
    {
      h2: "The turnover line and who falls outside it",
      body: [
        "A small business operator, with turnover of AU$3 million or less in the previous financial year, is generally exempt under section 6D. A car yard has a high revenue per sale, so even a small dealership can pass that line quickly. Dealerships that are part of a group or franchise also need to look at related-company rules, which remove the exemption when a related body corporate is not small.",
        "Where a dealership handles credit reporting information or tax file numbers, other rules in section 6D apply as well. A dealer who is unsure should treat the Act as applying and confirm later, because the work to comply is the same work that protects customers.",
      ],
    },
    {
      h2: "What a deal file contains",
      body: [
        "A typical file is a bundle of identity and financial data.",
      ],
      bullets: [
        "Driver licence copies, addresses, dates of birth and employment details.",
        "Finance and lease applications, pay slips, bank statements and credit check results.",
        "Trade-in details, registration numbers, odometer readings and service history.",
        "Insurance, warranty and extended-cover applications, which may include claims history.",
        "Test drive records, photos of customers' vehicles and CCTV on the lot.",
        "Marketing preferences, enquiry form data and call recordings.",
      ],
    },
    {
      h2: "Finance, credit reporting and other regulators",
      body: [
        "If you arrange finance for buyers, other regulators come into play. Credit assistance is regulated under consumer credit law and ASIC administers it, and a dealer usually acts under a credit licence or as an authorised representative of one. That regime has its own record and disclosure rules. Credit reporting under Part IIIA of the Privacy Act has strict limits on who can obtain a credit report and for what purpose, and it applies to credit providers.",
        "State and territory motor dealer laws also require licences and records, and each state has its own regulator. These add to the Privacy Act and do not replace it. Your finance and insurance staff should know which licence they work under and what it requires.",
        "If you collect licence details for test drives, APP 3 and APP 5 mean you should collect only what you need and tell the customer why.",
      ],
    },
    {
      h2: "Connected cars and customer data",
      body: [
        "Modern vehicles collect location, driving behaviour and phone contacts. When a customer trades in a car, that data may still sit in the vehicle or in a linked app account. Wipe infotainment systems, remove linked profiles and help the customer log out of the connected services before handover. The data may be personal information even if you did not collect it, and leaving it exposed is a security failure.",
        "Dealer management systems and marketing platforms add more vendors. APP 8 covers overseas hosting, and APP 7 limits direct marketing, which sits alongside the Spam Act for email and SMS.",
      ],
    },
    {
      h2: "Security and breaches",
      body: [
        "Dealerships have been hit by ransomware and by email fraud that redirects buyers' deposit payments. The Australian Cyber Security Centre recommends multi-factor authentication, patching, backups and staff awareness, and each applies to a sales floor. Teach staff to confirm any change to bank details by phone.",
        "A covered dealership must assess a suspected eligible data breach within 30 days and notify the OAIC and affected customers where serious harm is likely. Finance applications and licence copies make harm likely, so decide in advance who runs the assessment.",
      ],
    },
  ],
  checklistHeading: "Car dealership privacy checklist",
  checklist: [
    "Decide whether you are an APP entity by checking turnover, group structure and the section 6D exceptions, and record it.",
    "Confirm which credit licence or authorisation your finance team works under and what its record rules require.",
    "List every system holding customer data: dealer management, CRM, finance portals, email, phones and CCTV.",
    "Scan licences into the system and shred or delete the loose copies and test drive sheets.",
    "Add a short privacy notice to enquiry forms, finance applications and the test drive sheet.",
    "Enable multi-factor authentication on email, dealer management and finance portals, and use named logins.",
    "Wipe infotainment data and unlink connected accounts on every trade-in before it goes on the lot.",
    "Verify any change to deposit or settlement bank details by phone on a known number.",
    "Set retention periods for deal files that match your licence and state rules, then destroy the rest.",
    "Run a yearly session for sales and finance staff on privacy, scams and data breaches.",
  ],
  faqs: [
    {
      q: "Does the Act apply if I do not provide finance?",
      a: "It can still apply through turnover, group structure or other exceptions in section 6D. Providing finance adds consumer credit and credit reporting rules on top.",
    },
    {
      q: "Can I run a credit check on every buyer?",
      a: "Credit reporting rules in Part IIIA restrict who can get a credit report and why. Obtain one only where you are entitled to and for a permitted purpose connected to a credit application.",
    },
    {
      q: "Is the data in a traded-in car my responsibility?",
      a: "Treat it as a risk. Clearing the vehicle and unlinking accounts is a sensible security step, because personal information left on the car may reach the next owner.",
    },
    {
      q: "Do marketing emails to past customers need consent?",
      a: "Commercial emails and texts generally need consent and an unsubscribe option under the Spam Act, and APP 7 sets additional rules for direct marketing by covered entities.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, Part IIIA and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "ASIC: credit licensing", url: "https://www.asic.gov.au/" },
    { label: "Australian Cyber Security Centre", url: "https://www.cyber.gov.au/" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/products/breach-response-runbook", "/privacy-law", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
