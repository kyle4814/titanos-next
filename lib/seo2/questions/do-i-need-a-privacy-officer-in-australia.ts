import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "do-i-need-a-privacy-officer-in-australia",
  label: "Do I need a privacy officer?",
  title: "Do I Need a Privacy Officer in Australia?",
  metaDescription: "No law makes a private business appoint a privacy officer, but APP 1.2 expects someone to own privacy and handle complaints. Who to pick and what to give them.",
  h1: "Do I need a privacy officer in my Australian business?",
  intro: [
    "Not by title. The Privacy Act 1988 does not use the words 'privacy officer' anywhere in its text, and the only Australian rule that requires one applies to Australian Government agencies, not to private businesses. What the Act does require of a business it covers is Australian Privacy Principle (APP) 1.2: take reasonable steps to put practices, procedures and systems in place so the business complies with the APPs and can deal with privacy inquiries and complaints. Someone has to carry that work, and in practice that someone is your privacy officer, whether or not the title is on a business card.",
    "This page separates the legal requirement from the sensible practice, shows when the obligation applies at all, and describes what a small business can ask one person to do without turning it into a full-time job.",
  ],
  sections: [
    {
      h2: "Where the formal role comes from",
      body: [
        "The Australian Government Agencies Privacy Code commenced on 1 July 2018. The Office of the Australian Information Commissioner (OAIC) describes it as applying to all Australian Government agencies subject to the Privacy Act, with ministers excluded. It requires each agency to appoint a Privacy Officer, to appoint a senior official as a Privacy Champion, and to keep and publish a register of privacy impact assessments. A private company, a sole trader or a charity is not an agency, so the Code does not bind it.",
        "The Code is still useful as a model. It treats the Privacy Officer as the first point of contact for privacy matters and the person responsible for day-to-day operational privacy activity, and it treats the Privacy Champion as the senior person who gives the work authority. A small business can fold both jobs into one person.",
      ],
    },
    {
      h2: "What APP 1.2 actually requires of a business",
      body: [
        "APP 1.2 has two limbs. The first is practices, procedures and systems that will ensure the entity complies with the APPs and any registered APP code that binds it. The second is the ability to deal with inquiries or complaints from individuals about that compliance. APP 1.3 to 1.5 add a clearly expressed, up-to-date privacy policy that is made available free of charge, and APP 1.4(e) says the policy must explain how a person can complain and how the entity will handle the complaint.",
        "Read together, those provisions mean a covered business needs a named contact for complaints and a working process behind it. If your privacy policy says 'contact our privacy officer', a real person must answer that address. A breach of an APP is an interference with privacy under section 13, and a serious interference can attract a civil penalty under section 13G, where one factor a court may weigh is whether the entity failed to put practices, procedures and systems in place.",
      ],
    },
    {
      h2: "Whether the Act covers you in the first place",
      body: [
        "Section 6D treats a business with annual turnover of $3,000,000 or less as a small business, and a small business operator is generally outside the APPs. Four exceptions matter for many small firms: providing a health service and holding health information outside an employee record, disclosing personal information about another individual for a benefit, service or advantage, collecting it from someone else for a benefit, service or advantage, and being a contracted service provider for a Commonwealth contract. A business that falls into any of them is covered whatever its size. See [the small business turnover question](/questions/does-the-privacy-act-apply-under-3-million-turnover) for the full test.",
        "Even an exempt business holds tax file numbers under a separate rule and must follow the notifiable data breach scheme for that information, so a named person for privacy is worth having.",
      ],
    },
    {
      h2: "Who should hold the role",
      body: [
        "Pick someone who can decide things, not someone who can only receive email. In a business of fewer than 20 people that is usually the owner or the operations manager. The IT provider is a poor choice for the title because privacy covers paper files, phone calls and staff behaviour as well as systems, and a provider also has an interest in the answers it gives about its own work. An outsourced adviser can do the work, but the business stays accountable for compliance, so keep a named internal person who can speak for the business.",
        "Give the person time on the calendar and a deputy for leave. A complaint or access request that sits in an inbox for a month is the usual way a small business ends up in front of the OAIC.",
      ],
    },
  ],
  checklistHeading: "Privacy officer set-up checklist",
  checklist: [
    "Work out whether the Privacy Act covers the business, using the turnover test and the four exceptions in section 6D.",
    "Name one person as privacy contact and one deputy, and record the decision with the date.",
    "Put a monitored role address, such as privacy@yourbusiness.com.au, in the privacy policy and on the website.",
    "Write down who handles access and correction requests and the days within which you will respond.",
    "Keep a simple register of what personal information you hold, where it lives and who can reach it.",
    "Write a one-page complaints process with a person, a timeframe and an escalation path.",
    "Run a short staff briefing on the collection notice, the privacy policy and how to pass on a request.",
    "Put a data breach response plan in writing and name the person who runs the 30-day assessment.",
    "Review the policy, register and contacts each year and after any system or supplier change.",
  ],
  faqs: [
    {
      q: "Can the privacy officer be an outside consultant?",
      a: "Yes for the work, but the business remains the APP entity and stays responsible. Keep a named internal contact who can make decisions and who the consultant reports to.",
    },
    {
      q: "Is there a penalty for not having a privacy officer?",
      a: "There is no offence for lacking the title. The risk is failing APP 1.2, which is a breach of an APP and so an interference with privacy under section 13 of the Act.",
    },
    {
      q: "Does a sole trader need one?",
      a: "If the Act covers you, the sole trader is the privacy officer by default. Write that into the privacy policy so people know who to contact.",
    },
    {
      q: "Is a privacy officer the same as a data protection officer under the GDPR?",
      a: "No. A data protection officer is a statutory role under European law with its own independence rules. Australian law has no equivalent role for private businesses.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 13, 13G and Schedule 1 APP 1 (legislation.gov.au)", url: ACT },
    { label: "OAIC: About the Australian Government Agencies Privacy Code", url: "https://www.oaic.gov.au/privacy/privacy-guidance-for-organisations-and-government-agencies/government-agencies/australian-government-agencies-privacy-code/about-the-australian-government-agencies-privacy-code" },
    { label: "Privacy (Tax File Number) Rule 2015 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2015L00249/latest/text" },
  ],
  related: ["/questions/do-i-need-a-privacy-policy", "/questions/does-the-privacy-act-apply-under-3-million-turnover", "/questions/what-is-a-notifiable-data-breach", "/templates/data-breach-response-plan-template", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
