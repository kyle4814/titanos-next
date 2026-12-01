import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "amazon-ses-spf-dkim-dmarc",
  label: "Amazon SES",
  title: "Amazon SES: Easy DKIM, Custom MAIL FROM and DMARC",
  metaDescription: "What Amazon SES needs in DNS for your domain: Easy DKIM CNAMEs, a custom MAIL FROM subdomain with MX and SPF records, and why both matter for DMARC alignment.",
  h1: "Amazon SES for your domain: Easy DKIM, custom MAIL FROM and DMARC",
  intro: [
    "Amazon SES is the sending engine behind many apps, booking systems and web shops, so even a business that never signs up to AWS may be sending through it. If you or your developer configured SES yourself, two settings decide whether your mail passes DMARC: Easy DKIM, which signs messages with your domain, and a custom MAIL FROM domain, which lets SPF line up with your From address.",
    "Everything here is taken from the Amazon SES developer guide pages on Easy DKIM, custom MAIL FROM and DMARC. Region names and console labels can change, so treat the AWS pages as the final word on screen details.",
  ],
  sections: [
    {
      h2: "Easy DKIM signs as your domain",
      body: [
        "When you set up Easy DKIM on a domain identity, SES adds a DKIM signature to every message sent from that identity, using a 2048 bit key by default. You can choose a 1024 bit key instead, which AWS notes may be needed when a DNS provider cannot hold the longer record. SES then shows the CNAME records to publish at your DNS host, and AWS can create them for you if the domain is in Route 53.",
        "Two operational details are easy to miss. You cannot switch to the key length already in use, and you cannot change length more than once in 24 hours, except for the first move down to 1024, because in transit mail still needs the old public key. And if you are moving from bring your own DKIM to Easy DKIM, AWS warns that mail may go out unsigned while the new setup is pending, so it suggests a subdomain as an intermediate step.",
      ],
    },
    {
      h2: "The default MAIL FROM passes SPF but does not align",
      body: [
        "Every message has two addresses: the From address people see and the MAIL FROM address, also called the envelope sender or bounce address. Unless you say otherwise, SES uses a subdomain of amazonses.com as the MAIL FROM. SPF passes for that domain because it belongs to SES, but it is not your domain, so SPF cannot satisfy DMARC for your From address.",
        "That is not a fault if DKIM aligns, since DMARC needs only one of the two. AWS describes DMARC through SPF as a second route, and says it is rarely achievable with third-party providers by default because the return path is an address they own. A custom MAIL FROM gives you the second route as well, so mail still passes when a DKIM signature is lost.",
      ],
    },
    {
      h2: "Setting up a custom MAIL FROM domain",
      body: [
        "AWS requires the MAIL FROM domain to be a subdomain of the verified identity's parent domain, and not one you send from or receive mail on. Pick something dedicated, for example bounce.yourbusiness.com.au. SES then lists two records to publish on that subdomain.",
      ],
      table: {
        caption: "Records for a custom MAIL FROM subdomain, as AWS lists them",
        head: ["Type", "Value", "Purpose"],
        rows: [
          ["MX", "10 feedback-smtp.REGION.amazonses.com", "Lets bounce and complaint notices come back to SES; REGION is the AWS Region you verified in"],
          ["TXT", "\"v=spf1 include:amazonses.com ~all\"", "Your SPF record for that subdomain, authorising SES"],
        ],
      },
    },
    {
      h2: "What goes wrong",
      body: [
        "AWS states that the subdomain must have exactly one MX record, and setup fails if there are several. The TXT value usually needs its quotation marks, though some DNS hosts add them. SES watches for the MX record for up to 72 hours; while the state is pending or failed, mail uses the fallback behaviour you picked, either the amazonses.com default or rejection with a MailFromDomainNotVerified error. Choose the default fallback if you would rather lose alignment for a day than lose mail.",
        "Finally, check your DMARC record for aspf=s. AWS says SPF alignment with SES requires relaxed alignment, which is also the default when the tag is absent, and notes that you can read your published value with a dig lookup of the _dmarc name. Strict alignment would reject a bounce subdomain even when everything else is correct.",
      ],
    },
  ],
  checklistHeading: "Authenticate an SES domain end to end",
  checklist: [
    "Confirm who controls the AWS account and the DNS for the domain before changing anything.",
    "Create or open the domain identity in SES and enable Easy DKIM.",
    "Choose 2048 bits unless your DNS host cannot store the record.",
    "Publish the CNAME records SES shows, entering only the host part where your DNS screen adds the domain.",
    "Wait until the identity shows DKIM as verified.",
    "Choose a dedicated MAIL FROM subdomain and set the behaviour on MX failure.",
    "Publish exactly one MX record and the SPF TXT record on that subdomain.",
    "Check your DMARC record does not contain aspf=s.",
    "Send a test message and read the Authentication-Results for dkim=pass and spf=pass with your domain.",
    "Start DMARC at p=none and read the reports before tightening.",
  ],
  faqs: [
    { q: "Do I need a custom MAIL FROM if DKIM already passes?", a: "Not for DMARC, because one aligned check is enough. It still adds a second route, so legitimate mail passes if a signature is broken in transit, and it stops your bounces using an Amazon domain." },
    { q: "Why does AWS say not to use a domain I send from as MAIL FROM?", a: "The AWS guide says the MAIL FROM subdomain should not be one you also send from or receive mail on, and that it needs exactly one MX record. A dedicated subdomain avoids collisions with your real mail flow." },
    { q: "Is a 1024 bit key acceptable?", a: "AWS prefers 2048 bits but allows 1024 where a DNS provider needs it. RFC 6376 requires signers to use at least 1024 bits for long lived keys, so 1024 meets the standard." },
    { q: "Who looks after this if a developer built our app?", a: "Whoever owns the AWS account and the DNS. Ask for the identity's DKIM status and MAIL FROM state, which both show in the SES console, and confirm the DNS host holds the records." },
  ],
  sources: [
    { label: "Amazon SES guide, Easy DKIM", url: "https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-dkim-easy.html" },
    { label: "Amazon SES guide, custom MAIL FROM domain", url: "https://docs.aws.amazon.com/ses/latest/dg/mail-from.html" },
    { label: "Amazon SES guide, complying with DMARC", url: "https://docs.aws.amazon.com/ses/latest/dg/send-email-authentication-dmarc.html" },
    { label: "RFC 7489, DMARC (identifier alignment)", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "Australian Signals Directorate, email hardening", url: "https://www.cyber.gov.au/business-government/protecting-devices-systems/hardening-systems-applications/email-hardening" },
  ],
  related: ["/email-security/senders/sendgrid-domain-authentication", "/email-security/senders/wordpress-woocommerce-smtp-authentication", "/tools/dmarc-generator", "/tools/spf-builder", "/scan"],
  updated: "2026-12-01",
};

export default entry;
