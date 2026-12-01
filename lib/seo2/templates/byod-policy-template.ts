import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "byod-policy-template",
  label: "BYOD policy template",
  title: "BYOD Policy Template for Australian Small Business",
  metaDescription: "A bring your own device policy template for Australian small business: which devices qualify, encryption, separating work data, lost phones and leavers.",
  h1: "A bring your own device (BYOD) policy template for Australian small business",
  intro: [
    "A bring your own device policy lets staff use personal phones, tablets or laptops for work on terms you set. It should answer five questions in plain words: which devices qualify, what protections they must have, where business data may live, what happens when a device is lost and what you may do to the device when the person leaves.",
    "The aim is to keep customer information protected on equipment you do not own, without reaching into someone's private photos and messages. This template gives you the clauses, the options and the Australian legal points to consider. It is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Decide how much you will allow",
      body: [
        "There are three realistic models, and the policy should pick one on purpose. The more the device is yours, the less you can require of it, and the more of the protection has to sit inside the apps and accounts instead.",
      ],
      table: {
        caption: "Three device models and what each means for your policy",
        head: ["Model", "What it looks like", "Main trade-off"],
        rows: [
          ["Company-owned device", "You buy and manage the phone or laptop and allow limited personal use", "Most control and the clearest right to wipe, but the highest cost"],
          ["BYOD with a managed work area", "Staff use their own device, but business email and files sit in a separate managed app or profile", "Good separation, and a wipe can remove only business data, but it needs a management tool"],
          ["BYOD with no management", "Staff use their own device and log in to business accounts directly", "Cheapest, but you rely on staff doing the right thing, so limit it to low-risk data"],
        ],
      },
    },
    {
      h2: "Minimum protections on a personal device",
      body: [
        "ASD's small business handbook advises full disk encryption on laptops, servers and mobile phones that store or access personal data, and says to check that data is encrypted when it is sent over the internet. It also says to keep every device used for business updated, including phones, and to turn on automatic updates where possible. Those two points belong in the policy as conditions of use, along with a screen lock, multi-factor authentication on every business account and no jailbroken or rooted devices.",
        "The handbook also recommends a dedicated work account to separate business and personal activity. In a BYOD policy that means staff sign in to business tools with their business login only, and never save business passwords in a personal browser profile shared with family.",
      ],
    },
    {
      h2: "Separating data and keeping files off the device",
      body: [
        "ASD advises against moving files with removable media such as USB drives, which are easy to lose, steal or infect, and suggests secure cloud storage from a reputable provider instead. Apply the same thinking here: customer files stay in the approved cloud or system, are opened there and are not downloaded to a personal device unless the policy allows it. Ban forwarding business email to personal addresses and saving customer photos to a personal camera roll.",
      ],
    },
    {
      h2: "Lost devices and the notification clock",
      body: [
        "A lost phone with business email on it can be an eligible data breach. Under section 26WE(2)(b) of the Privacy Act, information that is lost can be an eligible data breach where unauthorised access is likely to occur and a reasonable person would conclude it would be likely to result in serious harm. Encryption, a strong screen lock and fast remote sign-out all reduce the likelihood of access, which is why they belong in the policy. Whether the remedial action exception in section 26WF applies depends on the facts, so seek advice.",
        "Require the person to report a lost or stolen device the same day to the named contact. You then revoke sessions, reset the password and, where a work area is managed, wipe it. Put the right to do that in writing, limited to business data unless the person agrees otherwise, since wiping a personal phone can destroy private photos and may be a dispute waiting to happen.",
      ],
    },
    {
      h2: "When someone leaves",
      body: [
        "The policy should say that on the last day the person signs out of business accounts, removes the work profile or apps, deletes any business files and confirms in writing that nothing is kept. Pair this with the access removal steps in the [new starter and leaver access checklist](/templates/new-starter-and-leaver-access-checklist).",
      ],
    },
  ],
  checklistHeading: "BYOD rollout checklist",
  checklist: [
    "Choose one of the three models and write it at the top of the policy.",
    "List the data types allowed on personal devices and the ones that never are, such as health or financial records.",
    "Require a screen lock, full disk encryption, automatic updates and no jailbroken devices.",
    "Require multi-factor authentication on every business account used from a personal device.",
    "Provide separate work accounts and tell staff not to sign in with personal ones.",
    "Name the approved cloud storage and ban USB drives, personal email forwarding and personal cloud copies.",
    "Write the lost device process: report the same day, who is called, sessions revoked, passwords reset.",
    "State exactly what you may wipe and get each person's written agreement to it.",
    "Add the leaver steps: sign out, remove the work area, delete business files, confirm in writing.",
    "Keep a register of which personal devices access business data and review it every six months.",
  ],
  faqs: [
    {
      q: "Can I make staff use their own phone for work?",
      a: "You can ask, but a requirement to use personal equipment raises fairness and cost questions that employment advice should cover. Offering a company device, or paying an allowance, avoids many of the disputes this policy would otherwise have to settle.",
    },
    {
      q: "Can I remotely wipe an employee's personal phone?",
      a: "Only if the policy says so and the person has agreed. A wipe of the whole phone can delete private data, so most small businesses limit it to a managed work area or to business accounts and apps.",
    },
    {
      q: "Is a lost phone with business email always a notifiable breach?",
      a: "No. It depends on what information is on it, how likely unauthorised access is and whether serious harm is likely. Encryption and a fast sign-out reduce the likelihood, and the Privacy Act's assessment steps decide the rest.",
    },
    {
      q: "Do I need a management tool for BYOD?",
      a: "Not always. For a handful of people, enforced multi-factor authentication, encryption and a policy on where files live can be enough. A management tool helps once the group grows or the data is more sensitive.",
    },
  ],
  sources: [
    { label: "ASD: Protecting business and customer data, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-business-customer-data" },
    { label: "ASD: Protecting devices, systems and networks, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-devices-systems-and-networks" },
    { label: "ASD: Remote working security, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/remote-working-security" },
    { label: "Privacy Act 1988, Part IIIC, sections 26WE and 26WF (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/templates/acceptable-use-policy-template", "/templates/remote-work-security-policy-template", "/templates/ndb-notification-checklist", "/questions/what-is-a-notifiable-data-breach", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
