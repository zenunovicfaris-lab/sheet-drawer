import { DAYS, MONTHS, daysIn, dow, holidays } from "../dates";
import { FAINT, INK, Pen, RED, RULE, SOFT, WASH, type Sheet } from "../draw";
import { M, num, ps, wide, type Opts } from "./shared";

const wrap = (s: string, max: number) => {
  const out: string[] = [];
  for (const w of s.split(" ")) {
    const l = out[out.length - 1];
    if (l && (l + " " + w).length <= max) out[out.length - 1] = l + " " + w;
    else out.push(w);
  }
  return out;
};

/** Reads "14 Dentist, 22 Game at 6" into days and notes. */
export const ownDates = (s: string): [number, string][] => s.split(/[,;\n]/).flatMap((t): [number, string][] => { const q = /^\s*(\d{1,2})\s+(\S.*?)\s*$/.exec(t); return q && Number(q[1]) <= 31 ? [[Number(q[1]), q[2].split(" ").map((w) => w.slice(0, 12)).join(" ")]] : []; });

export function month(o: Opts): Sheet[] {
  const land = o.turn !== "portrait", p = new Pen(ps(o), land), blank = o.mode === "blank";
  const y = num(o.year, 1900, 2199, 2027), m = num(o.month, 1, 12, 1), mon = o.start === "mon" ? 1 : 0, notes = o.notes === "yes";
  const big = land ? 38 : 34, top = M + big + 8, pad = land ? 6 : 4;
  if (blank) p.text(M, M + big * 0.78, "Month", 12, { c: SOFT }).line(M + 42, M + big * 0.82, p.w / 2, M + big * 0.82, 0.75, RULE);
  else p.text(M, M + big * 0.78, MONTHS[m - 1], big, { bold: true, font: "book" }).text(p.w - M, M + big * 0.78, y, big, { align: "end", bold: true, font: "book" });

  const off = blank ? 0 : (dow(y, m, 1) - mon + 7) % 7, n = blank ? 35 : daysIn(y, m), rows = Math.ceil((off + n) / 7);
  const cw = (p.w - 2 * M) / 7, y0 = top + 22, foot = notes ? (land ? 80 : 150) : 0, ch = (p.h - M - y0 - foot) / rows;
  for (let i = 0; i < 7; i++) p.text(M + cw * i + pad, top + 14, DAYS[(i + mon) % 7].slice(0, land ? 9 : 3), 10.5, { bold: true });
  for (let i = 0; i < rows * 7; i++) {
    const d = i - off + 1;
    if (!blank && (d < 1 || d > n)) p.rect(M + (i % 7) * cw, y0 + Math.floor(i / 7) * ch, cw, ch, { fill: WASH });
  }
  for (let c = 0; c <= 7; c++) p.line(M + c * cw, y0, M + c * cw, y0 + rows * ch, 0.75, RULE);
  for (let r = 0; r <= rows; r++) p.line(M, y0 + r * ch, p.w - M, y0 + r * ch, r ? 0.75 : 1.75, r ? RULE : INK);

  if (!blank) {
    const mine = ownDates(String(o.events ?? "")), hs = o.holidays !== "no" ? holidays(y).filter((h) => h.m === m) : [], fs = land ? 10.5 : 8.5;
    for (let d = 1; d <= n; d++) {
      const i = off + d - 1, x = M + (i % 7) * cw + pad, yy = y0 + Math.floor(i / 7) * ch, here = hs.filter((h) => h.d === d);
      p.text(x, yy + (land ? 20 : 18), d, land ? 17 : 15, { bold: true, c: here.some((h) => h.federal) ? RED : INK });
      const lines = here.flatMap((h) => wrap(h.short, Math.floor((cw - 8) / (fs * 0.53))).map((s) => ({ s, c: h.federal ? RED : SOFT })));
      const room = Math.max(0, Math.floor((ch - (land ? 24 : 21)) / (fs + 1.5)) - lines.length);
      lines.unshift(...mine.filter((q) => q[0] === d).flatMap((q) => wrap(q[1], Math.floor((cw - 8) / (fs * 0.56)))).slice(0, room).map((s) => ({ s, c: INK })));
      lines.forEach((l, k) => p.text(x, yy + ch - 7 - (lines.length - 1 - k) * (fs + 1.5), l.s, fs, { c: l.c }));
    }
  }
  if (notes) {
    const ny = y0 + rows * ch + 20;
    p.text(M, ny, "Notes", 10, { bold: true });
    for (let k = ny + 20; k <= p.h - M + 2; k += 20) p.line(M, k, p.w - M, k, 0.75, FAINT);
  }
  return [p.done()];
}

