import type { Metadata } from "next";
import { Ad } from "@/components/ads";
import { Json, Thumb, Top } from "@/components/bits";
import { CATS, groups, inCat, imgOf, path, type Cat } from "@/lib/catalog";
import { GRADES } from "@/lib/grades";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ cat: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(CATS).map((cat) => ({ cat }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const cat = (await params).cat as Cat, c = CATS[cat];
  return { title: `${c.title} | ${SITE.name}`, description: c.desc, alternates: { canonical: `/${cat}` }, openGraph: { title: c.h1, url: `/${cat}`, images: [imgOf(inCat(cat)[0])] } };
}

export default async function Category({ params }: Props) {
  const cat = (await params).cat as Cat, c = CATS[cat], gs = groups(inCat(cat));
  return (
    <>
      <Top at={cat} />
      <main id="main">
        <div className="pad"><div className="wrap head">
          <h1>{c.h1}</h1>
          {gs.length > 2 && <nav className="jump" aria-label="On this page">{gs.map(({ g }, i) => <a key={g} href={`#g${i}`}>{g}</a>)}</nav>}
          {(cat === "math" || cat === "writing") && <nav className="jump" aria-label="By grade">{GRADES.map((g) => <a key={g.slug} href={`/worksheets/${g.slug}`}>{g.name}</a>)}</nav>}
        </div></div>
        <div className="wrap">
          {gs.map(({ g, items }, i) => (
            <section className="group" key={g} id={`g${i}`}>
              <h2>{g}</h2>
              <div className="thumbs">{items.map((p) => <Thumb key={p.slug} page={p} grade={items.some((q) => q.grade !== p.grade)} />)}</div>
            </section>
          ))}
        </div>
        <Ad unit="list" />
      </main>
      <Json data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: c.h1, url: `${SITE.url}/${cat}`, hasPart: inCat(cat).map((p) => ({ "@type": "WebPage", name: p.h1, url: SITE.url + path(p) })) }} />
    </>
  );
}
