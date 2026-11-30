// What the owner can buy from inside the portal. Ids, cents and the domain rule are pinned to
// portal-api/src/catalogue.ts by scripts/test_app_shop.mjs. Nothing here is a new product.
export interface ShopItem {
  id: string;
  group: "Protection" | "AI partners" | "Leads";
  name: string;
  amountCents: number;
  per: "month" | "year" | "once";
  value: string;
  terms?: string;
  needsDomain: boolean;
}

export const SHOP: ShopItem[] = [
  { id: "monitor_monthly", group: "Protection", name: "Titanos Monitor", amountCents: 14900, per: "month", value: "Watches your domain every day and tells you the moment something breaks.", needsDomain: true },
  { id: "monitor_annual", group: "Protection", name: "Titanos Monitor, annual", amountCents: 149000, per: "year", value: "The same daily watch, billed once a year.", needsDomain: true },
  { id: "compliance_pack", group: "Protection", name: "Privacy Act + Essential Eight Compliance", amountCents: 599700, per: "once", value: "A full assessment and the paperwork to show you meet the standard.", terms: "Full refund within 14 days if no report has been issued.", needsDomain: true },
  { id: "ai_growth", group: "AI partners", name: "AI Growth Partner", amountCents: 150000, per: "month", value: "AI work on your growth, run and reported for you.", terms: "3 month minimum.", needsDomain: false },
  { id: "ai_ops", group: "AI partners", name: "AI Ops Partner", amountCents: 250000, per: "month", value: "AI taking repeat admin and operations off your team.", terms: "3 month minimum.", needsDomain: false },
  { id: "ai_embedded", group: "AI partners", name: "Embedded AI Partner", amountCents: 500000, per: "month", value: "An AI partner built into how your business runs.", terms: "3 month minimum.", needsDomain: false },
  { id: "leads_starter", group: "Leads", name: "Leads Starter", amountCents: 49700, per: "once", value: "250 verified contacts in one industry.", needsDomain: false },
  { id: "leads_growth", group: "Leads", name: "Leads Growth", amountCents: 149700, per: "once", value: "1,000 verified contacts across three industries.", needsDomain: false },
  { id: "leads_campaign", group: "Leads", name: "Leads Full Campaign", amountCents: 349700, per: "once", value: "3,000 verified contacts, built around your market.", needsDomain: false },
  { id: "leads_retainer", group: "Leads", name: "Leads Ongoing Retainer", amountCents: 99000, per: "month", value: "A fresh batch of verified contacts every month.", needsDomain: false },
];

export const GROUPS: ShopItem["group"][] = ["Protection", "AI partners", "Leads"];

export function priceLabel(i: Pick<ShopItem, "amountCents" | "per">): string {
  const n = Math.round(i.amountCents / 100).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `AU$${n}${i.per === "month" ? "/mo" : i.per === "year" ? "/yr" : ""}`;
}
