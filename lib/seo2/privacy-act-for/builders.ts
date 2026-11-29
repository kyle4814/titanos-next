import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "builders",
  label: "Builders and construction firms",
  title: "Privacy Act for Builders and Construction Firms",
  metaDescription: "Builders pass AU$3m turnover faster than most trades, and one year over the line ends the small business exemption. What it means for plans, finance and sites.",
  h1: "The Privacy Act for builders and construction firms",
  intro: [
    "A building business crosses the AU$3 million turnover line far more easily than a one-van trade, and the Privacy Act treats that crossing as a one-way door. Section 6D(4)(a) removes the small business exemption from a business that has had annual turnover above AU$3,000,000 for a financial year ending after the section commenced, so a good year can bring the Australian Privacy Principles in permanently.",
    "Builders also collect an unusual mix of information: a client's finances, identity documents, family plans for a house and photographs of a site that neighbours can see. This page covers the turnover test, what a project file really contains, where the main risks sit and a checklist for a small to mid-sized builder.",
  ],
  sections: [
    {
      h2: "The turnover test and its one-way door",
      body: [
        "Under section 6D a business is a small business only if turnover for the previous financial year was AU$3 million or less. Section 6DA defines turnover broadly, so progress payments, variations, commission and rental income all count.",
        "The wording of section 6D(4)(a) matters. A business that has had a financial year above the threshold is not a small business operator, so the test is not simply repeated each year. A builder who had one AU$3.4 million year and then slipped back to AU$2.5 million should seek advice before assuming the exemption has returned.",
        "Group structures are caught too. Under section 6D(9) a body corporate is not a small business operator if it is related to a body corporate that carries on a business that is not a small business. A builder with a small project company inside a larger group should test the group, not the single entity.",
      ],
    },
    {
      h2: "What a project file really holds",
      body: [
        "Think of one new home or renovation, from enquiry to defect period.",
      ],
      bullets: [
        "Identity documents, driver licence copies and contact details for owners, including couples and guarantors.",
        "Pre-approval letters, bank statements, loan details and progress payment records, which are financial information about the client.",
        "Architectural and engineering plans, security system layouts and notes about who lives in the house and when it is empty.",
        "Site photos and drone footage that show neighbouring homes, vehicles and people.",
        "Site induction records, incident reports, licence and insurance details for subcontractors, and worker tax file numbers.",
        "Defect lists, warranty claims and the email trail that comes with them.",
      ],
    },
    {
      h2: "Principles that bite hardest on a building site",
      body: [
        "APP 3.2 limits collection to what is reasonably necessary for your functions, so keep an ID check proportionate and avoid holding photocopied driver licences once you have verified them. APP 9.1 also stops an organisation from adopting a government related identifier, such as a licence number, as its own client identifier.",
        "APP 8.1 applies when you send personal information to an overseas recipient, and many project management, estimating and file sharing tools store data outside Australia. Read your provider's terms and record where the data sits.",
        "APP 11.1 requires reasonable steps to protect information from misuse, interference, loss and unauthorised access, and APP 11.3 says those steps include technical and organisational measures. APP 11.2 then requires you to destroy or de-identify information you no longer need, unless a law requires you to keep it. Building law sets its own record-keeping periods, so check your state building regulator before purging project files.",
      ],
    },
    {
      h2: "Site cameras, drones and neighbours",
      body: [
        "A camera that watches the site boundary will usually also watch the footpath and the house next door. The statutory tort in Schedule 2 of the Privacy Act is aimed at intruding on seclusion and misusing information, and a court considers the place where an intrusion occurred and the device used. Point cameras at the site, keep audio off, put up signs and set a short retention period.",
        "State surveillance and workplace surveillance laws add rules on recording conversations and on telling staff about cameras, and they differ across jurisdictions. Check the one for each state you build in before you install anything on a site where workers are present.",
      ],
    },
    {
      h2: "If something goes wrong",
      body: [
        "Once you are an APP entity the notifiable data breaches scheme in Part IIIC applies to you. A stolen laptop holding signed contracts and licence scans, or a compromised mailbox used to redirect a progress payment, is the kind of event that needs assessing. Section 26WH requires a reasonable and expeditious assessment, with all reasonable steps taken to complete it within 30 days. If it is an eligible data breach, section 26WK requires a statement to the Commissioner and section 26WL requires notice to affected people.",
        "The maximum penalty for a serious interference with privacy by a body corporate is the greatest of AU$50 million, three times the benefit obtained (if a court can work it out) or, if it cannot, 30 percent of adjusted turnover, under section 13G. Less serious breaches of specific principles, such as having no privacy policy, can lead to an infringement notice under section 13K.",
      ],
    },
  ],
  checklistHeading: "Builder privacy checklist",
  checklist: [
    "Calculate turnover for every financial year since the business started, and record whether any year exceeded AU$3 million.",
    "Map every system that holds project information: estimating, project management, accounting, email, shared drives and site apps.",
    "Collect identity documents only when a legal or finance step needs them, then store a verification note rather than a copy.",
    "Check where each software provider stores data, and record the answer for APP 8.",
    "Use separate logins and role-based access, so a site supervisor cannot open client finance files.",
    "Encrypt site tablets and laptops, and set remote wipe on every device that holds plans or contracts.",
    "Write a site camera and drone rule: boundary only, no audio, signs displayed, footage deleted after a fixed period.",
    "Add a privacy clause to subcontractor agreements that covers client information and photos.",
    "Prepare a breach plan with a named decision maker and a 30-day assessment log.",
    "Publish a privacy policy that meets APP 1.4 and give clients a short collection notice with the contract.",
  ],
  faqs: [
    {
      q: "Our turnover dropped back under AU$3 million. Are we exempt again?",
      a: "Not necessarily. Section 6D(4)(a) refers to a business that has had turnover above the threshold for a financial year, so a single earlier year can keep you outside the exemption. Get advice before relying on it.",
    },
    {
      q: "Can we keep copies of client driver licences?",
      a: "Only if holding them is reasonably necessary, and the Act expects you to protect and later destroy them. Verifying the document and recording that you did so usually carries less risk.",
    },
    {
      q: "Do subcontractors count as our staff for privacy purposes?",
      a: "They are separate businesses, so the employee records exemption in section 7B(3) does not cover their details. Treat their licence and insurance documents as personal information you protect.",
    },
    {
      q: "Is a private drone video of a site a privacy problem?",
      a: "It can be, if it captures identifiable people or private spaces next door. Limit flights to the site, avoid recording audio and delete footage you do not need.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6DA, 13G, 13K, Part IIIC, Schedule 1 and Schedule 2 (legislation.gov.au)", url: ACT },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
    { label: "OAIC: Notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "Australian Cyber Security Centre: small business", url: "https://www.cyber.gov.au/learn-basics/explore-basics/small-business" },
  ],
  related: ["/industries/builders", "/privacy-act", "/guides/privacy-act-small-business-australia", "/products/breach-response-runbook", "/privacy-care", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
