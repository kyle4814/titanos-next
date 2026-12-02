// Pure model for /app/search: client side ranked search over the signed-in owner's findings, quests, domains and hire
// requests. No React, no network, so scripts/test_search.mjs can run it. Matching is case-insensitive substring, never a
// regex built from the query, so characters like ( [ . * in a query are plain text.
import type { DomainRow, HireRequest, OwnerFindingRow, OwnerQuestRow, ProofState } from "@/lib/owner";

export const DEBOUNCE_MS = 150;
export const MAX_QUERY = 100;
export const MAX_PER_GROUP = 25;

export type Kind = "finding" | "quest" | "domain" | "hire";
export const KIND_ORDER: Kind[] = ["finding", "quest", "domain", "hire"];
export const KIND_LABEL: Record<Kind, string> = { finding: "Findings", quest: "Quests", domain: "Domains", hire: "Hire requests" };
export const KIND_HREF: Record<Kind, string> = { finding: "/app/findings", quest: "/app/quests", domain: "/app/estate", hire: "/app/hire" };

/** The pill a result shows. Proof states reuse the same words as the findings page; domains and hire requests never borrow a proof state. */
export type PillTone = ProofState | "NEUTRAL";
export interface Pill { tone: PillTone; text: string }
export const STATE_PILL: Record<ProofState, string> = {
  PROVEN_FIXED: "Proven fixed",
  REGRESSED: "Fault returned",
  OPEN: "Open",
  UNKNOWN: "Could not be read",
  MONITORING: "Monitoring",
};

export interface Item { id: string; kind: Kind; domain: string; check: string; title: string; detail: string; pill: Pill }
export interface Result { item: Item; score: number }
export interface Group { kind: Kind; label: string; href: string; total: number; rows: Result[] }
export interface Part { text: string; hit: boolean }

export const escapeRegExp = (s: string): string => s.replace(/[.*+?^${}()|[\]\\\/-]/g, "\\$&");
/** Trim, lower case, collapse spaces, cap length. Empty string means "no search". */
export const normaliseQuery = (q: string): string => q.normalize("NFKC").toLowerCase().replace(/\s+/g, " ").trim().slice(0, MAX_QUERY);
export const tokens = (q: string): string[] => { const n = normaliseQuery(q); return n ? Array.from(new Set(n.split(" "))) : []; };

export function buildItems(src: { findings?: OwnerFindingRow[]; quests?: OwnerQuestRow[]; domains?: DomainRow[]; hires?: HireRequest[] }): Item[] {
  const out: Item[] = [];
  for (const f of src.findings ?? []) out.push({ id: `f:${f.domainId}:${f.check}`, kind: "finding", domain: f.domain, check: f.check, title: f.check, detail: f.detail ?? "", pill: { tone: f.state, text: STATE_PILL[f.state] ?? STATE_PILL.UNKNOWN } });
  for (const q of src.quests ?? []) out.push({ id: `q:${q.domainId}:${q.check}:${q.id}`, kind: "quest", domain: q.domain, check: q.check, title: q.title ?? q.check, detail: q.evidence ?? "", pill: { tone: q.state, text: STATE_PILL[q.state] ?? STATE_PILL.UNKNOWN } });
  for (const d of src.domains ?? []) out.push({ id: `d:${d.id}`, kind: "domain", domain: d.domain, check: "", title: d.domain, detail: `Level ${d.level}, ${d.levelName}. ${d.openQuests} open ${d.openQuests === 1 ? "quest" : "quests"}.`, pill: { tone: "NEUTRAL", text: `Level ${d.level}` } });
  for (const h of src.hires ?? []) out.push({ id: `h:${h.id}`, kind: "hire", domain: h.domain, check: h.check ?? "", title: h.check ? `${h.domain} ${h.check}` : h.domain, detail: h.note ?? "", pill: { tone: "NEUTRAL", text: h.status === "open" ? "Request open" : "Request closed" } });
  return out;
}

// Field weights: domain and check id beat the free text detail. Whole-field and start-of-field matches beat a match in the middle.
const W = { domain: 100, check: 90, title: 70, detail: 30 };
const EXACT = 60, PREFIX = 30, WORD = 15;

function fieldScore(field: string, tok: string, w: number): number {
  if (!field) return 0;
  const f = field.toLowerCase();
  const i = f.indexOf(tok);
  if (i < 0) return 0;
  if (f === tok) return w + EXACT;
  if (i === 0) return w + PREFIX;
  return w + (/[^a-z0-9]/.test(f[i - 1]) ? WORD : 0);
}

/** Score one item against the tokens. Every token must match some field (AND); returns 0 when any token misses. */
export function scoreItem(item: Item, toks: string[]): number {
  if (!toks.length) return 0;
  let total = 0;
  for (const t of toks) {
    const s = Math.max(fieldScore(item.domain, t, W.domain), fieldScore(item.check, t, W.check), fieldScore(item.title, t, W.title), fieldScore(item.detail, t, W.detail));
    if (!s) return 0;
    total += s;
  }
  return total;
}

/** Ranked results, best first; ties keep source order. Empty or blank query returns nothing. */
export function search(items: Item[], query: string): Result[] {
  const toks = tokens(query);
  if (!toks.length) return [];
  const out: (Result & { n: number })[] = [];
  items.forEach((item, n) => { const score = scoreItem(item, toks); if (score > 0) out.push({ item, score, n }); });
  out.sort((a, b) => b.score - a.score || a.n - b.n);
  return out.map(({ item, score }) => ({ item, score }));
}

/** Group ranked results by kind in fixed order. Rows keep their rank; empty groups are dropped; each group is capped with the true total kept. */
export function groupResults(results: Result[], cap = MAX_PER_GROUP): Group[] {
  return KIND_ORDER.map((kind) => {
    const all = results.filter((r) => r.item.kind === kind);
    return { kind, label: KIND_LABEL[kind], href: KIND_HREF[kind], total: all.length, rows: all.slice(0, cap) };
  }).filter((g) => g.total > 0);
}

/** Split text into plain and matching parts for highlighting, with no HTML. The query is escaped before it enters the regex. */
export function highlight(text: string, query: string): Part[] {
  const toks = tokens(query).sort((a, b) => b.length - a.length);
  if (!text || !toks.length) return [{ text, hit: false }];
  const re = new RegExp(`(${toks.map(escapeRegExp).join("|")})`, "gi");
  return text.split(re).filter((p) => p !== "").map((p) => ({ text: p, hit: toks.includes(p.toLowerCase()) }));
}

export const resultCount = (groups: Group[]): number => groups.reduce((n, g) => n + g.total, 0);
export const summaryLine = (groups: Group[]): string => {
  const n = resultCount(groups);
  return `${n} ${n === 1 ? "result" : "results"} in ${groups.length} ${groups.length === 1 ? "group" : "groups"}.`;
};
/** Plain words for the empty and error cases, so the page never shows a blank. */
export const NO_RESULTS = { title: "Nothing matches that", body: "Try a domain name, a check such as SPF or DMARC, or a word from the detail. Search only covers what is already in your account." };
export const START_HINT = "Type a domain, a check id such as SPF, or a word from a finding. Press / to jump here.";
/** Keyboard: "/" focuses the box unless the person is already typing somewhere. */
export const isTypingTarget = (el: { tagName?: string; isContentEditable?: boolean } | null): boolean => !!el && (["INPUT", "TEXTAREA", "SELECT"].includes((el.tagName ?? "").toUpperCase()) || !!el.isContentEditable);
