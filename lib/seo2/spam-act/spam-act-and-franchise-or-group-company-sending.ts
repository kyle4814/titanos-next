import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-and-franchise-or-group-company-sending",
  label: "Spam Act, franchises and group companies",
  title: "Spam Act: Franchise and Group Company Sending",
  metaDescription: "When a franchisor, franchisee or group company sends marketing, who is the sender under the Spam Act 2003, who needs consent and who handles unsubscribes.",
  h1: "Spam Act for franchises and group companies: who is the sender?",
  intro: [
    "Franchise networks, holding companies and groups of related businesses often send marketing from a shared platform. The Spam Act 2003 does not treat the group as one blob. It asks who sent the message, who authorised it and whose consent the recipient gave, and the answers can differ across related entities.",
    "This page walks through those questions in plain terms for a franchisor, a franchisee and a company within a group. It is general information, not legal advice, and a franchise agreement or group structure may add its own rules on top of the Act.",
  ],
  sections: [
    {
      h2: "The question the Act asks",
      body: [
        "Section 16 prohibits sending, or causing to be sent, an unsolicited commercial electronic message. Section 17 requires the message to clearly and accurately identify the individual or organisation that authorised its sending, and to include accurate contact details. The key idea is authorisation, not the logo on the email template.",
        "If your franchisor sends a message advertising your store, both of you may be involved. One may have pressed send, and the other may have authorised it. Each needs to be able to show the recipient consented to hear from the business named in the message.",
      ],
    },
    {
      h2: "Consent belongs to a named business",
      body: [
        "ACMA's guidance treats consent as given to a particular sender. A customer who joined a local franchisee's mailing list agreed to hear from that franchisee, not necessarily from every other outlet or from head office. The wider the network, the harder it is to show that the person knew and expected that.",
        "If you want to market across the group, say so where you collect the details. A sign-up form that names the brand, explains that offers may come from the franchisor or other group members, and records the agreement gives you something you can defend. Burying that in terms and conditions does not.",
      ],
    },
    {
      h2: "Sender identification across related entities",
      body: [
        "A message authorised by the franchisee should name the franchisee, and one authorised by head office should name head office. If two entities are involved, naming both is the safer course, with a working address for each. ACMA expects this information to be accurate for at least 30 days after sending.",
        "A shared brand name alone can leave a recipient unsure who to contact or complain to. That is the problem section 17 is aimed at.",
      ],
    },
    {
      h2: "Unsubscribe requests across the group",
      body: [
        "Section 18 requires a functional unsubscribe facility. If a customer unsubscribes from the franchisor, ask yourself whether that should also stop messages from the local store that uses the same list. Handling it centrally, with a single suppression list shared across everyone who sends, avoids a second or third message after someone has said no.",
        "The five working days limit in ACMA's guidance runs from the request. Check that your franchise agreement says who maintains the list and who responds to a request received by a local outlet.",
      ],
    },
    {
      h2: "Contracts and responsibility",
      body: [
        "Responsibility under the Act cannot be handed off by contract. If a franchisee sends spam on behalf of the network, the network may still be a party that caused it. Put consent standards, record-keeping and unsubscribe handling into the franchise agreement, and audit them.",
        "Where a platform vendor sends for the group, ask for evidence of consent for each recipient. The vendor may be the technical sender, while the group stays accountable for the content and the list.",
      ],
    },
  ],
  checklistHeading: "Steps for a franchise or group sender",
  checklist: [
    "Map which entity authorises each type of marketing message.",
    "Name the authorising entity in every message with accurate contact details.",
    "Write on each sign-up form which brands or entities may send offers.",
    "Keep consent records with the date, source and wording, per entity.",
    "Do not move a contact from one franchisee's list to another without fresh consent.",
    "Run one shared suppression list for everyone who sends under the brand.",
    "State in the franchise agreement who handles unsubscribe requests.",
    "Ask platform vendors to prove consent for each recipient before they send.",
    "Audit franchisee marketing at least once a year.",
    "Document who answers if ACMA makes an enquiry.",
  ],
  faqs: [
    { q: "Can head office email customers of a franchisee?", a: "Only if those customers consented to hear from head office, or the relationship supports inferred consent for that business. A customer of the local store did not automatically agree to head office marketing." },
    { q: "Is the franchisor liable if a franchisee sends spam?", a: "It can be, if it authorised or caused the message. The Act looks at who was involved, so tie obligations into the franchise agreement and monitor." },
    { q: "Do related companies share consent?", a: "Not automatically. Consent is given to a named sender, so a group-wide marketing plan needs a consent statement that covers the group." },
    { q: "Which unsubscribe link applies?", a: "The link in each message should stop messages from the entity that sent it. A shared suppression list is the simplest way to honour a no across the group." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/spam-act/sender-identification-requirements", "/spam-act/express-vs-inferred-consent", "/spam-act/unsubscribe-requirements-five-working-days", "/spam-act", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
