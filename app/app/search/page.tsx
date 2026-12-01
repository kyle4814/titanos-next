import type { Metadata } from "next";
import SearchClient from "./client";

export const metadata: Metadata = {
  title: "Search | TITANOS",
  description: "Search your findings, quests, domains and hire requests.",
  alternates: { canonical: "https://titanos.tech/app/search" },
  robots: { index: false, follow: false },
};
export default function SearchPage() { return <SearchClient />; }
