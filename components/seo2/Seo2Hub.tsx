import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Inline from "@/components/guides/Inline";
import { breadcrumbs } from "@/lib/jsonld";
import { getFamily } from "@/lib/seo2/families";
import { entriesOf, entryPath } from "@/lib/seo2/registry";
import { longDate } from "@/components/seo2/Seo2Page";
import type { Seo2FamilyKey } from "@/lib/seo2/types";
import "@/components/home-redesign/home-redesign.css";
import "@/app/automation/automation.css";
import "@/components/seo2/seo2.css";

/** Server component for a family hub: lists every entry in the registry, so a new manifest line adds a card. */
export default function Seo2Hub({ family }: { family: Seo2FamilyKey }) {
  const fam = getFamily(family);
  const entries = entriesOf(family);
  const crumbs = [{ name: "Home", path: "/" }, ...(fam.parentCrumb ? [fam.parentCrumb] : []), { name: fam.name, path: fam.base }];
  return (
    <main className="tp" lang="en-AU">
      <JsonLd data={breadcrumbs(crumbs)} />
      <div className="tp-wrap">
        <nav className="tp-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / {fam.parentCrumb ? <><Link href={fam.parentCrumb.path}>{fam.parentCrumb.name}</Link> / </> : null}<span aria-current="page">{fam.name}</span>
        </nav>
        <header>
          <p className="tp-eyebrow">{fam.eyebrow}</p>
          <h1>{fam.hub.h1}</h1>
          <p className="tp-lede">{fam.hub.intro[0]}</p>
          <p className="tp-by">By <Link href="/about">Kyle Deligny</Link>, Titanos, Brisbane. General information, not legal advice.</p>
        </header>
        {fam.hub.intro.slice(1).map((p) => <section className="tp-sec" key={p}><p><Inline text={p} /></p></section>)}
        <div className="tp-hub s2-cards">
          {entries.map((e) => (
            <Link key={e.slug} href={entryPath(family, e.slug)}>
              <span>{fam.eyebrow}</span>
              <h2>{e.label}</h2>
              <p>{e.metaDescription}</p>
              <span className="s2-date">Last reviewed {longDate(e.updated)}</span>
            </Link>
          ))}
        </div>
        <section className="tp-cta">
          <h2>Not sure where you fit?</h2>
          <p>The free privacy policy audit reads your published policy against the Australian Privacy Principles and tells you what is missing. Would it be okay if we showed you? A no is welcome.</p>
          <div>
            <Link className="pe-btn pe-btn--gold pe-btn--lg" href="/free-audit">Get the free audit</Link>
            <Link className="pe-btn pe-btn--dark pe-btn--lg" href="/privacy-care">See Privacy Care</Link>
            <Link className="pe-btn pe-btn--dark pe-btn--lg" href="/book">Book a call</Link>
          </div>
        </section>
      </div>
    </main>
  );
}
