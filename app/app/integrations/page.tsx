import type { Metadata } from "next";
import ConsoleClient from "./client";

export const metadata: Metadata = {
  title: "Integrations | TITANOS",
  description: "See every integration connected to your TITANOS account, whether it is working, the last delivery and any errors.",
  alternates: { canonical: "https://titanos.tech/app/integrations" },
  robots: { index: false, follow: false },
};
export default function IntegrationsConsolePage() { return <ConsoleClient />; }
