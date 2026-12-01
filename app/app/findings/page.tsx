import type { Metadata } from "next";
import FindingsClient from "./client";

export const metadata: Metadata = {
  title: "Findings | TITANOS",
  description: "Every finding across your domains, with its state and one next step.",
  alternates: { canonical: "https://titanos.tech/app/findings" },
  robots: { index: false, follow: false },
};
export default function FindingsPage() { return <FindingsClient />; }
