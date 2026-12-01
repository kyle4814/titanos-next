import type { Metadata } from "next";
import HireClient from "./client";

export const metadata: Metadata = {
  title: "Have TITANOS do it | TITANOS",
  description: "Ask TITANOS to fix a finding or do a job for you. An ask only: no price is agreed and nothing is charged.",
  alternates: { canonical: "https://titanos.tech/app/hire" },
  robots: { index: false, follow: false },
};
export default function HirePage() { return <HireClient />; }