export function year(o: Opts): Sheet[] {
  const land = o.turn === "landscape", p = new Pen(ps(o), land), y = num(o.year, 1900, 2199, 2027), mon = o.start === "mon" ? 1 : 0, hol = o.holidays !== "no";
  const cols = land ? 4 : 3, rows = 12 / cols, a = num(o.from, 1, 12, 1), yOf = (m: number) => (m < a ? y + 1 : y);
  const hs = [...holidays(y).filter((h) => h.m >= a), ...(a > 1 ? holidays(y + 1).filter((h) => h.m < a) : [])].filter((h) => h.federal);
  p.text(M, M + 30, a > 1 ? `${y}–${y + 1}` : y, 42, { bold: true, font: "book" });
  if (a > 1) p.text(p.w - M, M + 28, "School year", 15, { align: "end", bold: true, font: "book" });
  const listH = hol ? (land ? 50 : 80) : 0, top = M + 48, gx = 24, w = (p.w - 2 * M - gx * (cols - 1)) / cols, h = (p.h - top - M - listH) / rows, cw = w / 7;
  for (let k = 0; k < 12; k++) {
    const m = ((a - 1 + k) % 12) + 1, yr = yOf(m), x = M + (k % cols) * (w + gx), yy = top + Math.floor(k / cols) * h, lh = Math.min((h - 42) / 6, 20);
    p.text(x, yy + 14, MONTHS[m - 1], 13, { bold: true, font: "book" }).line(x, yy + 20, x + w, yy + 20, 1.25);
    for (let i = 0; i < 7; i++) p.text(x + cw * (i + 0.5), yy + 31, DAYS[(i + mon) % 7][0], 7.5, { align: "middle", c: SOFT });
    const off = (dow(yr, m, 1) - mon + 7) % 7;
    for (let d = 1; d <= daysIn(yr, m); d++) {
      const i = off + d - 1, f = hol && hs.some((q) => q.m === m && q.d === d);
      p.text(x + cw * ((i % 7) + 0.5), yy + 31 + lh * (Math.floor(i / 7) + 1), d, 9, { align: "middle", bold: f, c: f ? RED : INK });
    }
  }
  if (hol) {
    const c = land ? 4 : 3, per = Math.ceil(hs.length / c), bw = (p.w - 2 * M + gx) / c, y1 = p.h - M - listH + 20;
    hs.forEach((q, i) => p.text(M + Math.floor(i / per) * bw, y1 + (i % per) * (land ? 12 : 15), `${MONTHS[q.m - 1].slice(0, 3)} ${q.d}  ${q.short}`, land ? 8.5 : 9, { c: RED }));
  }
  return [p.done()];
}

const hour = (h: number) => `${((h + 11) % 12) + 1} ${h % 24 < 12 ? "am" : "pm"}`;

