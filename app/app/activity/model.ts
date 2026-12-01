// Pure model for /app/activity: labels, kind groups and the domain filter. No React, no network, so scripts/test_activity_page.mjs can read it.
// Wording is never firmer than the stored event: only a proven_fixed event says "Proven fixed by re-scan".
import type { ActivityEvent } from "@/lib/activity";

export type Tone = "good" | "bad" | "watch" | "plain";
export const KIND: Record<string, { label: string; tone: Tone; mark: string }> = {
  scan: { label: "Scan", tone: "plain", mark: "S" },
  proven_fixed: { label: "Proven fixed by re-scan", tone: "good", mark: "P" },
  regressed: { label: "Fault returned", tone: "bad", mark: "R" },
  fix_applied: { label: "Fix applied", tone: "watch", mark: "F" },
  fix_undone: { label: "Fix undone", tone: "plain", mark: "U" },
  fix_rolled_back: { label: "Fix rolled back", tone: "plain", mark: "U" },
  fix_refused: { label: "Fix not applied", tone: "plain", mark: "F" },
  level_up: { label: "Level up", tone: "good", mark: "L" },
  level_down: { label: "Level down", tone: "bad", mark: "L" },
  badge_earned: { label: "Badge earned", tone: "good", mark: "B" },
  badge_lost: { label: "Badge lost", tone: "bad", mark: "B" },
  monitor_on: { label: "Monitoring on", tone: "plain", mark: "M" },
  monitor_off: { label: "Monitoring off", tone: "plain", mark: "M" },
};
export const kindInfo = (k: string) => KIND[k] ?? { label: "Event", tone: "plain" as Tone, mark: "E" };

/** Domain filter. "all" keeps every row. */
export function applyDomain(rows: ActivityEvent[], domainId: string): ActivityEvent[] {
  return domainId === "all" ? rows : rows.filter((e) => e.domainId === domainId);
}

export function domainOptions(rows: ActivityEvent[], known: { id: string; domain: string }[] = []): { id: string; domain: string }[] {
  const m = new Map<string, string>();
  for (const d of known) m.set(d.id, d.domain);
  for (const e of rows) m.set(e.domainId, e.domain);
  return [...m].map(([id, domain]) => ({ id, domain })).sort((a, b) => a.domain.localeCompare(b.domain));
}

/** Empty is "nothing recorded", never "nothing happened". */
export function emptyNote(domainCount: number, total: number, shown: number): string | null {
  if (shown > 0) return null;
  if (domainCount === 0) return "You have no verified domains yet, so there is no activity to show. Verify a domain from Domains.";
  if (total === 0) return "No events are stored for your domains yet. Run a scan from Domains and it will appear here.";
  return "No events match this domain.";
}
