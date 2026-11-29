import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "builders-and-construction",
  label: "Builders and construction",
  title: "Essential Eight for Builders and Construction Firms",
  metaDescription: "What ASD's Essential Eight maturity level one means for a builder: site devices, progress claim fraud, shared project tools, a checklist and sources.",
  h1: "The Essential Eight for builders and construction firms",
  intro: [
    "A builder should aim for Essential Eight maturity level one on all eight strategies, and put multi-factor authentication on email and project software first. The Australian Signals Directorate (ASD) wrote level one for the opportunistic attacker who logs in with a stolen password or exploits software that was never updated, and that is the attacker a building business is most likely to meet.",
    "Construction firms are often thought of as low technology, yet the work now runs on phones, tablets, cloud drawings, estimating software and shared inboxes. This page explains what level one asks of a builder, where the risk sits on a job site, and a checklist you can work through with your office and your site supervisors.",
  ],
  sections: [
    {
      h2: "What a building business holds",
      body: [
        "A residential or commercial builder holds more personal and commercial information than most owners realise: client names, addresses and contact details, copies of identity documents for contracts, architectural plans that show how a house is laid out and where it is, tender pricing, subcontractor ABNs, licence numbers and insurance certificates, and the bank details of every supplier and trade you pay.",
        "Payroll and site induction records add employee tax file numbers, emergency contacts and sometimes medical information about injuries. Much of this travels by email between the office, site supervisors, suppliers, certifiers and clients, so a single compromised mailbox exposes the lot.",
      ],
    },
    {
      h2: "The attack that matches the trade",
      body: [
        "The costly incident in construction is usually payment redirection. An attacker who can read a mailbox sees an approved progress claim or supplier invoice, then sends a believable message from the same address asking that the next payment go to a new account. Nothing is hacked in a technical sense: someone has the password, and a stolen password is exactly the weakness ASD describes at level one.",
        "ASD's level one description names credentials that are \"stolen, reused, brute forced or guessed\". Multi-factor authentication on email and the project platforms is the single control that most directly closes that route, and our guide to [invoice fraud and email scams in Australia](/guides/invoice-fraud-email-scams-australia) covers the payment side.",
      ],
    },
    {
      h2: "Level one, strategy by strategy, for a builder",
      body: [
        "ASD's maturity model lists the level one requirements. Here is how each lands in a building business.",
      ],
      bullets: [
        "**Multi-factor authentication.** Required for online services that hold sensitive business data, including third-party ones: email, accounting, estimating, project management, drawing storage and the supplier portals you order through.",
        "**Patch applications.** Browsers, office suites, PDF readers and email clients are updated within two weeks, and anything the vendor no longer supports is removed. Tablets used on site for plans count in practice, so switch on automatic updates.",
        "**Patch operating systems.** Office computers and any server are patched within one month, and internet-facing equipment such as the office router within 48 hours when a vulnerability is critical.",
        "**Application control.** On office workstations, only approved software can run, which stops a downloaded file from a fake drawing link.",
        "**Restrict Microsoft Office macros.** Block macros in files from the internet, which matters because tender and quote documents arrive from strangers all day.",
        "**User application hardening.** Browsers do not run Java or web advertisements, and staff cannot change browser security settings.",
        "**Restrict administrative privileges.** The owner or office manager keeps a separate administrator account and does not read email while logged in with it.",
        "**Regular backups.** Plans, contracts, photographic records and accounts are backed up, a restore is tested, and ordinary users cannot delete the backups.",
      ],
    },
    {
      h2: "Site devices and shared logins",
      body: [
        "The practical gap in most builders is the shared login: one tablet, one project account, one password that supervisors and subcontractors all know. Shared logins make multi-factor authentication awkward and make it impossible to tell who changed a drawing or approved a variation. Give each person an account, give subcontractors limited access to the folders they need, and remove access when the job closes.",
        "Phones and tablets carry the same email access as the office computer, so a lost device is a data incident. Use a screen lock, device encryption and the ability to wipe a lost device remotely, and tell staff to report a loss straight away.",
      ],
    },
    {
      h2: "Where the Privacy Act fits",
      body: [
        "The Privacy Act 1988 applies to businesses with an annual turnover above AU$3 million, and to smaller businesses that fall into a listed category. A small builder under the threshold is usually outside it, but one that trades in personal information, or contracts to a Commonwealth agency, may not be: see [section 6D](https://www.legislation.gov.au/C2004A03712/latest/text). A firm covered by the Act must take reasonable steps to protect personal information under APP 11, and the Act says those steps include technical and organisational measures.",
        "The Essential Eight is not named in the Act, but it is the Government's published baseline, so it is a sensible yardstick for reasonable. Many clients, councils and insurers also ask contractors about their security in tender questionnaires, so a documented level one position helps in practice whatever your size. General information, not legal advice.",
      ],
    },
  ],
  checklistHeading: "Builder's Essential Eight checklist",
  checklist: [
    "List every system that holds client or supplier data: email, accounting, estimating, project management, drawing storage, payroll and every phone, tablet and laptop.",
    "Turn on multi-factor authentication for each, starting with email, and use an authenticator app instead of text messages where the service allows it.",
    "Replace shared logins with one account per person, and give subcontractors access only to the job folders they need.",
    "Add a rule that any change to a supplier or subcontractor bank account is confirmed by phone on a number you already hold.",
    "Switch on automatic updates for computers, tablets, phones, browsers and PDF software, and retire anything unsupported.",
    "Check the office router and any remote access tool are updated, and remove remote access nobody uses.",
    "Block Office macros in files from the internet and disable them for staff who have no need for them.",
    "Keep an administrator account separate from the account used for email, and limit who holds it.",
    "Back up plans, contracts and accounts, keep one copy staff cannot delete, and restore a sample file to prove it works.",
    "Set screen locks and remote wipe on site devices, and write down who to call when one is lost.",
    "Close project and supplier portal accounts when a job ends or a person leaves.",
  ],
  faqs: [
    {
      q: "Does a small builder have to follow the Essential Eight?",
      a: "No general law requires it for a private builder. ASD notes an assessment can be required by a government directive, a regulator or a contract, so check tender conditions, head contractor terms and insurance forms.",
    },
    {
      q: "What should a builder do first?",
      a: "Turn on multi-factor authentication for email and for the cloud tools that hold plans and money details. It is quick, and it addresses the stolen-password route behind most payment redirection.",
    },
    {
      q: "Do site tablets and phones count?",
      a: "ASD's model speaks of workstations and online services, but a tablet that opens your email and drawings is part of the same exposure. Update it, lock it and be able to wipe it.",
    },
    {
      q: "Is the Privacy Act relevant to a builder?",
      a: "It depends on turnover and activities. A business above AU$3 million is covered, and some smaller ones are too. Check section 6D, or ask the OAIC or a lawyer about your own position.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "ASD: Implementing multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
    { label: "ASD: Small business hub", url: "https://www.cyber.gov.au/small-business-hub" },
    { label: "Privacy Act 1988, section 6D and Schedule 1 APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/industries/builders", "/guides/essential-eight-small-business", "/guides/invoice-fraud-email-scams-australia", "/products/essential-eight-ml1-checklist", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
