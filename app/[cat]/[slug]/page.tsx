import type { Metadata } from "next";
import { Json, Pic, Thumb, Top } from "@/components/bits";
import { Maker } from "@/components/maker";
import { CATS, PAGES, fileOf, find, imgOf, path, related } from "@/lib/catalog";
import { SITE } from "@/lib/site";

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
        <div className="mat"><div className="wrap desk">
          <Maker presets={[{ label: p.h1, kind: p.kind, opts: p.opts, file: p.slug }]}>
            <nav aria-label="Breadcrumb"><ul className="crumbs"><li><a href="/">Home</a></li><li><a href={`/${p.cat}`}>{c.name}</a></li></ul></nav>
            <h1>{p.h1}</h1>
            <p className="lead">{p.lead}{p.grade ? ` Good for ${p.grade.toLowerCase()}.` : ""}</p>
          </Maker>
        </div></div>

        <section className="sec wrap">
          <div className="sec-head"><h2>Ready to download</h2></div>
          <div className="thumbs variants">
            {p.variants.map((v) => (
              <a key={v.id} className="thumb" href={fileOf(p, v)} download>
                <Pic page={p} variant={v} alt={`${p.name}, ${v.label.toLowerCase()}`} />
                <div><strong>{v.label}</strong><span>PDF, US Letter</span></div>
              </a>
            ))}
          </div>
        </section>

        <div className="sec wrap"><div className="prose">
          {p.body.map((b) => (
            <section key={b.h}>
              <h2>{b.h}</h2>
              {b.p.map((t) => <p key={t}>{t}</p>)}
              {b.rows && <table className="rows"><tbody>{b.rows.map((r) => <tr key={r.join()}>{r.map((x) => <td key={x}>{x}</td>)}</tr>)}</tbody></table>}
            </section>
          ))}
        </div></div>

        <section className="sec wrap">
          <div className="sec-head"><h2>Print next</h2></div>
          <div className="thumbs six">{related(p).map((q) => <Thumb key={q.slug} page={q} />)}</div>
        </section>
      </main>
      <Json data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", ""], [c.name, `/${p.cat}`], [p.h1, path(p)]].map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + u })) }} />
    </>
  );
}
