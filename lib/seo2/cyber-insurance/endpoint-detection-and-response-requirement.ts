import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "endpoint-detection-and-response-requirement",
  label: "EDR requirement",
  title: "EDR for Cyber Insurance: Antivirus vs EDR Explained",
  metaDescription: "Insurers now ask for endpoint detection and response, not just antivirus. What EDR is, how to word the answer, and managed options for small teams.",
  h1: "Endpoint detection and response: what the cyber insurance form is asking",
  intro: [
    "Many cyber insurance forms now ask whether you run endpoint detection and response (EDR), sometimes alongside a separate question about antivirus. EDR is software on each computer and server that watches what programs actually do, records it, and lets someone investigate and isolate a machine that has been taken over. Traditional antivirus mostly checks files against known bad signatures.",
    "This page explains the difference, what ASD says about EDR, how to read the wording on a form without ticking the wrong box, and the managed options a small business without a security team can use. General information, not insurance or legal advice.",
  ],
  sections: [
    {
      h2: "Antivirus and EDR do different jobs",
      body: [
        "Antivirus is built around recognising malicious files. ASD's small business handbook describes security software as tools that detect and remove malware by scanning for suspicious files and programs, and notes that modern Windows and Apple computers include built-in protection. That is a sound baseline, and it is not the same as EDR.",
        "ASD's guidance on EDR says the software typically produces a continuous stream of system behaviour logs and other telemetry, which supports detecting incidents by known indicators and, more importantly, discovering incidents with no previously known indicators. In practice that means catching an attacker who uses legitimate tools already on your machines, which a signature scan has nothing to match against.",
        "The second half of EDR is response. ASD describes investigation and response activities such as analysing several computers at once, blocking specific network connection attempts and isolating a compromised computer from the network. Isolating a laptop within minutes can be the difference between one infected machine and a whole office encrypted.",
      ],
    },
    {
      h2: "Why insurers ask",
      body: [
        "Attackers commonly take steps before anything is encrypted, such as stealing passwords, running administration tools and copying data out. Behaviour-based detection gives a chance to notice those steps. Insurers care because the speed of detection shapes how large a claim becomes.",
        "ASD's advisory on malware that hides itself recommends deploying EDR or a host-based intrusion prevention system on all workstations and on critical and high-value servers, because behaviour-based detection can catch malicious code that security vendors have not yet identified. The insurance question follows the same logic, even though the form is the insurer's own and not ASD's.",
      ],
    },
    {
      h2: "Reading the wording on the form",
      body: [
        "Questions differ, so read yours closely. Look for these variations:",
      ],
      bullets: [
        "Does the form say endpoint protection, antivirus, anti-malware or EDR? These are not interchangeable, and a yes to the first three is not a yes to EDR.",
        "Does it say all endpoints or critical endpoints? If you have four laptops and one is not enrolled, you cannot truthfully say all.",
        "Does it ask who monitors alerts, and whether that is a person or a service on a 24 hour basis? An EDR agent that raises alerts nobody reads is installed, but it is not detection.",
        "Does it include servers, mobile devices and Macs? Check that your product covers each operating system you actually use.",
      ],
    },
    {
      h2: "Options for a business with no security team",
      body: [
        "Small businesses generally take one of three routes. The first is the EDR features bundled with a business licence you may already hold, such as the security tier of your Microsoft 365 or Google Workspace plan or your existing endpoint product. Check which tier you have, whether the agent is installed on every device and whether the console is monitored.",
        "The second is a stand-alone EDR product managed by your IT provider, who watches the console as part of a monthly service. The third is a managed detection and response service, where an outside team reviews alerts and can isolate a device on your behalf. For a small team this is often the practical answer, because a tool nobody watches adds cost without adding protection.",
        "Whichever you choose, ask your provider in writing which devices are covered, who receives alerts, what happens out of hours and what they are authorised to do, such as isolating a computer, without calling you first.",
      ],
    },
    {
      h2: "Evidence that backs up your answer",
      body: [
        "Export the console's device list and compare it with your asset list. Anything missing is a gap to fix before you answer. Keep the export, the contract or service description that names the monitoring arrangement, and a note of the date. If an incident happens, the insurer and your response provider will want to know exactly what was installed on the affected machine and when the agent last reported in.",
        "Keep your answers consistent across forms. If the proposal says all endpoints are protected and the logs show three machines that stopped reporting last quarter, the difference is a claims problem, not a technical one. The duty of disclosure in section 21 of the Insurance Contracts Act 1984 turns on what you knew, or a reasonable person in your position would be expected to know, so a quick audit before signing protects you.",
      ],
    },
  ],
  checklistHeading: "Prepare your EDR answer",
  checklist: [
    "Write down the exact wording of the endpoint question on your form.",
    "List every computer, server and mobile device that holds business data.",
    "Find out what security product each one runs and whether it is antivirus or EDR.",
    "Export the console's device list and compare it with your asset list.",
    "Install or enrol any device that is missing, including laptops used at home.",
    "Confirm who receives alerts and who acts on them out of hours.",
    "Get written confirmation of what your IT provider or monitoring service will do on an alert.",
    "Check that the agent is set to update itself and that tamper protection is on.",
    "Remove or replace devices whose operating system no longer receives updates.",
    "Answer the form from the export, and keep the export with the proposal.",
  ],
  faqs: [
    { q: "Is Microsoft Defender enough to answer yes to EDR?", a: "Built-in Defender antivirus is not EDR. Microsoft sells endpoint detection and response capability in some business licences, and where that tier is enabled and monitored it can qualify. Check which licence you hold and ask your insurer or broker whether it satisfies the form." },
    { q: "Do small businesses really need EDR to be insured?", a: "Not always. Requirements depend on the insurer, the cover limit and your industry. Some forms ask for it above a certain limit and treat antivirus as enough below it. A broker can tell you which insurers accept your current setup." },
    { q: "What if our IT provider monitors it for us?", a: "That is often what the form is looking for. Get the arrangement in writing, including who is alerted, what hours it runs and what actions the provider may take, so your answer to who monitors is accurate." },
    { q: "Does EDR satisfy any Essential Eight control?", a: "Not directly. The Essential Eight maturity model has no EDR control, though its logging and incident response expectations are easier to meet with one. ASD lists EDR in its wider strategies to mitigate cyber security incidents." },
  ],
  sources: [
    { label: "ASD, strategies to mitigate cyber security incidents: mitigation details (EDR)", url: "https://www.cyber.gov.au/publication/strategies-to-mitigate-cyber-security-incidents-mitigation-details" },
    { label: "ASD advisory, digital camouflage: crypters make malware undetectable", url: "https://www.cyber.gov.au/advisory/digital-camouflage-crypters-make-malware-undetectable" },
    { label: "ASD small business cyber security handbook, protecting devices, systems and networks", url: "https://www.cyber.gov.au/publication/small-business-cyber-security-handbook/protecting-devices-systems-and-networks" },
    { label: "Insurance Contracts Act 1984, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2004A02944/latest/text" },
  ],
  related: ["/cyber-insurance", "/cyber-insurance/patching-requirement-for-cyber-insurance", "/cyber-insurance/multi-factor-authentication-requirement", "/templates/essential-eight-self-assessment-checklist", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
