import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "essential-eight-for-remote-and-hybrid-staff",
  label: "Remote and hybrid staff",
  title: "Essential Eight for Remote and Hybrid Staff",
  metaDescription: "How to apply the Essential Eight when staff work from home or use their own devices, including BYOD, home networks and personal phones, in plain terms.",
  h1: "Essential Eight for remote and hybrid staff and personal devices",
  intro: [
    "The Essential Eight applies to a device whether it sits in your office or a spare bedroom. ASD's model is written around systems and the accounts that use them, and a laptop that opens client files at a kitchen table is part of your system. The controls that matter most for remote work are patching, multi-factor authentication, restricted administrator rights and backups, because the office network no longer does any of that work for you.",
    "This page covers company laptops at home, staff who use personal devices, and the home network question. Read the current maturity model for exact wording, and treat this page as general information, not legal advice.",
  ],
  sections: [
    {
      h2: "What changes when work leaves the office",
      body: [
        "In an office, a firewall, a managed network and a nearby IT person provide protection that the person using the laptop never sees. At home none of that is there. The device itself, and the accounts it signs in to, must carry the protection. That is why the Essential Eight, which targets devices and accounts, suits remote work well.",
        "It also means you have less visibility. A laptop that has not connected to the office for six weeks may be missing updates, and you will not know unless a management tool tells you.",
      ],
    },
    {
      h2: "Company devices used at home",
      body: [
        "For devices you supply, the controls are the same as in the office, and the work is to prove them without being on site. Use a management service that reports update status, enforces disk encryption and the screen lock, and can remove a lost device. Keep administrator rights with your provider, not with the user, so that staff cannot install unapproved software.",
        "Sign-in to email and business apps should require multi-factor authentication regardless of location. Applying it everywhere is simpler than writing rules about where people may sign in from.",
      ],
    },
    {
      h2: "Personal devices and BYOD",
      body: [
        "A personal device is the hardest case, because you do not own it and cannot apply your usual settings. The model does not exempt such devices. You have three honest options. Provide a company device for anyone who handles sensitive data. Allow personal devices only through apps that keep business data inside a managed container. Or limit personal devices to web access with no files stored locally.",
        "Whichever you pick, write it into a short policy that staff accept. The [BYOD policy template](/templates/byod-policy-template) is a starting point. State the minimum requirements: current operating system, a passcode, encryption, no shared use of the device while logged in, and an agreement that you may remove business data if the device is lost.",
      ],
    },
    {
      h2: "Home networks",
      body: [
        "You cannot audit a staff member's router, and the model does not ask you to. Offer simple guidance instead: change the default router password, keep the router firmware updated, use a strong Wi-Fi passphrase and keep work devices off any shared or guest network. The stronger protection is to assume the home network is untrusted and rely on the device and account controls.",
      ],
    },
    {
      h2: "Backups, files and leavers",
      body: [
        "Remote staff often keep files in places you do not see, such as a desktop folder or a personal cloud account. Set a rule that business files live in your managed storage, and check that your backups cover that storage rather than the laptops. When someone leaves, remove their account access the same day and recover or wipe the company data from any device they used. See the [new starter and leaver checklist](/templates/new-starter-and-leaver-access-checklist).",
      ],
    },
  ],
  checklistHeading: "Remote and hybrid checklist",
  checklist: [
    "List who works remotely, on what device and how often.",
    "Supply company devices to anyone who handles sensitive client or financial data.",
    "Enrol every business device in a management service that reports update status.",
    "Turn on disk encryption and an automatic screen lock on all laptops.",
    "Require multi-factor authentication for all sign-ins, whatever the location.",
    "Keep administrator rights away from day-to-day user accounts.",
    "Write and issue a short BYOD policy with minimum device requirements.",
    "Share simple home router guidance with staff.",
    "Store business files only in managed storage that is backed up.",
    "Remove access and recover data on the day someone leaves.",
  ],
  faqs: [
    { q: "Does the Essential Eight cover staff working from home?", a: "Yes. The model covers the systems and accounts your business relies on, wherever they are used. A home laptop that opens business email is part of that environment." },
    { q: "Can staff use their own laptops?", a: "You can allow it, but you need a way to meet the controls on a device you do not own. Many small firms find it simpler to supply laptops for sensitive work and limit personal devices to browser access." },
    { q: "Do I need a VPN?", a: "A VPN is not one of the eight strategies. It can help protect access to internal systems, but device patching, administrator limits and MFA do more to reduce the common attack routes." },
    { q: "What if a personal phone is lost?", a: "If it holds business email or an authenticator, remove its access to your accounts and reset sign-in methods. A policy that allows you to wipe business data from the device makes this much easier." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD small business cyber security guidance", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
    { label: "OAIC, APP 11 security of personal information", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles/australian-privacy-principles-guidelines/chapter-11-app-11-security-of-personal-information" },
  ],
  related: ["/essential-eight/controls", "/templates/byod-policy-template", "/templates/remote-work-security-policy-template", "/essential-eight/controls/essential-eight-for-macs-and-mixed-fleets", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
