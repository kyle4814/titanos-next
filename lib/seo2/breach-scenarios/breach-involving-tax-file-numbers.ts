import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "breach-involving-tax-file-numbers",
  label: "Breach involving tax file numbers",
  title: "Data Breach Involving Tax File Numbers: What to Do",
  metaDescription: "A breach that exposes tax file numbers is covered by the Privacy Act and the TFN Rule. What to assess, who to tell, and what the affected people can do.",
  h1: "A data breach involving tax file numbers: what to do",
  intro: [
    "If tax file numbers (TFNs) were exposed, treat the incident as high priority from the first hour. A TFN is not secret in the way a password is, but it is a key to a person's tax and super records, and the Privacy Act and the Privacy (Tax File Number) Rule 2015 both bear on how you handle the information.",
    "This page covers the assessment, the notification question and the practical steps for the people affected. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "Why TFNs weigh heavily in the assessment",
      body: [
        "When you apply the serious harm test, the kind of information is a core factor. A TFN is often held alongside full name, date of birth and address, which together are what a fraudster needs to attempt a false tax return, redirect a refund or open accounts in someone else's name. That combination makes harm more likely than for names and phone numbers alone.",
        "Record in your assessment where the TFNs were stored, whether they were encrypted, who had access and whether they were paired with other identity details.",
      ],
    },
    {
      h2: "The Privacy Act and the TFN Rule",
      body: [
        "The Privacy (Tax File Number) Rule 2015, made under the Privacy Act, sets binding standards for anyone who holds TFN information, and it applies whatever the size of the business. Among other things it requires reasonable security safeguards and limits how TFNs may be collected, used and disclosed. See [our page on how TFNs differ from other personal information](/questions/is-a-tax-file-number-different-from-other-personal-information).",
        "Part IIIC of the Privacy Act applies the notifiable data breaches scheme to file number recipients in relation to TFN information. Check the Act for the exact scope in your case, because the turnover exemption for small business does not remove this obligation.",
      ],
    },
    {
      h2: "Notifying the OAIC and the people affected",
      body: [
        "If you conclude that a reasonable person would find serious harm likely, you must lodge a statement with the OAIC and notify the affected individuals. Our guide to [lodging with the OAIC](/data-breach/notifying-the-oaic-step-by-step) covers the form, and the [wording page](/data-breach/notifying-affected-individuals-sample-wording) covers the notice.",
        "In the notice, tell people that their TFN was involved and recommend that they contact the Australian Taxation Office (ATO). The ATO is the body that can put extra protections on a person's record and check for suspicious activity, and it asks people to contact it where a TFN may have been compromised.",
      ],
    },
    {
      h2: "What affected people can do",
      body: [
        "The recommendations should be specific. People can contact the ATO through its published contact channels to report the exposure, check their myGov and ATO online records for activity they do not recognise and keep their contact details on the ATO record current. They can also ask the credit reporting bodies for a ban on their credit file, which stops new credit being granted for a period, and can use IDCARE for free support.",
        "They should be wary of unsolicited calls or messages claiming to be from the ATO that follow the breach. Scammers use breach news as cover.",
      ],
    },
    {
      h2: "Fixing the cause",
      body: [
        "Review why you held the TFNs in the first place. The Rule limits collection to what is needed for lawful purposes such as payroll and super, so delete copies you no longer need, restrict access to the few people who do, and keep TFNs out of email attachments and shared drives.",
      ],
    },
  ],
  checklistHeading: "TFN breach checklist",
  checklist: [
    "Contain the exposure and preserve logs before anything is deleted.",
    "Identify every system, file and mailbox that held TFNs.",
    "Count the people whose TFNs were involved and note what else sat beside each number.",
    "Record how the TFNs were protected and who obtained them.",
    "Apply the serious harm test and document the conclusion.",
    "Lodge the OAIC statement if the breach is eligible.",
    "Tell each person that their TFN was involved and recommend they contact the ATO.",
    "Mention credit bans and IDCARE support in the notice.",
    "Delete TFNs you no longer need and restrict access to the rest.",
    "Update your register and training so staff stop emailing TFNs.",
  ],
  faqs: [
    { q: "Is a TFN handled differently from other personal information?", a: "Yes. TFN information is subject to its own Rule as well as the Privacy Act, so it needs particular care." },
    { q: "Does the small business exemption cover TFN information?", a: "No. The TFN Rule applies to anyone who holds TFN information, and the notifiable data breaches scheme applies to file number recipients for that information." },
    { q: "Should I report the breach to the ATO myself?", a: "The ATO tells individuals to contact it, and you should encourage that in your notice. Check the ATO's current guidance for businesses on reporting a compromise." },
    { q: "Can staff TFN declarations stay in the payroll folder?", a: "Only if access is tightly limited and the folder is protected. Keep them only as long as the law requires and delete them when the retention period ends." },
  ],
  sources: [
    { label: "Privacy (Tax File Number) Rule 2015 (legislation.gov.au)", url: "https://www.legislation.gov.au/F2015L00249/latest/text" },
    { label: "Privacy Act 1988, Part IIIC (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Australian Taxation Office, contact us", url: "https://www.ato.gov.au/about-ato/contact-us" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
  ],
  related: ["/questions/is-a-tax-file-number-different-from-other-personal-information", "/data-breach/notifying-the-oaic-step-by-step", "/data-breach/notifying-affected-individuals-sample-wording", "/templates/data-breach-response-plan-template", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
