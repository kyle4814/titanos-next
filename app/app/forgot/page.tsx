import type { Metadata } from "next";
import ForgotClient from "./client";

export const metadata: Metadata = {
  title: "Reset your password | TITANOS",
  description: "Request a TITANOS password reset link.",
  alternates: { canonical: "https://titanos.tech/app/forgot" },
  robots: { index: false, follow: false },
};
export default function ForgotPage() { return <ForgotClient />; }
