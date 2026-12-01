import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "remote-work-security-policy-template",
  label: "Remote work security policy template",
  title: "Remote Work Security Policy Template for Small Business",
  metaDescription: "A remote work security policy template for Australian small business: home router and wifi rules, shared devices, printing, public wifi and video meetings.",
  h1: "A remote work security policy template for Australian small business",
  intro: [
    "Working from home moves your business onto a network you do not control, in a room you cannot see, using equipment that may be shared with a family. A remote work security policy tells staff how to close that gap: how to set up the home router, who may use the work laptop, what to do about printing and where it is safe to open customer files.",
    "The ASD's small business handbook has a dedicated page on remote working security, and this template follows it, adding the points a policy needs that a guide does not, such as printing and paper. General information, not legal advice.",
  ],
  sections: [
    {
      h2: "The home network",
      body: [
        "ASD says home environments may not have the protections of an office network, and that criminals target weaker networks. Its steps for the router and wifi are specific, so the policy can ask for them one by one: change the default wifi name and password, change the router's default username and password, use the strongest wifi encryption available, keep the router up to date, disable remote management and Universal Plug and Play, and enable guest wifi if required.",
        "ASD also suggests segmenting the network by purpose or device, for example putting smart home devices on a separate network from your main one. For a small business that cannot inspect every home setup, a one-page home network checklist that each person completes and signs on joining is a realistic control.",
      ],
    },
    {
      h2: "Shared devices and household members",
      body: [
        "The simplest rule is that the work laptop is used by the worker alone. If a partner or child uses it for homework, a browser session, a saved password or an open customer file is one click away. Where staff must use a family computer, require a separate user account, a screen lock that engages in minutes and sign-in through the work account only, with no saved passwords. Make clear that this is a fallback, not the standard.",
        "Lock the screen whenever the person steps away, including at home, since a visitor or tradesperson can see a customer's details on an unattended monitor.",
      ],
    },
    {
      h2: "Printing and paper",
      body: [
        "Printing is where a digital policy leaks into the physical world. A printed customer file can sit on a desk for months. A sound default is no printing of customer records at home. If it is unavoidable, the policy should say what may be printed, where the paper is stored and how it is destroyed or returned. APP 11.2 requires a covered business to take reasonable steps to destroy or de-identify personal information it no longer needs, and that includes paper at a staff member's house.",
      ],
    },
    {
      h2: "Public wifi, travel and meetings",
      body: [
        "ASD's advice is to avoid public wifi for work where possible and to use a trusted network or a personal hotspot instead. If staff must use public wifi, they should limit what they access and avoid logging in to accounts or making payments. The same page says to avoid accessing sensitive information in public places where someone can see the screen.",
        "For online meetings, ASD says to use secure settings such as passwords or waiting rooms, to check for unknown participants and to be aware of what is visible on screen. A plain background and a tidy desk are part of the policy for anyone who handles client information on camera.",
      ],
    },
    {
      h2: "Backups and file transfer",
      body: [
        "ASD recommends regular backups so data can be recovered after a loss or an incident, and secure cloud storage in place of USB drives for moving files. Say in the policy that work is saved to the approved cloud location, not to the laptop's desktop, so a lost or broken device does not take the only copy with it.",
      ],
    },
  ],
  checklistHeading: "Remote work set-up checklist",
  checklist: [
    "Change the router's default wifi name and password, and its administrator username and password.",
    "Use the strongest wifi encryption the router offers and install its latest firmware update.",
    "Turn off remote management and Universal Plug and Play on the router.",
    "Put smart home devices and visitors on a guest or separate network.",
    "Use the work laptop alone, and lock the screen whenever you step away.",
    "Sign in with the work account only, and use multi-factor authentication on every business login.",
    "Do not print customer records at home unless the policy allows it, and store any paper out of sight.",
    "Avoid public wifi for work, and use a personal hotspot when you must connect away from home.",
    "Save work files to the approved cloud storage, not to the desktop or a USB drive.",
    "Set a password or waiting room for meetings and check who has joined before sharing your screen.",
    "Tell the named contact the same day if a device is lost, stolen or behaving oddly.",
  ],
  faqs: [
    {
      q: "Do staff need a VPN to work from home?",
      a: "Not necessarily. The ASD small business guidance focuses on securing the router, avoiding public wifi, using multi-factor authentication and using cloud services with sound security. A VPN can help in some set-ups, but it does not replace those basics.",
    },
    {
      q: "Can staff use their own laptop at home?",
      a: "They can if your policy allows it. See the [BYOD policy template](/templates/byod-policy-template) for the conditions to set on personal equipment, including encryption, updates, separate work accounts and what happens when someone leaves.",
    },
    {
      q: "Is it safe to work from a cafe?",
      a: "It carries more risk than a home or office. ASD advises avoiding sensitive work on public wifi and in places where people can see your screen. A personal hotspot and a privacy screen reduce the exposure.",
    },
    {
      q: "Who is responsible if a home router is hacked?",
      a: "Responsibility for protecting customer information stays with the business under APP 11.1 if the Privacy Act applies to you. A signed home network checklist and a clear process for reporting problems show you took reasonable steps.",
    },
  ],
  sources: [
    { label: "ASD: Remote working security, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/remote-working-security" },
    { label: "ASD: Protecting devices, systems and networks, small business handbook (cyber.gov.au)", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-devices-systems-and-networks" },
    { label: "Privacy Act 1988, Schedule 1, APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/templates/byod-policy-template", "/templates/acceptable-use-policy-template", "/templates/staff-cyber-security-training-checklist", "/essential-eight/controls/multi-factor-authentication", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
