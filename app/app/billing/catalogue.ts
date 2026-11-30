// Display catalogue for the billing cards. Pinned to portal-api/src/catalogue.ts by scripts/test_billing_page.mjs,
// which is the source of truth for names and prices. Unknown product ids fall back to a tidied id, never an invented price.
export interface ProductInfo { name: string; amountCents: number; interval?: "month" | "year"; minMonths?: number }
export const PRODUCT_INFO: Record<string, ProductInfo> = {
  monitor_monthly: { name: "Titanos Monitor (monthly)", amountCents: 14900, interval: "month" },
  monitor_annual: { name: "Titanos Monitor (annual)", amountCents: 149000, interval: "year" },
  compliance_pack: { name: "Privacy Act + Essential Eight Compliance", amountCents: 599700 },
  ai_growth: { name: "AI Growth Partner", amountCents: 150000, interval: "month", minMonths: 3 },
  ai_ops: { name: "AI Ops Partner", amountCents: 250000, interval: "month", minMonths: 3 },
  ai_embedded: { name: "Embedded AI Partner", amountCents: 500000, interval: "month", minMonths: 3 },
  leads_starter: { name: "Leads Starter (250 contacts)", amountCents: 49700 },
  leads_growth: { name: "Leads Growth (1,000 contacts)", amountCents: 149700 },
  leads_campaign: { name: "Leads Full Campaign (3,000 contacts)", amountCents: 349700 },
  leads_retainer: { name: "Leads Ongoing Retainer", amountCents: 99000, interval: "month" },
};
export const productName = (id: string): string => PRODUCT_INFO[id]?.name ?? id.replace(/_/g, " ");
export const money = (cents: number): string => `AU$${(cents / 100).toLocaleString("en-AU", { minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 })}`;
export const priceLine = (amountCents: number, productId: string): string => {
  const i = PRODUCT_INFO[productId]?.interval;
  return `${money(amountCents)}${i === "month" ? " a month" : i === "year" ? " a year" : " one-off"}`;
};
export interface Sub { id: string; purchaseId: string; productId: string; startedAt: number; cancelAt?: number; cancelledAt?: number }
export interface Purchase { id: string; productId: string; amountCents: number; status: string; paidAt?: number; refundedCents?: number }
export type PlanState = "active" | "ending" | "ended";
export const subState = (s: Sub): PlanState => s.cancelledAt ? "ended" : s.cancelAt ? "ending" : "active";
// The current plan is the newest live subscription (active, or ending but still running). Null when none: the page then says so.
export const currentPlan = (subs: Sub[]): Sub | null => {
  const live = subs.filter((s) => subState(s) !== "ended").sort((a, b) => b.startedAt - a.startedAt);
  return live[0] ?? null;
};
export const dateAu = (ms: number): string => new Date(ms).toLocaleDateString("en-AU", { day: "numeric", month: "short", year: "numeric" });
