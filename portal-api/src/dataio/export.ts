// Read-only exports of what the signed-in account already owns: domains, findings, events, fixes and the report rows.
// Scoped to this account's own domains (never another account's), derived from stored scan state: no scan, no network call, no model call.
// Not streamed: rows are built in memory and capped at MAX_EXPORT_ROWS, with a truncated flag when the cap bites.
import { HttpError, type Deps } from "../service.ts";
import type { Account } from "../store.ts";
import { loadOrInit, reportModel, type Ctx, type DomainState } from "../owner/engine.ts";
import { toCsv, type Cell } from "./csv.ts";

export const MAX_EXPORT_ROWS = 50_000;
export const EXPORT_KINDS = ["domains", "findings", "events", "fixes", "report"] as const;
export type ExportKind = (typeof EXPORT_KINDS)[number];
export const EXPORT_FORMATS = ["csv", "json", "jsonl"] as const;
export type ExportFormat = (typeof EXPORT_FORMATS)[number];

export const COLUMNS: Record<ExportKind, readonly string[]> = {
  domains: ["domain_id", "domain", "verified", "verified_at", "level", "level_name", "open_findings", "last_scan_at", "last_scan_grade", "last_scan_score"],
  findings: ["domain_id", "domain", "check", "state", "status", "detail", "unreadable", "first_seen_at", "proven_at", "regressed_at", "proof_scan_id"],
  events: ["domain_id", "domain", "at", "kind", "check", "detail", "scan_id"],
  fixes: ["domain_id", "domain", "fix_id", "check", "applied_at", "status", "note"],
  report: ["domain_id", "domain", "report_date", "level", "level_name", "grade", "check", "state", "evidence", "proven_scan_id", "proven_date", "regressed_date"],
};
export type Row = Record<string, Cell>;
const iso = (t: number | undefined | null) => (typeof t === "number" && Number.isFinite(t) ? new Date(t).toISOString() : null);

function parseSince(v: string | null): number | undefined {
  if (v === null || v === "") return undefined;
  const t = /^\d{9,}$/.test(v) ? Number(v) : Date.parse(v);
  if (!Number.isFinite(t)) throw new HttpError(400, "invalid_since");
  return t;
}
const ctxOf = (d: Deps): Ctx => {
  if (!d.owner) throw new HttpError(503, "owner_seat_unavailable");
  return { store: d.owner.store, doh: d.owner.doh, zones: d.owner.zones, now: d.now };
};

export interface ExportQuery { kind: ExportKind; format: ExportFormat; domainId?: string; since?: number; bom: boolean }
export function parseQuery(kind: string, u: URL): ExportQuery {
  if (!(EXPORT_KINDS as readonly string[]).includes(kind)) throw new HttpError(404, "unknown_export");
  const format = u.searchParams.get("format") ?? "csv";
  if (!(EXPORT_FORMATS as readonly string[]).includes(format)) throw new HttpError(400, "invalid_format");
  const domainId = u.searchParams.get("domain_id") ?? undefined;
  return { kind: kind as ExportKind, format: format as ExportFormat, domainId: domainId || undefined, since: parseSince(u.searchParams.get("since")), bom: u.searchParams.get("bom") === "1" };
}

export async function buildRows(d: Deps, a: Account, q: ExportQuery): Promise<{ rows: Row[]; truncated: boolean }> {
  let owned = await d.store.domainsFor(a.id);
  if (q.domainId) { owned = owned.filter((x) => x.id === q.domainId); if (!owned.length) throw new HttpError(404, "not_found"); }
  owned = [...owned].sort((x, y) => (x.domain < y.domain ? -1 : x.domain > y.domain ? 1 : x.id < y.id ? -1 : 1));
  const rows: Row[] = [];
  let truncated = false;
  const add = (r: Row) => { if (rows.length >= MAX_EXPORT_ROWS) { truncated = true; return false; } rows.push(r); return true; };
  const keep = (t: number | undefined | null) => q.since === undefined || (typeof t === "number" && t >= q.since);
  const c = q.kind === "domains" ? undefined : ctxOf(d);
  for (const row of owned) {
    if (truncated) break;
    if (q.kind === "domains") {
      let s: DomainState | undefined;
      if (row.verifiedAt && d.owner) s = (await d.owner.store.get(row.id)) ?? undefined;
      add({
        domain_id: row.id, domain: row.domain, verified: !!row.verifiedAt, verified_at: iso(row.verifiedAt), level: s?.level ?? null, level_name: s?.levelName ?? null,
        open_findings: s ? Object.values(s.findings).filter((f) => f.state === "OPEN" || f.state === "REGRESSED").length : null,
        last_scan_at: iso(s?.lastScan?.at), last_scan_grade: s?.lastScan?.grade ?? null, last_scan_score: s?.lastScan?.score ?? null,
      });
      continue;
    }
    if (!row.verifiedAt) continue;   // state exists only for verified domains, the same rule every owner page follows
    const s = (await c!.store.get(row.id)) ?? (await loadOrInit(c!, row.id, row.domain, a.id, true));
    const base = { domain_id: s.domainId, domain: s.domain };
    if (q.kind === "findings") {
      for (const f of Object.values(s.findings).sort((x, y) => (x.check < y.check ? -1 : 1))) {
        if (!keep(Math.max(f.firstSeenAt, f.provenAt ?? 0, f.regressedAt ?? 0))) continue;
        if (!add({ ...base, check: f.check, state: f.state, status: f.status, detail: f.detail, unreadable: !!f.unreadable, first_seen_at: iso(f.firstSeenAt), proven_at: iso(f.provenAt), regressed_at: iso(f.regressedAt), proof_scan_id: f.proof?.scanId ?? null })) break;
      }
    } else if (q.kind === "events") {
      for (const e of s.events) { if (!keep(e.at)) continue; if (!add({ ...base, at: iso(e.at), kind: e.kind, check: e.check ?? null, detail: e.detail, scan_id: e.scanId ?? null })) break; }
    } else if (q.kind === "fixes") {
      for (const f of s.fixes) { if (!keep(f.appliedAt)) continue; if (!add({ ...base, fix_id: f.id, check: f.check, applied_at: iso(f.appliedAt), status: f.status, note: f.note })) break; }
    } else {
      const m = reportModel(s, d.now());
      for (const f of m.findings) { if (!add({ ...base, report_date: m.date, level: m.level, level_name: m.levelName, grade: m.grade ?? null, check: f.check, state: f.state, evidence: f.evidence, proven_scan_id: f.provenScanId, proven_date: f.provenDate, regressed_date: f.regressedDate })) break; }
    }
  }
  return { rows, truncated };
}

export function render(q: ExportQuery, rows: Row[], truncated: boolean, now: number): { body: string; type: string; ext: string } {
  const cols = COLUMNS[q.kind];
  if (q.format === "csv") return { body: toCsv(cols, rows, { bom: q.bom }), type: "text/csv; charset=utf-8", ext: "csv" };
  const shaped = rows.map((r) => Object.fromEntries(cols.map((k) => [k, r[k] ?? null])));
  if (q.format === "jsonl") return { body: shaped.map((r) => JSON.stringify(r)).join("\n") + (shaped.length ? "\n" : ""), type: "application/x-ndjson; charset=utf-8", ext: "jsonl" };
  return { body: JSON.stringify({ kind: q.kind, generatedAt: new Date(now).toISOString(), count: shaped.length, truncated, columns: cols, rows: shaped }), type: "application/json; charset=utf-8", ext: "json" };
}
