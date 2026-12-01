import type { Metadata } from "next";
import TeamClient from "./client";

export const metadata: Metadata = {
  title: "Team | TITANOS",
  description: "Record who is on your team and their role. Roles are recorded and not yet enforced on other pages.",
  alternates: { canonical: "https://titanos.tech/app/team" },
  robots: { index: false, follow: false },
};
export default function TeamPage() { return <TeamClient />; }
