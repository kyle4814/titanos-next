import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-vs-privacy-act-direct-marketing",
  label: "Spam Act vs Privacy Act for direct marketing",
  title: "Spam Act vs Privacy Act: Which Rules Cover Direct Marketing",
  metaDescription: "How the Spam Act 2003, the Do Not Call Register Act and APP 7 of the Privacy Act 1988 fit together for direct marketing, and which regulator applies.",
  h1: "Spam Act or Privacy Act: which one governs your direct marketing?",
  intro: [
    "For email, SMS and phone marketing, the Spam Act 2003 and the Do Not Call Register Act 2006 usually govern, and Australian Privacy Principle 7 steps aside. APP 7.8 says the principle does not apply to the extent that either of those Acts applies. For marketing they do not reach, such as postal mail, APP 7 can be the rule that matters, if your business is covered by the Privacy Act at all.",
    "Two regulators are involved. The Australian Communications and Media Authority (ACMA) enforces the Spam Act and the Do Not Call Register Act. The Office of the Australian Information Commissioner (OAIC) handles the Privacy Act. This page shows where each one starts and stops, and where both can apply to the same campaign.",
  ],
  sections: [
    {
      h2: "The switch in APP 7.8",
      body: [
        "APP 7.1 says an organisation that holds personal information about an individual must not use or disclose it for the purpose of direct marketing, then lists exceptions. APP 7.8 provides that the principle does not apply to the extent that the Do Not Call Register Act 2006 or the Spam Act 2003 applies, among other listed laws.",
        "The words 'to the extent' matter. APP 7 is not removed from your business as a whole. It is turned off for the part of the activity that the other Acts regulate. ACMA's statement of expectations makes the same point: where the Spam Act and the Do Not Call Register Act do not apply, businesses may need to comply with APP 7.",
      ],
    },
    {
      h2: "Which channel falls under which law",
      body: [
        "The Spam Act covers commercial electronic messages, and ACMA lists email, SMS and instant messages. The Do Not Call Register Act covers telemarketing voice calls to Australian numbers. Neither covers addressed postal mail or a letterbox flyer, so on a plain reading of their definitions those channels fall to APP 7, for organisations that are bound by it.",
        "A single campaign can touch more than one law. An email to a customer is governed for consent and unsubscribe by the Spam Act. How you collected the address, how you store it and who you disclose it to are still governed by the other Australian Privacy Principles, such as collection, security and access, which APP 7.8 does not switch off.",
      ],
      table: {
        caption: "The two regimes side by side",
        head: ["Question", "Spam Act and DNCR Act", "Privacy Act, APP 7"],
        rows: [
          ["Regulator", "ACMA", "OAIC"],
          ["Who is bound", "Any person who sends or causes a message or call", "APP entities; small businesses are mostly outside"],
          ["Channels", "Email, SMS, instant messages, voice calls", "Direct marketing in general, where the other Acts do not apply"],
          ["Permission standard", "Express consent or consent inferred from conduct and relationships", "Collected from the person and reasonably expected, with opt-out, or consent"],
          ["Opt-out", "Unsubscribe actioned within 5 business days; Register for calls", "A simple means to opt out, honoured within a reasonable period"],
          ["Sensitive information", "No separate rule", "Consent required under APP 7.4"],
        ],
      },
    },
    {
      h2: "Who is bound",
      body: [
        "Section 16 of the Spam Act applies to a person who sends or causes a message to be sent, with no turnover threshold. The Privacy Act is different. A business with annual turnover of three million dollars or less is a small business under section 6D, and a small business operator is generally outside the Act.",
        "Section 6D(4) removes that status for a business that provides a health service and holds health information, discloses personal information about another individual for a benefit, service or advantage, or provides a benefit to collect personal information from someone else. A business that buys or sells contact lists can fall in the last two groups. The separate question on the three million dollar threshold sets out the detail.",
      ],
    },
    {
      h2: "The permission tests compared",
      body: [
        "Under the Spam Act, you need consent, express or inferred, before a commercial message is sent. Under APP 7.2, an organisation may use personal information it collected from the individual for direct marketing if the person would reasonably expect it and a simple opt-out is offered and not used. APP 7.3 covers information collected from someone else or unexpected use, and requires consent unless that is impracticable, a prominent opt-out statement in each communication, and no request to stop.",
        "These are not the same test. A rule that lets you market on reasonable expectation does not let you send an email without consent, which is why the Spam Act sits on top for electronic channels. APP 7.6 and 7.7 add a right to ask where you got the information, with no charge, which the Spam Act does not have.",
      ],
    },
    {
      h2: "Practical consequences",
      body: [
        "Treat the Spam Act as the gate for email and SMS, the Do Not Call Register as the gate for phone calls, and APP 7 as a backstop for the rest. If you are outside the Privacy Act, you still have the Spam Act and Do Not Call duties, so a small business cannot rely on the turnover exemption to excuse an unconsented email.",
        "Keep one consent record that satisfies both. A form that states what you will send, by which channel, with an unticked box and a link to your privacy policy covers the Spam Act and supports APP 7 at the same time.",
      ],
    },
  ],
  checklistHeading: "Map your marketing to the right law",
  checklist: [
    "List each marketing channel you use: email, SMS, phone, post, door to door, social direct messages.",
    "Mark email, SMS and instant messages as Spam Act channels, and calls as Do Not Call Register channels.",
    "Mark postal and in-person marketing as APP 7 channels if your business is bound by the Privacy Act.",
    "Work out whether you are a small business operator under section 6D and write down why.",
    "Check whether you buy, sell or share contact lists, which can end small business status.",
    "Use one consent form that names the channels and has an unticked box.",
    "Record where each contact came from, so you can answer a request for the source.",
    "Secure the marketing list and limit who can export it.",
    "Add an unsubscribe step that covers all channels you use.",
    "Review the position when turnover approaches three million dollars.",
  ],
  faqs: [
    { q: "Does the Privacy Act apply to my email marketing?", a: "APP 7 does not apply to the extent that the Spam Act applies, so the Spam Act rules decide consent and unsubscribe for commercial email. Other privacy principles may still apply to how you collect, store and disclose the address, if your business is bound by the Privacy Act." },
    { q: "Which regulator would I deal with?", a: "ACMA for spam and the Do Not Call Register, and the OAIC for the Privacy Act. A single campaign can lead to enquiries from both." },
    { q: "Is postal marketing regulated?", a: "The Spam Act covers electronic messages, so a posted letter falls outside it. APP 7 can apply to postal direct marketing for businesses that are bound by the Privacy Act." },
    { q: "Do I need a privacy policy if I only run a small email list?", a: "If you are a small business operator you may not be bound by the Privacy Act, though the Spam Act still applies. A short collection notice is good practice either way, and the separate question on privacy policies sets out when one is needed." },
  ],
  sources: [
    { label: "Privacy Act 1988, Federal Register of Legislation (APP 7 and section 6D)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "Do Not Call Register Act 2006, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2006A00088/latest/text" },
    { label: "ACMA, consumer consent expectations for businesses", url: "https://www.acma.gov.au/publications/2024-07/guide/consumer-consent-expectations-businesses-conducting-telemarketing-and-e-marketing" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/questions/does-the-privacy-act-apply-under-3-million-turnover", "/questions/do-i-need-a-privacy-policy", "/privacy-act"],
  updated: "2026-12-01",
};

export default entry;
