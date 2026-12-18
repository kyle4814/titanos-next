import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import SectionReveal from "@/components/SectionReveal";
import SectionHeading from "@/components/SectionHeading";
import AnimatedButton from "@/components/AnimatedButton";
import HoursCounter from "@/components/HoursCounter";
import ContactButtons from "@/components/ContactButtons";
import { BOOK_HREF } from "@/lib/config";
import { OpenLoop } from "@/components/FlexBlock";
import { Analogy, FrontLoad, FreeStart } from "@/components/SalesKit";
import PhoneFold from "@/components/PhoneFold";
import PricingGlance from "@/components/home/PricingGlance";
import { Hero, Film, FindOffer } from "@/components/home-redesign/Sections";
import { WhatWeDo } from "@/components/home-redesign/WhatWeDo";

const baseMetadata: Metadata = {
  title: "Titanos | AI automation and Privacy Act compliance, Brisbane",
  description:
    "One operator finds the manual task eating your week and builds the system that does it. Free consultation, free security scan, fixed-price Privacy Act compliance.",
  alternates: { canonical: "https://titanos.tech/" },
  openGraph: {
    title: "Titanos | AI automation and Privacy Act compliance",
    description:
      "Free consultation and report, free security scan, fixed-price Privacy Act compliance. One operator, Brisbane, ABN 34 318 502 254.",
    url: "https://titanos.tech/",
    siteName: "Titanos",
    type: "website",
  },
};

export const metadata: Metadata = withSeo("/", baseMetadata);

type ThreadStep = { num: string; title: string; body: string };
const AUDIT_STEPS: ThreadStep[] = [
  { num: "I", title: "You tell me how your business runs", body: "How your day-to-day actually works, in your own words." },
  { num: "II", title: "We find the repetitive work", body: "Together we find what's costing you the most time and money." },
  { num: "III", title: "I tell you straight", body: "What's automatable, what it'd take, and what it's worth. If it's not worth it, I'll say so." },
  { num: "IV", title: "We start in month 1", body: "If it makes sense, we build your first system inside month 1 of a retainer." },
];

// The homepage stays short: each long section lives on the page that owns its topic (components/home/moved/).
const GO_DEEPER = [
  { href: "/case-studies", title: "Case studies and demonstrations", body: "Explore dated builds, test evidence and clearly labelled demo projects." },
  { href: "/pricing", title: "Partnerships and prices", body: "Pick a partnership, see every door from free to enterprise, and test the cost of manual work with your own figures." },
  { href: "/how-it-works", title: "How it works", body: "Where the manual work quietly costs you, and the one path from first message to a running system." },
  { href: "/ai-delivery", title: "What we automate", body: "Leads, support, bookings, content, follow-up, reporting and admin." },
  { href: "/leads", title: "Verified leads", body: "Public business information only, in one-off programmes." },
];


