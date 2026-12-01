import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "shopify-email-domain-authentication",
  label: "Shopify",
  title: "Shopify Email Domain Authentication: CNAMEs and DMARC",
  metaDescription: "Authenticate your Shopify sender email with the CNAME records Shopify gives you, add DMARC yourself, and avoid the rewrite to a shopifyemail.com address.",
  h1: "Shopify email domain authentication: CNAME records and DMARC",
  intro: [
    "Shopify authenticates your store's emails with CNAME records, not an SPF include you type yourself. You add the CNAME records Shopify shows for your sender email domain, add a DMARC record separately, and the order confirmations and shipping notices sent from your sender address then pass as your domain.",
    "If those records are missing, Shopify rewrites the sender to an address at shopifyemail.com. That keeps mail flowing but hides your brand and tells customers nothing about who you are. This page walks through the two email addresses Shopify uses, the records, and the status messages.",
  ],
  sections: [
    {
      h2: "Store email and sender email are different things",
      body: [
        "Shopify's help centre separates the store email, an internal contact address set under Settings and General, from the sender email, the customer-facing From address on notifications and marketing emails and the address where contact form submissions land. Authentication is about the sender email.",
        "A sender address on a free public domain such as Gmail or Yahoo cannot be authenticated by you, so Shopify cannot send from it as a branded address. You need a sender address on a domain you control. A custom domain that Shopify manages for you can use a forwarding address as the sender, but you cannot reply to customers from it unless you also use a third-party email host.",
      ],
    },
    {
      h2: "What the CNAME records do",
      body: [
        "Shopify states that the CNAME records you add during domain authentication handle SPF automatically for your sender email address, and there is no separate SPF TXT record or IP address to publish. The same records let Shopify sign mail with DKIM for your domain. So the usual advice to put include: lines into your SPF record does not apply to Shopify's own notifications.",
        "If you remove the records later, deliverability can suffer, and Shopify resets the sender to store+123@shopifyemail.com, where the number is unique to your store, until the records are restored. That is the visible symptom to watch for when someone tidies your DNS.",
      ],
    },
    {
      h2: "DMARC is the part you add",
      body: [
        "Since 1 February 2024 Gmail and Yahoo require authentication and a DMARC record to send from a branded address. Shopify's default suggestion is v=DMARC1; p=none; which monitors without telling receivers to block anything. Your domain must carry only one DMARC record, and Shopify warns that more than one makes validation fail and can trigger the rewrite.",
        "If your domain already has a DMARC record, even a strict one with adkim=s or aspf=s, you do not need to change it for Shopify. Read your own reports first. Under [RFC 7489](https://www.rfc-editor.org/rfc/rfc7489) section 4.2, a message passes DMARC when SPF or DKIM passes and aligns with the From domain, so check the aligned result in a test message. Our [DMARC generator](/tools/dmarc-generator) builds a record with a reporting address.",
      ],
    },
    {
      h2: "Automatic or manual setup",
      body: [
        "For domains bought from or managed through Cloudflare, GoDaddy or IONOS, Shopify can add the CNAME records for you. It does not configure DMARC in that path, so you still add the DMARC record by hand. For any other host, copy each record from Settings and Notifications into your DNS provider, then click I updated DNS records. Domains bought from Shopify get the records configured for them, and if the status stays at Update recommended Shopify asks you to contact its support.",
        "Third-party domains need an eligible paid plan. Shopify also says CNAME records cannot be added for client transfer stores, development stores or stores on the Pause and Build plan, so an authentication screen that will not complete may be a plan limit, not a DNS mistake.",
      ],
    },
    {
      h2: "Reading the status",
      body: [
        "Needs setup means the records are not added. Propagating means they were submitted and are being checked, which can take up to 48 hours. Authenticated means every record was found. Invalid DNS means they were not found after about a day on first setup. Update recommended means some records are missing or mismatched but the domain stays authenticated, and the update is optional with no deadline.",
      ],
    },
  ],
  checklistHeading: "Shopify sender authentication checklist",
  checklist: [
    "Decide a sender address on a domain you control, not Gmail or Yahoo.",
    "Confirm your plan supports authenticating a third-party domain.",
    "Open Settings and Notifications and start domain authentication.",
    "Use automatic setup if your domain is at Cloudflare, GoDaddy or IONOS, otherwise copy each CNAME record exactly.",
    "Type just the host label when your DNS screen already adds the domain name.",
    "Click I updated DNS records and allow up to 48 hours.",
    "Check you publish exactly one DMARC record and keep any stricter policy you have.",
    "Avoid a no-reply sender address, because some mail hosts reject them.",
    "Send an order test to Gmail and look for dkim=pass and dmarc=pass.",
  ],
  faqs: [
    { q: "Do I need to add Shopify to my SPF record?", a: "Shopify says the CNAME records handle SPF automatically for your sender address, so no separate SPF TXT record is needed for its notifications. Other tools that send as your domain still need their own entries." },
    { q: "Why does my order email come from shopifyemail.com?", a: "Shopify rewrites the sender to an address like store+123@shopifyemail.com when your domain records are missing or the sender is on a public domain such as Gmail. Add the CNAME records and a single DMARC record to fix it." },
    { q: "Does Shopify set up DMARC for me?", a: "Automatic setup for Cloudflare, GoDaddy and IONOS adds the CNAME records but not DMARC. Add a v=DMARC1; p=none; record yourself, unless the domain already has one." },
    { q: "Is authenticating my store email enough for marketing emails?", a: "It proves who sent them. Under the Spam Act 2003 you still need consent, clear sender identification and a working unsubscribe, which ACMA explains." },
  ],
  sources: [
    { label: "Shopify Help Center, setting up your email", url: "https://help.shopify.com/en/manual/intro-to-shopify/initial-setup/setup-your-email" },
    { label: "Google, email sender guidelines", url: "https://support.google.com/a/answer/81126" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "ACMA, avoid sending spam", url: "https://www.acma.gov.au/avoid-sending-spam" },
  ],
  related: ["/tools/dmarc-generator", "/email-security/setup", "/email-security/senders/mailchimp-spf-dkim-dmarc", "/scan"],
  updated: "2026-12-01",
};

export default entry;
