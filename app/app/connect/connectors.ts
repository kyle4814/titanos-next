// Connector catalogue for /app/connect. Honest by construction: only "domain" can ever be connected, and only when a verified domain exists.
export interface Connector { id: string; name: string; what: string; real: boolean }
export const CONNECTORS: Connector[] = [
  { id: "domain", name: "Website and DNS", what: "Reads your public DNS and website settings after you verify the domain. Read only.", real: true },
  { id: "google", name: "Google Workspace", what: "Email security settings, sign-in rules and shared drives.", real: false },
  { id: "microsoft", name: "Microsoft 365", what: "Mail flow, sign-in rules and licence use.", real: false },
  { id: "xero", name: "Xero", what: "Invoices and bills, so hours given back can be tied to real work.", real: false },
  { id: "shopify", name: "Shopify", what: "Store health, checkout security and app list.", real: false },
  { id: "stripe", name: "Stripe", what: "Payment setup and dispute signals.", real: false },
];
export type ConnectorState = "connected" | "not_connected" | "request";
export function connectorState(c: Connector, verifiedDomains: number): ConnectorState {
  if (!c.real) return "request";
  return verifiedDomains > 0 ? "connected" : "not_connected";
}
export function requestMailto(c: Connector, email: string, business?: string): string {
  const subject = `Connector request: ${c.name}`;
  const body = `Hi, I would like the ${c.name} connector${business ? ` for ${business}` : ""}. Please let me know when it is available.`;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
