import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "what-cyber-insurance-covers-and-excludes",
  label: "Covers and excludes",
  title: "What Cyber Insurance Covers and Excludes in Australia",
  metaDescription: "First party and third party cyber insurance cover, common exclusions such as war, infrastructure and prior acts, and how to check a policy before you need it.",
  h1: "What cyber insurance covers, and what it commonly excludes",
  intro: [
    "Cyber insurance pays for some of the costs of a cyber incident, and the parts it does not pay for are set by exclusions in your own policy wording. Two policies called cyber insurance can differ a great deal, so the reliable answer is in the wording you hold. This page covers the usual structure and the exclusions worth finding before an incident.",
    "General information, not insurance or legal advice.",
  ],
  sections: [
    {
      h2: "First party and third party cover",
      body: [
        "Most cyber policies are built from two kinds of cover. First party cover pays your own costs. Business.gov.au describes cyber insurance as covering costs to do with cyber extortion or ransomware, interruptions to your business because of a cyber event, network security and data breaches including data recovery costs, and inadvertent loss or release of customer personal information.",
        "Third party cover responds when someone else claims against you, such as a customer whose information was exposed. It typically involves legal defence costs and any amounts you are legally liable to pay, subject to the limits and exclusions. Whether regulatory investigation costs, fines or penalties are covered depends on the wording and on the law, so ask directly.",
      ],
      table: {
        caption: "Typical cyber insurance sections (check your own wording)",
        head: ["Section", "What it generally responds to", "Question to ask"],
        rows: [
          ["Incident response (first party)", "Forensic investigators, legal advice, notifying customers, credit monitoring or call centre costs", "Do I have to use your panel providers, and is there a limit per item?"],
          ["Business interruption (first party)", "Lost income and extra costs while systems are down", "What is the waiting period, and does it cover a supplier or cloud outage?"],
          ["Extortion (first party)", "Negotiation and payment demands from attackers", "Under what conditions is a payment considered, and does the insurer need to approve it?"],
          ["Data restoration (first party)", "Cost of rebuilding data and systems", "Does it pay to improve the system, or only to restore it as it was?"],
          ["Privacy and network liability (third party)", "Claims by customers or others after a breach", "Are fines, penalties or regulatory costs included?"],
          ["Funds transfer or social engineering", "Money lost to fraud such as a fake invoice", "Is it in the base policy or an add-on with its own sublimit?"],
        ],
      },
    },
    {
      h2: "Common exclusions to look for",
      body: [
        "Exclusions differ by insurer, but the same categories appear often. Ask your broker to explain each one with an example.",
      ],
      bullets: [
        "War and state-backed attacks. Lloyd's requires standalone cyber policies written in its market to carry a clause excluding losses from state-backed cyber-attacks, in addition to any war exclusion, and says the clause must exclude war whether declared or not, set out how attacks are attributed to a state, and define its terms. If you buy through a Lloyd's insurer, expect a clause of this kind.",
        "Infrastructure failure. Wordings commonly exclude outages of power, telecommunications or internet services outside your control. Check how yours treats an outage at a cloud supplier you depend on.",
        "Prior acts and known circumstances. A policy generally does not cover something that happened or that you knew about before the cover started, and may carry a retroactive date. A hidden intrusion that began before the date may not be covered even if you find it afterwards.",
        "Failure to maintain security. Some wordings exclude or reduce cover where agreed controls were not in place, such as multi-factor authentication or backups. See our pages on those requirements.",
        "Physical damage, betterment and fines. Typical exclusions include damage to hardware, the cost of upgrading systems beyond what was lost, and amounts that cannot lawfully be insured.",
        "Unencrypted devices or unsupported software, in some wordings.",
      ],
    },
    {
      h2: "What Australian insurance law adds",
      body: [
        "The Insurance Contracts Act 1984 sets some rules that sit behind the policy wording. Section 13 implies a duty of utmost good faith in every contract of insurance. Section 21 gives the insured a duty to disclose matters it knows, or a reasonable person in its circumstances would be expected to know, are relevant to the insurer's decision whether to accept the risk and on what terms. Section 28 sets the insurer's remedies for a failure of that kind: if it was fraudulent the insurer may avoid the contract, and otherwise the insurer's liability is reduced to the amount that would place it where it would have been without the failure.",
        "Two other sections matter for claims. Section 40 deals with liability policies where cover depends on a claim being notified within the policy period: if you notify facts that might give rise to a claim as soon as reasonably practicable after becoming aware of them and before the cover expires, the insurer cannot refuse the later claim only because it was made after the policy ended. Section 54 limits an insurer's ability to refuse a claim because of something the insured did after the contract was made. Take advice on your own facts.",
      ],
    },
    {
      h2: "Check a policy before you need it",
      body: [
        "Read the schedule for limits, sublimits, excess and waiting periods, then the definitions, because a term such as cyber event decides what triggers cover. Ask what the policy requires of you after an incident: how quickly to notify, whether you must use its providers, and what you must not do, such as admit liability or settle a claim without the insurer's consent.",
        "Insurance does not stop an incident, and it does not replace your Privacy Act obligations to protect personal information and notify eligible data breaches.",
      ],
    },
  ],
  checklistHeading: "Questions to ask before you buy or renew",
  checklist: [
    "Get the full policy wording and schedule, not only the summary.",
    "List which first party sections are included and the limit and waiting period for each.",
    "Confirm whether social engineering and funds transfer fraud are covered, and any sublimit.",
    "Ask how the policy treats fines, penalties and regulatory investigations.",
    "Read the war and state-backed attack exclusion and ask for an example.",
    "Check the retroactive date and how known circumstances are treated.",
    "Look for any condition tied to controls such as multi-factor authentication or backups.",
    "Find the notice requirements, the claims line and any panel providers.",
    "Check whether suppliers or cloud providers are covered when they fail.",
    "Put the notice conditions and claims line in your incident response plan.",
  ],
  faqs: [
    { q: "Does cyber insurance cover a ransom payment?", a: "Some policies cover extortion costs, usually with conditions and the insurer's involvement. ASD advises never paying a ransom because paying may not restore access or stop data being leaked. Check your wording and talk to the insurer before any payment." },
    { q: "Will cyber insurance pay my Privacy Act fine?", a: "It depends on the wording and on the law about insuring penalties. Some policies cover regulatory investigation costs and some cover civil penalties where insurable. Ask your broker to confirm what yours says." },
    { q: "Is a business policy or a professional indemnity policy better for a cyber event?", a: "They respond to different things, and many professional indemnity policies limit or exclude cyber events. Ask for the cyber section of each in writing before deciding." },
    { q: "Are small businesses covered for mistakes by staff?", a: "Many cyber policies cover incidents caused by staff mistakes, such as clicking a phishing link, but wording differs. Check how the definitions treat human error and what happens if controls were not followed." },
  ],
  sources: [
    { label: "business.gov.au, types of business insurance (cyber insurance)", url: "https://business.gov.au/risk-management/insurance/business-insurance" },
    { label: "Insurance Contracts Act 1984 (sections 13, 21, 28, 40 and 54), Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
    { label: "Lloyd's Market Bulletin Y5381, state backed cyber-attack exclusions", url: "https://assets.lloyds.com/media/e9a4058c-4c25-48d6-99d3-0c466987e099/Y5381%20Market%20Bulletin%20-%20Cyber-attack%20exclusions.pdf" },
    { label: "ASD, ransomware guidance", url: "https://www.cyber.gov.au/threats/types-threats/ransomware" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/multi-factor-authentication-requirement", "/cyber-insurance/backups-requirement-for-cyber-insurance", "/cyber-insurance/incident-response-plan-requirement", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
