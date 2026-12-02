import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-sharing-lists-with-partners",
  label: "Sharing lists with partners",
  title: "Spam Act: Sending for a Partner or Sharing Lists",
  metaDescription: "Can you email your list on behalf of a partner, or hand it over? Third party consent, who must be named and who is responsible under the Spam Act 2003.",
  h1: "Sending for a partner and sharing email lists: what the Spam Act says",
  intro: [
    "Consent does not travel with an address. Under the Spam Act 2003, a person who agreed to hear from your business has not agreed to hear from your partner. ACMA's guidance says consent must cover the sender, so a message promoting a partner's product to your list needs consent that extends to that partner, and passing your list to the partner does not create it.",
    "This page covers the three arrangements small businesses use: sending a partner's offer to your own list, handing a list across, and joint promotions. It explains who is responsible, what the message must say and what to ask for in an agreement. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Three common arrangements",
      body: [
        "In the first, you email your own list with a partner's offer and your name on the message. In the second, you give or sell your list to the partner so they can email it. In the third, two businesses run a joint campaign and each uses its own list. The Act treats each differently because it asks who sent the message and who consented to hear from whom.",
        "Section 16 prohibits sending an unsolicited commercial electronic message, and the prohibition applies to a person who sends or causes it to be sent. A business that instructs another to send is within the Act, so outsourcing does not move the responsibility.",
      ],
    },
    {
      h2: "Sending a partner's offer to your list",
      body: [
        "If the people on your list consented to receive marketing from you, a message from you that promotes a partner's product can be within that consent if it is reasonably related to what they agreed to. Your consent wording matters. A form that says you will send information about your services and selected offers from partners gives better cover than one that mentions only your own services.",
        "Section 17 requires the message to carry accurate information about who authorised it. If the partner authorised the message, the Act requires the partner's identity to be clear too. ACMA's guidance says a message sent for another business must name the business that authorised it, and give contact details.",
      ],
    },
    {
      h2: "Handing the list across",
      body: [
        "A partner who receives your list has no consent from the people on it unless each person agreed to the sharing. The partner is then the sender of unsolicited messages, and you may share responsibility for causing them. The same risk applies to a list you buy, as the purchased lists page in this family describes.",
        "The workable route is to ask the person. Ask on your form whether they agree to receive offers from named partners, record the answer, and share only the addresses where the answer is yes. Under the Privacy Act, disclosure of personal information to a third party also needs to match the purpose it was collected for where that Act applies to you.",
      ],
      table: {
        caption: "List sharing and consent",
        head: ["Arrangement", "Position"],
        rows: [
          ["You promote a partner to your list, consent covers it", "Possible, name the partner, keep records"],
          ["You hand your list to a partner", "Partner needs its own consent for each person"],
          ["Partner sends to your list in your name", "You are responsible, partner identified"],
          ["Joint campaign, each uses own list", "Each sender needs its own consent"],
        ],
      },
    },
    {
      h2: "Agency and tool providers",
      body: [
        "An agency that sends for you is acting on your instructions. ACMA says you remain responsible for the consent behind each address, so ask for the evidence before the first send and have it written into the contract.",
      ],
    },
    {
      h2: "What to put in a partner agreement",
      body: [
        "Cover who holds the consent records, who handles unsubscribes and how fast, and what each party will send. Require both to honour opt outs within five working days and to share suppression data. Record that neither will use the other's list for any purpose outside the agreement.",
      ],
    },
  ],
  checklistHeading: "Before you send for or share with a partner",
  checklist: [
    "Read your own consent wording and check it mentions partner offers.",
    "Decide whether you send for the partner or the partner sends itself.",
    "Name the authorising business and give contact details in every message.",
    "Share only addresses where the person agreed to hear from named partners.",
    "Ask the partner for consent evidence if they supply addresses to you.",
    "Write opt out handling and timing into the agreement.",
    "Exchange suppression lists so opt outs apply across both businesses.",
    "Keep the consent records for every address you send to.",
    "Do not buy or rent a list with no proof of consent.",
  ],
  faqs: [
    { q: "Can I email my list about a partner's product?", a: "Possibly, if your consent wording covers it and the message names the business that authorised it. Without that, the people may not have agreed." },
    { q: "Can I sell my customer list?", a: "Not as a way to give someone else consent. Each recipient needs consent covering the sender, and privacy law may also restrict the disclosure." },
    { q: "Who is liable if a partner breaches the Act using my list?", a: "Potentially both. The Act addresses anyone who sends or causes a message to be sent, so check what each party did." },
    { q: "Do joint promotions need two unsubscribe links?", a: "Each commercial message needs a working unsubscribe facility, and you should agree who handles requests and how both lists are updated." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/spam-act", "/spam-act/purchased-lists-and-address-harvesting", "/spam-act/sender-identification-requirements", "/spam-act/spam-act-vs-privacy-act-direct-marketing", "/book"],
  updated: "2026-12-01",
};

export default entry;
