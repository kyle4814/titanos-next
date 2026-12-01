import type { Metadata } from "next";
import ChangelogClient from "./client";

export const metadata: Metadata = {
  title: "What is new | TITANOS",
  description: "A dated list of what has changed in your TITANOS app.",
  alternates: { canonical: "https://titanos.tech/app/changelog" },
  robots: { index: false, follow: false },
};
export default function ChangelogPage() { return <ChangelogClient />; }
