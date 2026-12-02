import type { Metadata } from "next";
import ProBoardClient from "./client";

export const metadata: Metadata = {
  title: "Pro job board | TITANOS",
  description: "Read only view of open hand-raised jobs, your rank and your payouts.",
  alternates: { canonical: "https://titanos.tech/app/pro-board" },
  robots: { index: false, follow: false },
};
export default function ProBoardPage() { return <ProBoardClient />; }
