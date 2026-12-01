import type { Metadata } from "next";
import LevelHistoryClient from "./client";

export const metadata: Metadata = {
  title: "Level history | TITANOS",
  description: "How your Business Level has moved over time, one reading a day.",
  alternates: { canonical: "https://titanos.tech/app/level-history" },
  robots: { index: false, follow: false },
};
export default function LevelHistoryPage() { return <LevelHistoryClient />; }
