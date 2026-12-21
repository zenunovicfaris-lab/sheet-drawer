import { DAYS, MONTHS, daysIn, dow, holidays } from "../dates";
import { INK, Pen, RULE, SOFT, WASH, type Sheet } from "../draw";
import { M, header, num, ps, wide, type Opts } from "./shared";

const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
/** 3/8 → ".375", 1/6 → ".1666…". Long division to `places` digits, cut off (not rounded) with dots when it doesn't end. */
export function dec(n: number, d: number, places = 4) {
  let r = n % d, out = "";
  for (let i = 0; i < places && r; i++) { r *= 10; out += Math.floor(r / d); r %= d; }
  return `${n >= d ? Math.floor(n / d) : ""}.${out || "0"}${r ? "…" : ""}`;
}
/** Exact when it ends within two decimals (1/16 → 6.25%), otherwise one decimal (1/3 → 33.3%). */
export const pct = (n: number, d: number) => ((n * 10000) % d === 0 ? `${(n * 10000) / d / 100}%` : `${(Math.round((n / d) * 1000) / 10).toString()}%`);

/** Fractions with these denominators, lowest terms only, in order of size. */
export function fracs(dens: number[]) {
  const out: [number, number][] = [];
  for (const d of dens) for (let n = 1; n < d; n++) if (gcd(n, d) === 1) out.push([n, d]);
  return out.sort((a, b) => a[0] / a[1] - b[0] / b[1]);
}

export function decfrac(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), inch = o.set === "inch", top = 96;
  if (inch) {
    header(p, "Fractions of an inch to decimals and millimeters", "Every 64th from 1/64 to 1 inch", false);
    const cw = (p.w - 2 * M) / 2, h = (p.h - top - M) / 33, cols = [0, 0.34, 0.68];
    for (let c = 0; c < 2; c++) {
      const x = M + c * cw;
      ["Inch", "Decimal", "mm"].forEach((t, i) => p.text(x + 8 + cols[i] * (cw - 16), top + h * 0.7, t, 10, { bold: true, c: SOFT }));
      for (let i = 0; i < 32; i++) {
        const n = c * 32 + i + 1, g = gcd(n, 64), y = top + h * (i + 1);
        if (i % 2 === 0) p.rect(x + 2, y, cw - 10, h, { fill: WASH });
        const f = n === 64 ? "1" : `${n / g}/${64 / g}`, big = 64 / g <= 8;
        p.text(x + 8, y + h * 0.72, f, 11.5, big ? { bold: true, font: "book" } : {}).text(x + 8 + cols[1] * (cw - 16), y + h * 0.72, (n / 64).toFixed(6).replace(/0+$/, "").replace(/\.$/, ""), 11).text(x + 8 + cols[2] * (cw - 16), y + h * 0.72, ((n / 64) * 25.4).toFixed(3), 11);
      }
    }
    p.line(M + cw - 4, top, M + cw - 4, top + h * 33, 0.6, RULE);
    return [p.done()];
  }
  header(p, "Decimal to fraction chart", "Common fractions in lowest terms, smallest first", false);
  const all = fracs([2, 3, 4, 5, 6, 8, 10, 12, 16]), per = Math.ceil(all.length / 2), cw = (p.w - 2 * M) / 2, h = Math.min(30, (p.h - top - M) / (per + 1)), cols = [0, 0.33, 0.66];
  for (let c = 0; c < 2; c++) {
    const x = M + c * cw;
    ["Fraction", "Decimal", "Percent"].forEach((t, i) => p.text(x + 8 + cols[i] * (cw - 16), top + h * 0.7, t, 10, { bold: true, c: SOFT }));
    all.slice(c * per, c * per + per).forEach(([n, d], i) => {
      const y = top + h * (i + 1);
      if (i % 2 === 0) p.rect(x + 2, y, cw - 10, h, { fill: WASH });
      p.text(x + 8, y + h * 0.7, `${n}/${d}`, 14, { bold: true, font: "book" }).text(x + 8 + cols[1] * (cw - 16), y + h * 0.7, `0${dec(n, d)}`, 13).text(x + 8 + cols[2] * (cw - 16), y + h * 0.7, pct(n, d), 13);
    });
  }
  return [p.done()];
}

