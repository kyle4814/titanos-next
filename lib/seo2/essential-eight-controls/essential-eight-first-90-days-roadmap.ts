import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "essential-eight-first-90-days-roadmap",
  label: "First 90 days roadmap",
  title: "Essential Eight: A First 90 Days Roadmap",
  metaDescription: "A sequenced 90 day plan for a business of 5 to 50 staff starting the Essential Eight: what to do in which order, and how to keep evidence as you go.",
  h1: "A first 90 days roadmap for the Essential Eight",
  intro: [
    "A business of five to fifty people can make real progress on the Essential Eight in three months if the work is sequenced. The order below puts visibility first, then the controls that stop the most common attacks, then the ones that take more planning. It targets maturity level one fully, with groundwork for level two.",
    "This is a suggested sequence, not an ASD publication, and your own timeline will depend on your size and starting point. Check the current maturity model for exact requirements. This is general information, not legal advice.",
  ],
  sections: [
    {
      h2: "Days 1 to 14: see what you have",
      body: [
        "Start with the scope and inventory. List devices, users and online services, name an owner for each control and choose a target level. Run a self-assessment against the current model to find the gaps. Everything later depends on this list, so resist the urge to start changing settings first.",
        "In the same fortnight, check that you have a working backup and find out when it was last restored. If the answer is never, schedule a test. See [scoping your environment](/essential-eight/controls/essential-eight-scoping-your-environment).",
      ],
    },
    {
      h2: "Days 15 to 40: sign-in and backups",
      body: [
        "Turn on multi-factor authentication for email, the accounting package, banking, the website admin and the domain registrar, then for every other service that holds client data. Move shared logins to named accounts. Then protect backups: separate them from the accounts staff use every day and complete a restore test with a written result.",
        "These two controls cost the least and cover the largest share of everyday attacks, which is why they come first. See [multi-factor authentication](/essential-eight/controls/multi-factor-authentication) and [regular backups](/essential-eight/controls/regular-backups-essential-eight).",
      ],
    },
    {
      h2: "Days 41 to 65: patching and administrator rights",
      body: [
        "Turn on automatic updates and set up a report that shows which devices are behind. Replace anything that no longer receives updates. Remove administrator rights from everyday accounts and create separate admin accounts for the few people who need them.",
        "Expect some friction here, because staff will notice when they can no longer install software on their own. Agree a simple request process in advance.",
      ],
    },
    {
      h2: "Days 66 to 80: macros and hardening",
      body: [
        "Block Office macros from the internet unless a specific, approved need exists. Apply the browser, Office and PDF hardening settings the model lists, and lock them so that users cannot change them. These are mostly configuration, and a management tool can push them to every device at once.",
      ],
    },
    {
      h2: "Days 81 to 90: application control and evidence",
      body: [
        "Application control is the most disruptive of the eight, so it comes last. Begin in audit mode, review what would have been blocked, and build the allowed list from real use before enforcing. Then gather evidence for every control into one folder, dated and named, and re-run the self-assessment to measure progress.",
        "Finish by setting a review date. The first 90 days build the position, and the quarterly review keeps it. See [application control](/essential-eight/controls/application-control) for how to introduce it.",
      ],
    },
  ],
  checklistHeading: "90 day checklist",
  checklist: [
    "Write the scope, inventory and target level in the first two weeks.",
    "Run a self-assessment and rank the gaps by control.",
    "Check backups exist and schedule a restore test.",
    "Enable MFA on email, finance, banking, website and domain accounts.",
    "Replace shared logins with named accounts.",
    "Protect backups from everyday accounts and record a restore test result.",
    "Turn on automatic updates and review the missing-update report weekly.",
    "Replace devices and software that no longer receive updates.",
    "Remove admin rights from day-to-day accounts and issue separate admin accounts.",
    "Block internet macros, apply hardening settings and begin application control in audit mode.",
    "Gather dated evidence for each control and repeat the self-assessment.",
    "Set a quarterly review date.",
  ],
  faqs: [
    { q: "Is 90 days realistic for a small business?", a: "For maturity level one on a small, current fleet, often yes. A larger fleet, old equipment or several platforms can take longer, and the roadmap should stretch to fit." },
    { q: "Why start with MFA and backups?", a: "They are comparatively quick to do and address common ways small businesses are harmed, such as stolen passwords and ransomware. Doing them first gives early protection while the longer jobs are planned." },
    { q: "Can I change the order?", a: "Yes. If a client contract asks for a specific control first, move it up. Keep the inventory step first, because the other steps depend on it." },
    { q: "What happens after day 90?", a: "Review, then consider level two. See the [guide to moving from level one to two](/essential-eight/controls/moving-from-maturity-level-one-to-two) and the [level two checklist](/essential-eight/controls/maturity-level-two-checklist)." },
  ],
  sources: [
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
    { label: "ASD Essential Eight overview", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight" },
    { label: "ASD small business cyber security guidance", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/small-business-cyber-security" },
  ],
  related: ["/essential-eight/controls", "/essential-eight/controls/maturity-level-one-checklist", "/templates/essential-eight-self-assessment-checklist", "/free-audit", "/book"],
  updated: "2026-12-01",
};

export default entry;
