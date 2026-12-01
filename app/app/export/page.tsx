import type { Metadata } from "next";
import ExportClient from "./client";

export const metadata: Metadata = {
  title: "Export findings | TITANOS",
  description: "Download your findings as a CSV file or print them to PDF.",
  alternates: { canonical: "https://titanos.tech/app/export" },
  robots: { index: false, follow: false },
};
export default function ExportPage() { return <ExportClient />; }
