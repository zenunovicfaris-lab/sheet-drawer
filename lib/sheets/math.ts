import { INK, Pen, RED, RULE, SOFT, WASH, type Sheet } from "../draw";
import { M, header, num, ps, rng, type Opts } from "./shared";

const SCHOOL = { font: "school" as const };
const seedOf = (o: Opts) => num(o.seed, 1, 999999, 1);
const withKey = (o: Opts, mk: (answers: boolean) => Sheet) => (o.answers === "no" ? [mk(false)] : [mk(false), mk(true)]);

export function chart(o: Opts): Sheet[] {
  const n = num(o.size, 5, 20, 12), p = new Pen(ps(o), n > 15), fill = String(o.fill), r = rng(seedOf(o));
  header(p, `Multiplication chart 1 to ${n}`, fill === "full" ? "" : fill === "blank" ? "Fill in every product." : "Fill in the missing products.", fill !== "full");
  const top = fill === "full" ? 76 : 92, s = Math.min((p.w - 2 * M) / (n + 1), (p.h - top - M) / (n + 1)), h = Math.min(s * 1.2, (p.h - top - M) / (n + 1)), x0 = (p.w - s * (n + 1)) / 2, fs = Math.min(s * 0.44, 19);
  p.rect(x0, top, s * (n + 1), h, { fill: WASH }).rect(x0, top + h, s, h * n, { fill: WASH });
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= n; j++) {
      const cx = x0 + s * (j + 0.5), cy = top + h * (i + 0.5) + fs * 0.36, at = { align: "middle" as const };
      if (!i || !j) p.text(cx, cy, i || j || "×", fs, { ...at, bold: true });
      else if (fill === "full" || (fill === "some" && r() > 0.45)) p.text(cx, cy, i * j, fs, { ...at, bold: i === j, c: i === j ? RED : INK });
    }
  for (let i = 0; i <= n + 1; i++) {
    const w = i < 2 ? 1.5 : 0.6, c = i < 2 ? INK : RULE;
    p.line(x0, top + h * i, x0 + s * (n + 1), top + h * i, w, c).line(x0 + s * i, top, x0 + s * i, top + h * (n + 1), w, c);
  }
  return [p.done()];
}

export type Problem = { a: number; b: number; op: "+" | "−" | "×" | "÷"; ans: number; rem?: number };
export const SKILLS: Record<string, string> = {
  add10: "Addition within 10",
  add20: "Addition within 20",
  add2: "2-digit addition, no regrouping",
  add2r: "2-digit addition with regrouping",
  add3r: "3-digit addition with regrouping",
  sub10: "Subtraction within 10",
  sub20: "Subtraction within 20",
  sub2: "2-digit subtraction, no regrouping",
  sub2r: "2-digit subtraction with regrouping",
  sub3r: "3-digit subtraction with regrouping",
  addsub: "Mixed addition and subtraction",
  mul: "Multiplication facts to 12",
  mul21: "2-digit by 1-digit multiplication",
  mul31: "3-digit by 1-digit multiplication",
  mul22: "2-digit by 2-digit multiplication",
  div: "Division facts to 12",
  div21: "Long division, no remainders",
  divr: "Long division with remainders",
  mix: "Mixed facts, four operations",
};

