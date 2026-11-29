import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "tradies-home-services",
  label: "Tradies and home services",
  title: "Privacy Act for Tradies and Home Service Businesses",
  metaDescription: "Does the Privacy Act cover a plumber, electrician or other tradie? A plain guide to the AU$3m exemption, its exceptions, job photos, door codes and fraud.",
  h1: "The Privacy Act for tradies and home service businesses",
  intro: [
    "It depends on your turnover and what else you do. A tradie with annual turnover of AU$3 million or less is usually a small business operator, and small business operators are outside the Australian Privacy Principles. A handful of exceptions in section 6D(4) pull some small operators back in, and several other rules apply to you whatever your size.",
    "This page walks through the test, the customer details a trade business really holds, the exceptions that catch tradies most often and a short checklist. The same habits that keep you inside the law also protect you from the most common money loss in the trades, a fake invoice that looks like yours.",
  ],
  sections: [
    {
      h2: "Are you a small business operator?",
      body: [
        "Section 6D says a business is a small business if its annual turnover for the previous financial year was AU$3,000,000 or less. Section 6DA counts sales, commission, repair and service income, rent and hiring income, government subsidies and other operating income. Most sole traders, one-van operators and small crews sit well under the line.",
        "The exemption is lost, not just paused, in specific cases. You are not a small business operator if you also run another business over the threshold, if you are a body corporate related to one that is, or if you disclose personal information about someone to anyone else for a benefit, service or advantage without their consent or a legal requirement. Selling a customer list, or swapping enquiry details for referral fees, can fit that last description.",
      ],
    },
    {
      h2: "Exceptions that catch trade businesses",
      body: [
        "Two exceptions come up more often for tradies than people expect. Section 6D(4)(e) removes the exemption from a contracted service provider under a Commonwealth contract, whether or not you signed it yourself. A subcontractor doing maintenance for a Commonwealth agency or its managing contractor should ask what the contract says about privacy.",
        "Second, section 6EA lets a small business operator choose to be treated as an organisation by writing to the Commissioner, and the Commissioner keeps a register of those who did. Some tradies opt in because a large client, strata manager or insurer prefers it. If you have chosen that, the full principles apply to you now.",
        "Credit also matters. If you let customers pay 7 days or more after the job, section 6G(2) makes you a credit provider in relation to that credit, which brings the credit reporting rules in Part IIIA into play for those accounts. Check your trade terms before assuming you are clear.",
      ],
    },
    {
      h2: "What a trade business actually holds",
      body: [
        "Even if the principles do not bind you, customers trust you with a lot more than a phone number. Honest inventory is the first step.",
      ],
      bullets: [
        "Home addresses, phone numbers and email addresses, plus the times a household is usually empty.",
        "Alarm codes, key safe numbers, gate codes and notes such as the dog's name or where the spare key lives.",
        "Job photos that show the inside of a home, family members, medication on a bench or documents on a table.",
        "Quotes, invoices, payment links and bank details, and the email threads that carry them.",
        "Details of older customers, people with a disability and tenants, whose circumstances can make a leak more serious.",
        "Staff and subcontractor records, including tax file numbers, licence numbers and van GPS data.",
      ],
    },
    {
      h2: "Rules that apply even if the exemption does", 
      body: [
        "The Spam Act 2003 applies to any business sending commercial emails or texts. Under sections 16, 17 and 18 you need the recipient's consent, accurate sender details and a working unsubscribe, and ACMA enforces it. A past customer who asked for a quote has not necessarily agreed to a monthly newsletter.",
        "Schedule 2 of the Privacy Act creates a statutory tort for serious invasions of privacy, and it is brought against another person, not only against APP entities. Intruding on someone's seclusion or misusing information about them, intentionally or recklessly, can be actionable. Posting job photos that identify a customer or their home on social media without asking is the clearest trade example.",
        "If you hold employee tax file numbers you are a file number recipient under section 11, and the tax file number rules apply to those records. Employee records themselves are covered by the employee records exemption in section 7B(3), but customer records are not.",
      ],
    },
    {
      h2: "Invoice fraud is the privacy problem that costs money",
      body: [
        "The most common loss in the trades is a criminal reading a hijacked inbox, copying a real invoice and changing the bank details. It starts with a stolen email password, which is also a data breach of customer information. Turn on multi-factor authentication for your email and job app, and confirm any bank detail change by phone using a number you already hold. The [invoice fraud guide](/guides/invoice-fraud-email-scams-australia) shows what to look for, and a [free email security scan](/scan) checks whether your domain can be spoofed.",
      ],
    },
  ],
  checklistHeading: "Tradie privacy checklist",
  checklist: [
    "Work out last financial year's turnover using the section 6DA items, and write down whether any exception in section 6D(4) applies to you.",
    "List where customer details live: phone, job app, accounting software, email, ute notebooks and shared photo folders.",
    "Move alarm codes and key safe numbers out of text messages and into the job app, and delete them when the job closes.",
    "Ask before you photograph the inside of a home, and ask again before you post any photo that shows a household.",
    "Turn on multi-factor authentication for email, the job app and your accounting software, and give each worker their own login.",
    "Keep a phone with a screen lock and remote wipe, and report a lost phone to yourself as a possible breach the same day.",
    "Add an unsubscribe link and your business name to every marketing email, and stop messaging anyone who has opted out.",
    "Agree a bank detail change process with your accountant: phone confirmation on a known number, never the number on the email.",
    "Decide how long you keep old quotes and job files, and securely delete the rest.",
    "Publish a short, honest privacy statement on your website and quote template, even if the law does not strictly demand one.",
  ],
  faqs: [
    {
      q: "I earn under AU$3 million. Can I ignore the Privacy Act?",
      a: "Often yes for the Australian Privacy Principles, but check the section 6D(4) exceptions, the credit rules and any Commonwealth contract first. The Spam Act, the statutory tort and your own contracts with clients still apply.",
    },
    {
      q: "Can I post before and after photos of a job?",
      a: "Ask first and crop out people, house numbers and documents. Posting a customer's home without agreement risks a complaint and, in a serious case, the Schedule 2 tort.",
    },
    {
      q: "What should I do if my email is hacked?",
      a: "Change the password, sign out all sessions, turn on multi-factor authentication and check for forwarding rules. Then tell customers who may receive fake invoices, and report the incident through ReportCyber.",
    },
    {
      q: "Does a head contractor or strata manager have a say?",
      a: "Their contract may require privacy standards or data handling steps even where the Act does not bind you. Read the terms before you sign.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6DA, 6EA, 6G, 7B and 11 (legislation.gov.au)", url: ACT },
    { label: "Spam Act 2003, sections 16 to 18 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA: avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "Australian Cyber Security Centre: report a cybercrime or incident", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "Australian Cyber Security Centre: small business", url: "https://www.cyber.gov.au/learn-basics/explore-basics/small-business" },
  ],
  related: ["/industries/plumbers", "/industries/electricians", "/privacy-act", "/guides/privacy-act-small-business-australia", "/guides/invoice-fraud-email-scams-australia", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
