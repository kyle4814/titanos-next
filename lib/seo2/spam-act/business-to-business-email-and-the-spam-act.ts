import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "business-to-business-email-and-the-spam-act",
  label: "Business to business email",
  title: "B2B Cold Email and the Spam Act: Published Addresses",
  metaDescription: "Business emails are not exempt from the Spam Act 2003. When a conspicuously published work address supports consent, and why relevance to the role decides it.",
  h1: "Business to business email and the Spam Act: when a published work address is enough",
  intro: [
    "The Spam Act 2003 has no business to business exemption. A cold email to a manager at another company is a commercial electronic message if one of its purposes is to promote goods or services, and it needs the recipient's consent like any other. The Act does contain one narrow route to consent for work addresses, called conspicuous publication, and it is easy to overstate.",
    "This page walks through that route clause by clause, shows why the mere fact that an address is public does not help, and sets out the evidence to keep if you rely on it.",
  ],
  sections: [
    {
      h2: "The starting point: publication is not consent",
      body: [
        "Clause 4(1) of Schedule 2 to the Act says consent may not be inferred from the mere fact that an electronic address has been published. ACMA repeats it in its consent statement: do not send messages based solely on the fact that an email address has been published, because there are further conditions in the rules.",
        "That rules out the usual shortcuts of copying addresses from a directory, a conference attendee list or a LinkedIn profile and treating them as an invitation. It also covers addresses that you find by guessing a pattern such as firstname@company.com.au.",
      ],
    },
    {
      h2: "The conspicuous publication exception",
      body: [
        "Clause 4(2) sets out when consent is taken to exist. All of these must be true. The address enables the public, or a section of it, to send messages to a particular employee, director or officer, partner, office holder or self-employed individual, or to whoever holds a position or performs a function in an organisation. The address has been conspicuously published. It would be reasonable to assume the publication was with the agreement of that person or organisation. And the publication is not accompanied by a statement that unsolicited commercial messages are not wanted at that address.",
        "If every condition is met, consent is taken to exist only for messages that are relevant. For a named person the message must relate to their work related business, functions or duties. For a position the message must relate to that office, and for a function or role it must relate to that function.",
      ],
    },
    {
      h2: "Relevance does the real work",
      body: [
        "Take a practice manager whose address is on the clinic's contact page. An email about practice management software relates to the role. An email offering the same manager a discount on holiday accommodation does not. A generic mailbox such as info@ or accounts@ is published for a function, so only messages relevant to that function are covered, and an unrelated sales pitch sent to an accounts inbox has weak footing.",
        "A sole trader's published address is treated as a self-employed individual's, so the work related test applies there as well. If the page publishing the address carries a statement that unsolicited commercial messages are not wanted at it, the exception does not apply.",
      ],
      table: {
        caption: "Applying the clause 4 conditions",
        head: ["Situation", "Likely position"],
        rows: [
          ["Named manager's address on the company contact page, message about tools for their role", "Within the exception if no no-marketing statement appears"],
          ["Same address, message about an unrelated product", "Outside it, the message is not relevant"],
          ["Address inferred from a pattern or a leaked database", "Not published, no consent"],
          ["Contact page says no unsolicited sales emails", "Exception does not apply"],
          ["Address given to a conference organiser and passed on to sponsors", "Not published to the public, ask for consent"],
        ],
      },
    },
    {
      h2: "What still applies when the exception holds",
      body: [
        "Consent under clause 4 answers only section 16. The message must still identify you accurately under section 17 and carry the unsubscribe facility from section 18. If the person opts out, clause 6 of Schedule 2 says the withdrawal takes effect at the end of 5 business days, and any later marketing message to that address is unsolicited.",
        "Consent attaches to the relevant electronic account holder, which for a work address is the individual or organisation responsible for the account. The exception speaks of a particular address and particular messages, so it gives you no licence to build a general list from everything you find on a site.",
      ],
    },
    {
      h2: "Getting consent properly",
      body: [
        "The safest sources of business consent are a form where the person ticks an unticked box, or a conversation where you note their agreement and the date. You cannot email to ask for consent, because the request is itself marketing. A phone call to a business number is a separate channel with its own rules, covered in the Do Not Call Register Act 2006, and the register does not apply to numbers used primarily for business.",
      ],
    },
  ],
  checklistHeading: "Before you send a B2B campaign",
  checklist: [
    "Record where each address was found, with the page URL and the date.",
    "Check the page for any statement that unsolicited commercial messages are not wanted.",
    "Confirm the address is for a named person or a defined role, not a guess.",
    "Write each message so it is relevant to that person's work or role.",
    "Remove addresses that came from a purchased or scraped list.",
    "Include your legal name or ABN and working contact details.",
    "Add an unsubscribe that needs no login and action it within 5 business days.",
    "Keep the published page evidence in case ACMA asks.",
    "Move warm contacts onto express consent with a form or a conversation.",
  ],
  faqs: [
    { q: "Can I email any address on a company website?", a: "Not automatically. The address must be conspicuously published, it must be reasonable to assume the publication was agreed, there must be no no-marketing statement, and your message must be relevant to the person's work or role." },
    { q: "Does a generic address like info@ count?", a: "It can fall within the function or role limb of the exception, but your message has to be relevant to that function. A sales pitch unrelated to the inbox's purpose is poorly placed." },
    { q: "Are sole traders treated differently from companies?", a: "A self-employed individual's published address can fall under the exception for self-employed individuals, subject to the same work related relevance test and the same no-marketing exclusion." },
    { q: "Does the Privacy Act add anything for B2B email?", a: "It can. The ACMA statement notes that where the Spam Act does not apply, Australian Privacy Principle 7 on direct marketing may apply instead. Check whether your business is covered by the Privacy Act." },
  ],
  sources: [
    { label: "Spam Act 2003, Schedule 2 clause 4", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, consent statement of expectations for telemarketing and e-marketing", url: "https://www.acma.gov.au/publications/2024-07/guide/consumer-consent-expectations-businesses-conducting-telemarketing-and-e-marketing" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, Do Not Call Register", url: "https://www.acma.gov.au/do-not-call-register" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/purchased-lists-and-address-harvesting", "/questions/can-i-use-customer-emails-for-marketing", "/book"],
  updated: "2026-12-01",
};

export default entry;
