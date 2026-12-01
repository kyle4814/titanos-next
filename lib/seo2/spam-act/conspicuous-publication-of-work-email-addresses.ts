import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "conspicuous-publication-of-work-email-addresses",
  label: "Conspicuous publication of work emails",
  title: "Emailing Work Addresses Published Online: Spam Act",
  metaDescription: "Can you email a work address you found on a website? The Spam Act conspicuous publication test, the relevance condition and when you still need to ask first.",
  h1: "Emailing a work address you found on a website: the conspicuous publication test",
  intro: [
    "Short answer: sometimes. The Spam Act 2003 lets you infer consent to send a commercial electronic message to a work email address when the address is conspicuously published, nothing near it says the person does not want unsolicited messages, and your message relates to the work-related business of the person or organisation the address belongs to. If any one of those conditions fails, you have no consent and the message is spam.",
    "This page walks through each condition in plain terms, shows where small businesses most often get it wrong, and explains what to keep on file. The Australian Communications and Media Authority (ACMA) enforces the Act, and the burden of showing consent sits with the sender.",
  ],
  sections: [
    {
      h2: "Where the rule comes from",
      body: [
        "Section 16 of the Act prohibits sending an unsolicited commercial electronic message that has an Australian link. A message is unsolicited when the recipient has neither given express consent nor can reasonably be taken to have consented. Schedule 2 of the Act explains how consent can be inferred, and conspicuous publication is one of the situations it covers.",
        "Nothing in the Act treats business addresses differently from personal ones. A work address is covered by the same prohibition. What changes is the route by which you can show consent, because a person who publishes a work address as a point of contact may be taken to expect contact related to their role.",
      ],
    },
    {
      h2: "The three conditions",
      body: [
        "ACMA's guidance for businesses sets out the test. All three conditions must be met together, and you should be able to show each one with a record made at the time you collected the address.",
      ],
      bullets: [
        "The address is conspicuously published. It appears openly in a place a reasonable person would see it, such as a contact page, a staff directory or an industry listing, and was not buried, hidden or found by software.",
        "The publication does not carry a statement that the person or organisation does not want to receive unsolicited commercial messages at that address.",
        "Your message is relevant to the work-related business, functions or duties of the person who holds the address.",
      ],
    },
    {
      h2: "The relevance condition in practice",
      body: [
        "Relevance is where most senders fail. A message offering accounting software to a practice manager who handles accounts can meet the test. The same message sent to a receptionist, or to the general inbox of a business that has no use for it, is harder to defend.",
        "Think about the role attached to the address, not the industry as a whole. An address published for sales enquiries invites sales contact from a supplier. An address published for media enquiries does not invite a hosting offer. If you cannot explain in one sentence why this person would expect your message, treat consent as absent.",
      ],
      table: {
        caption: "Published work addresses and the conspicuous publication test",
        head: ["Situation", "Likely position"],
        rows: [
          ["Role address on a contact page, message about that role's work", "Can support inferred consent"],
          ["Same page carries a no unsolicited marketing notice", "No inferred consent"],
          ["Message has no link to the person's role", "No inferred consent"],
          ["Address copied by software from many pages", "Address harvesting, not allowed"],
        ],
      },
    },
    {
      h2: "What does not count as conspicuous publication",
      body: [
        "An address you pieced together from a pattern, such as first name dot surname at a domain, was not published at all. An address that appears only inside a document, a leaked file or a private group is not conspicuous. Addresses collected by scraping tools are covered separately by the address harvesting rules, which apply regardless of the consent argument.",
        "Even where you meet the test, the message must still identify you accurately and include a working unsubscribe facility. Inferred consent never removes those two duties.",
      ],
    },
    {
      h2: "Record what you saw",
      body: [
        "Because you carry the burden of proof, capture the evidence when you add the address. Save the page address, the date, a screenshot showing the address and any nearby notice, and a short note of the role and why your message is relevant. A spreadsheet with those columns is enough for a small business.",
        "Review the source again before each new campaign. A business that adds a no marketing notice to its contact page later has withdrawn the basis for inferred consent from that point.",
      ],
    },
  ],
  checklistHeading: "Before you email a published work address",
  checklist: [
    "Confirm the address is openly displayed on the organisation's own site or a public listing.",
    "Read the whole page and the footer for any statement refusing unsolicited commercial messages.",
    "Write one sentence linking your offer to the role the address belongs to.",
    "Skip general inboxes and personal staff addresses with no link to your offer.",
    "Save the page address, date and a screenshot as your record.",
    "Never guess addresses from name patterns or collect them with software.",
    "Name your business and give contact details in the message.",
    "Include a working unsubscribe link and action requests within five working days.",
    "Record the source against each contact in your sending tool.",
    "Re-check the source page before every new campaign.",
  ],
  faqs: [
    { q: "Does this apply to sole traders and small firms?", a: "Yes. The Act applies to any person or organisation sending a commercial electronic message with an Australian link, whatever the size of the sender or the recipient." },
    { q: "Is a LinkedIn email address conspicuous publication?", a: "It can be, if the person has posted a work address openly on a public profile and the other conditions are met. An address visible only to connections is not openly published." },
    { q: "What if the page has no notice either way?", a: "Silence on the page satisfies the second condition only. You still need the address to be openly published and your message to be relevant to the person's work." },
    { q: "Who has to prove consent?", a: "The sender. ACMA says it is up to you to show you had consent if a complaint is made, so keep your evidence." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, Spam Act overview", url: "https://www.acma.gov.au/spam" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/business-to-business-email-and-the-spam-act", "/spam-act/purchased-lists-and-address-harvesting", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
