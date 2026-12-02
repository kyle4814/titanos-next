import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "emails-going-to-spam-after-dmarc-reject",
  label: "Emails going to spam after DMARC reject",
  title: "Emails Going to Spam After DMARC Reject: Recovery",
  metaDescription: "Real mail blocked or filtered after moving DMARC to quarantine or reject: how to find the unauthenticated sender, fix it and step the policy back safely.",
  h1: "Emails going to spam after a DMARC reject: how to recover",
  intro: [
    "If legitimate mail started going to spam or bouncing soon after you changed your DMARC policy, one of your real senders is failing authentication and the stricter policy is now acting on it. The policy did what it was told. The gap is that a service sending as your domain was never set up to pass.",
    "Recovery has two parts: restore delivery quickly, then fix the sender so you can return to enforcement. This page walks through both in order. It is general information, and your IT provider can apply the DNS changes.",
  ],
  sections: [
    {
      h2: "Step the policy back first",
      body: [
        "If invoices or quotes are not reaching clients, lower the policy now and diagnose afterwards. Change p=reject to p=quarantine, or to p=none, in the TXT record at _dmarc.yourdomain.com.au. Receivers pick up the change once the record's time to live expires, so it can take from several minutes to a few hours.",
        "Stepping back is not a failure. RFC 7489 describes the p= tag as a request to receivers, and the staged path from none to quarantine to reject exists so that problems appear at a low-risk stage. The pct= tag can also limit enforcement to a share of mail while you fix things.",
      ],
    },
    {
      h2: "Find which sender is failing",
      body: [
        "Your aggregate DMARC reports, sent to the address in the rua= tag, list every source that sent mail as your domain, with pass and fail counts for SPF and DKIM. Look for a source with a high volume and a DMARC fail. It is usually a service added years ago and forgotten, such as a booking system, a payroll tool, a web form or a printer that scans to email.",
        "If you have no reports, send a test from each suspect service to a mailbox you control and read the Authentication-Results header. Our guide to [reading aggregate reports](/email-security/errors/reading-dmarc-aggregate-reports) explains the fields.",
      ],
    },
    {
      h2: "Why a sender fails",
      body: [
        "DMARC passes when SPF or DKIM passes and aligns with the visible From domain. A typical failure is a service that sends from its own servers using its own bounce address, so SPF passes for the service's domain, not yours, and signs DKIM with its own domain too. Nothing aligns, so DMARC fails even though the mail looks genuine.",
        "The fix is almost always the same: set up the service to sign with your domain. The service gives you a CNAME or TXT record to publish at a selector under _domainkey on your domain. Once the record is live and signing is switched on, DKIM aligns and DMARC passes. Adding the service to SPF helps only if its envelope sender uses your domain. Our page on [alignment failures](/email-security/errors/dmarc-alignment-failure-spf-vs-dkim) covers the difference.",
      ],
    },
    {
      h2: "Forwarded mail and mailing lists",
      body: [
        "Some failures are not yours to fix. A message forwarded by a recipient's rule, or sent through a mailing list that alters the subject or footer, can break SPF or DKIM on the way. ARC, covered in RFC 8617, lets forwarders record the original result, and large receivers may take it into account. See our page on [forwarding and DKIM](/email-security/errors/dkim-fails-after-forwarding-and-mailing-lists) for what you can and cannot control.",
      ],
    },
    {
      h2: "Return to enforcement carefully",
      body: [
        "Once each sender passes in the reports for a full business cycle, raise the policy again. Many businesses use a month, so monthly invoice runs and quarterly newsletters are included. Move to quarantine first, watch the reports and then go to reject. Keep reporting switched on afterwards, since new services appear over time.",
        "If a service cannot sign with your domain at all, move its mail to a subdomain with its own policy, or change provider. Leaving a failing sender in place and keeping reject on is not an option, because the mail will not arrive.",
      ],
    },
  ],
  checklistHeading: "Recover from a too-strict DMARC policy",
  checklist: [
    "Confirm that the delay started after the policy change by checking dates.",
    "Lower p=reject to p=quarantine or p=none in the _dmarc TXT record.",
    "Tell staff to watch for bounces and keep a list of affected recipients.",
    "Open recent aggregate reports and sort sources by volume.",
    "Mark any source that fails both aligned SPF and aligned DKIM.",
    "Ask the owner of each failing service to enable DKIM signing with your domain.",
    "Publish the DKIM record the service supplies and wait for DNS to update.",
    "Send a test from the service and confirm dmarc=pass in Authentication-Results.",
    "Resend the key messages that were blocked, with a short explanation if needed.",
    "Watch reports for a full business cycle before raising the policy.",
    "Raise to quarantine, then to reject, one step at a time.",
  ],
  faqs: [
    { q: "How long does a DMARC policy change take to apply?", a: "Receivers refresh the record when its cached time to live runs out, so the change can take from a few minutes to some hours. Plan on a day before you judge the result." },
    { q: "Is it safe to leave DMARC at p=none?", a: "It is safe for delivery but it does not block spoofed mail. Treat it as a monitoring stage and plan the move to enforcement." },
    { q: "Why does only some of my mail go to spam?", a: "Only mail from senders that fail alignment is affected. Mail from your main mailbox provider may pass while a booking system fails." },
    { q: "Can I ask a receiver to ignore my DMARC failure?", a: "Not reliably. Receivers decide for themselves, so the dependable fix is to authenticate the sender correctly." },
  ],
  sources: [
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 8617, Authenticated Received Chain", url: "https://www.rfc-editor.org/rfc/rfc8617" },
    { label: "Australian Cyber Security Centre, guidance for business", url: "https://www.cyber.gov.au/resources-business-and-government" },
    { label: "Scamwatch, protect yourself from scams", url: "https://www.scamwatch.gov.au/protect-yourself" },
  ],
  related: ["/email-security/errors/dmarc-p-none-to-quarantine-to-reject", "/tools/dmarc-generator", "/email-security/setup", "/book"],
  updated: "2026-12-01",
};

export default entry;
