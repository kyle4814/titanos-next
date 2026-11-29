import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Link from "next/link";

// Kept so old links still land somewhere sensible. New bookings confirm on /book itself.
export const metadata: Metadata = withSeo("/book/confirmed", {
  title: "Your call is booked | TITANOS",
  description: "Confirmation of your booked call with Kyle.",
  robots: { index: false, follow: false },
});

export default function BookConfirmedPage() {
  return (
    <>
      <PageHero badge="BOOKED" title="Your call is booked." />
      <div className="g4"><div className="g4-book">
        <p className="pe-card pe-card--pad">Kyle will call you at the time you picked. Need to change it? <Link href="/book">Pick another time</Link>.</p>
      </div></div>
    </>
  );
}