export function week(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), mon = o.start === "mon" ? 1 : 0, hours = o.hours === "yes";
  p.text(M, 60, "Weekly planner", 25, { bold: true, font: "book" }).text(p.w - M - 205, 58, "Week of", 10, { c: SOFT }).line(p.w - M - 162, 60, p.w - M, 60, 0.75, RULE);
  const lx = hours ? 40 : 0, cw = (p.w - 2 * M - lx) / 7, y0 = 104, bot = p.h - M;
  for (let i = 0; i < 7; i++) p.text(M + lx + cw * i + 6, y0 - 7, DAYS[(i + mon) % 7], 10.5, { bold: true });
  const rh = hours ? (bot - y0) / 14 : 26;
  for (let k = 1; y0 + rh * k < bot - 1; k++) p.line(M + (hours ? lx : 0), y0 + rh * k, p.w - M, y0 + rh * k, 0.5, FAINT);
  if (hours) for (let k = 0; k < 14; k++) p.text(M, y0 + rh * k + 13, hour(7 + k), 8.5, { c: SOFT });
  for (let i = 0; i <= 7; i++) p.line(M + lx + cw * i, y0, M + lx + cw * i, bot, 0.75, RULE);
  p.line(M, bot, p.w - M, bot, 0.75, RULE).line(M, y0, p.w - M, y0, 1.75);
  return [p.done()];
}

export function day(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), from = num(o.from, 4, 12, 6), top = 96, bot = p.h - M, split = M + (p.w - 2 * M) * 0.54;
  p.text(M, 60, "Daily planner", 25, { bold: true, font: "book" }).text(p.w - M - 188, 58, "Date", 10, { c: SOFT }).line(p.w - M - 162, 60, p.w - M, 60, 0.75, RULE);
  p.text(M, top, "Schedule", 12, { bold: true });
  const n = 15, rh = (bot - top - 8) / n;
  for (let i = 0; i < n; i++) {
    const yy = top + 8 + rh * i;
    p.text(M, yy + 15, hour(from + i), 9, { c: SOFT }).line(M, yy + rh, split - 18, yy + rh, 0.6, FAINT);
  }
  p.line(M, top + 8, split - 18, top + 8, 1.5);
  const box = (t: string, a: number, b: number, check: boolean) => {
    p.text(split, a, t, 12, { bold: true }).line(split, a + 8, p.w - M, a + 8, 1.5);
    for (let k = a + 34; k <= b; k += 26) {
      if (check) p.rect(split, k - 15, 11, 11, { stroke: SOFT, sw: 0.9 });
      p.line(split + (check ? 19 : 0), k, p.w - M, k, 0.6, FAINT);
    }
  };
  box("Top three", top, top + 86, true);
  box("To do", top + 122, top + 416, true);
  box("Notes", top + 448, bot, false);
  return [p.done()];
}

export function todo(o: Opts): Sheet[] {
  const title = String(o.title || "To do").slice(0, 28);
  const p = new Pen(ps(o)), cols = num(o.cols, 1, 2, 1), g = 24, w = (p.w - 2 * M - g * (cols - 1)) / cols;
  p.text(M, 64, title, Math.min(26, (p.w - 2 * M) / wide(title, "book-bold")), { bold: true, font: "book" }).line(M, 76, p.w - M, 76, 1.75);
  for (let c = 0; c < cols; c++)
    for (let k = 108; k <= p.h - M; k += 27) {
      const x = M + c * (w + g);
      p.rect(x, k - 15, 13, 13, { stroke: SOFT, sw: 1 }).line(x + 22, k, x + w, k, 0.6, RULE);
    }
  return [p.done()];
}

export function habit(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), n = num(o.habits, 5, 20, 12), y0 = 106, lx = 160, cw = (p.w - 2 * M - lx) / 31, rh = (p.h - M - y0) / n;
  p.text(M, 60, "Habit tracker", 25, { bold: true, font: "book" }).text(p.w - M - 198, 58, "Month", 10, { c: SOFT }).line(p.w - M - 162, 60, p.w - M, 60, 0.75, RULE);
  p.text(M, y0 - 7, "Habit", 10.5, { bold: true });
  for (let d = 1; d <= 31; d++) p.text(M + lx + cw * (d - 0.5), y0 - 7, d, 8, { align: "middle", c: SOFT });
  for (let d = 0; d <= 31; d++) p.line(M + lx + cw * d, y0, M + lx + cw * d, p.h - M, 0.6, RULE);
  for (let r = 0; r <= n; r++) p.line(M, y0 + rh * r, p.w - M, y0 + rh * r, r ? 0.6 : 1.75, r ? RULE : INK);
  return [p.done()];
}