export function makeProblems(skill: string, count: number, seed: number): Problem[] {
  const r = rng(seed), I = (a: number, b: number) => a + Math.floor(r() * (b - a + 1));
  const add = (a: number, b: number): Problem => ({ a, b, op: "+", ans: a + b });
  const sub = (a: number, b: number): Problem => ({ a, b, op: "−", ans: a - b });
  const mul = (a: number, b: number): Problem => ({ a, b, op: "×", ans: a * b });
  const div = (b: number, q: number, rem = 0): Problem => ({ a: b * q + rem, b, op: "÷", ans: q, rem });
  // Draw until the numbers fit the skill, so a sheet never mixes in the wrong type.
  const until = (draw: () => [number, number], ok: (a: number, b: number) => boolean): [number, number] => {
    for (;;) {
      const [a, b] = draw();
      if (ok(a, b)) return [a, b];
    }
  };
  const carry = (a: number, b: number) => (a % 10) + (b % 10) > 9;
  const borrow = (a: number, b: number) => a % 10 < b % 10;
  const one = (k: string): Problem => {
    switch (k) {
      case "add10": { const a = I(0, 10); return add(a, I(0, 10 - a)); }
      case "add2": return add(...until(() => [I(10, 89), I(10, 89)], (a, b) => !carry(a, b) && a + b < 100));
      case "add2r": return add(...until(() => [I(12, 98), I(12, 98)], carry));
      case "add3r": return add(...until(() => [I(105, 899), I(105, 899)], carry));
      case "sub10": { const a = I(1, 10); return sub(a, I(0, a)); }
      case "sub20": { const a = I(10, 20); return sub(a, I(1, a)); }
      case "sub2": return sub(...until(() => [I(21, 99), I(10, 98)], (a, b) => a > b && !borrow(a, b)));
      case "sub2r": return sub(...until(() => [I(21, 98), I(11, 89)], (a, b) => a > b && borrow(a, b)));
      case "sub3r": return sub(...until(() => [I(210, 998), I(105, 899)], (a, b) => a > b && borrow(a, b)));
      case "mul": return mul(I(0, 12), I(0, 12));
      case "mul21": return mul(I(12, 99), I(2, 9));
      case "mul31": return mul(I(102, 999), I(2, 9));
      case "mul22": return mul(I(11, 99), I(11, 99));
      case "div": return div(I(1, 12), I(1, 12));
      case "div21": return div(I(2, 9), I(11, 99));
      case "divr": { const b = I(3, 9); return div(b, I(11, 99), I(1, b - 1)); }
      case "addsub": return one(r() < 0.5 ? "add20" : "sub20");
      case "mix": return one(["add20", "sub20", "mul", "div"][I(0, 3)]);
      default: { const a = I(1, 19); return add(a, I(1, 20 - a)); }
    }
  };
  const out: Problem[] = [], seen = new Set<string>();
  for (let tries = 0; out.length < count; tries++) {
    const q = one(skill), k = q.a + q.op + q.b;
    if (seen.has(k) && tries < count * 40) continue;
    seen.add(k);
    out.push(q);
  }
  return out;
}

type Style = "stack" | "long" | "row";
const styleOf = (s: string): Style => (s === "div21" || s === "divr" ? "long" : s === "div" || s === "mix" ? "row" : "stack");

export function arithmetic(o: Opts): Sheet[] {
  const skill = String(o.skill) in SKILLS ? String(o.skill) : "add20", style = styleOf(skill), seed = seedOf(o);
  const tall = skill === "mul22", cols = style === "stack" ? 5 : 3, rows = style === "row" ? 15 : style === "long" ? 4 : tall ? 4 : 5;
  const list = makeProblems(skill, cols * rows, seed);
  return withKey(o, (answers) => {
    const p = new Pen(ps(o)), top = 106, cw = (p.w - 2 * M) / cols, ch = (p.h - top - M + 8) / rows, fs = style === "row" ? 16 : 22;
    header(p, SKILLS[skill], answers ? `Answer key, sheet ${seed}` : `Sheet ${seed}`, !answers);
    list.forEach((q, i) => {
      const x = M + (i % cols) * cw, y = top + Math.floor(i / cols) * ch, red = { ...SCHOOL, bold: true, c: RED };
      if (style === "row") {
        p.text(x, y + 12, `${i + 1}.`, 9.5, { c: SOFT }).text(x + 24, y + 12, `${q.a} ${q.op} ${q.b} =`, fs, SCHOOL);
        if (answers) p.text(x + 128, y + 12, q.ans, fs, { ...red, align: "middle" });
        else p.line(x + 106, y + 15, x + 150, y + 15, 0.75, RULE);
        return;
      }
      p.text(x, y + 8, `${i + 1}.`, 9.5, { c: SOFT });
      if (style === "stack") {
        const rx = x + cw * 0.74;
        p.text(rx, y + fs, q.a, fs, { ...SCHOOL, align: "end" }).text(rx, y + fs * 2.25, q.b, fs, { ...SCHOOL, align: "end" });
        p.text(rx - fs * 2.75, y + fs * 2.25, q.op, fs, SCHOOL).line(rx - fs * 2.8, y + fs * 2.6, rx + 4, y + fs * 2.6, 1);
        if (answers) p.text(rx, y + fs * 3.75, q.ans, fs, { ...red, align: "end" });
      } else {
        const dx = x + 46, yy = y + fs * 2.6, w = String(q.a).length * fs * 0.6 + 16;
        p.text(dx - 7, yy, q.b, fs, { ...SCHOOL, align: "end" }).text(dx + 7, yy, q.a, fs, SCHOOL);
        p.line(dx, yy - fs * 1.15, dx, yy + fs * 0.3, 1.1).line(dx, yy - fs * 1.15, dx + w, yy - fs * 1.15, 1.1);
        if (answers) p.text(dx + 7, yy - fs * 1.45, q.ans + (q.rem ? ` R${q.rem}` : ""), fs, red);
      }
    });
    return p.done();
  });
}

