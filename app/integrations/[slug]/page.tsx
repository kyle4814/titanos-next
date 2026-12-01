import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { withSeo, SITE } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, ORG_ID } from "@/lib/jsonld";
import { ByLine, Crumbs } from "@/components/integrations/GuideView";
import "@/components/home-redesign/home-redesign.css";
import "@/components/integrations/integrations.css";
import { CATALOGUE_REVIEWED, DIRECTORY_PAGE_SLUGS, STATUS_LABEL, STATUS_NOTE, entryPath, getEntry } from "@/lib/integrations";

// The five trade guides (fergus, jobber, servicem8, simpro, tradify) keep their own static pages and are not generated here.
export const dynamicParams = false;

export function generateStaticParams() {
  return DIRECTORY_PAGE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const e = getEntry(slug);
  if (!e) return {};
  const path = entryPath(e.slug);
  return withSeo(path, {
    title: e.title,
    description: e.description,
    alternates: { canonical: `${SITE}${path}` },
    robots: { index: true, follow: true },
  });
}

export default async function IntegrationPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const e = getEntry(slug);
  if (!e || !DIRECTORY_PAGE_SLUGS.includes(slug)) notFound();
  const path = entryPath(e.slug);
  const trail = [
    { name: "Home", path: "/" },
    { name: "Integrations", path: "/integrations" },
    { name: e.name, path },
  ];
  const isVia = e.status.startsWith("VIA_");
  const related = e.related.map((s) => getEntry(s)).filter((x): x is NonNullable<typeof x> => !!x);
  const also = e.alsoSlugs.map((s) => getEntry(s)).filter((x): x is NonNullable<typeof x> => !!x);
  // JSON-LD describes only what is on the page. No ratings, no offers, no claim that the tool is endorsed.
  const app = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `${e.name} integration for TITANOS`,
    url: `${SITE}${path}`,
    applicationCategory: "SecurityApplication",
    operatingSystem: "Web",
    description: e.description,
    dateModified: CATALOGUE_REVIEWED,
    provider: { "@id": ORG_ID },
    ...(e.docsUrl ? { softwareHelp: { "@type": "CreativeWork", url: e.docsUrl } } : {}),
  };
  return (
    <main>
      <JsonLd data={app} />
      <JsonLd data={breadcrumbs(trail)} />
      <div className="ig-page">
        <div className="ig-wrap">
          <Crumbs trail={trail} />
          <h1>{e.name} and TITANOS</h1>
          <ByLine />
          <p>{e.summary}</p>
          <span className={`ig-badge ig-badge--${e.status === "LIVE" ? "live" : e.status === "PLANNED" ? "planned" : "via"}`}>{STATUS_LABEL[e.status]}</span>
          <div className="ig-banner" style={{ marginTop: 14 }}>
            <strong>Status: {STATUS_LABEL[e.status]}.</strong> {STATUS_NOTE[e.status]}
            {e.status === "LIVE" && e.liveNote ? <> {e.liveNote}</> : null}
          </div>

          {e.status === "LIVE" && e.liveHref ? (
            <p>
              <Link className="pe-btn pe-btn--gold" href={e.liveHref}>Open it now</Link>
            </p>
          ) : null}
          {e.guideHref && e.status !== "LIVE" ? (
            <p>
              A guided DNS setup page for this provider works today: <Link href={e.guideHref}>see the exact records to paste</Link>. It is a guide. TITANOS does not change your DNS for you.
            </p>
          ) : null}

          <h2>What it does with TITANOS</h2>
          <p>{e.summary}</p>
          <dl className="ig-dl">
            <dt>Category</dt>
            <dd>{e.group}</dd>
            <dt>Direction</dt>
            <dd>{e.direction === "push" ? "TITANOS to the tool" : e.direction === "pull" ? "Into TITANOS" : "Both ways"}</dd>
            <dt>Region</dt>
            <dd>{e.region}</dd>
            <dt>Status</dt>
            <dd>{STATUS_LABEL[e.status]}</dd>
          </dl>

          <h2>How it connects</h2>
          <p>{e.how}</p>
          {isVia ? <p>This is not a built connector. It uses the generic layer, which is not live yet.</p> : null}
          {also.length ? (
            <p>
              Sign-in with {e.name} can use <Link href={entryPath(also[0].slug)}>{also[0].name}</Link>, which works today for any OpenID Connect provider. We have not tested it with {e.name} itself.
            </p>
          ) : null}

          <h2>{e.status === "LIVE" ? "Setup steps" : e.status === "PLANNED" ? "What to do meanwhile" : "Setup steps for the generic route"}</h2>
          <ol className="ig-steps">
            {e.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>

          <h2>Docs</h2>
          {e.docsUrl ? (
            <p>
              <a href={e.docsUrl} rel="noopener noreferrer" target="_blank">{e.name} developer documentation</a>. This is the tool&apos;s own page. TITANOS is not affiliated with it and it does not endorse us.
            </p>
          ) : (
            <p>We could not confirm a public developer page for {e.name}. We do not guess a link.</p>
          )}
          <p>
            For the generic route, see the <Link href="/integrations#developers">developer docs section</Link>.
          </p>

          {related.length ? (
            <>
              <h2>Related tools</h2>
              <ul className="ig-rel">
                {related.map((r) => (
                  <li key={r.slug}>
                    <Link href={entryPath(r.slug)}>{r.name}</Link>
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          <h2>Not the tool you use?</h2>
          <p>
            <Link href="/integrations#request">Ask for it</Link> or <Link href="/integrations#directory">search the whole directory</Link>.
          </p>
        </div>
      </div>
    </main>
  );
}
