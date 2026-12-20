"use client";
import { useEffect, useState } from "react";
import { svgInner } from "@/lib/draw";
import { MISSING } from "@/lib/letters";
import { trace } from "@/lib/sheets/paper";

const N = Array.from({ length: 12 }, (_, i) => i + 1);

/** A 12 by 12 table that reads out the product under the pointer. */
export function TimesTable() {
  const [[a, b], set] = useState([7, 8]);
  return (
    <>
      <table className="grid12" onPointerOver={(e) => { const d = (e.target as HTMLElement).dataset; if (d.a) set([Number(d.a), Number(d.b)]); }}>
        <caption className="says" style={{ textAlign: "left", marginTop: 0 }}>{a} × {b} = {a * b}</caption>
        <thead><tr><th aria-label="times">×</th>{N.map((c) => <th key={c} scope="col" className={c === b ? "on" : undefined}>{c}</th>)}</tr></thead>
        <tbody>
          {N.map((r) => (
            <tr key={r}>
              <th scope="row" className={r === a ? "on" : undefined}>{r}</th>
              {N.map((c) => <td key={c} data-a={r} data-b={c} className={r === a && c === b ? "hit" : (r === a && c < b) || (c === b && r < a) ? "on" : undefined}>{r * c}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

/** Type a name, see it on writing lines, take it to the full sheet. The name travels in the address after #, so it is never sent to a server. */
export function Namer() {
  const [name, setName] = useState("Amelia");
  const s = trace({ set: "name", text: name || "Name", paper: "letter" })[0];
  const ops = s.ops.filter((q) => (q.t === "line" ? q.y1 > 96 && q.y1 < 150 : q.t === "text" && q.y > 100 && q.y < 150));
  return (
    <section className="wrap namer">
      <form action="/writing/name-tracing" onSubmit={(e) => { e.preventDefault(); location.href = `/writing/name-tracing#${encodeURIComponent(name)}`; }}>
        <label><span>Whose name should we print?</span>
          <input type="text" value={name} maxLength={14} autoComplete="off" onChange={(e) => setName(e.target.value.normalize("NFC").replace(MISSING, ""))} />
        </label>
        <button className="btn btn-main" type="submit">Open the tracing sheet</button>
      </form>
      <svg viewBox="34 92 544 56" role="img" aria-label={`${name} on writing lines`} dangerouslySetInnerHTML={{ __html: svgInner({ ...s, ops }) }} />
    </section>
  );
}

/** Letters to change, add, drop or swap to get from a to b, up to 3. */
function typos(a: string, b: string) {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1); }
  return d[a.length][b.length];
}
type Hit = [name: string, path: string, about: string];
export function Find() {
  const [all, setAll] = useState<Hit[] | null>(null), [q, setQ] = useState(""), [open, setOpen] = useState(false), [at, setAt] = useState(0);
  const typed = q.toLowerCase().split(/[^a-z0-9/]+/).filter(Boolean);
  const known = all && typed.length ? new Set(all.flatMap((h) => `${h[0]} ${h[2]}`.toLowerCase().split(/[^a-z0-9/]+/))) : null;
  // A word nobody uses on the site is probably misspelled: take the closest one.
  const words = typed.map((w) => { if (!known || w.length < 4 || [...known].some((k) => k.includes(w))) return w; const best = [...known].map((k) => [typos(w, k), k] as const).sort((x, y) => x[0] - y[0])[0]; return best && best[0] <= (w.length > 6 ? 2 : 1) ? best[1] : w; });
  const hits = !words.length || !all ? [] : all.map((h) => {
    const t = `${h[0]} ${h[2]}`.toLowerCase();
    return [words.reduce((s, w) => s + (t.split(/[^a-z0-9/]+/).includes(w) ? 3 : t.includes(" " + w) || t.startsWith(w) ? 2 : t.includes(w) ? 1 : -9), 0) - t.length / 200 - Number(/grade (\d)/i.exec(h[2])?.[1] ?? 0) / 20, h] as const;
  }).filter(([s]) => s > 0).sort((x, y) => y[0] - x[0]).slice(0, 7).map(([, h]) => h);
  const load = () => { setOpen(true); if (!all) fetch("/search.json").then((r) => r.json()).then(setAll).catch(() => {}); };
  useEffect(() => setAt(0), [q]);
  return (
    <form className="find" role="search" onSubmit={(e) => { e.preventDefault(); if (hits[at]) location.href = hits[at][1]; }}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <input type="search" role="combobox" aria-label="Search all sheets" aria-expanded={open && !!words.length} aria-controls="hits" aria-activedescendant={hits.length ? `hit${at}` : undefined} autoComplete="off" placeholder="Search all sheets" value={q} onFocus={load}
        onChange={(e) => { setQ(e.target.value); load(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); setAt((i) => (i + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % Math.max(1, hits.length)); }
          if (e.key === "Escape") setOpen(false);
        }} />
      {open && all && !!words.length && (
        <ul className="hits" id="hits" role="listbox" aria-label="Sheets">
          {hits.map((h, i) => <li key={h[1]} id={`hit${i}`} role="option" aria-selected={i === at}><a href={h[1]} tabIndex={-1}>{h[0]}<span>{h[2]}</span></a></li>)}
          {!hits.length && <li><p>Nothing found. Try one word, like graph or March.</p></li>}
        </ul>
      )}
    </form>
  );
}
