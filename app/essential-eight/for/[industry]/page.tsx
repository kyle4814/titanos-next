import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Seo2Page from "@/components/seo2/Seo2Page";
import { withSeo } from "@/lib/seo";
import { entriesOf, entryPath, getEntry } from "@/lib/seo2/registry";
import { entryMetadata } from "@/lib/seo2/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return entriesOf("essential-eight-for").map((e) => ({ industry: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string }> }): Promise<Metadata> {
  const { industry } = await params;
  if (!getEntry("essential-eight-for", industry)) return {};
  return withSeo(entryPath("essential-eight-for", industry), entryMetadata("essential-eight-for", industry));
}

export default async function Page({ params }: { params: Promise<{ industry: string }> }) {
  const { industry } = await params;
  const entry = getEntry("essential-eight-for", industry);
  if (!entry) notFound();
  return <Seo2Page family="essential-eight-for" entry={entry} />;
}
