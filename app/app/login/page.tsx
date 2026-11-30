import type { Metadata } from "next";
import LoginClient from "./client";

export const metadata: Metadata = {
  title: "Log in | TITANOS",
  description: "Log in to your TITANOS account with your email and password, or an emailed login link.",
  alternates: { canonical: "https://titanos.tech/app/login" },
  robots: { index: false, follow: false },
};
export default function LoginPage() { return <LoginClient />; }
