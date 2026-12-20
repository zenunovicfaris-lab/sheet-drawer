// A sheet is a list of drawing operations in points (1/72 in), y pointing down.
// The same list becomes the SVG preview and the PDF, so they always match.
export type Font = "sans" | "school" | "book" | "cursive";
export type Op =
  | { t: "line"; x1: number; y1: number; x2: number; y2: number; w: number; c: string; dash?: number[] }
  | { t: "rect"; x: number; y: number; w: number; h: number; fill?: string; stroke?: string; sw?: number }
  | { t: "circle"; x: number; y: number; r: number; fill?: string; stroke?: string; sw?: number }
  | { t: "path"; x: number; y: number; k: number; d: string; fill?: string; stroke?: string; sw?: number }
  | { t: "text"; x: number; y: number; s: string; size: number; c: string; align: "start" | "middle" | "end"; bold?: boolean; font: Font };
export type Sheet = { w: number; h: number; ops: Op[] };

export const INK = "#16181d", SOFT = "#545a64", RULE = "#a6aeb9", FAINT = "#d6dbe1", RED = "#c4232f", WASH = "#eef1f5";
export const PAPER = { letter: [612, 792], a4: [595.28, 841.89] } as const;
export type PaperSize = keyof typeof PAPER;
type Shape = { fill?: string; stroke?: string; sw?: number };
type TextOpts = { c?: string; align?: "start" | "middle" | "end"; bold?: boolean; font?: Font };

export class Pen {
  ops: Op[] = [];
  w: number;
  h: number;
  constructor(size: PaperSize = "letter", landscape = false) {
    const [a, b] = PAPER[size];
    this.w = landscape ? b : a;
    this.h = landscape ? a : b;
  }
  line(x1: number, y1: number, x2: number, y2: number, w = 0.75, c = INK, dash?: number[]) {
    this.ops.push({ t: "line", x1, y1, x2, y2, w, c, dash });
    return this;
  }
  rect(x: number, y: number, w: number, h: number, o: Shape = {}) {
    this.ops.push({ t: "rect", x, y, w, h, ...o });
    return this;
  }
  circle(x: number, y: number, r: number, o: Shape = {}) {
    this.ops.push({ t: "circle", x, y, r, ...o });
    return this;
  }
  /** An outline in its own units: placed at x, y and drawn k times as large. */
  path(x: number, y: number, k: number, d: string, o: Shape = {}) {
    this.ops.push({ t: "path", x, y, k, d, ...o });
    return this;
  }
  text(x: number, y: number, s: string | number, size: number, o: TextOpts = {}) {
    this.ops.push({ t: "text", x, y, s: String(s), size, c: o.c ?? INK, align: o.align ?? "start", bold: o.bold, font: o.font ?? "sans" });
    return this;
  }
  done(): Sheet {
    return { w: this.w, h: this.h, ops: this.ops };
  }
}

const n = (v: number) => String(Math.round(v * 100) / 100);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const paint = (o: Shape) => `fill="${o.fill ?? "none"}"` + (o.stroke ? ` stroke="${o.stroke}" stroke-width="${n(o.sw ?? 0.75)}"` : "");

export function svgInner(sheet: Sheet): string {
  return sheet.ops
    .map((o) => {
      if (o.t === "line") return `<path d="M${n(o.x1)} ${n(o.y1)}L${n(o.x2)} ${n(o.y2)}" stroke="${o.c}" stroke-width="${n(o.w)}"${o.dash ? ` stroke-dasharray="${o.dash.join(" ")}"` : ""}/>`;
      if (o.t === "rect") return `<rect x="${n(o.x)}" y="${n(o.y)}" width="${n(o.w)}" height="${n(o.h)}" ${paint(o)}/>`;
      if (o.t === "circle") return `<circle cx="${n(o.x)}" cy="${n(o.y)}" r="${n(o.r)}" ${paint(o)}/>`;
      if (o.t === "path") return `<path transform="translate(${n(o.x)} ${n(o.y)}) scale(${Math.round(o.k * 1e4) / 1e4})" d="${o.d}" stroke-linejoin="round" ${paint({ ...o, sw: (o.sw ?? 0.75) / o.k })}/>`;
      return `<text x="${n(o.x)}" y="${n(o.y)}" font-size="${n(o.size)}" fill="${o.c}"${o.align !== "start" ? ` text-anchor="${o.align}"` : ""}${o.bold ? ` font-weight="700"` : ""} class="${o.font === "school" ? "fk" : o.font === "book" ? "fb" : o.font === "cursive" ? "fc" : "fs"}">${esc(o.s)}</text>`;
    })
    .join("");
}
