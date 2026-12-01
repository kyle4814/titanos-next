// PSA ticket push (lane L10). Shared types. A connection belongs to ONE account; every store call carries account_id.
export type PsaKind = "connectwise" | "autotask" | "halopsa";
export type PsaStatus = "active" | "failed" | "paused";
export type LinkState = "creating" | "open" | "resolved" | "human_reopened" | "missing";
export const PSA_KINDS: PsaKind[] = ["connectwise", "autotask", "halopsa"];
export const MAX_CONNECTIONS = 3;   // per account (architecture 2.5, config)

export type Severity = "critical" | "high" | "medium" | "low";
// Where a ticket for one domain lands. Ids are the PSA's own ids, kept as strings (the drivers number them where the vendor needs a number).
export interface PsaTarget { companyId: string; boardId?: string; queueId?: string; ticketTypeId?: string; sourceId?: string; tenantId?: string }
export interface PsaMapping {
  domains: Record<string, PsaTarget>;                  // lower-case domain name, or "*" for the default
  priorityMap: Record<Severity, string>;               // severity -> PSA priority id
  statusIds: { open?: string; resolved?: string };     // PSA status ids the driver sets on reopen and resolve
  resolveOnFixed: boolean;
  reopenOnRegressed: boolean;
}
export const EMPTY_MAPPING: PsaMapping = { domains: {}, priorityMap: { critical: "", high: "", medium: "", low: "" }, statusIds: {}, resolveOnFixed: true, reopenOnRegressed: true };

export interface PsaConnection {
  id: string; accountId: string; tenantId: string | null; kind: PsaKind; name: string; baseUrl: string;
  configSealed: string; mapping: PsaMapping; status: PsaStatus; lastOkAt: number | null; lastError: string | null; createdAt: number; updatedAt: number;
}
export interface TicketLink {
  connectionId: string; accountId: string; findingId: string; domain: string; ticketRef: string | null; lastKnownState: LinkState;
  lastEventId: string | null; createdAt: number; updatedAt: number;
}

// The public event envelope (architecture 2.4), the part this layer reads.
export interface PsaEvent {
  id: string; type: string; account_id: string; tenant_id?: string | null; seq?: number; created?: number; api_version?: string;
  domain?: { id: string; name: string } | null;
  data: Record<string, unknown>;
}
export const PSA_EVENT_TYPES = ["finding.opened", "finding.fixed", "finding.regressed"] as const;

// What a driver is asked to send. Plain strings only: the content module writes them, the driver maps them onto the vendor's fields.
export interface TicketDraft { title: string; body: string; priorityId: string; severity: Severity; target: PsaTarget; findingId: string; domain: string }
export type RemoteState = string;   // "ticket_open" | "ticket_closed" | "ticket_missing" | "ticket_unknown" (kept a plain string: migration_lint treats string unions as CHECK candidates)

// Result of one HTTP call to a PSA. Never carries a credential; `snippet` is already redacted and capped at 512 bytes.
export interface PsaHttpResult { ok: boolean; status: number; json?: any; snippet: string; retryAfterMs?: number; networkError?: string }
export type Call = (req: { method: string; url: string; headers: Record<string, string>; body?: string }) => Promise<PsaHttpResult>;

export interface PsaCreds { [k: string]: string }
export interface PsaDriver {
  kind: PsaKind;
  validateCreds(c: unknown): PsaCreds | string;                       // string = error code
  validateTarget(t: PsaTarget): string | null;                        // null = fine, else a code
  testConnection(call: Call, baseUrl: string, c: PsaCreds): Promise<PsaHttpResult>;
  createTicket(call: Call, baseUrl: string, c: PsaCreds, d: TicketDraft, m: PsaMapping): Promise<{ res: PsaHttpResult; ref?: string }>;
  addNote(call: Call, baseUrl: string, c: PsaCreds, ref: string, text: string): Promise<PsaHttpResult>;
  getState(call: Call, baseUrl: string, c: PsaCreds, ref: string, m: PsaMapping): Promise<{ res: PsaHttpResult; state: RemoteState }>;
  setState(call: Call, baseUrl: string, c: PsaCreds, ref: string, to: "open" | "resolved", m: PsaMapping): Promise<PsaHttpResult>;
}
