// Pure helpers for the audit log page. No React, so scripts/test_audit_page.mjs can run it.
import type { AuditEvent, AuditKind, AuditLog } from "@/lib/auditview";

export const KIND_GROUP: Record<AuditKind, "Keys" | "Domains" | "Billing" | "Requests"> = {
  key_created: "Keys", key_revoked: "Keys", domain_verified: "Domains",
  purchase_paid: "Billing", purchase_refunded: "Billing", subscription_started: "Billing", subscription_ended: "Billing",
  hire_requested: "Requests",
};
export const GROUPS = ["All", "Keys", "Domains", "Billing", "Requests"] as const;
export type Group = (typeof GROUPS)[number];

/** 12 Nov 2026, 2:05 pm in Brisbane time (the design spec date format). */
export function formatWhen(ms: number): string {
  const d = new Date(ms);
  const date = d.toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Brisbane" });
  const time = d.toLocaleTimeString("en-AU", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Australia/Brisbane" }).replace(/\s?(am|pm)/i, (_, p) => " " + p.toLowerCase());
  return `${date}, ${time}`;
}
export const filterEvents = (events: AuditEvent[], g: Group): AuditEvent[] => (g === "All" ? events : events.filter((e) => KIND_GROUP[e.kind] === g));
export const countText = (shown: number, log: Pick<AuditLog, "total" | "truncated">): string =>
  log.truncated ? `Showing the newest ${shown} of ${log.total} events.` : `Showing all ${log.total} event${log.total === 1 ? "" : "s"}.`;
