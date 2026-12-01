import type { Metadata } from "next";
import ReportsClient from "./client";

export const metadata: Metadata = {
  title: "Reports | TITANOS",
  description: "View and download the security report for each of your verified domains.",
  alternates: { canonical: "https://titanos.tech/app/reports" },
  robots: { index: false, follow: false },
};
export default function ReportsPage() { return <ReportsClient />; }
