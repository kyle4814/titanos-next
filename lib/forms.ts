// Free privacy audit form: the ONE place the backend is chosen. No imports, so node tests can load it directly.
//
// To switch from the mailto fallback to a real endpoint, change FORM_CONFIG below and nothing else:
//   provider: "web3forms", accessKey: "<key emailed to kyle@titanos.tech by web3forms.com>"
// Steps and the other options: docs/FREE_AUDIT_FORM.md

export type FormProvider = "api" | "mailto" | "web3forms" | "formsubmit";

export const FORM_CONFIG: { provider: FormProvider; accessKey: string; to: string } = {
  provider: "api",
  // web3forms: the public access key (safe in client code; it can only send to the address it was issued for).
  // formsubmit: leave empty, the recipient address in `to` is used.
  accessKey: "",
  to: "kyle@titanos.tech",
};

// TITANOS booking Worker. Keep equal to the one constant in lib/booking.ts (the book-page lane owns it); the CSP in app/layout.tsx must allow it.
export const API_BASE = "https://titanos.tech/api/book";   // same-origin mount (2026-11-30), see lib/config.ts PORTAL
export const API_AUDIT_URL = API_BASE + "/audit";

export const WEB3FORMS_URL = "https://api.web3forms.com/submit";
export const FORMSUBMIT_URL = "https://formsubmit.co/ajax/";

export const BUSINESS_TYPES = [
  { value: "online-store", label: "Online store" },
  { value: "health-practice", label: "Health or allied health practice" },
  { value: "legal-financial", label: "Legal or financial" },
  { value: "other", label: "Other" },
] as const;

export const CONSENT_TEXT =
  "We'll use these details to run your free audit and reply by email. Privacy policy: /privacy";

export type AuditInput = {
  url: string;
  name: string;
  email: string;
  businessType: string;
  message: string;
  honeypot: string;
  source: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HOST_RE = /^(?=.{1,253}$)([a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;

export function normaliseUrl(input: string): string {
  return input.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/[/?#].*$/, "").toLowerCase();
}

export function validateAudit(v: AuditInput): Record<string, string> {
  const e: Record<string, string> = {};
  if (!HOST_RE.test(normaliseUrl(v.url))) e.url = "Enter your store or website address, for example yourstore.com.au.";
  if (!v.name.trim()) e.name = "Tell us what to call you.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Enter an email address we can reply to.";
  if (!BUSINESS_TYPES.some((b) => b.value === v.businessType)) e.businessType = "Choose the closest business type.";
  if (v.message.length > 2000) e.message = "Please keep the message under 2000 characters.";
  return e;
}

export function businessLabel(value: string): string {
  return BUSINESS_TYPES.find((b) => b.value === value)?.label ?? value;
}

export function buildMailto(v: AuditInput, to: string = FORM_CONFIG.to): string {
  const body = [
    `Website: ${normaliseUrl(v.url)}`,
    `Name: ${v.name.trim()}`,
    `Email: ${v.email.trim()}`,
    `Business type: ${businessLabel(v.businessType)}`,
    `Message: ${v.message.trim()}`,
    "",
    "I'd like a free privacy audit. I agree you can use these details to run it and reply by email.",
  ].join("\n");
  return `mailto:${to}?subject=${encodeURIComponent("Free privacy audit request")}&body=${encodeURIComponent(body)}`;
}

export function buildPayload(v: AuditInput, cfg = FORM_CONFIG): Record<string, string> {
  if (cfg.provider === "api") {
    // POST /audit contract: url, name, email, business_type, message, honeypot (sent empty: a filled honeypot never submits).
    return { url: normaliseUrl(v.url), name: v.name.trim(), email: v.email.trim(), business_type: v.businessType, message: v.message.trim(), honeypot: v.honeypot, website: v.honeypot };
  }
  const base = {
    subject: "Free privacy audit request",
    website: normaliseUrl(v.url),
    name: v.name.trim(),
    email: v.email.trim(),
    business_type: businessLabel(v.businessType),
    message: v.message.trim(),
    source: v.source,
    consent: "Agreed: details used to run the free audit and reply by email",
  };
  if (cfg.provider === "web3forms") return { access_key: cfg.accessKey, from_name: "titanos.tech audit form", botcheck: "", ...base };
  return { _captcha: "false", _template: "table", ...base };
}

export function endpointFor(cfg = FORM_CONFIG): string | null {
  if (cfg.provider === "api") return API_AUDIT_URL;
  if (cfg.provider === "web3forms" && cfg.accessKey) return WEB3FORMS_URL;
  if (cfg.provider === "formsubmit") return FORMSUBMIT_URL + cfg.to;
  return null;
}

// Google tag reads window.dataLayer. Safe on the server and when blocked.
export function pushEvent(event: string, params: Record<string, unknown> = {}): void {
  try {
    const w = window as unknown as { dataLayer?: Record<string, unknown>[] };
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event, ...params });
  } catch {
    /* no window, or blocked: tracking never breaks the page */
  }
}
