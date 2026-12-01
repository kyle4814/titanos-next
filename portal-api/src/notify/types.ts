// Native notifiers: shared types. The channel kinds, channel states and outbox states are paired with the SQL CHECK lists in
// migrations/0034_notifiers.sql by scripts/migration_lint.mjs, so a new value here without a migration fails the lint.
import type { SealKeyring } from "../enterprise/seal.ts";
import type { Mailer } from "../service.ts";

export type NotifierKind = "slack" | "teams" | "discord" | "telegram" | "email";
export type ChannelStatus = "pending" | "active" | "paused" | "failing";
export type OutboxState = "pending" | "held" | "sent" | "dead";
export type Severity = "info" | "low" | "medium" | "high" | "critical";
export type DigestMode = "instant" | "hourly" | "daily";

export const KINDS: readonly NotifierKind[] = ["slack", "teams", "discord", "telegram", "email"];
export const SEVERITIES: readonly Severity[] = ["info", "low", "medium", "high", "critical"];
export const MAX_CHANNELS_PER_ACCOUNT = 20;
export const MAX_PER_HOUR = 30;

// The event shape the outbox takes in. It is the public envelope of the architecture (section 2.4) cut down to what a message needs:
// ids, grades, states, counts and public record text already shown in the app. Never a secret, never a raw DNS dump.
export interface NotifyEvent {
  id: string;
  type: string;                       // finding.opened, finding.fixed, finding.regressed, scan.completed, report.ready (others render a generic line)
  occurredAt: number;
  domain?: { id: string; name: string };
  data: {
    check?: string; title?: string; severity?: Severity; detail?: string; episode?: number | string;
    grade?: string; score?: number; counts?: Record<string, number>; proofUrl?: string; reportUrl?: string; minutesGivenBack?: number;
  };
}

export interface QuietHours { start: string; end: string }   // "HH:MM" local, may wrap midnight (22:00 to 07:00)
export interface Rules {
  events: string[];                   // "*", an exact type, or a "finding.*" prefix
  minSeverity: Severity;              // applies to finding events only
  domains: string[];                  // domain ids or names; empty = all
  quietHours: QuietHours | null;
  tz: string;                         // IANA zone, default Australia/Brisbane
  mode: DigestMode;
}
export const DEFAULT_RULES: Rules = {
  events: ["finding.opened", "finding.regressed", "finding.fixed", "report.ready"],
  minSeverity: "low", domains: [], quietHours: null, tz: "Australia/Brisbane", mode: "instant",
};

export interface ChannelRow {
  id: string; accountId: string; kind: NotifierKind; name: string; configSealed: string; rules: Rules; status: ChannelStatus;
  confirmHash: string | null; confirmExpires: number | null; unsubHash: string | null;
  lastOkAt: number | null; lastError: string | null; lastDigestAt: number | null; createdAt: number; updatedAt: number;
}
export interface OutboxRow {
  id: string; accountId: string; channelId: string; eventId: string; dedupe: string; event: NotifyEvent; state: OutboxState;
  attempt: number; nextAttemptAt: number; leaseUntil: number | null; lastStatus: number | null; lastError: string | null; createdAt: number; sentAt: number | null;
}

export interface NotifyStore {
  countChannels(accountId: string): Promise<number>;
  insertChannel(c: ChannelRow): Promise<void>;
  channelsFor(accountId: string): Promise<ChannelRow[]>;
  getChannel(accountId: string, id: string): Promise<ChannelRow | null>;
  channelById(id: string): Promise<ChannelRow | null>;                               // tick only: an outbox row carries its own account id and the caller re-checks it
  updateChannel(accountId: string, id: string, patch: Partial<Pick<ChannelRow, "name" | "configSealed" | "rules" | "status" | "confirmHash" | "confirmExpires" | "lastOkAt" | "lastError" | "lastDigestAt">>, now: number): Promise<boolean>;
  deleteChannel(accountId: string, id: string): Promise<boolean>;                    // also removes the channel's outbox rows
  channelByConfirm(hash: string): Promise<ChannelRow | null>;
  channelByUnsub(hash: string): Promise<ChannelRow | null>;
  setUnsub(accountId: string, id: string, hash: string): Promise<void>;
  insertOutbox(o: OutboxRow): Promise<boolean>;                                      // false = the dedupe key already exists (nothing stored)
  countSince(channelId: string, since: number): Promise<number>;                     // pending + sent rows created since: the hourly cap
  claimDue(now: number, leaseMs: number, limit: number): Promise<OutboxRow[]>;       // pending rows that are due, each leased to this caller
  held(channelId: string, limit: number): Promise<OutboxRow[]>;
  channelsWithHeld(limit: number): Promise<string[]>;
  markOutbox(id: string, patch: { state: OutboxState; attempt?: number; nextAttemptAt?: number; lastStatus?: number | null; lastError?: string | null; sentAt?: number | null }): Promise<void>;
  purgeOutbox(before: number): Promise<number>;                                      // sent / dead rows older than the cutoff
}

export interface NotifyConfig { extraHosts?: Partial<Record<NotifierKind, string[]>> }   // sovereign-cloud override, additive to the vendor allow-list

export interface NotifyDeps {
  store: NotifyStore;
  sealKeys?: SealKeyring;             // INTEGRATION_SEAL_KEYS; absent = every write answers 503 notifier_unavailable (fail closed)
  mailer: Mailer;
  now: () => number;
  siteOrigin: string;
  fetchFn?: typeof fetch;             // the ONE outbound door, injected so tests never touch a network
  config?: NotifyConfig;
  resolveHost?: (host: string) => Promise<string[]>;   // optional DoH answer set; any private answer refuses the send (seam for the shared safe_fetch module)
  log?: (line: string) => void;
}

// What buildDeps binds onto Deps.notify. The mailer, clock and site origin come from the request's Deps, so there is one of each.
export type NotifyBinding = Omit<NotifyDeps, "mailer" | "now" | "siteOrigin">;
