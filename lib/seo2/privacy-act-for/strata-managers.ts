import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";
const QLD_BCCM = "https://www.legislation.qld.gov.au/view/html/inforce/current/act-1997-028";

const entry: Seo2Entry = {
  slug: "strata-managers",
  label: "Strata managers",
  title: "Privacy Act for Strata Managers in Australia",
  metaDescription: "Strata managers hold owner rolls, levy arrears, complaints and CCTV. How the Privacy Act meets each state's record access rights, with a practical checklist.",
  h1: "The Privacy Act for strata managers",
  intro: [
    "A strata management business holds data about hundreds or thousands of people it does not contract with: every owner and tenant in each scheme, plus the neighbours named in complaints. The Privacy Act's APPs may or may not bind your company, but your state's strata law gives owners rights to inspect records, so the question is as much about what you release as what you protect.",
    "This page covers who holds what, where the small business exemption stops, how record access rights interact with privacy, and the security basics for a firm that runs many schemes from one office. We use the Queensland Body Corporate and Community Management Act 1997 as the worked example, and you should check your own state's Act.",
  ],
  sections: [
    {
      h2: "Who is the entity, and does the exemption apply?",
      body: [
        "The strata management company is the business you can test. Section 6D(1) treats a business as small if its annual turnover for the previous financial year was AU$3 million or less, and section 6D(4) removes that status where, for example, the operator discloses personal information about another individual to anyone for a benefit, service or advantage, or a body corporate is related to a larger business. Disclosure with consent, or as required or authorised by legislation, does not count under section 6D(7).",
        "A management company that sells owner contact details to a service provider, or takes a commission for passing lists to insurance, energy or maintenance partners, should treat that as a potential loss of the exemption. Whether the owners corporation itself is an organisation under the Act is a different question that depends on its own circumstances, so apply the same care to its data either way.",
        "Because the Queensland Act lets a body corporate engage a body corporate manager to carry out the functions of the committee, your firm may be making decisions with owner data, not just storing it.",
      ],
    },
    {
      h2: "What a strata manager holds",
      body: ["Most of it concerns people who never chose you."],
      bullets: [
        "Owner rolls with names, postal and email addresses, phone numbers, lot entitlements and proxy details.",
        "Levy accounts, arrears, payment plans and hardship notes.",
        "Committee minutes, by-law breach complaints naming neighbours, and dispute correspondence.",
        "Requests for modifications for accessibility or health reasons, pet applications and insurance claims.",
        "Key, fob and intercom logs, and common area CCTV footage.",
      ],
    },
    {
      h2: "Record access rights and privacy",
      body: [
        "Queensland's section 204 requires a body corporate to keep rolls, registers and other documents and to give access to them as the regulation module provides. Section 205 requires it, within seven days of a written request and the prescribed fee, to let an interested person inspect its records or give a copy. An interested person includes an owner of a lot, a mortgagee, a buyer under a sale contract, and another person who satisfies the body corporate of a proper interest in the information. The body corporate is not required to release a part that it reasonably believes is defamatory.",
        "The same section requires a body corporate certificate within five business days for a lot. Those certificates and inspections will pass through your office in a busy sale season, so build a rule for what is released and what is redacted.",
        "Privacy law does not override a statutory right, and the Act recognises disclosure required or authorised by law. It does mean you should avoid a general release of everything. Look for personal details of other owners, medical or hardship information and complainant names, and ask whether your state's law requires them to be handed over. Where the answer is unclear, take advice.",
      ],
    },
    {
      h2: "Security for a firm with many schemes",
      body: [
        "APP 11.1 requires reasonable steps to protect personal information from misuse, interference, loss and unauthorised access, modification or disclosure, and APP 11.3 says those steps include technical and organisational measures. For a strata firm that usually means one login per person, multi-factor authentication, per-scheme access for staff, and encrypted laptops and phones used on site visits.",
        "The ASD's Australian Cyber Security Centre recommends multi-factor authentication on email accounts because compromised passwords are a common entry. If someone gets into the mailbox that holds owner rolls and levy accounts, Part IIIC may require an assessment within 30 days, then a statement to the OAIC and notice to affected people if serious harm is likely.",
        "Common area CCTV and fob logs are covered by privacy and by state surveillance laws, which differ. Set a retention period, limit who can view footage, and tell owners what is recorded and why.",
      ],
    },
  ],
  checklistHeading: "Strata manager privacy checklist",
  checklist: [
    "Test your exemption position with turnover, related bodies and any commission arrangements, and write it down.",
    "Document who holds each scheme's records: the firm, the committee, the secretary and any former manager.",
    "Create a short procedure for record inspections and certificates, with a redaction step for other owners' details and hardship notes.",
    "Keep complaint and by-law breach records separate from general owner files with narrower access.",
    "Turn on multi-factor authentication for email and the strata software, with named logins and no shared passwords.",
    "Encrypt portable devices and enable remote wipe for staff who travel between schemes.",
    "Confirm what personal information goes to insurers, trades and software vendors, and whether any of it leaves Australia.",
    "Set retention periods for CCTV, fob logs and old arrears notes, and check your state Act for records that must be kept.",
    "Put a privacy notice on owner onboarding forms and meeting notices.",
    "Write a breach plan covering the 30-day assessment and who tells committees, and rehearse it yearly.",
  ],
  faqs: [
    {
      q: "Is a body corporate itself covered by the Privacy Act?",
      a: "It depends on its status and activities, and the answer is not the same in every scheme. Apply the same handling standard to its data regardless, and take advice if a complaint turns on it.",
    },
    {
      q: "An owner wants to see every record. Do we have to give them all?",
      a: "Your state's strata Act sets what an owner can inspect, and in Queensland section 205 sets a seven day timeframe. Check which parts you can redact, such as defamatory material or other people's sensitive details.",
    },
    {
      q: "Can we publish owner names on a notice board?",
      a: "Only what your scheme's rules and law require. Reduce it to lot numbers where you can, and avoid contact details or arrears information on shared displays.",
    },
    {
      q: "How long can we keep CCTV footage?",
      a: "There is no single answer. APP 11.2 requires destruction when information is no longer needed unless the law requires retention, so set a short period and extend only for an incident.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D, 6C, APPs 11 and 12, Part IIIC (legislation.gov.au)", url: ACT },
    { label: "Body Corporate and Community Management Act 1997 (Qld), sections 204 and 205", url: QLD_BCCM },
    { label: "ASD's ACSC: implementing multi-factor authentication", url: "https://www.cyber.gov.au/resources-business-and-government/maintaining-devices-and-systems/system-hardening-and-administration/system-hardening/implementing-multi-factor-authentication" },
    { label: "Queensland Government", url: "https://www.qld.gov.au/" },
    { label: "NSW Fair Trading", url: "https://www.fairtrading.nsw.gov.au/" },
  ],
  related: ["/privacy-law/queensland", "/privacy-act/for/property-managers", "/privacy-act/for/real-estate-agencies", "/privacy-care", "/free-audit", "/book"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
