import type { Metadata } from "next";
import NotificationsClient from "./client";

export const metadata: Metadata = {
  title: "Notifications | TITANOS",
  description: "Send TITANOS security alerts to Slack, Microsoft Teams, Discord, Telegram or email, with your own routing and quiet hours.",
  alternates: { canonical: "https://titanos.tech/app/notifications" },
  robots: { index: false, follow: false },
};
export default function NotificationsPage() { return <NotificationsClient />; }
