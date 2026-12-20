import W from "../widths.json";
import { Pen, RULE, SOFT, type PaperSize } from "../draw";

export type Opts = Record<string, string | number>;
export const M = 36; // half-inch margin, safe on home printers
export const ps = (o: Opts): PaperSize => (o.paper === "a4" ? "a4" : "letter");
export const num = (v: unknown, lo: number, hi: number, d: number) => {
  const x = Math.round(Number(v));
  return v !== "" && Number.isFinite(x) ? Math.min(hi, Math.max(lo, x)) : d;
};

/** Width of a line of text at size 1. */
export const wide = (s: string, font: keyof typeof W = "school") => [...s].reduce((a, c) => a + ((W[font] as Record<string, number>)[c] ?? 900), 0) / 1000;

export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function header(p: Pen, title: string, sub = "", name = true) {
  p.text(M, 60, title, Math.min(20, (p.w - 2 * M - (name ? 192 : 0)) / wide(title, "book-bold")), { bold: true, font: "book" });
  if (sub) p.text(M, 77, sub, 10, { c: SOFT });
  if (name) p.text(p.w - M - 178, 58, "Name", 10, { c: SOFT }).line(p.w - M - 148, 60, p.w - M, 60, 0.75, RULE);
}
