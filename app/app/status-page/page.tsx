import type { Metadata } from "next";
import StatusPageClient from "./client";

export const metadata: Metadata = {
  title: "Public status page | TITANOS",
  description: "Switch on a public page for one of your domains. It shows the domain, your Business Level, the last scan date and the grade, and nothing else.",
  alternates: { canonical: "https://titanos.tech/app/status-page" },
  robots: { index: false, follow: false },
};
export default function StatusPageSettingsPage() { return <StatusPageClient />; }
