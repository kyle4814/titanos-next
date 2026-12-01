import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "purchased-lists-and-address-harvesting",
  label: "Purchased lists and harvesting",
  title: "Buying Email Lists in Australia: Spam Act Part 3",
  metaDescription: "Part 3 of the Spam Act 2003 bans supplying, acquiring or using address-harvesting software and harvested lists. What it means if you buy a list.",
  h1: "Purchased email lists and address harvesting: what Part 3 of the Spam Act bans",
  intro: [
    "Buying a list does not hand you consent. Under section 16 of the Spam Act 2003 you need consent from each recipient, and ACMA says that if you buy or use a marketing list you are still responsible for making sure you have consent for any address you use. Part 3 of the Act adds a second, separate layer: it prohibits supplying, acquiring or using address-harvesting software and harvested-address lists.",
    "This page separates the two rules, because they are often blurred. Part 3 targets lists built with harvesting tools. The consent rule reaches every list, however it was built. We also cover the questions to put to a list seller before you pay.",
  ],
  sections: [
    {
      h2: "What counts as harvesting",
      body: [
        "Section 4 defines address-harvesting software as software specifically designed or marketed for searching the internet for electronic addresses and collecting, compiling or capturing them. A harvested-address list is a list, collection or compilation of electronic addresses whose production is, to any extent, directly or indirectly attributable to the use of that software.",
        "The words to any extent matter. A seller who mixes scraped addresses into an otherwise opt in database taints the whole file for Part 3 purposes. A list produced by a person copying addresses by hand is not within the definition, though it fails the consent rule all the same.",
      ],
    },
    {
      h2: "The three prohibitions and who they catch",
      body: [
        "Section 20 stops a person supplying, or offering to supply, harvesting software, a right to use it, a harvested list or a right to use one. Section 21 stops a person acquiring any of them. Section 22 stops a person using the software or a harvested list. Each applies where the person is physically present in Australia or is a body corporate or partnership carrying on business or activities in Australia.",
        "Each also has a limit. A supplier is not liable if they had no reason to suspect the customer intended to use the product to send messages in breach of section 16. An acquirer is not liable if they did not intend to use it in connection with messages sent in breach of section 16, and a user is not liable if the use was not in connection with such messages.",
        "Those limits are narrower than they look. If you buy a list to send cold marketing without consent, your intent is plain. Sections 20 to 22 also carry ancillary offences, so helping, inducing or being knowingly concerned in a contravention is caught as well.",
      ],
      table: {
        caption: "Part 3 at a glance",
        head: ["Section", "Conduct", "Main exception"],
        rows: [
          ["20", "Supply or offer harvesting software or a harvested list", "No reason to suspect misuse by the customer"],
          ["21", "Acquire the software or list", "Did not intend to use it for messages breaching section 16"],
          ["22", "Use the software or list", "Use was not connected with messages breaching section 16"],
        ],
      },
    },
    {
      h2: "Your exposure when you buy a list",
      body: [
        "Even a clean, non harvested list leaves you carrying the consent burden. ACMA's guidance says you cannot outsource your obligations under the spam rules by buying a list or hiring a marketer. If an investigation asks for your consent evidence, a seller's statement that the list is opt in is not the evidence.",
        "ACMA's consent statement says the terms a person agreed to should say what the consent is for, who will use it, how long it lasts and how to withdraw it. A tick that allows offers from unnamed partners is a poor base for your message, and bundled consent covering several purposes in one tick does not meet that expectation.",
        "Consent also goes stale. ACMA says to avoid relying on consent that is old enough that the person would not expect it still to apply.",
      ],
    },
    {
      h2: "Due diligence on a list seller",
      body: [
        "Ask for the collection method and the date for the whole file, not a sample. Ask to see the exact consent wording and the page where it was displayed, and whether your business or your category was named. Ask whether any addresses came from software that searches web pages. A seller who cannot answer in writing has told you what you need to know.",
        "Check the contract. It should state how the list was built, require the seller to produce consent records on request and allocate responsibility for a breach. Remember that the contract binds the seller to you. It does not bind ACMA.",
      ],
    },
  ],
  checklistHeading: "Review any list you did not build yourself",
  checklist: [
    "List every file in your sending tool and note where each came from.",
    "Quarantine any file bought, rented, scraped or inherited without consent records.",
    "Ask each seller in writing how the addresses were collected and when.",
    "Ask for the consent wording and the form or page shown to each person.",
    "Check that the wording names your business or your type of business.",
    "Ask whether any harvesting or scraping software was used at any stage.",
    "Remove addresses that fail, and do not send to them while you wait.",
    "Put the answers and evidence in the contract file.",
    "Move good contacts to a first party form so you collect consent yourself.",
    "Diarise a yearly list audit.",
  ],
  faqs: [
    { q: "Is it illegal to buy an email list in Australia?", a: "Buying one is not an offence in itself unless it is a harvested-address list and you intend to use it for messages that breach section 16. Sending marketing to the addresses without consent is the breach, whether or not the list was harvested." },
    { q: "Can a list seller give me consent on behalf of the people on it?", a: "ACMA says you remain responsible for consent for every address you use. A seller can pass on records, but the consent has to actually cover your message, and you have to be able to prove it." },
    { q: "What about scraping addresses from LinkedIn or a directory myself?", a: "Using software specifically designed or marketed to search for and collect addresses engages Part 3, and publishing an address does not by itself amount to consent. Address collection is a poor starting point for any campaign." },
    { q: "Who enforces Part 3?", a: "ACMA enforces the Spam Act. Breaches of the civil penalty provisions are dealt with through the Federal Court, and ACMA can also use infringement notices, enforceable undertakings and formal warnings." },
  ],
  sources: [
    { label: "Spam Act 2003, sections 4 and 19 to 22", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam: know your responsibilities for email lists", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, telemarketing and e-marketing common issues and mistakes", url: "https://www.acma.gov.au/telemarketing-and-e-marketing-common-issues-and-mistakes" },
    { label: "ACMA, consent statement of expectations for telemarketing and e-marketing", url: "https://www.acma.gov.au/publications/2024-07/guide/consumer-consent-expectations-businesses-conducting-telemarketing-and-e-marketing" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/business-to-business-email-and-the-spam-act", "/spam-act/sender-identification-requirements", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
