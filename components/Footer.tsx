"use client";

/**
 * Footer: the one site-wide footer. Since the 2026-11-28 obsidian and gold redesign every route renders
 * HomeFooter (components/home-redesign/HomeFooter.tsx); it carries the merged link set of the old footer
 * (Services, Proof, Company) plus an "All pages" disclosure fed by lib/navLinks.ts.
 */
import { usePathname } from "next/navigation";
import HomeFooter from "./home-redesign/HomeFooter";
import { isAppPath } from "./app/shellModel";

export default function Footer() {
  // No marketing footer inside the customer app (/app/*).
  if (isAppPath(usePathname())) return null;
  return <HomeFooter />;
}
