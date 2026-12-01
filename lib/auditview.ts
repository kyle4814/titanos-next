// Browser client for the account audit log (GET /app/audit-log). Read only; the list is derived server side from existing records.
import { call, type Api } from "@/lib/portal";

export type AuditKind = "key_created" | "key_revoked" | "domain_verified" | "purchase_paid" | "purchase_refunded" | "subscription_started" | "subscription_ended" | "hire_requested";
export interface AuditEvent { id: string; at: number; kind: AuditKind; title: string; detail: string }
export interface AuditLog { events: AuditEvent[]; total: number; limit: number; truncated: boolean; notRecorded: string[]; sourcesUnavailable: string[]; note: string }

export const getAuditLog = (api: Api, limit = 100): Promise<AuditLog> => call(api, "GET", `/app/audit-log?limit=${encodeURIComponent(String(limit))}`);
