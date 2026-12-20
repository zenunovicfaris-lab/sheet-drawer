import { INK, Pen, RED, RULE, SOFT, WASH, type Sheet } from "../draw";
import { M, header, num, ps, rng, wide, type Opts } from "./shared";

const SCHOOL = { font: "school" as const };
const seedOf = (o: Opts) => num(o.seed, 1, 999999, 1);
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : Math.abs(a));

/** A piece of a problem: plain text, a fraction, a box to fill in, or an answer line. */
type Bit = string | { n: number | string; d: number | string } | { box: string } | { line: number; a: string };
export type Item = { bits: Bit[]; ans: string };
type Maker = { name: string; tip: string; cols: number; rows: number; make: (I: (a: number, b: number) => number, r: () => number) => Item };
const F = (n: number | string, d: number | string): Bit => ({ n, d });
const frac = (n: number, d: number) => { const g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? `${n}` : n > d ? `${Math.floor(n / d)} ${n % d}/${d}` : `${n}/${d}`; };
const money = (c: number) => `$${Math.floor(c / 100)}.${String(c % 100).padStart(2, "0")}`;
const comma = (n: number) => n.toLocaleString("en-US");
const cmp = (a: number, b: number) => (a < b ? "<" : a > b ? ">" : "=");
const near = (I: (a: number, b: number) => number, lo: number, hi: number) => { const a = I(lo, hi); return [a, I(0, 5) ? Math.min(hi, Math.max(lo, a + I(-12, 12))) : a]; };
const round = (u: number, lo: number, hi: number, name: string): Maker => ({ name, tip: "Write the rounded number on the line.", cols: 3, rows: 12, make: (I) => { let n = I(lo, hi); if (n % u === 0) n += 1; return { bits: [comma(n), { line: 58, a: comma(Math.floor(n / u + 0.5) * u) }], ans: comma(Math.floor(n / u + 0.5) * u) }; } });
const compare = (lo: number, hi: number, name: string): Maker => ({ name, tip: "Write <, > or = in the box.", cols: 3, rows: 12, make: (I) => { const [a, b] = near(I, lo, hi); return { bits: [String(a), { box: cmp(a, b) }, String(b)], ans: cmp(a, b) }; } });
const eq = (bits: Bit[], ans: string, w = 52): Item => ({ bits: [...bits, "=", { line: w, a: ans }], ans });
const PF = [2, 3, 4, 5, 6, 8, 10, 12];

