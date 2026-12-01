// One mapping from catalogue product id to the customer-facing name and price line.
// Names and prices come from app/app/billing/catalogue.ts, which scripts/test_billing_page.mjs pins to
// portal-api/src/catalogue.ts, so nothing is typed twice. Unknown ids get a tidied label and NO price.
import { PRODUCT_INFO, money, priceLine } from "../app/app/billing/catalogue.ts";

const tidy = (id: string): string => {
  const t = String(id ?? "").replace(/[_-]+/g, " ").trim();
  return t ? t.replace(/^./, (c) => c.toUpperCase()) : "Your plan";
};

/** Customer-facing name for a product id, never a raw id. */
export const planLabel = (id: string | null | undefined): string => (id && PRODUCT_INFO[id]?.name) || tidy(id ?? "");

/** "AU$149 a month" style line from the catalogue, or null when the id is not in the catalogue. */
export const planPrice = (id: string | null | undefined): string | null => {
  const p = id ? PRODUCT_INFO[id] : undefined;
  return p ? priceLine(p.amountCents, id as string) : null;
};

/** "Titanos Monitor (monthly), AU$149 a month" or just the name when the price is unknown. */
export const planDisplay = (id: string | null | undefined): string => {
  const p = planPrice(id);
  return p ? `${planLabel(id)}, ${p}` : planLabel(id);
};

export { money };
