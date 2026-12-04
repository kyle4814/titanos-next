import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import type { CSSProperties } from "react";
import PageHero from "@/components/PageHero";
import { CASES } from "@/lib/caseStudies";
import { ARIANCE, arianceVisible, ariancePath } from "@/lib/case-studies/ariance";
import { FlexNumber, OpenLoop } from "@/components/FlexBlock";
import { FLEX } from "@/lib/flex";
import CaseCard from "@/components/cases/CaseCard";
import SpeedStrip from "@/components/cases/SpeedStrip";
import s from "@/components/cases/cases.module.css";

const META_TITLE = "Case studies | TITANOS";
const META_DESC =
  "Real builds and labelled demo projects: what was made, how fast, what it cost, and how it was tested. Counts come from the git log or the demo's own test run.";

const baseMetadata: Metadata = {
  title: META_TITLE,
  description: META_DESC,
  alternates: { canonical: "https://titanos.tech/case-studies" },
  openGraph: { title: META_TITLE, description: META_DESC, type: "website", url: "https://titanos.tech/case-studies" },
  robots: { index: true, follow: true },
};

export const metadata: Metadata = withSeo("/case-studies", baseMetadata);

const SECTION: CSSProperties = { padding: "var(--pe-sp-7) var(--pe-gutter, 20px)", position: "relative", zIndex: 2 };

const REAL = CASES.filter((c) => c.label !== "SYNTHETIC");
const DEMOS = CASES.filter((c) => c.label === "SYNTHETIC");

export default function CaseStudies() {
  return (
    <div>
      <PageHero
        badge="Case studies"
        title="The receipts library."
        sub="Real builds first, then demo projects: sample work on invented data. Each shows its speed, its cost and how it was tested. Names stay private."
      />
      <section style={{ ...SECTION, paddingBottom: 0 }}>
        <div style={{ maxWidth: 860, margin: "0 auto" }}>
          <FlexNumber f={FLEX.fleetJobs} />
          <p className="pe-muted" style={{ fontSize: "var(--pe-fs-body)", lineHeight: 1.75, margin: "14px 0 0", maxWidth: "60ch" }}>
            Method: counted from our own job log over 24 hours. Every case below is built the same way, from our own work, on public
            information. Nothing of anyone&apos;s is touched, nobody is replaced, and the client&apos;s IT stays in charge.
          </p>
        </div>
      </section>
      <OpenLoop>That is the volume. What does one finished build look like up close?</OpenLoop>
      <section style={{ ...SECTION, paddingBottom: 0 }}>
        <SpeedStrip cases={REAL} />
      </section>
      <section style={SECTION}>
        <div className={`${s.bento} ${s.wide}`}>
          {arianceVisible && (
            <CaseCard
              feature
              href={ariancePath}
              cover={ARIANCE.cover.src}
              coverAlt={ARIANCE.cover.alt}
              kicker="Hero case study"
              sector={ARIANCE.sector}
              title={ARIANCE.title}
              teaser={ARIANCE.teaser}
              label={ARIANCE.label}
            />
          )}
          {REAL.map((c, i) => (
            <CaseCard
              key={c.slug}
              feature={!arianceVisible && i === 0}
              kicker={!arianceVisible && i === 0 ? "Hero case study" : undefined}
              href={`/case-studies/${c.slug}`}
              cover={c.cover}
              coverAlt={c.coverAlt}
              sector={c.sector}
              title={c.title}
              teaser={c.teaser}
              label={c.label}
              big={c.facts[0]}
            />
          ))}
        </div>
        <h2 style={{ color: "var(--pe-text)", fontWeight: 700, fontSize: 26, textAlign: "center", margin: "72px 0 10px" }}>Demo projects</h2>
        <p className="pe-muted" style={{ textAlign: "center", maxWidth: "60ch", margin: "0 auto 28px", fontSize: "var(--pe-fs-body)", lineHeight: 1.7 }}>
          Sample work I built to show how I deliver the jobs I offer. There is no client behind any of these, the data is invented, and every number is
          from the demo&apos;s own test run on 4 December 2026. They are not business results.
        </p>
        <div className={`${s.bento} ${s.wide}`}>
          {DEMOS.map((c) => (
            <CaseCard
              key={c.slug}
              href={`/case-studies/${c.slug}`}
              cover={c.cover}
              coverAlt={c.coverAlt}
              sector={c.sector}
              title={c.title}
              teaser={c.teaser}
              label={c.label}
              big={c.facts[0]}
            />
          ))}
        </div>
        <p className="pe-muted" style={{ textAlign: "center", marginTop: 48, fontSize: "var(--pe-fs-body)" }}>
          Would it be okay if we looked at a build like this for your business?{" "}
          <a href="/audit" className="pe-textlink">
            Book a free consultation
          </a>
          , and a no is welcome.
        </p>
      </section>
    </div>
  );
}
