import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "sendgrid-domain-authentication",
  label: "SendGrid",
  title: "SendGrid Domain Authentication: CNAMEs and Link Branding",
  metaDescription: "What SendGrid's domain authentication adds to your DNS: the em and DKIM CNAMEs, automated security, optional link branding and the doubled domain mistake.",
  h1: "SendGrid domain authentication: the CNAME records and link branding",
  intro: [
    "SendGrid, now documented under Twilio, sends transactional and marketing email for many websites and apps. Out of the box it sends as its own domain. Domain authentication is the setting that makes it send as yours, and it works by asking you to publish a small set of CNAME records so SendGrid can sign mail and handle bounces on your behalf.",
    "The notes below follow Twilio's SendGrid documentation for the domain authentication wizard. They explain what each record is for, how the optional link branding differs, and the single DNS mistake behind most failed verifications.",
  ],
  sections: [
    {
      h2: "What the wizard asks for",
      body: [
        "In the console you go to Settings, then Sender Authentication, and choose Get Started under Domain Authentication. You name your DNS host (or choose that you are not sure), decide on link branding, and enter your root domain only, without a subdomain or protocol, such as yourbusiness.com.au. Advanced Settings holds automated security, a custom return path, a custom DKIM selector and EU pinning. The wizard then prints the records for you to add and a Verify button, and the documentation says verification can take up to 48 hours.",
      ],
      table: {
        caption: "Records SendGrid lists with automated security on",
        head: ["Host", "Type", "Role"],
        rows: [
          ["em plus a number, on your domain", "CNAME", "Handles the bounce path and SPF for the sending domain"],
          ["s1._domainkey and s2._domainkey", "CNAME", "Point at SendGrid's DKIM keys so mail is signed as you"],
          ["_dmarc", "TXT", "A monitoring DMARC record, shown in the example as v=DMARC1; p=none;"],
        ],
      },
    },
    {
      h2: "Automated security, and what turning it off means",
      body: [
        "Automated security is on by default. With it, Twilio manages DKIM signing and SPF through those CNAME records and keeps the underlying SPF, DKIM and DMARC records up to date, so you can add a dedicated IP or change account details without touching DNS again. With it off, you are given MX and TXT records instead and are responsible for updating them whenever the configuration changes.",
        "The documentation names one reason to turn it off: a DNS provider that will not accept underscores in CNAME records. Otherwise leave it on, because hand maintained records are the usual cause of mail that quietly stops authenticating months later.",
      ],
    },
    {
      h2: "Link branding is a separate decision",
      body: [
        "Link branding is optional and can be added later. It uses two further CNAME records so click and open tracking links use your domain rather than a SendGrid one, which also routes tracking statistics to your account. Twilio's page says it needs the Email API Pro plan or higher, or Marketing Campaigns Advanced or higher.",
        "Branding does not change whether your messages authenticate; it changes what a recipient sees when they hover over a link. For a business that sends a few invoice reminders, the authentication records are the priority and branding can wait.",
      ],
    },
    {
      h2: "The mistake behind most failures",
      body: [
        "Twilio's documentation notes that major DNS providers, including GoDaddy, Amazon Route 53 and Namecheap, append your domain to any record name you add. If you paste the full name, the provider stores something like em123.yourbusiness.com.au.yourbusiness.com.au, and verification fails. Enter only the host part, such as em123 or s1._domainkey.",
        "Two further traps are worth checking before you click Verify. A custom return path will overwrite an existing CNAME with the same name, which can break whatever used it, so look at your current records first. And if the wizard's example _dmarc record is added when you already publish one, you may end up with two DMARC records, and Microsoft's DMARC guidance says only one _dmarc TXT record should exist. Edit the existing one instead.",
      ],
    },
  ],
  checklistHeading: "Authenticate SendGrid on your own domain",
  checklist: [
    "Check which DNS host holds your domain and who can log in to it.",
    "Look up your existing CNAME and _dmarc records so nothing is overwritten or duplicated.",
    "Start Domain Authentication and enter your root domain without any subdomain.",
    "Leave automated security on unless your DNS host rejects underscores in CNAMEs.",
    "Decide whether link branding is worth its plan requirement; skip it if unsure.",
    "Copy each host and value, entering only the host part if your DNS screen appends the domain.",
    "Add the records, then click Verify and allow up to 48 hours.",
    "Send a test through your app and open the headers in Gmail's Show original.",
    "Look for dkim=pass with your own domain and dmarc=pass.",
    "Keep p=none and read reports for several weeks before tightening your DMARC policy.",
  ],
  faqs: [
    { q: "Why does SendGrid use CNAME records instead of a TXT record?", a: "A CNAME points your hostname at keys SendGrid hosts, so with automated security on, Twilio can maintain them without asking you to edit DNS again. The trade-off is that you depend on those targets continuing to exist." },
    { q: "Will authentication fix mail going to spam by itself?", a: "No. It proves the sender is authorised, which filters expect, but content, list quality and complaint rates matter too. Treat authentication as the minimum, not the whole answer." },
    { q: "Do I enter my domain or a subdomain in the wizard?", a: "Twilio's instructions say to enter the root domain only. You can still send from a subdomain address later; the wizard just wants the registered domain at the start." },
    { q: "Do I have to enable link branding?", a: "No. It is optional and can be turned on later. The authentication CNAMEs are enough for DKIM and SPF, and branding only changes the link domain in tracked emails." },
  ],
  sources: [
    { label: "Twilio SendGrid, how to set up domain authentication", url: "https://www.twilio.com/docs/sendgrid/ui/account-and-settings/how-to-set-up-domain-authentication" },
    { label: "Google, email sender guidelines", url: "https://support.google.com/a/answer/81126" },
    { label: "RFC 6376, DKIM signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
    { label: "Microsoft Learn, set up DMARC (one _dmarc record)", url: "https://learn.microsoft.com/en-us/defender-office-365/email-authentication-dmarc-configure" },
    { label: "Australian Signals Directorate, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
  ],
  related: ["/email-security/senders/mailchimp-spf-dkim-dmarc", "/email-security/senders/amazon-ses-spf-dkim-dmarc", "/tools/dmarc-generator", "/email-security/setup", "/scan"],
  updated: "2026-12-01",
};

export default entry;
