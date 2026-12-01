import type { Metadata } from "next";
import KeyUsageClient from "./client";

export const metadata: Metadata = {
  title: "Key usage | TITANOS",
  description: "See how many calls each API key made, the credits it spent and how close it is to its limits.",
  alternates: { canonical: "https://titanos.tech/app/key-usage" },
  robots: { index: false, follow: false },
};
export default function KeyUsagePage() { return <KeyUsageClient />; }
