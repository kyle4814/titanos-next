import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "data-retention-and-destruction-schedule-template",
  label: "Data retention and destruction schedule",
  title: "Data Retention and Destruction Schedule Template (AU)",
  metaDescription: "A data retention and destruction schedule template for Australian small business: APP 11.2, how to set periods, who deletes what and how to prove it happened.",
  h1: "A data retention and destruction schedule template for Australian small business",
  intro: [
    "A retention and destruction schedule is a table that says, for each kind of record you hold, how long you keep it, why, who removes it and how. It turns the vague idea of deleting old data into a routine you can follow and show. Without one, businesses usually keep everything, which makes every future breach larger.",
    "This template gives you the columns, a worked example, the rule that governs deletion under the Privacy Act and a method for proving destruction took place. For the minimum periods that tax, company and employment law set, see our page on [how long to keep customer records](/questions/how-long-to-keep-customer-records-australia).",
  ],
  sections: [
    {
      h2: "The rule behind the schedule",
      body: [
        "Australian Privacy Principle 11.2 applies when four conditions are all met. The entity holds personal information about an individual, it no longer needs the information for any purpose for which it may be used or disclosed under the Act, the information is not in a Commonwealth record and no Australian law or court or tribunal order requires the entity to keep it. The entity must then take reasonable steps to destroy the information or ensure it is de-identified. APP 11.3 adds that those steps include technical and organisational measures.",
        "ASD's small business handbook reaches the same place from the security side. It says to set clear policies for how long personal data is kept and when it is deleted, with retention periods based on business needs, legal obligations and the sensitivity of the data, and that removing data no longer required reduces exposure.",
      ],
    },
    {
      h2: "Build the register first",
      body: [
        "You cannot schedule what you have not found. ASD recommends creating a register of personal data that records what you collect, where it is stored and how it is used, and points to the National Archives of Australia for guidance on information asset registers. Start with a simple list of every system that holds personal information: email, accounting, booking tools, CRM, phones, shared drives, paper files and backups. Each row of the register becomes a row of the schedule.",
      ],
    },
    {
      h2: "A worked schedule",
      body: [
        "The example below shows the shape. The periods are illustrations of how to reason, not recommendations. Replace each with a period that your accountant, regulator or lawyer confirms for your business, and keep the legal source in the last column.",
      ],
      table: {
        caption: "Example schedule rows with the reasoning for each period",
        head: ["Record", "Reason to keep", "Period rule", "Who removes it"],
        rows: [
          ["Signed customer contract", "Proves the terms if there is a dispute", "Until the contract ends plus the period your lawyer advises for claims", "Office manager, from the contract system and the email thread"],
          ["Quote that was not accepted", "Follow-up and pricing history", "A short fixed window after the quote expires, set by you", "Owner, from the quoting tool"],
          ["Marketing opt-out list", "Proof the person said no", "Keep while you market at all, it is the record that stops you contacting them", "Marketing lead, never deleted early"],
          ["Staff file after employment ends", "Pay, leave and tax obligations", "The longest period set by the employment and tax laws that apply, confirmed with your accountant", "Owner, with a note of the date"],
          ["Job photos with customer names", "Warranty evidence", "The warranty period you offer", "Team leader, from phones and the cloud folder"],
        ],
      },
    },
    {
      h2: "Destroying data properly",
      body: [
        "Deleting a file from a folder is not destruction when copies remain in a recycle bin, a backup, a synced phone or an email attachment. The schedule should name every location for each record type. For devices, ASD advises full disk encryption on laptops, servers and phones that hold personal data, which protects information while a device is in use and supports a safer disposal later. For paper, use a shredder or a certified destruction service and keep the receipt. Ask your IT provider how a retired device should be erased, and write the answer into the schedule.",
        "Pause destruction for any record that is part of a complaint, dispute, audit or claim, and write down why the hold exists and when it ends.",
      ],
    },
    {
      h2: "Proving it happened",
      body: [
        "Keep a destruction log with the date, the record type, the volume, the method, the person who did it and where copies were checked. A short log is far better than a perfect schedule nobody follows. If a person asks what you hold about them, or a regulator asks how you apply APP 11.2, the log is your answer.",
      ],
    },
  ],
  checklistHeading: "Schedule build checklist",
  checklist: [
    "List every system and paper store that holds personal information, including backups and phones.",
    "Group records into types, and give each type a plain name staff recognise.",
    "For each type, record the purpose you use it for and the legal minimum period, if any, with the source.",
    "Where no law sets a period, choose one tied to a real business need and write the reason beside it.",
    "Ask your accountant, regulator or lawyer to confirm the periods for tax, company, employment and sector records.",
    "Name the person who removes each record type and the month they do it.",
    "List every location each record type reaches, including cloud folders, backups and email.",
    "Choose a destruction method for each medium, and keep receipts from any destruction service.",
    "Add a legal hold rule so nothing connected to a complaint or claim is destroyed.",
    "Keep a destruction log and review the schedule each year and whenever you adopt a new tool.",
  ],
  faqs: [
    {
      q: "What does APP 11.2 actually require?",
      a: "It requires an entity covered by the Privacy Act to take reasonable steps to destroy or de-identify personal information it no longer needs, unless it is a Commonwealth record or a law or court order requires it to be kept.",
    },
    {
      q: "Should I delete backups as well?",
      a: "Yes, on a schedule. A record that survives in an old backup is still held. Decide how long backups are kept, and make sure restoring an old backup does not bring deleted personal information back into use.",
    },
    {
      q: "Is de-identifying an alternative to deleting?",
      a: "APP 11.2 allows either. De-identification needs care, because information that can be re-linked to a person is still personal information. Deleting is simpler for most small businesses.",
    },
    {
      q: "Who sets the retention period for health records?",
      a: "State and territory health records laws and professional boards usually set it, and it is often longer than for ordinary business records. Check with your regulator, board or insurer before you set the period.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, Schedule 1, APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "ASD: Protecting business and customer data, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-business-customer-data" },
    { label: "ASD: Securing accounts and identities, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/securing-accounts-and-identities" },
  ],
  related: ["/questions/how-long-to-keep-customer-records-australia", "/templates/privacy-policy-checklist", "/templates/privacy-impact-assessment-template", "/templates/new-starter-and-leaver-access-checklist", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
