import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "direct-marketing-opt-out-and-targeting-reforms",
  label: "Direct marketing opt-out and targeting reforms",
  title: "Direct Marketing Opt-Out and Targeting Reforms",
  metaDescription: "Proposed Privacy Act changes to direct marketing and targeted advertising, what is law now under APP 7 and the Spam Act, and what to check in your own lists.",
  h1: "Direct marketing and targeting reforms: what is proposed and what applies now",
  intro: [
    "Status on 1 December 2026: an unqualified right to opt out of direct marketing, and new limits on targeting, are **proposed**, not law. The Government agreed in principle in September 2023, and we found no passed Act. What binds you today is APP 7 in the Privacy Act, and for email, SMS and calls, the Spam Act 2003 and the Do Not Call Register Act 2006.",
    "This page covers the proposal, the current rules and how they fit together. Each statement carries its status and the date we checked (1 December 2026). General information, not legal advice.",
  ],
  sections: [
    {
      h2: "What is proposed",
      body: [
        "The Government response to the Privacy Act Review Report, released on 28 September 2023, agreed in principle to define direct marketing, targeted advertising, targeting and trading (proposal 20.1). It stressed that the definitions need more consultation, and that tracking-based interest advertising should be told apart from contextual advertising based on the page being viewed. Status: **proposed**.",
        "It agreed in principle that individuals should have an unqualified right to opt out of their personal information being used or disclosed for direct marketing (proposal 20.2), and said consideration would be given to harmonising the Privacy Act, the Spam Act and the Do Not Call Register Act. Status: **proposed**.",
        "On targeting, it agreed in principle that targeting individuals should be fair and reasonable, and that targeting based on sensitive information should be prohibited with an exception for socially beneficial content (proposal 20.8). It also agreed in principle to prohibit direct marketing to a child unless the information came directly from the child and the marketing is in the child's best interests (proposal 20.5). Status: **proposed**.",
      ],
    },
    {
      h2: "What is law today",
      body: [
        "Status: **commenced**. APP 7 generally prohibits an organisation from using or disclosing personal information for direct marketing, then allows it in set cases. One case is where the organisation collected the information from the individual, the person would reasonably expect the use, you give a simple way to opt out and they have not opted out. Where those conditions are not met, consent is the usual route.",
        "APP 7.6 and 7.7 let a person ask not to receive direct marketing and ask where you got their details. You must act on an opt-out request within a reasonable period and without charge. APP 7.8 says APP 7 does not apply to the extent the Spam Act or the Do Not Call Register Act applies, so for electronic messages and phone calls those Acts do the work.",
        "The Spam Act requires consent, sender identification and a working unsubscribe in commercial electronic messages. Our page on the [Spam Act and the Privacy Act for direct marketing](/spam-act/spam-act-vs-privacy-act-direct-marketing) shows which one answers which question, and the page on [unsubscribe requirements](/spam-act/unsubscribe-requirements-five-working-days) covers timing.",
      ],
    },
    {
      h2: "What we checked for a passed Act",
      body: [
        "The legislation.gov.au version history for the Privacy Act 1988, checked on 1 December 2026, shows no amending Act that creates the proposed opt-out right or a targeting rule. The 2024 amending Act did not rewrite APP 7, but since 11 December 2024 section 13K of the Privacy Act lets infringement notices be issued for failing to give a simple opt-out (APP 7.2(c) and 7.3(c)) or to act on an opt-out request in a reasonable period (APP 7.7(a)). Status: **commenced**. The Attorney-General's Department privacy page describes the remaining proposals as agreed in principle and still to be progressed.",
      ],
    },
    {
      h2: "Practical reading for a small business",
      body: [
        "Most small firms market by email, SMS and social media. For email and SMS the Spam Act already sets consent and unsubscribe rules, and a proposed unqualified opt-out would mostly echo it. The bigger change would be for online targeting with tracking, such as custom audiences built from customer lists or pixel data.",
        "If you upload a customer email list to an advertising platform, treat it as a disclosure of personal information and check that your notice told people. Keep an opt-out list, and apply it to every channel and every tool, not only your newsletter.",
      ],
    },
  ],
  checklistHeading: "What to do now",
  checklist: [
    "List every channel you use for marketing: email, SMS, calls, social and paid ads.",
    "Record how and when you obtained consent for each list.",
    "Confirm every message identifies you and has a working unsubscribe.",
    "Keep one suppression list and apply it to every tool and every channel.",
    "Check you have a way to tell people where you got their details if they ask.",
    "Review any customer list uploaded to ad platforms and record the legal basis.",
    "Take extra care before marketing to anyone under 18 and record why it is justified.",
    "Check the Do Not Call Register before any telemarketing campaign.",
    "Diary a quarterly look at the Attorney-General's Department privacy page.",
  ],
  faqs: [
    {
      q: "Is there a legal right to opt out of direct marketing now?",
      a: "Yes, in practice. APP 7.6 and 7.7 let a person request no more direct marketing, and the Spam Act requires a working unsubscribe in commercial electronic messages.",
    },
    {
      q: "What is only proposed?",
      a: "An unqualified opt-out right across the Privacy Act, new definitions, a fair and reasonable rule for targeting, a ban on targeting using sensitive information and limits on marketing to children.",
    },
    {
      q: "Does APP 7 apply to emails?",
      a: "APP 7.8 says it does not apply to the extent the Spam Act applies. For commercial email and SMS, the Spam Act is the main source of rules.",
    },
    {
      q: "Does a small business have to follow APP 7?",
      a: "Generally not if it sits under the AU$3 million line, unless an exception applies, such as trading in personal information. The Spam Act applies to businesses of any size.",
    },
  ],
  sources: [
    { label: "Government response to the Privacy Act Review Report, chapter 20 proposals (ag.gov.au)", url: "https://www.ag.gov.au/sites/default/files/2023-09/government-response-privacy-act-review-report.PDF" },
    { label: "Privacy Act 1988, Schedule 1 APP 7 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A03712/latest/text" },
    { label: "Spam Act 2003 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
  related: ["/spam-act/spam-act-vs-privacy-act-direct-marketing", "/spam-act/unsubscribe-requirements-five-working-days", "/questions/can-i-use-customer-emails-for-marketing", "/privacy-reform/privacy-reform-timeline-2026-2027", "/free-audit"],
  updated: "2026-12-01",
  published: "2026-12-01",
};

export default entry;
