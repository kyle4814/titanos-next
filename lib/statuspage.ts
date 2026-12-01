// Public status page for an owner domain (opt-in). Pure helpers plus the three API calls. No model call, no payment call.
// Public shape (GET /status/:slug, no session): domain, level, levelName, lastScanAt, grade. Nothing else is ever returned.
import { call, type Api } from "@/lib/portal";

export interface StatusPageRow { domainId: string; domain: string; enabled: boolean; slug: string | null; path: string | null }
export interface PublicStatus { domain: string; level: number | null; levelName: string | null; lastScanAt: number | null; grade: string | null }

export const listStatusPages = (api: Api): Promise<{ pages: StatusPageRow[] }> => call(api, "GET", "/app/status-page");
export const setStatusPage = (api: Api, domainId: string, enabled: boolean): Promise<StatusPageRow> => call(api, "PUT", "/app/status-page", { domainId, enabled });
// Unauthenticated on purpose: no session header is sent, so the answer is the same for every visitor.
export const getPublicStatus = (api: Api, slug: string): Promise<PublicStatus> => call(api, "GET", `/status/${encodeURIComponent(slug)}`, undefined, false);

export const SLUG_RE = /^[a-z2-7]{16}$/;
/** The slug from "?s=<slug>", or null when it is missing or has the wrong shape (a wrong shape never reaches the network). */
export function slugFromSearch(search: string): string | null {
  const v = new URLSearchParams(search).get("s");
  return v && SLUG_RE.test(v) ? v : null;
}
/** Absolute link for a path the API returned. Only the origin is added; the slug is never rebuilt or guessed. */
export const shareUrl = (origin: string, path: string | null): string => (path ? origin.replace(/\/+$/, "") + path : "");

export const LEVELS_TOTAL = 10;
export const levelLabel = (level: number | null): string => (level === null ? "Not recorded yet" : `Level ${level} of ${LEVELS_TOTAL}`);
export const gradeLabel = (grade: string | null): string => (grade ? grade : "Not recorded yet");
export const dateAu = (ms: number | null): string => (ms === null ? "Not scanned yet" : new Date(ms).toLocaleDateString("en-AU", { day: "numeric", month: "long", year: "numeric" }));

export const STATUS_ERRORS: Record<string, string> = {
  status_pages_unavailable: "Status pages are not switched on for this service yet. Nothing has been made public.",
  domain_not_verified: "Verify the domain first. A public page is only offered for a domain you have proven you own.",
  not_found: "That domain was not found on your account.",
  invalid_enabled: "Something went wrong with that request. Try again.",
  invalid_domain: "Something went wrong with that request. Try again.",
};
