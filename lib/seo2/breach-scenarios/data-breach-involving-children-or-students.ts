import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "data-breach-involving-children-or-students",
  label: "Breach involving children or students",
  title: "Data Breach Involving Children or Students: Who to Tell",
  metaDescription: "A school, childcare centre or tutoring business lost student records. How serious harm applies to children, which regulator covers you and who to tell.",
  h1: "A data breach involving children or students: how to assess it and who to tell",
  intro: [
    "When the people in a breached record set are children, the same legal test applies, but the weights shift. The Privacy Act asks whether a reasonable person would conclude the breach is likely to cause serious harm, and for a child that analysis starts with a longer list of things that can go wrong: contact with strangers, identity misuse that goes unnoticed for years, exposure of a child's location or custody arrangements, and the sensitivity of learning, behaviour and health records.",
    "This page is written for schools, childcare centres, tutoring and sports businesses and the vendors that supply them. It covers which regulator and which law apply to your kind of organisation, how to assess harm to children, and who needs to hear about the incident beyond the regulator.",
  ],
  sections: [
    {
      h2: "Which law and which regulator applies",
      body: [
        "The Commonwealth Privacy Act applies to private sector organisations that are not small business operators, and to Commonwealth agencies. A small business operator is one with annual turnover of AU$3 million or less (section 6D), with exceptions such as providers of a health service that hold health information. Many independent schools and larger childcare providers exceed that turnover, but a small tutoring or music business may not, so check your own numbers.",
        "Government schools and public childcare services usually fall under their state or territory privacy law, not the Commonwealth Act. Those laws and their regulators differ. Queensland, for example, has had a mandatory data breach notification scheme in the Information Privacy Act 2009 since 1 July 2025 for agencies other than local councils, according to the Queensland Office of the Information Commissioner. If you are unsure which law covers you, ask the education department or the state privacy commissioner before you decide that nothing applies.",
      ],
    },
    {
      h2: "Why children raise the weight of harm",
      body: [
        "Section 26WG lists the factors a reasonable person weighs, including the kind and sensitivity of the information, whether it was protected, who obtained it and the nature of the harm. Information about children often has several of the high-weight features at once: full name, date of birth and address together, photographs, medical and allergy notes, behaviour and counselling records, and details of who may collect the child.",
        "The OAIC has said that where information primarily relates to individuals known to be vulnerable, the risk of serious harm may be higher. Children are a clear example. Identity details of a child are also attractive to fraudsters because nobody checks that child's credit file for years. Treat a leaked list of names with dates of birth as more serious than the same list for adults.",
      ],
      table: {
        caption: "Examples of student and child data and how heavily they weigh",
        head: ["Information", "Why it matters", "Weight"],
        rows: [
          ["Name, date of birth, home address", "Enough to build a false identity or locate a child", "High"],
          ["Custody, protection order or collection authority details", "Can reveal where a child is or who may approach them", "Very high"],
          ["Health, allergy, disability or counselling notes", "Sensitive information, risk of stigma and discrimination", "Very high"],
          ["Class lists with first names only", "Limited alone, but can combine with other data", "Lower"],
          ["Photographs with names", "Identification and safety concerns", "Medium to high"],
        ],
      },
    },
    {
      h2: "Who to tell, beyond the regulator",
      body: [
        "If the breach is an eligible data breach under the Commonwealth Act, section 26WK requires a statement with your identity, a description, the kinds of information and recommended steps, which goes to the Commissioner. Section 26WL requires you to notify the individuals concerned as soon as practicable. The Act does not set an age rule for children in the sections that govern notification, so a school or centre has to decide how to reach them. In practice this means writing to the parent or guardian on record and, for older students, considering whether the student should be told directly. Record why you chose the approach.",
        "Think about who else needs to know early. Your governing body, owner or school board will expect to hear. If the information could put a child at physical risk, such as a custody or safety arrangement, tell the people responsible for that arrangement and consider the police. Your insurer may need notice under your policy. If the incident involved a supplier, such as a learning platform or a childcare app, tell the supplier and ask for its records, as our page on supplier breaches explains.",
      ],
    },
    {
      h2: "Online services and the Children's Online Privacy Code",
      body: [
        "The Privacy Act also requires the Commissioner to develop a Children's Online Privacy Code. Under section 26GC, the code binds providers of social media services, relevant electronic services and designated internet services that are likely to be accessed by children, unless they provide a health service, and any other entity the code specifies. If your business runs an app or platform that children use, check the code's progress and whether it names you.",
        "That code is about how the Australian Privacy Principles are applied to children online. It does not replace the notification scheme, and a breach at such a service is still assessed under Part IIIC.",
      ],
    },
    {
      h2: "Communicating with families",
      body: [
        "Families want to know what was exposed about their child, what you have done and what they should watch for. Write in plain words, avoid blaming a staff member and give a named contact. Offer practical steps, such as watching for unusual contact, reviewing the child's online accounts and asking the school to flag unusual requests for the child's records. Do not promise that nothing will happen.",
      ],
    },
  ],
  checklistHeading: "Student and child data breach checklist",
  checklist: [
    "Contain the breach and preserve logs and copies of what was exposed.",
    "Identify every child, student and family whose information was involved.",
    "Classify the data: identity, contact, health, behaviour, custody and photographs.",
    "Decide which privacy law and regulator applies to your kind of organisation.",
    "Apply the section 26WG factors and note the heightened weight for children.",
    "Flag any record that could reveal a child's location or a protection arrangement.",
    "Notify the regulator and the people concerned if the breach is eligible.",
    "Tell your board or owner, your insurer and any supplier involved.",
    "Prepare a plain-language family notice and a single contact point.",
    "Review retention so you no longer hold records of former students you do not need.",
  ],
  faqs: [
    { q: "Do I notify the parent or the child?", a: "The Act speaks of notifying the individuals concerned and does not set a separate age rule in the notification sections. Most schools write to the parent or guardian on record and consider older students directly. Record the reasoning." },
    { q: "Does the small business exemption cover a small tutoring business?", a: "It can, if annual turnover is AU$3 million or less and no exception applies, such as providing a health service and holding health information. Check before relying on it and consider acting as if the Act applies." },
    { q: "Is a government school covered by the Commonwealth Privacy Act?", a: "Usually not. State and territory government schools are generally covered by state or territory privacy law, which has its own notification rules and regulator." },
    { q: "Is a class list with names only a notifiable breach?", a: "Not usually on its own, because the information is limited. It becomes more serious when combined with dates of birth, addresses, photographs or health details." },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 26GC, 26WE to 26WL", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Queensland Office of the Information Commissioner, mandatory data breach notification", url: "https://www.oic.qld.gov.au/guidelines/for-government/guidelines-privacy-principles/privacy-compliance/mandatory-notification-of-data-breaches" },
    { label: "OAIC, Part 4: Notifiable Data Breach scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response/part-4-notifiable-data-breach-ndb-scheme" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/privacy-act/for/childcare-centres", "/privacy-reform/childrens-online-privacy-code", "/privacy-law/state-vs-federal-privacy-law", "/data-breach/supplier-or-cloud-provider-breach"],
  updated: "2026-12-01",
};

export default entry;
