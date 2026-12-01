import type { Seo2Entry } from "@/lib/seo2/types";

const entry: Seo2Entry = {
  slug: "do-not-call-register-for-small-business",
  label: "Do Not Call Register for small business",
  title: "Do Not Call Register Rules for Small Business Callers",
  metaDescription: "What the Do Not Call Register Act 2006 and the telemarketing standard require of small businesses that phone prospects: numbers covered, hours and ID.",
  h1: "Do Not Call Register: the rules if your small business makes sales calls",
  intro: [
    "If your business phones people to sell, advertise or promote something, you must not call a number on the Do Not Call Register unless the person consented or the call is exempt. Under the Do Not Call Register Act 2006 the Register covers private and domestic numbers, not business numbers, but the rules on hours, identifying yourself and ending calls apply to telemarketing calls more widely.",
    "This page covers who is on the Register, how to check a list, the calling hours and information rules in the Telecommunications (Telemarketing and Research Calls) Industry Standard 2017, and the calls that are not telemarketing at all. ACMA administers the Register and enforces the rules.",
  ],
  sections: [
    {
      h2: "What counts as a telemarketing call",
      body: [
        "Section 5 of the Act defines a telemarketing call as a voice call to an Australian number where one of the purposes is to offer or advertise goods, services, land or a business or investment opportunity, or to solicit donations. One purpose is enough, so a courtesy call that also pitches an upgrade can qualify. The Industry Standard notes that calls with a recorded or synthetic voice are voice calls too.",
        "The Do Not Call Register Regulations 2017 list calls that are not telemarketing when their primary purpose is a recall, a fault, rescheduling or reminding about an appointment, a payment matter, or a response to the customer's own order, enquiry or request made within a reasonable time. The Regulations give the example of a broker phoning someone who filled in an online form asking for more information about mortgage products.",
      ],
    },
    {
      h2: "Whose numbers are on the Register",
      body: [
        "Section 14 makes a number eligible if it is used mainly for private or domestic purposes, is used only for fax, is used only by a government body, or is an emergency service number. ACMA says you cannot add a business phone number, though a number used for both can be registered if personal use is more than 50 percent of the total.",
        "For a small business this has two effects. A company landline taken from a directory is outside the Register. A sole trader's personal mobile that appears on their website may be on it, because the test is how the number is used and not how it was found. When you cannot tell, check.",
      ],
    },
    {
      h2: "Checking a list before you dial",
      body: [
        "Section 11 prohibits making or causing a telemarketing call to a registered number. The defences are consent, a recent wash, mistake and reasonable precautions with due diligence. The wash defence applies where you submitted the number to the Register under section 19 and, in the 30 days before the call, were told it was not registered. The due diligence defence needs a real process, not a good intention.",
        "ACMA says the Register does not block calls, it lets you check your calling lists. A fee may apply to the check under the access fee determination. If you hire a call centre, section 11(9) treats you as having caused its calls, and ACMA says outsourcing does not outsource your obligations.",
      ],
    },
    {
      h2: "Hours and what you must say",
      body: [
        "The Industry Standard bans telemarketing calls before 9 am and after 8 pm on weekdays, before 9 am and after 5 pm on Saturday, and all day Sunday. It also bans calls on seven national public holidays: New Year's Day, Australia Day, Good Friday, Easter Monday, Anzac Day, Christmas Day and Boxing Day, plus the substitute weekday holidays. Research calls have longer hours. The times are read at the usual residential address of the person you are calling, and a person can agree in advance to a call outside them.",
        "As soon as the call starts you must give your given name, your business name, the name of the business on whose behalf you call if different, and the purpose. If asked, you must give contact details and complaint contact details. You must end the call at once if the person asks or shows they do not want to continue, and you must leave caller ID on, with a number that can take a return call for at least 30 days.",
        "The Standard's times are tied to a residential address, so it is not clear how they apply to a call to a business number. A prudent small business keeps to the same hours.",
      ],
      table: {
        caption: "Permitted telemarketing call times (not research calls)",
        head: ["Day", "Allowed", "Notes"],
        rows: [
          ["Monday to Friday", "9 am to 8 pm", "Not on the national public holidays listed"],
          ["Saturday", "9 am to 5 pm", "Not on a listed holiday that falls on Saturday"],
          ["Sunday", "Not allowed", "Unless the person agreed in advance to a call at that time"],
        ],
      },
    },
    {
      h2: "What enforcement has looked like",
      body: [
        "When ACMA announced TAB's penalty in July 2026 it described 351 calls to registered numbers without consent, 82 calls outside permitted hours, and nearly 4,000 calls without properly identifying the caller or the purpose. The Act's maximum for a body corporate without a prior record is 100 penalty units per contravention of section 11(1), and 2,000 units for same-day contraventions, matching the Spam Act. ACMA can also issue a formal warning under section 40.",
      ],
    },
  ],
  checklistHeading: "Set up a compliant call process",
  checklist: [
    "Decide whether your calling list contains private numbers, business numbers or both.",
    "Check private numbers against the Register before each campaign, and record the date and result.",
    "Remove any number that is registered unless you hold the person's consent.",
    "Load permitted hours into your dialler, including public holidays.",
    "Write an opening script with your name, business name and purpose.",
    "Train staff to end the call at once when asked.",
    "Leave caller ID on and use a number that you will answer for 30 days.",
    "Keep a record of consent, the date and how it was given.",
    "Ask any call centre to show its list checking and calling records.",
    "Check state or territory laws, which the Standard says continue to operate alongside it.",
  ],
  faqs: [
    { q: "Can I call a business landline from a directory?", a: "The Register does not cover numbers used primarily for business, so section 11 does not apply to them. The Industry Standard's conduct rules still apply to telemarketing calls, so give your details and end the call when asked." },
    { q: "How long after joining the Register are calls restricted?", a: "ACMA says that after a number has been on the Register for 30 days, telemarketers can call only with consent or if they are exempt." },
    { q: "Who is exempt from the Register?", a: "ACMA lists government bodies and agencies, registered charities, educational institutions the person is or was a student of, registered political parties, members of parliament and election candidates. Exempt callers must still follow the conduct rules." },
    { q: "Does consent last forever?", a: "ACMA says a person can withdraw consent at any time and that consent to telemarketing more than three months old becomes stale unless the person agreed to a longer period in clear terms." },
  ],
  sources: [
    { label: "Do Not Call Register Act 2006, Federal Register of Legislation", url: "https://www.legislation.gov.au/C2006A00088/latest/text" },
    { label: "Do Not Call Register Regulations 2017", url: "https://www.legislation.gov.au/F2017L00237/latest/text" },
    { label: "Telecommunications (Telemarketing and Research Calls) Industry Standard 2017", url: "https://www.legislation.gov.au/F2017L00323/latest/text" },
    { label: "ACMA, Do Not Call Register", url: "https://www.acma.gov.au/do-not-call-register" },
    { label: "ACMA, dealing with telemarketing", url: "https://www.acma.gov.au/say-no-to-telemarketers" },
    { label: "ACMA, TAB pays $2.7m", url: "https://www.acma.gov.au/articles/2026-07/tab-pays-27m-telemarketing-and-spam-breaches" },
  ],
  related: ["/spam-act", "/spam-act/business-cards-and-trade-show-leads", "/spam-act/spam-act-penalties-and-acma-enforcement", "/questions/can-i-use-customer-emails-for-marketing", "/book"],
  updated: "2026-12-01",
};

export default entry;
