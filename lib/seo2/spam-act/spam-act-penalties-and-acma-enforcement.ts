import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-penalties-and-acma-enforcement",
  label: "Spam Act penalties and ACMA enforcement",
  title: "Spam Act Penalties and How ACMA Enforces Them",
  metaDescription: "How ACMA enforces the Spam Act 2003: formal warnings, infringement notices, enforceable undertakings and Federal Court penalties, with recent outcomes.",
  h1: "Spam Act penalties: the four tools ACMA uses and what recent cases show",
  intro: [
    "The Australian Communications and Media Authority (ACMA) has four enforcement tools under the Spam Act 2003: a formal warning, an infringement notice, a court-enforceable undertaking, and a civil penalty case in the Federal Court. Which one it picks depends on the size and pattern of the breach, and recent outcomes show that the amounts paid scale with the number of messages sent, not with the size of the business.",
    "This page explains each tool using the text of the Act, then looks at penalties ACMA has published. The Act states maximums in penalty units rather than dollars, so we give the units and leave you to check the current dollar value of a unit before you budget for a worst case.",
  ],
  sections: [
    {
      h2: "The four tools in the Act",
      body: [
        "Section 41 lets ACMA issue a formal warning when a person contravenes a civil penalty provision. It carries no payment, and it is the lightest of the four tools.",
        "Section 30 and Schedule 3 set up infringement notices, which ACMA describes as an alternative to going to court. Section 38 lets ACMA accept a written undertaking about commercial electronic messages, and section 39 lets it apply to the Federal Court to enforce that undertaking if the business breaks a term. Part 4 lets ACMA ask the Federal Court for a pecuniary penalty, and Part 5 lets the Court grant injunctions, including interim ones.",
        "ACMA's investigations page lists the same set. In practice the notice and the undertaking are often used together.",
      ],
    },
    {
      h2: "Infringement notices in detail",
      body: [
        "Under Schedule 3 an authorised ACMA person may give an infringement notice if there are reasonable grounds to believe a person committed contraventions on a particular day. The notice must be given within 12 months of the alleged conduct. It must say that the matter will not go to the Federal Court if the penalty is paid within 28 days, unless ACMA allows longer, and ACMA can withdraw a notice within 28 days of giving it.",
        "For a body corporate the penalty is 20 penalty units for a single alleged contravention of section 16(1), which is the unsolicited message rule, and 20 units for each contravention where there are between two and 49. At 50 or more alleged contraventions the amount is capped at 1,000 units. For a person who is not a body corporate the figures are 4 units per contravention and a cap of 200 units. The same structure applies to the other civil penalty provisions at half those numbers.",
      ],
    },
    {
      h2: "Federal Court penalties and extra orders",
      body: [
        "Section 24 lets the Court order a penalty for each contravention, having regard to the nature and extent of the breach, any loss or damage, the circumstances, and any earlier findings against the person. Section 25 sets the ceilings. A body corporate with no prior record faces up to 100 penalty units per contravention of section 16(1), and up to 2,000 units in total where it commits two or more contraventions on the same day. With a prior record those figures become 500 and 10,000 units.",
        "The Court can also order compensation to a victim under section 28, and can order a business to hand over a financial benefit attributable to the breach under section 29. ACMA has six years from the contravention to bring a case under section 26. Because the penalty is counted per contravention, large sends are where the exposure sits.",
      ],
    },
    {
      h2: "What published outcomes show",
      body: [
        "ACMA publishes investigation reports, notices and undertakings on its enforcement page. The cases below are from ACMA's own releases and investigation lists, and each amount is what ACMA reported the business paid.",
      ],
      table: {
        caption: "Penalties reported by ACMA (check each release for full findings)",
        head: ["Business", "What ACMA found", "Outcome"],
        rows: [
          ["SpinTel (2026)", "More than 32,000 marketing emails to former customers, some gone up to 13 years, plus five messages sent after the five business day unsubscribe window", "$653,400 infringement notice and a 3-year enforceable undertaking"],
          ["Latitude Finance (2026)", "More than 2.3 million messages without accurate contact information, 344,416 also without a working unsubscribe", "$3.96 million and new undertakings, after a $1.55 million penalty in 2022"],
          ["TAB (2026)", "Marketing to people who had unsubscribed, plus Do Not Call Register and calling-hours breaches", "More than $2.7 million and an undertaking"],
          ["Commonwealth Bank (2024)", "More than 170 million marketing messages in breach of the spam rules", "$7.5 million, as reported in ACMA's quarterly report"],
        ],
      },
    },
    {
      h2: "Patterns worth learning from",
      body: [
        "Three patterns repeat. First, consent assumed from an old relationship does not hold: ACMA said a previous business relationship does not automatically provide consent. Second, an unsubscribe process that looks right but does not work is treated as no unsubscribe at all, as with the 'reply STOP' wording on messages that could not receive a reply. Third, repeat breaches cost more, which ACMA said directly in the Latitude release.",
        "ACMA also weighed self-reporting and a short breach period when setting the TAB penalty, so finding your own problem early counts.",
        "Responsibility sits with the business whose marketing it is. ACMA says you cannot outsource your obligations to an agency or list seller, so a supplier's mistake is still yours to answer for.",
      ],
    },
  ],
  checklistHeading: "Reduce your enforcement exposure",
  checklist: [
    "Count how many commercial messages you send in a month, because penalties are counted per message.",
    "Test every unsubscribe link and every 'reply STOP' path from a real device, and fix any that fail.",
    "Process unsubscribe requests within five business days, and better, the same day.",
    "Check that each message names your business and gives contact details that stay valid for 30 days.",
    "Remove contacts whose only link to you is an old or ended relationship.",
    "Keep a consent record for each address: source, date and wording shown.",
    "Ask every agency and list supplier in writing to show consent records.",
    "Set a monthly report that compares unsubscribes received with unsubscribes actioned.",
    "If you find a breach, stop the send, fix it, keep a dated note, and consider telling ACMA.",
    "Get legal advice before responding to any ACMA notice, request for information or undertaking.",
  ],
  faqs: [
    { q: "Does the Spam Act apply to small businesses?", a: "Yes. Section 16 applies to a person who sends or causes a commercial electronic message to be sent, and the Act has no turnover threshold. The three million dollar threshold in the Privacy Act is a separate matter and does not switch off the Spam Act." },
    { q: "Does ACMA always go to court?", a: "No. The Act gives ACMA warnings, infringement notices and undertakings as alternatives to a Federal Court case, and its published outcomes for businesses such as SpinTel combine a notice with an undertaking." },
    { q: "Can an individual employee be penalised?", a: "The Act applies to any person, and Schedule 3 and section 25 set lower amounts for a person who is not a body corporate. Section 8 treats a message sent for an organisation as authorised by the organisation, which is why the business usually carries the case." },
    { q: "Are the dollar amounts fixed in the Act?", a: "No. The Act uses penalty units, so the dollar value changes when the unit value changes. Check the current unit value before calculating a figure, and treat any blog post quoting a flat number with caution." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, investigations into spam and telemarketing", url: "https://www.acma.gov.au/investigations-spam-and-telemarketing" },
    { label: "ACMA, SpinTel pays $653K penalty", url: "https://www.acma.gov.au/articles/2026-11/spintel-pays-653k-penalty-spamming-former-customers" },
    { label: "ACMA, Latitude Finance pays $3.96m", url: "https://www.acma.gov.au/articles/2026-04/latitude-finance-pays-396m-more-spam-breaches" },
    { label: "ACMA, TAB pays $2.7m", url: "https://www.acma.gov.au/articles/2026-07/tab-pays-27m-telemarketing-and-spam-breaches" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/transactional-vs-marketing-messages", "/questions/can-i-use-customer-emails-for-marketing", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
