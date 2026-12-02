import type { Metadata } from "next";
import QuestsClient from "./client";

export const metadata: Metadata = {
  title: "Quests | TITANOS",
  description: "The next steps for your domain, with the experience points each one earns once a re-scan proves it.",
  alternates: { canonical: "https://titanos.tech/app/quests" },
  robots: { index: false, follow: false },
};
export default function QuestsPage() { return <QuestsClient />; }
