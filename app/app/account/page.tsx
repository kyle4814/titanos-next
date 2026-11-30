import type { Metadata } from "next";
import AccountClient from "./client";

export const metadata: Metadata = {
  title: "Account | TITANOS",
  description: "Your account: API keys, partner and referral links.",
  alternates: { canonical: "https://titanos.tech/app/account" },
  robots: { index: false, follow: false },
};
export default function AccountPage() { return <AccountClient />; }
