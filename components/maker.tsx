"use client";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { svgInner, type Sheet } from "@/lib/draw";
import { KINDS, renderKind, type Field, type Opts } from "@/lib/kinds";
import { MISSING } from "@/lib/letters";
import { loadMap, mapFor } from "@/lib/maps-load";
import { SITE } from "@/lib/site";
import { datesOf, slugOf, titleOf } from "@/lib/titles";

async function buildPdf(sheets: Sheet[], title: string) {
  const { fontsIn, toPdf } = await import("@/lib/pdf");
  const keys = fontsIn(sheets);
  const bytes = await Promise.all(keys.map(async (k) => {
    const r = await fetch(`/fonts/${k}.woff`);
    if (!r.ok) throw new Error("font");
    return r.arrayBuffer();
  }));
  const pdf = await toPdf(sheets, Object.fromEntries(keys.map((k, i) => [k, bytes[i]])) as never, title, SITE.name);
  return URL.createObjectURL(new Blob([pdf as BlobPart], { type: "application/pdf" }));
}

const fits = (t: string, f: { min: number; max: number }) => /^-?\d+$/.test(t.trim()) && Number(t) >= f.min && Number(t) <= f.max;

function Control({ f, value, set, say }: { f: Field; value: string | number; set: (v: string | number) => void; say: (s: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  if (f.type === "seed") return null;
  return (
    <label className={f.type === "text" || (f.type === "select" && f.options.some(([, l]) => l.length > 18)) ? "wide" : undefined}>
      {f.label}
      {f.type === "select" ? (
        <select value={String(value)} onChange={(e) => set(f.options.find(([v]) => String(v) === e.target.value)![0])}>
          {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      ) : f.type === "number" ? (
        <input type="number" inputMode="numeric" min={f.min} max={f.max} value={draft ?? value} aria-invalid={draft !== null && !fits(draft, f) ? true : undefined}
          onChange={(e) => {
            setDraft(e.target.value);
            if (fits(e.target.value, f)) set(Number(e.target.value));
          }}
          onBlur={() => { if (draft !== null && !fits(draft, f)) say(`${f.label}: use a whole number from ${f.min} to ${f.max}.`); setDraft(null); }} />
      ) : (
        <input type="text" maxLength={f.max} value={String(value)} autoComplete="off" onChange={(e) => {
            const typed = e.target.value.normalize("NFC"), ok = typed.replace(MISSING, "");
            set(ok);
            if (ok.length >= f.max) say(`That's as long as it can be, ${f.max} letters.`);
            if (ok !== typed) say("That letter is not in our tracing font yet. English and Western European letters work.");
          }} />
      )}
    </label>
  );
}

// Sheets people measure with.
const EXACT = new Set(["graph", "lined", "dots", "iso", "hex", "handwriting", "ruler", "rings", "protractor", "eyechart", "recipe"]);

export function Maker({ label, kind: id, preset, file, first: given, children }: { first?: Sheet[]; label: string; kind: string; preset: Opts; file: string; children: ReactNode }) {
  const kind = KINDS[id];
  const [opts, setOpts] = useState<Opts>(() => ({ ...kind.defaults, ...preset }));
  const startOpts = useRef(opts);
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState("");
  const [ready, setReady] = useState(!given); // maps start from the drawn sheet while their outlines load
  const [copies, setCopies] = useState(1);
  const many = "seed" in kind.defaults && "answers" in kind.defaults;
  // Several sheets with different problems: all the sheets first, then all the keys.
  const sheets = useMemo(() => {
    if (!ready && given) return given;
    if (!many || copies < 2) return renderKind(id, opts);
    const sets = Array.from({ length: copies }, (_, k) => renderKind(id, { ...opts, seed: Number(opts.seed) + k }));
    return [...sets.map((s) => s[0]), ...sets.flatMap((s) => s.slice(1))];
  }, [id, opts, ready, given, many, copies]);
  const now = Math.min(page, sheets.length - 1), sheet = sheets[now], land = sheet.w > sheet.h;
  const seed = kind.fields.some((f) => f.type === "seed"), first = kind.fields.filter((f) => f.type === "text"), rest = kind.fields.filter((f) => f.type !== "text" && f.type !== "seed");
  const inner = useMemo(() => ({ __html: svgInner(sheet) }), [sheet]);
  const set = (k: string, v: string | number) => { setOpts((o) => ({ ...o, [k]: v })); setNote(""); };

  // Heading, file name and screen reader text follow the settings.
  const title = titleOf(id, opts, sheets[0]), start = useRef(title), name = title && title !== start.current ? title : label, changed = useRef(false);
  const [said, setSaid] = useState("");
  useEffect(() => { const h = document.getElementById("title"); if (h) h.textContent = name; }, [name]);
  useEffect(() => {
    if (!changed.current) { changed.current = true; return; }
    const t = setTimeout(() => setSaid(`Preview updated: ${name}, ${sheets.length === 1 ? "1 page" : `${sheets.length} pages`}.`), 700);
    return () => clearTimeout(t);
  }, [name, sheets]);

  // The home page hands over a name (#Amelia) or a puzzle number (#seed=12).
  useEffect(() => {
    const map = mapFor(id);
    if (map) loadMap(map).then(() => setReady(true)).catch(() => setNote("The map settings didn't load. You can still download this one."));
    const h = decodeURIComponent(location.hash.slice(1)), n = /^seed=(\d{1,6})$/.exec(h);
    if (n && seed) set("seed", Number(n[1]));
    else if (h && first[0] && !h.includes("=") && h !== "main") set(first[0].key, h.replace(MISSING, "").slice(0, 14));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const run = async (what: "download" | "print") => {
    setBusy(what);
    setNote("");
    try {
      const url = await buildPdf(sheets, name);
      if (what === "download") {
        const a = Object.assign(document.createElement("a"), { href: url, download: `${name === label ? file : slugOf(name)}.pdf` });
        document.body.append(a);
        a.click();
        a.remove();
        setNote("Saved to your downloads. Print at actual size for exact measurements.");
      } else {
        // Phones cannot print a PDF from inside a page, so they get the file itself.
        const open = () => { if (!window.open(url, "_blank")) location.href = url; };
        if (matchMedia("(pointer: coarse)").matches || navigator.pdfViewerEnabled === false) {
          open();
          setBusy("");
          return;
        }
        document.getElementById("print-frame")?.remove();
        const late = setTimeout(open, 6000);
        const frame = Object.assign(document.createElement("iframe"), { id: "print-frame", src: url, title: "Sheet to print" });
        frame.style.cssText = "position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0";
        frame.onload = () => { clearTimeout(late); try { frame.contentWindow!.focus(); frame.contentWindow!.print(); } catch { open(); } };
        document.body.append(frame);
      }
      // Counts the download or print: page, kind of sheet, settings changed or not, paper size. Nothing about the person.
      try {
        const c = Object.keys(opts).some((k) => k !== "seed" && opts[k] !== startOpts.current[k]);
        navigator.sendBeacon?.("/api/event", JSON.stringify({ a: what, p: location.pathname, k: id, c, s: String(opts.paper ?? "") }));
      } catch {}
      setTimeout(() => URL.revokeObjectURL(url), 300000);
    } catch {
      setNote("The PDF could not be made. Check your connection and try again.");
    }
    setBusy("");
  };

  const control = (f: Field) => <Control key={f.key} f={f} value={opts[f.key]} set={(v) => set(f.key, v)} say={setNote} />;
  return (
    <div className="maker">
      <div className="maker-do">
        {first.length > 0 && <div className="fields">{first.map(control)}</div>}
        <div className="acts">
          <button type="button" className="btn btn-main" disabled={!!busy} onClick={() => run("download")}>{busy === "download" ? "Making the PDF" : "Download PDF"}</button>
          <button type="button" className="btn" disabled={!!busy} onClick={() => run("print")}>{busy === "print" ? "Opening" : "Print"}</button>
          {seed && <button type="button" className="btn" onClick={() => { set("seed", 1 + Math.floor(Math.random() * 999)); setPage(0); }}>{"level" in kind.defaults ? "New puzzle" : id === "bingo" ? "New cards" : "New problems"}</button>}
        </div>
        <p className="note" role="status">{note}</p>
      </div>
      <div className={`maker-sheet ${land ? "land" : "port"}`}>
        <div className="sheet">
          <svg viewBox={`0 0 ${sheet.w} ${sheet.h}`} role="img" aria-label={[`${name}, page ${now + 1} of ${sheets.length}`, datesOf(id, opts)].filter(Boolean).join(". ")} dangerouslySetInnerHTML={inner} />
        </div>
        <div className="under">
          <span>{opts.paper === "a4" ? "A4, 210 × 297 mm" : "US Letter, 8.5 × 11 in"}{EXACT.has(id) && ". Print at 100%, not fit to page, or the sizes will be off."}</span>
          {sheets.length > 1 && (
            <span className="pager">
              <button type="button" className="btn" disabled={now < 1} onClick={() => setPage(now - 1)}>Back</button>
              Page {now + 1} of {sheets.length}
              <button type="button" className="btn" disabled={now >= sheets.length - 1} onClick={() => setPage(now + 1)}>Next</button>
            </span>
          )}
        </div>
      </div>
      <div className="maker-set fields">
        {rest.map(control)}
        {many && <label>{"level" in kind.defaults && id !== "coins" ? "Different puzzles" : "Different sheets"}<select value={copies} onChange={(e) => { setCopies(Number(e.target.value)); setPage(0); setNote(""); }}>{[1, 2, 3, 4, 5, 10, 20, 30].map((n) => <option key={n} value={n}>{n}</option>)}</select></label>}
      </div>
      <p className="sr" role="status">{said}</p>
      <div className="maker-more">{children}</div>
    </div>
  );
}
