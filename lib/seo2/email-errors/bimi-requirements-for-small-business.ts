import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "bimi-requirements-for-small-business",
  label: "BIMI requirements",
  title: "BIMI Requirements for Small Business: Is It Worth It?",
  metaDescription: "What BIMI needs to show your logo beside email: DMARC enforcement, an SVG logo and for some providers a certificate, plus an honest view on the value.",
  h1: "BIMI requirements for small business, and whether it is worth doing",
  intro: [
    "BIMI, Brand Indicators for Message Identification, lets some mailbox providers show your logo beside messages from your domain. It is an optional extra built on top of DMARC. You cannot use it until your domain is at enforcement, which is the part that protects you.",
    "This page lists what BIMI asks for and how to judge whether the effort suits a business of your size. BIMI is not an Internet standard in the way SPF and DMARC are. It is a specification developed by an industry group, and each mailbox provider decides whether to display it.",
  ],
  sections: [
    {
      h2: "What BIMI asks for",
      body: [
        "First, DMARC at enforcement. Your policy must be quarantine or reject, and the policy applies to all mail, not a partial percentage. A policy of none does not qualify. The path to enforcement is covered in our page on [none, quarantine and reject](/email-security/errors/dmarc-p-none-to-quarantine-to-reject).",
        "Second, a logo in SVG format, in a specific profile called SVG Tiny Portable and Secure, usually a square or circle that looks right in a small frame. A standard logo file often needs conversion by a designer.",
        "Third, a DNS TXT record at default._bimi.yourdomain.com.au, which points to the address of the logo file and, where needed, to a certificate. The logo file must be served over HTTPS.",
        "Fourth, for some providers, a Verified Mark Certificate or a Common Mark Certificate. These are issued by approved certificate authorities, and the first generally requires a registered trademark for the logo. The second has different evidence rules. Requirements and prices vary and change, so check with the certificate authority before you plan.",
      ],
    },
    {
      h2: "Where BIMI is shown",
      body: [
        "Support depends on the receiving provider. Some large providers display a logo when the checks pass, others ignore BIMI or show it only with a certificate. A business cannot control this, and the logo does not appear everywhere your mail goes. Check each provider's current documentation, since this changes.",
        "Because the logo shows only when your DMARC passes, it also gives a small visible signal that the message came from the real domain. That is a modest benefit, not a security control in itself.",
      ],
    },
    {
      h2: "Is it worth it for a small business?",
      body: [
        "For most businesses with 5 to 200 staff, the honest answer is that DMARC enforcement is worth doing now and BIMI is optional. Enforcement stops exact domain spoofing. BIMI adds brand recognition on top, with extra cost for the logo work and any certificate.",
        "BIMI can make sense if you send a lot of mail to customers who have never met you, if your brand is the thing people trust, and if you already hold a trademark. It makes less sense if most of your mail goes to existing clients who know your name, or if your DMARC policy is still at none.",
        "Do not treat BIMI as a protection against fraud. A scammer using a lookalike domain is not affected by it.",
      ],
    },
    {
      h2: "The order that works",
      body: [
        "Get SPF and DKIM right for every sender, move DMARC through quarantine to reject, and watch the reports for a full cycle. Only then prepare the logo and BIMI record. Our [DMARC generator](/tools/dmarc-generator) can build the policy record. If BIMI fails to show, the usual cause is a policy that is not at enforcement, a logo file that does not meet the profile or a missing certificate for a provider that needs one.",
      ],
    },
  ],
  checklistHeading: "Before you start on BIMI",
  checklist: [
    "Confirm SPF is a single valid record under 10 lookups.",
    "Confirm every sending service signs with DKIM for your domain.",
    "Move DMARC to quarantine or reject and keep it there.",
    "Leave the policy untouched for a full business cycle and read the reports.",
    "Check whether your logo is trademarked and in which country.",
    "Ask a designer for a square SVG Tiny Portable and Secure version.",
    "Host the file on your site over HTTPS.",
    "Ask the certificate authority which certificate suits your logo and what evidence it needs.",
    "Publish the default._bimi TXT record once the file is live.",
    "Send test mail to the providers your customers use and note which show the logo.",
  ],
  faqs: [
    { q: "Does BIMI improve security?", a: "Not directly. It depends on DMARC enforcement, which is the real protection, and it only adds a logo for providers that choose to show it." },
    { q: "Do I need a trademark?", a: "For a Verified Mark Certificate, generally yes. Some providers accept other arrangements, so check current requirements before you commit." },
    { q: "Will every recipient see my logo?", a: "No. Only recipients using a provider that supports BIMI will see it, and only when your DMARC passes." },
    { q: "Can I use BIMI with DMARC at p=none?", a: "No. The specification expects quarantine or reject, so move to enforcement first." },
  ],
  sources: [
    { label: "BIMI Group, specification and implementation guide", url: "https://bimigroup.org/" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "Australian Cyber Security Centre, guidance for business", url: "https://www.cyber.gov.au/resources-business-and-government" },
    { label: "Scamwatch, protect yourself from scams", url: "https://www.scamwatch.gov.au/protect-yourself" },
  ],
  related: ["/tools/dmarc-generator", "/email-security/errors", "/email-security/setup", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
