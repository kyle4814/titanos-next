// Refund request handling for the billing page. Pure: the caller passes the API call in, so
// scripts/test_portal_refund_pending.mjs runs it in node without a browser.
// Server contract (portal-api f240): POST /refunds can answer 503 {error:"refund_record_pending", refundId, purchaseId}.
// That means Stripe has already issued the refund and our ledger write is still catching up. Replaying the same
// request is safe: the server remembers the refund and never makes a second Stripe call.

export const REFUND_TEXT: Record<string, string> = {
  outside_14_days: "This is outside the 14-day refund window, so Kyle reviews it personally and replies by email.",
  deliverable_issued: "A deliverable has already been issued, so Kyle reviews it personally and replies by email.",
  monitor_no_refund_current_period: "Monitor is not refunded for the current period. Cancel to stop future charges. Kyle will review anything unusual.",
  scope_terms_apply: "Refund terms for this offer are in your written scope, so Kyle reviews it personally and replies by email.",
  already_refunded: "Already refunded.",
};
export const REFUNDED_TEXT = "Refunded in full. It reaches your card in 5 to 10 business days.";
export const PENDING_TEXT = "Your refund has been issued with Stripe and we are recording it now. You do not need to do anything, and you will not be charged twice. It can take a minute to show here.";
export const PENDING_RETRY_LABEL = "Check again";
export const PENDING_STILL_TEXT = "Still recording. Your refund is safe with Stripe. Check again in a minute, or email us with the reference above.";

export type RefundOutcome =
  | { kind: "refunded"; text: string }
  | { kind: "review"; text: string }
  | { kind: "pending"; purchaseId: string; refundId: string; text: string }
  | { kind: "error"; error: unknown };

const isPending = (e: any) => !!e && e.status === 503 && e.code === "refund_record_pending";

// `send` makes the POST /refunds call for one purchase; retrying calls submitRefund again with the same purchaseId.
export async function submitRefund(send: () => Promise<any>, purchaseId: string): Promise<RefundOutcome> {
  try {
    const r = await send();
    if (r && r.status === "refunded") return { kind: "refunded", text: REFUNDED_TEXT };
    return { kind: "review", text: REFUND_TEXT[r?.reason] ?? "Sent for review." };
  } catch (e: any) {
    if (isPending(e)) {
      const refundId = typeof e.body?.refundId === "string" ? e.body.refundId : "";
      return { kind: "pending", purchaseId: typeof e.body?.purchaseId === "string" ? e.body.purchaseId : purchaseId, refundId, text: PENDING_TEXT };
    }
    return { kind: "error", error: e };
  }
}

// Display only: the refund policy shown beside the request button. Mirrors app/terms "Refunds" and portal-api refundVerdict;
// scripts/test_billing_manage.mjs pins the 14-day window to portal-api. The server decides every request, this text only explains it.
export const REFUND_WINDOW_DAYS_SHOWN = 14;
export const REFUND_POLICY: Record<"compliance" | "monitor" | "scoped", string> = {
  compliance: "A full refund is available within 14 days of payment, as long as no deliverable has been issued. Inside that window it is approved straight away.",
  monitor: "Monitor is not refunded for the current billing period. Cancel any time and no further charges are made.",
  scoped: "Refund terms for this offer are in the written scope issued before payment. Your request goes to Kyle, who replies by email.",
};
export const refundPolicyKind = (productId: string): keyof typeof REFUND_POLICY =>
  productId === "compliance_pack" ? "compliance" : productId.startsWith("monitor") ? "monitor" : "scoped";
export const REFUND_POLICY_FALLBACK = "Anything outside these terms is reviewed by Kyle personally and answered by email.";
