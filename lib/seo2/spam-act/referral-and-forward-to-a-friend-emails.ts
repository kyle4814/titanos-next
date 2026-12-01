import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "referral-and-forward-to-a-friend-emails",
  label: "Referral and forward-to-a-friend emails",
  title: "Refer-a-Friend Emails and the Spam Act: Who Is the Sender?",
  metaDescription: "Refer-a-friend campaigns under the Spam Act 2003: who counts as the sender, why a customer's say-so is not the friend's consent, and safer designs.",
  h1: "Refer-a-friend emails: whose consent counts when a customer does the sending?",
  intro: [
    "A friend's address handed over by a customer is not consent from the friend. The Spam Act 2003 asks whether the person who owns the address agreed, and the Australian Communications and Media Authority (ACMA) lists refer-a-friend arrangements among practices it does not expect businesses to use, because consent must be given by the person it applies to.",
    "Referral schemes are still common, and some designs are safer than others. This page sets out how the Act decides who is the sender, what ACMA has said, where the answer is unsettled, and how to run a referral programme that does not depend on emailing people who never agreed to hear from you.",
  ],
  sections: [
    {
      h2: "Two questions: who sends, and who consented",
      body: [
        "Section 16(1) prohibits sending, or causing to be sent, an unsolicited commercial electronic message that has an Australian link. The words 'cause to be sent' matter for referrals, because the person who types the friend's address into your form is not the only person involved. Your system, your template and your incentive may all be part of the sending.",
        "Section 16(2) then asks whether the relevant electronic accountholder consented. The accountholder is the friend, who owns the address. The customer who supplied it cannot consent for them in the ordinary case. ACMA's statement of expectations says consent must be given by the person to whom it applies, and lists refer-a-friend arrangements as a consumer-unfriendly practice.",
      ],
    },
    {
      h2: "Three common designs and how they read",
      body: [
        "The statute does not mention referrals, and the ACMA pages we reviewed give only the one-line statement above. What follows is our reading of the sections in the light of that statement, not a ruling. Treat the middle design as the one most likely to be argued about.",
      ],
      table: {
        caption: "Referral designs compared",
        head: ["Design", "Who sends", "Risk"],
        rows: [
          ["You email the friend after the customer types the address into your form", "You, through your system", "High. The friend has not consented and you authorised the message"],
          ["Your tool opens an email in the customer's own mail app with your wording and a reward on offer", "The customer, at your prompting", "Unsettled. You supplied the content and the incentive, so 'cause to be sent' is arguable"],
          ["The customer shares a personal link or code on their own channels, and you contact nobody until the friend signs up", "The customer", "Lower. You send nothing to a person who has not acted"],
        ],
      },
    },
    {
      h2: "Incentives and what they signal",
      body: [
        "A reward for each friend who signs up is common and lawful in itself. It does make the 'causing' argument easier, because the business is paying for the messages to be sent. A reward that depends on the friend taking a purchase also makes the message more plainly commercial under section 6, which looks at the purpose of the message.",
        "The customer who passes on your offer is acting for themselves in a personal message, but the moment you provide a send button, a template and a payment per send, you have moved from word of mouth into a mailing campaign with the customer as the delivery channel.",
      ],
    },
    {
      h2: "What you can send to the referrer",
      body: [
        "Your own customer is a different matter. Messages to the referrer about their reward are about a relationship they have with you, but if those messages also promote more products they are commercial and need the usual consent. If the only content is a factual confirmation of the reward balance, it may sit within the factual exemption in Schedule 1. See the separate page on transactional and marketing messages for the line.",
        "Whatever you send the referrer must still identify your business and carry a working unsubscribe if it is commercial. A referral programme does not suspend the sender identification and unsubscribe duties in sections 17 and 18.",
      ],
    },
    {
      h2: "A design that avoids the problem",
      body: [
        "The simplest approach is to let the customer share a link, a code or a printed card, and to start your own messaging only when the friend visits your site and chooses to give their address with a clear, unticked agreement to receive marketing. At that point you hold express consent from the person who matters, with a record of when and how it was given.",
        "ACMA says express consent is best practice and that it is for you to prove you have it. Save the referral source alongside the consent record, so you can show the friend arrived through a link and then agreed.",
        "If you outsource the referral platform, you remain responsible. ACMA states that businesses are responsible for their consent obligations whether or not they use affiliates or third parties, and expects you to keep oversight of their records.",
      ],
    },
  ],
  checklistHeading: "Set up a referral programme that respects consent",
  checklist: [
    "Replace any form where a customer types a friend's email address with a shareable link or code.",
    "Do not send, store or load a friend's address until the friend acts for themselves.",
    "On the friend's landing page, use an unticked box with plain wording about marketing.",
    "Record the date, source and wording of the friend's consent.",
    "Keep reward notices to the referrer factual, or treat them as marketing with consent and unsubscribe.",
    "Put your business name and contact details in every commercial message.",
    "Test the unsubscribe path for both referrer and friend.",
    "Ask any referral software provider how it handles consent records.",
    "Delete any friend addresses you already hold without consent.",
    "Take legal advice if your design sends any message at the customer's prompting.",
  ],
  faqs: [
    { q: "Can I email a friend once, to tell them a customer recommended me?", a: "That email is itself commercial if it promotes your services, and the friend has not agreed to receive it. ACMA also says you cannot send an electronic message to ask for consent, so the one-off message is not a safe workaround." },
    { q: "What if the customer sends the email from their own account?", a: "That is the unsettled part. The customer is the sender, but if you wrote the message, supplied the address field and pay for each referral, ACMA could treat you as having caused it to be sent. A shareable link avoids the question." },
    { q: "Does it matter that the friend's address is on a public website?", a: "Publication alone does not give consent. Schedule 2 item 4 allows consent to be inferred from a conspicuously published business address only in narrow conditions, including that the message is relevant to the person's role." },
    { q: "Who regulates this?", a: "ACMA regulates the Spam Act. The Privacy Act may also touch how you collect and keep the friend's details, which is the job of the Office of the Australian Information Commissioner." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, consumer consent expectations for businesses", url: "https://www.acma.gov.au/publications/2024-07/guide/consumer-consent-expectations-businesses-conducting-telemarketing-and-e-marketing" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "ACMA, telemarketing and e-marketing common issues and mistakes", url: "https://www.acma.gov.au/telemarketing-and-e-marketing-common-issues-and-mistakes" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/transactional-vs-marketing-messages", "/questions/can-i-use-customer-emails-for-marketing", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
