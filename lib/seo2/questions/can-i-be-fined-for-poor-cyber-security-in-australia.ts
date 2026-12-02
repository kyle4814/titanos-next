import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "can-i-be-fined-for-poor-cyber-security-in-australia",
  label: "Can I be fined for poor cyber security?",
  title: "Can I Be Fined for Poor Cyber Security in Australia?",
  metaDescription: "Yes, if the Privacy Act covers you. APP 11 requires reasonable steps to protect personal information, and serious failures can bring civil penalties.",
  h1: "Can I be fined for poor cyber security in Australia?",
  intro: [
    "Yes, if the Privacy Act 1988 applies to your business. Australian Privacy Principle 11 requires you to take reasonable steps to protect the personal information you hold, and a serious or repeated interference with privacy can lead to a civil penalty under section 13G. If the Act does not apply to you, there is no general fine for weak cyber security as such, though other duties and contracts can still bite.",
    "The key words are reasonable steps. The law does not ask for perfect security, and it does not fine a business simply because it was attacked. It asks what you did to protect the information before the incident. This page sets out the legal test, who is covered and what tends to count as reasonable.",
  ],
  sections: [
    {
      h2: "Who is covered by the Privacy Act",
      body: [
        "The Act applies to APP entities. Most businesses with annual turnover of AU$3 million or less fall under the small business exemption, but there are exceptions. Health service providers are covered whatever their size, as are businesses that trade in personal information, contractors under Commonwealth contracts and some others. Our page on whether [the Privacy Act applies under AU$3 million](/questions/does-the-privacy-act-apply-under-3-million-turnover) works through the test.",
        "If you are covered, security is not optional. If you are exempt, check your contracts, your insurance and your other legal duties before assuming you are free of obligations.",
      ],
    },
    {
      h2: "What APP 11 requires",
      body: [
        "APP 11.1 requires an entity that holds personal information to take reasonable steps to protect it from misuse, interference and loss, and from unauthorised access, modification or disclosure. APP 11.2 requires reasonable steps to destroy or de-identify personal information once it is no longer needed, unless a law requires you to keep it.",
        "Whether steps are reasonable depends on the circumstances. The OAIC's guidance looks at the nature of the information, how sensitive it is, the harm that could follow from a breach, the size of the business and the practicality of the step. A business holding health records is expected to do more than one holding a mailing list.",
      ],
    },
    {
      h2: "What penalties exist",
      body: [
        "Section 13G makes a serious interference with privacy, or a repeated one, subject to a civil penalty. The maximum for a body corporate is set by a formula in the Act, which is the greater of a fixed amount, a multiple of the benefit obtained, or a share of adjusted turnover. Read the current text of section 13G for the figures, because they were increased by amendment.",
        "The 2024 amendments added further tools, including infringement notices and compliance notices for some provisions, and a lower tier for other breaches. A court decides civil penalties. The OAIC can also investigate complaints, make determinations that include compensation to affected people and accept enforceable undertakings.",
        "Separately, if you hold information about individuals, the notifiable data breaches scheme requires you to notify affected people and the OAIC after an eligible breach. See our page on [what counts as a notifiable data breach](/questions/what-is-a-notifiable-data-breach).",
      ],
    },
    {
      h2: "What tends to count as reasonable steps",
      body: [
        "The OAIC's guide to securing personal information describes categories of steps: governance, risk assessment, access controls, software security, physical security, staff training, incident response and secure disposal. ASD's Essential Eight is a practical set of technical controls that fits inside several of those categories.",
        "Records matter. If you can show a written risk assessment, multi-factor authentication, current patches, tested backups, staff training and a response plan, you are in a far better position than a business that cannot show anything, even if the controls are modest.",
      ],
    },
    {
      h2: "This is general information",
      body: [
        "This page is general information, not legal advice. Whether a particular failure is a serious interference, and what penalty applies, depends on facts a court or the OAIC would weigh. If you are facing a complaint or an investigation, talk to a lawyer who works in privacy.",
      ],
    },
  ],
  checklistHeading: "Checklist to show reasonable steps",
  checklist: [
    "Confirm whether the Privacy Act covers your business and write down why.",
    "Map the personal information you hold, where it sits and who can access it.",
    "Complete a short written risk assessment and date it.",
    "Turn on multi-factor authentication for email, remote access and administrator accounts.",
    "Apply software updates on a schedule and remove unsupported software.",
    "Back up important data and test a restore.",
    "Train staff on phishing and safe handling, and keep attendance records.",
    "Write an incident response plan and name who runs it.",
    "Set a retention rule and destroy or de-identify information you no longer need.",
    "Review all of the above at least once a year and after any incident.",
  ],
  faqs: [
    {
      q: "Can I be fined just for being hacked?",
      a: "Not for that alone. The question is whether you took reasonable steps before the incident. Being a victim does not by itself make a business liable.",
    },
    {
      q: "Does a small business exempt from the Privacy Act have any cyber duties?",
      a: "There is no APP 11 duty if you are exempt, but contracts, insurance terms and other laws can still impose security duties.",
    },
    {
      q: "What does section 13G cover?",
      a: "It covers serious or repeated interferences with privacy by an entity covered by the Act. Check the current text for the penalty formula.",
    },
    {
      q: "Does following the Essential Eight protect me from penalties?",
      a: "It is not a safe harbour, but it is practical evidence that you took steps. The test remains whether your steps were reasonable.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, section 13G and Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC: guide to securing personal information", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/organisations/guide-to-securing-personal-information" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
    { label: "ASD: Essential Eight (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
  ],
  related: ["/guides/privacy-act-small-business-australia", "/guides/essential-eight-small-business", "/questions/what-is-a-notifiable-data-breach", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
