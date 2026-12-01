// Pure helpers for /app/hire. No network. The price table lists ONLY what the published catalogue (billing/catalogue.ts) prices for a
// specific job. The catalogue has no per-fix price today, so every job answers "we will quote". Add a row here only when a catalogue
// product genuinely covers that job; scripts/test_hire_page.mjs checks each id exists in the catalogue.
import { PRODUCT_INFO, priceLine } from "../billing/catalogue";
import { ApiError } from "@/lib/portal";
import { OWNER_ERRORS, type OwnerFindingRow } from "@/lib/owner";

export const NOTE_MAX = 1000;
export const JOB_PRODUCTS: Record<string, string> = {}; // check (SPF, DMARC, ...) -> catalogue product id
export const WHOLE_DOMAIN = "";
export const QUOTE_TEXT = "We will quote. We email you a fixed price before any work starts, and you can say no.";

export function indicativePrice(check: string | null): { kind: "catalogue"; productId: string; line: string; name: string } | { kind: "quote"; text: string } {
  const id = check ? JOB_PRODUCTS[check] : undefined;
  const p = id ? PRODUCT_INFO[id] : undefined;
  if (id && p) return { kind: "catalogue", productId: id, name: p.name, line: `About ${priceLine(p.amountCents, id)} (indicative, the price on our published list)` };
  return { kind: "quote", text: QUOTE_TEXT };
}

// Findings worth hiring for: anything not already proven fixed.
export const hireable = (rows: OwnerFindingRow[]): OwnerFindingRow[] => rows.filter((f) => f.state !== "PROVEN_FIXED");
export const findingKey = (f: Pick<OwnerFindingRow, "domainId" | "check">) => `${f.domainId}|${f.check}`;
export const normaliseNote = (s: string) => s.trim();
export const noteProblem = (s: string): string | null => normaliseNote(s).length > NOTE_MAX ? `Keep the note under ${NOTE_MAX} characters.` : null;

export const errMsg = (e: unknown, fallback: (e: unknown) => string): string => (e instanceof ApiError && OWNER_ERRORS[e.code]) || fallback(e);

export const submittedText = (r: { duplicate: boolean; request: { domain: string; check: string | null } }): string => {
  const what = r.request.check ? `${r.request.check} on ${r.request.domain}` : r.request.domain;
  return r.duplicate ? `You already have an open request for ${what}. We have kept that one, so nothing was added twice.` : `We have your request for ${what}.`;
};
