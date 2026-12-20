import { INK, Pen, RULE, SOFT, type Sheet } from "../draw";
import { M, header, num, ps, wide, type Opts } from "./shared";

const mm = 72 / 25.4, BLUE = "#8fb3cf", BLUE2 = "#5d8db3", PINK = "#e08a98";
const tone = (o: Opts, strong = false) => (o.color === "black" ? INK : o.color === "gray" ? (strong ? SOFT : RULE) : strong ? BLUE2 : BLUE);

export function lined(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), gap = o.rule === "wide" ? (72 * 11) / 32 : o.rule === "narrow" ? 18 : (72 * 9) / 32;
  for (let y = 90; y <= p.h - 30; y += gap) p.line(0, y, p.w, y, 0.7, tone(o));
  if (o.margin !== "no") p.line(90, 0, 90, p.h, 0.9, PINK);
  return [p.done()];
}

export const GRID: Record<string, [number, string]> = {
  "1in": [72, "1 inch"],
  half: [36, "1/2 inch"],
  quarter: [18, "1/4 inch"],
  fifth: [14.4, "1/5 inch"],
  cm: [10 * mm, "1 cm"],
  "5mm": [5 * mm, "5 mm"],
};
const field = (p: Pen, s: number) => {
  const cols = Math.floor((p.w - 36) / s + 1e-6), rows = Math.floor((p.h - 36) / s + 1e-6);
  return { cols, rows, x0: (p.w - cols * s) / 2, y0: (p.h - rows * s) / 2 };
};

export function graph(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), s = (GRID[String(o.grid)] ?? GRID.quarter)[0], { cols, rows, x0, y0 } = field(p, s), heavy = num(o.heavy, 0, 10, 0);
  for (const strong of [false, true]) {
    for (let i = 0; i <= cols; i++) if ((!!heavy && i % heavy === 0) === strong) p.line(x0 + i * s, y0, x0 + i * s, y0 + rows * s, strong ? 1.1 : 0.5, tone(o, strong));
    for (let i = 0; i <= rows; i++) if ((!!heavy && i % heavy === 0) === strong) p.line(x0, y0 + i * s, x0 + cols * s, y0 + i * s, strong ? 1.1 : 0.5, tone(o, strong));
  }
  if (o.axes === "yes") {
    const cx = x0 + Math.round(cols / 2) * s, cy = y0 + Math.round(rows / 2) * s;
    p.line(cx, y0, cx, y0 + rows * s, 1.6).line(x0, cy, x0 + cols * s, cy, 1.6);
  }
  return [p.done()];
}

export function dots(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), s = o.grid === "quarter" ? 18 : 5 * mm, { cols, rows, x0, y0 } = field(p, s), fill = o.color === "black" ? INK : o.color === "blue" ? BLUE2 : RULE;
  for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) p.circle(x0 + i * s, y0 + j * s, 0.8, { fill });
  return [p.done()];
}

export function iso(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), s = 18, h = (s * Math.sqrt(3)) / 2, cols = Math.floor((p.w - 36) / h), x0 = (p.w - cols * h) / 2, x1 = x0 + cols * h, y0 = 18, rows = Math.floor((p.h - 36) / s), y1 = y0 + rows * s;
  for (let i = 0; i <= cols; i++) p.line(x0 + i * h, y0, x0 + i * h, y1, 0.5, tone(o));
  // Slanted lines run at 30 degrees, clipped to the frame.
  const k = 1 / Math.sqrt(3), rise = (x1 - x0) * k;
  const slant = (yl: number, dir: 1 | -1) => {
    const at = (x: number) => yl + dir * (x - x0) * k, hit = (y: number) => x0 + (dir * (y - yl)) / k;
    const a = Math.max(x0, Math.min(hit(y0), hit(y1))), b = Math.min(x1, Math.max(hit(y0), hit(y1)));
    if (b - a > 0.5) p.line(a, at(a), b, at(b), 0.5, tone(o));
  };
  const extra = Math.ceil(rise / s);
  for (let i = -extra; i <= rows; i++) slant(y0 + i * s, 1);
  for (let i = 0; i <= rows + extra; i++) slant(y0 + i * s, -1);
  return [p.done()];
}

export function hex(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), s = o.size === "small" ? 9 : 18, w = s * Math.sqrt(3), cols = Math.floor((p.w - 36) / w - 0.5), rows = Math.floor((p.h - 36 - s / 2) / (1.5 * s));
  const x0 = (p.w - (cols + 0.5) * w) / 2, y0 = (p.h - rows * 1.5 * s - s / 2) / 2, seen = new Set<string>();
  const edge = (xa: number, ya: number, xb: number, yb: number) => {
    const k = [xa + xb, ya + yb].map((v) => Math.round(v * 5)).join();
    if (!seen.has(k)) p.line(xa, ya, xb, yb, 0.6, tone(o));
    seen.add(k);
  };
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      const x = x0 + c * w + (r % 2 ? w / 2 : 0), y = y0 + r * 1.5 * s;
      const v = [[x + w / 2, y], [x + w, y + s / 2], [x + w, y + 1.5 * s], [x + w / 2, y + 2 * s], [x, y + 1.5 * s], [x, y + s / 2]];
      v.forEach(([a, b], i) => edge(a, b, v[(i + 1) % 6][0], v[(i + 1) % 6][1]));
    }
  return [p.done()];
}

