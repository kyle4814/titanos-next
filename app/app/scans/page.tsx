import type { Metadata } from "next";
import ScansClient from "./client";

export const metadata: Metadata = {
  title: "Scan history | TITANOS",
  description: "Every scan of your domain, newest first, with each grade change.",
  alternates: { canonical: "https://titanos.tech/app/scans" },
  robots: { index: false, follow: false },
};
export default function ScansPage() { return <ScansClient />; }
