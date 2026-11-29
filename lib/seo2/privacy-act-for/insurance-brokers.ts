import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "insurance-brokers",
  label: "Insurance brokers",
  title: "Privacy Act for Insurance Brokers in Australia",
  metaDescription: "Insurance brokers collect health, claims and criminal history details and often send them overseas. See how the Privacy Act, APP 8 and ASIC licensing apply.",
  h1: "The Privacy Act for insurance brokers",
  intro: [
    "An insurance broker's file holds more than a policy number. A proposal can carry claims history, health conditions, criminal record, business finances, staff lists and photos of premises, and placing the risk often means sending it to an underwriter in another country. The Privacy Act cares about two of those facts above the rest: some of the data is sensitive, and some of it leaves Australia.",
    "This page covers when a small broking business is inside the Act, how to treat sensitive proposal data, what APP 8 requires when you place a risk with an overseas underwriter, how group and workers compensation work brings in other people's employee data, and a short checklist.",
  ],
  sections: [
    {
      h2: "Is a small broker covered?",
      body: [
        "Section 6D exempts a small business operator, meaning a business with turnover of AU$3 million or less in the previous financial year, from the Australian Privacy Principles. A broker is not exempt if it is related to a body corporate that is not small (section 6D(9)), if it opts in under section 6EA, or if it falls within one of the activity tests in section 6D(4).",
        "The activity test most relevant to a broker is paragraph (c), which removes the exemption from a business that discloses personal information about another individual to anyone else for a benefit, service or advantage. Sending a client's details to an insurer in exchange for commission may fall within that wording, and section 6D(7)(a) saves a disclosure made with the individual's consent. Whether commission counts is a question for your own adviser. The practical answer is to obtain clear consent on every proposal and treat yourself as bound.",
      ],
    },
    {
      h2: "Sensitive information on proposal forms",
      body: [
        "Section 6 defines sensitive information to include health information and criminal record. Both turn up on proposals for life, income protection, professional indemnity and some commercial covers. APP 3.3 allows you to collect sensitive information only with the individual's consent (or under an exception in APP 3.4), and only where it is reasonably necessary for your functions.",
        "Consent works best when the proposal form says plainly what will be collected, who will receive it, and that it may be sent overseas. APP 5.1 asks for notification of those matters at or before collection. A broker should not hold health detail on a client's director or employee that the insurer did not ask for.",
      ],
    },
    {
      h2: "Overseas underwriters and APP 8",
      body: [
        "Placing a risk with an underwriter or reinsurer outside Australia is a cross-border disclosure. APP 8.1 requires an APP entity to take reasonable steps to ensure the overseas recipient does not breach the APPs. Section 16C then treats the recipient's breach as the broker's own, and section 26WC treats information held by that recipient as held by the broker when assessing a data breach.",
        "APP 8.2 offers ways through: a reasonable belief that the recipient is subject to a substantially similar law with enforcement mechanisms, or the individual's informed consent after being told that APP 8.1 will not apply. Keep a file note of which route you relied on for each placement.",
      ],
    },
    {
      h2: "Group schemes, workers compensation and other people's staff",
      body: [
        "A broker that arranges workers compensation, group life or salary continuance cover receives staff lists with dates of birth, salaries and sometimes medical detail. Section 7B(3) exempts the employer's own handling of its employee records. That protection belongs to your client. You hold the data as a service provider, so protect it as client information and limit it to what the insurer needs.",
        "Claims files carry injury descriptions, medical reports and sometimes details of other people involved. APP 6.1 stops you using or disclosing that information for a different purpose unless an exception applies, so a claims file should not be used to cross-sell.",
      ],
    },
    {
      h2: "Licensing, dispute resolution and automated tools",
      body: [
        "A broker giving advice on general insurance usually needs an Australian financial services licence under section 911A of the Corporations Act. Section 912A(1)(g) requires a licensee providing services to retail clients to have a dispute resolution system, and 912A(1)(h) requires adequate risk management systems, which should cover how you protect client data.",
        "From 10 December 2026, an APP entity must describe in its privacy policy decisions that a computer program makes, or substantially and directly helps make, that could reasonably be expected to significantly affect an individual's rights or interests. An online quote engine that auto-declines or prices by an algorithm is worth reviewing. Our [automated decision-making page](/privacy-reform/automated-decision-making-transparency) explains the rule.",
      ],
    },
  ],
  checklistHeading: "Insurance broker privacy checklist",
  checklist: [
    "Add clear consent wording to proposal forms covering sensitive information, insurer disclosure, commission and overseas placement.",
    "Mark every file that holds health or criminal record data and restrict access to the people who need it.",
    "For each overseas underwriter, record whether you rely on APP 8.2(a) or on informed consent.",
    "Keep staff lists and medical reports for group schemes out of general email and shared folders.",
    "Send proposals, reports and claims papers through insurer portals or encrypted channels.",
    "Separate claims files from marketing lists, and never use claims detail to pitch other products.",
    "Verify any change of bank details on a premium refund or claim payment by phone before paying.",
    "Set a retention period for closed policies and claims, and review it against any insurer or legal requirement.",
    "Prepare a one-page incident plan that covers the 30-day assessment and notice to affected clients.",
    "Review any quote or eligibility tool for automated decisions before 10 December 2026.",
  ],
  faqs: [
    {
      q: "Can a small insurance broker rely on the AU$3 million exemption?",
      a: "Sometimes, but commission arrangements, related entities and opt-in can remove it. Because the information is often sensitive, most brokers are safer treating the APPs as applying.",
    },
    {
      q: "Do I need consent to send a client's details to an underwriter?",
      a: "For sensitive information, yes, unless an exception applies. For other personal information, tell the client at or before collection who receives it, and get consent for any disclosure that earns you commission.",
    },
    {
      q: "What if the underwriter is in London?",
      a: "APP 8.1 applies. Take reasonable steps to ensure the recipient protects the data, or rely on an APP 8.2 exception, and record which. If the recipient mishandles it, section 16C can treat that as your breach.",
    },
    {
      q: "Is a lost laptop an eligible data breach?",
      a: "It can be. If personal information is lost where unauthorised access is likely and a reasonable person would expect serious harm, section 26WE makes it an eligible data breach. Health and claims detail raise that risk.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6, 6D, 6EA, 7B, 16C, 26WC, 26WE and APPs 3, 5, 6 and 8 (legislation.gov.au)", url: ACT },
    { label: "Corporations Act 2001, sections 911A and 912A (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A00818/latest/text" },
    { label: "Privacy and Other Legislation Amendment Act 2024, Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "ASIC: financial services regulatory resources", url: "https://asic.gov.au/regulatory-resources/financial-services/" },
    { label: "OAIC: APP guidelines, chapter 8 cross-border disclosure", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-8-app-8-cross-border-disclosure-of-personal-information" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/privacy-act", "/privacy-act/for/financial-advisers", "/privacy-reform/automated-decision-making-transparency", "/compare/small-business-exemption-vs-app-entity", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
