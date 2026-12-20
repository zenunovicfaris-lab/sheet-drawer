import type { Metadata } from "next";
import { Ad } from "@/components/ads";
import { Json, Thumb, Top } from "@/components/bits";
import { groups, imgOf, path, type Page } from "@/lib/catalog";
import { GRADES, ofGrade } from "@/lib/grades";
import { SITE } from "@/lib/site";

type Props = { params: Promise<{ grade: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => GRADES.map((g) => ({ grade: g.slug }));
const get = async ({ params }: Props) => { const { grade } = await params; return GRADES.find((g) => g.slug === grade)!; };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const g = await get(props);
  return { title: g.title, description: g.desc, alternates: { canonical: `/worksheets/${g.slug}` }, openGraph: { title: g.h1, url: `/worksheets/${g.slug}`, images: [imgOf(ofGrade(g.tag)[0])] } };
}

/** Groups with only a few sheets are easier to scan together, under the name of their subject. */
function shelves(ps: Page[]) {
  const gs = groups(ps), big = gs.filter((x) => x.items.length > 3), small = gs.filter((x) => x.items.length < 4).flatMap((x) => x.items);
  return [...(["math", "writing"] as const).map((c) => ({ g: c === "math" ? "Math" : "Reading and writing", items: small.filter((p) => p.cat === c) })), ...big].filter((x) => x.items.length);
}

export default async function GradePage(props: Props) {
  const g = await get(props), ps = ofGrade(g.tag);
  return (
    <>
      <Top />
      <main id="main">
        <div className="pad"><div className="wrap head">
          <h1>{g.h1}</h1>
          <nav className="jump" aria-label="Other grades">{GRADES.map((x) => <a key={x.slug} href={`/worksheets/${x.slug}`} aria-current={x === g ? "page" : undefined}>{x.name}</a>)}</nav>
        </div></div>
        <div className="wrap facts">{g.text.map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}</div>
        <div className="wrap tight">
          {shelves(ps).map(({ g: name, items }) => (
            <section className="group" key={name}>
              <h2>{name}</h2>
              <div className="thumbs">{items.map((p) => <Thumb key={p.slug} page={p} grade={false} />)}</div>
            </section>
          ))}
        </div>
        <Ad unit="list" />
      </main>
      <Json data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: g.h1, url: `${SITE.url}/worksheets/${g.slug}`, hasPart: ps.map((p) => ({ "@type": "WebPage", name: p.h1, url: SITE.url + path(p) })) }} />
    </>
  );
}
