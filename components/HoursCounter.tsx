import { sampleHours, ledgerHours, LEDGER_SEED } from "@/lib/guestscan/hours";
import { STATS } from "@/lib/stats";

/** Home: the hours counter. Two labelled numbers, never blended (see lib/guestscan/hours.ts). */
export default function HoursCounter() {
  const s = sampleHours();
  const hrs = ledgerHours();
  return (
    <section aria-label="Hours handed back" style={{ textAlign: "center", padding: "var(--space-12) 20px" }}>
      <p style={{ fontSize: "var(--fs-xl)", margin: 0 }}>
        For an example domain with no email protection, fixes take about <strong>{s.byHandHours} hours</strong> by hand, or <strong>{s.planMinutes} minutes</strong> with a fix plan. <a href="/scan#instant">Check your domain free.</a>
      </p>
      <p style={{ color: "var(--dim)", fontSize: "var(--fs-sm)", marginTop: 8 }}>
        Estimate, not a measurement ({s.label}). {LEDGER_SEED.scans > 0
          ? <>Hours laid out for real visitors since {LEDGER_SEED.since}: <strong>{hrs}</strong> ({LEDGER_SEED.source}).</>
          : <>Actual visitor time savings are not yet measured (PENDING LIVE).</>}{" "}
        {STATS.scansLast30Days} scans were run in the 30 days to {STATS.asOf}.
      </p>
    </section>
  );
}
