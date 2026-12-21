import type { Metadata } from "next";
import { Json, Pic, Thumb, Top } from "@/components/bits";
import { Ad } from "@/components/ads";
import { Facts } from "@/components/facts";
import { Maker } from "@/components/maker";
import { renderKind } from "@/lib/kinds";
import { mapFor } from "@/lib/maps-load";
import { CATS, PAGES, fileOf, find, imgOf, path, related } from "@/lib/catalog";
import { GRADES } from "@/lib/grades";
import { SITE } from "@/lib/site";
import { guidePath, guidesFor } from "@/lib/guides";

const MORE: Record<string, string> = { Health: "More health logs", Home: "More for the house", Money: "More for money", "School and groups": "More for school and groups", "Week and day": "More planners", "Full year and blank": "More calendars", "Telling time": "More clocks", "Note taking": "More paper", "Mixed practice": "More practice", "United States": "More US maps", World: "More maps", Continents: "More maps", Christmas: "More for Christmas", Awards: "More planners and charts", Office: "More for the office", "Cards and tags": "More cards and lists", Measuring: "More to measure with", "Cards and spelling": "More for writing", Cursive: "More handwriting", "Cursive letters": "More cursive" };
type Props = { params: Promise<{ cat: string; slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => PAGES.map(({ cat, slug }) => ({ cat, slug }));
const get = async ({ params }: Props) => { const { cat, slug } = await params; return find(cat, slug)!; };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const p = await get(props);
  return { title: p.title, description: p.desc, alternates: { canonical: path(p) }, openGraph: { title: p.h1, description: p.lead, url: path(p), images: [imgOf(p)] } };
}

export default async function SheetPage(props: Props) {
  const p = await get(props), c = CATS[p.cat];
  return (
    <>
      <Top at={p.cat} />
      <main id="main">
        <div className="pad"><div className="wrap bench">
          <div className="bench-head">
            <nav className="crumb" aria-label="Breadcrumb"><a href={`/${p.cat}`}>{c.h1}</a>{p.group === "Christmas" && <a href="/christmas">Christmas printables</a>}{GRADES.filter((g) => g.tag === p.grade).map((g) => <a key={g.slug} href={`/worksheets/${g.slug}`}>{g.h1}</a>)}</nav>
            <h1 id="title">{p.h1}</h1>
            <p>{p.lead}</p>
          </div>
          <Maker first={mapFor(p.kind) && renderKind(p.kind, p.opts)} label={p.h1} kind={p.kind} preset={p.opts} file={p.slug}>
            {p.variants.length > 1 && <div className="made">
              <h2>Ready-made PDFs</h2>
              <ul>
                {p.variants.map((v) => <li key={v.id}><a href={fileOf(p, v)} download><Pic page={p} variant={v} alt={`${p.h1}, ${v.label[0].toLowerCase()}${v.label.slice(1)}`} />{v.label}</a></li>)}
              </ul>
            </div>}
          </Maker>
        </div></div>

        <Ad unit="sheet" />

        <Facts blocks={p.body} />

        {guidesFor(p.slug).length > 0 && <section className="wrap"><div className="more"><h2>Read more</h2><ul>{guidesFor(p.slug).map((g) => <li key={g.slug}><a href={guidePath(g)}>{g.h1}</a></li>)}</ul></div></section>}

        <section className="wrap"><div className="more">
          <h2>{MORE[p.group] ?? `More ${p.group.toLowerCase()}`}</h2>
          <div className="six">{related(p).map((q) => <Thumb key={q.slug} page={q} />)}</div>
        </div></section>
      </main>
      <Json data={{
        "@context": "https://schema.org", "@type": p.grade || ["math", "writing", "maps"].includes(p.cat) ? "LearningResource" : "CreativeWork", "@id": `${SITE.url}${path(p)}#sheet`, name: p.h1, description: p.desc, url: SITE.url + path(p),
        inLanguage: "en-US", datePublished: p.publish ?? SITE.published, dateModified: p.publish ?? SITE.updated, isAccessibleForFree: true, license: `${SITE.url}/terms`, publisher: { "@id": `${SITE.url}/#org` }, isPartOf: { "@id": `${SITE.url}/#site` },
        ...(p.grade ? { educationalLevel: GRADES.find((g) => g.tag === p.grade)?.name ?? p.grade, learningResourceType: "Worksheet", audience: { "@type": "EducationalAudience", educationalRole: "teacher" } } : {}),
        image: { "@type": "ImageObject", contentUrl: SITE.url + imgOf(p), caption: p.h1, creditText: SITE.name, creator: { "@id": `${SITE.url}/#org` }, copyrightNotice: SITE.owner.company, license: `${SITE.url}/terms`, acquireLicensePage: `${SITE.url}/terms` },
        encoding: p.variants.map((v) => ({ "@type": "MediaObject", name: v.label, encodingFormat: "application/pdf", contentUrl: SITE.url + fileOf(p, v) })),
      }} />
      <Json data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", ""], [c.name, `/${p.cat}`], [p.h1, path(p)]].map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + u })) }} />
    </>
  );
}
