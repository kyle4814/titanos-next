import type { Seo2Entry } from "@/lib/seo2/types";

const CYBER = "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight";

const entry: Seo2Entry = {
  slug: "online-retailers",
  label: "Online retailers",
  title: "Essential Eight for Online Retailers and E-commerce",
  metaDescription: "How ASD's Essential Eight maturity level one applies to an Australian online store: platform updates, plugins, staff roles, customer logins and backups.",
  h1: "The Essential Eight for online retailers",
  intro: [
    "An online retailer should reach Essential Eight maturity level one, and for a store the two most telling items are multi-factor authentication on the admin side and fast updates for the shop software and its plugins. ASD's level one targets opportunistic attackers, and an online shop is a public target that those attackers scan constantly.",
    "This page covers what the level one requirements mean for a store on a hosted platform or a self-managed site, what customer data you hold and when the Privacy Act applies, what ASD says about customer logins, and a checklist.",
  ],
  sections: [
    {
      h2: "A shop is an online service in ASD's terms",
      body: [
        "ASD's maturity model separates online services from the computers staff use. A shop that you run, on your own server or a hosted platform with your own code and plugins, is an online service, and the model holds those to a stricter patch timeline than office software: within 48 hours when a vendor rates a vulnerability critical or a working exploit exists, and within two weeks otherwise.",
        "If you use a fully hosted platform, the provider patches the core and you remain responsible for the pieces you add: themes, plugins, apps, scripts from third parties and the staff accounts that log in. Most store compromises start there.",
      ],
    },
    {
      h2: "What a retailer holds",
      body: [
        "A store holds customer names, delivery and billing addresses, email addresses, phone numbers, order histories and, where you run accounts, passwords or password hashes. Marketing lists and abandoned cart data add behavioural detail. Card numbers should sit with your payment provider rather than in your database, and the simplest way to reduce risk is to avoid storing what you do not need.",
        "The business also holds supplier terms, stock and pricing, and the staff and contractor accounts for the shop, email, advertising platforms and marketplaces.",
      ],
    },
    {
      h2: "Level one, strategy by strategy, for a store",
      body: [
        "These items summarise ASD's November 2023 level one requirements for an online retailer.",
      ],
      bullets: [
        "**Multi-factor authentication.** For the shop admin, email, payment provider, marketplace and advertising accounts, domain registrar and hosting. Level one also covers customers: where an online customer service holds sensitive customer data, customers are to be authenticated with multi-factor authentication.",
        "**Patch applications.** The platform, themes and plugins you run within 48 hours for critical or exploited flaws and two weeks otherwise, and abandoned plugins removed. Browsers, office software and PDF readers within two weeks.",
        "**Patch operating systems.** A server you manage within 48 hours for critical flaws and two weeks otherwise. Office computers within one month.",
        "**Application control.** On workstations used to manage the store, so only approved software runs.",
        "**Restrict Microsoft Office macros.** Block macros in files from the internet, since wholesale price lists and bulk order sheets from suppliers are opened by whoever handles stock that day.",
        "**User application hardening.** Harden the browsers used to log in to the shop admin, so a staff member checking an advertising dashboard cannot be served a malicious advertisement in the same session that holds the store's admin cookie.",
        "**Restrict administrative privileges.** Give staff roles with only what they need: the person packing orders does not need to change payment settings or add new admins.",
        "**Regular backups.** Product data, orders, theme files and settings backed up, with restore tested and the backup out of reach of the shop admin login.",
      ],
    },
    {
      h2: "Customer accounts and what to ask of customers",
      body: [
        "ASD's level one expects multi-factor authentication to be available for customers where the service holds sensitive customer data. For many shops that means offering an authenticator or one-time code option, or letting customers check out as a guest so you hold less. Weigh sensitivity honestly: an account holding addresses and order history is less sensitive than one holding health or financial records, but both are targets for credential stuffing.",
        "Limit what each account reveals, show only the last digits of anything you store, and delete old guest data that you no longer need. APP 11.2 requires a covered business to destroy or de-identify personal information it no longer needs unless a law requires retention.",
      ],
    },
    {
      h2: "Privacy Act and your lists",
      body: [
        "A retailer with annual turnover of AU$3 million or less is normally a small business operator and outside the Act, but section 6D takes a business out of the exemption if it discloses personal information about another individual for a benefit, service or advantage, or provides one to collect personal information. Selling, swapping or renting a customer list can therefore bring the Act in, as can being a Commonwealth contractor. Above the threshold, APP 11 applies and the notifiable data breaches scheme can require notification of an eligible data breach. General information, not legal advice.",
      ],
    },
  ],
  checklistHeading: "Online retailer's Essential Eight checklist",
  checklist: [
    "List every system and account behind the store: platform, hosting, domain registrar, payment provider, email, marketplaces, advertising and shipping tools.",
    "Turn on multi-factor authentication for every admin and staff login, starting with email and the domain registrar.",
    "Offer customers multi-factor authentication or a guest checkout, and set rate limits on login attempts.",
    "Review every plugin, theme and app, remove those you do not use or that are no longer maintained, and turn on automatic updates where safe.",
    "Set a rule that critical updates for the shop software are applied within 48 hours, and others within two weeks.",
    "Give staff named accounts with roles that match their jobs, and remove access the day someone leaves or a contractor finishes.",
    "Keep payment card data with your payment provider and do not store card numbers or security codes yourself.",
    "Update the computers that manage the store within one month, and block macros in the supplier spreadsheets they open.",
    "Back up the shop data and files, store a copy the admin login cannot delete, and practise a restore to a test copy.",
    "Decide how long you keep guest and old customer data, and delete what you no longer need.",
  ],
  faqs: [
    {
      q: "Do I need the Essential Eight for a small online shop?",
      a: "It is not a legal requirement for a private business. It is a well-regarded baseline, and a marketplace, wholesaler or insurer may ask what controls you have.",
    },
    {
      q: "Who patches a hosted store platform?",
      a: "The provider patches the core service. You are responsible for plugins, apps, themes, custom code and the accounts that log in.",
    },
    {
      q: "Do I have to offer customers multi-factor authentication?",
      a: "ASD's level one covers authenticating customers to online services that hold sensitive customer data. It is a maturity model, not a law, so judge sensitivity and offer it where the data warrants.",
    },
    {
      q: "Does selling an email list affect my Privacy Act position?",
      a: "It can. Disclosing personal information for a benefit removes the small business exemption under section 6D. Seek advice before selling or swapping a list.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight", url: CYBER },
    { label: "ASD: Essential Eight maturity model", url: `${CYBER}/essential-eight-maturity-model` },
    { label: "ASD: Implementing multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
    { label: "ASD: Patching applications and operating systems", url: "https://www.cyber.gov.au/publication/patching-applications-and-operating-systems" },
    { label: "Privacy Act 1988, sections 6D and 26WE and APP 11 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
  ],
  related: ["/guides/essential-eight-small-business", "/guides/email-security-small-business-australia", "/products/essential-eight-ml1-checklist", "/privacy-act", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
