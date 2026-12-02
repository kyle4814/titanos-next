// Pure helpers for /app/clients. No React, no network, so scripts/test_clients_page.mjs can run them.
import type { ClientGroup, ClientDomainRow, ClientRollup } from "@/lib/clients";

export const NAME_MAX = 60;
export const UNLABELLED_TITLE = "Not grouped yet";
export const UNLABELLED_BLURB = "These verified domains have no client name. Add one to group them.";

/** Same rules the API enforces, so the form can say so before the request. Returns the problem, or null when the name is fine. */
export function nameProblem(raw: string): string | null {
  const n = raw.replace(/\s+/g, " ").trim();
  if (n.length > NAME_MAX) return `Keep the client name to ${NAME_MAX} characters or fewer (now ${n.length}).`;
  if (/[\u0000-\u001f\u007f<>]/.test(n)) return "That name has a character we cannot store.";
  return null;
}
export const cleanedName = (raw: string): string => raw.replace(/\s+/g, " ").trim();

/** Level text for a roll-up or a row. A domain that has never been scanned is Unknown, never Level 1. */
export const levelText = (level: number | null, name: string | null): string => (level === null ? "Not scanned yet" : `Level ${level}${name ? `, ${name}` : ""}`);

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
export function rollupLine(r: ClientRollup): string {
  const parts = [plural(r.domains, "domain", "domains")];
  if (r.unscanned) parts.push(`${r.unscanned} not scanned yet`);
  parts.push(plural(r.openQuests, "open quest", "open quests"), r.faultsReturned ? `${plural(r.faultsReturned, "fault", "faults")} returned` : "no faults returned");
  return parts.join(", ");
}
/** Worst first. Used only for the within-client ordering hint; the API already sorts clients A to Z. */
export const needsAttention = (r: ClientRollup): boolean => r.faultsReturned > 0 || r.openQuests > 0;

export const overviewHref = (d: Pick<ClientDomainRow, "domainId">): string => `/app?d=${encodeURIComponent(d.domainId)}`;

export const groupKey = (g: ClientGroup): string => (g.unlabelled ? "__unlabelled__" : g.name.toLowerCase());
/** Names already in use, for the datalist, so a typo does not make a second client. */
export const knownNames = (clients: ClientGroup[]): string[] => clients.filter((c) => !c.unlabelled).map((c) => c.name);

export function dateAu(ms: number | null): string { return ms === null ? "Not scanned yet" : new Date(ms).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric", timeZone: "Australia/Brisbane" }); }
