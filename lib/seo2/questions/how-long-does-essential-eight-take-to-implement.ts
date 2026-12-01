import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "how-long-does-essential-eight-take-to-implement",
  label: "How long does Essential Eight take?",
  title: "How Long Does the Essential Eight Take to Implement?",
  metaDescription: "The time depends on size, devices, cloud tools and starting point, not a fixed number. See the factors that drive effort and how to plan a realistic path.",
  h1: "How long does the Essential Eight take to implement?",
  intro: [
    "There is no standard duration, and anyone who quotes one without looking at your systems is guessing. How long it takes depends on how many devices and accounts you run, how much you already have in place, whether your software is current and how much of the work you do yourself. A small business with modern cloud tools and a tidy starting point has a lighter job than one with old machines and shared logins.",
    "Neither the Australian Signals Directorate (ASD) nor the Essential Eight guidance publishes a timeframe, so this page does not invent one. It sets out the factors that drive effort, which strategies tend to take longest and how to plan so that you see progress early.",
  ],
  sections: [
    {
      h2: "The factors that decide the effort",
      body: [
        "Think of the work as a product of size, starting point and complexity. Each factor below pushes the effort up or down.",
      ],
      bullets: [
        "Number of devices and accounts. Every laptop, server, phone and user account is something to patch, harden or protect.",
        "Starting point. A business that already uses multi-factor authentication and automatic updates has fewer gaps to close.",
        "Age and mix of systems. Unsupported operating systems and old line-of-business software are the slowest items, because they may need replacing.",
        "Where systems run. Cloud services such as Microsoft 365 or Google Workspace carry many controls as settings you can switch on. Self-hosted servers need more hands-on work.",
        "Who does the work. Time depends on whether a skilled person has hours free, and on whether an outside provider is engaged.",
        "Change tolerance. Staff need notice and support for changes such as new sign-in steps or blocked macros.",
      ],
    },
    {
      h2: "Which strategies usually take longest",
      body: [
        "Some of the eight are quick settings changes. Multi-factor authentication and macro restrictions can often be turned on in a short work session, though rollout to staff takes longer than the configuration. Patching is a habit more than a project: the first pass can be sizeable, then it becomes routine.",
        "Application control, which allows only approved programs to run, usually takes the most planning, because you need to learn what software the business really uses and test before enforcing. Restricting administrator privileges can also take time where staff have long relied on full access. Backups need a working restore test, which is the step people tend to leave out.",
      ],
    },
    {
      h2: "A realistic way to stage it",
      body: [
        "Rather than aim at every strategy at once, group the work in three passes. The first pass takes the settings that cost little and protect a lot, namely multi-factor authentication, automatic updates and tested backups. The second pass deals with administrator rights, macros and application hardening. The third pass introduces application control and closes the gaps against the maturity model, then collects evidence.",
        "Staging gives you something finished each pass and a point where you can stop and check the results. It also keeps the disruption to staff manageable. Our guide to [maturity level one](/questions/what-is-essential-eight-maturity-level-one) lists the controls each pass is aiming for.",
      ],
    },
    {
      h2: "Why the finish line keeps moving",
      body: [
        "Implementation is not a one-off event. ASD updates the maturity model from time to time, new devices join the business, and software reaches end of support. The work after the first pass is maintenance, which is mostly keeping patches current, reviewing who holds admin rights and repeating the backup restore test. Budget a small, regular amount of time for that rather than treating the project as finished.",
      ],
    },
    {
      h2: "Getting an honest estimate",
      body: [
        "A useful estimate starts from a baseline: an inventory of devices and accounts, and a gap list against the maturity level you want. With that in hand, an internal owner or provider can state effort as a range tied to the number of items to fix. If a quote arrives without a baseline, ask what it assumes. You can start with a [free audit](/free-audit) to see where the gaps are.",
      ],
    },
  ],
  checklistHeading: "Checklist to plan your timeline",
  checklist: [
    "Count devices, user accounts, servers and cloud services in use.",
    "Choose the target maturity level, usually level one for a first pass.",
    "List which strategies you already meet and which have gaps.",
    "Identify unsupported or very old software and decide to replace or isolate it.",
    "Decide who owns the work and how many hours they can give each week.",
    "Plan three passes: quick settings, privileges and hardening, then application control.",
    "Tell staff what is changing and when, before each change goes live.",
    "Run a backup restore test and record the result.",
    "Set a recurring monthly slot for patch and access review.",
    "Re-estimate after the first pass using what you learned.",
  ],
  faqs: [
    {
      q: "Is there an official timeframe for the Essential Eight?",
      a: "ASD does not publish one for private business. Where a contract sets a deadline, that deadline comes from the contract.",
    },
    {
      q: "Can a very small business do it quickly?",
      a: "A small business on current cloud tools can have less to change, and a basic level can come faster. Old equipment and unsupported software are what slow it down.",
    },
    {
      q: "Do I need an outside provider?",
      a: "Not necessarily. Some businesses do the settings work in house. Specialist help is useful for application control, for evidence and for independent assessment.",
    },
    {
      q: "What is the quickest first step?",
      a: "Turn on multi-factor authentication for email and remote access, switch on automatic updates and confirm you can restore a backup.",
    },
  ],
  sources: [
    { label: "ASD: Essential Eight (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD: Essential Eight maturity model (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD: small business cyber security guidance (cyber.gov.au)", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
  ],
  related: ["/guides/essential-eight-small-business", "/products/essential-eight-ml1-checklist", "/questions/what-is-essential-eight-maturity-level-one", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
