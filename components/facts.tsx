import { PAGES, path } from "@/lib/catalog";

/** "slug|text" becomes a link to that sheet; everything else is shown as it is. */
const cell = (t: string) => { const [slug, text] = t.split("|"), p = text && PAGES.find((q) => q.slug === slug); return p ? <a href={path(p)}>{text}</a> : (text ?? t); };
export function Rows({ head, rows }: { head?: string[]; rows: string[][] }) {
  return (
    <table className="rows">
      {head && <thead><tr>{head.map((h, i) => (h ? <th key={i} scope="col">{h}</th> : <td key={i} />))}</tr></thead>}
      <tbody>{rows.map((r, i) => <tr key={i}>{r.map((x, j) => <td key={j}>{cell(x)}</td>)}</tr>)}</tbody>
    </table>
  );
}
export const Facts = ({ blocks, read }: { blocks: { h: string; p?: string[]; head?: string[]; rows?: string[][] }[]; read?: boolean }) => (
  <div className={read ? "wrap facts read" : "wrap facts"}>
    {blocks.map((b) => <section key={b.h}><h2>{b.h}</h2>{b.p?.map((t) => <p key={t}>{t}</p>)}{b.rows && <Rows head={b.head} rows={b.rows} />}</section>)}
  </div>
);
