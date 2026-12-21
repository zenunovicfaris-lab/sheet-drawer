import type { Metadata } from "next";
import { Json, Top } from "@/components/bits";
import { GUIDES, LIVE_GUIDES, guidePath } from "@/lib/guides";
import { SITE } from "@/lib/site";

const shown = LIVE_GUIDES.length ? LIVE_GUIDES : GUIDES;
export const metadata: Metadata = {
  title: `Guides for Parents, Teachers and Home | ${SITE.name}`, description: "Short answers to the questions that come up around the sheets: ring sizes, thank-you notes, place value, paper rulings and more.", alternates: { canonical: "/guides" },
  ...(LIVE_GUIDES.length ? {} : { robots: { index: false, follow: true } }),
};

export default function Guides() {
  return (
    <>
      <Top />
      <main id="main">
        <div className="pad"><div className="wrap head"><h1>Guides</h1><p>Answers to the questions that come up around the sheets, each with something to print.</p></div></div>
        <div className="wrap facts"><section><ul className="guides">{shown.map((g) => <li key={g.slug}><a href={guidePath(g)}>{g.h1}</a><p>{g.lead}</p></li>)}</ul></section></div>
      </main>
      <Json data={{ "@context": "https://schema.org", "@type": "CollectionPage", name: "Guides", url: `${SITE.url}/guides`, hasPart: shown.map((g) => ({ "@type": "Article", headline: g.h1, url: SITE.url + guidePath(g) })) }} />
    </>
  );
}