export const DRILLS: Record<string, Maker> = {
  compare20: compare(0, 20, "Comparing numbers to 20"),
  compare100: compare(10, 99, "Comparing 2-digit numbers"),
  compare1000: compare(100, 999, "Comparing 3-digit numbers"),
  round10: round(10, 11, 99, "Rounding to the nearest 10"),
  round100: round(100, 101, 999, "Rounding to the nearest 100"),
  round1000: round(1000, 1001, 99999, "Rounding to the nearest 1,000"),
  missing: { name: "Missing addends within 20", tip: "Which number is missing?", cols: 3, rows: 12, make: (I, r) => { const t = I(5, 20), a = I(1, t - 1), m = String(t - a); return { bits: r() < 0.5 ? [String(a), "+", { box: m }, "=", String(t)] : [{ box: m }, "+", String(a), "=", String(t)], ans: m }; } },
  expanded: { name: "Expanded form", tip: "Write each number as hundreds + tens + ones.", cols: 2, rows: 12, make: (I) => { const n = I(101, 999), p = [Math.floor(n / 100) * 100, Math.floor((n % 100) / 10) * 10, n % 10].filter(Boolean).join(" + "); return eq([String(n)], p, 150); } },
  evenodd: { name: "Even and odd numbers", tip: "Write even or odd.", cols: 3, rows: 12, make: (I) => { const n = I(1, 99), a = n % 2 ? "odd" : "even"; return { bits: [String(n), { line: 62, a }], ans: a }; } },
  fsame: { name: "Adding fractions, same denominator", tip: "Write each answer in lowest terms.", cols: 3, rows: 8, make: (I) => { const d = PF[I(1, 7)], a = I(1, d - 1), b = I(1, d - 1); return eq([F(a, d), "+", F(b, d)], frac(a + b, d)); } },
  fsub: { name: "Subtracting fractions, same denominator", tip: "Write each answer in lowest terms.", cols: 3, rows: 8, make: (I) => { const d = PF[I(1, 7)], a = I(2, d), b = I(1, a - 1); return eq([F(a, d), "−", F(b, d)], frac(a - b, d)); } },
  fdiff: { name: "Adding fractions, different denominators", tip: "Find a common denominator first. Write each answer in lowest terms.", cols: 3, rows: 8, make: (I) => { let d = 2, e = 2; while (d === e) { d = PF[I(0, 6)]; e = PF[I(0, 6)]; } const a = I(1, d - 1), b = I(1, e - 1); return eq([F(a, d), "+", F(b, e)], frac(a * e + b * d, d * e)); } },
  fmul: { name: "Multiplying fractions", tip: "Write each answer in lowest terms.", cols: 3, rows: 8, make: (I) => { const d = PF[I(0, 6)], e = PF[I(0, 6)], a = I(1, d - 1), b = I(1, e - 1); return eq([F(a, d), "×", F(b, e)], frac(a * b, d * e)); } },
  fdiv: { name: "Dividing fractions", tip: "Turn the second fraction over and multiply. Write each answer in lowest terms.", cols: 3, rows: 8, make: (I) => { const d = PF[I(0, 6)], e = PF[I(0, 6)], a = I(1, d - 1), b = I(1, e - 1); return eq([F(a, d), "÷", F(b, e)], frac(a * e, d * b)); } },
  fsimple: { name: "Simplifying fractions", tip: "Write each fraction in lowest terms.", cols: 3, rows: 8, make: (I) => { let a = 1, d = 2; do { d = I(2, 9); a = I(1, d - 1); } while (gcd(a, d) > 1); const k = I(2, 6); return eq([F(a * k, d * k)], `${a}/${d}`); } },
  fequal: { name: "Equivalent fractions", tip: "Find the missing number.", cols: 3, rows: 8, make: (I, r) => { let a = 1, d = 2; do { d = I(2, 8); a = I(1, d - 1); } while (gcd(a, d) > 1); const k = I(2, 6), top = r() < 0.5; return { bits: [F(a, d), "=", top ? F("?", d * k) : F(a * k, "?"), { line: 40, a: String(top ? a * k : d * k) }], ans: String(top ? a * k : d * k) }; } },
  fcompare: { name: "Comparing fractions", tip: "Write <, > or = in the box.", cols: 3, rows: 8, make: (I, r) => { const d = PF[I(0, 7)], a = I(1, d - 1); if (r() < 0.2) { const k = I(2, 3); return { bits: [F(a, d), { box: "=" }, F(a * k, d * k)], ans: "=" }; } const e = PF[I(0, 7)], b = I(1, e - 1), c = cmp(a * e, b * d); return { bits: [F(a, d), { box: c }, F(b, e)], ans: c }; } },
  mixed: { name: "Improper fractions to mixed numbers", tip: "Write a whole number and a fraction.", cols: 3, rows: 8, make: (I) => { let a = 3, d = 2; do { d = I(2, 9); a = I(d + 1, d * 5); } while (gcd(a, d) > 1); return eq([F(a, d)], frac(a, d)); } },
  decadd: { name: "Adding decimals", tip: "Line up the decimal points on scratch paper.", cols: 2, rows: 12, make: (I) => { const a = I(101, 9999), b = I(101, 9999); return eq([(a / 100).toFixed(2), "+", (b / 100).toFixed(2)], ((a + b) / 100).toFixed(2), 70); } },
  decsub: { name: "Subtracting decimals", tip: "Line up the decimal points on scratch paper.", cols: 2, rows: 12, make: (I) => { const a = I(1000, 9999), b = I(101, a - 50); return eq([(a / 100).toFixed(2), "−", (b / 100).toFixed(2)], ((a - b) / 100).toFixed(2), 70); } },
  percent: { name: "Percent of a number", tip: "Every answer is a whole number.", cols: 2, rows: 12, make: (I) => { let p = 10, n = 10; do { p = [5, 10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 90][I(0, 11)]; n = I(2, 40) * 10; } while ((p * n) % 100); return eq([`${p}% of ${n}`], String((p * n) / 100)); } },
  intadd: { name: "Adding integers", tip: "Watch the signs.", cols: 3, rows: 12, make: (I) => { const a = I(-12, 12) || -5, b = -I(1, 12), s = (n: number) => (n < 0 ? `−${-n}` : String(n)); return eq([s(a), "+", `(${s(b)})`], s(a + b), 40); } },
  intsub: { name: "Subtracting integers", tip: "Taking away a negative is the same as adding.", cols: 3, rows: 12, make: (I, r) => { const a = I(-12, 12) || 6, b = r() < 0.7 ? -I(1, 12) : I(1, 12), s = (n: number) => (n < 0 ? `−${-n}` : String(n)); return eq([s(a), "−", b < 0 ? `(${s(b)})` : s(b)], s(a - b), 40); } },
  intmul: { name: "Multiplying integers", tip: "Two negatives make a positive.", cols: 3, rows: 12, make: (I, r) => { const a = I(2, 12) * (r() < 0.6 ? -1 : 1), b = I(2, 12) * (a > 0 || r() < 0.5 ? -1 : 1), s = (n: number) => (n < 0 ? `−${-n}` : String(n)); return eq([s(a), "×", b < 0 ? `(${s(b)})` : s(b)], s(a * b), 44); } },
  order: { name: "Order of operations", tip: "Parentheses first, then × and ÷, then + and −.", cols: 2, rows: 12, make: (I) => { const a = I(2, 9), b = I(2, 9), c = I(2, 9), k = I(0, 4); const [t, v] = k === 0 ? [`${a} + ${b} × ${c}`, a + b * c] : k === 1 ? [`(${a} + ${b}) × ${c}`, (a + b) * c] : k === 2 ? [`${a * b} ÷ ${a} + ${c}`, b + c] : k === 3 ? [`${a * b + c} − ${a} × ${b}`, c] : [`${a} × (${b + c} − ${c})`, a * b]; return eq([t], String(v)); } },
  equations: { name: "One-step equations", tip: "Find x.", cols: 2, rows: 12, make: (I) => { const x = I(2, 12), a = I(2, 12), k = I(0, 3), t = k === 0 ? `x + ${a} = ${x + a}` : k === 1 ? `x − ${a} = ${x}` : k === 2 ? `${a}x = ${a * x}` : `x ÷ ${a} = ${x}`, v = k === 1 ? x + a : k === 3 ? x * a : x; return { bits: [t, { line: 70, a: `x = ${v}` }], ans: String(v) }; } },
  change: { name: "Making change", tip: "How much change do you get back?", cols: 2, rows: 12, make: (I) => { const paid = [100, 500, 1000, 2000][I(0, 3)], c = I(Math.ceil(paid / 25), paid / 5 - 1) * 5; return { bits: [`Cost ${money(c)}, paid ${money(paid)}`, { line: 58, a: money(paid - c) }], ans: money(paid - c) }; } },
};