export function music(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), n = num(o.staves, 6, 14, 12), g = 6.2, top = 60, gap = (p.h - top - M - 4 * g) / (n - 1);
  for (let i = 0; i < n; i++) {
    const y = top + gap * i;
    for (let k = 0; k < 5; k++) p.line(M, y + k * g, p.w - M, y + k * g, 0.6);
    p.line(M, y, M, y + 4 * g, 0.8).line(p.w - M, y, p.w - M, y + 4 * g, 0.8);
  }
  return [p.done()];
}

export function cornell(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), top = 72, cue = 180, sum = p.h - 144;
  p.text(M, 46, "Topic", 10, { c: SOFT }).text(p.w - 190, 46, "Date", 10, { c: SOFT });
  if (o.lines !== "no") for (let y = top + 40; y < sum - 8; y += 20.25) p.line(cue, y, p.w - M, y, 0.6, tone(o));
  p.line(M, top, p.w - M, top, 1.25).line(cue, top, cue, sum, 1.25).line(M, sum, p.w - M, sum, 1.25);
  p.text(M, top + 17, "Cues", 10, { c: SOFT }).text(cue + 10, top + 17, "Notes", 10, { c: SOFT }).text(M, sum + 18, "Summary", 10, { c: SOFT });
  return [p.done()];
}

// Blue headline, dashed midline halfway, red baseline: the US primary paper layout.
function guide(p: Pen, y: number, h: number) {
  p.line(M, y, p.w - M, y, 0.8, BLUE2).line(M, y + h / 2, p.w - M, y + h / 2, 0.8, BLUE2, [4, 4]).line(M, y + h, p.w - M, y + h, 0.9, "#d9566b");
}

export function handwriting(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), h = o.height === "large" ? 54 : o.height === "small" ? 27 : 36;
  let y = 92;
  p.text(M, 58, "Name", 10, { c: SOFT }).line(M + 32, 60, p.w / 2, 60, 0.75, RULE);
  if (o.picture === "yes") {
    p.rect(M, 78, p.w - 2 * M, 262, { stroke: RULE, sw: 1 });
    y = 368;
  }
  for (; y + h <= p.h - M + 6; y += h * 1.55) guide(p, y, h);
  return [p.done()];
}

const TRACE = "#b4bfbb", CAP = 0.72; // Andika capital height as a share of font size
const SETS: Record<string, [string, string]> = {
  upper: ["Trace the capital letters", "ABCDEFGHIJKLMNOPQRSTUVWXYZ"],
  lower: ["Trace the lowercase letters", "abcdefghijklmnopqrstuvwxyz"],
  numbers: ["Trace the numbers", "0123456789"],
};

export function trace(o: Opts): Sheet[] {
  const set = String(o.set), h = 38, fs = h / CAP, word = String(o.text ?? "").trim().slice(0, 14), mid = { font: "school" as const, align: "middle" as const };
  if (set === "name" || set === "letter") {
    const p = new Pen(ps(o)), L = (word[0] ?? "A").toUpperCase(), text = word || "Name", sub = "Trace the gray letters, then write on your own.";
    header(p, set === "name" ? "Name tracing" : `Trace the letter ${L}`, sub, set === "letter");
    const room = p.w - 2 * M - 12, size = Math.min(fs, room / wide(text)), tw = wide(text) * size, reps = Math.max(1, Math.floor((room + 22) / (tw + 22))), unit = reps > 1 ? (room - tw) / (reps - 1) : 0;
    for (let r = 0, y = 102; y + h <= p.h - M - 14; y += h * 1.78, r++) {
      guide(p, y, h);
      if (set === "name") {
        if (r < 6) for (let k = 0; k < reps; k++) p.text(M + 6 + k * unit, y + h, text, size, { font: "school", c: r || k ? TRACE : INK });
      } else if (r % 3 < 2) for (let k = 0; k < 8; k++) p.text(M + 34 + k * 67, y + h, r % 3 ? L.toLowerCase() : L, fs, { ...mid, c: k ? TRACE : INK });
    }
    return [p.done()];
  }
  const [title, chars] = SETS[set] ?? SETS.upper, per = 9, pages = Math.ceil(chars.length / per), out: Sheet[] = [];
  for (let pg = 0; pg < pages; pg++) {
    const p = new Pen(ps(o));
    header(p, title, pages > 1 ? `Page ${pg + 1} of ${pages}` : "");
    [...chars.slice(pg * per, pg * per + per)].forEach((ch, i) => {
      const y = 102 + i * h * 1.78;
      guide(p, y, h);
      for (let k = 0; k < 6; k++) p.text(M + 34 + k * 67, y + h, ch, fs, { ...mid, c: k ? TRACE : INK });
    });
    out.push(p.done());
  }
  return out;
}
