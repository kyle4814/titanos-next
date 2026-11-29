import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";
const QLD_RTRA = "https://www.legislation.qld.gov.au/view/html/inforce/current/act-2008-073";

const entry: Seo2Entry = {
  slug: "property-managers",
  label: "Property managers",
  title: "Privacy Act for Property Managers in Australia",
  metaDescription: "Rental applications, tenancy databases and utility connection referrals carry privacy duties. What managers must handle, with Queensland as the example.",
  h1: "The Privacy Act for property managers",
  intro: [
    "A property management business holds a detailed picture of every tenant: identity documents, income, employer, referees, rental history and, inside the home, photos taken at each inspection. Whether the Privacy Act's APPs apply depends on turnover and a few exceptions, and one common income stream, referral fees for utility connections, can remove the small business exemption altogether.",
    "Tenancy rules are state law and they differ. This page uses the Queensland Residential Tenancies and Rooming Accommodation Act 2008 as a worked example of how a state law tightens what you may ask for and keep, and tells you what to check in your own state.",
  ],
  sections: [
    {
      h2: "The referral fee trap",
      body: [
        "Under section 6D(1) a business with turnover of AU$3 million or less in the previous year is a small business. Section 6D(4)(c) then says an operator is not a small business operator if it discloses personal information about another individual to anyone else for a benefit, service or advantage. Section 6D(7) lets you off if the disclosure is with the individual's consent or required or authorised by legislation.",
        "Passing a new tenant's name and contact details to a utility connection or moving service that pays a commission is a benefit in the ordinary sense. If your agency does this, treat the exemption as unavailable unless you obtained clear, recorded consent from the tenant first. Collecting information from someone else in return for a benefit is caught by section 6D(4)(d) in the same way.",
        "A related body corporate rule also applies. Under section 6D(9) a body corporate related to one that carries on a business that is not small is not a small business operator.",
      ],
    },
    {
      h2: "Tenant applications: what you can ask and keep",
      body: [
        "Queensland's Act is specific. Section 57B requires an agent who asks a prospective tenant to apply to use the approved form, which asks only for name and contact details, previous tenancy details, current employment, income, referees and the intended term. Section 57C allows a request for no more than two documents in each of three categories: identity, ability to pay rent, and suitability. It bars requests about tribunal matters, notices to remedy breach, bond claim history and bank or credit account transaction statements.",
        "Section 57D adds a records rule. If an applicant lets you sight an original identity document, you must not keep a copy without their consent. Section 57B(5) and (6) also require at least two ways to apply, one of which is not a restricted way, meaning an online platform run by someone who is not a real estate agent and collects the information for the lessor. Check the equivalent rules in your own state before you rely on a third-party application platform.",
        "These are tenancy laws with their own penalties. They sit beside APP 3 (collect only what is reasonably necessary), APP 5 (tell people what you collect and why) and APP 11 (secure it and destroy it when no longer needed).",
      ],
    },
    {
      h2: "Tenancy databases",
      body: [
        "Queensland's Part 3 of Chapter 9 regulates tenancy databases. An agent who usually uses a database must give applicants written notice of which ones (section 458A), and must tell an applicant within seven days if they are listed (458B). A person may only list someone after the agreement has ended and for a prescribed reason, must give the person a copy and at least 14 days to object, and must not list information they know is inaccurate or out of date (459). A database operator must not keep a listing for more than three years (459D).",
        "Other states have their own versions. The privacy point is general: a listing is personal information with a legal dispute path, so keep the supporting evidence and the notices in the tenant's file.",
      ],
    },
    {
      h2: "What a management file holds",
      body: ["Property managers collect more than an application."],
      bullets: [
        "Ledgers, arrears notices, bond records and payment history.",
        "Inspection reports and photos of the inside of the home, which may show family members, belongings and health aids.",
        "Maintenance requests naming access times, key holders and trades, and smart lock or camera logs.",
        "Disclosures made to explain arrears or a lease break, which can include health information or family violence.",
        "Landlord details: bank accounts, tax information, and the identity of owners and their entities.",
      ],
    },
    {
      h2: "Fraud, access and the breach scheme",
      body: [
        "The ASD's Australian Cyber Security Centre has warned that criminals impersonate property parties and insert false bank details for settlement or rental payments, and recommends confirming changes by calling a known number and enabling multi-factor authentication on email. Rent redirection and landlord payment changes are the same pattern.",
        "Tenants and landlords can ask for their information under APP 12, and organisations must respond within a reasonable period. If a breach is likely to cause serious harm, Part IIIC requires an assessment within 30 days and notice to the OAIC and people affected.",
        "The AML/CTF Act's own note to section 6(5C) gives property management services as an example of a non-designated service in its drafting. If your business also sells or brokers sales, the sales side may be a real estate service in table 5; see our [sales agencies](/privacy-act/for/real-estate-agencies) page.",
      ],
    },
  ],
  checklistHeading: "Property manager privacy checklist",
  checklist: [
    "Check your turnover, related bodies and any commission or referral arrangements, and record whether the small business exemption still applies.",
    "Stop passing tenant details to connection or moving services unless the tenant has agreed in writing to the specific disclosure.",
    "Read your state's rental application rules and adjust your form and requests to match them.",
    "Offer at least two application methods, one not run by a third-party platform, if your state requires it.",
    "Do not copy identity documents you only need to sight, and delete copies you no longer need.",
    "Give applicants the notices your state requires about tenancy database use and listings.",
    "Store inspection photos in a controlled system, with a retention period, and avoid personal images where possible.",
    "Use multi-factor authentication on email and the property management system, and confirm payment detail changes by phone.",
    "Limit what trades receive: a name, an address and an access window, not a full file.",
    "Run a yearly privacy refresher for staff and keep a one-page breach plan at the front desk.",
  ],
  faqs: [
    {
      q: "Do I need a privacy policy if I am under the AU$3 million threshold?",
      a: "If the exemption applies you are not an APP entity. A tenant-facing notice still builds trust and your state tenancy law may require disclosures, so most managers publish one.",
    },
    {
      q: "Is a utility connection referral really a disclosure for a benefit?",
      a: "Section 6D(4)(c) catches disclosure of personal information to anyone for a benefit, service or advantage. A commission fits ordinary reading, and consent under 6D(7) is the safe answer. Take advice on your arrangement.",
    },
    {
      q: "Can I keep a copy of a tenant's licence?",
      a: "In Queensland, if you only sighted the original you must not keep a copy without consent (section 57D). Other states differ, and APP 11.2 requires you to destroy information you no longer need.",
    },
    {
      q: "Can a tenant see their file?",
      a: "Where the APPs apply, APP 12 gives access on request, with limited exceptions, within a reasonable period. State tenancy law may also give rights to specific documents.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6E, APPs 3, 5, 11, 12 and Part IIIC (legislation.gov.au)", url: ACT },
    { label: "Residential Tenancies and Rooming Accommodation Act 2008 (Qld), sections 57B to 57D and 458A to 459D", url: QLD_RTRA },
    { label: "Anti-Money Laundering and Counter-Terrorism Financing Act 2006, section 6(5C) (legislation.gov.au)", url: "https://www.legislation.gov.au/C2006A00169/latest/text" },
    { label: "ASD's ACSC: property related business email compromise scams", url: "https://www.cyber.gov.au/about-us/alerts/property-related-business-email-compromise-scams-rising-australia" },
    { label: "NSW Fair Trading", url: "https://www.fairtrading.nsw.gov.au/" },
    { label: "Consumer Affairs Victoria", url: "https://www.consumer.vic.gov.au/" },
  ],
  related: ["/privacy-law/queensland", "/privacy-act/for/real-estate-agencies", "/privacy-act/for/strata-managers", "/industries/real-estate", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
