import type { Metadata } from "next";
import { Crop, Json, Pic, Top } from "@/components/bits";
import { Maker } from "@/components/maker";
import { find, inCat, path } from "@/lib/catalog";
import { MONTHS, daysIn, dow, holidays } from "@/lib/dates";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Free Printable Calendars, Worksheets and Paper | ${SITE.name}`,
  description: "Make and print free calendars, math worksheets with answer keys, graph paper and tracing sheets. Change what you need and download a PDF, no sign up.",
  alternates: { canonical: "/" },
  openGraph: { title: "Free printable calendars, worksheets and paper", url: "/", images: ["/img/2027-calendar-holidays.webp"] },
};

const SWATCHES: [string, string][] = [["graph-paper-quarter-inch", "36 36 108 108"], ["college-ruled-paper", "60 100 108 108"], ["dot-grid-paper", "36 36 108 108"], ["isometric-graph-paper", "36 36 108 108"], ["hexagon-graph-paper", "60 60 108 108"], ["blank-sheet-music", "30 54 108 108"]];
const GRADES = ["Kindergarten", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5"];

function Mini({ y, m }: { y: number; m: number }) {
  const fed = new Set(holidays(y).filter((h) => h.federal && h.m === m).map((h) => h.d));
  return (
    <a className="mini" href={`/calendars/${MONTHS[m - 1].toLowerCase()}-${y}-calendar`}>
      <b>{MONTHS[m - 1]}</b>
      <span aria-hidden="true">
        {Array.from({ length: dow(y, m, 1) }, (_, i) => <i key={`e${i}`} />)}
        {Array.from({ length: daysIn(y, m) }, (_, i) => <i key={i} className={fed.has(i + 1) ? "fed" : undefined}>{i + 1}</i>)}
      </span>
    </a>
  );
}

export default function Home() {
  const math = inCat("math"), chart = find("math", "multiplication-chart-1-12")!;
  return (
    <>
      <Top />
      <main id="main">
        <div className="mat">
          <div className="wrap desk">
            <Maker presets={[
              { label: "Calendar", kind: "month", opts: { month: 1, year: 2027 }, file: "calendar" },
              { label: "Math", kind: "arithmetic", opts: { skill: "add2r" }, file: "math-worksheet" },
              { label: "Graph paper", kind: "graph", opts: {}, file: "graph-paper" },
              { label: "Name tracing", kind: "name", opts: {}, file: "name-tracing" },
            ]}>
              <h1>Free calendars and worksheets to print</h1>
              <p className="lead">Pick a sheet, change what you need, then download the PDF.</p>
            </Maker>
          </div>
        </div>

        <section className="sec wrap">
          <div className="sec-head"><h2>Calendars for 2027</h2><p>Open a month to print it. Federal holidays are in red.</p></div>
          <div className="months">{MONTHS.map((_, i) => <Mini key={i} y={2027} m={i + 1} />)}</div>
          <div className="links" style={{ marginTop: 24 }}>
            <a href="/calendars/2027-calendar">2027 on one page</a>
            <a href="/calendars/2028-calendar">2028 on one page</a>
            <a href="/calendars/blank-calendar">Blank calendar</a>
            <a href="/calendars/weekly-planner">Weekly planner</a>
            <a href="/calendars/to-do-list">To-do list</a>
          </div>
        </section>

        <section className="sec wrap">
          <div className="sec-head"><h2>Math by grade</h2><p>Practice sheets come with an answer key and new problems whenever you want them.</p></div>
          <div className="split">
            <a href={path(chart)}><Pic page={chart} alt="Multiplication chart from 1 to 12" /></a>
            <ul className="grades">
              {GRADES.map((g) => (
                <li key={g}>
                  <h3>{g}</h3>
                  <ul>{math.filter((p) => p.grade === g && p.group !== "Times tables" && p.group !== "Multiplication charts").map((p) => <li key={p.slug}><a href={path(p)}>{p.name}</a></li>)}</ul>
                </li>
              ))}
              <li>
                <h3>Times tables</h3>
                <ul>{math.filter((p) => p.group === "Times tables").map((p) => <li key={p.slug}><a href={path(p)} aria-label={p.name}>{p.name.replace(" times table", "s")}</a></li>)}</ul>
              </li>
            </ul>
          </div>
        </section>

        <section className="sec wrap">
          <div className="sec-head"><h2>Paper in exact sizes</h2><p>Every square and line is drawn to measure, so it prints true at 100 percent.</p></div>
          <div className="swatches">
            {SWATCHES.map(([slug, box]) => {
              const p = find("paper", slug)!;
              return <a key={slug} className="swatch" href={path(p)}><span className="pic"><Crop kind={p.kind} opts={p.opts} box={box} /></span><strong>{p.name}</strong></a>;
            })}
          </div>
          <div className="links" style={{ marginTop: 16 }}><a href="/paper">All printable paper</a></div>
        </section>

        <section className="sec wrap">
          <div className="sec-head"><h2>Handwriting practice</h2><p>Type a child&apos;s name and print a tracing sheet made for them.</p></div>
          <a className="strip" href="/writing/name-tracing" aria-label="Name tracing"><Crop kind="name" opts={{ text: "Amelia" }} box="30 94 420 122" /></a>
          <div className="links">{inCat("writing").filter((p) => p.group !== "Single letters").map((p) => <a key={p.slug} href={path(p)}>{p.name}</a>)}</div>
        </section>
      </main>
      <Json data={{ "@context": "https://schema.org", "@type": "WebSite", name: SITE.name, url: SITE.url }} />
    </>
  );
}