export function makeDrill(id: string, seed: number): Item[] {
  const d = DRILLS[id], r = rng(seed * 31 + id.length), I = (a: number, b: number) => a + Math.floor(r() * (b - a + 1)), out: Item[] = [], seen = new Set<string>();
  for (let t = 0; out.length < d.cols * d.rows; t++) { const q = d.make(I, r), k = JSON.stringify(q.bits); if (seen.has(k) && t < 900) continue; seen.add(k); out.push(q); }
  return out;
}
const slash = /^(?:(\d+) )?(\d+)\/(\d+)$/;
function write(p: Pen, x: number, y: number, bits: Bit[], fs: number, key: boolean) {
  const fr = (n: string, d: string, c: string, bold = false) => {
    const w = Math.max(wide(n), wide(d)) * fs * 0.86 + 5;
    p.text(x + w / 2, y - fs * 0.42, n, fs * 0.86, { ...SCHOOL, align: "middle", c, bold }).line(x, y - fs * 0.22, x + w, y - fs * 0.22, 1, c).text(x + w / 2, y + fs * 0.62, d, fs * 0.86, { ...SCHOOL, align: "middle", c, bold });
    x += w + 7;
  };
  for (const b of bits) {
    if (typeof b === "string") { p.text(x, y, b, fs, SCHOOL); x += wide(b) * fs + 7; }
    else if ("n" in b) fr(String(b.n), String(b.d), INK);
    else if ("box" in b) { const s = fs * 1.5; p.rect(x, y - fs * 1.08, s, s, { stroke: SOFT, sw: 1 }); if (key) p.text(x + s / 2, y, b.box, fs, { ...SCHOOL, bold: true, align: "middle", c: RED }); x += s + 7; }
    else if (!key) { p.line(x, y + 4, x + b.line, y + 4, 0.75, RULE); x += b.line; }
    else { const m = slash.exec(b.a); if (!m) p.text(x + 2, y, b.a, fs, { ...SCHOOL, bold: true, c: RED }); else { if (m[1]) { p.text(x + 2, y, m[1], fs, { ...SCHOOL, bold: true, c: RED }); x += wide(m[1]) * fs + 7; } fr(m[2], m[3], RED, true); } }
  }
}
export function drill(o: Opts): Sheet[] {
  const id = String(o.drill) in DRILLS ? String(o.drill) : "compare20", d = DRILLS[id], seed = seedOf(o), list = makeDrill(id, seed), fs = d.rows > 8 ? 17 : 18;
  const page = (key: boolean) => {
    const p = new Pen(ps(o)), top = 112, cw = (p.w - 2 * M) / d.cols, ch = (p.h - top - M + 12) / d.rows;
    header(p, d.name, key ? `Answer key, sheet ${seed}` : d.tip, !key);
    list.forEach((q, i) => { const x = M + (i % d.cols) * cw, y = top + Math.floor(i / d.cols) * ch + 10; p.text(x, y, `${i + 1}.`, 9.5, { c: SOFT }); write(p, x + 23, y, q.bits, fs, key); });
    return p.done();
  };
  return o.answers === "no" ? [page(false)] : [page(false), page(true)];
}

