import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "victoria-surveillance-devices-act",
  label: "Victoria Surveillance Devices Act",
  title: "Victoria Surveillance Devices Act 1999 for Business",
  metaDescription: "How the Surveillance Devices Act 1999 (Vic) affects a private business: recording conversations, cameras, tracking devices, workplace toilets and a checklist.",
  h1: "The Victorian Surveillance Devices Act 1999: recording rules for a private business",
  intro: [
    "The Surveillance Devices Act 1999 (Vic) is the statute that decides when a Victorian business may record a conversation, film an activity or track a vehicle. It binds private businesses and individuals. It is not a privacy Act in the usual sense: it has no privacy principles and no regulator that takes complaints. It creates offences, and the police and prosecutors enforce them.",
    "The rules matter most to call recording, meeting recording, security cameras with sound, and GPS trackers. This page covers each device type, the consent rules, the workplace bans, and a checklist. It is general information, not legal advice, and the Act should be checked in its current form.",
  ],
  sections: [
    {
      h2: "Listening devices and private conversations",
      body: [
        "The Act prohibits knowingly installing, using or maintaining a listening device to listen to or record a private conversation without the express or implied consent of each principal party. A principal party is a person who takes part in the conversation. In practice, the safest course for a business is to tell every participant at the start that the call is being recorded and keep the record of that notice.",
        "There are exceptions, including recording for the protection of a party's lawful interests in some circumstances, and uses by law enforcement under a warrant. The Act also restricts communicating or publishing the recording of a private conversation, so a recording made lawfully can still be misused.",
      ],
    },
    {
      h2: "Optical surveillance and tracking devices",
      body: [
        "Optical surveillance means a device that records visual images of an activity. The Act prohibits using it to record a private activity without the consent of each party to that activity. A private activity is one carried on in circumstances that indicate the parties want it to be observed only by themselves. An ordinary shopfront or open warehouse camera is generally not recording a private activity, but a camera pointed into a changing area is.",
        "A tracking device that records a person's location or the use of an object also needs consent in the Act's terms. A business that puts a tracker on a staff vehicle should have written agreement and a policy that says when it is on.",
      ],
    },
    {
      h2: "Workplace toilets, washrooms and change rooms",
      body: [
        "Amendments made in 2006 added specific bans on optical surveillance devices and listening devices in workplace toilets, washrooms, change rooms and lactation rooms. These bans apply whether or not the employee consents, so a policy signed by staff does not make such a camera lawful.",
      ],
    },
    {
      h2: "What the Act does not do",
      body: [
        "Victoria has no equivalent of the New South Wales Workplace Surveillance Act. There is no general statutory notice period for staff monitoring, so notice and consent come from this Act's consent tests, from employment contracts and from fair work obligations. Data surveillance devices, which monitor information entered into a computer, are largely reserved for law enforcement under the Act.",
        "The Act does not govern how long you keep a lawful recording or how you secure it. Those questions fall to the federal Privacy Act if you are covered, to the Health Records Act 2001 if the recording contains health information, and to your own duty to keep data secure.",
      ],
    },
    {
      h2: "Enforcement and penalties",
      body: [
        "Breaches are criminal offences with penalties that include fines and imprisonment, set in penalty units that change each year. There is no privacy complaint pathway under this Act. Check the current version on the Victorian legislation website for the exact figures.",
      ],
    },
  ],
  checklistHeading: "Victorian recording and camera checklist",
  checklist: [
    "List every place your business records sound, video or location, including phones, meeting tools and vehicles.",
    "For call recording, play or read a recording notice at the start of every call and log that it was given.",
    "Keep audio off ordinary security cameras unless consent from everyone in range is documented.",
    "Confirm no camera or microphone covers a toilet, washroom, change room or lactation room.",
    "Put tracker use in a written staff policy, with the hours it is active, and get a signed acknowledgement.",
    "Do not share or publish a recording of a private conversation without checking the communication rules first.",
    "Decide how long recordings are kept and who may listen, and write it down.",
    "If a recording includes health information, check the Health Records Act 2001 as well.",
    "If you are a covered business, add the recordings to your federal Privacy Act collection notices.",
    "Review the list whenever you add a new tool or camera.",
  ],
  faqs: [
    {
      q: "Can I record a call I am part of in Victoria?",
      a: "The Act asks whether each principal party consented, expressly or impliedly. Telling everyone at the start that the call is recorded is the usual way to show consent.",
    },
    {
      q: "Does Victoria require notice before I put cameras in the workplace?",
      a: "There is no general notice period like the one in New South Wales. Consent rules apply to private activities, and the bans on toilets and change rooms apply regardless of consent.",
    },
    {
      q: "Who regulates this Act?",
      a: "No privacy commissioner administers it. It creates offences enforced through the criminal courts.",
    },
    {
      q: "Is a recording I made lawfully safe to share?",
      a: "Not automatically. The Act restricts communicating or publishing a private conversation, so check the rule and your purpose before sharing it.",
    },
  ],
  sources: [
    { label: "Surveillance Devices Act 1999 (Vic), Victorian Legislation", url: "https://www.legislation.vic.gov.au/in-force/acts/surveillance-devices-act-1999" },
    { label: "Office of the Victorian Information Commissioner", url: "https://ovic.vic.gov.au/" },
    { label: "OAIC: privacy for small business", url: "https://www.oaic.gov.au/privacy/privacy-for-organisations/small-business" },
  ],
  related: ["/privacy-law/victoria", "/privacy-law/health-records-laws-by-state", "/privacy-law/state-vs-federal-privacy-law", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
