import type { Metadata } from "next";
import ConnectClient from "./client";

export const metadata: Metadata = {
  title: "Connectors | TITANOS",
  description: "See which of your tools TITANOS is connected to, and ask for the ones you use.",
  alternates: { canonical: "https://titanos.tech/app/connect" },
  robots: { index: false, follow: false },
};
export default function ConnectPage() { return <ConnectClient />; }
