import { Json, Thumb, Top } from "@/components/bits";
import { christmas } from "@/lib/grades";
import { SITE } from "@/lib/site";

export const metadata = {
  title: "Free Christmas Printables: Letters, Lists and Games (PDF)",
  description: "Free Christmas printables: letter to Santa paper, wish list, gift list, bingo, word search, color by number, countdown and thank-you notes.",
  alternates: { canonical: "/christmas" },
  openGraph: { title: "Christmas printables", url: "/christmas", images: ["/img/letter-to-santa-santa.webp"] },
};
const SHELVES: [string, string[]][] = [
  ["For children", ["letter-to-santa", "christmas-list", "christmas-countdown", "christmas-color-by-number", "christmas-word-search", "christmas-bingo", "winter-word-search", "thank-you-notes"]],
  ["For whoever does the planning", ["christmas-gift-list", "christmas-card-list", "christmas-dinner-planner", "gift-tags", "recipe-cards", "secret-santa-questionnaire", "two-month-calendar"]],
];

export default function Christmas() {
  const all = christmas();
  return (
    <>
      <Top xmas />
      <main id="main">
        <div className="pad"><div className="wrap head"><h1>Christmas printables</h1></div></div>
        <div className="wrap">{SHELVES.map(([name, slugs]) => <section className="group" key={name}><h2>{name}</h2><div className="thumbs">{slugs.map((s) => all.find((p) => p.slug === s)!).map((p) => <Thumb key={p.slug} page={p} />)}</div></section>)}</div>
        <div className="wrap facts">
          <section><h2>Dates to know</h2><table className="rows"><tbody>{[["Early December", "Letters to USPS Operation Santa"], ["About December 15", "Christmas cards inside the US"], ["December 21 or 22", "A 15-pound turkey moves to the fridge"], ["Week after Christmas", "Thank-you notes"]].map((r) => <tr key={r[0]}>{r.map((x) => <td key={x}>{x}</td>)}</tr>)}</tbody></table></section>
          <section><h2>If you only print two things</h2><p>The gift list in November, because it shows the total before you start. And the thank-you notes on December 26, while everyone still remembers who gave what.</p></section>
          <section><h2>The border</h2><p>The stars and trees are a Norwegian sweater pattern. Knitters draw these on graph paper, one square for each stitch, and you can chart your own on our <a href="/paper/graph-paper-quarter-inch">1/4 inch graph paper</a>.</p></section>
        </div>
      </main>
      <Json data={{ "@context": "https://schema.org", "@type": "CollectionPage", "@id": `${SITE.url}/christmas#page`, name: "Christmas printables", url: `${SITE.url}/christmas`, inLanguage: "en-US", isPartOf: { "@id": `${SITE.url}/#site` }, publisher: { "@id": `${SITE.url}/#org` } }} />
      <Json data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", ""], ["Christmas", `/christmas`]].map(([name, u], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE.url + u })) }} />
    </>
  );
}
