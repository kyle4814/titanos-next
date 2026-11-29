import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Seo2Page from "@/components/seo2/Seo2Page";
import { withSeo } from "@/lib/seo";
import { entriesOf, entryPath, getEntry } from "@/lib/seo2/registry";
import { entryMetadata } from "@/lib/seo2/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return entriesOf("privacy-law").map((e) => ({ state: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ state: string }> }): Promise<Metadata> {
  const { state } = await params;
  if (!getEntry("privacy-law", state)) return {};
  return withSeo(entryPath("privacy-law", state), entryMetadata("privacy-law", state));
}

export default async function Page({ params }: { params: Promise<{ state: string }> }) {
  const { state } = await params;
  const entry = getEntry("privacy-law", state);
  if (!entry) notFound();
  return <Seo2Page family="privacy-law" entry={entry} />;
}
