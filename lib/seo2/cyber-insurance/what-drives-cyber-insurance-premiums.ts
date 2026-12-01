import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "what-drives-cyber-insurance-premiums",
  label: "What drives premiums",
  title: "What Drives Cyber Insurance Premiums for Small Business",
  metaDescription: "What insurers weigh when pricing cyber cover for an Australian small business: revenue, sector, records held, controls, claims history and the limit you pick.",
  h1: "What drives cyber insurance premiums, and which factors you can change",
  intro: [
    "Cyber insurance premiums are set from a mix of how large your exposure is, how likely a loss looks, and how much cover you ask for. Some of those factors are fixed by the kind of business you run. Others, mostly your security controls and the way you answer the form, are within your control.",
    "This page sorts the usual pricing factors into those two groups so you know where effort pays off. It gives no price figures, because quotes vary by insurer, by year and by what is happening in the claims market. General information, not advice.",
  ],
  sections: [
    {
      h2: "Factors that mostly come with the business",
      body: [
        "Annual revenue is the most common starting point. It is a rough measure of how much income an outage could stop and how attractive the business is to a criminal. Staff numbers and the number of locations add to it.",
        "Sector matters because some industries hold more sensitive data or depend more heavily on online systems. A medical practice, an accounting firm and an online shop each present a different loss pattern to an insurer, even at the same revenue.",
        "The volume and type of personal information you hold also drives price. Under the Privacy Act 1988, an entity that holds personal information and is covered by the Australian Privacy Principles must notify eligible data breaches, meaning unauthorised access or disclosure that a reasonable person would conclude is likely to result in serious harm. Health, identity and financial records raise the potential for serious harm, and so raise the cost of notification, response and third party claims.",
      ],
    },
    {
      h2: "Factors you can change",
      body: [
        "Controls are the main lever. Proposal forms ask about multi-factor authentication, backups, patching, endpoint protection, staff awareness and incident response. The Australian Signals Directorate's Essential Eight is a useful reference, since it names the controls and the order to approach them in. A business that can show the controls in place with evidence tends to be treated as a lower risk than one that cannot.",
        "Evidence matters as much as the control. A form answer backed by an admin console export, a backup restore test and a patch report is easier for a broker to present than a verbal assurance. Some insurers also run an external scan of your domain and internet-facing services before quoting, so exposed remote access or poor email authentication can show up before you say a word.",
      ],
      bullets: [
        "Multi-factor authentication on email, remote access and administrator accounts.",
        "Backups kept separate from the network, with restores tested and dated.",
        "Patching routines for operating systems, browsers and internet-facing devices.",
        "A written incident response plan with named contacts.",
        "Email authentication records on your domain: SPF, DKIM and DMARC.",
      ],
    },
    {
      h2: "Claims history and prior incidents",
      body: [
        "Past incidents, including ones that did not lead to a claim, are usually asked about. Under the duty of disclosure in section 21 of the Insurance Contracts Act 1984, you must disclose matters known to you that you know, or a reasonable person would know, are relevant to the insurer's decision. A prior breach or a circulating threat inside your systems is such a matter.",
        "Insurers look at what changed afterwards as much as what happened. A business that reports an incident, fixes the cause and documents the fix is in a better position than one that stays silent and is later found to have known.",
      ],
    },
    {
      h2: "Choices about the policy itself",
      body: [
        "Premium also moves with the limit, the excess, the retroactive date, the optional extensions and the sublimits. A higher excess lowers the premium and raises your share of a small claim. A broader extension for social engineering or business interruption adds to it. Compare quotes on the same limits and the same extensions, otherwise a cheaper quote may simply be narrower cover.",
        "When you are comparing, line up the ransomware sublimit, the waiting period and the exclusions as well as the price. A cheaper policy with a lower ransomware sublimit can cost more on the day you use it. See our page on [ransomware cover and sublimits](/cyber-insurance/ransomware-cover-and-sublimits).",
      ],
    },
    {
      h2: "What not to do to lower the price",
      body: [
        "Rounding an answer up, leaving out a known incident or describing a plan as a control all risk reducing a claim when it counts. Section 28 of the Act can reduce an insurer's liability to the amount it would have paid had the answer been right. The saving on premium is small next to that reduction.",
      ],
    },
  ],
  checklistHeading: "Improve your pricing position",
  checklist: [
    "Gather the facts that set price: revenue, staff numbers, locations and record types held.",
    "Switch on multi-factor authentication for email, remote access and administrators.",
    "Run and date a backup restore test, and keep the result.",
    "Apply outstanding updates to servers, firewalls and remote access devices.",
    "Publish SPF, DKIM and DMARC records for every domain you own.",
    "Write a one page incident response plan with phone numbers and the insurer's claims line.",
    "Collect console exports and reports as evidence for each form answer.",
    "Ask the broker to quote the same limit and extensions from every insurer.",
    "Compare sublimits, waiting periods and exclusions, not only the price.",
    "Disclose past incidents and what you changed afterwards.",
  ],
  faqs: [
    { q: "Does a bigger business always pay more?", a: "Usually the premium rises with revenue, staff and records held, but strong controls and a higher excess can offset part of it. Price depends on the insurer's view of your whole risk, not on one number." },
    { q: "Will better controls make cover cheaper?", a: "They can, and they also affect whether cover is offered at all. Insurers often make controls such as multi-factor authentication a condition, so they matter for access first and price second." },
    { q: "Do insurers scan my domain before quoting?", a: "Some do, using external scans of internet-facing services and email settings. A free check of your own domain, such as our [email security scan](/scan), shows what such a scan can see." },
    { q: "Why did my renewal price change when nothing happened to me?", a: "Renewal pricing reflects the insurer's wider claims experience and appetite as well as your own risk. Compare the wording and sublimits again, since insurers also narrow terms at renewal." },
  ],
  sources: [
    { label: "Privacy Act 1988, Part IIIC notifiable data breaches, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "ASD Essential Eight maturity model", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/essential-eight/essential-eight-maturity-model" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/ransomware-cover-and-sublimits", "/cyber-insurance/how-to-read-a-cyber-insurance-proposal-form", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
