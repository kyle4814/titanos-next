import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "nsw-workplace-surveillance-act",
  label: "NSW Workplace Surveillance Act",
  title: "NSW Workplace Surveillance Act 2005 for Employers",
  metaDescription: "What the NSW Workplace Surveillance Act 2005 requires of a private employer: written notice, visible cameras, covert limits, banned areas and a checklist.",
  h1: "The NSW Workplace Surveillance Act 2005: what a private employer must do",
  intro: [
    "Yes, the Workplace Surveillance Act 2005 (NSW) binds private employers. Unlike the state's public sector privacy Acts, it applies to any employer in New South Wales that watches employees at work by camera, by computer or by tracking. A small cafe with a till camera, a trades business with vehicle trackers and an office that monitors email are all inside it.",
    "The Act is about notice and limits, not about how long you keep footage. This page sets out the three kinds of surveillance it covers, the notice rules, the places where watching is banned, and the steps to get compliant. It is general information, not legal advice, so check the current Act before you act.",
  ],
  sections: [
    {
      h2: "Three kinds of surveillance, one notice regime",
      body: [
        "The Act regulates camera surveillance (a device that records visual images), computer surveillance (monitoring the use of a computer, including email and internet access) and tracking surveillance (a device that records a person's or object's location, such as a GPS unit in a work vehicle or a badge). Each needs notice to employees, with extra rules for each kind.",
        "It applies to surveillance of an employee while at work for the employer, and the definition of work reaches work done at other places, such as a customer's site or a home office. It does not stop you from running CCTV for security; it controls how you tell staff and where the cameras may point.",
      ],
    },
    {
      h2: "Notice: what must be said, and how early",
      body: [
        "An employer must give each employee written notice at least 14 days before surveillance starts. A new employee must be told before they start work. The notice has to say which kind of surveillance will be carried out, how it will be carried out, when it will start, whether it is continuous or intermittent, and whether it is for a specified period or ongoing.",
        "Cameras must be clearly visible, and signs telling people they may be under surveillance must be at each entrance to the place the cameras cover. A tracking device must be clearly visible on the vehicle or object. For computer surveillance, the employer must have a policy and tell employees about it in a way they can reasonably be expected to see. An employee may agree to a shorter notice in writing.",
      ],
    },
    {
      h2: "Where surveillance is banned",
      body: [
        "Surveillance is not allowed in change rooms, toilets, shower or bathing facilities. It is also restricted when the employee is not at work, except computer surveillance of work equipment the employer provides.",
        "An employer must not block an employee's email or internet access unless the block follows a notified policy, and must not block email merely because it comes from a union or contains a mention of industrial matters. Spam and content that could cause damage are handled by the policy.",
      ],
    },
    {
      h2: "Covert surveillance needs a magistrate",
      body: [
        "Hidden cameras or secret monitoring are allowed only under a covert surveillance authority issued by a magistrate, and only to find out whether an employee is involved in unlawful activity at work. The application sets out the grounds, and the authority is time limited. Surveillance without notice or authority is an offence, so a suspicion of theft is not a reason to skip the process.",
      ],
    },
    {
      h2: "Who enforces it, and how it fits with privacy law",
      body: [
        "The Act creates offences dealt with through the courts rather than complaints to a privacy commissioner. It sits beside the federal Privacy Act, which can apply to what you do with the footage if you are a covered business, and beside the Surveillance Devices Act 2007 (NSW), which governs recording conversations. Employee records are generally exempt from the federal Act for a covered employer, but the surveillance itself is not exempt from this Act.",
      ],
    },
  ],
  checklistHeading: "NSW workplace surveillance checklist",
  checklist: [
    "List every camera, tracker and monitoring tool in use, with where it points and who can see the output.",
    "Write a short surveillance policy that names each kind used and the reason for it.",
    "Give each current employee written notice with the required details at least 14 days before a new system starts.",
    "Add the notice to the onboarding pack so a new employee receives it before their first shift.",
    "Place clear signs at each entrance to a camera area and keep the cameras themselves visible.",
    "Mark vehicles and equipment that carry a tracking device.",
    "Confirm no camera covers a change room, toilet, shower or bathing area.",
    "Check email and internet blocking rules against your policy, and keep a record of what is blocked.",
    "Treat covert monitoring as off limits unless a magistrate has issued an authority.",
    "Decide how long footage is kept and who may view it, then review the list each year.",
  ],
  faqs: [
    {
      q: "Does the Act apply to a very small business?",
      a: "Yes. It applies to employers in New South Wales regardless of turnover, because it is a workplace law and not part of the federal privacy small business exemption.",
    },
    {
      q: "Can I install a camera without telling staff?",
      a: "Not in the ordinary case. You need 14 days written notice and visible cameras with signs. Hidden surveillance requires a covert surveillance authority from a magistrate.",
    },
    {
      q: "Does the Act cover recording audio?",
      a: "Camera surveillance under this Act concerns images. Recording a private conversation is handled by the Surveillance Devices Act 2007 (NSW), so check that Act before adding audio.",
    },
    {
      q: "Who do I contact if I think a breach has happened?",
      a: "The Act creates offences, so enforcement is through the courts. An employee can also seek advice from a community legal centre or a union. Check the current Act for the penalties.",
    },
  ],
  sources: [
    { label: "Workplace Surveillance Act 2005 (NSW), NSW Legislation", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2005-047" },
    { label: "Surveillance Devices Act 2007 (NSW), NSW Legislation", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2007-064" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-law/new-south-wales", "/privacy-law/state-vs-federal-privacy-law", "/privacy-act", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