export default function Home() {
  return (
    <>
      <Hero />
      <WhatWeDo />
      <FindOffer />
      <Film />
      <HoursCounter />

      <section style={{ padding: "0 20px 28px", position: "relative", zIndex: 2 }}>
        <p
          style={{
            fontFamily: "var(--font-body), system-ui, sans-serif",
            fontWeight: 400,
            fontSize: "var(--fs-lg)",
            color: "var(--ice)",
            maxWidth: "var(--maxw-prose)",
            margin: "0 auto 26px",
            textAlign: "center",
            lineHeight: 1.65,
          }}
        >
          <strong style={{ color: "var(--gold)" }}>You know the work that eats your week.</strong>{" "}
          Missed enquiries. Quotes nobody follows up on. Compliance risk you cannot see until it
          costs you. I run the same system on my own business first, I show you what it did, and
          then I build yours, privacy-compliant by design. Your team stays. They get their hours back.
        </p>

        <div style={{ textAlign: "center" }}>
          <div style={{ display: "inline-flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            <AnimatedButton href={BOOK_HREF} variant="primary">
              Book a free call with Kyle →
            </AnimatedButton>
            <AnimatedButton href="/how-it-works" variant="secondary">
              See how it works →
            </AnimatedButton>
          </div>
          <p style={{ fontSize: "var(--fs-sm)", color: "var(--dim)", marginTop: 12 }}>
            No cost · No obligation
          </p>
        </div>
      </section>

      {/* ═══ THE FREE AI AUDIT ═══ */}
      <SectionReveal style={{ padding: "var(--space-20) 20px", position: "relative", zIndex: 2 }}>
        <div className="container-vault">
          <SectionHeading title="Start with a free consultation and a free report" lead="A half-hour with Kyle, then a report on your business. No cost, no obligation, and a no is welcome." />
          <ol className="pe-audit">
            {AUDIT_STEPS.map((st) => (
              <li key={st.num} className="pe-card">
                <span className="pe-audit__n" aria-hidden="true">{st.num}</span>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </li>
            ))}
          </ol>
          <p style={{ textAlign: "center", color: "var(--ice)", fontSize: "var(--fs-body)", maxWidth: "var(--maxw-prose)", margin: "24px auto 0", lineHeight: 1.7 }}>
            If there&apos;s nothing worth automating yet, <strong style={{ color: "var(--gold)" }}>I&apos;ll tell you that too</strong>.
          </p>
          <div style={{ marginTop: 24 }}>
            <ContactButtons heading="Book a call, or message Kyle. Whichever is easiest." />
          </div>
        </div>
      </SectionReveal>

      {/* GO DEEPER: the long sections live on their own pages now (2026-11-10, phone page cut from about 41 screens). */}
      <SectionReveal style={{ padding: "var(--space-12) 20px", position: "relative", zIndex: 2 }}>
        <div className="container-vault">
          <SectionHeading
            title="Everything else is one tap away"
            lead="The proof, the prices and the method each have their own page, so this one stays short. Every figure on them carries its source."
          />
          <nav aria-label="Go deeper" style={{ maxWidth: "var(--maxw-wide)", margin: "0 auto" }}>
            <PhoneFold className="grid-doors" keep={2} label="Show every door">
            {GO_DEEPER.map((g) => (
              <a key={g.href} href={g.href} className="pe-door">
                <span className="pe-door__t">{g.title} →</span>
                <span className="pe-door__b">{g.body}</span>
              </a>
            ))}
            </PhoneFold>
          </nav>
        </div>
      </SectionReveal>

      {/* ═══ FRONT-LOAD: concerns answered before they are raised ═══ */}
      <FrontLoad
        extra={[
          { q: "Why monthly and not a one-off build?", a: "A system you build once and never touch again decays as usage and tools change. The retainer is one price that includes the build, the tuning and the support, instead of a build fee followed by a second sale later." },
          { q: "What is the 3-month minimum for?", a: "Month 1 is the build. Months 2 and 3 are where it gets tuned against how you actually use it, which is when it starts paying for itself. After that it is month-to-month, no lock-in." },
          { q: "We are not a tech business. Does this even apply to us?", a: "That is most of who I work with. You do not need to understand how it works, the same way you do not need to understand accounting software to use it. The free half-hour is for exactly that." },
          { q: "I am flat out. I do not have time for a project.", a: "Fair. Month 1 needs about an hour of your time in total: one call to work out which task is worth automating, one to check I built the right thing. If I need more than that, I have scoped it wrong." },
          { q: "Could I just do this myself with ChatGPT?", a: "Sometimes, genuinely, and I will say so if that is the honest answer. The part that eats weeks is not the prompt. It is the plumbing: getting it running against your real data and keeping it working when the tools change." },
          { q: "What if it breaks?", a: "Ongoing support is part of the retainer, not an add-on. Like a spare tyre and a full service history, anything that breaks can be rolled back to yesterday in one command." },
          { q: "Who are you, and why should I trust you?", a: <>Kyle Deligny, founder of TITANOS, Brisbane. ABN 34 318 502 254, verifiable on the Australian Business Register. My own security report is published in full at <a href="/our-evidence-pack" style={{ color: "var(--gold)" }}>/our-evidence-pack</a>, not a mock-up.</> },
          { q: "Is my data safe?", a: "Every system is built privacy-compliant by design. That is the other half of my practice, not a bolt-on." },
        ]}
      />

      {/* ═══ PRICES: compact list, same numbers and wording as /pricing (2026-11-12) ═══ */}
      <PricingGlance />

      {/* ═══ Final CTA ═══ */}
      <OpenLoop>You have seen the receipts. Would it be okay if I looked at your business the same way, free, and told you straight what I find? A no is welcome.</OpenLoop>
      <Analogy k="healthcheck" />
      <FreeStart />

      <p style={{ textAlign: "center", color: "var(--dim)", fontSize: "var(--fs-sm)", padding: "0 20px var(--space-12)" }}>
        <a href="/about" style={{ color: "var(--gold)" }}>About Titanos: who we are, the evidence and the method →</a>
      </p>
    </>
  );
}
