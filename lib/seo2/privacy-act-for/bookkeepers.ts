import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "bookkeepers",
  label: "Bookkeepers",
  title: "Privacy Act for Bookkeepers and BAS Agents in Australia",
  metaDescription: "Bookkeepers hold bank feeds, payroll and TFN data for many clients. Learn when the Privacy Act applies, what BAS agents owe under the Code and what to do.",
  h1: "The Privacy Act for bookkeepers and BAS agents",
  intro: [
    "A bookkeeper working alone on under AU$3 million a year is usually outside the Australian Privacy Principles, but still bound by tax file number rules and, if registered as a BAS agent, by a client confidentiality duty with real consequences. The privacy risk for a bookkeeper is rarely the firm's own data. It is the amount of other people's data that passes through one laptop.",
    "This page explains how the small business exemption applies to a bookkeeping business, why payroll work brings in employee information that is not yours, and how bank feeds, shared logins and offshore helpers change the risk. A checklist at the end takes about a day to work through.",
  ],
  sections: [
    {
      h2: "Are you in or out of the Act?",
      body: [
        "Start with section 6D of the Privacy Act. A business is small if its turnover in the previous financial year was AU$3 million or less, and a small business operator is not an APP entity. Section 6DA counts commission and fee income, so add up everything earned in the course of the business.",
        "Four things pull a small bookkeeper back in. You are bound if you disclose personal information about someone to another party for a benefit, service or advantage without their consent (section 6D(4)(c)), or give a benefit to collect it from another party (6D(4)(d)). You are bound if you are related to a body corporate that is not small (6D(9)), if you choose to be treated as an organisation under section 6EA, or if you are an AML/CTF reporting entity for that part of your work (6E(1A)). Referral deals with software vendors or lenders need a close look for the first two.",
      ],
    },
    {
      h2: "TFNs and the BAS agent Code apply even when the APPs do not",
      body: [
        "Payroll and tax work puts tax file number information on your drive: TFN declaration forms, payment summaries, super details and employee ledgers. Section 11 makes you a file number recipient while you hold it, section 18 requires you to follow the rules under section 17, and the Privacy (Tax File Number) Rule 2015 sets limits on collection, use, storage and disposal. The notifiable data breaches scheme reaches you for TFN information through section 26WE(1)(d).",
        "Section 50-5 of the Tax Agent Services Act 2009 generally requires a person who charges for BAS services to be registered. A registered BAS agent is bound by the Code of Professional Conduct, and item 6 of section 30-10 prohibits disclosing information about a client's affairs to a third party without permission, unless the law requires it. Section 30 of the Code determination adds a minimum of five years for keeping records of services given.",
      ],
    },
    {
      h2: "Payroll means other people's employee data",
      body: [
        "When you run a client's payroll you handle wages, bank accounts, leave balances, super fund details, TFNs and sometimes medical certificates or garnishee orders for their staff. Section 7B(3) exempts an employer's acts directly related to its own employment relationship and employee record. That exemption sits with your client as the employer. It does not describe you.",
        "In practice, a bookkeeper should therefore treat payroll data as sensitive client information with its own access rules. Keep medical certificates out of your own files, do not copy payroll reports into email, and delete exports once the pay run is lodged. If an employee's pay details reach the wrong person, your client has the breach, and your engagement terms should say who assesses it and by when.",
      ],
    },
    {
      h2: "Bank feeds, shared logins and cloud access",
      body: [
        "Most breaches involving bookkeepers start with an account, not a file. A bank feed approval, an accounting-software invite or a password reused across client files gives an attacker a path into many businesses at once. For the clients, an unauthorised change of bank details on a supplier is the usual harm. Keep a separate login for each person, avoid shared credentials, and ask clients to remove your access when you finish.",
        "Where you are an APP entity, APP 11.1 expects reasonable steps to protect information, and APP 11.3 states that those steps include technical and organisational measures. Even if you are not an APP entity, a client who suffers a loss from your account being taken over will expect the same measures. Our [guide to invoice fraud email scams](/guides/invoice-fraud-email-scams-australia) shows the pattern.",
      ],
    },
    {
      h2: "Offshore helpers",
      body: [
        "If your team includes offshore staff and you are an APP entity, APP 8.1 requires reasonable steps to make sure they handle information in line with the APPs, and under section 16C their breach is treated as yours. A written contract, individual logins and no local downloads are a sensible baseline whatever your status.",
      ],
    },
  ],
  checklistHeading: "Bookkeeper privacy checklist",
  checklist: [
    "Write down which of the exemption exceptions could apply to you, including any referral fee or software commission.",
    "Give every person who touches client files an individual login with multi-factor authentication.",
    "Move payroll exports and TFN declarations out of email and into your accounting or payroll platform.",
    "Audit which clients have given you bank feed or software access, and remove anything you no longer need.",
    "Keep medical certificates, garnishee orders and similar papers with the client rather than in your own folders.",
    "Add a confidentiality and breach clause to your engagement letter, naming who assesses an incident.",
    "Set a five-year retention date for records of services if you are a registered BAS agent, then destroy the rest.",
    "Check where your software and offshore helpers store and open data, and record the answer.",
    "Back up client files separately from the machine you work on, and test a restore once.",
    "Train anyone new on verifying bank detail changes by phone before paying a changed account.",
  ],
  faqs: [
    {
      q: "I am a sole bookkeeper. Can I ignore the Privacy Act?",
      a: "Not entirely. If you hold TFN information you are a file number recipient, and as a BAS agent you owe client confidentiality. The APPs themselves may not apply under the small business exemption.",
    },
    {
      q: "Does the employee records exemption cover payroll I process?",
      a: "No. Section 7B(3) applies to an organisation acting as the employer of that individual, so it protects your client in respect of its own staff, not your business.",
    },
    {
      q: "What counts as a benefit for the disclosure exception?",
      a: "A fee, discount or commission received for passing client details to a third party can qualify, unless the person consented. Get written consent first.",
    },
    {
      q: "Do I need a privacy policy?",
      a: "An APP entity does. If you are exempt, a short written statement of how you handle client data is still good practice and helps you answer client questions.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6DA, 6E, 6EA, 7B, 11, 16C, 18, 26WE and APPs 8 and 11 (legislation.gov.au)", url: ACT },
    { label: "Privacy (Tax File Number) Rule 2015 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2015L00249/latest/text" },
    { label: "Tax Agent Services Act 2009, sections 30-10 and 50-5 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2009A00013/latest/text" },
    { label: "Tax Agent Services (Code of Professional Conduct) Determination 2024 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2024L00849/latest/text" },
    { label: "Tax Practitioners Board", url: "https://www.tpb.gov.au/" },
    { label: "Australian Cyber Security Centre: report and recover", url: "https://www.cyber.gov.au/report-and-recover/report" },
  ],
  related: ["/privacy-act", "/privacy-act/for/accountants", "/guides/privacy-act-small-business-australia", "/guides/invoice-fraud-email-scams-australia", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