/** Division facts for one number, the mirror of the times table sheet. */
export function divide(o: Opts): Sheet[] {
  const t = num(o.by, 2, 12, 2), r = rng(seedOf(o) * 17 + t), q: number[] = [];
  while (q.length < 36) { const a = Array.from({ length: 12 }, (_, i) => i + 1); if (o.order !== "inorder") for (let i = 11; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } q.push(...a); }
  const page = (key: boolean) => {
    const p = new Pen(ps(o)), top = 100, cw = (p.w - 2 * M) / 3, rh = (p.h - M - top) / 12;
    header(p, `Dividing by ${t}`, key ? "Answer key" : `Ask what times ${t} makes the first number.`, !key);
    q.forEach((n, i) => { const x = M + Math.floor(i / 12) * cw, y = top + (i % 12) * rh + 26; p.text(x, y, `${n * t} ÷ ${t} =`, 18, SCHOOL); if (key) p.text(x + 120, y, n, 18, { ...SCHOOL, bold: true, c: RED, align: "middle" }); else p.line(x + 98, y + 4, x + 148, y + 4, 0.75, RULE); });
    return p.done();
  };
  return o.answers === "no" ? [page(false)] : [page(false), page(true)];
}

/** Cards print in pairs of pages. Backs are mirrored left to right, so they land behind their fronts when the sheet flips on its long edge. */
export function flash(o: Opts): Sheet[] {
  const t = num(o.table, 0, 12, 0), op = o.op === "add" ? "+" : "×", list: [number, number][] = [];
  if (t) for (let i = 1; i <= 12; i++) list.push([t, i]);
  else for (let a = 2; a <= 9; a++) for (let b = a; b <= 9; b++) list.push([a, b]);
  const out: Sheet[] = [], per = 12, cols = 3, rows = 4;
  for (let g = 0; g < list.length; g += per) {
    const set = list.slice(g, g + per);
    for (const back of [false, true]) {
      const p = new Pen(ps(o)), cw = (p.w - 2 * M) / cols, ch = (p.h - 2 * M) / rows;
      set.forEach(([a, b], i) => {
        const c = i % cols, x = M + (back ? cols - 1 - c : c) * cw, y = M + Math.floor(i / cols) * ch;
        if (back) p.text(x + cw / 2, y + ch / 2 + 18, op === "×" ? a * b : a + b, 52, { bold: true, font: "book", align: "middle" });
        else p.text(x + cw / 2, y + ch / 2 + 14, `${a} ${op} ${b}`, 40, { bold: true, font: "book", align: "middle" });
      });
      for (let c = 0; c <= cols; c++) p.line(M + c * cw, M, M + c * cw, p.h - M, 0.6, RULE, [4, 4]);
      for (let r = 0; r <= rows; r++) p.line(M, M + r * ch, p.w - M, M + r * ch, 0.6, RULE, [4, 4]);
      out.push(p.done());
    }
  }
  return out;
}

