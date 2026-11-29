import NumberCounter from "@/components/NumberCounter";
import SectionReveal from "@/components/SectionReveal";
import StatsTicker from "@/components/StatsTicker";
import { STATS, SCANS_PHRASE } from "@/lib/stats";
import { ARIANCE, arianceVisible, ariancePath } from "@/lib/case-studies/ariance";
import { CASES } from "@/lib/caseStudies";
import { Inscription } from "@/components/Myth";
import { Metrics, LedgerLine, Receipts, Systems, CaseStudy, Model, Trust } from "./Sections";

/**
 * The company-centric sections, moved off the homepage onto /about (Kyle, 2026-11-29, reviewer feedback: "The other stuff about the company
 * etc. That's a back page if they want to look at it"). Content is unchanged, only relocated. The .pe-company wrapper gives these sections
 * the same obsidian-and-gold styling they had on the homepage.
 */
export default function CompanySections() {
  return (
    <div className="pe-company" id="company">
      <Metrics />
      <LedgerLine />
      <Receipts />
      <Systems />
      <CaseStudy />
      <Model />
      <Trust />

      <section aria-label="What TITANOS is" style={{ padding: "var(--space-6) 20px var(--space-12)", position: "relative", zIndex: 2 }}>
        <Inscription
          label="US$0.97 to US$0.12 per job · recorded 8 October 2026"
          sub="We did not buy a bigger machine. We found the waste, turned each lesson into code, and ran it again. The proof is one tap away, with the source of every number."
        >
          The machine carries the complexity.
          <br />
          <span style={{ color: "var(--gold)" }}>You keep the judgement.</span>
        </Inscription>
      </section>

      <StatsTicker />

      <SectionReveal as="div" style={{ padding: "24px 20px 40px", position: "relative", zIndex: 2 }}>
        <div
          data-phi-reveal
          className="trust-bar"
          style={{
            maxWidth: "var(--maxw-wide)",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 0,
            border: "1px solid rgb(var(--gold-rgb) / 0.15)",
            borderRadius: "var(--radius-md)",
            background: "rgb(var(--gold-rgb) / 0.02)",
          }}
        >
          <TrustUnit big={<NumberCounter value={STATS.scansLast30Days} />} small={SCANS_PHRASE} />
          <TrustUnit big={<NumberCounter value={STATS.organisationsResearched} />} small="organisations researched in full dossiers" />
          <TrustUnit big="ABN 34 318 502 254" small="Australian-owned" tone="text" />
          <TrustUnit big="Personally reviewed" small="by Kyle before delivery" tone="text" last />
        </div>
        <p style={{ textAlign: "center", color: "var(--dim)", fontSize: "var(--fs-sm)", marginTop: 16 }}>
          Every finding is verifiable.{" "}
          <a href="/our-evidence-pack" style={{ color: "var(--gold)" }}>
            See the actual quality of work you would get, before you pay a cent →
          </a>
        </p>
        {arianceVisible ? (
          <p style={{ textAlign: "center", color: "var(--dim)", fontSize: "var(--fs-sm)", marginTop: 10 }}>
            Latest build:{" "}
            <a href={ariancePath} style={{ color: "var(--gold)" }}>{ARIANCE.title} →</a>
          </p>
        ) : (
          <p style={{ textAlign: "center", color: "var(--dim)", fontSize: "var(--fs-sm)", marginTop: 10 }}>
            Hero case study:{" "}
            <a href={`/case-studies/${CASES[0].slug}`} style={{ color: "var(--gold)" }}>{CASES[0].title} →</a>
          </p>
        )}
        <p style={{ textAlign: "center", color: "var(--dim)", fontSize: "var(--fs-sm)", marginTop: 10 }}>
          <a href="/case-studies" style={{ color: "var(--dim)", textDecoration: "underline", textUnderlineOffset: 3 }}>See the case studies</a>
        </p>
      </SectionReveal>
    </div>
  );
}

function TrustUnit({ big, small, tone = "gold", last }: { big: React.ReactNode; small: string; tone?: "gold" | "text"; last?: boolean }) {
  return (
    <div style={{ padding: "18px 20px", textAlign: "center", borderRight: last ? "none" : "1px solid rgb(var(--gold-rgb) / 0.10)" }}>
      <div
        style={{
          fontFamily: "var(--font-display), Georgia, serif",
          color: tone === "gold" ? "var(--gold)" : "var(--ice)",
          fontSize: tone === "gold" ? "clamp(1.4rem, 3vw, 1.75rem)" : "var(--fs-lg)",
          fontWeight: 700,
          letterSpacing: "0.02em",
          lineHeight: 1.15,
          marginBottom: 4,
        }}
      >
        {big}
      </div>
      <div style={{ fontSize: "var(--fs-xs)", color: "var(--dim)", letterSpacing: "0.06em", textTransform: "uppercase" }}>{small}</div>
    </div>
  );
}
