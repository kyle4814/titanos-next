// Pure helpers for the /app/quests page. No fetching, no model calls.
import type { OwnerQuestRow, OwnerOverview } from "@/lib/owner";

export interface DomainXp { domainId: string; domain: string; xp: number; level: number; levelName: string }

/** Real totals only: XP and level come from each domain's overview. Open XP is the sum of the open quests' own xp. */
export function summarise(open: OwnerQuestRow[], done: OwnerQuestRow[], perDomain: DomainXp[]) {
  return {
    earnedXp: perDomain.reduce((a, d) => a + d.xp, 0),
    openXp: open.reduce((a, q) => a + q.xp, 0),
    openCount: open.length,
    doneCount: done.length,
  };
}

export const toDomainXp = (domainId: string, o: Pick<OwnerOverview, "domain" | "xp" | "level" | "levelName">): DomainXp => ({ domainId, domain: o.domain, xp: o.xp, level: o.level, levelName: o.levelName });

export const effortLine = (q: Pick<OwnerQuestRow, "minutesByHand" | "minutesWithPlan" | "kind">) =>
  q.kind === "auto"
    ? `About ${q.minutesWithPlan} min with the plan, about ${q.minutesByHand} min by hand (modelled estimate)`
    : `About ${q.minutesByHand} min by hand, steps shown (modelled estimate)`;

/** Group by domain so a multi-domain account reads cleanly. Order inside a group is kept as the API sent it. */
export function groupByDomain<T extends { domainId: string; domain: string }>(rows: T[]): { domainId: string; domain: string; rows: T[] }[] {
  const m = new Map<string, { domainId: string; domain: string; rows: T[] }>();
  for (const r of rows) { const g = m.get(r.domainId) ?? { domainId: r.domainId, domain: r.domain, rows: [] }; g.rows.push(r); m.set(r.domainId, g); }
  return [...m.values()];
}

export const actionLabel = (q: Pick<OwnerQuestRow, "kind" | "reversible">) =>
  q.kind === "auto" ? (q.reversible ? "Fix it now (undoable)" : "Fix it now") : "Show me the steps";
