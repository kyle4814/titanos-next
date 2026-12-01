import type { Metadata } from "next";
import ClientsClient from "./client";

export const metadata: Metadata = {
  title: "Your clients | TITANOS",
  description: "Group the domains you manage under client names and see each client's Business Level, open quests and returned faults in one place.",
  alternates: { canonical: "https://titanos.tech/app/clients" },
  robots: { index: false, follow: false },
};
export default function ClientsPage() { return <ClientsClient />; }
