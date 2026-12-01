// Consent for DNS writes (lane dns). Both a UX step and a hard check in code: the writer wrapper below refuses any name or kind the owner did not
// tick, and refuses everything once the consent is revoked or expired. Records of any other type (A, AAAA, CNAME, NS, SOA) cannot be named here at all.
import type { DnsWriter } from "../owner/dnsw.ts";
import { sha256Hex } from "../util.ts";

export type RuleType = "txt" | "mx";
export interface Rule { name: string; kind: RuleType }
export const CONSENT_DAYS = 90;
export const MAX_CHANGES_PER_APPLY = 5;
export const APPLY_COOLDOWN_MS = 60_000;

export function allowedFor(domain: string, mx: boolean): Rule[] {
  const r: Rule[] = [{ name: domain, kind: "txt" }, { name: `_dmarc.${domain}`, kind: "txt" }, { name: `*._domainkey.${domain}`, kind: "txt" }];
  if (mx) r.push({ name: domain, kind: "mx" });
  return r;
}
export function ruleMatches(rule: Rule, name: string, kind: RuleType): boolean {
  const n = name.toLowerCase().replace(/\.$/, "");
  if (rule.kind !== kind) return false;
  if (rule.name.startsWith("*.")) { const tail = rule.name.slice(1); return n.endsWith(tail) && /^[a-z0-9_-]{1,63}$/.test(n.slice(0, -tail.length)); }
  return rule.name === n;
}
export const isAllowed = (rules: Rule[], name: string, kind: RuleType) => rules.some((r) => ruleMatches(r, name, kind));

const KIND_WORDS: Record<RuleType, string> = { txt: "TXT", mx: "MX" };
// The exact words the owner sees and accepts. Its SHA-256 is stored with the grant, so a later change to the wording is visible.
export function consentText(domain: string, allowed: Rule[]): string {
  return [
    `You are letting TITANOS change DNS records for ${domain} in your Cloudflare account, using the API token you pasted.`,
    "TITANOS may only change these records:",
    ...allowed.map((r) => `- ${KIND_WORDS[r.kind]} at ${r.name}`),
    "TITANOS will never change A, AAAA, CNAME, NS or SOA records, and never any name not listed above.",
    "Every change is shown to you first as an exact before and after. Nothing is written until you confirm that exact change.",
    "After each change TITANOS re-scans. If the re-scan does not show an improvement, the change is rolled back automatically. You can undo any change afterwards.",
    `This permission ends after ${CONSENT_DAYS} days, or sooner if you revoke it. Revoking it, or deleting the connection, erases the stored token.`,
  ].join("\n");
}
export const consentHash = (domain: string, allowed: Rule[]) => sha256Hex(consentText(domain, allowed));

export class ConsentRefused extends Error { code: string; constructor(code: string) { super(code); this.code = code; } }
export interface LiveConsent { allowed: Rule[]; expiresAt: number; revokedAt?: number }
export const consentLive = (c: LiveConsent | undefined, now: number) => !!c && c.revokedAt === undefined && c.expiresAt > now;

// Wraps a DnsWriter. Every operation re-checks the consent at the moment it runs (the clock is read per call, not once).
export function guardedWriter(inner: DnsWriter, consent: LiveConsent, now: () => number): DnsWriter {
  const gate = (name: string, kind: RuleType) => {
    if (!consentLive(consent, now())) throw new ConsentRefused("consent_not_live");
    if (!isAllowed(consent.allowed, name, kind)) throw new ConsentRefused("name_not_consented");
  };
  return {
    getTxt: async (n) => { gate(n, "txt"); return inner.getTxt(n); },
    setTxt: async (n, v) => { gate(n, "txt"); return inner.setTxt(n, v); },
    getMx: async (n) => { gate(n, "mx"); return inner.getMx(n); },
    setMx: async (n, v) => { gate(n, "mx"); return inner.setMx(n, v); },
    setDs: async () => { throw new ConsentRefused("ds_is_registrar_side"); },
  };
}
