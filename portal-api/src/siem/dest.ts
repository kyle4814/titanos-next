// Destination config: validation per kind, sealing, and the non-secret view shown back to the owner.
// Secrets (HEC token, Entra client secret, bearer header) go through sealSecret with AAD = account|siem|id and never leave sealed
// form except inside the push call. Responses carry only the public view.
import { openSecret, sealSecret, type SealKeyring } from "../enterprise/seal.ts";
import { GuardError, parseDestinationUrl } from "./urlguard.ts";
import type { DestKind, DestRow, FormatKind } from "./types.ts";

export interface SplunkCfg { url: string; token: string; index?: string; host?: string }
export interface SentinelCfg { dce: string; dcr_immutable_id: string; stream: string; tenant_id: string; client_id: string; client_secret: string }
export interface GenericCfg { url: string; authorization?: string }
export type AnyCfg = SplunkCfg | SentinelCfg | GenericCfg;

const str = (v: unknown, max: number, code: string, re?: RegExp): string => {
  if (typeof v !== "string") throw new GuardError(code);
  const s = v.trim();
  if (!s || s.length > max || /[\u0000-\u001f\u007f]/.test(s) || (re && !re.test(s))) throw new GuardError(code);
  return s;
};
const GUID = /^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/;
export const KINDS: readonly DestKind[] = ["splunk_hec", "sentinel", "generic_ndjson"];

// Returns the normalised secret config and the public view. Throws GuardError(code) with a stable machine code on any bad input.
export function validateConfig(kind: DestKind, raw: unknown, formatIn: unknown): { cfg: AnyCfg; format: FormatKind; pub: Record<string, string> } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) throw new GuardError("invalid_config");
  const c = raw as Record<string, unknown>;
  if (kind === "splunk_hec") {
    // Splunk Cloud takes HEC on 443 (http-inputs-<stack>) or 8088 (trial stacks); 8443 stays open as the architecture default.
    const u = parseDestinationUrl(c.url, { ports: [443, 8088, 8443] });
    const cfg: SplunkCfg = { url: u.origin, token: str(c.token, 200, "invalid_token", /^[A-Za-z0-9._~+/=-]+$/) };
    if (c.index !== undefined) cfg.index = str(c.index, 80, "invalid_index", /^[A-Za-z0-9_-]+$/);
    if (c.host !== undefined) cfg.host = str(c.host, 255, "invalid_host", /^[A-Za-z0-9._-]+$/);
    if (formatIn !== undefined && formatIn !== "jsonl") throw new GuardError("invalid_format");
    return { cfg, format: "jsonl", pub: { host: u.host, ...(cfg.index ? { index: cfg.index } : {}) } };
  }
  if (kind === "sentinel") {
    const u = parseDestinationUrl(c.dce, { hostSuffix: ".ingest.monitor.azure.com" });
    const cfg: SentinelCfg = {
      dce: u.origin,
      dcr_immutable_id: str(c.dcr_immutable_id, 64, "invalid_dcr", /^dcr-[0-9a-f]{32}$/),
      stream: c.stream === undefined ? "Custom-TitanosEvents_CL" : str(c.stream, 120, "invalid_stream", /^Custom-[A-Za-z0-9_]{1,100}$/),
      tenant_id: str(c.tenant_id, 64, "invalid_tenant", GUID),
      client_id: str(c.client_id, 64, "invalid_client", GUID),
      client_secret: str(c.client_secret, 300, "invalid_secret"),
    };
    if (formatIn !== undefined && formatIn !== "jsonl") throw new GuardError("invalid_format");
    return { cfg, format: "jsonl", pub: { host: u.host, stream: cfg.stream, tenant_id: cfg.tenant_id } };
  }
  const u = parseDestinationUrl(c.url, { allowPath: true, allowQuery: false });
  const cfg: GenericCfg = { url: u.origin + (u.pathname === "/" ? "" : u.pathname) };
  if (c.authorization !== undefined) cfg.authorization = str(c.authorization, 400, "invalid_authorization");
  const format = formatIn === undefined ? "jsonl" : formatIn;
  if (format !== "jsonl" && format !== "cef") throw new GuardError("invalid_format");
  return { cfg, format, pub: { host: u.host, path: u.pathname } };
}

const ctx = (accountId: string, id: string) => `${accountId}|siem|${id}`;
export const sealConfig = (ring: SealKeyring, accountId: string, id: string, cfg: AnyCfg) => sealSecret(ring, JSON.stringify(cfg), ctx(accountId, id));
export async function openConfig(ring: SealKeyring, row: DestRow): Promise<AnyCfg> { return JSON.parse(await openSecret(ring, row.configSealed, ctx(row.accountId, row.id))); }

export function publicView(r: DestRow) {
  let pub: unknown = {}; try { pub = JSON.parse(r.publicJson); } catch { /* keep empty */ }
  return { id: r.id, label: r.label, kind: r.kind, format: r.format, status: r.status, cursor_seq: r.cursorSeq, last_ok_at: r.lastOkAt, last_error: r.lastError, failures: r.failures, created_at: r.createdAt, ...(pub as object) };
}
