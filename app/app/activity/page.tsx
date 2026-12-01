import type { Metadata } from "next";
import ActivityClient from "./client";

export const metadata: Metadata = {
  title: "Activity | TITANOS",
  description: "Scans, fixes, undos, proofs and returned faults across your verified domains, newest first.",
  alternates: { canonical: "https://titanos.tech/app/activity" },
  robots: { index: false, follow: false },
};
export default function ActivityPage() { return <ActivityClient />; }
