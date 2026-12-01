import type { Metadata } from "next";
import Seo2Hub from "@/components/seo2/Seo2Hub";
import { withSeo } from "@/lib/seo";
import { getFamily } from "@/lib/seo2/families";
import { hubMetadata } from "@/lib/seo2/meta";

export const metadata: Metadata = withSeo(getFamily("essential-eight-controls").base, hubMetadata("essential-eight-controls"));

export default function Page() {
  return <Seo2Hub family="essential-eight-controls" />;
}
