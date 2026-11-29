// Base metadata for the seven route families and their hubs. The route files wrap it in withSeo(path, ...), which adds the og card, Twitter tags and en_AU.
import type { Metadata } from "next";
import { SITE } from "@/lib/seo";
import { getFamily } from "@/lib/seo2/families";
import { entryPath, getEntry } from "@/lib/seo2/registry";
import type { Seo2FamilyKey } from "@/lib/seo2/types";

export function entryMetadata(key: Seo2FamilyKey, slug: string): Metadata {
  const e = getEntry(key, slug);
  if (!e) return {};
  const path = entryPath(key, slug);
  return {
    title: e.title,
    description: e.metaDescription,
    alternates: { canonical: `${SITE}${path}` },
    openGraph: { title: e.title, description: e.metaDescription, type: "article", url: `${SITE}${path}`, publishedTime: e.published ?? e.updated, modifiedTime: e.updated },
    robots: { index: true, follow: true },
  };
}

export function hubMetadata(key: Seo2FamilyKey): Metadata {
  const f = getFamily(key);
  return {
    title: f.hub.title,
    description: f.hub.metaDescription,
    alternates: { canonical: `${SITE}${f.base}` },
    openGraph: { title: f.hub.title, description: f.hub.metaDescription, type: "website", url: `${SITE}${f.base}` },
    robots: { index: true, follow: true },
  };
}
