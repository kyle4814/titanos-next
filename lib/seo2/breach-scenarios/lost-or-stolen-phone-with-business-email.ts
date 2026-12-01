import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "lost-or-stolen-phone-with-business-email",
  label: "Lost or stolen phone",
  title: "Lost or Stolen Phone With Business Email: What to Do",
  metaDescription: "A lost phone signed in to business email is an account risk as much as a device risk. Revoke sessions, remove it as a sign-in method and decide on notice.",
  h1: "A staff phone with business email has been lost or stolen",
  intro: [
    "A lost phone is usually the smallest breach on paper and the one that goes wrong most often in practice. The phone itself matters less than what it is signed in to: email, cloud files and, critically, the authenticator app or text messages that approve other sign-ins. Treat the loss as a compromised set of accounts until you have shown otherwise.",
    "The decision on whether you must notify turns on the same Privacy Act test as any breach, but your containment work looks different from a laptop. You are cutting off sessions and sign-in methods from the account side, because the device may already be out of reach.",
  ],
  sections: [
    {
      h2: "Start from the account, not the handset",
      body: [
        "If the phone is gone, the fastest control sits in your identity provider. In Microsoft Entra, an administrator can block new sign-ins by disabling the account, then select Revoke sessions on the user so refresh tokens stop working. Microsoft notes that access tokens last one hour by default, so there can be a short gap between starting the revocation and its taking full effect. Session cookies issued by an application are controlled by the application itself, which is why revoking in the identity provider is not always the whole job.",
        "Microsoft also documents disabling the user's registered devices, which stops a lost handset being treated as a trusted device. For a user whose account carries admin rights, do this first and review whether those rights were used.",
        "Whichever platform you use, record the time you completed each action, because it fixes how long the phone could have been used.",
      ],
    },
    {
      h2: "Multi-factor authentication changes the risk in both directions",
      body: [
        "Multi-factor authentication protects the accounts if the phone is locked. It also means the phone is itself a sign-in key. If the authenticator app sits on the stolen handset, whoever unlocks it may approve prompts. Remove the lost phone from the user's registered authentication methods, add a new method from a trusted device and review the list for any method you do not recognise, which Microsoft lists as a step in its compromised-account guidance.",
        "Text message codes arrive on the phone number, so ask your carrier to suspend the service or move the number to a new SIM.",
        "Our [multi-factor authentication guide](/essential-eight/controls/multi-factor-authentication) covers safer methods than text codes.",
      ],
    },
    {
      h2: "Lock, locate or wipe: choose by device type",
      body: [
        "Microsoft Intune offers three different actions and they are not interchangeable. Lost Mode locks a supervised iOS or iPadOS device, or a ChromeOS device, and shows a message and phone number on the lock screen so an honest finder can return it. It also lets the device be located. A Wipe resets the device and removes the data, and Microsoft lists it as the action for a device that is lost or stolen.",
        "Choose by how likely it is that the phone will come back. If it was left in a taxi and the driver has your number on the lock screen, Lost Mode is a fair first step. If it was stolen from a bag, wipe it. For personal phones that were not enrolled in device management, your options are the platform tools the owner already has, such as the vendor's find-my-device service, plus your own account-side controls from above.",
        "Note the time you sent a wipe and the time the console showed completion.",
      ],
      table: {
        caption: "Phone actions and what each one achieves",
        head: ["Action", "What it does", "Limit"],
        rows: [
          ["Revoke sessions and disable the account", "Stops tokens and new sign-ins", "Application cookies and access tokens may last briefly"],
          ["Remove the phone as a sign-in method", "Stops it approving prompts", "Needs another way for the user to sign in"],
          ["Lost Mode", "Locks and shows your contact message", "Supervised iOS or iPadOS and ChromeOS only in Intune"],
          ["Wipe", "Erases the device", "Needs the device to connect"],
        ],
      },
    },
    {
      h2: "Was personal information exposed?",
      body: [
        "Section 26WE treats a lost device as an eligible data breach only if unauthorised access or disclosure is likely and, assuming it happened, a reasonable person would find serious harm likely. Section 26WG tells you to weigh the sensitivity of the information, whether security measures protect it and how likely they are to be overcome. A phone with a strong passcode, a fast wipe and no data stored locally gives you a strong position. A phone that was unlocked, with a mail app that caches messages and attachments, gives you a weak one.",
        "Look at what the mail app cached, what sync clients such as cloud storage hold offline and which messaging apps with client photos or documents were on the device. Then check the account's sign-in log from the time of loss for any use. If logs show no sign-in after you revoked access and the phone was locked, record that as your reasoning. Section 26WF can remove the breach status if remedial action stops access in time.",
      ],
    },
    {
      h2: "Fix the policy, not only the incident",
      body: [
        "Require a passcode and encryption through management policy, enrol staff phones that read business mail and write a rule that a lost device is reported straight away, with no blame attached. The speed of the report is the biggest variable in your remedial window.",
      ],
    },
  ],
  checklistHeading: "Lost phone checklist",
  checklist: [
    "Ask the user when and where the phone was last seen and whether it was locked.",
    "Disable the account or reset the password from a trusted device, then revoke all sessions.",
    "Remove the lost phone from the user's authentication methods and disable it as a registered device.",
    "Ask the carrier to suspend the service or move the number if codes go to it.",
    "Use Lost Mode for a likely recoverable phone, or wipe if it was stolen, and record the time.",
    "Review sign-in logs from the time of loss for any use of the account.",
    "List what the phone cached or synced offline, including mail, files and messaging apps.",
    "Record whether access to the phone or its accounts is likely and whether serious harm would follow.",
    "Notify affected people and the OAIC if required, then re-enrol the user on a new device.",
    "Add a passcode, encryption and prompt reporting rule to your device policy.",
  ],
  faqs: [
    { q: "Is a lost phone with business email a notifiable data breach?", a: "Only if unauthorised access or disclosure is likely and a reasonable person would find serious harm likely. A locked phone, a quick session revocation and a wipe often mean it is not, but you should write down why." },
    { q: "Do we need to wipe a personal phone?", a: "You can usually wipe only the work data if the phone is enrolled with a work profile. If it is not enrolled, rely on account-side controls and ask the owner to use the vendor's find-my-device tool." },
    { q: "Why remove the phone from multi-factor authentication?", a: "An authenticator app or text messages on a stolen phone can be used to approve sign-ins. Removing the device closes that route and forces a fresh enrolment from a trusted device." },
    { q: "How long does a revoked session stay valid?", a: "Microsoft documents that access tokens last one hour by default, so a short delay is possible. Applications that issue their own cookies control their own sessions, so check high-risk applications directly." },
  ],
  sources: [
    { label: "Microsoft Learn, revoke user access in an emergency", url: "https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access" },
    { label: "Microsoft Learn, wipe a device with Intune", url: "https://learn.microsoft.com/en-us/mem/intune/remote-actions/devices-wipe" },
    { label: "Microsoft Learn, Lost Mode in Intune", url: "https://learn.microsoft.com/en-us/mem/intune/remote-actions/device-lost-mode" },
    { label: "Privacy Act 1988, sections 26WE to 26WH (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/data-breach", "/essential-eight/controls/multi-factor-authentication", "/templates/ndb-notification-checklist", "/data-breach/stolen-or-lost-laptop-data-breach"],
  updated: "2026-12-01",
};

export default entry;
