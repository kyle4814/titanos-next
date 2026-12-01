import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "cyber-insurance-and-essential-eight-alignment",
  label: "Insurance and Essential Eight",
  title: "Cyber Insurance Questions and the Essential Eight",
  metaDescription: "How common cyber insurance proposal questions line up with the ASD Essential Eight, so one body of evidence can answer both the insurer and your own review.",
  h1: "How cyber insurance questions map to the Essential Eight",
  intro: [
    "Proposal forms ask about backups, patching, multi-factor authentication and administrator accounts, and most small businesses answer them from memory. The Australian Signals Directorate's Essential Eight names the same areas and gives a way to check each one. Lining the two up means you gather evidence once and use it twice.",
    "Insurers write their own forms and are not bound to the Essential Eight, so this is a mapping to help you prepare, not a statement of what any insurer requires. TITANOS does not sell insurance or give financial product advice, and this is general information, not insurance or legal advice.",
  ],
  sections: [
    {
      h2: "The eight strategies in plain terms",
      body: [
        "The Essential Eight is a set of eight mitigation strategies from the Australian Signals Directorate (ASD). They are application control, patching applications, configuring Microsoft Office macro settings, user application hardening, restricting administrative privileges, patching operating systems, multi-factor authentication and regular backups. ASD describes maturity levels from zero to three for each.",
        "None of this is a certification. It is a way of describing how far a control has been taken, which is useful because a form asks yes or no while the real position is usually partial.",
      ],
    },
    {
      h2: "Where the forms and the controls meet",
      body: [
        "Questions about MFA map to the multi-factor authentication strategy. Questions about backups, including whether copies are offline or immutable and whether you have tested a restore, map to regular backups. Patching questions, often phrased as whether critical updates are applied within a stated number of days, map to both patching strategies. Questions about who has administrator rights map to restricting administrative privileges.",
        "Some strategies are asked about less directly. Application control and user application hardening may appear as questions about endpoint protection or about blocking untrusted software. Macro settings may appear in a question about email attachments. Our controls library has a page for each, starting with the [multi-factor authentication control](/essential-eight/controls/multi-factor-authentication) and [regular backups](/essential-eight/controls/regular-backups-essential-eight).",
      ],
    },
    {
      h2: "Questions the Essential Eight does not answer",
      body: [
        "Forms also ask things outside the eight. Common examples are whether you have an incident response plan, whether staff complete security awareness training, how you vet suppliers, how you handle payment change requests and what personal information you hold. These need their own evidence. Pages on the [incident response plan requirement](/cyber-insurance/incident-response-plan-requirement) and the [training requirement](/cyber-insurance/staff-security-awareness-training-requirement) cover two of them.",
        "Treat the eight as the technical core of your answers and the rest as process evidence.",
      ],
    },
    {
      h2: "Using maturity levels honestly",
      body: [
        "A form that asks whether you patch within 48 hours is asking about a specific behaviour, and your maturity level may not match its wording. Answer the question as written, using the evidence you hold. If your practice is better than the form's wording in one respect and worse in another, say so in a note or through your broker instead of picking the closest box.",
        "Self-assessment is a fair start, but it is easy to rate yourself generously. The ASD maturity model describes what each level looks like, and an independent look at your evidence tends to give a more reliable rating than your own. Our page on [how ASD assesses Essential Eight evidence](/essential-eight/controls/how-asd-assesses-essential-eight-evidence) shows what a reviewer expects to see.",
      ],
    },
    {
      h2: "Build one evidence folder",
      body: [
        "Keep one folder with dated exports and screenshots for each strategy: the MFA enrolment report, the patch status report, a backup restore record and the list of administrator accounts. Date it, name who checked it and refresh it before renewal. The same folder supports an insurer's questions, a client's supplier questionnaire and your own review.",
      ],
    },
  ],
  checklistHeading: "Align your answers to the Essential Eight",
  checklist: [
    "Read each proposal question and note which Essential Eight strategy it touches.",
    "Export the MFA enrolment report for email, remote access and administrators.",
    "Record the patch status of operating systems and key applications.",
    "List every account with administrator rights and remove any that are not needed.",
    "Run a restore from backup and note the date, the data and the time it took.",
    "Check how macros and untrusted software are handled on staff devices.",
    "Write down your current maturity level for each strategy with the reason.",
    "Mark any answer that differs from the form's wording and tell your broker.",
    "Store all evidence in one dated folder.",
    "Review the folder before each renewal.",
  ],
  faqs: [
    { q: "Do insurers require Essential Eight maturity level one?", a: "Not as a rule. Insurers set their own conditions, and some refer to controls that overlap with the Essential Eight. Read the specific questions on your form and ask your broker which are conditions of cover." },
    { q: "Is the Essential Eight mandatory for private businesses?", a: "No. ASD publishes it as guidance, and it is mandated for some government entities under other frameworks. Private businesses use it voluntarily, or because a client or insurer finds it a convenient benchmark." },
    { q: "Can I use an Essential Eight assessment as proof for an insurer?", a: "It can support your answers, particularly if it is dated and independent, but an insurer decides what it accepts. Offer it through your broker and keep the underlying evidence as well." },
    { q: "Which strategy should a small business do first?", a: "Many start with MFA and backups because they are low cost and address common ways small businesses are harmed. Your own risks and form questions should set the order." },
  ],
  sources: [
    { label: "ASD, Essential Eight", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD, Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD, small business cyber security handbook", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook" },
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
  ],
  related: ["/cyber-insurance", "/essential-eight", "/essential-eight/controls/maturity-level-one-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
