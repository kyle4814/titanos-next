import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "usb-or-external-drive-lost-with-client-data",
  label: "Lost USB or external drive",
  title: "Lost USB or External Drive With Client Data: What Next",
  metaDescription: "A USB stick or external drive with client files is missing. How encryption changes the Privacy Act assessment and when a loss becomes a notifiable breach.",
  h1: "A USB stick or external drive with client data has gone missing",
  intro: [
    "A lost drive is a data breach under the Privacy Act if it held personal information and someone unauthorised could get at it. It is a notifiable one only if serious harm to the people concerned is likely. The single fact that most changes the answer is whether the drive was encrypted with a strong method and a key the finder cannot get.",
    "Plenty of lost drives end up as a recorded event with no notice needed. The work is to show, with evidence, why. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Search and establish what was on it",
      body: [
        "Retrace where the drive was last seen and ask staff, cleaners and reception whether it was handed in. Set a short, firm time limit for searching, because the assessment clock is running whether or not you keep looking.",
        "Reconstruct the contents from backups, file history or the last known copy. Most drives are a copy of something, so the original folder usually tells you what was on it: which clients, which years, and which types of personal information.",
      ],
    },
    {
      h2: "Was it encrypted?",
      body: [
        "BitLocker, FileVault and hardware-encrypted drives lock data behind a key. If the drive was fully encrypted, the password was strong and was not stored with the drive, a finder is unlikely to read the files. The Office of the Australian Information Commissioner (OAIC) says to consider whether information was protected and how easily protection could be overcome.",
        "Password-protected zip files and a simple file password are weaker than disk encryption. A drive that opens as soon as it is plugged in is unprotected for assessment purposes, however sensitive the contents.",
      ],
      table: {
        caption: "How protection changes the assessment of a lost drive",
        head: ["Protection", "Effect on the assessment"],
        rows: [
          ["Full disk encryption, strong password kept elsewhere", "Harm usually not likely; record the evidence of encryption"],
          ["Encrypted but password written on the drive or its case", "Treat as unprotected"],
          ["Weak file-level password only", "Limited weight; assess as largely unprotected"],
          ["No protection", "Assess on sensitivity of contents and who may find it"],
        ],
      },
    },
    {
      h2: "Apply the serious harm test",
      body: [
        "Weigh the sensitivity of the information, the number of people, how the drive was lost and who might hold it. A drive left in a locked office is different from one dropped on a train. Sensitive information such as health records, identity documents and tax file numbers raises the weight.",
        "If harm is likely and you cannot remove the likelihood, notify the affected people and the OAIC as soon as practicable. Our guide to [what makes a breach notifiable](/questions/what-is-a-notifiable-data-breach) sets out the content of the statement. These duties bind APP entities, which generally means businesses with annual turnover above AU$3 million, health service providers and some other groups. A smaller business outside the scheme still gains from the same record, because clients and insurers may ask for it.",
      ],
    },
    {
      h2: "Record it either way",
      body: [
        "Write the decision into your breach register with the date, the contents, the encryption evidence and the reasoning. A documented no is a good outcome and is what a regulator would expect to see. If the drive is found, record when, where and whether anyone appears to have opened it.",
      ],
    },
    {
      h2: "Stop the next loss",
      body: [
        "Ask whether the drive should exist. Moving files to a managed cloud store with access controls removes most reasons to carry data on loose media. Where drives are needed, issue encrypted ones, keep an asset list and make losing one something staff report within the hour.",
      ],
    },
  ],
  checklistHeading: "Lost drive response checklist",
  checklist: [
    "Search the likely locations and ask staff, within a set time limit.",
    "Write a dated note of when and where the drive was last seen.",
    "Rebuild the contents from the source folder or backups.",
    "List the types of personal information and count the individuals.",
    "Confirm whether the drive was fully encrypted and who held the key.",
    "Check the password was not stored with the drive.",
    "Apply the serious harm test and write down the reasons.",
    "Notify affected people and the OAIC if harm is likely.",
    "Record the event in the breach register, including the outcome.",
    "Move data to managed storage or issue encrypted drives with an asset list.",
  ],
  faqs: [
    { q: "Does a lost encrypted drive have to be reported?", a: "Only if serious harm is likely. Strong encryption with a protected key usually means a finder cannot read the data, which supports a conclusion that harm is not likely. Keep proof of the encryption and your reasoning." },
    { q: "What if I cannot tell what was on the drive?", a: "Assume the worst plausible contents until you can rebuild them. Backups, sync history and the folders it was copied from usually give a reliable picture." },
    { q: "How long do I have to decide?", a: "If you suspect an eligible data breach you must carry out a reasonable and expeditious assessment, and take reasonable steps to finish it within 30 days of becoming aware." },
    { q: "Do I tell clients even when I do not have to?", a: "You may choose to. Telling clients can be the right call where the data was sensitive, even if the legal threshold is not met. Decide with the facts and keep a record." },
  ],
  sources: [
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "OAIC, assessing a suspected data breach", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches/preventing-preparing-for-and-responding-to-data-breaches/data-breach-preparation-and-response" },
    { label: "ACSC, cryptographic guidelines", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism/cyber-security-guidelines/guidelines-cryptography" },
    { label: "Privacy Act 1988, Part IIIC", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/data-breach/stolen-or-lost-laptop-data-breach", "/data-breach/lost-or-stolen-phone-with-business-email", "/templates/ndb-notification-checklist", "/templates/data-retention-and-destruction-schedule-template", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
