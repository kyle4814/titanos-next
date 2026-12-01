// Routing rules: which events a channel wants, quiet hours in the account's timezone, digest windows. Pure functions, driven by an injected clock.
import { DEFAULT_RULES, SEVERITIES, type DigestMode, type NotifyEvent, type QuietHours, type Rules, type Severity } from "./types.ts";

export class RuleError extends Error { code: string; constructor(code: string) { super(code); this.code = code; } }

const KNOWN_TYPES = new Set(["finding.opened", "finding.fixed", "finding.regressed", "scan.completed", "scan.failed", "report.ready", "domain.verified", "fix.applied", "fix.rolled_back", "badge.earned", "badge.lost", "level.changed"]);
const HHMM = /^([01]\d|2[0-3]):([0-5]\d)$/;

export function validTz(tz: string): boolean { try { new Intl.DateTimeFormat("en-AU", { timeZone: tz }); return true; } catch { return false; } }

export function parseRules(input: unknown, base: Rules = DEFAULT_RULES): Rules {
  if (input === undefined || input === null) return { ...base };
  if (typeof input !== "object" || Array.isArray(input)) throw new RuleError("invalid_rules");
  const r = input as Record<string, unknown>;
  const out: Rules = { ...base, events: [...base.events], domains: [...base.domains] };
  if (r.events !== undefined) {
    if (!Array.isArray(r.events) || r.events.length === 0 || r.events.length > 20) throw new RuleError("invalid_events");
    for (const e of r.events) if (typeof e !== "string" || !(e === "*" || e === "finding.*" || KNOWN_TYPES.has(e))) throw new RuleError("invalid_events");
    out.events = [...new Set(r.events as string[])];
  }
  if (r.minSeverity !== undefined) { if (!SEVERITIES.includes(r.minSeverity as Severity)) throw new RuleError("invalid_min_severity"); out.minSeverity = r.minSeverity as Severity; }
  if (r.domains !== undefined) {
    if (!Array.isArray(r.domains) || r.domains.length > 200 || r.domains.some((x) => typeof x !== "string" || !x || x.length > 253)) throw new RuleError("invalid_domains");
    out.domains = (r.domains as string[]).map((x) => x.toLowerCase());
  }
  if (r.tz !== undefined) { if (typeof r.tz !== "string" || !validTz(r.tz)) throw new RuleError("invalid_tz"); out.tz = r.tz; }
  if (r.quietHours !== undefined) {
    if (r.quietHours === null) out.quietHours = null;
    else {
      const q = r.quietHours as Partial<QuietHours>;
      if (!q || typeof q.start !== "string" || typeof q.end !== "string" || !HHMM.test(q.start) || !HHMM.test(q.end) || q.start === q.end) throw new RuleError("invalid_quiet_hours");
      out.quietHours = { start: q.start, end: q.end };
    }
  }
  if (r.mode !== undefined) { if (!["instant", "hourly", "daily"].includes(r.mode as string)) throw new RuleError("invalid_mode"); out.mode = r.mode as DigestMode; }
  return out;
}

export const sevRank = (s: Severity) => SEVERITIES.indexOf(s);

export function typeMatches(patterns: string[], type: string): boolean {
  return patterns.some((p) => p === "*" || p === type || (p.endsWith(".*") && type.startsWith(p.slice(0, -1))));
}
export function wants(rules: Rules, ev: NotifyEvent): boolean {
  if (!typeMatches(rules.events, ev.type)) return false;
  if (rules.domains.length > 0) {
    if (!ev.domain) return false;
    if (!rules.domains.includes(ev.domain.id.toLowerCase()) && !rules.domains.includes(ev.domain.name.toLowerCase())) return false;
  }
  if (ev.type.startsWith("finding.") && ev.type !== "finding.fixed") {
    if (sevRank(ev.data.severity ?? "medium") < sevRank(rules.minSeverity)) return false;
  }
  return true;
}

// Local wall clock in an IANA zone (handles Brisbane with no DST and Sydney across both DST changes).
export function localParts(ms: number, tz: string): { y: number; mo: number; d: number; h: number; mi: number } {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-AU", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return { y: Number(p.year), mo: Number(p.month), d: Number(p.day), h: Number(p.hour) % 24, mi: Number(p.minute) };
}
export function inQuietHours(rules: Rules, ms: number): boolean {
  const q = rules.quietHours; if (!q) return false;
  const l = localParts(ms, rules.tz), cur = l.h * 60 + l.mi;
  const [sh, sm] = q.start.split(":").map(Number), [eh, em] = q.end.split(":").map(Number);
  const s = sh * 60 + sm, e = eh * 60 + em;
  return s < e ? cur >= s && cur < e : cur >= s || cur < e;      // a window like 22:00 to 07:00 wraps midnight
}

export const DIGEST_HOUR = 8;   // a daily digest goes out at 08:00 local
// Is a digest window due? hourly: a new clock hour since the last one. daily: a new local date and it is 08:00 or later.
export function digestDue(rules: Rules, last: number | null, now: number): boolean {
  if (rules.mode === "instant") return false;
  if (rules.mode === "hourly") return last === null || Math.floor(now / 3_600_000) > Math.floor(last / 3_600_000);
  const n = localParts(now, rules.tz);
  if (n.h < DIGEST_HOUR) return false;
  if (last === null) return true;
  const l = localParts(last, rules.tz);
  return l.y * 10000 + l.mo * 100 + l.d < n.y * 10000 + n.mo * 100 + n.d;
}
