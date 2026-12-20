import { CATS, imgOf, path, type Cat, type Page, type Variant } from "@/lib/catalog";
import { renderKind } from "@/lib/kinds";
import { svgInner } from "@/lib/draw";
import { SITE } from "@/lib/site";

export function Top({ at }: { at?: Cat }) {
  return (
    <header className="top">
      <a className="skip" href="#main">Skip to content</a>
      <div className="wrap">
        <a className="brand" href="/">
          <svg viewBox="0 0 26 26" aria-hidden="true"><path d="M6 2h14v12H6z" fill="#fff" /><path d="M9 6h8M9 9.5h8" stroke="#0c4a40" strokeWidth="1.5" /><path d="M1 13h24v11H1z" fill="#ffd23f" /><path d="M9 18.5h8" stroke="#14211e" strokeWidth="2" /></svg>
          {SITE.name}
        </a>
        <nav className="nav" aria-label="Main">
          {(Object.keys(CATS) as Cat[]).map((c) => <a key={c} href={`/${c}`} aria-current={c === at ? "page" : undefined}>{CATS[c].name}</a>)}
        </nav>
      </div>
    </header>
  );
}

export function Foot() {
  return (
    <footer className="foot">
      <div className="wrap">
        <p>Free to print for home and classroom use, with no sign up. Tell us if something is wrong on a sheet and we will fix it.</p>
        <ul>
          {(Object.keys(CATS) as Cat[]).map((c) => <li key={c}><a href={`/${c}`}>{CATS[c].h1}</a></li>)}
          <li><a href="/about">About</a></li>
          <li><a href="/contact">Contact</a></li>
          <li><a href="/privacy">Privacy</a></li>
          <li><a href="/terms">Terms of use</a></li>
        </ul>
      </div>
    </footer>
  );
}

const size = (p: Page, v: Variant) => { const s = renderKind(p.kind, v.opts)[0]; return { width: Math.round(s.w), height: Math.round(s.h) }; };
export function Pic({ page, variant = page.variants[0], alt = "" }: { page: Page; variant?: Variant; alt?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <span className="pic"><img src={imgOf(page, variant)} {...size(page, variant)} alt={alt} loading="lazy" decoding="async" /></span>;
}
export function Thumb({ page }: { page: Page }) {
  return (
    <a className="thumb" href={path(page)}>
      <Pic page={page} />
      <div><strong>{page.name}</strong>{page.grade && <span>{page.grade}</span>}</div>
    </a>
  );
}
/** Part of a real sheet, cropped in points. Only what is inside the box is sent to the browser. */
export function Crop({ kind, opts, box }: { kind: string; opts: Record<string, string | number>; box: string }) {
  const [x, y, w, h] = box.split(" ").map(Number), sheet = renderKind(kind, opts)[0];
  const hit = (l: number, t: number, r: number, b: number) => r >= x && l <= x + w && b >= y && t <= y + h;
  const ops = sheet.ops.filter((q) =>
    q.t === "line" ? hit(Math.min(q.x1, q.x2), Math.min(q.y1, q.y2), Math.max(q.x1, q.x2), Math.max(q.y1, q.y2))
    : q.t === "rect" ? hit(q.x, q.y, q.x + q.w, q.y + q.h)
    : q.t === "circle" ? hit(q.x - q.r, q.y - q.r, q.x + q.r, q.y + q.r)
    : q.y >= y - q.size && q.y <= y + h + q.size);
  return <svg viewBox={box} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svgInner({ ...sheet, ops }) }} />;
}
export const Json = ({ data }: { data: object }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
