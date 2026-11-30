import type { Metadata } from "next";
import ResetClient from "./client";

export const metadata: Metadata = {
  title: "Choose a new password | TITANOS",
  description: "Choose a new TITANOS password.",
  alternates: { canonical: "https://titanos.tech/app/reset" },
  robots: { index: false, follow: false },
};
export default function ResetPage() { return <ResetClient />; }
