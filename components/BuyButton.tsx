"use client";

// A Stripe buy button that tells the Google tag a checkout began (dataLayer "begin_checkout") before the link opens.
import type { ReactNode } from "react";
import AnimatedButton from "@/components/AnimatedButton";
import { pushEvent } from "@/lib/forms";

export default function BuyButton({
  href, item, value, variant = "primary", ariaLabel, children,
}: { href: string; item: string; value: number; variant?: "primary" | "secondary"; ariaLabel?: string; children: ReactNode }) {
  return (
    <AnimatedButton
      href={href}
      variant={variant}
      external
      ariaLabel={ariaLabel}
      onClick={() => pushEvent("begin_checkout", { currency: "AUD", value, items: [{ item_name: item }] })}
    >
      {children}
    </AnimatedButton>
  );
}
