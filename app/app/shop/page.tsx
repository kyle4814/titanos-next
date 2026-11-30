import type { Metadata } from "next";
import ShopClient from "./client";

export const metadata: Metadata = {
  title: "Shop | TITANOS",
  description: "Add protection, AI partners and leads to your account.",
  alternates: { canonical: "https://titanos.tech/app/shop" },
  robots: { index: false, follow: false },
};
export default function ShopPage() { return <ShopClient />; }
