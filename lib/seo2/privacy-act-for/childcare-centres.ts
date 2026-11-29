import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "childcare-centres",
  label: "Childcare centres",
  title: "Privacy Act for Childcare Centres in Australia",
  metaDescription: "Childcare centres collect health, family and image data about children. See when the Privacy Act applies, what the National Regulations require and what to do.",
  h1: "The Privacy Act for childcare centres",
  intro: [
    "A childcare centre has two sets of privacy duties, and only one of them depends on turnover. The Education and Care Services National Regulations bind every approved provider on confidentiality, records and images of children. The Privacy Act 1988 applies as well once you are over AU$3 million in annual turnover or meet one of the other tests in section 6D.",
    "This page explains how to tell which applies to you, what a centre actually collects about children and families, and the practical steps that cover both sets of rules.",
  ],
  sections: [
    {
      h2: "Are you covered by the Privacy Act?",
      body: [
        "Section 6D treats a business as small when its annual turnover for the previous financial year is AU$3 million or less. A small business operator is outside the Act unless it meets an exception. Several matter to childcare. A body corporate related to another body corporate that is not a small business is not a small business operator, which catches centres inside a group. A provider that discloses personal information about someone for a benefit, service or advantage is caught as well, as is one that is a contracted service provider for a Commonwealth contract.",
        "Section 6D(4)(b) also captures a business that provides a health service and holds health information. Whether a particular centre does so depends on its activities, because section 6FB looks at whether an activity is intended or claimed to assess, maintain or improve health. Centres that administer medication or manage an anaphylaxis plan should get advice rather than assume. If you want certainty, section 6EA lets a small operator choose to be treated as an organisation by notifying the OAIC.",
      ],
    },
    {
      h2: "What the National Regulations already require",
      body: [
        "Whatever the Privacy Act position, regulation 181 requires the approved provider to ensure information kept in a record under the Regulations is not divulged except in listed cases: as needed for the child's education, care or medical treatment, to a parent under regulation 177, to the regulator, as the law requires, or with the written consent of the person who gave it. The penalty for a breach is AU$6,600.",
        "Regulation 168 requires a policy on the safe use of digital technologies and online environments, covering the taking, use, storage and destruction of images and videos of children, parent authorisation for them, any optical surveillance such as CCTV, and the use of service-issued devices. Regulation 183 then sets storage periods: records of an incident, illness, injury or trauma suffered by a child are kept until the child turns 25, a death-related record for 7 years after the death, and most other child records for 3 years after the child's last day.",
      ],
    },
    {
      h2: "What a centre holds about a child and the family",
      body: [
        "Regulation 162 prescribes health details in the enrolment record, so health information is built into your forms.",
      ],
      bullets: [
        "Enrolment records with the child's name, date of birth and address, parent and emergency contacts and authorised nominees.",
        "Medical practitioner details, Medicare number, medical conditions, allergies and anaphylaxis or other medical management plans.",
        "Court orders and parenting arrangements that limit who may collect a child.",
        "Daily records of attendance, sleep, meals, toileting and incidents, plus educational documentation with photos.",
        "Family financial and Child Care Subsidy details, and staff records including Working with Children Check numbers.",
      ],
    },
    {
      h2: "Photos, apps and parent portals",
      body: [
        "The daily-sharing app is where most centre privacy risk now sits. A photo of a group can show another family's child, and a profile photo can be saved and shared outside the centre. Parent authorisation under your regulation 168 policy should say what may be photographed, which platforms hold the images and how long they stay.",
        "If an app supplier stores data overseas, APP 8 makes you responsible for steps to see the recipient protects it, once the Privacy Act applies to you. Section 26GC of the Act also requires the OAIC to develop a Children's Online Privacy Code, aimed mainly at online services likely to be accessed by children. A centre's own website is unlikely to be the target, but a children's learning app you supply may be.",
      ],
    },
    {
      h2: "If something goes wrong",
      body: [
        "A misdirected email with a child's medical plan, a lost tablet or a hacked parent portal is a data breach in plain terms. Where the Privacy Act applies to you, Part IIIC asks you to assess a suspected eligible data breach within 30 days and notify the OAIC and affected people if it is likely to cause serious harm. The Act lists the vulnerability of the individual, and whether the person is a child, among the matters a court weighs when judging seriousness under section 13G, so treat children's data as high sensitivity either way.",
        "Whatever your turnover, the statutory tort in Schedule 2 allows an individual to sue another person for a serious, intentional or reckless intrusion or misuse of information. A staff member sharing a child's photo to social media is the type of case a centre should plan for.",
      ],
    },
  ],
  checklistHeading: "Childcare centre privacy checklist",
  checklist: [
    "Work out whether the Privacy Act applies, checking turnover, related bodies corporate, any Commonwealth contract and your health-related activities.",
    "Write or update the regulation 168 digital technologies policy so it covers photos, video, CCTV, service devices and parent authorisation.",
    "Store enrolment, medical and incident records in a locked cabinet or a login-protected system, never loose on a bench or a shared tablet.",
    "Limit access by role: educators see the children in their room, and only the director sees court orders and incident files in full.",
    "Check the parent authorisation form states what images are used for, where they are stored and how a family withdraws consent.",
    "Switch off automatic photo backup on personal phones, and keep staff images on service devices only.",
    "Check each app and software supplier's data location and what they do with children's information.",
    "Match retention to regulation 183: 25 years for incident records, 7 years after a death, and 3 years for other child records.",
    "Write a short breach plan so any educator knows who to tell within the hour.",
    "Brief new staff and casuals on confidentiality before their first shift, and refresh it each year.",
  ],
  faqs: [
    {
      q: "Does a small childcare centre need a privacy policy?",
      a: "If the Privacy Act applies to you, APP 1 requires one. Even where it does not, a clear policy supports the confidentiality duty in regulation 181 and gives parents a straight answer about their child's information.",
    },
    {
      q: "Can educators post photos of children on the centre's social media?",
      a: "Only as your regulation 168 policy and the parent's authorisation allow. Keep authorisations specific to the platform and purpose, and remove an image when a parent withdraws consent.",
    },
    {
      q: "How long do we keep a child's records after they leave?",
      a: "Most child records are kept for 3 years after the child's last day, an incident or injury record until the child is 25, and a death-related record for 7 years after the death, under regulation 183. Your state law may add more.",
    },
    {
      q: "Can we tell a parent what happened to another family's child?",
      a: "No. Regulation 181 limits disclosure of a child's record to listed cases, so describe your own response and what you did for their child, and leave the other family's details out.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6EA, 6FB, 13G and Part IIIC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Education and Care Services National Regulations, regulations 162, 168, 177, 181 and 183 (Queensland legislation)", url: "https://www.legislation.qld.gov.au/view/whole/pdf/inforce/2026-08-12/sl-2011-ecsnr/lh" },
    { label: "Privacy and Other Legislation Amendment Act 2024, section 26GC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "ACECQA: Australian Children's Education and Care Quality Authority", url: "https://www.acecqa.gov.au/" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
  related: ["/privacy-act", "/privacy-act/for/ndis-providers", "/privacy-act/for/gyms-and-fitness-studios", "/privacy-law", "/free-audit", "/privacy-care"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
