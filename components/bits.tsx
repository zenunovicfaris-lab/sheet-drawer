import { CATS, imgOf, path, type Cat, type Page, type Variant } from "@/lib/catalog";
import { renderKind } from "@/lib/kinds";
import { svgInner } from "@/lib/draw";
import { season } from "@/lib/season";
import { SITE } from "@/lib/site";
import { CookieSettings } from "./ads";
import { Find } from "./home";
import { LIVE_GUIDES } from "@/lib/guides";

export function Top({ at, xmas }: { at?: Cat; xmas?: boolean }) {
  return (
    <header className="top pad">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap">
        <a className="brand" href="/">{SITE.name}</a>
        <nav className="nav" aria-label="Main">
          {(Object.keys(CATS) as Cat[]).map((c) => <a key={c} href={`/${c}`} aria-current={c === at ? "page" : undefined}>{CATS[c].name}</a>)}
          {season() && <a href="/christmas" aria-current={xmas ? "page" : undefined}>Christmas</a>}
        </nav>
        <Find />
      </div>
    </header>
  );
}

export function Foot() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>Free to print at home, at school and at work. Published by {SITE.owner.company}.</p>
        <ul>
          {LIVE_GUIDES.length > 0 && <li><a href="/guides">Guides</a></li>}
          <li><a href="/about">About</a></li>
          <li><a href="/editorial-policy">How sheets are checked</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/privacy-policy">Privacy</a></li>
          <li><a href="/cookie-policy">Cookies</a></li>
          <li><a href="/terms">Terms</a></li>
          <li><a href="/disclaimer">Disclaimer</a></li>
          <li><a href="/dmca">Copyright</a></li>
          <li><CookieSettings /></li>
        </ul>
      </div>
    </footer>
  );
}

export function Pic({ page, variant = page.variants[0], alt = "" }: { page: Page; variant?: Variant; alt?: string }) {
  const s = renderKind(page.kind, variant.opts)[0];
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={variant === page.variants[0] ? imgOf(page).replace(".webp", "-s.webp") : imgOf(page, variant)} width={Math.round(s.w)} height={Math.round(s.h)} alt={alt} loading="lazy" decoding="async" />;
}
// Rows of problems look alike at this size, so these show the first few up close.
const ZOOM = new Set(["arithmetic", "drill", "divide", "table", "clocks", "rects", "coins", "flash", "stories"]);
export const Thumb = ({ page, grade = true }: { page: Page; grade?: boolean }) => <a className="thumb" href={path(page)}>{ZOOM.has(page.kind) ? <span className="zoom"><Pic page={page} /></span> : <Pic page={page} />}<span>{page.name}</span>{grade && page.grade && <small>{page.grade}</small>}</a>;

/** The top left corner of a real sheet at the size it prints: 1 point is 4/3 of a pixel. */
export function Swatch({ kind, opts, x = 0, y = 0, w = 520, h = 270 }: { kind: string; opts: Record<string, string | number>; x?: number; y?: number; w?: number; h?: number }) {
  const sheet = renderKind(kind, opts)[0], hit = (l: number, t: number, r: number, b: number) => r >= x && l <= x + w * 0.75 && b >= y && t <= y + h * 0.75;
  const ops = sheet.ops.filter((q) =>
    q.t === "line" ? hit(Math.min(q.x1, q.x2), Math.min(q.y1, q.y2), Math.max(q.x1, q.x2), Math.max(q.y1, q.y2))
    : q.t === "rect" ? hit(q.x, q.y, q.x + q.w, q.y + q.h)
    : q.t === "circle" ? hit(q.x - q.r, q.y - q.r, q.x + q.r, q.y + q.r)
    : q.t === "path" ? true
    : hit(q.x, q.y - q.size, q.x, q.y));
  return <svg width={w} height={h} viewBox={`${x} ${y} ${w * 0.75} ${h * 0.75}`} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svgInner({ ...sheet, ops }) }} />;
}
export const Json = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
