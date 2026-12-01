import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-broker-vs-direct-comparison",
  label: "Broker or direct",
  title: "Cyber Insurance: Broker or Direct Purchase Compared",
  metaDescription: "A plain comparison of buying cyber insurance through a broker or directly from an insurer in Australia, and when each suits a small business.",
  h1: "Buying cyber insurance through a broker or direct: how to choose",
  intro: [
    "Small businesses can usually buy cyber insurance two ways: through an insurance broker who compares several insurers, or directly from an insurer or its online channel. Neither is always better. The right choice depends on how complex your business is, how confident you are reading policy wording and how much a mistake would cost you.",
    "This page lays out the trade-offs without recommending a product. TITANOS does not sell insurance, receive commissions or give financial product advice. It is general information, not insurance or legal advice, so check who you are dealing with and what they are paid before you buy.",
  ],
  sections: [
    {
      h2: "What a broker does",
      body: [
        "A broker is typically engaged to find cover from a range of insurers, explain the differences and help with the proposal and later claims. Brokers are usually paid by commission from the insurer, a fee from you, or both, and they should be able to tell you which. Ask whether they act for you or for the insurer, and which insurers they can place with, because a broker with access to few insurers offers less comparison.",
        "The help is most valuable where wording is complex or the business is unusual, such as a managed service provider, a clinic or a firm holding large volumes of personal information.",
      ],
    },
    {
      h2: "What buying direct looks like",
      body: [
        "A direct purchase usually means an online form or a call to the insurer. It can be quick and the price is transparent, and for a simple business with modest exposure it may be enough. You compare insurers yourself, read the product disclosure statement and the schedule, and handle any claim with the insurer yourself.",
        "The risk is not in the speed but in what you skip. Online forms compress the questions, and a quick yes to a control question carries the same duty of disclosure under the Insurance Contracts Act as a long form does. Read the questions properly even if the form is short.",
      ],
    },
    {
      h2: "Where each tends to suit",
      body: [
        "A broker tends to suit businesses with several risks to place together, anything handling health or financial data at volume, businesses that have had a claim, and owners who want help at claim time. Direct tends to suit a sole trader or very small business with little personal data, a simple setup and a tight budget, who is comfortable reading the wording.",
        "Some businesses start direct and move to a broker as they grow. There is no rule against it, and notice periods and renewal dates are the practical limits.",
      ],
    },
    {
      h2: "What to compare either way",
      body: [
        "The headline limit and premium are the start. Compare the retention, the sublimits for ransomware, social engineering and regulatory matters, the conditions on controls, the claims process and any exclusions for prior circumstances. Our pages on [what cyber insurance covers and excludes](/cyber-insurance/what-cyber-insurance-covers-and-excludes) and [ransomware sublimits](/cyber-insurance/ransomware-cover-and-sublimits) show where the detail sits.",
        "Two policies with the same limit can differ widely in what they pay. Ask each source to confirm in writing how a scenario you worry about, such as invoice fraud after a mailbox takeover, would be treated.",
      ],
    },
    {
      h2: "Check who you are dealing with",
      body: [
        "Insurance advice and sales are regulated financial services, and the person dealing with you should hold the right licence or act as an authorised representative. The Australian Securities and Investments Commission (ASIC) keeps public registers you can search. Do not rely on a security vendor, an IT provider or a website to tell you which policy to buy unless they are licensed to do so.",
      ],
    },
  ],
  checklistHeading: "Choose between a broker and buying direct",
  checklist: [
    "Write down what personal information and systems your business holds.",
    "List the losses you most want covered, such as ransomware or invoice fraud.",
    "Decide whether you are comfortable reading a policy wording unaided.",
    "Ask any broker how they are paid and which insurers they can place with.",
    "Check the adviser or seller on the ASIC registers.",
    "Get at least two quotes on the same limit and retention.",
    "Compare sublimits, exclusions and conditions, not only the premium.",
    "Ask for written answers about the scenarios you care about.",
    "Keep your evidence of controls ready before you answer the form.",
    "Diarise the renewal date and review the choice then.",
  ],
  faqs: [
    { q: "Does a broker cost more than buying direct?", a: "Not necessarily. A broker is usually paid by commission, a fee or both, and you should ask for the figures. Compare the total cost and what you receive in return. Do not assume either route is cheaper." },
    { q: "Can a broker promise that a claim will be paid?", a: "No. A claim is decided under the policy wording and the facts. A broker can help you place the right cover and prepare a claim, but cannot promise the outcome." },
    { q: "Is my IT provider allowed to recommend a policy?", a: "Giving personal advice about insurance products is a regulated activity, so an IT provider should not do it unless licensed. They can describe the controls you have and provide evidence to the broker or insurer." },
    { q: "Do I still have to disclose things if I buy online?", a: "Yes. The duty of disclosure and the effect of a misstatement under the Insurance Contracts Act apply however you buy, so answer every question carefully and keep a copy of what you submitted." },
  ],
  sources: [
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "Corporations Act 2001, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A00818/latest/text" },
    { label: "ASD, small business cyber security handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "Privacy Act 1988, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/what-cyber-insurance-covers-and-excludes", "/cyber-insurance/ransomware-cover-and-sublimits", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
