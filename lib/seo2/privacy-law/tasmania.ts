import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "tasmania",
  label: "Tasmania",
  title: "Tasmanian Privacy Law for Small Business",
  metaDescription: "Tasmanian privacy law for small business: how the Personal Information Protection Act 2004 reaches contractors, its principles, the Ombudsman, recording rules.",
  h1: "Privacy law in Tasmania for small business",
  intro: [
    "Tasmania has one general state privacy statute, the Personal Information Protection Act 2004. It binds public authorities, and it also binds any person or business that has entered into a personal information contract with one. For a Tasmanian business that does not work for government, the main privacy law is the federal Privacy Act 1988, and the main state rule that touches you is the Listening Devices Act 1991.",
    "This page explains who counts as a personal information custodian, what the Act's principles require, how complaints work and what the recording law says. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Who is bound: personal information custodians",
      body: [
        "The Act regulates personal information custodians. A custodian is a public authority, a prescribed body, or any body, organisation or person who has entered into a personal information contract. The Act defines that contract as one between a custodian and another person, relating to the collection, use or storage of personal information. So a Hobart accounting firm that stores council ratepayer data, or a software supplier that hosts agency records, can become a custodian for that work.",
        "Section 4 adds that if the Act is inconsistent with another Tasmanian Act, the other provision prevails. Personal information means recorded information about a living person, or someone who has been dead for no more than 25 years, whose identity is apparent or reasonably ascertainable.",
      ],
    },
    {
      h2: "The principles in Schedule 1",
      body: [
        "Section 17 requires custodians to comply with the personal information protection principles in Schedule 1. Collection must be necessary for a function or activity, by lawful means, and from the individual where reasonable and practicable. At or soon after collection the custodian must take reasonable steps to tell the person who it is, the right of access, the purposes, the intended recipients, any law that requires collection and the main consequences of not providing the information.",
        "Other principles cover use and disclosure for the primary purpose or a related one the person would reasonably expect, data quality, security with a duty to destroy or de-identify information that is no longer needed, a written policy given to anyone who asks, access and correction, unique identifiers and anonymity where practicable. Principle 9 limits disclosure outside Tasmania unless the recipient is bound by a law, scheme or contract with substantially similar principles, or the person consents.",
        "Principle 10 treats sensitive information, which includes health information, as needing consent for collection unless a listed exception applies. Employee information is carved out of some principles, including clause 1(4) and (5), 7 and 10.",
      ],
    },
    {
      h2: "Complaints and the Ombudsman",
      body: [
        "A person who is not satisfied with a custodian's response can complain to the Ombudsman, in writing or verbally. A complaint must be made within 6 months of becoming aware of the matter, or a longer period the Ombudsman allows. A refusal to amend personal information has a shorter limit of 20 working days from notice of the decision.",
        "If the Ombudsman investigates and concludes that a principle was contravened, the Ombudsman advises the complainant and the custodian in writing and may make recommendations. The Minister must table the advice and recommendations in both Houses of Parliament within 5 sitting days. The contents of the Act list no breach notification part, so reporting duties for your own customers' data come from the federal scheme when you are an APP entity.",
      ],
    },
    {
      h2: "Recording conversations under the Listening Devices Act 1991",
      body: [
        "Section 5 prohibits using, or causing or permitting the use of, a listening device to record a private conversation, including one the person is party to. The exception for a party applies where all principal parties consent, or where one principal party consents and the recording is reasonably necessary to protect that party's lawful interests or is not made to communicate or publish the conversation to outsiders.",
        "This applies to call recording and meeting recording tools. Tell people at the start, and record only when all parties have agreed.",
      ],
    },
  ],
  checklistHeading: "Tasmanian small business privacy checklist",
  checklist: [
    "List every contract with a Tasmanian council, department or other public authority that involves collecting, using or storing personal information.",
    "For each one, record that you are a personal information custodian for that work and which Schedule 1 principles apply.",
    "Give people a collection notice that covers your identity, access rights, purposes, recipients, any legal requirement and the consequences of not providing the information.",
    "Collect health and other sensitive information only with consent or under a listed exception.",
    "Write a short policy on how you manage personal information and give it to anyone who asks.",
    "Check where data is stored. Disclosure outside Tasmania needs a similar legal or contractual standard, or consent.",
    "Set a destruction or de-identification rule for information you no longer need, checking any archive approval duty first.",
    "Handle amendment requests in writing and decide them within time, because complaints about refusals have a 20 working day limit.",
    "Work out whether the federal Privacy Act also applies, using the AU$3 million and section 6D tests.",
    "Switch off automatic call recording unless every principal party agrees, so the section 5 offence under the Listening Devices Act 1991 is not triggered by a default setting.",
  ],
  faqs: [
    {
      q: "Does the Personal Information Protection Act 2004 apply to my private business?",
      a: "It applies if you have entered into a personal information contract with a custodian, such as a public authority, relating to the collection, use or storage of personal information. Without a contract like that, the federal Privacy Act is the relevant law.",
    },
    {
      q: "Who regulates the Act?",
      a: "Complaints are made to the Ombudsman. The Act assigns its administration to a Minister and the Department of Justice, and the Ombudsman investigates complaints.",
    },
    {
      q: "Is there a time limit for making a complaint?",
      a: "Yes. A complaint must be made within 6 months of the complainant first becoming aware of the matter, unless the Ombudsman allows longer. A complaint about a refusal to amend must be made within 20 working days of the notice.",
    },
    {
      q: "Can I record a phone call with a customer in Tasmania?",
      a: "Section 5 of the Listening Devices Act 1991 prohibits recording a private conversation, even your own, unless all principal parties consent or a limited exception applies. Get consent at the start of the call.",
    },
  ],
  sources: [
    { label: "Personal Information Protection Act 2004 (Tas)", url: "https://www.legislation.tas.gov.au/view/html/inforce/current/act-2004-046" },
    { label: "Listening Devices Act 1991 (Tas)", url: "https://www.legislation.tas.gov.au/view/html/inforce/current/act-1991-021" },
    { label: "Privacy Act 1988, section 6D (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/privacy-law/queensland", "/privacy-law/victoria", "/privacy-act/for", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
