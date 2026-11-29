import type { Seo2Entry } from "@/lib/seo2/types";

const SPAM = "https://www.legislation.gov.au/C2004A01214/latest/text";

const entry: Seo2Entry = {
  slug: "can-i-use-customer-emails-for-marketing",
  label: "Can I use customer emails for marketing?",
  title: "Can I Use Customer Emails for Marketing in Australia?",
  metaDescription: "Yes if you have consent, which can be express or reasonably inferred from the relationship. The Spam Act rules on consent, sender details and unsubscribe.",
  h1: "Can I use customer email addresses for marketing under the Spam Act?",
  intro: [
    "Yes, if the person has consented, you identify yourself clearly and every message carries a working way to unsubscribe. The Spam Act 2003 applies to commercial electronic messages with an Australian link, which covers email, SMS and instant messages, and it applies to a business of any size, including a sole trader with a handful of customers. The Privacy Act does not replace these rules, because Australian Privacy Principle 7.8 says the direct marketing principle does not apply to the extent the Spam Act applies.",
    "The question most owners actually have is narrower: does a customer who bought from me count as consent? Sometimes, depending on the relationship and what the message is about. This page sets out what the Act says, what the Australian Communications and Media Authority (ACMA) tells businesses and a practical way to keep a list you can defend.",
  ],
  sections: [
    {
      h2: "What counts as a commercial electronic message",
      body: [
        "Under section 6, a message is commercial if one of its purposes, judged from its content, presentation and the pages it links to, is to offer or advertise goods, services, land or a business opportunity, or to promote the supplier. A newsletter with a discount code is commercial. A pure invoice or a reply to a customer's question about their own job generally is not, though adding a promotion can change that. Voice calls on a standard telephone service are excluded, and fall under the separate Do Not Call Register rules.",
      ],
    },
    {
      h2: "Consent: express, or reasonably inferred",
      body: [
        "Section 16 prohibits sending an unsolicited commercial electronic message unless the account holder consented. Schedule 2 defines consent as express consent, or consent that can reasonably be inferred from the person's conduct and the business and other relationships. ACMA describes express consent as someone knowing and accepting that they will receive marketing from you, for example by completing a form, ticking a box, speaking to you by phone or in person. Under the Act, it is for you to show you had consent, so keep a record of who agreed, when and how.",
        "Inferred consent is weaker. ACMA's example is an existing, provable relationship, such as a subscription or an account, where the marketing relates directly to it. A person who simply bought once from you, or gave their address for a quote, is a thinner case. You also cannot send a message asking for consent, because that message is itself marketing.",
      ],
    },
    {
      h2: "Business email addresses and published addresses",
      body: [
        "Schedule 2 clause 4 says consent cannot be inferred from the mere fact an address has been published. There is a narrow exception for an address that is conspicuously published for a particular role or person, where it is reasonable to assume the publication is agreed, there is no notice declining unsolicited commercial messages, and your message relates to the work-related functions of that role. This is why a generic offer sent to a scraped list of company directors usually fails, while a specific, relevant message to a published procurement contact may not. Buying a list does not move the burden: you remain responsible for the consent behind each address, and address-harvesting software and harvested lists cannot be supplied, acquired or used (sections 20 to 22).",
      ],
    },
    {
      h2: "Sender details and the unsubscribe link",
      body: [
        "Section 17 requires each message to identify clearly and accurately who authorised it and how to contact them, with details likely to stay valid for 30 days. Section 18 requires a clear and conspicuous unsubscribe statement and an address that can receive unsubscribe messages for at least 30 days. Under Schedule 2 clause 6, a withdrawal of consent takes effect at the end of five business days. ACMA tells businesses to honour the request within five working days, without charging a fee.",
        "If you use a platform to send for you, the message must still identify your business as the one that authorised it. Check that the platform's automatic footer shows your legal name or ABN and a real postal or contact address.",
      ],
    },
    {
      h2: "Messages that do not need consent",
      body: [
        "Schedule 1 exempts designated commercial electronic messages from the consent and unsubscribe rules, though not from the sender identification rule. These include messages containing only factual information, such as a booking confirmation with the business's name and contact details, and messages from government bodies, registered political parties, registered charities and educational institutions about their own goods and services in the specified cases. A message that carries a sales pitch alongside the facts falls outside the first category.",
      ],
    },
    {
      h2: "Enforcement",
      body: [
        "ACMA enforces the Act. The Federal Court can order a pecuniary penalty for each contravention, set in penalty units under section 25, with higher maximums for the consent rule and for repeat contraventions. ACMA can also give formal warnings and infringement notices. Contraventions are civil, not criminal, but the cost and the reputational damage are real.",
      ],
    },
  ],
  checklistHeading: "Email list checklist",
  checklist: [
    "Decide the lawful basis for each list: express opt-in, a provable existing relationship or a conspicuously published business address relevant to the role.",
    "Add an unticked consent box to your quote, booking and sign-up forms, and say plainly what you will send.",
    "Store the consent record: name, address, date, source and the wording they agreed to.",
    "Do not email people asking them to subscribe, and never buy or scrape an email list.",
    "Put your legal name or ABN and a working contact address in every message.",
    "Add a clear unsubscribe line with a working link or reply address that stays active for at least 30 days.",
    "Process unsubscribes immediately, and no later than five business days, at no cost to the person.",
    "Keep a suppression list so unsubscribed addresses never return from a later import.",
    "Check every sending tool, including your CRM and any agency, adds your details and the unsubscribe line.",
    "Review the list each year, remove stale addresses and re-check consent where the original source is unclear.",
  ],
  faqs: [
    {
      q: "Can I email people who bought from me last year?",
      a: "Only if you can reasonably infer consent from an existing relationship and the message relates to it, or they ticked a marketing box. A single past sale does not settle it, and express consent is the safer route.",
    },
    {
      q: "Do the rules cover SMS and social media messages?",
      a: "Yes. The Act covers electronic messages sent to email, instant messaging and telephone accounts, so SMS and similar direct messages count. Standard voice calls are excluded.",
    },
    {
      q: "Is a cold email to a company a breach?",
      a: "It can be. A message to a published address is acceptable only within the narrow conspicuous publication exception, and it needs sender details and an unsubscribe option. Consent cannot be inferred from the mere fact an address is online.",
    },
    {
      q: "Does the small business exemption help with spam?",
      a: "No. The Spam Act has no turnover threshold, so a very small business has the same duties as a large one.",
    },
  ],
  sources: [
    { label: "Spam Act 2003, sections 5, 6, 16 to 18, 20 to 25 and Schedules 1 and 2 (legislation.gov.au)", url: SPAM },
    { label: "ACMA: avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA: spam", url: "https://www.acma.gov.au/spam" },
    { label: "Privacy Act 1988, Schedule 1 APP 7 direct marketing (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/questions/do-i-need-a-privacy-policy", "/questions/does-the-privacy-act-apply-under-3-million-turnover", "/templates/collection-notice-template", "/guides/email-security-small-business-australia", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
