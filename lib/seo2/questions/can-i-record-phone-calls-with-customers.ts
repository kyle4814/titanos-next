import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "can-i-record-phone-calls-with-customers",
  label: "Can I record customer phone calls?",
  title: "Can I Record Phone Calls With Customers in Australia?",
  metaDescription: "Yes, if the caller knows and agrees. Federal interception law, state listening device Acts and APP 5 all point to one habit: tell them before you record.",
  h1: "Can I record phone calls with my customers?",
  intro: [
    "Yes, provided the customer knows about it before the conversation goes on, and the safest way to show that is a clear announcement at the start of every call. Three layers of law apply at once. The Telecommunications (Interception and Access) Act 1979 is a Commonwealth law about recording a communication as it passes over a telecommunications system. Each state and territory has its own listening devices or surveillance devices Act about private conversations. And if the Privacy Act covers your business, the recording is personal information that has to be handled under the Australian Privacy Principles.",
    "The state laws differ in an important way. In some jurisdictions a party to the conversation may record it, and in others even a party needs consent. This page sets out what each Act says so you can design one rule that works in every state you serve.",
  ],
  sections: [
    {
      h2: "The federal rule: interception without knowledge",
      body: [
        "Section 7(1) of the Telecommunications (Interception and Access) Act says a person must not intercept a communication passing over a telecommunications system. Section 6(1) defines interception as listening to or recording the communication, by any means, in its passage over the system without the knowledge of the person making the communication. Section 105 makes a breach an indictable offence punishable by imprisonment for up to two years. The words 'without the knowledge' are why an announcement matters: a caller who has been told the call is recorded is not being recorded without their knowledge.",
      ],
    },
    {
      h2: "State and territory rules, jurisdiction by jurisdiction",
      body: [
        "The offences turn on a 'private conversation', which the Acts describe as one carried on in circumstances where the parties may reasonably be taken to want it heard only by themselves. The table summarises the provisions on recording a conversation you are part of.",
      ],
      table: {
        caption: "Recording a private conversation you are a party to",
        head: ["Jurisdiction", "Provision", "Position"],
        rows: [
          ["New South Wales", "Surveillance Devices Act 2007, s 7", "Recording is an offence unless all principal parties consent, or one consents and the recording is reasonably necessary to protect that party's lawful interests or is not made to be communicated to outsiders. Up to 5 years for an individual."],
          ["Victoria", "Surveillance Devices Act 1999, ss 6 and 11", "Section 6 covers only conversations you are not a party to. Section 11 restricts communicating or publishing a record, with consent, public interest and lawful interest exceptions."],
          ["Queensland", "Invasion of Privacy Act 1971, ss 43 and 44", "A party may record, but a party who later communicates or publishes the record commits an offence unless an exception such as consent or protection of lawful interests applies."],
          ["Western Australia", "Surveillance Devices Act 1998, s 5", "Recording a conversation you are party to needs consent of each principal party, or one party's consent where reasonably necessary for lawful interests. Up to $5,000 or 12 months for an individual."],
          ["South Australia", "Surveillance Devices Act 2016, s 4", "Same structure: all principal parties consent, or the use is reasonably necessary to protect the lawful interests of the person recording. Up to $15,000 or 3 years for an individual."],
          ["Tasmania, ACT", "Listening Devices Act 1991 s 5; Listening Devices Act 1992 s 4", "A party recording needs all principal parties to consent, or one party's consent plus lawful interest or no onward publication."],
          ["Northern Territory", "Surveillance Devices Act 2007, s 11", "The offence covers conversations the person is not a party to and knows are monitored without consent."],
        ],
      },
    },
    {
      h2: "What counts as consent",
      body: [
        "Most of the Acts accept express or implied consent. An announcement such as 'this call is recorded for training and quality' at the start, followed by the customer continuing the call, is the standard basis for implied consent. Put it where nobody can miss it: the call menu, the first sentence of the agent script and the outbound dialler prompt. A line buried in website terms is a weaker foundation. For calls you make, say it again when the person answers.",
        "Consent covers the recording, not every later use. If you want to play a call to a third party, use it for marketing or publish an extract, the publication rules in Victoria, Queensland and the other Acts apply, and so does the Privacy Act where it covers you.",
      ],
    },
    {
      h2: "Privacy Act duties for the recording itself",
      body: [
        "A call recording that identifies a person is personal information. If your business is an APP entity, APP 5.1 requires reasonable steps, at or before collection, to make the person aware of the collection, which an announcement also does. APP 3.2 limits collection to what is reasonably necessary for your functions, APP 11.1 requires reasonable steps to protect the recordings, and APP 11.2 requires destruction or de-identification once you no longer need them and no law requires retention. Payment card numbers spoken aloud are the usual hazard, so pause recording or mask them.",
      ],
    },
  ],
  checklistHeading: "Call recording checklist",
  checklist: [
    "Decide the purpose of recording in one sentence, such as training, dispute resolution or record of instructions.",
    "Play or say a clear notice at the start of every inbound and outbound call before any substantive conversation.",
    "Make the notice automatic where you can, through the phone system, not through staff memory.",
    "Stop recording, or mask the audio, while card numbers and passwords are read out.",
    "Store recordings in a restricted location with access limited to named roles.",
    "Set a retention period and delete recordings when it ends, unless a dispute or a law needs them kept.",
    "Handle a request for a copy or deletion as a privacy request with a named owner and a deadline.",
    "Write the rule into the privacy policy and the collection notice, including who may listen to recordings.",
    "Treat a customer who declines as a reason to stop recording that call, not to end the service.",
    "Keep staff mobile phones out of the process: record only on systems the business controls.",
  ],
  faqs: [
    {
      q: "Is 'this call may be recorded' enough?",
      a: "It is the usual wording and it supports implied consent where the caller continues. Say it before the substantive conversation starts and, for training or other secondary uses, say what the recording is used for.",
    },
    {
      q: "Can I record a customer if I am the only party who knows?",
      a: "Not safely. Federal law targets recording without the caller's knowledge, and several states require consent of all principal parties even when you are on the call.",
    },
    {
      q: "Can staff record calls on their own phones?",
      a: "They should not. A personal recording is outside your retention, security and access controls, and the state offences apply to the individual as well as the business.",
    },
    {
      q: "Do these rules apply to video calls and voice messages?",
      a: "Video calls and recorded meetings raise the same consent question under the listening device Acts, and the optical surveillance provisions may apply as well. Use the same announcement.",
    },
  ],
  sources: [
    { label: "Telecommunications (Interception and Access) Act 1979, sections 6, 7 and 105 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A02124/latest/text" },
    { label: "Surveillance Devices Act 2007 (NSW), section 7", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2007-064" },
    { label: "Surveillance Devices Act 1999 (Vic), sections 6, 7 and 11", url: "https://www.legislation.vic.gov.au/in-force/acts/surveillance-devices-act-1999" },
    { label: "Invasion of Privacy Act 1971 (Qld), sections 43 and 44", url: "https://www.legislation.qld.gov.au/view/html/inforce/current/act-1971-050" },
    { label: "Surveillance Devices Act 1998 (WA), section 5", url: "https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_45890.htm/$FILE/Surveillance%20Devices%20Act%201998%20-%20%5B02-g0-00%5D.html" },
    { label: "Surveillance Devices Act 2016 (SA), section 4", url: "https://www.legislation.sa.gov.au/_legislation-documents/lz/c/a/surveillance-devices-act-2016/current/2016.2.auth.pdf" },
    { label: "Listening Devices Act 1991 (Tas), section 5", url: "https://www.legislation.tas.gov.au/view/whole/html/inforce/current/act-1991-021" },
    { label: "Listening Devices Act 1992 (ACT), section 4", url: "https://www.legislation.act.gov.au/a/1992-57/" },
    { label: "Surveillance Devices Act 2007 (NT), section 11", url: "https://legislation.nt.gov.au/Legislation/SURVEILLANCE-DEVICES-ACT-2007" },
    { label: "Privacy Act 1988, Schedule 1 APPs 3, 5 and 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/questions/do-i-need-a-privacy-policy", "/questions/how-long-to-keep-customer-records-australia", "/templates/collection-notice-template", "/privacy-law/new-south-wales", "/privacy-law/victoria", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
