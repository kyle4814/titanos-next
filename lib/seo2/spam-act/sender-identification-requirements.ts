import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "sender-identification-requirements",
  label: "Sender identification",
  title: "Spam Act Sender Identification: Name, ABN, Contacts",
  metaDescription: "Section 17 of the Spam Act 2003 says each commercial message must name who authorised it and give contact details valid for 30 days. Agencies covered.",
  h1: "Spam Act sender identification: who must be named and how long it must stay valid",
  intro: [
    "Section 17 of the Spam Act 2003 requires every commercial electronic message with an Australian link to identify the individual or organisation that authorised it, and to give accurate details for contacting them that are reasonably likely to stay valid for at least 30 days. ACMA guidance says to use the correct legal name of your business, or your name and Australian Business Number (ABN).",
    "Unlike the consent and unsubscribe rules, this one has almost no exemptions. Even government bodies, charities and other senders of designated messages must still comply. This page covers the four elements of section 17, the question of who counts as the authoriser when an agency sends for you, and the checks to run on templates.",
  ],
  sections: [
    {
      h2: "The four elements of section 17",
      body: [
        "First, the message must clearly and accurately identify the individual or organisation who authorised the sending. Second, it must include accurate information about how the recipient can readily contact them. Third, that information must meet any conditions in the regulations. Fourth, it must be reasonably likely to be valid for at least 30 days after the message is sent.",
        "The Spam Regulations 2021 set conditions only for the unsubscribe address, so for sender details the Act's own wording is the test. Accuracy is the key word. A trading name that nobody can connect to a legal entity, a phone number that rings out, or a reply address that bounces all fail it.",
      ],
    },
    {
      h2: "Who is the authoriser",
      body: [
        "Section 8 answers this. If an individual authorises a message on behalf of an organisation, the organisation is taken to have authorised it and the individual is not. If nobody else authorised a message, the person who sent it is taken to have authorised it.",
        "So when you hire an agency or a freelancer to run a campaign, you are normally the authoriser and the message has to name your business, not only theirs. ACMA says the same: where someone else sends on your behalf the message must still identify you as the business that authorised it. Your consent obligations also stay with you. An agency name in the footer with no mention of you leaves the message short of section 17.",
        "Franchise groups, buying groups and sponsors raise the same question. Ask which entity decided the message would go out and to whom, and name that one.",
      ],
    },
    {
      h2: "Legal name or ABN",
      body: [
        "ACMA's guidance gives two safe options. Use the correct legal name of the business, or use your name together with your ABN. A registered company name, such as Smith Plumbing Pty Ltd, satisfies the first. A sole trader who sends under a business name can use their own name and the ABN so the recipient can look the entity up on the public ABN register.",
        "A brand name alone is the common gap. If the brand is a trading name of a company, put the company's legal name or ABN somewhere in the footer. It does not need to be the headline of the message.",
      ],
      table: {
        caption: "What to put in a marketing email footer",
        head: ["Item", "Example", "Why"],
        rows: [
          ["Legal name or name and ABN", "Smith Plumbing Pty Ltd, ABN 00 000 000 000", "Identifies the authoriser"],
          ["Contact method", "A staffed phone number or monitored email address", "Lets the recipient reach a person"],
          ["Postal or street address", "Registered business address", "Strengthens the contact details"],
          ["Unsubscribe statement", "A visible link or reply instruction", "A separate duty under section 18"],
        ],
      },
    },
    {
      h2: "Contact details valid for 30 days",
      body: [
        "The 30 day limb catches businesses that use a temporary number for a campaign, a phone line that is staffed only during an event, or an email address on a domain about to lapse. Check that the details in a template will still work a month after the last send. If you plan to change a phone number or move premises, change the template before the new details apply.",
        "The same applies to a message queued by a scheduling tool. The 30 days run from when the message is sent, not when you wrote it.",
      ],
    },
    {
      h2: "Messages that are exempt from consent but not from this rule",
      body: [
        "Schedule 1 of the Act lists designated commercial electronic messages. These include factual messages with no commercial purpose beyond the sender's details, and messages from government bodies, registered charities, registered political parties and educational institutions about their own goods or services. They are exempt from the consent rule and the unsubscribe rule, but the Act's notes say they must still comply with section 17. A school newsletter promoting its own courses to current families still has to say who is sending it.",
      ],
    },
  ],
  checklistHeading: "Check every template against section 17",
  checklist: [
    "Write down the legal entity that decides each campaign goes out.",
    "Put that entity's legal name, or your name and ABN, in the footer of each template.",
    "Add a phone number or email address that a person monitors.",
    "Look up your ABN on the public register and confirm the name matches.",
    "Make sure the agency's name is not the only name in the message.",
    "Check reply addresses and the sending domain are real and stay active for 30 days after each send.",
    "Update templates before you change a phone number, address or domain.",
    "Include sender details in messages that are exempt from consent, such as a charity appeal.",
    "Review the template whenever you rebrand or restructure the business.",
  ],
  faqs: [
    { q: "Do I need my ABN in every marketing email?", a: "You need to identify yourself accurately. ACMA's guidance says to use the correct legal name of your business, or your name and ABN. If your emails already carry your full legal name, the ABN is not a separate requirement." },
    { q: "Can my email platform's name appear instead of mine?", a: "No. The platform or agency sending on your behalf does not replace you. The message must identify the individual or organisation that authorised it, which is normally your business." },
    { q: "Does the sender name field in the inbox count?", a: "It helps, but the rule is about the message as a whole. Put the full details in the body or footer, because some inboxes show only a display name." },
    { q: "Are messages to existing customers covered?", a: "Yes. Section 17 applies to commercial electronic messages whether or not the recipient is a customer, and whether or not you have consent." },
  ],
  sources: [
    { label: "Spam Act 2003, sections 8 and 17 and Schedule 1", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "Spam Regulations 2021", url: "https://www.legislation.gov.au/F2021L00285/latest/text" },
    { label: "ACMA, avoid sending spam: identify yourself as the sender", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, consent statement of expectations for telemarketing and e-marketing", url: "https://www.acma.gov.au/publications/2024-07/guide/consumer-consent-expectations-businesses-conducting-telemarketing-and-e-marketing" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/unsubscribe-requirements-five-working-days", "/spam-act/purchased-lists-and-address-harvesting", "/book"],
  updated: "2026-12-01",
};

export default entry;
