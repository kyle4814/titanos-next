import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-claim-denied-common-reasons",
  label: "Why claims are denied",
  title: "Why Cyber Insurance Claims Get Denied or Reduced",
  metaDescription: "The common reasons a cyber claim is reduced or refused in Australia, from misstatement on the application to missing MFA, and how to reduce the risk.",
  h1: "Why cyber insurance claims are denied or reduced, and what to do about it",
  intro: [
    "A policy is only worth what it pays when something goes wrong. Most cyber claims that are refused or cut back fall into a few familiar groups: the application said something that was not true, a condition of the policy was not kept, the loss sits outside the wording, or the claim was handled late. Almost all of them can be reduced by preparation done months before an incident.",
    "This page lists those groups in plain terms. TITANOS does not sell insurance or give financial product advice. It is general information, not insurance or legal advice, and every claim turns on its own policy wording and facts. We do not have data on how often insurers deny claims, so we do not quote any rate.",
  ],
  sections: [
    {
      h2: "A statement on the application that was not accurate",
      body: [
        "The most discussed cause is a gap between what the proposal form said and what was true. Under the Insurance Contracts Act 1984, an applicant has a duty to disclose matters that are relevant to the insurer's decision, and the insurer has remedies if the duty is not met or a misrepresentation is made. The remedy can range from adjusting the payout to avoiding the contract, depending on the circumstances.",
        "The usual form of this is a yes to a control that was only partly in place. Our page on the [proposal form](/cyber-insurance/how-to-read-a-cyber-insurance-proposal-form) shows how to read each question before answering.",
      ],
    },
    {
      h2: "Controls that were missing or not kept up",
      body: [
        "Policies and forms often refer to controls such as multi-factor authentication, patching and backups. If an attacker got in through an account without MFA, or through a known flaw that was left unpatched past the period you stated, the insurer may point to that. Some policies make a control a condition of cover, and others use it to limit a particular payment, such as a ransomware sublimit.",
        "Controls drift. MFA gets switched off for a troublesome user, a server is left out of patching, a backup job quietly fails. The answer you gave in January may not hold in October, and many policies expect you to keep your controls in the state described. See the pages on the [MFA requirement](/cyber-insurance/multi-factor-authentication-requirement) and the [patching requirement](/cyber-insurance/patching-requirement-for-cyber-insurance).",
      ],
    },
    {
      h2: "A loss the wording does not reach",
      body: [
        "Some refusals are about scope, not conduct. Examples are an invoice fraud where the policy covers only a capped amount or requires a call-back check, a loss of future customers that the policy does not treat as covered, or an incident that began before the policy start date. Social engineering cover in particular often carries a low sublimit and conditions. Read the [social engineering cover](/cyber-insurance/social-engineering-and-invoice-fraud-cover) page before you assume it applies.",
      ],
    },
    {
      h2: "Late notice and actions without consent",
      body: [
        "Policies usually require prompt notice of a claim or circumstance. A business that spends a week fixing things quietly, pays a ransom or hires its own consultants without telling the insurer can find that the insurer will not pay costs it did not approve. The first hours matter for safety, so contain the problem, but contact the insurer or hotline as early as you can.",
        "Paying a ransom has its own legal and reporting questions, so get advice and read the ransomware section of your policy first.",
      ],
    },
    {
      h2: "What to do if a claim is refused",
      body: [
        "Ask for the reasons in writing and the clauses relied on. Compare them with your application and your evidence. A broker can raise the matter with the insurer, and the Australian Financial Complaints Authority (AFCA) is the external dispute resolution scheme for many insurance disputes. A lawyer can advise on your rights. None of that replaces keeping good records from the start.",
      ],
    },
  ],
  checklistHeading: "Lower the chance of a denied claim",
  checklist: [
    "Read every application question and answer only what you can evidence.",
    "Keep a dated evidence folder for MFA, patching, backups and training.",
    "Tell your broker about any gap instead of rounding up to yes.",
    "Set a quarterly reminder to recheck that stated controls are still in place.",
    "Check the policy for conditions that apply during the policy period.",
    "Save the claims hotline and policy number where you can reach them offline.",
    "Agree who contacts the insurer first when an incident is suspected.",
    "Do not pay, admit liability or hire consultants without checking the policy.",
    "Keep a timeline and copies of everything you send.",
    "Ask for any refusal in writing, with the clauses relied on.",
  ],
  faqs: [
    { q: "Can an insurer refuse a claim because I did not have MFA?", a: "It may be able to, depending on your answers, the policy conditions and the facts. If you stated that MFA was in place and it was not, the misstatement is the concern. If the policy makes MFA a condition, that is another route. Read your own wording." },
    { q: "What if I made an honest mistake on the form?", a: "The Insurance Contracts Act treats innocent and careless misstatements differently from fraud, and remedies depend on what the insurer would have done had it known. A broker or lawyer can advise on your situation, so ask early." },
    { q: "Where can I complain if a claim is refused?", a: "Start with the insurer's internal dispute process. Then AFCA may be able to consider the matter, subject to its rules and limits. A broker can help you prepare." },
    { q: "Does keeping evidence really change the outcome?", a: "It makes your position easier to show. Dated records of the controls you had do not decide a claim, but they let you answer questions quickly and may support your account of what was in place." },
  ],
  sources: [
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "ASD, multi-factor authentication guidance", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
    { label: "ASD, patching applications and operating systems", url: "https://www.cyber.gov.au/publication/patching-applications-and-operating-systems" },
    { label: "ASD, ransomware", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/how-to-read-a-cyber-insurance-proposal-form", "/cyber-insurance/ransomware-cover-and-sublimits", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
