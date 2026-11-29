import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import Inline from "@/components/guides/Inline";
import { article, breadcrumbs, faqPage } from "@/lib/jsonld";
import { PRIVACY_CARE } from "@/lib/privacyCare";
import { getFamily } from "@/lib/seo2/families";
import { anchor, entriesOf, entryPath, routeLabel } from "@/lib/seo2/registry";
import type { Seo2Entry, Seo2FamilyKey } from "@/lib/seo2/types";
import "@/components/home-redesign/home-redesign.css";
import "@/app/automation/automation.css";
import "@/components/seo2/seo2.css";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
export function longDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

/** Server component for one seo2 entry. No client JS: details/summary carries the FAQ. */
export default function Seo2Page({ family, entry: e }: { family: Seo2FamilyKey; entry: Seo2Entry }) {
  const fam = getFamily(family);
  const path = entryPath(family, e.slug);
  const crumbs = [
    { name: "Home", path: "/" },
    ...(fam.parentCrumb ? [fam.parentCrumb] : []),
    { name: fam.name, path: fam.base },
    { name: e.label, path },
  ];
  const sibs = entriesOf(family).filter((x) => x.slug !== e.slug).slice(0, 3);
  const related = [...new Set(e.related)];
  return (
    <main className="tp" lang="en-AU">
      <JsonLd data={article({ path, headline: e.h1, description: e.metaDescription, datePublished: e.published ?? e.updated, dateModified: e.updated })} />
      <JsonLd data={breadcrumbs(crumbs)} />
      <JsonLd data={faqPage(e.faqs)} />
      <div className="tp-wrap">
        <nav className="tp-crumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link> / {fam.parentCrumb ? <><Link href={fam.parentCrumb.path}>{fam.parentCrumb.name}</Link> / </> : null}
          <Link href={fam.base}>{fam.name}</Link> / <span aria-current="page">{e.label}</span>
        </nav>
        <header>
          <p className="tp-eyebrow">{fam.eyebrow}</p>
          <h1>{e.h1}</h1>
          <p className="tp-lede"><Inline text={e.intro[0]} /></p>
          <p className="tp-by">By <Link href="/about">Kyle Deligny</Link>, Titanos, Brisbane. Last reviewed {longDate(e.updated)}. General information, not legal advice.</p>
        </header>

        {e.intro.length > 1 ? (
          <section className="tp-sec" aria-label="Introduction">
            {e.intro.slice(1).map((p) => <p key={p}><Inline text={p} /></p>)}
          </section>
        ) : null}

        {e.sections.length > 1 ? (
          <nav className="s2-toc" aria-label="On this page">
            <h2>On this page</h2>
            <ol>
              {e.sections.map((s) => <li key={s.h2}><a href={`#${anchor(s.h2)}`}>{s.h2}</a></li>)}
              <li><a href="#checklist">{e.checklistHeading ?? "Checklist"}</a></li>
              <li><a href="#faq">Questions people ask</a></li>
              <li><a href="#sources">Sources</a></li>
            </ol>
          </nav>
        ) : null}

        {e.sections.map((s) => (
          <section className="tp-sec" id={anchor(s.h2)} key={s.h2}>
            <h2>{s.h2}</h2>
            {s.body.map((p) => <p key={p}><Inline text={p} /></p>)}
            {s.table ? (
              <div className="s2-table" role="region" aria-label={s.table.caption} tabIndex={0}>
                <table>
                  <caption>{s.table.caption}</caption>
                  <thead><tr>{s.table.head.map((h) => <th scope="col" key={h}>{h}</th>)}</tr></thead>
                  <tbody>{s.table.rows.map((r) => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th scope="row" key={i}>{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody>
                </table>
              </div>
            ) : null}
            {s.bullets?.length ? <ul>{s.bullets.map((b) => <li key={b}><Inline text={b} /></li>)}</ul> : null}
          </section>
        ))}

        <section className="tp-sec" id="checklist">
          <h2>{e.checklistHeading ?? "Checklist"}</h2>
          <ol>{e.checklist.map((c) => <li key={c}><Inline text={c} /></li>)}</ol>
        </section>

        <section className="tp-sec" id="faq">
          <h2>Questions people ask</h2>
          {e.faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p><Inline text={f.a} /></p></details>)}
        </section>

        <section className="tp-cta" aria-label="Next steps">
          <h2>Where to from here</h2>
          <p>The free privacy policy audit reads your published privacy policy against the Australian Privacy Principles and tells you what is missing. Privacy Care keeps your policy and your shopper data practices current for AU${PRIVACY_CARE.bundle} a month, with a {PRIVACY_CARE.minMonths}-month minimum. Would it be okay if we showed you what the audit finds? A no is welcome.</p>
          <div>
            <Link className="pe-btn pe-btn--gold pe-btn--lg" href="/free-audit">Get the free audit</Link>
            <Link className="pe-btn pe-btn--dark pe-btn--lg" href="/privacy-care">See Privacy Care</Link>
            <Link className="pe-btn pe-btn--dark pe-btn--lg" href="/book">Book a call</Link>
          </div>
        </section>

        <section className="tp-sec" id="related">
          <h2>Related pages</h2>
          <div className="tp-links">
            {related.map((r) => <Link key={r} href={r}>{routeLabel(r)}</Link>)}
            <Link href={fam.base}>All: {fam.name}</Link>
            {sibs.map((s) => <Link key={s.slug} href={entryPath(family, s.slug)}>{s.label}</Link>)}
          </div>
        </section>

        <section className="tp-sec s2-sources" id="sources">
          <h2>Sources</h2>
          <ol>{e.sources.map((s) => <li key={s.url}><a href={s.url} rel="noopener noreferrer">{s.label}</a></li>)}</ol>
          <p className="s2-legal">General information, not legal advice. Laws and guidance change: check the linked primary sources and ask a qualified adviser about your own situation. Written by Kyle Deligny with AI assistance, last reviewed {longDate(e.updated)}. How we write and check: <Link href="/editorial-policy">editorial policy</Link>.</p>
        </section>
      </div>
    </main>
  );
}
