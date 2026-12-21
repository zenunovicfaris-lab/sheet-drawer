import type { Metadata } from "next";
import { Json, Thumb, Top } from "@/components/bits";
import { Ad } from "@/components/ads";
import { Facts } from "@/components/facts";
import { PAGES } from "@/lib/catalog";
import { GUIDES, guidePath, isLive } from "@/lib/guides";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => GUIDES.map(({ slug }) => ({ slug }));
const get = async ({ params }: Props) => { const { slug } = await params; return GUIDES.find((g) => g.slug === slug)!; };
const long = (d: string) => new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

export async function generateMetadata(props: Props): Promise<Metadata> {
  const g = await get(props);
  return { title: g.title, description: g.desc, alternates: { canonical: guidePath(g) }, openGraph: { title: g.h1, description: g.lead, url: guidePath(g), type: "article" }, ...(isLive(g) ? {} : { robots: { index: false, follow: true } }) };
}

export default async function GuidePage(props: Props) {
  const g = await get(props), sheets = g.sheets.map((s) => PAGES.find((p) => p.slug === s)).filter((p) => !!p);
  return (
    <>
      <Top />
      <main id="main">
        <div className="pad"><div className="wrap head">
          <nav className="crumb" aria-label="Breadcrumb"><a href="/guides">Guides</a></nav>
          <h1>{g.h1}</h1>
          <p>{g.lead}</p>
          {isLive(g) && <p className="by">Checked by <a href={SITE.owner.profile} rel="noopener">{SITE.owner.person}</a>, {long(g.approved!)}</p>}
        </div></div>

        {sheets.length > 0 && <section className="wrap"><div className="more">
          <h2>Sheets to print</h2>
          <div className="six">{sheets.map((p) => <Thumb key={p.slug} page={p} />)}</div>
        </div></section>}

        <Facts blocks={g.body} read />

        {g.take && <aside className="wrap"><div className="take"><h2>A note from {SITE.owner.person.split(" ")[0]}</h2><p>{g.take}</p></div></aside>}

        <Ad unit="list" />

        {g.sources && <section className="wrap facts"><section><h2>Sources</h2><ul>{g.sources.map(([name, url]) => <li key={url}><a href={url}>{name}</a></li>)}</ul></section></section>}
      </main>
      <Json data={{
        "@context": "https://schema.org", "@type": "Article", "@id": `${SITE.url}${guidePath(g)}#article`, headline: g.h1, description: g.desc, url: SITE.url + guidePath(g), inLanguage: "en-US",
        datePublished: isLive(g) ? g.approved : g.written, dateModified: isLive(g) ? g.approved : g.written, author: { "@id": `${SITE.url}/#org` }, publisher: { "@id": `${SITE.url}/#org` }, isPartOf: { "@id": `${SITE.url}/#site` },
        ...(isLive(g) ? { editor: { "@type": "Person", name: SITE.owner.person, url: `${SITE.url}/about`, sameAs: [SITE.owner.profile] } } : {}),
        ...(g.sources ? { citation: g.sources.map(([name, url]) => ({ "@type": "CreativeWork", name, url })) } : {}),
        mentions: sheets.map((p) => ({ "@type": "CreativeWork", name: p.h1, url: `${SITE.url}/${p.cat}/${p.slug}` })),
      }} />
      <Json data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", ""], ["Guides", "/guides"], [g.h1, guidePath(g)]].map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + u })) }} />
    </>
  );
}