/** Rectangles to measure: area or perimeter. */
export function rects(o: Opts): Sheet[] {
  const area = o.find !== "perimeter", r = rng(seedOf(o) * 53), I = (a: number, b: number) => a + Math.floor(r() * (b - a + 1)), unit = ["in", "cm", "ft"], list = Array.from({ length: 9 }, () => { const w = I(3, 12), h = I(2, 9); return { w, h, u: unit[I(0, 2)] }; });
  const page = (key: boolean) => {
    const p = new Pen(ps(o)), top = 108, cw = (p.w - 2 * M) / 3, ch = (p.h - top - M) / 3;
    header(p, area ? "Area of rectangles" : "Perimeter of rectangles", key ? `Answer key, sheet ${seedOf(o)}` : area ? "Multiply length by width. Drawings are not to scale." : "Add all four sides. Drawings are not to scale.", !key);
    list.forEach(({ w, h, u }, i) => {
      const k = Math.min(118 / w, 92 / h), W = w * k, H = h * k, x = M + (i % 3) * cw + 22, y = top + Math.floor(i / 3) * ch + 12 + (92 - H) / 2, a = area ? `${w * h} sq ${u}` : `${2 * (w + h)} ${u}`;
      p.text(M + (i % 3) * cw, top + Math.floor(i / 3) * ch + 8, `${i + 1}.`, 9.5, { c: SOFT }).rect(x, y, W, H, { stroke: INK, sw: 1.5, fill: WASH });
      p.text(x + W / 2, y + H + 17, `${w} ${u}`, 13, { ...SCHOOL, align: "middle" }).text(x + W + 6, y + H / 2 + 5, `${h} ${u}`, 13, SCHOOL);
      const ay = top + Math.floor(i / 3) * ch + 162;
      p.text(x, ay, area ? "Area" : "Perimeter", 12, { c: SOFT });
      if (key) p.text(x + 62, ay, a, 15, { ...SCHOOL, bold: true, c: RED }); else p.line(x + 60, ay + 3, x + 140, ay + 3, 0.75, RULE);
    });
    return p.done();
  };
  return o.answers === "no" ? [page(false)] : [page(false), page(true)];
}

const COIN = { 25: ["Quarter", 21], 10: ["Dime", 15], 5: ["Nickel", 18], 1: ["Penny", 16] } as Record<number, [string, number]>;
export function coins(o: Opts): Sheet[] {
  const r = rng(seedOf(o) * 71), I = (a: number, b: number) => a + Math.floor(r() * (b - a + 1)), hard = o.level !== "easy";
  const list = Array.from({ length: 8 }, () => { const cs: number[] = []; for (const [v, m] of (hard ? [[25, 3], [10, 2], [5, 2], [1, 3]] : [[10, 3], [5, 2], [1, 4]]) as [number, number][]) for (let k = I(0, m); k > 0; k--) cs.push(v); if (!cs.length) cs.push(10, 1); return cs; });
  const page = (key: boolean) => {
    const p = new Pen(ps(o)), top = 106, cw = (p.w - 2 * M) / 2, ch = (p.h - top - M) / 4;
    header(p, "Counting coins", key ? `Answer key, sheet ${seedOf(o)}` : "Count the coins and write the total in cents.", !key);
    list.forEach((cs, i) => {
      const x0 = M + (i % 2) * cw, y0 = top + Math.floor(i / 2) * ch, sum = cs.reduce((a, b) => a + b, 0);
      p.text(x0, y0 + 8, `${i + 1}.`, 9.5, { c: SOFT });
      let x = x0 + 22, y = y0 + 24;
      for (const c of cs) { const R = COIN[c][1]; if (x + 2 * R > x0 + cw - 18) { x = x0 + 22; y += 46; } p.circle(x + R, y, R, { stroke: INK, sw: 1.25, fill: c === 1 ? "#f0c9a8" : WASH }).text(x + R, y + 4.5, `${c}¢`, R > 16 ? 13 : 11, { bold: true, align: "middle" }); x += 2 * R + 6; }
      const ay = y0 + ch - 30;
      if (key) p.text(x0 + 24, ay, `${sum}¢`, 18, { ...SCHOOL, bold: true, c: RED }); else p.line(x0 + 22, ay + 4, x0 + 92, ay + 4, 0.75, RULE).text(x0 + 97, ay + 2, "¢", 14, { c: SOFT });
    });
    return p.done();
  };
  return o.answers === "no" ? [page(false)] : [page(false), page(true)];
}

