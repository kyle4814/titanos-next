import Link from "next/link";
import Icon from "./Icon";
import type { IconName } from "./Icon";
import { PRICING, formatAUD } from "@/lib/pricing";
import { PRIVACY_CARE } from "@/lib/privacyCare";
import { BOOK_HREF } from "@/lib/config";

/**
 * What we do for you (Kyle, 2026-11-29, from a reviewer: "move what you can do for them right up the top").
 * Sits straight under the hero. Each card: the outcome for the customer, the price the site already states, one CTA.
 * Prices come from lib/pricing.ts and lib/privacyCare.ts, never typed here.
 */
type Card = { icon: IconName; title: string; outcome: string; price: string; href: string; cta: string; aria: string };

const CARDS: Card[] = [
  {
    icon: "gate",
    title: "Email domain protection",
    outcome: "Find out in about a minute whether someone can send email that looks like it came from your business, and get the plain-English fix.",
    price: `SpoofGuard scan: free, no card. Ongoing monitoring ${formatAUD(PRICING.MONITOR_MONTHLY)} a month.`,
    href: "/scan#instant",
    cta: "Run the free scan",
    aria: "Email domain protection: run the free SpoofGuard scan",
  },
  {
    icon: "doc",
    title: "Privacy Care for online stores",
    outcome: "A privacy policy that matches what your checkout really collects, kept current as your store changes.",
    price: `From ${formatAUD(PRIVACY_CARE.bundle)} a month (about $5 a day, no GST), or ${formatAUD(PRIVACY_CARE.oneOff)} one-off for the data map and policy rewrite.`,
    href: "/privacy-care",
    cta: "See Privacy Care",
    aria: "Privacy Care for online stores: see the offer and prices",
  },
  {
    icon: "gate",
    title: "Privacy Act and Essential Eight Pack",
    outcome: "A done-with-you pack for practices that hold client data: privacy policy, breach plan, supplier register and an Essential Eight checklist, kept as your evidence.",
    price: `${formatAUD(5997)} one-off, no GST. A free SpoofGuard reading comes first.`,
    href: "/offers/privacy-essential-eight-pack",
    cta: "See the pack",
    aria: "Privacy Act and Essential Eight Pack: see what is in it and the price",
  },
  {
    icon: "check",
    title: "Essential Eight level one checklist",
    outcome: "The eight Australian Government cyber controls as a plain checklist, with the evidence to keep for each. Useful when a tender or client asks.",
    price: `${formatAUD(30)} PDF, yours the same day. General information, not an assessment.`,
    href: "/products/essential-eight-ml1-checklist",
    cta: "Get the checklist",
    aria: "Essential Eight level one checklist: see the product and price",
  },
  {
    icon: "clock",
    title: "Automation that gives you hours back",
    outcome: "The repetitive task eating your week, turned into a system that does it. Your team stays and gets their hours back.",
    price: `From ${formatAUD(PRICING.AI_GROWTH_PARTNER)} a month, ${PRICING.AI_RETAINER_MIN_MONTHS}-month minimum. The first call is free.`,
    href: BOOK_HREF,
    cta: "Book a free call",
    aria: "Automation that gives you hours back: book a free call",
  },
  {
    icon: "layers",
    title: "Guides, templates and courses",
    outcome: "Ready-made help you can buy today and use the same day, checked before it appears in the shop.",
    price: "Prices in AUD, shown on each item. Not on a shelf? Ask and we quote before you pay.",
    href: "/shop",
    cta: "Browse the shop",
    aria: "Guides, templates and courses: browse the shop",
  },
];

export function WhatWeDo() {
  return (
    <section id="what-we-do" className="pe-wrap pe-wwd" aria-labelledby="pe-wwd-h">
      <div className="pe-head">
        <div>
          <p className="pe-kicker">What we do for you</p>
          <h2 id="pe-wwd-h">Pick the problem. We handle the rest.</h2>
        </div>
        <Link href="/offers" className="pe-textlink">See every offer <Icon name="arrow" size={16} stroke={2} /></Link>
      </div>
      <ul className="pe-wwd__grid">
        {CARDS.map((c) => (
          <li key={c.title} className="pe-card pe-wwd__card">
            <div className="pe-service__t"><Icon name={c.icon} size={24} /> <h3>{c.title}</h3></div>
            <p className="pe-wwd__out">{c.outcome}</p>
            <p className="pe-wwd__price">{c.price}</p>
            <Link href={c.href} className="pe-btn pe-btn--gold" aria-label={c.aria}>{c.cta} <Icon name="arrow" size={16} stroke={2} /></Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
