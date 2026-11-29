import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import SectionReveal from "@/components/SectionReveal";
import PageHero from "@/components/PageHero";
import AnimatedButton from "@/components/AnimatedButton";
import BuyButton from "@/components/BuyButton";
import FreeAuditForm from "@/components/FreeAuditForm";
import FaqItem from "@/components/FaqItem";
import { PRIVACY_CARE, PRIVACY_CARE_PARTS } from "@/lib/privacyCare";
import { BOOK_HREF } from "@/lib/config";

const TITLE = "Privacy Care for Online Stores | AU$149 a Month | TITANOS";
const DESC =
  "Keep your online store's privacy policy accurate as the store changes. A checkout and shopper data map with a policy rewrite (AU$490 one-off), monthly policy updates and privacy risk checks, or all three for AU$149 a month. No GST.";

export const metadata: Metadata = withSeo("/privacy-care", {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://titanos.tech/privacy-care" },
  openGraph: { title: TITLE, description: DESC, type: "website", url: "https://titanos.tech/privacy-care", images: [{ url: "/og-image.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og-image.png"] },
  robots: { index: true, follow: true },
});

const FAQ: { q: string; a: string }[] = [
  {
    q: "Is this legal advice?",
    a: "No. It is general information, not legal advice. We map what your store does and write a policy that matches it in plain English. If you need advice on a specific legal question, a lawyer is the right person to ask, and we are happy to work alongside yours.",
  },
  {
    q: "What do I need to give you?",
    a: "The address of your store and a short list of the apps and tools it uses. We read what is publicly visible on your store and ask you to confirm the rest. We never need your passwords.",
  },
  {
    q: "How long does the first part take?",
    a: "Five business days from the day you confirm your details. You get the shopper data map and the rewritten policy ready to paste into your store.",
  },
  {
    q: "What does the bundle include?",
    a: "All three parts for AU$149 a month. There is a 3-month minimum, and the AU$490 map and rewrite is included free. That works out to about AU$5 a day. No GST is charged.",
  },
  {
    q: "Can I buy just one part?",
    a: "Yes. The map and rewrite is AU$490 once. The monthly policy updates are AU$99 a month and the risk checks and law watch are AU$49 a month. Over the 3-month minimum the parts bought separately come to AU$934, and the bundle comes to AU$447.",
  },
  {
    q: "What happens after the 3 months?",
    a: "It continues month to month and you can stop whenever you like. Your rewritten policy and data map are yours to keep either way.",
  },
  {
    q: "Do you replace my web developer or my lawyer?",
    a: "No. Nobody is replaced. Your developer stays in charge of your store and your lawyer stays your lawyer. This keeps the privacy paperwork current so they have less to chase.",
  },
];

export default function PrivacyCarePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Privacy Care for online stores",
    serviceType: "Privacy policy and shopper data mapping for online stores",
    provider: { "@type": "Organization", name: "Titanos", url: "https://titanos.tech" },
    areaServed: "AU",
    offers: [
      { "@type": "Offer", name: "Checkout and shopper data map with policy rewrite", price: String(PRIVACY_CARE.oneOff), priceCurrency: "AUD", url: "https://titanos.tech/privacy-care" },
      { "@type": "Offer", name: "Privacy Care bundle, monthly", price: String(PRIVACY_CARE.bundle), priceCurrency: "AUD", url: "https://titanos.tech/privacy-care" },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <PageHero
        badge="PRIVACY CARE · FOR ONLINE STORES"
        title="Your store changes. Your privacy policy should keep up."
        tagline="Privacy Care maps what your store collects from shoppers, rewrites your policy to match, and keeps it current as you add apps and change how you sell. The bundle is AU$149 a month, about $5 a day, with no GST."
        sub="General information, not legal advice. It reads public information about your store and never needs your passwords. Would it be okay if we started with a free scan of your domain? A no is welcome."
      >
        <BuyButton href={PRIVACY_CARE.links.bundle} variant="primary" item="privacy-care-bundle" value={PRIVACY_CARE.bundle} ariaLabel="Buy the Privacy Care bundle for AU$149 a month">
          GET THE BUNDLE · AU$149 A MONTH
        </BuyButton>
        <BuyButton href={PRIVACY_CARE.links.mapRewrite} variant="secondary" item="privacy-care-map-rewrite" value={PRIVACY_CARE.oneOff} ariaLabel="Buy the checkout and shopper data map with policy rewrite for AU$490">
          MAP AND REWRITE ONLY · AU$490
        </BuyButton>
        <AnimatedButton href="/scan" variant="secondary">
          OR RUN THE FREE SCAN →
        </AnimatedButton>
      </PageHero>

      <div className="pe-page pe-page--narrow">
        <SectionReveal className="pe-section" id="free-audit">
          <p className="pe-eyebrow-line">Free privacy audit</p>
          <h2>Want it checked first? Ask for a free audit</h2>
          <FreeAuditForm source="privacy-care-top" idPrefix="fa-top" />
        </SectionReveal>
      </div>

      <div className="pe-page pe-page--narrow">
        <SectionReveal className="pe-section">
          <p className="pe-eyebrow-line">What you get</p>
          <h2>Three parts. Buy one, or take all three.</h2>
          <ol style={{ listStyle: "none", padding: 0, margin: "20px 0 0", display: "grid", gap: 16 }}>
            {PRIVACY_CARE_PARTS.map((p) => (
              <li key={p.n} className="pe-card pe-card--pad">
                <h3 style={{ margin: "0 0 6px" }}>{p.n}. {p.name}</h3>
                <p style={{ margin: "0 0 8px", color: "var(--pe-gold, var(--gold))", fontWeight: 600 }}>{p.price}</p>
                <p style={{ margin: 0, lineHeight: 1.65 }}>{p.body}</p>
              </li>
            ))}
          </ol>
        </SectionReveal>

        <SectionReveal className="pe-section">
          <p className="pe-eyebrow-line">The bundle</p>
          <h2>All three for AU$149 a month</h2>
          <div className="pe-prose">
            <p>
              Bought separately, the three parts come to AU$934 over three months (AU$490 once, then AU$148 a month). The bundle is AU$149 a month on a
              {" "}{PRIVACY_CARE.minMonths}-month minimum, which is AU$447, because the AU$490 map and rewrite is included free. That is about $5 a day. No GST is charged.
            </p>
            <p>
              After the minimum it runs month to month. Your rewritten policy and data map are yours to keep whether you continue or not.
            </p>
          </div>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 20 }}>
            <BuyButton href={PRIVACY_CARE.links.bundle} variant="primary" item="privacy-care-bundle" value={PRIVACY_CARE.bundle} ariaLabel="Buy the Privacy Care bundle for AU$149 a month">
          GET THE BUNDLE · AU$149 A MONTH
        </BuyButton>
            <BuyButton href={PRIVACY_CARE.links.mapRewrite} variant="secondary" item="privacy-care-map-rewrite" value={PRIVACY_CARE.oneOff} ariaLabel="Buy the map and rewrite for AU$490">
          JUST THE MAP AND REWRITE · AU$490
        </BuyButton>
          </div>
        </SectionReveal>

        <SectionReveal className="pe-section">
          <p className="pe-eyebrow-line">Delivery</p>
          <h2>Five business days for the first part</h2>
          <div className="pe-prose">
            <p>
              You pay, we ask for your store address and the list of apps it uses, and within {PRIVACY_CARE.deliveryDays} business days you have the shopper
              data map and the rewritten policy. The monthly parts start right after, so changes to your store are picked up from the first week.
            </p>
            <p>
              This is general information, not legal advice. It does not replace your lawyer, and nobody on your team is replaced.
            </p>
          </div>
        </SectionReveal>

        <SectionReveal className="pe-section">
          <p className="pe-eyebrow-line">FAQ</p>
          <h2>Questions store owners ask</h2>
          {FAQ.map((f) => (
            <FaqItem key={f.q} question={f.q}>{f.a}</FaqItem>
          ))}
        </SectionReveal>

        <SectionReveal className="pe-section" id="free-audit-bottom">
          <p className="pe-eyebrow-line">Free privacy audit</p>
          <h2>Send us your address and we will take a look</h2>
          <FreeAuditForm source="privacy-care-bottom" idPrefix="fa-bottom" />
        </SectionReveal>

        <SectionReveal className="pe-section" style={{ textAlign: "center" }}>
          <p className="pe-eyebrow-line">Start free</p>
          <h2>Not sure yet? Start with the free scan</h2>
          <p className="pe-lead" style={{ margin: "0 auto 26px" }}>
            The free scan reads public records for your domain and tells you in plain English what it finds. It costs nothing, needs no card, and a no is welcome.
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            <AnimatedButton href="/free-audit" variant="primary">ASK FOR A FREE AUDIT →</AnimatedButton>
            <AnimatedButton href="/scan" variant="secondary">RUN THE FREE SCAN →</AnimatedButton>
            <AnimatedButton href={BOOK_HREF} variant="secondary">BOOK A FREE CALL</AnimatedButton>
          </div>
        </SectionReveal>
      </div>
    </>
  );
}
