import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import SectionReveal from "@/components/SectionReveal";
import PageHero from "@/components/PageHero";
import FreeAuditForm from "@/components/FreeAuditForm";

const TITLE = "Free Privacy Audit for Your Website | TITANOS";
const DESC =
  "Ask for a free privacy audit of your online store or practice website. We read what is publicly visible, tell you in plain English what we find, and reply by email. No card, no obligation.";

export const metadata: Metadata = withSeo("/free-audit", {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://titanos.tech/free-audit" },
  openGraph: { title: TITLE, description: DESC, type: "website", url: "https://titanos.tech/free-audit", images: [{ url: "/og-image.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og-image.png"] },
  robots: { index: true, follow: true },
});

export default function FreeAuditPage() {
  return (
    <>
      <PageHero
        badge="FREE PRIVACY AUDIT"
        title="Find out what your website tells shoppers and patients about their data."
        tagline="Send us your address and we read what is publicly visible, then reply by email with what we find in plain English. It is free, needs no card and takes you about a minute."
        sub="General information, not legal advice. We never ask for passwords, and a no is always welcome."
      />
      <div className="pe-page pe-page--narrow">
        <SectionReveal className="pe-section">
          <p className="pe-eyebrow-line">Request your audit</p>
          <h2>Tell us where to look</h2>
          <FreeAuditForm source="free-audit-page" idPrefix="fa-page" />
        </SectionReveal>
        <SectionReveal className="pe-section">
          <p className="pe-eyebrow-line">What happens next</p>
          <h2>A reply within one business day</h2>
          <div className="pe-prose">
            <p>We read the public side of your site: the privacy policy, cookie and tracking notices, forms and the apps visible on the page. Then we email you a short, plain note on what we found and what we would fix first.</p>
            <p>Nothing is changed on your site, nobody is replaced, and your developer and lawyer stay in charge. If you want help afterwards, we will say what it would cost. If you do not, that is fine.</p>
          </div>
        </SectionReveal>
      </div>
    </>
  );
}
