import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-consent-records-what-to-keep",
  label: "Consent records to keep",
  title: "Spam Act Consent Records: What to Keep and Why",
  metaDescription: "If ACMA asks how you got an email address, you must show consent. Which consent records to keep under the Spam Act 2003, for how long and who bears the burden.",
  h1: "Spam Act consent records: what to keep, and who has to prove it",
  intro: [
    "You do. The Australian Communications and Media Authority (ACMA) says it is up to the sender to show that a recipient consented, so the records are your defence. If a complaint arrives and you cannot show how, when and in what words a person agreed, you will struggle to show the message was permitted under the Spam Act 2003.",
    "This page sets out the fields worth capturing for each address, how long to keep them, and the traps that quietly destroy evidence, such as a platform migration or an unsubscribe that deletes the whole record. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why the burden sits with you",
      body: [
        "Section 16 prohibits unsolicited commercial electronic messages, and Schedule 2 explains what counts as consent. ACMA's guidance for businesses states that the sender must be able to prove consent. In an investigation it can ask for evidence, and a verbal claim that people signed up is not evidence.",
        "The same reasoning applies where an agency or a tool sends for you. The Act addresses a person who sends or causes a message to be sent, so you need access to the consent evidence even if another party holds the system.",
      ],
    },
    {
      h2: "The fields that matter",
      body: [
        "A useful record answers five questions: who, when, how, what and where. It should be possible to retrieve it for a single address in minutes, without searching the whole system.",
      ],
      bullets: [
        "The address and the name of the person, if given.",
        "The date and time consent was given.",
        "The method, such as a web form, a paper form, a phone call or a counter sign up.",
        "The exact wording the person saw or heard, and the version of the form.",
        "The source page address or location, and who collected it.",
      ],
    },
    {
      h2: "Records for inferred consent",
      body: [
        "Inferred consent needs evidence of the relationship and conduct behind it. For a customer, keep the account, the purchase or the membership and the date the person gave you the address. For a conspicuously published work address, save the page, the date, a screenshot and a note of why your message is relevant to the holder's role.",
        "A single past purchase is not an ongoing relationship under ACMA's guidance, so a record showing only that is unlikely to support marketing.",
      ],
      table: {
        caption: "Consent type and the evidence worth keeping",
        head: ["Consent basis", "Evidence"],
        rows: [
          ["Web form tick box", "Timestamp, form version, wording, source page"],
          ["Paper or counter sign up", "Scanned form, date, staff member"],
          ["Phone call", "Call note or recording where lawful, date, wording read out"],
          ["Existing customer relationship", "Account or membership record, date address was provided"],
          ["Published work address", "Screenshot, page address, date, relevance note"],
        ],
      },
    },
    {
      h2: "How long to keep them",
      body: [
        "The Act does not fix a retention period for consent records, and ACMA's guidance does not set one for you. A sensible rule is to keep a record for as long as you send marketing to that address and for a period afterwards that covers the time a complaint could reasonably arrive. Many businesses align this with their general records policy and ask their accountant or adviser about the period.",
        "Privacy law pulls the other way. Under the Privacy Act, personal information should not be kept longer than needed, so retain the consent evidence and not every unrelated detail about the person.",
      ],
    },
    {
      h2: "Traps that destroy evidence",
      body: [
        "Changing email platforms without exporting consent fields is the most common loss. Deleting a contact when they unsubscribe is the second: if you remove the person entirely, nothing stops you importing the same address again from an old file. Keep a suppression record with the address and the date of the opt out, and nothing else you do not need.",
        "Bulk imports from spreadsheets with no source column leave you with addresses you cannot account for. Treat any contact without a recorded source as unconsented until you can prove otherwise.",
      ],
    },
  ],
  checklistHeading: "Build your consent record in one afternoon",
  checklist: [
    "Add fields for source, date, wording and form version to your contact list.",
    "Export consent data from your current tool and store a copy outside it.",
    "Mark every contact with no recorded source as not consented.",
    "Save a dated copy of each sign up form and its consent wording.",
    "Screenshot and save the page for any work address you rely on.",
    "Keep a suppression list with the address and opt out date.",
    "Ask agencies and tools that send for you to show their consent records.",
    "Set a retention period with your adviser and record it in writing.",
    "Test that you can retrieve one contact's full record in a few minutes.",
  ],
  faqs: [
    { q: "Who has to prove consent if ACMA asks?", a: "The sender. ACMA's guidance says it is up to you to show you had consent for each message." },
    { q: "Is a screenshot of the sign up form enough?", a: "It is useful for the wording, but you also need to link it to the individual address, with a date and source." },
    { q: "Can I keep an address after someone unsubscribes?", a: "Yes, on a suppression list so you do not message them again. Keep only what you need for that purpose." },
    { q: "Does the Privacy Act affect these records?", a: "Where it applies to your business, the Privacy Act governs how you hold personal information, including how long you keep it. The Spam Act sets the consent rules." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/spam-act-penalties-and-acma-enforcement", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
