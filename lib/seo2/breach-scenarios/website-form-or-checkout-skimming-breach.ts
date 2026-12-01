import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "website-form-or-checkout-skimming-breach",
  label: "Checkout or web form skimming",
  title: "Checkout Skimming Breach: Card Data and Your Duties",
  metaDescription: "Malicious script on your checkout or web form can copy card details. How to confirm it, what PCI DSS expects, who to call first and how the Privacy Act applies.",
  h1: "Malicious code on your checkout or form is copying customer details",
  intro: [
    "Web skimming means an attacker has placed a small piece of script on your website that copies what customers type into a checkout or form and sends it to a server the attacker controls. Customers see a normal page, your payment processor sees normal transactions, and the theft can run for weeks before a bank or a customer notices the pattern of fraud.",
    "If the script captured names, addresses and card details, you have an unauthorised disclosure of personal information and probably a Privacy Act assessment to complete, plus separate obligations to your bank and the card schemes. This page covers how to confirm a skimmer, who to tell first, and what the standards and the law ask of an online business.",
  ],
  sections: [
    {
      h2: "Confirm it is a skimmer, then stop the loss",
      body: [
        "The first sign is often outside your business: your acquirer or a card scheme tells you that a number of cards used at your site were later used fraudulently. Look at the page source and the scripts loaded on checkout, account and contact pages. Common causes are a compromised plugin or theme, an old content management system with a known vulnerability, a stolen admin login, or a third-party script, such as a chat widget, that was altered at its source.",
        "To stop the loss fast, take the payment page offline or switch to a hosted payment page run by your payment provider, where card entry happens on the provider's domain. Preserve a copy of the site and the server logs before you clean anything, because you will need them to work out the dates of exposure. Then remove the injected script, patch the entry point, rotate every administrator, database and API credential, and test the page again.",
      ],
    },
    {
      h2: "Who to tell first: your acquirer",
      body: [
        "Card scheme and acquirer rules are contractual, and they differ between providers, so the first call is to your merchant bank or payment provider. Ask what they require, what timeframe applies and whether they will appoint a forensic investigator. The PCI Security Standards Council states that it does not monitor implementation of the standards; payment brands, acquirers and other entities decide whether a merchant must comply or validate compliance. That is why your own agreement is the source of truth for the notification deadline and for any assessment costs.",
        "Do not guess a number of hours from something you read online. Ask for the requirement in writing.",
      ],
    },
    {
      h2: "What PCI DSS asks of a website that takes cards",
      body: [
        "PCI DSS applies to businesses that store, process or transmit payment account data, and to those that can affect its security. Version 4.0.1 is a limited revision that adds or deletes no requirements, and the future-dated requirements became mandatory on 31 March 2025. Two of them address skimming directly: requirement 6.4.3 on managing the scripts that load on payment pages, with an inventory and a written reason for each, and requirement 11.6.1 on detecting unauthorised changes to payment page content and HTTP headers as the customer's browser receives them.",
        "The Council has published an information supplement, Payment Page Security and Preventing E-Skimming, that explains both. For small merchants who use a fully hosted payment page, the Council changed the Self-Assessment Questionnaire A so that the merchant confirms the site is not susceptible to script attacks, which can be shown by using those controls or by confirmation from a compliant third-party service provider.",
      ],
    },
    {
      h2: "The Privacy Act assessment for stolen form data",
      body: [
        "A skimmer that captured names, addresses, email addresses and card details is unauthorised access to personal information you hold. Apply section 26WE and the section 26WG factors. Card numbers with security codes and expiry dates are usable for fraud, the persons who obtained them are criminals with a clear intent, and the information was not protected from the script. That points strongly to a likely risk of serious harm.",
        "Remedial action under section 26WF can change the answer for individuals, but only if it happens before serious harm results. Card issuers can cancel and reissue exposed cards, which is why prompt contact with your acquirer matters. If you do reach a conclusion that the breach is eligible, the statement to the Commissioner and the notice to customers must say which kinds of information were involved and recommend steps such as watching statements and contacting their bank.",
        "Where a skimmer also captured other form fields, such as identity documents on a sign-up page, assess those separately. Report the incident to the Australian Cyber Security Centre through ReportCyber, which accepts reports of unauthorised access and data theft.",
      ],
      table: {
        caption: "Who needs to hear about a skimming incident",
        head: ["Party", "Why", "What to give them"],
        rows: [
          ["Acquirer or payment provider", "Contract and card scheme rules", "Exposure dates, affected transaction count, forensic access"],
          ["Affected customers", "Privacy Act, if eligible data breach", "What was taken, steps to protect themselves"],
          ["Commissioner (OAIC)", "Privacy Act statement, if eligible", "Entity details, description, kinds of information, recommended steps"],
          ["ReportCyber", "National incident reporting", "Incident summary and indicators such as the script address"],
        ],
      },
    },
    {
      h2: "Prevent a repeat",
      body: [
        "Keep an inventory of every script on payment and login pages and remove those you do not need. Use a content security policy that lists allowed script sources, and apply updates to your content management system, plugins and themes promptly. Use multi-factor authentication on every admin account.",
      ],
    },
  ],
  checklistHeading: "Skimming incident checklist",
  checklist: [
    "Take the payment page offline or switch to a hosted payment page.",
    "Copy the site files and server logs before changing anything.",
    "List every script on checkout and form pages and identify the one that is not yours.",
    "Remove the injected code, patch the entry point and rotate all admin, database and API credentials.",
    "Call your acquirer, ask for their notification requirements in writing and note the time of the call.",
    "Work out the exposure window from logs, file dates and the first suspicious transaction.",
    "List the data fields captured and the number of people affected.",
    "Apply the section 26WG factors and record your conclusion on serious harm.",
    "Notify the Commissioner and customers if the breach is eligible, and report to ReportCyber.",
    "Add script inventory, change detection and a content security policy before reopening.",
  ],
  faqs: [
    { q: "Am I responsible if the skimmer came from a third-party plugin?", a: "You hold the personal information and run the page, so the Privacy Act assessment is yours. Your contract with the plugin provider may let you recover costs, and the provider may have its own duties, but that does not remove yours." },
    { q: "Does PCI DSS compliance mean I cannot be skimmed?", a: "No. The standard sets controls that reduce the risk and make detection faster. It does not prevent every compromise, and a compliant merchant can still suffer an incident that has to be assessed and reported." },
    { q: "Do I have to tell the card schemes myself?", a: "Usually your acquirer handles that channel, and your agreement with them sets out what you must do. Ask them first rather than contacting the schemes directly." },
    { q: "What if I only collect contact forms, not cards?", a: "The same method applies to any form. Names, emails and phone numbers are personal information, so you still assess serious harm, although the likelihood is generally lower without financial or identity data." },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 26WE to 26WL", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "PCI Security Standards Council, about us", url: "https://www.pcisecuritystandards.org/about_us/" },
    { label: "PCI SSC blog, PCI DSS v4.0.1 published", url: "https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1" },
    { label: "PCI SSC, Payment Page Security and Preventing E-Skimming", url: "https://blog.pcisecuritystandards.org/new-information-supplement-payment-page-security-and-preventing-e-skimming" },
    { label: "Australian Cyber Security Centre, report", url: "https://www.cyber.gov.au/report" },
  ],
  related: ["/privacy-act/for/online-stores", "/templates/ndb-notification-checklist", "/templates/incident-response-plan-template", "/data-breach"],
  updated: "2026-12-01",
};

export default entry;
