import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "xero-invoice-emails-spf-dkim",
  label: "Xero invoices",
  title: "Xero Invoice Emails: Sender Address, SPF and DKIM",
  metaDescription: "Xero invoice emails do not come from your domain, so your SPF and DKIM do not cover them. What that means for DMARC, reply-to, and spotting fake invoices.",
  h1: "Xero invoice emails: whose domain they come from and what to do",
  intro: [
    "Unlike a newsletter tool, Xero does not ask you to publish SPF or DKIM records for invoices. Xero sends invoice and quote emails from its own message service, so the From address is a Xero address and not one on your domain. Your reply-to address is the only part that points back to you.",
    "That surprises owners who have tightened their DMARC policy and wonder whether Xero will break. It will not, because those emails never claimed to be you. This page explains why, what is changing according to Xero's own product feedback site, and how to stop customers or criminals confusing the two.",
  ],
  sections: [
    {
      h2: "What Xero actually sends",
      body: [
        "Xero's product feedback site carries a long-running request titled Xero Mail: send as @company-name.com, not message-service@post.xero.com. That title is the clearest public statement of the current behaviour: invoices go out from an address at post.xero.com. A Xero staff reply in October 2023 describes them as sent from its email message service, and says that when a customer replies using Reply to, the reply goes to the reply-to address set in your email settings.",
        "So the three addresses in an invoice email do different jobs. The From address belongs to Xero. The reply-to address is yours, and receivers do not authenticate it. The bank details, branding and your name sit in the body and PDF. None of that touches your own SPF or DKIM records.",
      ],
    },
    {
      h2: "Why your DMARC policy is not affected",
      body: [
        "DMARC checks whether SPF or DKIM passed for a domain that matches the visible From domain, as RFC 7489 explains. When the From domain is Xero's, the check is run against Xero's records, not yours. Putting your domain at p=reject therefore does not block Xero invoices, and adding Xero to your SPF record would achieve nothing for DMARC because the From domain is not yours.",
        "We could not find a Xero help article that asks for DNS records for invoice email, and Xero's own staff statements do not mention SPF or DKIM at all. Rather than take our word for it, check a real one: open an invoice email you received from Xero, choose Show original in Gmail, and read the From domain and the DKIM d= value. They should both show Xero's domain.",
      ],
    },
    {
      h2: "What is changing",
      body: [
        "On the same feedback idea, Xero's status moved through several stages. In October 2023 staff said sending from your own domain was not planned and would require extra steps outside Xero. By July 2025 it was accepted as on their radar, in March 2026 it was in discovery, and on 21 October 2026 the status became In development with the statement that Xero had made meaningful progress towards enabling email sending from your own domain.",
        "That is a statement of intent, not a released feature, and Xero has not published the records it will ask for. When it ships, expect the usual pattern described on our [Mailchimp page](/email-security/senders/mailchimp-spf-dkim-dmarc): a DKIM signature for your domain, set up by DNS records Xero gives you. Until then, do not add records someone claims are needed.",
      ],
    },
    {
      h2: "What you can do today",
      body: [
        "Set a reply-to address you actually watch, because replies sent to the From address may never reach anyone at your business. Xero staff have noted that customers who press Ask a question on the online invoice have had messages go to the person who created it, so make sure that person's mailbox is monitored.",
        "Tell customers once, in your terms or on your invoice template, that invoices come from Xero and where to reply. A customer who knows the expected sender is much harder to fool with a fake invoice from a lookalike address. Invoice fraud usually relies on a changed bank account, so state that you never change bank details by email and that anyone doubting an invoice should ring a number they already hold, which is the check Scamwatch recommends.",
      ],
    },
    {
      h2: "Do not confuse this with your own mail",
      body: [
        "Staff emails you send from Gmail or Microsoft 365 are separate and still need your SPF, DKIM and DMARC in place. If you use Xero to send statements and you also send manual invoices from your mailbox, those manual ones come from your domain and are covered by your records.",
      ],
    },
  ],
  checklistHeading: "Xero invoice email checklist",
  checklist: [
    "Open an invoice email you received from Xero and read its From and DKIM domain in Show original.",
    "Set the reply-to address in Xero's email settings to a monitored mailbox.",
    "Check who is the creator of recurring invoices and that their mailbox is watched.",
    "Do not add Xero records to your DNS unless Xero's own help page tells you to.",
    "Confirm your own mailbox senders pass SPF, DKIM and DMARC separately.",
    "Add a line to invoices saying where they come from and where to reply.",
    "State that bank details are never changed by email.",
    "Check Xero's feedback page or help centre each quarter for the custom domain release.",
  ],
  faqs: [
    { q: "Why do my customers see an address that is not mine on Xero invoices?", a: "Xero sends invoice emails from its own message service, and the From address is one at post.xero.com. Your address is used as the reply-to, so customer replies reach you." },
    { q: "Should I add Xero to my SPF record?", a: "Not for invoice emails as Xero sends them today. DMARC compares authentication against the From domain, and that domain is Xero's, so an include in your record does not help and uses a DNS lookup." },
    { q: "Can Xero send invoices from my own domain?", a: "Not as a released feature that we can verify. Xero's feedback site showed the idea as In development on 21 October 2026, so check there before assuming it is available." },
    { q: "Could a fake invoice use my business name?", a: "Yes, a criminal can copy your branding in an email from any address. Telling customers the one sender they should expect, and never changing bank details by email, are the strongest practical defences." },
  ],
  sources: [
    { label: "Xero product ideas, send as your own domain", url: "https://productideas.xero.com/forums/967115-invoices-quotes/suggestions/44960536-xero-mail-send-as-company-name-com-not-message" },
    { label: "RFC 7489, DMARC identifier alignment", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "Scamwatch, protect your small business from invoice email scams", url: "https://www.scamwatch.gov.au/about-us/news-and-alerts/protect-your-small-business-from-invoice-email-scams" },
    { label: "Australian Cyber Security Centre, how to combat fake emails", url: "https://www.cyber.gov.au/publication/how-to-combat-fake-emails" },
  ],
  related: ["/tools/dmarc-generator", "/email-security/setup", "/email-security/senders/mailchimp-spf-dkim-dmarc", "/scan"],
  updated: "2026-12-01",
};

export default entry;
