import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "stolen-or-lost-laptop-data-breach",
  label: "Stolen or lost laptop",
  title: "Stolen or Lost Laptop: Is It a Notifiable Data Breach?",
  metaDescription: "A lost or stolen laptop raises a data breach question before anyone opens a file. How encryption, remote wipe and the serious harm test decide if you notify.",
  h1: "A laptop with client data has been lost or stolen: do you have to notify?",
  intro: [
    "Losing a laptop does not by itself make a notifiable data breach. The Privacy Act treats a lost device as an eligible data breach only when unauthorised access or disclosure of the information on it is likely to occur, and a reasonable person would conclude that access would be likely to cause serious harm to someone. A properly encrypted laptop, or one you wipe before anyone reaches the data, often falls outside the scheme.",
    "This is the loss limb of the test. You are predicting what a stranger could do with the machine, so the facts that matter are how the disk was protected, how fast you acted and what was on it.",
  ],
  sections: [
    {
      h2: "Why a lost laptop is tested differently",
      body: [
        "Section 26WE of the Privacy Act has two routes to an eligible data breach. The first needs actual unauthorised access to, or disclosure of, personal information. The second covers information that is lost, where unauthorised access or disclosure is likely to occur and, assuming it did occur, a reasonable person would conclude it would be likely to result in serious harm to any of the individuals concerned.",
        "A bag stolen from a car boot fits this route. You cannot know whether anyone has logged in, so you assess how likely access is and then what harm would follow.",
      ],
    },
    {
      h2: "What the encryption question really asks",
      body: [
        "Section 26WG lists the matters you must weigh: the kind and sensitivity of the information, whether it is protected by security measures, how likely those measures are to be overcome, and who has or could get the information. It also deals with security technology designed to make information unintelligible to people who are not authorised, and notes that for encryption, the key is an example of the information needed to get around it.",
        "So the useful question is not whether the laptop was encrypted, it is whether anyone who now holds it could get the key. Full-disk encryption with a strong sign-in and a recovery key stored somewhere the thief cannot reach is a strong position. A laptop that was signed in and unlocked when taken, a sticky note with the password, or a recovery key saved in a file on the same disk is a weak one.",
        "Check and write down whether encryption was on (your management console will show it), whether the device was off or locked when it went missing, and whether credentials or keys travelled with it.",
      ],
    },
    {
      h2: "Remote wipe and the remedial action exception",
      body: [
        "Section 26WF allows a loss to stop being an eligible data breach if you act first. If you take action before there is any unauthorised access, and as a result there is none, the loss is taken never to have been an eligible data breach. If access has already happened but you act before it results in serious harm and a reasonable person would then conclude harm is not likely, the same result follows.",
        "A remote wipe is the obvious action. Microsoft documents the Intune wipe action as the way to securely erase a device that is lost or stolen, and it applies to Windows and macOS among other platforms. A wipe normally completes only when the device next connects, so record when you issued it and when the console confirmed it. A pending status does not mean the data is gone.",
      ],
      table: {
        caption: "How the facts on a lost laptop move the decision",
        head: ["Facts", "Likely position"],
        rows: [
          ["Encrypted disk, powered off, recovery key held by IT, wipe confirmed", "Unauthorised access not likely; record the reasoning and treat as a contained loss"],
          ["No encryption, client files and saved passwords stored locally", "Access likely if the thief is motivated; sensitivity decides if harm is likely"],
          ["Unencrypted, health or identity documents on the disk, no wipe possible", "Likely notifiable; start notification steps once the assessment confirms it"],
        ],
      },
    },
    {
      h2: "Work out what was on the laptop",
      body: [
        "Staff rarely know what is on their machine, so rebuild it from cloud sync status, the last backup, the mail profile and the downloads folder. A laptop with only a synced mailbox is a different problem from one holding a spreadsheet exported from your client database.",
        "Count the people and sort the data by type: contact details, identity documents, financial details, tax file numbers, health information. If you cannot establish what was on the device, say so in the record and assess on the worst reasonable assumption.",
        "Also look at what the laptop could open. Saved passwords, a signed-in session or a VPN profile may reach far more than the disk does. Reset them, as our [lost phone guide](/data-breach/lost-or-stolen-phone-with-business-email) explains.",
      ],
    },
    {
      h2: "Decide, record and notify if needed",
      body: [
        "If you suspect an eligible data breach but are not yet sure, section 26WH requires a reasonable and expeditious assessment, taking all reasonable steps to finish it within 30 days of becoming aware. If you conclude there are reasonable grounds to believe it is an eligible data breach, you must prepare a statement for the Commissioner and notify the affected individuals as soon as practicable. Our [notifiable data breach checklist](/templates/ndb-notification-checklist) shows what the statement must contain.",
        "Report a theft to police and add the event to your breach register even when no notice is needed.",
      ],
    },
  ],
  checklistHeading: "Lost or stolen laptop checklist",
  checklist: [
    "Note the time you lost sight of the laptop, where, and whether it was locked or powered off.",
    "Issue a remote lock or wipe through your device management tool and record the time and the confirmed status.",
    "Confirm from your records whether full-disk encryption was on, and who holds the recovery key.",
    "Reset the owner's passwords, revoke their active sessions and remove the device from their sign-in methods.",
    "Rebuild what was on the device from backups, cloud sync, mail profiles and the owner's account.",
    "Count affected people and sort the data into types, flagging health, identity and financial information.",
    "Report a theft to police and keep the event number.",
    "Decide whether a finder could get past the protections and whether harm would follow, noting each 26WG factor.",
    "If harm stays likely after your steps, send the statement to the OAIC and tell the people affected.",
    "Record the event in your breach register and change the device policy where it failed.",
  ],
  faqs: [
    { q: "If the laptop was encrypted, do I still need to record the incident?", a: "Yes. Keeping a written assessment shows you applied the test properly, and it protects you if the encryption turns out to be weaker than you thought, for example if the recovery key was stored on the same device." },
    { q: "Does a remote wipe stop the incident from being a data breach?", a: "It can. If you wipe before anyone gets access, section 26WF says the loss is taken never to have been an eligible data breach. A pending or unconfirmed wipe does not give you that protection, so check the status in your management console." },
    { q: "Do I have to tell clients if I cannot tell what was on the laptop?", a: "You must assess on what you can establish. If you cannot rule out sensitive information and the device was unprotected, you cannot show that serious harm is unlikely. Document the gap in your knowledge and the worst reasonable case you assessed, and ask the affected people for help if that is the fairest way to find out what they sent you." },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 26WE to 26WL (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "OAIC, notifiable data breaches scheme", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Microsoft Learn, wipe a device with Intune", url: "https://learn.microsoft.com/en-us/mem/intune/remote-actions/devices-wipe" },
    { label: "Australian Cyber Security Centre, recover from a data breach", url: "https://www.cyber.gov.au/guidance/recover-from-a-data-breach" },
  ],
  related: ["/data-breach", "/templates/ndb-notification-checklist", "/questions/what-is-a-notifiable-data-breach", "/data-breach/email-sent-to-the-wrong-person"],
  updated: "2026-12-01",
};

export default entry;
