// Bulk domain import (MSP onboarding). Domains only: a file can never carry findings, scan state, levels or a verified flag, so it cannot forge proof.
// Every imported domain still has to prove ownership by the DNS TXT record; an import never sets verifiedAt.
// dry_run defaults to true and writes nothing. label, client and tags are validated and echoed in the report; the domain table has no column for them yet,
// so they are NOT stored (said so in the response note).
import { HttpError, type Deps } from "../service.ts";
import type { Account } from "../store.ts";
import { normaliseDomain, verifyRecordName, verifyRecordValue } from "../dns.ts";
import { randomToken } from "../util.ts";
import { CsvError, parseCsv, unguardCell } from "./csv.ts";

export const MAX_IMPORT_BYTES = 1_000_000;
export const MAX_IMPORT_ROWS = 500;
export const MAX_ACCOUNT_DOMAINS = 2000;   // our own ceiling for one account; there is no plan table for domains yet
const KNOWN = ["domain", "label", "client", "tags"] as const;

// Multi-label public suffixes people paste by mistake. Not the whole public suffix list: a bare TLD (one label) is rejected separately.
const PUBLIC_SUFFIXES = new Set([
  "com.au", "net.au", "org.au", "edu.au", "gov.au", "asn.au", "id.au", "nsw.gov.au", "vic.gov.au", "qld.gov.au", "wa.gov.au", "sa.gov.au", "tas.gov.au", "act.gov.au", "nt.gov.au",
  "co.nz", "net.nz", "org.nz", "govt.nz", "co.uk", "org.uk", "me.uk", "ltd.uk", "plc.uk", "ac.uk", "gov.uk", "com.sg", "com.hk", "co.jp", "co.za", "co.in", "com.br", "com.mx", "com.cn", "co.id", "co.il", "co.kr", "com.my", "com.ph",
]);
export const isPublicSuffix = (d: string) => !d.includes(".") || PUBLIC_SUFFIXES.has(d);

export type RowCode = "invalid_domain" | "public_suffix" | "duplicate_in_file" | "unavailable" | "over_account_limit" | "invalid_label" | "invalid_client" | "invalid_tags";
export interface RowIssue { row: number; input: string; code: RowCode; message: string }
const MESSAGES: Record<RowCode, string> = {
  invalid_domain: "Not a valid domain name.", public_suffix: "This is a public suffix, not a business domain.", duplicate_in_file: "The same domain appears earlier in this file.",
  unavailable: "This domain is already verified by another account.", over_account_limit: `This account is at the ${MAX_ACCOUNT_DOMAINS} domain limit.`,
  invalid_label: "Label is longer than 100 characters.", invalid_client: "Client is longer than 100 characters.", invalid_tags: "Tags: up to 10, each up to 32 characters.",
};
const CONTROL = /[\u0000-\u0008\u000b-\u001f\u007f]/g;
const clean = (v: unknown) => (typeof v === "string" ? unguardCell(v).replace(CONTROL, "").trim() : "");

