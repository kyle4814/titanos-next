import type { Metadata } from "next";
import LoginClient from "./client";

export const metadata: Metadata = {
  title: "Log in or create your account | TITANOS",
  description: "Log in or create your TITANOS account with an emailed link. No password.",
  alternates: { canonical: "https://titanos.tech/app/login" },
  robots: { index: false, follow: false },
};
export default function LoginPage() { return <LoginClient />; }
