import type { Metadata } from "next";
import Seo2Hub from "@/components/seo2/Seo2Hub";
import { withSeo } from "@/lib/seo";
import { getFamily } from "@/lib/seo2/families";
import { hubMetadata } from "@/lib/seo2/meta";

export const metadata: Metadata = withSeo(getFamily("privacy-act-for").base, hubMetadata("privacy-act-for"));

export default function Page() {
  return <Seo2Hub family="privacy-act-for" />;
}
