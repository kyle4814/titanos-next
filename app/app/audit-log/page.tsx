import type { Metadata } from "next";
import AuditClient from "./client";

export const metadata: Metadata = {
  title: "Account activity | TITANOS",
  description: "A read-only list of changes on your account, built from records we already keep.",
  alternates: { canonical: "https://titanos.tech/app/audit-log" },
  robots: { index: false, follow: false },
};
export default function AuditLogPage() { return <AuditClient />; }