export function table(o: Opts): Sheet[] {
  const t = num(o.table, 2, 20, 2), r = rng(seedOf(o)), facts = Array.from({ length: 12 }, (_, i) => i + 1), drill: number[] = [];
  while (drill.length < 36) {
    const a = [...facts];
    if (o.order !== "inorder")
      for (let i = 11; i > 0; i--) {
        const j = Math.floor(r() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
    drill.push(...a);
  }
  return withKey(o, (answers) => {
    const p = new Pen(ps(o)), top = 98, bh = 190, y0 = top + bh + 30, cw = (p.w - 2 * M) / 3, rh = (p.h - M - y0 + 10) / 12;
    header(p, `${t} times table`, answers ? "Answer key" : "Read the table, then cover it and fill in the rest.", !answers);
    p.rect(M, top, p.w - 2 * M, bh, { fill: WASH });
    facts.forEach((f, i) => p.text(M + 40 + (i >= 6 ? (p.w - 2 * M) / 2 : 0), top + 33 + (i % 6) * 28, `${t} × ${f} = ${t * f}`, 18, SCHOOL));
    drill.forEach((f, i) => {
      const x = M + Math.floor(i / 12) * cw, y = y0 + (i % 12) * rh + 12;
      p.text(x, y, `${t} × ${f} =`, 15, SCHOOL);
      if (answers) p.text(x + 116, y, t * f, 15, { ...SCHOOL, bold: true, c: RED, align: "middle" });
      else p.line(x + 92, y + 3, x + 140, y + 3, 0.75, RULE);
    });
    return p.done();
  });
}

export function hundred(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), max = num(o.max, 20, 200, 100), fill = String(o.fill), step = num(o.step, 0, 20, 0), r = rng(seedOf(o)), rows = Math.ceil(max / 10);
  const title = step > 1 ? `Counting by ${step}s to ${max}` : `${max} chart`;
  header(p, title, fill === "some" ? "Write the missing numbers." : fill === "blank" ? `Write the numbers 1 to ${max}.` : "", fill !== "full");
  const top = fill === "full" ? 76 : 92, s = (p.w - 2 * M) / 10, h = Math.min(s * 1.15, (p.h - top - M) / rows), fs = Math.min(20, h * 0.42);
  for (let i = 0; i < max; i++) {
    const x = M + (i % 10) * s, y = top + Math.floor(i / 10) * h, hit = step > 1 && (i + 1) % step === 0;
    p.rect(x, y, s, h, { stroke: RULE, fill: hit ? "#ffe27a" : undefined });
    if (fill === "full" || (fill === "some" && r() > 0.4)) p.text(x + s / 2, y + h / 2 + fs * 0.36, i + 1, fs, { ...SCHOOL, align: "middle", bold: hit });
  }
  return [p.done()];
}

const PLACES: Record<string, string[]> = {
  thousands: ["Thousands", "Hundreds", "Tens", "Ones"],
  millions: ["Millions", "Hundred thousands", "Ten thousands", "Thousands", "Hundreds", "Tens", "Ones"],
  decimals: ["Hundreds", "Tens", "Ones", "Tenths", "Hundredths", "Thousandths"],
};
export function place(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), names = PLACES[String(o.range)] ?? PLACES.thousands, rows = num(o.rows, 1, 10, 6);
  header(p, "Place value chart");
  const top = 84, hh = 42, cw = (p.w - 2 * M) / names.length, rh = (p.h - top - hh - M) / rows;
  p.rect(M, top, p.w - 2 * M, hh, { fill: WASH });
  names.forEach((t, i) => t.split(" ").forEach((q, k, w) => p.text(M + cw * (i + 0.5), top + (w.length > 1 ? 18 : 26) + k * 14, q, names.length > 6 ? 11.5 : 14, { align: "middle", bold: true })));
  for (let i = 0; i <= names.length; i++) p.line(M + cw * i, top, M + cw * i, p.h - M, 0.75, RULE);
  for (let r = 0; r <= rows; r++) p.line(M, top + hh + rh * r, p.w - M, top + hh + rh * r, r ? 0.75 : 1.75, r ? RULE : INK);
  p.line(M, top, p.w - M, top, 0.75, RULE);
  if (o.range === "decimals") for (let r = 0; r < rows; r++) p.circle(M + cw * 3, top + hh + rh * (r + 0.75), 3.5, { fill: INK });
  return [p.done()];
}

