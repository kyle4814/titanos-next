// Pure model for the first-run flow. Progress is derived from real server data, never stored in the browser.
export type StepKey = "domain" | "verify" | "scan" | "plan";
export const STEPS: { key: StepKey; title: string }[] = [
  { key: "domain", title: "Add your domain" },
  { key: "verify", title: "Verify it is yours" },
  { key: "scan", title: "Run your first scan" },
  { key: "plan", title: "Pick a plan" },
];
export interface OnboardFacts {
  domain: { id: string; domain: string; verified: boolean } | null;
  scanned: boolean;        // the server holds a completed scan for the domain
  planChosen: boolean;     // a live subscription or the monitor is on
}
/** Index (0..3) of the step the person is on; 4 when everything is done. */
export function currentStep(f: OnboardFacts): number {
  if (!f.domain) return 0;
  if (!f.domain.verified) return 1;
  if (!f.scanned) return 2;
  if (!f.planChosen) return 3;
  return 4;
}
export const stepState = (i: number, cur: number): "done" | "now" | "next" => (i < cur ? "done" : i === cur ? "now" : "next");
/** Pick the domain to carry: the first unverified one if any (it needs work), else the first verified one without a scan. */
export function pickDomain<T extends { verified: boolean; lastScanAt?: number | null }>(rows: T[]): T | null {
  return rows.find((r) => !r.verified) ?? rows[0] ?? null;
}
export const dnsHost = (name: string, domain: string) => (name.endsWith("." + domain) ? name.slice(0, -(domain.length + 1)) : name);
