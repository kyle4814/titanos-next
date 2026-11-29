import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Seo2Page from "@/components/seo2/Seo2Page";
import { withSeo } from "@/lib/seo";
import { entriesOf, entryPath, getEntry } from "@/lib/seo2/registry";
import { entryMetadata } from "@/lib/seo2/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return entriesOf("questions").map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  if (!getEntry("questions", slug)) return {};
  return withSeo(entryPath("questions", slug), entryMetadata("questions", slug));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getEntry("questions", slug);
  if (!entry) notFound();
  return <Seo2Page family="questions" entry={entry} />;
}