export function fractions(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), parts = [1, 2, 3, 4, 5, 6, 8, 10, 12], top = 78, h = (p.h - top - M) / parts.length;
  header(p, "Fraction strips", "", false);
  parts.forEach((d, r) => {
    const w = (p.w - 2 * M) / d, mid = { ...SCHOOL, align: "middle" as const };
    for (let i = 0; i < d; i++) {
      const cx = M + w * (i + 0.5), cy = top + h * (r + 0.5);
      p.rect(M + w * i, top + h * r, w, h, { stroke: INK, sw: 0.9, fill: r % 2 ? WASH : "#ffffff" });
      if (o.labels === "no") continue;
      if (d === 1) p.text(cx, cy + 6, "1 whole", 17, mid);
      else p.text(cx, cy - 3, 1, 13, mid).line(cx - 8, cy + 1.5, cx + 8, cy + 1.5, 1).text(cx, cy + 15.5, d, 13, mid);
    }
  });
  return [p.done()];
}

export function clocks(o: Opts): Sheet[] {
  const step = num(o.step, 1, 60, 60), r = rng(seedOf(o)), draw = o.task === "draw", T: [number, number][] = [], seen = new Set<string>();
  for (let g = 0; T.length < 9; g++) {
    const h = 1 + Math.floor(r() * 12), m = step === 60 ? 0 : Math.floor(r() * (60 / step)) * step, k = `${h}:${m}`;
    if (seen.has(k) && g < 300) continue;
    seen.add(k);
    T.push([h, m]);
  }
  return withKey(o, (answers) => {
    const p = new Pen(ps(o)), top = 106, cw = (p.w - 2 * M) / 3, ch = (p.h - top - M) / 3, R = 70;
    header(p, draw ? "Draw the hands" : "What time is it?", answers ? "Answer key" : draw ? "Draw the hour hand and the minute hand." : "Write the time under each clock.", !answers);
    T.forEach(([h, m], i) => {
      const cx = M + cw * ((i % 3) + 0.5), cy = top + ch * Math.floor(i / 3) + R + 2;
      const at = (a: number, l: number) => [cx + Math.sin(a) * l, cy - Math.cos(a) * l] as const;
      p.circle(cx, cy, R, { stroke: INK, sw: 1.75 });
      for (let k = 0; k < 60; k++) p.line(...at((k * Math.PI) / 30, R - (k % 5 ? 4 : 8)), ...at((k * Math.PI) / 30, R), k % 5 ? 0.5 : 1.25);
      for (let k = 1; k <= 12; k++) {
        const [x, y] = at((k * Math.PI) / 6, R - 18);
        p.text(x, y + 5, k, 14, { ...SCHOOL, align: "middle" });
      }
      if (!draw || answers) {
        const c = draw ? RED : INK;
        p.line(cx, cy, ...at(((h % 12) + m / 60) * (Math.PI / 6), R * 0.46), 3.5, c).line(cx, cy, ...at((m * Math.PI) / 30, R * 0.7), 1.75, c);
      }
      p.circle(cx, cy, 3.5, { fill: INK });
      const ty = cy + R + 30;
      if (draw || answers) p.text(cx, ty, `${h}:${String(m).padStart(2, "0")}`, 17, { ...SCHOOL, align: "middle", bold: true, c: answers && !draw ? RED : INK });
      if (!draw) p.line(cx - 38, ty + 6, cx + 38, ty + 6, 0.9, RULE);
    });
    return p.done();
  });
}

export function numberline(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), lo = num(o.from, -100, 100, 0), span = num(o.span, 5, 30, 20), step = num(o.step, 1, 100, 1), n = num(o.lines, 1, 8, 6);
  const top = 124, gap = (p.h - top - M) / n, a = M + 16, w = p.w - 2 * a, neg = (v: number) => String(v).replace("-", "−");
  header(p, `Number line ${neg(lo)} to ${neg(lo + span * step)}`);
  for (let k = 0; k < n; k++) {
    const y = top + gap * k;
    p.line(M, y, p.w - M, y, 1.5);
    p.line(M, y, M + 7, y - 5, 1.5).line(M, y, M + 7, y + 5, 1.5).line(p.w - M, y, p.w - M - 7, y - 5, 1.5).line(p.w - M, y, p.w - M - 7, y + 5, 1.5);
    for (let i = 0; i <= span; i++) {
      const x = a + (w * i) / span;
      p.line(x, y - 7, x, y + 7, 1).text(x, y + 23, neg(lo + i * step), span > 20 ? 10 : 12, { ...SCHOOL, align: "middle" });
    }
  }
  return [p.done()];
}
