import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Seo2Page from "@/components/seo2/Seo2Page";
import { withSeo } from "@/lib/seo";
import { entriesOf, entryPath, getEntry } from "@/lib/seo2/registry";
import { entryMetadata } from "@/lib/seo2/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return entriesOf("cyber-insurance").map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!getEntry("cyber-insurance", slug)) return {};
  return withSeo(entryPath("cyber-insurance", slug), entryMetadata("cyber-insurance", slug));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntry("cyber-insurance", slug);
  if (!entry) notFound();
  return <Seo2Page family="cyber-insurance" entry={entry} />;
}
