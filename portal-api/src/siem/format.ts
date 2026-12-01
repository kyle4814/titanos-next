// JSON lines and ArcSight CEF rendering of the event envelope. Pure functions, no I/O.
// Log injection is the main risk: every customer-influenced string (domain names, finding details, proof URLs) lands in a
// line a SIEM parses by delimiter, so each field is length-capped, stripped of control characters and escaped per CEF rules.
import type { Envelope, EventRow } from "./types.ts";

export function toEnvelope(r: EventRow): Envelope {
  let data: Record<string, unknown> = {};
  try { const v = JSON.parse(r.data_json); if (v && typeof v === "object" && !Array.isArray(v)) data = v; } catch { /* a corrupt row still ships, with empty data */ }
  const e: Envelope = { id: r.id, type: r.type, api_version: r.api_version, created: new Date(r.occurred_at).toISOString(), account_id: r.account_id, data, seq: r.seq };
  if (r.tenant_id) e.tenant_id = r.tenant_id;
  if (r.domain_id && r.domain) e.domain = { id: r.domain_id, name: r.domain };
  return e;
}
export const toJsonLine = (e: Envelope): string => JSON.stringify(e);   // JSON.stringify never emits a raw newline, so one event is one line

const CTRL = /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f-\u009f\u2028\u2029]/g;   // everything except \t \n \r (those are handled below)
const clean = (v: unknown, cap: number): string => {
  let s = typeof v === "string" ? v : v === undefined || v === null ? "" : String(v);
  if (s.length > cap) s = s.slice(0, cap);
  return s.replace(CTRL, "");
};
// Header fields (vendor, product, signature id, name): escape backslash and pipe, flatten every line break and tab.
export const cefHeader = (v: unknown, cap: number): string => clean(v, cap).replace(/[\r\n\t]+/g, " ").replace(/\\/g, "\\\\").replace(/\|/g, "\\|");
// Extension values: escape backslash and equals, line breaks become the two characters \n.
export const cefExt = (v: unknown, cap: number): string => clean(v, cap).replace(/\\/g, "\\\\").replace(/=/g, "\\=").replace(/\r\n|\r|\n/g, "\\n").replace(/\t/g, " ");

const NAMES: Record<string, string> = {
  "finding.opened": "Email security finding opened", "finding.fixed": "Finding proven fixed", "finding.regressed": "Fixed finding regressed",
  "scan.completed": "Scan completed", "scan.failed": "Scan could not read DNS", "domain.added": "Domain added", "domain.verified": "Domain verified", "domain.removed": "Domain removed",
  "fix.applied": "Fix applied", "fix.rolled_back": "Fix rolled back", "fix.undone": "Fix undone", "fix.refused": "Fix refused", "report.ready": "Report ready",
  "key.created": "API key created", "key.revoked": "API key revoked", "webhook.endpoint.disabled": "Webhook endpoint disabled", "integration.connection.failed": "Integration connection failed",
  "dns.change.proposed": "DNS change proposed", "dns.change.applied": "DNS change applied", "dns.change.reverted": "DNS change reverted", "titanos.test": "SIEM destination test",
};
export function cefSeverity(type: string, data: Record<string, unknown>): number {
  if (type === "finding.regressed") return 8;
  if (type === "finding.opened") {
    const s = String(data.state ?? data.severity ?? "").toUpperCase();
    return s === "FAIL" || s === "HIGH" || s === "CRITICAL" ? 8 : 5;
  }
  if (type === "finding.fixed" || type === "scan.completed") return 1;
  if (type.startsWith("key.")) return 4;
  if (type.startsWith("dns.change.")) return 6;
  return 3;
}
export function toCef(e: Envelope): string {
  const d = e.data;
  const ext: [string, string][] = [
    ["rt", String(Date.parse(e.created) || 0)],
    ["dvchost", cefExt(e.domain?.name, 255)],
    ["cs1Label", "check"], ["cs1", cefExt(d.check, 128)],
    ["cs2Label", "state"], ["cs2", cefExt(d.state ?? d.severity, 64)],
    ["cs3Label", "account"], ["cs3", cefExt(e.account_id, 64)],
    ["cn1Label", "seq"], ["cn1", String(Number.isFinite(e.seq) ? Math.trunc(e.seq) : 0)],
    ["externalId", cefExt(e.id, 64)],
    ["request", cefExt(d.proof_url ?? d.url, 1024)],
    ["msg", cefExt(d.detail ?? d.result ?? d.cause, 1024)],
  ];
  // An absent field is left out, not sent as an empty value; a Label is dropped together with its empty value.
  const kept = ext.filter(([k, v], i) => (k.endsWith("Label") ? ext[i + 1][1] !== "" : v !== "" || k === "rt"));
  const head = ["CEF:0", "TITANOS", "Monitor", "1", cefHeader(e.type, 64), cefHeader(NAMES[e.type] ?? e.type, 128), String(cefSeverity(e.type, d))].join("|");
  return `${head}|${kept.map(([k, v]) => `${k}=${v}`).join(" ")}`;
}
export const renderLine = (e: Envelope, format: "jsonl" | "cef"): string => (format === "cef" ? toCef(e) : toJsonLine(e));
