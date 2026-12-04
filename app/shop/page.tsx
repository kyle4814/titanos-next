import type { Metadata } from "next";
import { withSeo } from "@/lib/seo";
import SectionReveal from "@/components/SectionReveal";
import SectionHeading from "@/components/SectionHeading";
import PageHero from "@/components/PageHero";
import AnimatedButton from "@/components/AnimatedButton";
import OfferTile from "@/components/offers/OfferTile";
import { shopReader } from "@/lib/shop/reader";
import { SHOP } from "@/lib/shop";
import { buildSections } from "@/lib/shop/sections";
import ShopJump from "@/components/ShopJump";
import "./shop.css";
import { formatAUD, formatMonthly } from "@/lib/pricing";
import type { GradedShelf } from "@/lib/shop/types";

const TITLE = "Shop: Ready to Buy, Checked Before You See It | TITANOS";
const DESC = "Every item in the shop is checked before it appears. Prices in AUD, no GST charged. Not on a shelf? Ask and we quote.";

export const metadata: Metadata = withSeo("/shop", {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://titanos.tech/shop" },
  openGraph: { title: TITLE, description: DESC, type: "website", url: "https://titanos.tech/shop" },
  robots: { index: true, follow: true },
});

function price(s: GradedShelf): string {
  if (s.priceAud === null || s.cadence === "quote" || s.cadence === "none") return "Quote before you pay";
  if (s.priceAud === 0) return "Free";
  return s.cadence === "month" ? formatMonthly(s.priceAud) : s.cadence === "per-seat-month" ? `${formatAUD(s.priceAud)}/seat/mo` : `${formatAUD(s.priceAud)} one-off`;
}

const PILL: Record<string, string> = { BUYABLE: "Available now", FREE_STEP: "Free first step open", QUOTE: "Instant quote", SOON: "Enquire" };

export default function Shop() {
  // Usable now (reader) plus real, graded copy that is not buyable yet (listed as Enquire). A withdrawn shelf is never listed, and a bad retractions file lists nothing.
  const live = shopReader.listShelves();
  const liveIds = new Set(live.map((s) => s.id));
  const enquire = shopReader.retractionError ? [] : SHOP.enquire.filter((s) => !liveIds.has(s.id) && !shopReader.getWithdrawn(s.slug));
  const shelves = [...live, ...enquire];
  const sections = buildSections(shelves);
  return (
    <>
      <PageHero
        badge="TITANOS · SHOP"
        title="Checked before you see it."
        tagline={`${shelves.length} items in ${sections.length} sections, each one passed a check before it was listed.`}
        sub="Prices are in AUD and no GST is charged. Items marked Enquire are not on sale online yet: ask and we quote. Nothing is touched without your say, nobody is replaced, and your IT provider stays in charge."
      >
        <AnimatedButton href="/scan#request">START WITH THE FREE CHECK →</AnimatedButton>
      </PageHero>
      <ShopJump items={sections.map((x) => ({ id: x.id, label: x.title, count: x.shelves.length }))} />
      <div className="shop-secs" data-shop-count={shelves.length}>
        {sections.map((x, i) => (
          <details key={x.id} id={x.id} className="shop-sec" open={i === 0}>
            <summary>
              <span>
                <h2 className="shop-sec__title">{x.title}</h2>
                <p className="shop-sec__lead">{x.lead}</p>
              </span>
              <span className="shop-sec__count">{x.shelves.length} {x.shelves.length === 1 ? "item" : "items"}</span>
            </summary>
            <div className="shop-sec__body">
              <div className="ox-grid">
                {x.shelves.map((s) => (
                  <OfferTile key={s.id} href={s.href} name={s.name} pill={PILL[s.availability] ?? "Available"} body={s.bluf} price={price(s)} open={s.availability !== "SOON"} feature={s.availability === "BUYABLE"} />
                ))}
              </div>
            </div>
          </details>
        ))}
      </div>
      <SectionReveal>
        <SectionHeading title="Not on a shelf?" lead="Tell us what you need. If it is not listed we build it, check it, and send you a quote." />
        <div style={{ display: "flex", justifyContent: "center" }}>
          <AnimatedButton href="/contact">ASK FOR A QUOTE →</AnimatedButton>
        </div>
      </SectionReveal>
    </>
  );
}
