import type { Metadata } from "next";
import { Swatch, Thumb, Top } from "@/components/bits";
import { Namer, TimesTable } from "@/components/home";
import { PAGES, find, inCat, path } from "@/lib/catalog";
import { GRADES } from "@/lib/grades";
import { MONTHS, daysIn, dow, holidays } from "@/lib/dates";
import { svgInner } from "@/lib/draw";
import { renderKind } from "@/lib/kinds";
import { season } from "@/lib/season";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `Free Printable Calendars, Worksheets and Paper | ${SITE.name}`,
  description: "Make and print free calendars, math worksheets with answer keys, graph paper, puzzles and tracing sheets. Change what you need and download a PDF, no sign up.",
  alternates: { canonical: "/" },
  openGraph: { title: "Free printable calendars, worksheets and paper", url: "/", images: ["/img/2027-calendar-holidays.webp"] },
};

const PAPERS: [slug: string, x?: number, y?: number][] = [["graph-paper-quarter-inch"], ["college-ruled-paper", 40, 60], ["isometric-graph-paper"], ["blank-sheet-music", 20, 40], ["dot-grid-paper"], ["hexagon-graph-paper"], ["metric-graph-paper-1-cm"], ["primary-writing-paper", 20, 60]];
const PLAY = ["easy-sudoku", "hard-sudoku", "easy-mazes", "hard-mazes", "animals-word-search", "winter-word-search", "bingo-cards", "dots-and-boxes"];

const PICKS: Record<string, string[]> = {
  kindergarten: ["hundreds-chart", "addition-within-10", "subtraction-within-10", "comparing-numbers-to-20"],
  "1st-grade": ["addition-within-20", "subtraction-within-20", "telling-time-to-the-hour", "first-grade-word-problems"],
  "2nd-grade": ["2-digit-addition-with-regrouping", "2-digit-subtraction-with-regrouping", "counting-coins", "telling-time-to-five-minutes"],
  "3rd-grade": ["multiplication-chart-1-12", "100-multiplication-facts", "division-tables", "third-grade-word-problems"],
  "4th-grade": ["long-division-with-remainders", "2-digit-by-2-digit-multiplication", "equivalent-fractions", "printable-protractor"],
  "5th-grade": ["adding-fractions-different-denominators", "adding-decimals", "order-of-operations", "fifth-grade-word-problems"],
};

function Month({ y, m }: { y: number; m: number }) {
  const fed = new Set(holidays(y).filter((h) => h.federal && h.m === m).map((h) => h.d));
  return (
    <a className="month" href={`/calendars/${MONTHS[m - 1].toLowerCase()}-${y}-calendar`}>
      <b>{MONTHS[m - 1]}<span className="sr"> {y} calendar</span></b>
      <span aria-hidden="true">
        {Array.from({ length: dow(y, m, 1) }, (_, i) => <i key={`e${i}`} />)}
        {Array.from({ length: daysIn(y, m) }, (_, i) => <i key={i} className={fed.has(i + 1) ? "fed" : undefined}>{i + 1}</i>)}
      </span>
    </a>
  );
}

export default function Home() {
  const math = inCat("math"),  day = Math.floor(Date.now() / 864e5);
  const sudoku = renderKind("sudoku", { level: "easy", seed: day })[0];
  return (
    <>
      <Top />
      <main id="main">
        <div className="pad"><div className="wrap year">
          <h1>Calendars, worksheets and paper to print</h1>
          <p>Pick a month. You can type in your own dates before you print it.</p>
          <div className="sheet wall">
            <div className="wall-head"><strong>2027</strong><a className="btn btn-main" href="/calendars/2027-calendar">Print the whole year</a></div>
            <div className="months">{MONTHS.map((_, i) => <Month key={i} y={2027} m={i + 1} />)}</div>
          </div>
          <div className="also">
            <a href="/calendars/2028-calendar">2028 calendar</a>
            <a href="/calendars/blank-calendar">Blank calendar</a>
            {["weekly-planner", "meal-planner", "chore-chart", "monthly-budget", "blood-pressure-log", "to-do-list"].map((x) => find("planners", x)!).map((p) => <a key={p.slug} href={path(p)}>{p.name}</a>)}
            <a href="/planners">All planners and lists</a>
          </div>
        </div></div>

        {season() && (
          <section className="wrap xmas">
            <div className="xmas-head"><h2>Christmas letters, lists and games</h2><a href="/christmas">All Christmas sheets</a></div>
            <div className="six">{["letter-to-santa", "christmas-list", "christmas-color-by-number", "christmas-bingo", "christmas-countdown", "thank-you-notes"].map((x) => PAGES.find((p) => p.slug === x)!).map((p) => <Thumb key={p.slug} page={p} />)}</div>
          </section>
        )}

        <section className="wrap sums">
          <TimesTable />
          <div>
            <h2>Math sheets, with the answers</h2>
            <p>Ask for 30 different sheets of the same skill and you get them in one PDF, with all the keys at the end.</p>
            <ul className="grades">
              {GRADES.slice(1, 7).map(({ slug, name }) => (
                <li key={slug}>
                  <h3><a href={`/worksheets/${slug}`}>{name}</a></h3>
                  <ul>{PICKS[slug].map((x) => find("math", x)!).map((p) => <li key={p.slug}><a href={path(p)}>{p.name}</a></li>)}</ul>
                </li>
              ))}
            </ul>
            <a className="btn" href="/math">See all {math.length} math sheets</a>
          </div>
        </section>

        <section>
          <div className="wrap quilt-head"><div><h2>Paper, shown at its real size</h2><p>A quarter inch here is a quarter inch on paper, as long as you print at 100%.</p></div><a href="/paper">All printable paper</a></div>
          <div className="quilt">
            {PAPERS.map(([slug, x, y]) => {
              const p = find("paper", slug) ?? find("writing", slug)!;
              return <a key={slug} href={path(p)}><Swatch kind={p.kind} opts={p.opts} x={x} y={y} /><b>{p.name}</b></a>;
            })}
          </div>
        </section>

        <Namer />

        <section className="pad play"><div className="wrap">
          <div className="sheet"><svg viewBox="50 108 512 512" role="img" aria-label="Today's sudoku" dangerouslySetInnerHTML={{ __html: svgInner({ ...sudoku, ops: sudoku.ops.filter((q) => q.t === "line" || (q.t === "text" && q.y > 108)) }) }} /></div>
          <div>
            <h2>Today&apos;s sudoku, and a few things for a rainy day</h2>
            <ul>{PLAY.map((s) => find("games", s)!).map((p) => <li key={p.slug}><a href={path(p)}>{p.name}</a></li>)}</ul>
            <div className="acts"><a className="btn" href={`/games/easy-sudoku#seed=${day}`}>Print today&apos;s sudoku</a><a className="btn" href="/games">All games</a></div>
          </div>
        </div></section>
      </main>
    </>
  );
}
