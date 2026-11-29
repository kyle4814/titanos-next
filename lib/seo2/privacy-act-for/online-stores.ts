import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";
const POLA = "https://www.legislation.gov.au/C2024A00128/latest/text";

const entry: Seo2Entry = {
  slug: "online-stores",
  label: "Online stores",
  title: "Privacy Act for Australian Online Stores",
  metaDescription: "An online shop holds names, addresses, order history and tracking data. See when the Privacy Act applies, what pixels and email lists change, and what to fix.",
  h1: "The Privacy Act for Australian online stores",
  intro: [
    "A small online store with turnover of AU$3 million or less is often outside the Australian Privacy Principles, but the exemption is narrower for shops than it looks. Sharing customer details with an advertiser, a data partner or a list swap in return for a benefit can remove it, and the Spam Act and the statutory privacy tort apply to you regardless.",
    "This page covers the data a web shop collects, the point where tracking pixels and email lists become a legal question, the automated decision rules that start on 10 December 2026, and a checklist that fits a team of one to ten.",
  ],
  sections: [
    {
      h2: "When the small business exemption stops helping a shop",
      body: [
        "A business with annual turnover of AU$3,000,000 or less is a small business under section 6D, and a small business operator is outside the Australian Privacy Principles. Section 6D(4) then lists the ways out. Two bite online sellers in particular. Paragraph (c) removes the exemption from an operator that discloses personal information about another individual to anyone else for a benefit, service or advantage, and paragraph (d) does the same for one that provides a benefit, service or advantage to collect personal information from someone else.",
        "Subsections 6D(7) and 6D(8) preserve the exemption where the individual consented or the law required or authorised the disclosure or collection. The lesson is to get clear, recorded consent before customer data goes to a partner, a lead generator or a co-marketing arrangement, and to read the fine print of any ad or analytics product that says it receives customer lists.",
        "A store that turns over more than AU$3 million, or sits in a group with a larger business, is an APP entity and must meet all thirteen principles.",
      ],
    },
    {
      h2: "What an online store actually collects",
      body: [
        "Most owners think of an order form. The real inventory is longer.",
      ],
      bullets: [
        "Names, delivery and billing addresses, phone numbers and email addresses for every order, including gifts shipped to someone else.",
        "Order history, returns and refund reasons, and any customer service chat or email, which can reveal health, family or financial circumstances.",
        "Account passwords, saved cards held as tokens by your payment provider, and device, IP and browsing data.",
        "Data shared with your platform, shipping apps, review tools, email platform and any advertising pixel installed on the site.",
        "Staff and warehouse records, plus any photos or reviews customers upload.",
      ],
    },
    {
      h2: "Pixels, email lists and overseas software",
      body: [
        "Advertising pixels and analytics tags send browsing and purchase events to a third party. Where an APP entity does that, APP 5 requires reasonable steps to tell customers that their information is collected and who it is usually disclosed to, and APP 6 limits use and disclosure to the purpose of collection unless consent or an exception applies. A privacy policy that says nothing about pixels is the most common gap.",
        "Email and SMS marketing is controlled twice. Sections 16, 17 and 18 of the Spam Act 2003 require consent, accurate sender identification and a working unsubscribe, and ACMA enforces them. APP 7 adds its own direct marketing rules for APP entities, and APP 7.8 steps aside to the extent the Spam Act or the Do Not Call Register Act applies. Buying a list never creates consent.",
        "Most shop platforms, payment tools and email services are hosted overseas. APP 8.1 requires an APP entity to take reasonable steps to ensure an overseas recipient does not breach the principles, so list your providers and where they store data.",
      ],
    },
    {
      h2: "Automated decisions and children's privacy",
      body: [
        "From 10 December 2026 an APP privacy policy must describe decisions where a computer program makes a decision, or does a thing substantially and directly related to it, that could reasonably be expected to significantly affect an individual's rights or interests and uses their personal information. Schedule 1 Part 15 of the Privacy and Other Legislation Amendment Act 2024 says that includes decisions affecting rights under a contract or access to a significant service. A fraud tool that automatically cancels orders or closes accounts is worth reviewing, whereas a simple product recommendation is unlikely to qualify.",
        "The Act also requires a Children's Online Privacy Code, which binds services under the Online Safety Act 2021 definitions (social media, relevant electronic and designated internet services) that are likely to be accessed by children. A normal shop is not obviously one of those, but a store with chat, community or gaming features should check.",
      ],
    },
    {
      h2: "Breaches and the tort",
      body: [
        "Typical online shop incidents are a stolen admin password, a malicious script injected into checkout, a misconfigured export or a mailing sent to the wrong list. If an APP entity suspects an eligible data breach, section 26WH requires an assessment within 30 days, and section 26WK then requires a statement to the Commissioner. Even where the principles do not bind you, Schedule 2 of the Privacy Act lets an individual sue for a serious, intentional or reckless misuse of information about them.",
      ],
    },
  ],
  checklistHeading: "Online store privacy checklist",
  checklist: [
    "Check turnover against section 6D, and check whether you receive or give any benefit for customer data under section 6D(4)(c) or (d).",
    "List every app, plugin, pixel and platform that touches customer data, and note where each one stores it.",
    "Add or update your privacy policy with the data you collect, your pixels, overseas providers and how customers can ask for access or correction.",
    "Show a short collection notice at checkout and account creation that links to the policy.",
    "Use double opt-in or a clear checkbox for marketing, include your business name and an unsubscribe link in every message, and honour opt-outs promptly.",
    "Turn on multi-factor authentication for the store admin, email, payment and domain accounts, and remove old staff and agency users.",
    "Keep card data with your payment provider and never store full card numbers in orders, email or spreadsheets.",
    "Review any fraud, pricing or approval tool for decisions that could significantly affect a customer, before 10 December 2026.",
    "Set a retention period for old orders, enquiries and abandoned carts, and delete or de-identify what you no longer need.",
    "Write a one-page breach plan covering who assesses, who contacts customers and how you log a 30-day assessment.",
  ],
  faqs: [
    {
      q: "Do I need a privacy policy if I only sell a few products?",
      a: "An APP entity must have one under APP 1.3. Even a small business operator that is outside the principles benefits from one, because customers, payment providers and platforms often ask for it.",
    },
    {
      q: "Can I add a Facebook or Google pixel?",
      a: "Yes, but tell customers in your policy and at collection, and avoid sending sensitive information. If you receive a benefit for passing customer data on, check section 6D(4)(c) as well.",
    },
    {
      q: "I only ship to Australia. Do overseas laws still matter?",
      a: "They can if you sell to people elsewhere or target them. Check the rules of the countries you sell into, because the Privacy Act does not answer that question.",
    },
    {
      q: "What counts as consent for marketing emails?",
      a: "The Spam Act asks for express consent, or inferred consent from an existing relationship in limited cases. A ticked box, a signup form and a record of when it happened give you the best evidence.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 26WH, 26WK, Schedules 1 and 2 (legislation.gov.au)", url: ACT },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: POLA },
    { label: "Spam Act 2003 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA: avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
  related: ["/privacy-act", "/guides/privacy-act-small-business-australia", "/guides/email-security-small-business-australia", "/privacy-care", "/scan", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
