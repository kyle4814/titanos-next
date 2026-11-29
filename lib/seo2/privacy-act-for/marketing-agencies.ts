import type { Seo2Entry } from "@/lib/seo2/types";

const ACT = "https://www.legislation.gov.au/C2004A03712/latest/text";

const entry: Seo2Entry = {
  slug: "marketing-agencies",
  label: "Marketing agencies",
  title: "Privacy Act for Marketing Agencies in Australia",
  metaDescription: "Marketing agencies handle other people's customer lists. See how the Privacy Act, Spam Act and Do Not Call rules apply to list buying, email and tracking.",
  h1: "The Privacy Act for marketing agencies",
  intro: [
    "A marketing agency is rarely only a bystander to privacy law. You hold client customer lists, build audiences, run email and SMS, place tracking tags and sometimes buy data, and each of those activities can bring you under the Privacy Act 1988 and two separate marketing statutes. Turnover under AU$3 million does not settle the question, because paying for personal information or passing it on for a benefit takes a business out of the small business exemption.",
    "This page sets out which rules apply to which activity, who is responsible when you act for a client, and a checklist.",
  ],
  sections: [
    {
      h2: "The exemption and the data you buy or share",
      body: [
        "Section 6D(4)(d) says a business is not a small business operator if it provides a benefit, service or advantage to collect personal information about another individual from anyone else. Paying a data broker for a contact list fits that wording. Section 6D(4)(c) removes a business that discloses personal information about another individual to anyone else for a benefit, service or advantage, which covers renting or selling a list. Section 6D(7) and (8) restore the exemption where the individual consented, or where the activity is required or authorised by legislation.",
        "An agency that only handles a client's customer data under instructions is in a different position, but you still need a view on what you hold. Our [small business exemption versus APP entity](/compare/small-business-exemption-vs-app-entity) page walks through the test.",
      ],
    },
    {
      h2: "Direct marketing under APP 7",
      body: [
        "APP 7.1 bars an organisation from using or disclosing personal information for direct marketing unless an exception applies. APP 7.2 permits it for non-sensitive information collected from the individual where they would reasonably expect it and a simple opt out exists. APP 7.3 covers information collected from someone else, or collected where the individual would not expect the use, and asks for consent unless that is impracticable, a simple opt out and a prominent statement in each communication. APP 7.4 requires consent for sensitive information, and that includes health information, so a campaign built on a segment such as people with a medical condition needs real consent.",
        "APP 7.6 and 7.7 give people the right to ask who you got their details from, and you must usually tell them within a reasonable period and without charge. An agency that cannot name the source of a purchased list is not ready for that request.",
      ],
    },
    {
      h2: "Email, SMS and calls",
      body: [
        "APP 7.8 says the principle does not apply to the extent the Spam Act 2003 or the Do Not Call Register Act 2006 apply, so those two laws set the rules for the channel. Section 16 of the Spam Act bars sending a commercial electronic message with an Australian link without consent, section 17 requires accurate sender identification that stays valid for at least 30 days, and section 18 requires a functional unsubscribe facility. Sections 20 to 22 prohibit supplying, acquiring or using address-harvesting software and harvested-address lists, which is the legal problem with scraped lists.",
        "Section 11 of the Do Not Call Register Act bars telemarketing calls to registered numbers unless an exemption or consent applies. Section 12 matters most for agencies: a person must not enter a contract under which telemarketing calls are likely to be made unless it expressly requires the other party to comply with that Act. If you run campaigns through an outside call centre, that clause belongs in your contract with them.",
      ],
    },
    {
      h2: "Tracking, profiling and the new rules",
      body: [
        "Pixels, tags and audience uploads send personal information to platforms, often overseas, so APP 8 and the client's privacy policy are involved, and the client must be able to tell people about it under APP 5. A pixel on a health or financial form raises the sensitivity of what is sent. Since the statutory tort took effect, an individual can sue another person for a serious invasion of privacy that is intentional or reckless, which includes misusing information about them. It is not limited to APP entities.",
        "From 10 December 2026, APP 1.7 requires a privacy policy to describe certain computer-made decisions that could significantly affect a person's rights or interests. Ordinary ad delivery may fall outside that test, but a tool that decides who is offered a price, a credit product or a service should be assessed. The Children's Online Privacy Code must also be developed by the Commissioner under section 26GC, so check OAIC for its status if you target young audiences.",
      ],
    },
    {
      h2: "Who is responsible when you act for a client",
      body: [
        "The client's own obligations do not go away when it hires you, and yours do not go away because the client signed off. Put the split into the services agreement: who holds the list, who records consent, who handles opt outs and who notifies the OAIC if a breach occurs. Section 26WE applies to any APP entity that holds the information, and a campaign list sitting in your platform may mean you are both holders.",
      ],
    },
  ],
  checklistHeading: "Marketing agency privacy checklist",
  checklist: [
    "For every list, record the source, the date and the consent wording, and refuse any list you cannot trace.",
    "Never buy or use a harvested email list, and check data supplier contracts for how contacts were collected.",
    "Put a functional unsubscribe link and accurate sender details in every commercial email, and process opt outs promptly.",
    "Apply a suppression list across every client campaign, and check it against the Do Not Call Register before any outbound call.",
    "Add the section 12 compliance clause to every contract with a call centre or lead generator.",
    "Strip sensitive segments such as health conditions from targeting unless you hold explicit consent.",
    "Audit every pixel, tag and audience upload on client sites, and list the platforms that receive data.",
    "Agree in each services contract who owns the list, who records consent and who notifies in a breach.",
    "Prepare a standard reply for a source request under APP 7.6, so staff can answer it within days.",
    "Delete campaign data and exports when the contract ends, and confirm it in writing to the client.",
  ],
  faqs: [
    {
      q: "Can I email a business contact I found on a website?",
      a: "Consent under Schedule 2 of the Spam Act can be express or reasonably inferred from conduct and relationships. Publication alone is not consent, though a conspicuously published work address with no no-spam statement can count for messages relevant to that role. Harvested lists are barred by sections 20 to 22.",
    },
    {
      q: "Is a client's customer list covered when I hold it?",
      a: "Yes, if it contains personal information and you are an APP entity, or if your client is one and you hold it for them. Section 6(1) says an entity holds information when it has possession or control of a record containing it.",
    },
    {
      q: "Does APP 7 apply to B2B email?",
      a: "APP 7.8 says it does not apply to the extent the Spam Act applies, and the Spam Act regulates commercial electronic messages including business ones. Personal information about a named individual still engages other APPs.",
    },
    {
      q: "What if a customer asks where we got their details?",
      a: "APP 7.6(e) gives them that right when you use their information for direct marketing, and APP 7.7 says you must usually answer within a reasonable period, free of charge, unless that is impracticable or unreasonable.",
    },
  ],
  sources: [
    { label: "Privacy Act 1988, sections 6D and Schedule 1 APP 5, 7 and 8 (legislation.gov.au)", url: ACT },
    { label: "Spam Act 2003, sections 16 to 22 and Schedule 2 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2004A01214/latest/text" },
    { label: "Do Not Call Register Act 2006, sections 11 and 12 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2006A00088/latest/text" },
    { label: "Privacy and Other Legislation Amendment Act 2024, section 26GC and Schedule 1 Part 15 (legislation.gov.au)", url: "https://www.legislation.gov.au/C2024A00128/latest/text" },
    { label: "OAIC: Australian Privacy Principles", url: "https://www.oaic.gov.au/privacy/australian-privacy-principles" },
  ],
  related: ["/privacy-act", "/compare/small-business-exemption-vs-app-entity", "/privacy-reform/automated-decision-making-transparency", "/templates/collection-notice-template", "/privacy-care", "/free-audit"],
  updated: "2026-11-29",
  published: "2026-11-29",
};

export default entry;
