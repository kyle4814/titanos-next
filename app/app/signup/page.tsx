import type { Metadata } from "next";
import SignupClient from "./client";

export const metadata: Metadata = {
  title: "Create your account | TITANOS",
  description: "Create your TITANOS account with an email and password.",
  alternates: { canonical: "https://titanos.tech/app/signup" },
  robots: { index: false, follow: false },
};
export default function SignupPage() { return <SignupClient />; }
