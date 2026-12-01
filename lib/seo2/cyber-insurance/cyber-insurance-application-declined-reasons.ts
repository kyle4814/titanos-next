import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-application-declined-reasons",
  label: "Declined applications",
  title: "Why Cyber Insurance Applications Are Declined",
  metaDescription: "Common reasons a cyber insurance application is declined or restricted in Australia, what the insurer is reacting to, and how to fix it before you reapply.",
  h1: "Why a cyber insurance application is declined, and how to fix it",
  intro: [
    "A declined application is usually a signal about one or two specific gaps, not a verdict on your business. Insurers decline or restrict cover when your answers show a risk they will not price, or when information is missing. Most causes can be found in the proposal form and most can be fixed.",
    "TITANOS does not sell insurance and does not give financial product advice. This is general information, not insurance or legal advice. Ask the insurer or broker for the reason in writing, because that is the best evidence of what to change.",
  ],
  sections: [
    {
      h2: "Missing basic controls",
      body: [
        "The most common reason is a no to a control the insurer treats as essential. Multi-factor authentication on email and remote access, backups that an attacker cannot delete, and current patching are the usual ones. Insurers use them as a filter because they are tied closely to the incidents that produce claims.",
        "Some insurers will still offer cover with a condition, such as MFA in place within a set number of days. Others decline until the control exists. Our pages on the [MFA requirement](/cyber-insurance/multi-factor-authentication-requirement) and [backups requirement](/cyber-insurance/backups-requirement-for-cyber-insurance) explain what each question checks.",
      ],
    },
    {
      h2: "Incomplete or inconsistent answers",
      body: [
        "Forms are read closely. A blank field, a yes that contradicts another answer, or a note that says partly can lead to a decline or a request for more information. A statement that conflicts with your website or public records is also a flag.",
        "Under the Insurance Contracts Act 1984 the duty of disclosure sits with you as the applicant. Answer what is asked, accurately, and do not round a partial position up to yes.",
      ],
    },
    {
      h2: "Prior incidents and open exposure",
      body: [
        "A recent breach, ransomware event or large fraud loss can lead to a decline or an exclusion for related losses. Insurers want to know what happened, how it was contained and what changed. If systems were exposed to the internet at the time, they will want to know those have been closed.",
        "An unsupported system is another reason. Software that no longer receives security updates is hard to defend, and many forms ask about it directly.",
      ],
    },
    {
      h2: "Industry and data held",
      body: [
        "Some sectors, or businesses that hold a large volume of sensitive records, can face tighter terms or fewer insurers willing to quote. That is about appetite rather than your behaviour. A broker can tell you which insurers write your class of business.",
      ],
    },
    {
      h2: "How to respond",
      body: [
        "Ask for the reason, fix the named gap, gather evidence and reapply with the same facts in every submission. Keep copies of what you sent, since inconsistent answers between insurers can cause problems later. If the reason is vague, ask your broker to find it out, then close the gap and note the date you did.",
        "Do not reapply repeatedly with changed answers hoping one lands. Forms ask whether you have been declined before, and a pattern of shifting answers looks like a problem in itself.",
        "Keep the tone practical when you speak to a broker. Explain what you found, what you changed and when, and offer the evidence without being asked. Brokers deal with declined applications regularly, and a clear, documented fix often moves a conversation from a refusal to a conditional offer. If the gaps are larger than a few settings, plan the work in order of risk and tell the broker the dates.",
      ],
    },
  ],
  checklistHeading: "Recover from a declined application",
  checklist: [
    "Ask the insurer or broker for the reason in writing.",
    "Compare the reason with your answers on the form.",
    "Fix the control or document named, starting with MFA and backups.",
    "Collect dated evidence that the fix is in place.",
    "Correct any inconsistent answers and keep one agreed set of facts.",
    "Describe any past incident, the cause and what changed.",
    "Check for unsupported software and plan its replacement.",
    "Ask a broker which insurers write your industry.",
    "Reapply once the evidence is ready, not before.",
    "Keep every submission and reply on file.",
  ],
  faqs: [
    { q: "Does a decline affect my next application?", a: "You may be asked whether you have been declined before, and you must answer truthfully. A decline that you fixed and can explain is easier to deal with than one you leave out." },
    { q: "Can I appeal a decline?", a: "You can ask the insurer to reconsider with new evidence and, if you think the process was unfair, use the insurer's complaints process and the external dispute resolution scheme it names. This is general information only." },
    { q: "Will fixing the gap mean I get cover?", a: "No. Insurers decide for themselves, and no one can promise a result. Fixing the gap improves your chances and reduces your real risk." },
    { q: "Can TITANOS get me approved?", a: "No. TITANOS does not sell insurance or give financial product advice. We help you understand the questions and prepare evidence." },
  ],
  sources: [
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "ASD Essential Eight", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD Small Business Cyber Security Handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "MoneySmart, insurance", url: "https://moneysmart.gov.au/insurance" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/how-to-read-a-cyber-insurance-proposal-form", "/cyber-insurance/patching-requirement-for-cyber-insurance", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
