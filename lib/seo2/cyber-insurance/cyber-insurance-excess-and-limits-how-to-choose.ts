import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-excess-and-limits-how-to-choose",
  label: "Excess and limits",
  title: "Cyber Insurance Excess and Limits: How to Choose",
  metaDescription: "How to choose the excess, policy limit and sublimits on a cyber insurance policy in Australia, using your own costs and cash rather than a rule of thumb.",
  h1: "Choosing the excess and limits on a cyber policy",
  intro: [
    "Three numbers shape a cyber policy: the limit, the excess and the sublimits. The limit is the most the insurer will pay, the excess is what you pay first, and sublimits cap particular types of loss inside the limit. Choosing them well matters more than chasing a low premium.",
    "TITANOS does not sell insurance and does not give financial product advice. This is general information, not insurance or legal advice. No fixed figure suits every business, so use your own numbers and ask a licensed broker to help you set them.",
  ],
  sections: [
    {
      h2: "The limit",
      body: [
        "The limit is usually stated per claim and in total for the policy period, and costs of defending or responding may sit inside or on top of it, depending on the wording. A higher limit raises the premium. A lower one leaves you exposed if a serious incident arrives.",
        "To choose, estimate the cost of a bad event under several headings: response and forensics, legal advice, notifying customers, rebuilding systems, lost income and any money stolen. Then work out how much of that you could carry yourself.",
      ],
    },
    {
      h2: "The excess",
      body: [
        "The excess is the amount you pay before the insurer pays. A higher excess normally lowers the premium, but it also means you bear more of each small claim. Pick an excess you could pay on the day without stress. If paying it would strain cash flow, it is too high for you.",
        "Check whether the excess applies once per event or per section, and whether response costs such as forensics attract an excess at all. Some insurers waive it for the initial response service.",
      ],
    },
    {
      h2: "Sublimits",
      body: [
        "A sublimit caps one type of loss, such as ransomware, social engineering and fake invoice fraud, business interruption or regulatory fines, at an amount below the headline limit. It is common for the headline limit to be large and the sublimit that matches your likeliest event to be much smaller.",
        "Ask for every sublimit in a table. Our pages on [ransomware cover and sublimits](/cyber-insurance/ransomware-cover-and-sublimits) and [invoice fraud cover](/cyber-insurance/social-engineering-and-invoice-fraud-cover) show the two most common ones.",
      ],
    },
    {
      h2: "Fines and penalties",
      body: [
        "Check whether the policy pays regulatory fines or penalties, and on what terms. Some laws do not allow insurance to cover certain penalties, and policies often say they respond only where the law permits. Do not assume cover for a penalty without reading the clause.",
        "The Privacy Act 1988 has been amended to widen enforcement powers, so ask your broker how the policy treats regulatory action and the costs of responding to the OAIC.",
      ],
    },
    {
      h2: "Setting them together",
      body: [
        "The three interact. A low excess and high limit will cost more, and that may be right for a business with thin cash and large exposure. A higher excess and a modest limit may suit a business that can absorb small losses and mainly wants protection from a large one. Compare quotes on the same set of numbers so the difference you see is real.",
        "Write your reasoning down when you choose. A short note with the cost estimate, the cash you could access and the date you decided gives you something to test against at renewal, and it helps a broker see why you picked the numbers you did. If your revenue, staff or data holdings change, run the same exercise again rather than carrying last year's figures forward.",
      ],
    },
  ],
  checklistHeading: "Choose your numbers",
  checklist: [
    "List the cost headings: response, legal, notification, rebuild, income, theft.",
    "Estimate a range for each using your own turnover and wages.",
    "Decide how much you could pay from cash without borrowing.",
    "Choose an excess you could pay on the day.",
    "Ask whether the excess applies per event or per section.",
    "Request a table of every sublimit.",
    "Compare the sublimit for your likeliest event with your estimate.",
    "Check how fines and regulatory costs are treated.",
    "Get quotes using the same limit and excess.",
    "Revisit the numbers each year as the business grows.",
  ],
  faqs: [
    { q: "How high should my limit be?", a: "There is no standard figure. Base it on your own estimated costs and how much you can absorb, and ask a broker to test it against your industry." },
    { q: "Is a bigger limit always better?", a: "Not by itself. A large headline limit with a small sublimit for your main risk may not help. Look at sublimits and exclusions as well." },
    { q: "Can I change the limit mid-year?", a: "Sometimes, at the insurer's discretion. Ask your broker whether it is possible and what the insurer will need to see." },
    { q: "Can TITANOS pick my limits?", a: "No. TITANOS does not sell insurance or give financial product advice. We can help you prepare the information a broker will ask for." },
  ],
  sources: [
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "MoneySmart, insurance", url: "https://moneysmart.gov.au/insurance" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "ASD Small Business Cyber Security Handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/what-drives-cyber-insurance-premiums", "/cyber-insurance/what-cyber-insurance-covers-and-excludes", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