// ---------- reference charts
export function addchart(o: Opts): Sheet[] {
  const n = num(o.size, 10, 12, 10), p = new Pen(ps(o)), top = 84, s = (p.w - 2 * M) / (n + 2), h = Math.min(s * 1.2, (p.h - top - M) / (n + 2)), blank = o.fill === "blank";
  header(p, `Addition chart 0 to ${n}`, "", blank);
  p.rect(M, top, s * (n + 2), h, { fill: WASH }).rect(M, top + h, s, h * (n + 1), { fill: WASH });
  for (let i = 0; i <= n + 1; i++) for (let j = 0; j <= n + 1; j++) { const edge = !i || !j; if (edge || !blank) p.text(M + s * (j + 0.5), top + h * (i + 0.5) + 6, !i && !j ? "+" : edge ? i + j - 1 : i + j - 2, 17, { align: "middle", bold: edge }); }
  for (let i = 0; i <= n + 2; i++) p.line(M, top + h * i, M + s * (n + 2), top + h * i, i < 2 ? 1.4 : 0.6, i < 2 ? INK : RULE).line(M + s * i, top, M + s * i, top + h * (n + 2), i < 2 ? 1.4 : 0.6, i < 2 ? INK : RULE);
  return [p.done()];
}
export const roman = (n: number) => { let s = ""; for (const [v, t] of [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]] as [number, string][]) while (n >= v) { s += t; n -= v; } return s; };
export const prime = (n: number) => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
export function romanchart(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), top = 92, cw = (p.w - 2 * M) / 5, h = (p.h - top - M - 46) / 20;
  header(p, "Roman numerals 1 to 100", "", false);
  for (let i = 0; i < 100; i++) { const x = M + Math.floor(i / 20) * cw, y = top + (i % 20) * h; if (i % 2) p.rect(x, y, cw - 8, h, { fill: WASH }); p.text(x + 24, y + h / 2 + 5, i + 1, 13, { align: "end" }).text(x + 33, y + h / 2 + 5, roman(i + 1), 12.5, { bold: true, font: "book" }); }
  ["I = 1", "V = 5", "X = 10", "L = 50", "C = 100", "D = 500", "M = 1,000"].forEach((t, i) => p.text(M + i * 78, p.h - M - 8, t, 13, { bold: true }));
  return [p.done()];
}
export function primes(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), top = 92, s = (p.w - 2 * M) / 10, h = 56;
  header(p, "Prime numbers to 100", "The 25 shaded numbers can only be divided by 1 and themselves.", false);
  for (let i = 0; i < 100; i++) { const x = M + (i % 10) * s, y = top + Math.floor(i / 10) * h, q = prime(i + 1); p.rect(x, y, s, h, { stroke: RULE, fill: q ? "#ffe27a" : undefined }).text(x + s / 2, y + h / 2 + 7, i + 1, 19, { align: "middle", bold: q, c: q ? INK : SOFT }); }
  return [p.done()];
}
export function squares(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), top = 88, rows = 15, h = (p.h - top - M - 26) / rows, cw = (p.w - 2 * M) / 2;
  header(p, "Squares and cubes 1 to 30", "", false);
  for (let c = 0; c < 2; c++) { const x = M + c * cw, w = cw - (c ? 0 : 16); p.rect(x, top, w, 26, { fill: WASH }); ["n", "n × n", "n × n × n"].forEach((t, i) => p.text(x + [34, 120, w - 14][i], top + 17, t, 11, { bold: true, align: "end" })); for (let r = 0; r < rows; r++) { const n = c * 15 + r + 1, y = top + 26 + h * (r + 1); p.text(x + 34, y - h / 2 + 6, n, 15, { align: "end", bold: true }).text(x + 120, y - h / 2 + 6, n * n, 15, { align: "end" }).text(x + w - 14, y - h / 2 + 6, comma(n ** 3), 15, { align: "end", c: SOFT }).line(x, y, x + w, y, 0.6, RULE); } }
  return [p.done()];
}
