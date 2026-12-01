import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "surveillance-and-listening-devices-laws-by-state",
  label: "Call recording laws by state",
  title: "Call Recording and Listening Device Laws by State",
  metaDescription: "Can you record a call or meeting in Australia? One table for every state and territory: when a party may record, when consent is needed, and the Act to cite.",
  h1: "Recording calls and conversations in Australia: the law in every state and territory",
  intro: [
    "There is no single Australian rule for recording a conversation. Each state and territory has its own listening device or surveillance device Act, and they split into two camps. In New South Wales, Western Australia, South Australia, Tasmania and the ACT, a person who is part of a private conversation can still commit an offence by recording it without the right consent. In Victoria, Queensland and the Northern Territory, the offence is aimed at people who record a conversation they are not part of, although limits on sharing the recording apply.",
    "A business that records customer calls, runs a video meeting with an automatic recorder or uses an AI note-taker across several states should work to the strictest rule that applies to it. The table below gives each jurisdiction's Act and its position on party recording, checked against the statute text. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "The table: who can record whom",
      body: [
        "A private conversation, in these Acts, is one carried on in circumstances that suggest the parties want to be heard only by themselves. A principal party is a person by or to whom words are spoken. The test of whether a conversation is private differs slightly in each Act, so a call with a customer who has no reason to expect a recording is the safest assumption of privacy.",
      ],
      table: {
        caption: "Party recording and the main Act in each jurisdiction",
        head: ["Jurisdiction", "Act and section", "Can a party record without telling the others?"],
        rows: [
          ["New South Wales", "Surveillance Devices Act 2007, s 7", "No. Needs all principal parties to consent, or one principal party's consent where recording is reasonably necessary to protect that party's lawful interests"],
          ["Victoria", "Surveillance Devices Act 1999, s 6", "The offence covers a private conversation the person is not a party to. Sharing a record is separately limited by s 11"],
          ["Queensland", "Invasion of Privacy Act 1971, s 43", "Yes, a party is excepted from the offence. Passing the record on is limited by s 45"],
          ["Western Australia", "Surveillance Devices Act 1998, s 5", "No. Needs each principal party's express or implied consent, or one party's consent where reasonably necessary for their lawful interests"],
          ["South Australia", "Surveillance Devices Act 2016, s 4", "No. Needs all principal parties' consent, or recording is reasonably necessary to protect the party's lawful interests"],
          ["Tasmania", "Listening Devices Act 1991, s 5", "No. Needs all principal parties' consent, or one party's consent plus a protection or non-publication reason"],
          ["Northern Territory", "Surveillance Devices Act 2007, s 11", "The offence covers a private conversation the person is not a party to, so a party may record"],
          ["ACT", "Listening Devices Act 1992, s 4", "No. Needs each principal party's consent, or one party's consent plus a protection or non-publication reason"],
        ],
      },
    },
    {
      h2: "Reading the table in practice",
      body: [
        "The five stricter jurisdictions allow a fallback where one party consents and the recording is reasonably necessary to protect that party's lawful interests. Tasmania and the ACT add a second fallback: one party consents and the recording is not made to communicate or publish it to anyone outside the conversation. A fallback is something to argue after the event, so do not build a call process on it.",
        "Penalties differ widely. Examples from the Acts we checked: Victoria sets up to 240 penalty units or 2 years for an individual and 1,200 penalty units for a body corporate; Queensland and Tasmania each set 40 penalty units or 2 years; Western Australia sets $5,000 or 12 months for an individual and $50,000 for a body corporate; South Australia sets $15,000 or 3 years for an individual and $75,000 for a body corporate; the ACT sets 50 penalty units; the Northern Territory sets 250 penalty units or 2 years for recording a conversation you are not part of. Check the Act for the current maximum before you quote a figure.",
      ],
    },
    {
      h2: "Sharing a recording is a second offence",
      body: [
        "Even where recording as a party is lawful, passing the recording on can be an offence. Victoria's section 11 bars knowingly communicating or publishing a record of a private conversation made with a listening device unless each party consents, or the communication is no more than reasonably necessary in the public interest or to protect lawful interests, or it occurs in legal or disciplinary proceedings. Queensland's section 45 and Tasmania's section 10 place similar limits on a party who recorded, and the ACT's section 5 does the same.",
        "For a business this means a call recording kept for training or dispute handling should have a defined use, a limited audience and a retention period. Posting a customer's recorded complaint on social media is the clearest way to turn a lawful recording into an offence.",
      ],
    },
    {
      h2: "The Commonwealth layer for phone calls",
      body: [
        "Telephone calls also fall under the Telecommunications (Interception and Access) Act 1979. Section 6 defines interception as listening to or recording a communication passing over a telecommunications system without the knowledge of the person making it, and section 7 prohibits interception subject to limited exceptions. A clear announcement at the start of the call, giving the caller a chance to hang up, is the usual way to deal with the knowledge element. If you record calls at scale, take advice on how your phone provider's service and your announcement fit that Act.",
      ],
    },
    {
      h2: "Workplace, video and AI note-takers",
      body: [
        "Staff monitoring has its own rules. In New South Wales, the [Workplace Surveillance Act 2005](/privacy-law/new-south-wales-workplace-surveillance-act) requires 14 days written notice for cameras, computer monitoring and tracking. A camera that records audio also records conversations, so the listening device Acts apply in addition to any workplace notice.",
        "Meeting recorders and transcription tools are listening devices in the plain meaning of the Acts: a device capable of being used to listen to or record a conversation. A bot that joins a call and records it needs the same consent as a handheld recorder. Tell people at the start, give them a way to decline, and check the setting that records by default.",
      ],
    },
  ],
  checklistHeading: "A call recording policy that works in every state",
  checklist: [
    "Decide whether you need recordings at all, and write down the specific purpose, such as training, disputes or compliance records.",
    "Play or say a clear notice at the start of every call or meeting that it is being recorded and why.",
    "Give callers a way to decline, for example by moving to an unrecorded line.",
    "Treat the stricter states as your standard, so a single script covers New South Wales, Western Australia, South Australia, Tasmania and the ACT.",
    "Check the default setting in every call, video and AI note-taking tool, and turn off silent recording.",
    "Set who may listen to recordings and a fixed retention period, then delete on schedule.",
    "Never publish or forward a recording outside the business without checking the sharing limits for the state involved.",
    "Keep staff recording separate: give written notice under any workplace surveillance law before monitoring staff.",
    "Review the policy each year and when you add a new tool or open in another state.",
  ],
  faqs: [
    {
      q: "Can I record a phone call with a customer if I am a party to it?",
      a: "It depends on the state. In Queensland and the Northern Territory the offence covers people outside the conversation. In New South Wales, Western Australia, South Australia, Tasmania and the ACT a party needs the right consent. Telling the customer at the start and letting them decline is the safe practice everywhere.",
    },
    {
      q: "Is a spoken notice at the start of the call enough?",
      a: "It is the standard approach and it supports implied consent, because the other person hears the notice and can end the call. Express consent, such as a spoken yes, is stronger. Several of the Acts accept express or implied consent, and a record of the notice helps if consent is disputed.",
    },
    {
      q: "Which state's law applies if the caller is in another state?",
      a: "The Acts do not set out a simple rule for a call that crosses a state border. Following the strictest rule across all the states you deal with avoids the question.",
    },
    {
      q: "Does recording for training count as a lawful interest?",
      a: "The lawful interests fallback covers protecting a party's own legal position, such as evidence of a threat or a contract term. Routine staff training is not an obvious fit, so obtain consent instead.",
    },
    {
      q: "Do these rules apply to video as well as audio?",
      a: "Video that captures sound records a conversation. Video without sound is covered by the optical surveillance provisions in some of the same Acts, and by workplace notice rules for staff in New South Wales.",
    },
  ],
  sources: [
    { label: "Surveillance Devices Act 2007 (NSW)", url: "https://legislation.nsw.gov.au/view/html/inforce/current/act-2007-064" },
    { label: "Surveillance Devices Act 1999 (Vic)", url: "https://www.legislation.vic.gov.au/in-force/acts/surveillance-devices-act-1999" },
    { label: "Invasion of Privacy Act 1971 (Qld), sections 43 to 45", url: "https://www.legislation.qld.gov.au/view/html/inforce/current/act-1971-050" },
    { label: "Surveillance Devices Act 1998 (WA)", url: "https://www.legislation.wa.gov.au/legislation/prod/filestore.nsf/FileURL/mrdoc_45890.htm/$FILE/Surveillance%20Devices%20Act%201998%20-%20%5B02-g0-00%5D.html" },
    { label: "Surveillance Devices Act 2016 (SA)", url: "https://www.legislation.sa.gov.au/lz?path=/c/a/surveillance%20devices%20act%202016" },
    { label: "Listening Devices Act 1991 (Tas)", url: "https://www.legislation.tas.gov.au/view/whole/html/inforce/current/act-1991-021" },
    { label: "Surveillance Devices Act 2007 (NT)", url: "https://legislation.nt.gov.au/Legislation/SURVEILLANCE-DEVICES-ACT-2007" },
    { label: "Listening Devices Act 1992 (ACT)", url: "https://www.legislation.act.gov.au/DownloadFile/a/1992-57/current/PDF/1992-57.PDF" },
    { label: "Telecommunications (Interception and Access) Act 1979, sections 6 and 7", url: "https://www.legislation.gov.au/C2004A02124/latest/text" },
  ],
  related: ["/privacy-law/new-south-wales-workplace-surveillance-act", "/privacy-law/state-vs-federal-privacy-law", "/privacy-law/new-south-wales", "/privacy-law/western-australia", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
