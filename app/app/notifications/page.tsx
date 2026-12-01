import type { Metadata } from "next";
import NotificationsClient from "./client";

export const metadata: Metadata = {
  title: "Notifications | TITANOS",
  description: "Choose which notices you want by email or in the app.",
  alternates: { canonical: "https://titanos.tech/app/notifications" },
  robots: { index: false, follow: false },
};
export default function NotificationsPage() { return <NotificationsClient />; }