// ---------- kitchen
const ML_CUP = 236.588, ML_TSP = 4.92892;
const tsp = (t: number) => { const tb = Math.floor(t / 3), r = Math.round((t - tb * 3) * 100) / 100; return tb ? `${tb} tbsp${r ? ` + ${r} tsp` : ""}` : `${r} tsp`; };
export const KITCHEN_VOLUME: [string, number][] = [["1 cup", 48], ["3/4 cup", 36], ["2/3 cup", 32], ["1/2 cup", 24], ["1/3 cup", 16], ["1/4 cup", 12], ["1/8 cup", 6], ["1 tablespoon", 3], ["1 teaspoon", 1], ["1/2 teaspoon", 0.5]];
export const OVEN = [250, 275, 300, 325, 350, 375, 400, 425, 450, 475, 500].map((f) => [f, Math.round(((f - 32) * 5) / 9)] as const);
export function kitchen(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), metric = o.units !== "us";
  header(p, "Kitchen conversion chart", "US cups and spoons" + (metric ? ", with metric" : ""), false);
  let y = 100;
  const table = (title: string, head: string[], rows: (string | number)[][], widths: number[]) => {
    p.text(M, y, title, 14, { bold: true, font: "book" }); y += 10;
    const w = p.w - 2 * M, h = 18.5;
    head.forEach((t, i) => p.text(M + 8 + widths.slice(0, i).reduce((a, b) => a + b, 0) * w, y + 13.5, t, 9.5, { bold: true, c: SOFT }));
    y += h;
    rows.forEach((r, k) => {
      if (k % 2 === 0) p.rect(M, y, w, h, { fill: WASH });
      r.forEach((t, i) => p.text(M + 8 + widths.slice(0, i).reduce((a, b) => a + b, 0) * w, y + 13.5, t, 11, { bold: i === 0 }));
      y += h;
    });
    y += 26;
  };
  const vw = metric ? [0.22, 0.26, 0.17, 0.17, 0.18] : [0.26, 0.3, 0.22, 0.22];
  table("Cups and spoons", ["Measure", "Tablespoons", "Teaspoons", "Fluid ounces", ...(metric ? ["Milliliters"] : [])], KITCHEN_VOLUME.map(([name, t]) => [name, t >= 3 ? tsp(t) : "–", t, `${Math.round((t / 6) * 100) / 100}`, ...(metric ? [`${Math.round(t * ML_TSP)} ml`] : [])]), vw);
  table("Bigger amounts", ["Measure", "Cups", "Pints", "Fluid ounces", ...(metric ? ["Liters"] : [])], [["1 gallon", 16, 8, 128], ["1/2 gallon", 8, 4, 64], ["1 quart", 4, 2, 32], ["1 pint", 2, 1, 16]].map(([n, c, pt, fl]) => [n, c, pt, fl, ...(metric ? [`${(Math.round((Number(c) * ML_CUP) / 10) / 100).toFixed(2)} L`] : [])]), vw);
  if (metric) table("Weight", ["Ounces", "Pounds", "Grams"], [[1, "–", 28], [2, "1/8", 57], [4, "1/4", 113], [8, "1/2", 227], [12, "3/4", 340], [16, "1", 454], [32, "2", 907]].map(([oz, lb, g]) => [`${oz} oz`, lb === "–" ? "–" : `${lb} lb`, `${g} g`]), [0.3, 0.35, 0.35]);
  if (y < p.h - M - 70) {
    p.text(M, y, "Oven temperatures", 14, { bold: true, font: "book" }); y += 14;
    const cw = (p.w - 2 * M) / OVEN.length;
    OVEN.forEach(([f, c], i) => { p.rect(M + i * cw, y, cw - 3, 40, { fill: i % 2 ? undefined : WASH, stroke: RULE }).text(M + i * cw + cw / 2 - 1.5, y + 16, `${f}°F`, 10.5, { bold: true, align: "middle" }).text(M + i * cw + cw / 2 - 1.5, y + 32, `${c}°C`, 10.5, { align: "middle", c: SOFT }); });
  }
  return [p.done()];
}

