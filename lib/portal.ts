// Browser client for the portal API (checkout, login, billing). Pure functions take fetch and storage as arguments so
// scripts/test_portal_checkout.mjs can run them without a browser.
import { PORTAL, SITE } from "@/lib/config";

export type Json = Record<string, unknown>;
export interface Api { fetchFn: typeof fetch; base: string; storage: Pick<Storage, "getItem" | "setItem" | "removeItem"> }
export const browserApi = (): Api => ({ fetchFn: (...a) => fetch(...a), base: PORTAL.API_BASE, storage: window.localStorage });

export class ApiError extends Error {
  status: number; code: string; body: Json | null;
  constructor(status: number, code: string, body: Json | null = null) { super(code); this.status = status; this.code = code; this.body = body; }
}
// {EMAIL} is replaced with the site contact address at render time.
export const ERROR_TEXT: Record<string, string> = {
  invalid_email: "Enter a valid email address.",
  too_many_requests: "Too many login links requested. Try again in an hour.",
  token_invalid_or_used: "That link has expired or was already used. Request a new one.",
  invalid_domain: "Enter a domain like yourbusiness.com.au.",
  txt_record_not_found: "We could not see the TXT record yet. DNS can take a few minutes. Try again shortly.",
  dns_lookup_failed: "The DNS lookup failed. Try again in a minute.",
  domain_already_verified_by_another_account: "That domain is already verified by another account. Email {EMAIL} and we will sort it out.",
  verified_domain_required: "Verify the domain first. It proves the site is yours before we monitor or assess it.",
  store_unavailable: "Online checkout is not open yet. Email {EMAIL} and we will set you up by hand.",
  invalid_credentials: "That email and password do not match. Check them and try again, or use Forgot password.",
  weak_password: "Choose a longer password (at least 10 characters).",
  password_too_short: "Choose a longer password (at least 10 characters).",
  email_taken: "An account with that email already exists. Log in instead, or use Forgot password.",
  reset_token_invalid: "That reset link has expired or was already used. Request a new one.",
  token_expired: "That reset link has expired or was already used. Request a new one.",
  invalid_token: "That link is not valid. Request a new one.",
  not_found: "Not found.",
  unauthenticated: "Please sign in again.",
};
export function errorText(e: unknown): string {
  const t = e instanceof ApiError ? ERROR_TEXT[e.code] ?? "Something went wrong. Try again or email {EMAIL}." : "Could not reach the server. Try again or email {EMAIL}.";
  return t.replace("{EMAIL}", SITE.KYLE_EMAIL);
}

export async function call(api: Api, method: string, path: string, body?: Json, auth = true): Promise<any> {
  const headers: Record<string, string> = {};
  if (body) headers["content-type"] = "application/json";
  const s = api.storage.getItem(PORTAL.SESSION_KEY);
  if (auth && s) headers.authorization = `Bearer ${s}`;
  const r = await api.fetchFn(api.base + path, { method, headers, body: body ? JSON.stringify(body) : undefined });
  const text = await r.text();
  let j: any = null; try { j = text ? JSON.parse(text) : null; } catch { /* plain text body (invoice) */ }
  if (!r.ok) throw new ApiError(r.status, j?.error ?? (r.status === 404 ? "store_unavailable" : "error"), j && typeof j === "object" ? j : null);
  return j ?? text;
}
export const requestLogin = (api: Api, email: string) => call(api, "POST", "/auth/request", { email }, false);
type Account = { id: string; email: string; seat: string };
// Every door (magic link, signup, password login, password reset) returns {session, account}; one place stores it.
function storeSession(api: Api, r: any) {
  if (!r || typeof r.session !== "string" || !r.session) throw new ApiError(500, "error"); // never store a non-session ("undefined")
  api.storage.setItem(PORTAL.SESSION_KEY, r.session);
  return r.account as Account;
}
export async function completeLogin(api: Api, token: string) {
  return storeSession(api, await call(api, "POST", "/auth/verify", { token }, false));
}
// Backend signup is email-verified: POST /auth/signup answers 202 {ok:true} and mails a link (/app/login#signup=su_...); no session yet.
export const signup = (api: Api, email: string, password: string, name?: string) =>
  call(api, "POST", "/auth/signup", name ? { email, password, name } : { email, password }, false);
export const confirmSignup = async (api: Api, token: string) =>
  storeSession(api, await call(api, "POST", "/auth/signup/confirm", { token }, false));
export const signupTokenFromHash = (hash: string) => hash.match(/signup=(su_[0-9a-f]+)/)?.[1] ?? null;
export const loginPassword = async (api: Api, email: string, password: string) =>
  storeSession(api, await call(api, "POST", "/auth/login", { email, password }, false));
export const forgotPassword = (api: Api, email: string) => call(api, "POST", "/auth/forgot", { email }, false);
export const resetPassword = async (api: Api, token: string, password: string) =>
  storeSession(api, await call(api, "POST", "/auth/reset", { token, password }, false));
export const signedIn = (api: Api) => !!api.storage.getItem(PORTAL.SESSION_KEY);
// f404: revoke the token on the server first (POST /auth/logout, sends the Bearer token via call), then clear local state
// whether or not the POST worked (offline, 401 on an already-revoked token, 5xx). Never throws; safe to call twice.
export async function signOut(api: Api): Promise<void> {
  try { if (api.storage.getItem(PORTAL.SESSION_KEY)) await call(api, "POST", "/auth/logout"); }
  catch { /* the server could not be told; the local clear below still signs this browser out */ }
  finally { api.storage.removeItem(PORTAL.SESSION_KEY); }
}
export const addDomain = (api: Api, domain: string) => call(api, "POST", "/domains", { domain });
export const verifyDomain = (api: Api, id: string) => call(api, "POST", `/domains/${id}/verify`);
export const startCheckout = (api: Api, product: string, domain?: string) => call(api, "POST", "/checkout", { product, domain });
export const loginTokenFromHash = (hash: string) => hash.match(/token=(ll_[0-9a-f]+)/)?.[1] ?? null;

// Reset links are /app/reset#token=...: fragment only, so the token never reaches a server log.
export const resetTokenFromHash = (hash: string) => hash.match(/(?:reset|token)=(pr_[0-9a-f]+)/)?.[1] ?? null;
export const MIN_PASSWORD = 10; // matches portal-api password.ts MIN_PASSWORD
