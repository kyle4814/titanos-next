// Plain-text buyer mail: the receipt after a paid purchase and the welcome after an account is created. Pure functions, no I/O.
// Voice: Australian English, calm, no dashes as punctuation, no hype. Only states what the platform really does (see catalogue.ts and the terms page).
import type { Product } from "./catalogue.ts";
import { aud } from "./invoice_render.ts";

export interface MailMsg { subject: string; text: string }

const nextSteps = (p: Product, origin: string): string[] => {
  const steps: string[] = [];
  if (p.needsVerifiedDomain) steps.push(`Add your domain and prove you own it from ${origin}/app. Work only starts on a domain you have verified.`);
  else steps.push(`Sign in at ${origin}/app. Your purchase is listed there.`);
  if (p.mode === "subscription") {
    const every = p.interval === "year" ? "year" : "month";
    steps.push(`This renews every ${every} until you cancel.${p.minMonths ? ` There is a ${p.minMonths} month minimum term, and a cancellation takes effect after it.` : ""}`);
  }
  steps.push("Your tax invoice is on your billing page as soon as it is issued.");
  return steps;
};

export function receiptMail(p: { product: Product; amountCents: number; paidAt: number; origin: string }): MailMsg {
  const when = new Date(p.paidAt).toISOString().slice(0, 10);
  const steps = nextSteps(p.product, p.origin).map((s, i) => `${i + 1}. ${s}`).join("\n");
  const text = [
    "Thanks, your payment has been received.",
    "",
    `You bought: ${p.product.name}`,
    `Amount paid: ${aud(p.amountCents)}`,
    `Date: ${when}`,
    "",
    "What happens next:",
    steps,
    "",
    `Receipts, invoices, plan changes and cancellation: ${p.origin}/app/billing`,
    "",
    "If something looks wrong, reply to this email and a person will look at it.",
  ].join("\n");
  return { subject: `Your TITANOS receipt: ${p.product.name}`, text };
}

export function welcomeMail(p: { origin: string }): MailMsg {
  const text = [
    "Welcome to TITANOS. Your account is ready.",
    "",
    `Sign in any time at ${p.origin}/app`,
    "",
    "From there you can add a domain and prove you own it, see what we find, and buy anything you choose. Nothing is charged until you check out.",
    "",
    `Your plan and invoices live at ${p.origin}/app/billing`,
    "",
    "If you did not create this account, reply to this email and we will close it.",
  ].join("\n");
  return { subject: "Welcome to TITANOS", text };
}
