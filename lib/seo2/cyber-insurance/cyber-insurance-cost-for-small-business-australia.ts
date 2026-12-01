import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-cost-for-small-business-australia",
  label: "Cyber insurance cost",
  title: "Cyber Insurance Cost for Small Business in Australia",
  metaDescription: "What a small Australian business can expect to pay for cyber insurance, what moves the price, and how to get comparable quotes without guessing a figure.",
  h1: "What cyber insurance costs a small business in Australia",
  intro: [
    "There is no single price for cyber insurance, and any page that promises one is guessing. The premium is set by the insurer for your business, based on your answers, your industry, your revenue and the cover you choose. This page does not quote a dollar figure for that reason. It explains what moves the price and how to collect quotes you can compare.",
    "TITANOS does not sell insurance and does not give financial product advice. This is general information, not insurance or legal advice. A licensed broker can quote and advise on your actual position, and the product disclosure statement for each policy is the document that governs it.",
  ],
  sections: [
    {
      h2: "Why a number is hard to give",
      body: [
        "Cyber policies are priced individually. Two businesses of the same size can receive very different quotes because one has multi-factor authentication on every account and tested backups, and the other does not. Insurers also change appetite over time, so a quote that was fair last year may not be this year.",
        "For that reason, treat any figure you see online as a conversation starter at best. The only price that matters is the written quote for your business, on the wording you will actually receive.",
      ],
    },
    {
      h2: "What moves the premium",
      body: [
        "Most insurers look at the same handful of inputs. Understanding them lets you see which ones you can change before you ask for a quote.",
      ],
      bullets: [
        "Annual revenue and number of staff, because larger businesses have more to lose and more systems to attack.",
        "Industry, because some sectors hold sensitive personal information or depend heavily on being online.",
        "The amount and kind of personal information you store, including health, financial and identity records.",
        "The limit you choose, which is the most the insurer will pay, and any sublimits for items such as ransomware or fraud.",
        "The excess, which is the amount you pay first. A higher excess usually lowers the premium.",
        "Your security controls, such as MFA, backups, patching, endpoint protection and staff training.",
        "Claims or incidents in your history, and how you handled them.",
      ],
    },
    {
      h2: "Controls often matter more than size",
      body: [
        "Proposal forms ask about security controls because they predict claims. A business that can truthfully answer yes to the main questions is usually in a stronger position to get cover and to negotiate terms. Our guides on the [MFA requirement](/cyber-insurance/multi-factor-authentication-requirement) and the [backups requirement](/cyber-insurance/backups-requirement-for-cyber-insurance) show what each question is checking.",
        "The Australian Signals Directorate publishes free guidance for small business, including its cyber security handbook. Working through it before you apply costs time rather than money, and it covers many of the same controls the forms ask about.",
      ],
    },
    {
      h2: "How to get quotes you can compare",
      body: [
        "Give every broker or insurer the same information, the same revenue figure, the same limit and the same excess. If one quote has a higher limit and a lower excess, it is not comparable with one that does not. Ask for the sublimits in writing, because a headline limit can hide a much smaller figure for ransomware, social engineering or business interruption.",
        "Ask what is excluded, whether cover is on a claims made basis, and what the waiting period and retroactive date are. A cheaper policy that excludes the event you fear most is not cheaper in any useful sense.",
      ],
    },
    {
      h2: "Weigh the price against a breach",
      body: [
        "A premium is one cost. An incident brings others: forensic investigation, legal advice, notification to affected people, lost trading time and recovery work. If you hold personal information, the Notifiable Data Breaches scheme under the Privacy Act 1988 may require you to notify the OAIC and affected people after an eligible breach. Insurance can help pay for the response, but it does not replace the duty to protect the information.",
      ],
    },
  ],
  checklistHeading: "Prepare for an accurate quote",
  checklist: [
    "Write down your last full year revenue and current staff numbers.",
    "List the types of personal information you hold and where it is stored.",
    "Confirm MFA status on email, remote access and administrator accounts.",
    "Check that backups exist, are separate from your main systems and have been restored in a test.",
    "Note when your devices and software were last updated.",
    "Decide the limit and excess you want quoted, and request the same from each broker.",
    "Ask for sublimits, exclusions and the claims basis in writing.",
    "Disclose past incidents honestly, with what you changed afterwards.",
    "Compare the wording, not only the premium.",
    "Diarise the renewal date so you can prepare early.",
  ],
  faqs: [
    { q: "Can you tell me roughly what I will pay?", a: "No. A responsible estimate needs your revenue, industry, controls and chosen limit, and only an insurer or broker can quote on those. Be cautious of any site that gives a flat figure for every small business." },
    { q: "Does better security lower the premium?", a: "It often improves the terms you are offered and can affect price, but each insurer decides for itself. Strong controls also reduce the chance you ever need to claim." },
    { q: "Is cyber insurance compulsory in Australia?", a: "No general law requires it. Some contracts, clients or lenders may ask for it, so check your agreements. See our page on whether you need it." },
    { q: "Does TITANOS sell or recommend a policy?", a: "No. TITANOS does not sell insurance, broker policies or give financial product advice. We help you understand the questions and prepare evidence." },
  ],
  sources: [
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "ASD Small Business Cyber Security Handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "MoneySmart, insurance", url: "https://moneysmart.gov.au/insurance" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/what-drives-cyber-insurance-premiums", "/cyber-insurance/how-to-read-a-cyber-insurance-proposal-form", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
