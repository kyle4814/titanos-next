import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "retail-shops",
  label: "Retail shops",
  title: "Privacy Act for Retail Shops and Boutiques",
  metaDescription: "Shop cameras, loyalty clubs, emailed receipts and store credit all raise privacy questions. A plain Australian guide for a bricks and mortar retailer.",
  h1: "The Privacy Act for retail shops",
  intro: [
    "Most single-store retailers with turnover of AU$3 million or less are small business operators and sit outside the Australian Privacy Principles. That does not make a shop a privacy-free zone. Loyalty clubs, store credit cards, shop cameras, emailed receipts and lists of banned customers each bring their own rules or risks, and some of them remove the exemption altogether.",
    "This page is about the physical shop: what a retailer collects at the counter and on the ceiling, which activities change your status under the Act, and a checklist for a boutique, giftware store or small chain.",
  ],
  sections: [
    {
      h2: "Where retail can lose the exemption",
      body: [
        "Section 6D treats a business as small if its previous financial year turnover was AU$3,000,000 or less, and section 6D(9) denies the status to a body corporate related to one that is not small. A retail chain of small companies under one owner is tested as a group.",
        "Two retail-specific points matter. Section 6G(1)(c) makes a retailer that issues credit cards to individuals in connection with its sales a credit provider, and section 6G(2) does the same for a supplier that allows payment to be deferred for at least 7 days, but only in relation to that credit. Layby and store credit schemes should be reviewed against the credit reporting provisions in Part IIIA.",
        "Loyalty programs are the other. Section 6D(4)(c) removes the exemption from an operator that discloses personal information about someone to anyone else for a benefit, service or advantage, unless the person consented or a law required or authorised it. A program that sells member data to partners, or exchanges it for rewards funding, deserves a consent check.",
      ],
    },
    {
      h2: "What a shop collects, often without noticing",
      body: [
        "Retail data comes from three places: the till, the website or app, and the building itself.",
      ],
      bullets: [
        "Loyalty and account details, purchase histories, birthdays, children's names and preferences.",
        "Emailed receipts, returns paperwork and warranty registrations, which link a person to a product and a date.",
        "Gift card, layby and special order records, with phone numbers and payment arrangements.",
        "CCTV footage of customers and staff, and sometimes audio, which is a separate legal issue in several states.",
        "Wi-Fi sign-in data, click and collect orders and photos or video from social media posts.",
        "Staff rosters, timesheets and tax file numbers, which sit under different rules.",
      ],
    },
    {
      h2: "Cameras, facial recognition and watch lists",
      body: [
        "CCTV is lawful for deterring theft in most places, but where an APP entity operates it, APP 5 expects customers to be told, and signs at the entrance are the usual answer. Under APP 11.2 you should delete footage you no longer need, so set a retention period, and limit who can view or export it.",
        "Facial recognition is a different category. Section 6 defines sensitive information to include biometric information used for automated verification or identification and biometric templates, and APP 3.3 generally requires consent to collect it. The OAIC has published guidance on facial recognition in retail, and decisions about large retailers have been reviewed by the Administrative Review Tribunal, so the position is still moving. A small shop should not install it without specific advice.",
        "Sharing photos of suspected thieves with neighbouring shops or a centre group chat is a disclosure of personal information. An APP entity needs a valid basis under APP 6, and any shop risks the Schedule 2 tort or a defamation claim if the person is misidentified. Report incidents to police and keep records of what you disclosed.",
      ],
    },
    {
      h2: "Marketing at the counter",
      body: [
        "Asking a customer for an email address at the till is collection under APP 5 if you are an APP entity, and the Spam Act 2003 applies to every shop that sends commercial email or SMS. Sections 16, 17 and 18 require consent, the sender's identity and a working unsubscribe. A customer who gave an address for a receipt has not necessarily agreed to a sale newsletter, so ask separately and record the answer.",
        "APP 7.2 allows direct marketing to existing customers if they would reasonably expect it and you provide a simple opt-out, and APP 7.3 sets stricter terms where they would not. APP 7.8 defers to the Spam Act and the Do Not Call Register Act for electronic and phone marketing.",
      ],
    },
    {
      h2: "Breaches and penalties",
      body: [
        "A stolen point-of-sale tablet, a customer file emailed to the wrong person or a compromised loyalty database can be an eligible data breach under section 26WE where the information is held by an APP entity and serious harm is likely. Section 26WH requires an assessment within 30 days. For a serious interference with privacy, a body corporate faces a maximum of the greatest of AU$50 million, three times the benefit (if a court can work it out) or, if it cannot, 30 percent of adjusted turnover, under section 13G.",
      ],
    },
  ],
  checklistHeading: "Retail shop privacy checklist",
  checklist: [
    "Confirm turnover and ownership structure against section 6D, including every related company in the group.",
    "Review any store credit card, layby or deferred payment scheme against section 6G, and note which accounts count as credit.",
    "Write down every collection point: till, loyalty form, website, app, Wi-Fi, CCTV, click and collect and gift card.",
    "Put a clear sign at each entrance where CCTV runs, switch off audio recording, and set a footage retention period.",
    "Ask separately for marketing consent at the till, record it, and make unsubscribe work in every message.",
    "Check that loyalty program terms say what you share, with whom and why, and do not pass member data on for a benefit without consent.",
    "Lock back-of-house systems: separate staff logins, a screen lock on the till and no customer files on personal phones.",
    "Agree a rule for CCTV stills: who can share them, with police only, and how each disclosure is logged.",
    "Publish a privacy policy in store and online, and give customers a short card or sign explaining what you collect.",
    "Write a breach plan that covers lost devices, wrong-recipient emails and supplier incidents, with a 30-day assessment record.",
  ],
  faqs: [
    {
      q: "Do I need a sign for CCTV?",
      a: "If the Privacy Act applies to you, APP 5 expects customers to be made aware of collection, and a clear sign is the usual way. Some state laws set separate requirements for cameras and staff notice.",
    },
    {
      q: "Can I ask for a customer's email for a receipt?",
      a: "Yes, for the receipt. Using the same address for sale emails needs consent under the Spam Act, so ask and record it as a separate step.",
    },
    {
      q: "Can I put a thief's photo on a shop group chat?",
      a: "Treat it as a disclosure of personal information with legal risk. Giving the footage to police is safer than circulating it.",
    },
    {
      q: "Do staff cameras need a different notice?",
      a: "Staff are covered by state workplace surveillance rules in some places, such as New South Wales, which require advance notice. Check the law in your state and tell your team in writing.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6, 6D, 6G, 13G, 26WE, 26WH and Schedule 1 (legislation.gov.au)", url: ACT },
    { label: "Spam Act 2003, sections 16 to 18 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "OAIC: Facial recognition technology in retail settings", url: "https://www.oaic.gov.au/news/blog/facial-recognition-technology-in-retail-settings-after-the-bunnings-decision" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "ACMA: avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/guides/email-security-small-business-australia", "/privacy-care", "/book", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
