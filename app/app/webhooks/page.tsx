import type { Metadata } from "next";
import WebhooksClient from "./client";

export const metadata: Metadata = {
  title: "Webhooks | TITANOS",
  description: "Send signed events from TITANOS to any tool that can receive an HTTPS request, and see every delivery.",
  alternates: { canonical: "https://titanos.tech/app/webhooks" },
  robots: { index: false, follow: false },
};
export default function WebhooksPage() { return <WebhooksClient />; }
