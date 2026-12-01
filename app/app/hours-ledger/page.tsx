import type { Metadata } from "next";
import HoursLedgerClient from "./client";

export const metadata: Metadata = {
  title: "Hours given back | TITANOS",
  description: "One row for each fix a re-scan proved, with the minutes by hand against the minutes with the plan.",
  alternates: { canonical: "https://titanos.tech/app/hours-ledger" },
  robots: { index: false, follow: false },
};
export default function HoursLedgerPage() { return <HoursLedgerClient />; }
