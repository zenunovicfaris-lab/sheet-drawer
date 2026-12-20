import type { Metadata } from "next";
import { Json, Thumb, Top } from "@/components/bits";
import { CATS, groups, inCat, imgOf, path, type Cat } from "@/lib/catalog";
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
        <div className="mat"><div className="wrap page-head">
          <h1>{c.h1}</h1>
          <p className="lead">{c.lead}</p>
          {gs.length > 2 && <nav className="links" aria-label="On this page">{gs.map(({ g }, i) => <a key={g} href={`#g${i}`}>{g}</a>)}</nav>}
        </div></div>
        {gs.map(({ g, items }, i) => (
          <section className="sec wrap" key={g} id={`g${i}`}>
            <div className="sec-head"><h2>{g}</h2></div>
            <div className="thumbs">{items.map((p) => <Thumb key={p.slug} page={p} />)}</div>
          </section>
        ))}
      </main>
      <Json data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: c.h1, url: `${SITE.url}/${cat}`, hasPart: inCat(cat).map((p) => ({ "@type": "WebPage", name: p.h1, url: SITE.url + path(p) })) }} />
    </>
  );
}
