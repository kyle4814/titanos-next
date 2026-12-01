import type { Metadata } from "next";
import AutofixClient from "./client";

export const metadata: Metadata = {
  title: "Auto-fix | TITANOS",
  description: "What we can fix for you now, what each fix changes, and a way to undo it.",
  alternates: { canonical: "https://titanos.tech/app/autofix" },
  robots: { index: false, follow: false },
};
export default function AutofixPage() { return <AutofixClient />; }
