"use client";
import { useId, useMemo, useState, type ReactNode } from "react";
import { svgInner, type Sheet } from "@/lib/draw";
import { KINDS, renderKind, type Field, type Opts } from "@/lib/kinds";
import { SITE } from "@/lib/site";

type Preset = { label: string; kind: string; opts: Opts; file: string };

async function buildPdf(sheets: Sheet[], title: string) {
  const { toPdf } = await import("@/lib/pdf");
  const keys = ["sans", "sans-bold", "school", "school-bold"] as const;
  const bytes = await Promise.all(keys.map(async (k) => {
    const r = await fetch(`/fonts/${k}.woff`);
    if (!r.ok) throw new Error("font");
    return r.arrayBuffer();
  }));
  const pdf = await toPdf(sheets, Object.fromEntries(keys.map((k, i) => [k, bytes[i]])) as never, title, SITE.name);
  return URL.createObjectURL(new Blob([pdf as BlobPart], { type: "application/pdf" }));
}

function Ruler({ w }: { w: number }) {
  let d = "";
  for (let i = 0; i * 9 <= w; i++) d += `M${i * 9} 0v${i % 8 === 0 ? 14 : i % 4 === 0 ? 9 : i % 2 === 0 ? 6 : 4}`;
  return (
    <svg className="ruler" viewBox={`0 0 ${w} 17`} aria-hidden="true">
      <path d={d} />
      {Array.from({ length: Math.floor((w - 12) / 72) }, (_, i) => <text key={i} x={(i + 1) * 72 + 3} y={14}>{i + 1}</text>)}
    </svg>
  );
}

// The sheet fonts cover English and Western European letters. Anything else would be missing from the PDF.
const UNKNOWN = /[^\u0020-\u007e\u00a1-\u00ac\u00ae-\u00ff\u2019]/g;

function Control({ f, value, set, say }: { f: Field; value: string | number; set: (v: string | number) => void; say: (s: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  if (f.type === "seed") return null;
  return (
    <label className={f.type === "text" || f.key === "skill" ? "wide" : undefined}>
      {f.label}
      {f.type === "select" ? (
        <select value={String(value)} onChange={(e) => set(f.options.find(([v]) => String(v) === e.target.value)![0])}>
          {f.options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </select>
      ) : f.type === "number" ? (
        <input type="number" inputMode="numeric" min={f.min} max={f.max} value={draft ?? value}
          onChange={(e) => {
            setDraft(e.target.value);
            const n = Number(e.target.value);
            if (e.target.value !== "" && n >= f.min && n <= f.max) set(n);
          }}
          onBlur={() => setDraft(null)} />
      ) : (
        <input type="text" maxLength={f.max} value={String(value)} autoComplete="off" onChange={(e) => {
            const typed = e.target.value.normalize("NFC"), ok = typed.replace(UNKNOWN, "");
            set(ok);
            if (ok !== typed) say("That letter is not in our tracing font yet. English and Western European letters work.");
          }} />
      )}
    </label>
  );
}

export function Maker({ presets, children }: { presets: Preset[]; children: ReactNode }) {
  const [at, setAt] = useState(0);
  const [all, setAll] = useState<Opts[]>(() => presets.map((p) => ({ ...KINDS[p.kind].defaults, ...p.opts })));
  const [page, setPage] = useState(0);
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState("");
  const status = useId();
  const preset = presets[at], opts = all[at], kind = KINDS[preset.kind];
  const sheets = useMemo(() => renderKind(preset.kind, opts), [preset.kind, opts]);
  const sheet = sheets[Math.min(page, sheets.length - 1)], land = sheet.w > sheet.h;
  const seed = kind.fields.some((f) => f.type === "seed");
  const inner = useMemo(() => ({ __html: svgInner(sheet) }), [sheet]);
  const set = (k: string, v: string | number) => { setAll((a) => a.map((o, i) => (i === at ? { ...o, [k]: v } : o))); setNote(""); };

  const run = async (what: "download" | "print") => {
    setBusy(what);
    setNote("");
    try {
      const url = await buildPdf(sheets, preset.label);
      if (what === "download") {
        const a = Object.assign(document.createElement("a"), { href: url, download: `${preset.file}.pdf` });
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
      setTimeout(() => URL.revokeObjectURL(url), 300000);
    } catch {
      setNote("The PDF could not be made. Check your connection and try again.");
    }
    setBusy("");
  };

  return (
    <div className="maker">
      <div className="maker-text">{children}</div>
      <div className="maker-sheet">
        <div className={`sheetbox ${land ? "land" : "port"}`}>
          <Ruler w={sheet.w} />
          <div className="sheet">
            <svg viewBox={`0 0 ${sheet.w} ${sheet.h}`} role="img" aria-label={`Preview of ${preset.label}, page ${Math.min(page, sheets.length - 1) + 1} of ${sheets.length}`} dangerouslySetInnerHTML={inner} />
          </div>
          <div className="sheetfoot">
            <span>{opts.paper === "a4" ? "A4, 210 × 297 mm" : "US Letter, 8.5 × 11 in"}</span>
            {sheets.length > 1 && (
              <span className="pager">
                <button type="button" disabled={page < 1} onClick={() => setPage(Math.min(page, sheets.length - 1) - 1)}>Back</button>
                Page {Math.min(page, sheets.length - 1) + 1} of {sheets.length}
                <button type="button" disabled={page >= sheets.length - 1} onClick={() => setPage(page + 1)}>Next</button>
              </span>
            )}
          </div>
        </div>
      </div>
      <div className="maker-side">
        {presets.length > 1 && (
          <div className="tabs" role="group" aria-label="Kind of sheet">
            {presets.map((p, i) => <button key={p.label} type="button" aria-pressed={i === at} onClick={() => { setAt(i); setPage(0); setNote(""); }}>{p.label}</button>)}
          </div>
        )}
        <div className="acts">
          <button type="button" className="btn btn-main" disabled={!!busy} onClick={() => run("download")}>{busy === "download" ? "Making the PDF" : "Download PDF"}</button>
          <button type="button" className="btn btn-line" disabled={!!busy} onClick={() => run("print")}>{busy === "print" ? "Opening" : "Print"}</button>
          {seed && <button type="button" className="btn btn-line" onClick={() => { set("seed", 1 + Math.floor(Math.random() * 99999)); setPage(0); }}>New problems</button>}
        </div>
        <div className="fields" key={at}>
          {kind.fields.map((f) => <Control key={f.key} f={f} value={opts[f.key]} set={(v) => set(f.key, v)} say={setNote} />)}
        </div>
        <p className="note" role="status" id={status}>{note}</p>
      </div>
    </div>
  );
}
