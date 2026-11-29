import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Seo2Page from "@/components/seo2/Seo2Page";
import { withSeo } from "@/lib/seo";
import { entriesOf, entryPath, getEntry } from "@/lib/seo2/registry";
import { entryMetadata } from "@/lib/seo2/meta";

export const dynamicParams = false;

export function generateStaticParams() {
  return entriesOf("privacy-act-for").map((e) => ({ industry: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ industry: string }> }): Promise<Metadata> {
  const { industry } = await params;
  if (!getEntry("privacy-act-for", industry)) return {};
  return withSeo(entryPath("privacy-act-for", industry), entryMetadata("privacy-act-for", industry));
}

export default async function Page({ params }: { params: Promise<{ industry: string }> }) {
  const { industry } = await params;
  const entry = getEntry("privacy-act-for", industry);
  if (!entry) notFound();
  return <Seo2Page family="privacy-act-for" entry={entry} />;
}
