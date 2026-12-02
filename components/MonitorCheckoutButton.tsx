/**
 * MonitorCheckoutButton: the Monitor buy buttons on /monitor.
 *
 * Monitor has a catalogue id (monitor_monthly, monitor_annual in portal-api/src/catalogue.ts), so every buy
 * button goes to the portal checkout at /order/monitor: sign in by email link, prove the domain, pay on Stripe.
 * It used to POST to the old api.titanos.tech /checkout/monitor route, which skipped the portal account and the
 * domain proof; that route is no longer called from the site.
 *
 * Plain links, so they work without JavaScript. No Stripe keys or card details touch the page.
 */

type Plan = "monthly" | "annual";

export const MONITOR_ORDER_PATH = "/order/monitor";

export function monitorOrderHref(plan: Plan): string {
  return `${MONITOR_ORDER_PATH}?plan=${plan}`;
}

type Props = {
  plan: Plan;
  label: string;
  ariaLabel?: string;
  variant?: "primary" | "secondary";
};

export default function MonitorCheckoutButton({ plan, label, ariaLabel, variant = "primary" }: Props) {
  return (
    <a
      href={monitorOrderHref(plan)}
      aria-label={ariaLabel ?? label}
      data-analytics={`monitor-checkout-${plan}`}
      className={variant === "primary" ? "pe-btn pe-btn--gold" : "pe-btn pe-btn--dark"}
    >
      {label}
    </a>
  );
}
