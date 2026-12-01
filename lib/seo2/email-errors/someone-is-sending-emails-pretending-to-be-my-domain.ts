import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "someone-is-sending-emails-pretending-to-be-my-domain",
  label: "Someone is sending email as my domain",
  title: "Someone Is Sending Emails Pretending to Be My Domain",
  metaDescription: "What to do today if someone is sending email that looks like it comes from your domain: confirm it, report it, tighten SPF, DKIM and DMARC, and tell your clients.",
  h1: "Someone is sending emails pretending to be my domain: what to do today",
  intro: [
    "If a customer, supplier or staff member tells you they received an email from your address that you never sent, the most likely cause is spoofing. The sender has typed your domain into the From line of a message that came from somewhere else. This is different from your mailbox being hacked, and the two need different responses.",
    "This page covers how to tell the two apart, what to do in the first day, and which DNS changes make it harder to repeat. It is general information, not legal advice. Your IT provider can carry out the technical steps, and the order below keeps the urgent actions first.",
  ],
  sections: [
    {
      h2: "Spoofing or a hacked account?",
      body: [
        "Ask the person who received the message to forward it as an attachment, not as a normal forward, so the full headers survive. In the headers, look for the Received lines and the Authentication-Results line. A spoofed message usually shows the real origin as a server that has nothing to do with you, and your domain fails SPF or has no DKIM signature of its own.",
        "If the message instead left your own mail provider and passed authentication, an account may be compromised. In that case change the password, turn on multi-factor authentication, check the mailbox rules for hidden forwarding and sign out all sessions. The Australian Cyber Security Centre publishes guidance on recovering accounts at cyber.gov.au.",
        "Do not assume you have been breached because your name was used. Anyone on the internet can write any address in the From line of a message. SMTP, the protocol that carries email, does not check it. SPF, DKIM and DMARC are the add-on checks that let a receiving server decide whether to believe it.",
      ],
    },
    {
      h2: "Report it the same day",
      body: [
        "If money was requested or lost, or login details were handed over, report it through ReportCyber at cyber.gov.au. It is the national route for cybercrime reports from individuals and businesses, and the report gives you a reference you can quote to your bank or insurer.",
        "Scamwatch, run by the ACCC, takes reports about scams and publishes warnings, and a report there helps others see the pattern. If personal information was exposed because a customer replied with it, read the OAIC guidance on notifiable data breaches to see whether the scheme applies to you. Keep screenshots and the original message with its headers, since you may need them later.",
      ],
    },
    {
      h2: "Warn the people who got the message",
      body: [
        "Send a short, calm note to the clients or suppliers who received it. Say that a fake message used your address, tell them what it asked for, and tell them what you would never ask for by email, such as new bank details or gift cards. Offer a phone number they can use to check any payment change.",
        "Keep the note plain. A long apology or a dramatic warning makes people less likely to read it, and a calm note shows you have the matter in hand.",
      ],
    },
    {
      h2: "Close the door in DNS",
      body: [
        "Spoofing of an exact domain is stopped by three public DNS records working together. SPF lists the servers allowed to send for you. DKIM adds a signature that proves the message was not altered. DMARC, defined in RFC 7489, tells receivers what to do when both fail to line up with the visible From domain.",
        "Many small businesses publish SPF but a DMARC policy of p=none, which asks receivers only to report. That monitors the problem and does not stop it. Moving to quarantine and then reject is what asks receivers to act on spoofed mail. Do it in stages, using the reports to find every legitimate sender first, so your own invoices are not caught. Our page on [moving from p=none to reject](/email-security/errors/dmarc-p-none-to-quarantine-to-reject) walks through the stages.",
        "Also check the domains you own but do not use. Attackers like parked domains and old trading names, and a null SPF record with a reject policy takes those out of play.",
      ],
    },
    {
      h2: "What DMARC does not stop",
      body: [
        "DMARC protects your exact domain. It does not stop a lookalike such as yourbusiness-au.com or a message where only the display name says your business. Those need staff awareness, a payment verification habit and, for the worst cases, a takedown request to the registrar. Setting DMARC to reject still removes the easiest attack and shows careful clients that you take it seriously.",
      ],
    },
  ],
  checklistHeading: "Your first day after finding spoofed email",
  checklist: [
    "Collect the original message as an attachment, with full headers, from the person who received it.",
    "Read the Authentication-Results line to see whether SPF, DKIM and DMARC passed or failed.",
    "If the message passed and came from your own provider, reset the password and check mailbox forwarding rules.",
    "Report it at ReportCyber if money, logins or personal information were involved.",
    "Consider a report to Scamwatch so the scam is recorded.",
    "Send a short note to the people who received it, with a phone number to confirm payment changes.",
    "Look up your SPF and DMARC records and note the current policy.",
    "List every service that legitimately sends as your domain.",
    "Publish DKIM for each of those services and move DMARC from none towards quarantine and reject.",
    "Add null records to any domain you own that sends no mail.",
    "Run a public spoofing check again after the change and keep the result.",
  ],
  faqs: [
    { q: "Can I stop someone using my email address in the From line?", a: "Not by technical means alone, because SMTP does not verify it. You can publish SPF, DKIM and a DMARC reject policy so that receivers that honour DMARC discard fake mail that claims your exact domain." },
    { q: "Does a spoofed email mean my systems were breached?", a: "No. Spoofing needs no access to your systems. Check the headers: if the message never touched your mail provider, it was spoofed. If it did, treat it as a possible account compromise." },
    { q: "Who should I report it to?", a: "Use ReportCyber at cyber.gov.au for cybercrime, and Scamwatch for scams. If personal information was exposed, check the OAIC notifiable data breaches guidance." },
    { q: "Will DMARC reject block my own legitimate email?", a: "It can if a real sender is not authenticated. That is why you read DMARC reports and sign each service with DKIM before moving to reject." },
  ],
  sources: [
    { label: "ReportCyber, Australian Cyber Security Centre", url: "https://www.cyber.gov.au/report-and-recover/report" },
    { label: "Scamwatch, report a scam", url: "https://www.scamwatch.gov.au/report-a-scam" },
    { label: "OAIC, notifiable data breaches", url: "https://www.oaic.gov.au/privacy/notifiable-data-breaches" },
    { label: "RFC 7489, DMARC", url: "https://www.rfc-editor.org/rfc/rfc7489" },
    { label: "RFC 5322, Internet Message Format", url: "https://www.rfc-editor.org/rfc/rfc5322" },
  ],
  related: ["/tools/email-spoofing-check", "/tools/dmarc-generator", "/email-security/setup", "/free-audit"],
  updated: "2026-12-01",
};

export default entry;
