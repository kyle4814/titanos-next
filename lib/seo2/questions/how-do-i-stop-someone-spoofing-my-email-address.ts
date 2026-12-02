import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "how-do-i-stop-someone-spoofing-my-email-address",
  label: "How do I stop someone spoofing my email address?",
  title: "How to Stop Someone Spoofing Your Email Address",
  metaDescription: "You cannot stop anyone typing your address, but SPF, DKIM and a DMARC reject policy make forged mail much harder to deliver. Steps for small businesses.",
  h1: "How do I stop someone spoofing my email address?",
  intro: [
    "You cannot stop a stranger typing your address into the From line, because email was built without a check on that field. What you can do is publish SPF, DKIM and a DMARC policy that tells receiving providers to refuse or quarantine mail that falsely claims your domain. That makes forged mail much less likely to reach an inbox, though it does not remove every risk.",
    "Spoofing is often confused with hacking. In spoofing, the attacker never gets into your account. They only fake how a message looks. If someone is actually sending from your real mailbox, that is a different problem, covered in [how to tell if an email account has been hacked](/questions/how-do-i-know-if-my-email-account-has-been-hacked).",
  ],
  sections: [
    {
      h2: "Confirm it is spoofing and not a hacked account",
      body: [
        "Ask the person who received the message to forward it with full headers. If it was spoofed, the headers show it was sent from a server that has nothing to do with you, and your mailbox's sent folder holds no copy. If the message sits in your sent folder, or the sending server is your provider's, treat the account as compromised and change the password and multi-factor settings straight away.",
        "Bounce messages are another clue. If you receive delivery failure notices for mail you never sent, someone is probably using your address in forged mail.",
      ],
    },
    {
      h2: "Publish the three records",
      body: [
        "SPF lists the servers allowed to send for your domain. DKIM adds a signature to genuine mail that receivers can verify. DMARC links the two to the From domain people see and tells receivers what to do with failures. Standards for each are in RFC 7208, RFC 6376 and RFC 7489. Start DMARC at p=none to collect reports, then move to quarantine and finally reject once genuine mail passes, as set out in [how to set up DMARC](/questions/how-to-set-up-dmarc-for-my-domain).",
        "The Australian Signals Directorate's Information Security Manual includes controls that DMARC records are configured for an organisation's domains and subdomains so that failing mail is rejected. It is written for government, but the measure suits any domain.",
      ],
    },
    {
      h2: "Cover domains you do not send from",
      body: [
        "Attackers often forge parked or old domains because they are rarely watched. If you own domains that send no mail, publish an SPF record that authorises nothing and a DMARC record at reject. Our guide on [parked domains](/email-security/errors/null-spf-and-dmarc-for-parked-domains) shows the pattern. Also consider the common lookalike spellings of your name, which you cannot stop others registering but which you can watch for.",
      ],
    },
    {
      h2: "What these steps do not stop",
      body: [
        "Authentication protects your exact domain. A message from a lookalike such as a swapped letter in your domain name passes its own checks, so staff and customers still need to look closely. Pair the records with multi-factor authentication on every mailbox, a rule that bank detail changes are confirmed by a call to a known number, and a clear place for staff to report suspicious mail. If you are targeted, ReportCyber on cyber.gov.au takes reports from Australian businesses.",
        "Allow a few weeks from the first record to a reject policy. During that time the reports are your evidence: they show which servers sent mail as you, so you can approve the real ones and leave the forged ones to be refused. Review them again whenever you add a new tool that sends email.",
      ],
    },
  ],
  checklistHeading: "Anti-spoofing checklist",
  checklist: [
    "Check your sent folder and sign-in history to rule out a hacked account.",
    "Publish one SPF record covering every genuine sender.",
    "Turn on DKIM signing for each sending service on your domain.",
    "Publish DMARC at p=none with a reporting address you read.",
    "Read reports for a few weeks and fix any genuine sender that fails.",
    "Move the policy to quarantine, then to reject.",
    "Publish null SPF and a reject DMARC record on domains that send no mail.",
    "Turn on multi-factor authentication for every mailbox.",
    "Tell customers how you will and will not ask for payment changes.",
    "Report serious incidents through ReportCyber.",
  ],
  faqs: [
    {
      q: "Can I stop all spoofing of my name?",
      a: "No. You can protect your exact domain, but lookalike domains and display-name tricks sit outside what SPF, DKIM and DMARC control. Staff awareness covers the rest.",
    },
    {
      q: "Does my email provider handle this for me?",
      a: "Providers publish records for their own domain, not yours. You usually need to add SPF, DKIM and DMARC records to your own domain's DNS, although many give setup instructions.",
    },
    {
      q: "Should I tell customers if my domain was spoofed?",
      a: "If forged mail reached them, a short plain notice saying how you really ask for payment helps. Where personal information was exposed, see the notifiable data breach rules.",
    },
    {
      q: "Where do I report spoofed email in Australia?",
      a: "ReportCyber on cyber.gov.au takes cybercrime reports, and Scamwatch collects scam reports for the ACCC. Both are free to use.",
    },
  ],
  sources: [
    { label: "ASD ACSC: Information Security Manual, guidelines for email", url: "https://www.cyber.gov.au/resources-business-and-government/essential-cyber-security/ism/cyber-security-guidelines/guidelines-email" },
    { label: "ReportCyber (cyber.gov.au)", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "Scamwatch (ACCC)", url: "https://www.scamwatch.gov.au/" },
    { label: "RFC 7489: DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 7208: Sender Policy Framework (SPF)", url: "https://www.rfc-editor.org/rfc/rfc7208" },
    { label: "RFC 6376: DomainKeys Identified Mail (DKIM) Signatures", url: "https://www.rfc-editor.org/rfc/rfc6376" },
  ],
  related: ["/questions/how-to-set-up-dmarc-for-my-domain", "/questions/what-is-dmarc-and-do-i-need-it", "/email-security/errors/null-spf-and-dmarc-for-parked-domains", "/questions/what-is-a-notifiable-data-breach", "/free-audit", "/book"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
