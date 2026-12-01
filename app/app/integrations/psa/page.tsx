import type { Metadata } from "next";
import PsaClient from "./client";

export const metadata: Metadata = {
  title: "PSA tickets | TITANOS",
  description: "Send TITANOS findings to ConnectWise Manage, Autotask PSA or HaloPSA as tickets, and close them when the fix is proven.",
  alternates: { canonical: "https://titanos.tech/app/integrations/psa" },
  robots: { index: false, follow: false },
};
export default function PsaPage() { return <PsaClient />; }
