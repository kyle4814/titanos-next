import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "spam-act-for-recruitment-and-hr-emails",
  label: "Recruitment and HR emails",
  title: "Spam Act for Recruiters: Emailing Candidates, Employers",
  metaDescription: "Recruiters email candidates and employers every day. Which messages are commercial under the Spam Act 2003, what consent you need and what to keep on file.",
  h1: "Recruitment and HR emails under the Spam Act: candidates and employers",
  intro: [
    "A recruiter's email is covered by the Spam Act 2003 when it has a commercial purpose and goes to someone who has not consented. Messages that promote your agency's services to an employer are commercial. A message offering a job opening to a candidate can also be commercial where it is part of marketing your recruitment services. Plain administrative messages about an application the person made are a different category.",
    "This page separates the common recruiter messages into what needs consent and what does not, then covers candidate databases, employer business development and record keeping. It is general information, not legal advice, and the Australian Communications and Media Authority (ACMA) is the regulator.",
  ],
  sections: [
    {
      h2: "What makes a recruiter's email commercial",
      body: [
        "Section 6 of the Act treats a message as commercial when its purpose, or one of its purposes, is to offer, advertise or promote goods or services, or the supplier of them. Recruitment is a service. A message that pitches your agency to a hiring manager promotes that service, so it needs the same consent and sender details as any other marketing email.",
        "Messages that give information the person asked for, complete a transaction they began or provide facts about an existing arrangement can fall outside the definition in section 6 or into the factual information rule in clause 2 of Schedule 1. The test turns on purpose, so read the whole email as the recipient would.",
      ],
    },
    {
      h2: "Emailing employers",
      body: [
        "Business development email to employers is business to business email, and the Act has no business exemption. You need express consent, or inferred consent from an existing relationship or from a conspicuously published work address where your message is relevant to the role of the person who holds it.",
        "A head of people and culture whose address appears on a contact page and who has no notice refusing unsolicited messages may be a fair target for a message about recruitment services. A general reception address or a staff member with no hiring duty is not.",
      ],
    },
    {
      h2: "Emailing candidates",
      body: [
        "When a candidate applied to you, or registered on your site and agreed to hear about roles, you have a relationship and consent that can support job alerts connected to that registration. ACMA says inferred consent must be reasonable given the relationship, so alerts should match what the person signed up for.",
        "Sourcing messages sent to people who never contacted you are the risky area. If you found someone's address on a public profile and you email about a vacancy, ask whether you can show the address was conspicuously published, nothing refused unsolicited approaches and the role is relevant to their work. If not, you lack consent.",
      ],
      table: {
        caption: "Common recruiter messages and consent position",
        head: ["Message", "Consent position"],
        rows: [
          ["Reply to a candidate who applied", "Responding to their request"],
          ["Job alert to a registered candidate", "Express or inferred consent from sign up"],
          ["Pitch to a hiring manager from a contact page", "Possible inferred consent if relevant"],
          ["Cold sourcing email using a purchased list", "No consent, you remain responsible"],
          ["Interview confirmation to an applicant", "Transactional, still identify sender"],
        ],
      },
    },
    {
      h2: "Databases, agencies and HR teams",
      body: [
        "Recruiters often hold large candidate databases built over many years. Consent that suited the original sign up may not cover current marketing, and the older the record, the harder it is to defend. ACMA expects you to be able to show how and when each address came to you.",
        "In house HR teams that send internal staff communications are usually not marketing, but a message promoting an external provider or a paid benefit from a supplier can be. An agency that sends on your behalf must identify you, and you stay responsible for the consent behind each address.",
      ],
    },
    {
      h2: "Sender details and opt out",
      body: [
        "Any commercial recruiter email must carry accurate sender information, including the business name and a way to reach it, and a functional unsubscribe facility that you action within five working days. Keep one suppression list across all consultants so an opt out in one inbox reaches every team.",
        "If a person tells you they do not want to hear from your agency, stop. A fresh campaign by a different consultant to the same address a month later is the pattern that generates complaints to ACMA.",
      ],
    },
  ],
  checklistHeading: "Recruiter compliance steps",
  checklist: [
    "Split your sending into employer marketing, candidate alerts and administrative messages.",
    "For each list, record how the address was collected and when.",
    "Use a registration form with clear wording for candidate alerts and keep the sign up record.",
    "Limit employer outreach to relevant roles at addresses that are openly published.",
    "Do not buy lists for sourcing or business development.",
    "Include your business name, contact details and a working unsubscribe in commercial emails.",
    "Share one suppression list across every consultant and tool.",
    "Review old candidate records and stop marketing to those you cannot support.",
    "Ask any outside sender to show consent evidence for the addresses they use.",
  ],
  faqs: [
    { q: "Is a job advertisement email to a candidate spam?", a: "It depends on consent and purpose. If the person registered for alerts, it is likely within their consent. A cold message to someone who never contacted you needs another basis for consent." },
    { q: "Do I need an unsubscribe in an interview confirmation?", a: "A purely administrative message about an application the person made is usually not commercial. If it also promotes your services, treat it as commercial." },
    { q: "Can I email candidates I found on a public profile?", a: "Only if you can show the address was conspicuously published, nothing refused unsolicited messages and the role is relevant to the person's work. Keep the evidence." },
    { q: "Who is liable when my agency sends for me?", a: "Both can be. The Act addresses a person who sends or causes a message to be sent, so a business that instructs an agency stays responsible for consent." },
  ],
  sources: [
    { label: "Spam Act 2003, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
    { label: "OAIC, small business and the Privacy Act", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/spam-act", "/spam-act/express-vs-inferred-consent", "/spam-act/business-to-business-email-and-the-spam-act", "/spam-act/purchased-lists-and-address-harvesting", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
