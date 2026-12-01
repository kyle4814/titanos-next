import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-for-sole-traders-and-contractors",
  label: "Sole traders and contractors",
  title: "Cyber Insurance for Sole Traders and Contractors",
  metaDescription: "How cyber insurance works for a sole trader or contractor in Australia: personal liability, client contract needs, home office risks and what to ask a broker.",
  h1: "Cyber insurance for sole traders and contractors",
  intro: [
    "A sole trader has no company to stand between the business and the owner. If a cyber incident costs money or triggers a claim, the loss lands on you personally. Contractors also tend to work inside client systems and hold client data, which raises both the risk and the chance that a contract asks for cover.",
    "TITANOS does not sell insurance and does not give financial product advice. This is general information, not insurance or legal advice. A broker can tell you what is available for a one-person business and what it would cost.",
  ],
  sections: [
    {
      h2: "Why a one-person business is a target",
      body: [
        "Attackers do not choose by size. Phishing, fake invoices and account takeover are sent widely, and a single compromised email account can be enough. A solo operator often has no IT support, one laptop that does everything and no second person to notice that a payment request looks wrong.",
        "The Australian Signals Directorate publishes guidance written for small business, and it applies directly to one-person operations. Its handbook covers accounts, devices, backups and what to do after an incident.",
      ],
    },
    {
      h2: "What client contracts may ask",
      body: [
        "Many contractors learn about cyber insurance from a client. Larger clients and government buyers often put a minimum level of cyber or professional indemnity cover into a services agreement, and some also ask for evidence of basic security controls. Read the insurance clause before you sign, and ask what limit and type of cover it means.",
        "Cyber insurance and professional indemnity overlap but are not the same thing. Our page on [cyber insurance versus professional indemnity](/cyber-insurance/cyber-insurance-vs-professional-indemnity) shows how to tell which one a clause is asking for.",
      ],
    },
    {
      h2: "Home office and personal devices",
      body: [
        "If you work from home, your router, personal devices and family accounts share a network with your business. Insurers may ask whether business and personal use are separated. A separate user account, a password manager and automatic updates are simple steps, and a dedicated device is better where you can afford one.",
        "Check whether your policy covers a personal device used for work, and whether cover applies outside Australia if you travel. Do not assume either.",
      ],
    },
    {
      h2: "Privacy duties still apply in some cases",
      body: [
        "Many small businesses are exempt from the Privacy Act 1988 because their annual turnover is $3 million or less. There are exceptions, including health service providers and businesses that trade in personal information. If you are covered, you must protect the information you hold and notify eligible breaches. Check the OAIC small business guidance rather than assuming.",
        "Even if the Act does not apply to you, clients who are covered may require you to meet their security terms under your contract.",
      ],
    },
    {
      h2: "What to ask a broker",
      body: [
        "Ask whether the policy responds to loss of your own income, to claims from clients, and to fraud that moves money out of your account. Ask what the minimum limit and excess are for a one-person business, whether sublimits apply, and whether there is a response phone line. A business with no staff can value that access highly.",
        "Keep your records tidy because a one-person business has no one else to reconstruct events. Save client agreements, the dates you completed security steps and a list of accounts with who can access them. If something goes wrong, those records speed up the call to your insurer, help you tell affected clients quickly and show that you took sensible steps beforehand.",
      ],
    },
  ],
  checklistHeading: "Set up a sole trader for cover",
  checklist: [
    "Read the insurance clause of every client contract.",
    "Turn on MFA for email, banking, accounting and cloud storage.",
    "Use a password manager and unique passwords.",
    "Keep an automatic backup that is separate from your laptop.",
    "Install updates promptly on your devices and router.",
    "Separate business and personal accounts on shared devices.",
    "Check whether the Privacy Act applies to your turnover and work.",
    "Write a one-page plan with who to call after an incident.",
    "Ask a broker about limits suited to one-person businesses.",
    "Keep evidence of your controls with your insurance papers.",
  ],
  faqs: [
    { q: "Do contractors need cyber insurance?", a: "Not by general law, but a client contract may require it. Read the clause and ask the client what they mean before agreeing." },
    { q: "Will a business policy cover my personal laptop?", a: "That depends on the wording. Ask your broker whether personal devices used for work are covered and on what conditions." },
    { q: "I have no staff. Do insurers still ask about training?", a: "Yes, forms often ask. A sole trader can answer by showing they have read current guidance on scams and phishing and record the date." },
    { q: "Can TITANOS recommend a policy?", a: "No. TITANOS does not sell insurance or give financial product advice. We help you prepare your security evidence." },
  ],
  sources: [
    { label: "ASD Small Business Cyber Security Handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "Privacy Act 1988, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "MoneySmart, insurance", url: "https://moneysmart.gov.au/insurance" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/cyber-insurance-vs-professional-indemnity", "/cyber-insurance/social-engineering-and-invoice-fraud-cover", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
