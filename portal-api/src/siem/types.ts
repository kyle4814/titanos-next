// SIEM export (lane L08, key siem). Shared types. The event envelope is the public contract from
// docs/INTEGRATIONS_ARCHITECTURE.md section 2.4; the event_log table itself belongs to lane L01 (the event spine).
export type DestKind = "splunk_hec" | "sentinel" | "generic_ndjson";
export type DestStatus = "active" | "paused" | "failing";
export type FormatKind = "jsonl" | "cef";

// One row of event_log as the spine stores it. data_json is already a JSON string.
export interface EventRow {
  seq: number; id: string; account_id: string; tenant_id?: string | null; domain_id?: string | null; domain?: string | null;
  type: string; api_version: string; occurred_at: number; data_json: string;
}
// The envelope customers receive: {id, type, api_version, created, account_id, tenant_id?, domain: {id, name}?, data, seq}.
export interface Envelope {
  id: string; type: string; api_version: string; created: string; account_id: string; tenant_id?: string;
  domain?: { id: string; name: string }; data: Record<string, unknown>; seq: number;
}
export interface EventReader {
  after(accountId: string, afterSeq: number, limit: number): Promise<EventRow[]>;
  maxSeq(accountId: string): Promise<number>;
}

export interface DestRow {
  id: string; accountId: string; label: string; kind: DestKind; format: FormatKind;
  configSealed: string;       // tsl1 envelope over the JSON config (tokens, client secrets); AAD = account|siem|id
  publicJson: string;         // non-secret facts shown back to the owner (host, index, stream)
  cursorSeq: number; status: DestStatus; failures: number; nextAttemptAt: number; leaseUntil: number;
  lastOkAt: number | null; lastError: string | null; createdAt: number;
}
export interface SiemStore {
  list(accountId: string): Promise<DestRow[]>;
  get(accountId: string, id: string): Promise<DestRow | undefined>;
  count(accountId: string): Promise<number>;
  put(row: DestRow): Promise<void>;
  patch(accountId: string, id: string, f: { label?: string; status?: DestStatus }): Promise<boolean>;
  remove(accountId: string, id: string): Promise<boolean>;
  due(now: number, limit: number): Promise<DestRow[]>;
  claim(id: string, now: number, leaseUntil: number): Promise<boolean>;                      // compare and set on lease_until
  advance(id: string, fromSeq: number, toSeq: number, now: number): Promise<boolean>;         // compare and set on cursor_seq, clears failures
  fail(id: string, err: string, now: number, nextAttemptAt: number, failures: number): Promise<void>;
  release(id: string): Promise<void>;
}

export interface HttpResult { status: number; body: string }
export type SiemHttp = (url: string, init: { method: string; headers: Record<string, string>; body?: string }) => Promise<HttpResult>;

export const LIMITS = {
  maxDestinations: 5,            // per account, architecture 2.5
  feedMaxLines: 10_000, feedMaxBytes: 5 * 1024 * 1024, feedDefaultLimit: 1000, feedMinIntervalMs: 10_000,
  pushBatchEvents: 500, pushBatchBytes: 1_000_000, pushMaxBatchesPerTick: 5,
  leaseMs: 120_000, backoffBaseMs: 60_000, backoffMaxMs: 3_600_000,
} as const;
