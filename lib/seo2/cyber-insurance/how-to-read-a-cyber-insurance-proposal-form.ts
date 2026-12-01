import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "how-to-read-a-cyber-insurance-proposal-form",
  label: "Reading a proposal form",
  title: "How to Read a Cyber Insurance Proposal Form",
  metaDescription: "What the duty of disclosure under the Insurance Contracts Act 1984 asks of a business, how ambiguous questions are treated, and traps to check before you sign.",
  h1: "How to read a cyber insurance proposal form before you sign it",
  intro: [
    "A cyber insurance proposal form is the document the insurer relies on to decide whether to cover you and at what price, so accuracy matters more than speed. For a business policy, the Insurance Contracts Act 1984 gives you a duty to disclose what you know is relevant, and the answers you give are treated as statements made to the insurer before the contract starts.",
    "This page walks through that legal frame in plain terms, then through the traps small businesses most often meet on the form itself. It is general information, not legal advice. For a large or unusual risk, ask your broker or a lawyer to read the form with you.",
  ],
  sections: [
    {
      h2: "The duty of disclosure in plain terms",
      body: [
        "Section 21 of the Act says an insured must disclose to the insurer, before the contract is entered into, every matter known to the insured that the insured knows is relevant to the insurer's decision whether to accept the risk and on what terms, or that a reasonable person in the circumstances could be expected to know is relevant. The test takes into account the type of cover and the class of people who ordinarily apply for it.",
        "The duty does not require disclosure of a matter that lowers the risk, is common knowledge, is something the insurer knows or ought to know in the ordinary course of its business, or is waived by the insurer. Section 22 also requires the insurer to inform you in writing, before the contract starts, about the general nature and effect of the duty.",
        "This applies to contracts that are not consumer insurance contracts. A policy bought for your business is not obtained for personal, domestic or household purposes, so the business duty is the one that normally applies.",
      ],
    },
    {
      h2: "What happens to a wrong answer",
      body: [
        "Section 28 sets the remedies for general insurance where there is a relevant failure, which for a business means a failure to disclose or a misrepresentation before the contract. If the failure was fraudulent, the insurer may avoid the contract. Otherwise, the insurer's liability for a claim is reduced to the amount that would put it where it would have been had the failure not occurred. The section does not apply if the insurer would have entered the same contract on the same premium and terms anyway.",
        "That is why a wrong answer about a control rarely just cancels the policy. More often it reduces a claim to what the insurer would have paid if it had priced the risk correctly, which can still be a large cut.",
      ],
    },
    {
      h2: "Ambiguous, skipped and belief-based answers",
      body: [
        "Three rules help when a question is badly worded. Under section 23, if a reasonable person would have understood a question to mean what you apparently understood it to mean, that meaning is taken to apply. Under section 26, an untrue statement made on a belief a reasonable person would have held is not a misrepresentation. Under section 21(3) and section 27, leaving a question unanswered, or giving an obviously incomplete answer, is treated as a waiver and is not itself a misrepresentation.",
        "These are protections, not strategies. Do not leave a question blank to avoid thinking about it, since a blank answer can lead to follow-up questions or a decline. Ask the broker to put a clarification in writing when a term is unclear, such as what counts as offline backup or all users.",
      ],
    },
    {
      h2: "Traps on the form itself",
      body: [
        "Common traps are not legal ones but practical. Questions about revenue, record counts and sectors are used for pricing, so the figures must be the ones you can support. Questions that say all, every or always are met only if the answer is true in every case, including part-timers, contractors and old systems. Questions about acquisitions, subsidiaries and trading names decide who is insured.",
        "Another trap is the declaration at the end, where you confirm that answers are complete and that you will tell the insurer of changes before the start date. Take it seriously, and keep a copy of the completed form and the date you answered. Statements about existing facts, such as having a firewall in place, are treated under section 24 as representations, not warranties.",
      ],
    },
    {
      h2: "Before you sign",
      body: [
        "Get the answers checked by whoever runs your systems, not only by the owner. Compare each answer to evidence: admin console exports, backup test records, a patch report. If you use a managed service provider, ask them to confirm in writing the statements that depend on their work.",
        "Ask the insurer or broker for the policy wording and any endorsements at the same time, since controls named on the form often reappear as conditions in the policy. The duty of utmost good faith in section 13 binds both you and the insurer, so a clear, complete form is also what lets you hold the insurer to its side.",
      ],
    },
  ],
  checklistHeading: "Complete the form with evidence",
  checklist: [
    "Read the insurer's written explanation of the duty of disclosure before answering.",
    "List every matter you know that an insurer would reasonably want to hear, including past incidents.",
    "Match each control question to evidence such as a console export, test record or report.",
    "Treat all, every and always as true only if no exception exists.",
    "Ask your managed service provider to confirm any answer that depends on their work.",
    "Query unclear terms in writing with the broker and keep the reply.",
    "Check revenue, record counts and entity names against your accounts.",
    "Keep a signed copy of the completed form and the date you answered.",
    "Tell the insurer of material changes before the cover starts.",
    "Re-answer the whole form at renewal, not only the questions that changed.",
  ],
  faqs: [
    { q: "Does the duty of disclosure apply to my small business policy?", a: "Yes for most business policies, because they are not consumer insurance contracts, which are those obtained wholly or predominantly for personal, domestic or household purposes. The business duty is in section 21 of the Insurance Contracts Act 1984." },
    { q: "Can an insurer cancel my cover for one wrong answer?", a: "Only in limited cases. For a fraudulent failure the insurer may avoid the contract. For others, section 28 generally reduces the claim to what the insurer would have paid had the answer been correct." },
    { q: "What if I did not understand a question?", a: "If a reasonable person would have understood it the way you did, section 23 treats that as its meaning. Better still, ask the broker to clarify in writing before you answer." },
    { q: "Should my broker complete the form for me?", a: "A broker can help, but the statements are yours. Check every answer against evidence, because it is your business that will be asked about them after an incident." },
  ],
  sources: [
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD guidance on implementing multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/multi-factor-authentication-requirement", "/cyber-insurance/what-drives-cyber-insurance-premiums", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