export interface InRow { domain: unknown; label?: unknown; client?: unknown; tags?: unknown }
// Accepts text/csv, a JSON array of rows, {rows:[...]} or {csv:"..."}.
export function parseBody(raw: string, contentType: string): InRow[] {
  if (raw.length > MAX_IMPORT_BYTES) throw new HttpError(413, "file_too_large");
  const isJson = /json/i.test(contentType) || /^\s*[\[{]/.test(raw);
  if (isJson) {
    let j: unknown;
    try { j = JSON.parse(raw); } catch { throw new HttpError(400, "invalid_json"); }
    if (j && typeof j === "object" && !Array.isArray(j) && typeof (j as { csv?: unknown }).csv === "string") return fromCsv((j as { csv: string }).csv);
    const arr = Array.isArray(j) ? j : (j as { rows?: unknown })?.rows;
    if (!Array.isArray(arr)) throw new HttpError(400, "invalid_body");
    if (arr.length > MAX_IMPORT_ROWS) throw new HttpError(413, "too_many_rows");
    return arr.map((r) => (r && typeof r === "object" ? (r as InRow) : { domain: r }));
  }
  return fromCsv(raw);
}
function fromCsv(raw: string): InRow[] {
  let table: string[][];
  try { table = parseCsv(raw); } catch (e) { if (e instanceof CsvError) throw new HttpError(400, "invalid_csv"); throw e; }
  if (!table.length) throw new HttpError(400, "empty_file");
  const header = table[0].map((h) => h.replace(CONTROL, "").trim().toLowerCase());
  const di = header.indexOf("domain");
  if (di < 0) throw new HttpError(400, "missing_domain_column");
  const body = table.slice(1);
  if (body.length > MAX_IMPORT_ROWS) throw new HttpError(413, "too_many_rows");
  return body.map((cells) => { const o: Record<string, unknown> = {}; for (const k of KNOWN) { const i = header.indexOf(k); if (i >= 0) o[k] = cells[i] ?? ""; } return o as unknown as InRow; });
}
const splitTags = (v: unknown): string[] | null => {
  if (v === undefined || v === null || v === "") return [];
  const parts = Array.isArray(v) ? v.map(clean) : clean(v).split(/[;|]/).map((x) => x.trim());
  const out = parts.filter(Boolean);
  return out.length > 10 || out.some((t) => t.length > 32) ? null : out;
};

export interface ImportReport {
  dryRun: boolean; batchId: string; rows: number; accepted: number; existing: number; rejected: number;
  errors: RowIssue[]; accept: { row: number; domain: string; label: string; client: string; tags: string[] }[];
  created?: { id: string; domain: string; verifyRecord: { type: "TXT"; name: string; value: string } }[]; note: string;
}
export async function importDomains(d: Deps, a: Account, rows: InRow[], dryRun: boolean): Promise<ImportReport> {
  const mine = new Map((await d.store.domainsFor(a.id)).map((x) => [x.domain, x]));
  const seen = new Set<string>(), errors: RowIssue[] = [], accept: ImportReport["accept"] = [];
  let existing = 0, room = MAX_ACCOUNT_DOMAINS - mine.size;
  const bad = (row: number, input: string, code: RowCode) => errors.push({ row, input: input.slice(0, 100), code, message: MESSAGES[code] });
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i], n = i + 1, raw = clean(r.domain);
    const dom = normaliseDomain(raw);
    if (!dom) { bad(n, raw, "invalid_domain"); continue; }
    if (isPublicSuffix(dom)) { bad(n, raw, "public_suffix"); continue; }
    if (seen.has(dom)) { bad(n, raw, "duplicate_in_file"); continue; }
    seen.add(dom);
    const label = clean(r.label), client = clean(r.client), tags = splitTags(r.tags);
    if (label.length > 100) { bad(n, raw, "invalid_label"); continue; }
    if (client.length > 100) { bad(n, raw, "invalid_client"); continue; }
    if (!tags) { bad(n, raw, "invalid_tags"); continue; }
    if (mine.has(dom)) { existing++; continue; }
    const owner = await d.store.verifiedOwnerOf(dom);
    if (owner && owner.accountId !== a.id) { bad(n, raw, "unavailable"); continue; }
    if (room <= 0) { bad(n, raw, "over_account_limit"); continue; }
    room--; accept.push({ row: n, domain: dom, label, client, tags });
  }
  const report: ImportReport = { dryRun, batchId: randomToken("imp", 8), rows: rows.length, accepted: accept.length, existing, rejected: errors.length, errors, accept,
    note: "Every imported domain still has to be verified with its DNS TXT record before it is scanned. Label, client and tags were checked but are not stored yet." };
  if (!dryRun) {
    report.created = [];
    for (const x of accept) {
      const row = { id: randomToken("dom", 8), accountId: a.id, domain: x.domain, token: randomToken("v", 16) };
      await d.store.putDomain(row);
      report.created.push({ id: row.id, domain: row.domain, verifyRecord: { type: "TXT", name: verifyRecordName(row.domain), value: verifyRecordValue(row.token) } });
    }
  }
  return report;
}