// ---------- federal holidays
export function fedholidays(o: Opts): Sheet[] {
  const y = num(o.year, 2022, 2199, 2027), p = new Pen(ps(o)), list = holidays(y).filter((h) => h.federal), top = 100, h = (p.h - top - M - 40) / (list.length + 1), w = p.w - 2 * M, cols = [0, 0.48, 0.72];
  header(p, `Federal holidays ${y}`, "The 11 holidays set by federal law, with the day off when one lands on a weekend", false);
  ["Holiday", "Date", "Day off if it moves"].forEach((t, i) => p.text(M + 8 + cols[i] * w, top + h * 0.6, t, 10, { bold: true, c: SOFT }));
  list.forEach((d, i) => {
    const yy = top + h * (i + 1);
    if (i % 2 === 0) p.rect(M, yy, w, h, { fill: WASH });
    p.text(M + 8, yy + h * 0.55, d.name, Math.min(13, (cols[1] * w - 14) / wide(d.name, "book-bold")), { bold: true, font: "book" });
    p.text(M + 8 + cols[1] * w, yy + h * 0.55, `${DAYS[dow(y, d.m, d.d)].slice(0, 3)}, ${MONTHS[d.m - 1].slice(0, 3)} ${d.d}`, 13);
    p.text(M + 8 + cols[2] * w, yy + h * 0.55, d.observed ? d.observed.replace(/^(\w{3})\w*, (\w{3})\w* /, "$1, $2 ") : "", 13, { c: INK });
  });
  p.text(M, p.h - M - 8, "A holiday on Saturday is observed the Friday before, and one on Sunday the Monday after.", 10, { c: SOFT });
  if (dow(y + 1, 1, 1) === 6) p.text(M, p.h - M - 24, `New Year's Day ${y + 1} is a Saturday, so Friday, December 31, ${y} is a day off as well.`, 10, { bold: true });
  return [p.done()];
}

// ---------- julian (day of year)
export const dayOfYear = (y: number, m: number, d: number) => Math.round((Date.UTC(y, m - 1, d) - Date.UTC(y, 0, 0)) / 864e5);
export function julian(o: Opts): Sheet[] {
  const y = num(o.year, 1900, 2199, 2027), p = new Pen(ps(o)), top = 92, w = p.w - 2 * M, cw = w / 13, h = (p.h - top - M - 18) / 32;
  header(p, `Julian date calendar ${y}`, `Day of the year for every date. ${daysIn(y, 2) === 29 ? "Leap year: 366 days" : "365 days"}.`, false);
  p.rect(M, top, w, h, { fill: WASH });
  MONTHS.forEach((mo, i) => p.text(M + cw * (i + 1.5), top + h * 0.7, mo.slice(0, 3), 10.5, { bold: true, align: "middle" }));
  for (let d = 1; d <= 31; d++) {
    const yy = top + h * d;
    if (d % 2 === 0) p.rect(M, yy, w, h, { fill: WASH });
    p.text(M + cw / 2, yy + h * 0.7, d, 10.5, { bold: true, align: "middle", c: SOFT });
    for (let m = 1; m <= 12; m++) if (d <= daysIn(y, m)) p.text(M + cw * (m + 0.5), yy + h * 0.7, String(dayOfYear(y, m, d)).padStart(3, "0"), 10.5, { align: "middle" });
  }
  for (let i = 0; i <= 13; i++) p.line(M + cw * i, top, M + cw * i, top + h * 32, i === 1 ? 1 : 0.4, i === 1 ? INK : RULE);
  p.text(M, p.h - M - 2, `Short form YYDDD: March 1, ${y} is ${String(y).slice(2)}${String(dayOfYear(y, 3, 1)).padStart(3, "0")}.`, 10, { c: SOFT });
  return [p.done()];
}
