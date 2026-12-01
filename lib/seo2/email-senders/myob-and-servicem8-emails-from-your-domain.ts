import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "myob-and-servicem8-emails-from-your-domain",
  label: "MYOB and ServiceM8",
  title: "MYOB and ServiceM8: Which Emails Come From Your Domain",
  metaDescription: "What MYOB AccountRight and ServiceM8 actually send from, which of their options use your own domain, and what their help pages do and do not say about signing.",
  h1: "MYOB and ServiceM8: when emails really come from your domain",
  intro: [
    "Trades and service businesses often send quotes, invoices and job notices from MYOB or ServiceM8, and then wonder whether those messages count as coming from their domain. The answer depends on which sending option is switched on. Some options send from the vendor's address, and some use your own mail account.",
    "This page lays out what each vendor's published help pages say, and is just as careful about what they leave out. Where a page is silent on signing, we say so, and show how to read a message header to find out for yourself.",
  ],
  sections: [
    {
      h2: "MYOB AccountRight: a fixed MYOB sender",
      body: [
        "MYOB's AccountRight help says emails sent directly from AccountRight are delivered through MYOB's email server, and that the sender is an address at apps.myob.com which cannot be changed. The same pages say mail from that domain is digitally signed with DKIM and that the domain is protected by SPF.",
        "That protects MYOB's own domain, not yours, because your domain is not in the From line. You can set one reply-to address for each company file so customer replies reach you, and that is the only control over the address. The pages do not describe any way to publish your own SPF or DKIM records for AccountRight's built-in sending.",
      ],
    },
    {
      h2: "MYOB with Outlook: your own address, your own mail system",
      body: [
        "MYOB says that when a company file is not online, or you use AccountRight 2015 or earlier, Microsoft Outlook is the only way to send. Its delivery methods page adds that with Outlook, emails go out from whichever address is the default in Outlook, and that online invoice payments still work when sending this way.",
        "In that case the message normally goes out through the mail account configured in Outlook, so it is covered by whatever you published for that provider, such as Microsoft 365 or Google Workspace. MYOB's pages do not describe this part, so confirm it with a test message. See our pages on [Microsoft 365](/email-security/senders/microsoft-365-third-party-senders) and [Google Workspace](/email-security/senders/google-workspace-third-party-senders) senders for the records involved.",
      ],
    },
    {
      h2: "ServiceM8: three different routes",
      body: [
        "ServiceM8's help centre describes three ways to send from something other than its default. The Office 365 integration lets you send with your real email address in the From line, and the page says all email from any user in the account goes out from the one connected Office 365 address, so it recommends a company wide address rather than a person's. The page does not describe the delivery path or mention SPF or DKIM.",
        "The Custom SMTP add-on sends through your own mail server, and its page says the Send emails from setting has no effect because the address in the SMTP settings is used. It also says that if the login details are wrong, mail still sends but through ServiceM8's normal system, which is easy to miss. Authentication is a username and password, and again no SPF or DKIM records are mentioned.",
        "The third route, in the Website and Email add-on, lets you use a domain you already own for sending only. You add five DNS records shown on its Authorise ServiceM8 to Send screen, with TXT and MX records on a separate sending subdomain, then use Re-check DNS. You need to be the Business Owner with access to your DNS. The page does not state what is signed.",
      ],
      table: {
        caption: "What the vendor pages say about sender and signing",
        head: ["Option", "Sender shown", "Signing stated by vendor"],
        rows: [
          ["MYOB built-in email", "An apps.myob.com address", "DKIM and SPF for the MYOB domain, not yours"],
          ["MYOB through Outlook", "Your Outlook default address", "Not covered; depends on your mail provider"],
          ["ServiceM8 Office 365", "The connected Office 365 address", "Not stated"],
          ["ServiceM8 Custom SMTP", "The address in your SMTP settings", "Not stated"],
          ["ServiceM8 existing domain", "A sending address on your domain", "Not stated; five DNS records required"],
        ],
      },
    },
    {
      h2: "How to find out what really happens",
      body: [
        "Send a real quote or invoice from each option to a Gmail address you control, open it and choose Show original. Read the dkim result for the signing domain (header.d), the spf result for the envelope domain (smtp.mailfrom), and the dmarc result. If header.d or smtp.mailfrom belongs to the vendor while the From address is yours, DMARC passes only when one of them aligns with your From domain. [RFC 7489](https://www.rfc-editor.org/rfc/rfc7489) defines alignment, and either an aligned SPF or an aligned DKIM result is enough.",
        "Do this before you tighten your DMARC policy. A reject policy applied to a domain whose quotes go out through an unaligned route will send those quotes to the wrong place with no warning to you.",
      ],
    },
  ],
  checklistHeading: "Check MYOB and ServiceM8 mail before tightening DMARC",
  checklist: [
    "Find out which sending option each program currently uses in its email preferences.",
    "Note the From address a customer sees for each option.",
    "Send a test from each option to a Gmail address you control.",
    "Open Show original and record header.d, smtp.mailfrom and the dmarc result.",
    "For the MYOB built-in option, set a reply-to address and accept the apps.myob.com sender.",
    "For ServiceM8 Custom SMTP, test with a wrong password in a safe moment to learn how the fallback shows up.",
    "For ServiceM8 on your own domain, publish all five DNS records and use Re-check DNS.",
    "Make sure your mail provider's SPF and DKIM are in place for any option that sends as your own address.",
    "Publish DMARC at p=none with a reporting address and wait for reports.",
    "Move to quarantine only when every route shows aligned results.",
  ],
  faqs: [
    { q: "Will my MYOB invoices show my business address?", a: "Not when sent directly from AccountRight. MYOB's help pages say the sender is an apps.myob.com address that cannot be changed, though you can set a reply-to address so replies reach you." },
    { q: "Does ServiceM8 sign its emails with my domain?", a: "Its help pages for the three options we read do not say. Check a delivered test message's header.d and smtp.mailfrom, because the answer depends on the option and how your DNS is set up." },
    { q: "Is Office 365 integration the same as my mailbox sending?", a: "ServiceM8 describes it as sending with your real address in the From line, using your connected Office 365 account. The page does not say how the message is delivered, so test the headers." },
    { q: "Can a DMARC reject policy break these programs?", a: "It can. If a program sends your From address through a route that neither signs nor authenticates for your domain, receivers may reject it. That is why you read the headers and the reports first." },
  ],
  sources: [
    { label: "MYOB, set up AccountRight to send emails", url: "https://www.myob.com/au/support/myob-business/business-settings/forms/sending-emails/set-up-accountright-to-send-emails" },
    { label: "MYOB, setting default email delivery methods", url: "https://www.myob.com/au/support/myob-business/business-settings/forms/sending-emails/setting-default-email-delivery-methods" },
    { label: "ServiceM8, how the Office 365 integration works", url: "https://support.servicem8.com/hc/en-us/articles/214070143-How-the-Office-365-Integration-Works" },
    { label: "ServiceM8, how to set up a Custom SMTP Server", url: "https://support.servicem8.com/hc/en-us/articles/202296764-How-to-setup-a-Custom-SMTP-Server" },
    { label: "ServiceM8, send emails from your existing domain", url: "https://support.servicem8.com/help-center/servicem8-add-ons/website-email/how-to-send-servicem8-emails-from-your-existing-domain" },
    { label: "Australian Signals Directorate, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
  ],
  related: ["/email-security/senders/microsoft-365-third-party-senders", "/email-security/senders/google-workspace-third-party-senders", "/tools/dmarc-generator", "/email-security/setup", "/scan"],
  updated: "2026-12-01",
};

export default entry;
