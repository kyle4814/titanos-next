import type { Metadata } from "next";
import ScheduleClient from "./client";

export const metadata: Metadata = {
  title: "Re-scan schedule | TITANOS",
  description: "Choose how often each verified domain is planned for a re-scan: off, daily on the monitor plan, or weekly.",
  alternates: { canonical: "https://titanos.tech/app/schedule" },
  robots: { index: false, follow: false },
};
export default function SchedulePage() { return <ScheduleClient />; }
