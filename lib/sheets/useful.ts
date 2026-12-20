import { DAYS, MONTHS, daysIn, dow, holidays } from "../dates";
import { FAINT, INK, Pen, RED, RULE, SOFT, WASH, type Sheet } from "../draw";
import { month } from "./calendar";
import { M, header, num, ps, wide, type Opts } from "./shared";

const BOOK = { bold: true, font: "book" as const }, MM = 72 / 25.4, mid = { align: "middle" as const };

// ---------- calendars with several months
export const allmonths = (o: Opts): Sheet[] => Array.from({ length: 12 }, (_, i) => month({ ...o, month: i + 1 })[0]);
export function stack(o: Opts): Sheet[] {
  const n = num(o.count, 2, 3, 3), y = num(o.year, 1900, 2199, 2027), a = num(o.first, 1, 12, 1), mon = o.start === "mon" ? 1 : 0, hol = o.holidays !== "no", p = new Pen(ps(o)), gap = 16, h = (p.h - 2 * M - gap * (n - 1)) / n, cw = (p.w - 2 * M) / 7;
  for (let k = 0; k < n; k++) {
    const m = ((a - 1 + k) % 12) + 1, yy = y + Math.floor((a - 1 + k) / 12), top = M + k * (h + gap), off = (dow(yy, m, 1) - mon + 7) % 7, days = daysIn(yy, m), rows = Math.ceil((off + days) / 7), y0 = top + 38, rh = (h - 38) / rows, hs = hol ? holidays(yy).filter((q) => q.m === m && q.federal) : [];
    p.text(M, top + 19, MONTHS[m - 1], 21, BOOK).text(p.w - M, top + 19, yy, 21, { ...BOOK, align: "end" });
    for (let i = 0; i < 7; i++) p.text(M + cw * i + 4, top + 33, DAYS[(i + mon) % 7].slice(0, 3), 8.5, { bold: true });
    for (let i = 0; i < rows * 7; i++) { const d = i - off + 1, x = M + (i % 7) * cw, yc = y0 + Math.floor(i / 7) * rh; if (d < 1 || d > days) { p.rect(x, yc, cw, rh, { fill: WASH }); continue; } const q = hs.find((z) => z.d === d); p.text(x + 4, yc + 12, d, 11, { bold: true, c: q ? RED : INK }); if (q) p.text(x + cw - 3, yc + rh - 4, q.short, Math.min(7, (cw - 8) / wide(q.short, "sans-bold")), { align: "end", c: RED }); }
    for (let i = 0; i <= 7; i++) p.line(M + i * cw, y0, M + i * cw, y0 + rows * rh, 0.6, RULE);
    for (let r = 0; r <= rows; r++) p.line(M, y0 + r * rh, p.w - M, y0 + r * rh, r ? 0.6 : 1.5, r ? RULE : INK);
  }
  return [p.done()];
}

// ---------- things to measure with
/** Inside diameter of a US ring size in millimeters. */
export const ringmm = (s: number) => 11.63 + 0.8128 * s;
export function rings(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), size = (s: number) => (s % 1 ? `${Math.floor(s)} 1/2` : `${s}`);
  header(p, "Ring size chart, US sizes", "Print at 100%. Check the line below with a ruler before you measure.", false);
  p.line(M, 102, M + 144, 102, 1.5).line(M, 96, M, 108, 1.5).line(M + 144, 96, M + 144, 108, 1.5).text(M + 154, 106, "This line is exactly 2 inches (50.8 mm).", 10.5);
  p.text(M, 140, "Lay a ring you own on the circles. The inside edge should just cover the line.", 11.5);
  const sizes = Array.from({ length: 20 }, (_, i) => 4 + i / 2), cw = (p.w - 2 * M) / 5;
  sizes.forEach((s, i) => { const x = M + cw * ((i % 5) + 0.5), y = 190 + Math.floor(i / 5) * 92, r = (ringmm(s) * MM) / 2; p.circle(x, y, r, { stroke: INK, sw: 0.8 }).text(x, y + 5, size(s), 13, { ...mid, bold: true }).text(x, y + 44, `${ringmm(s).toFixed(1)} mm`, 9, { ...mid, c: SOFT }); });
  const y = p.h - M - 120, L = (s: number) => ringmm(s) * Math.PI * MM, x0 = M + 30;
  p.text(M, y, "No ring? Cut out this strip, wrap it around your finger and read the size next to the start line.", 11.5);
  p.rect(x0 - 26, y + 22, L(14) + 44, 40, { stroke: INK, sw: 0.8 }).line(x0, y + 22, x0, y + 62, 1.2).text(x0 - 4, y + 46, "start", 7.5, { align: "end", c: SOFT });
  for (let s = 4; s <= 13.5; s += 0.5) { const x = x0 + L(s); p.line(x, y + 22, x, y + (s % 1 ? 31 : 37), s % 1 ? 0.6 : 1); if (s % 1 === 0) p.text(x, y + (s % 2 ? 58 : 48), s, 8.5, { ...mid, bold: true }); }
  p.text(M, y + 86, "Fingers are smaller in the morning and when they're cold. Measure in the evening, twice.", 10, { c: SOFT });
  return [p.done()];
}
export function protractor(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), two = o.count !== "1", at = (cx: number, cy: number, a: number, r: number) => [cx + Math.cos((a * Math.PI) / 180) * r, cy - Math.sin((a * Math.PI) / 180) * r] as const;
  header(p, "Protractor", "Cut along the outer line. Put the cross on the corner of the angle and the flat line on one side.", false);
  for (let k = 0; k < (two ? 2 : 1); k++) {
    const R = 246, cx = p.w / 2, cy = two ? 372 + k * 320 : 420;
    for (let a = 0; a < 180; a++) { const [x0, y0] = at(cx, cy, a, R), [x1, y1] = at(cx, cy, a + 1, R); p.line(x0, y0, x1, y1, 1.1); const [c0, d0] = at(cx, cy, a, R - 62), [c1, d1] = at(cx, cy, a + 1, R - 62); p.line(c0, d0, c1, d1, 0.5, RULE); }
    for (let a = 0; a <= 180; a++) { const l = a % 10 === 0 ? 20 : a % 5 === 0 ? 14 : 8, [x0, y0] = at(cx, cy, a, R), [x1, y1] = at(cx, cy, a, R - l); p.line(x0, y0, x1, y1, a % 10 ? 0.45 : 0.9); if (a % 10 === 0) { const [u, v] = at(cx, cy, a, R - 31), [s, t] = at(cx, cy, a, R - 50); p.text(u, v + 4, 180 - a, 11, { ...mid, bold: true }).text(s, t + 3, a, 9, { ...mid, c: SOFT }); } }
    for (const a of [30, 45, 60, 90, 120, 135, 150]) { const [x0, y0] = at(cx, cy, a, 14), [x1, y1] = at(cx, cy, a, R - 62); p.line(x0, y0, x1, y1, 0.45, RULE); }
    p.line(cx - R, cy, cx + R, cy, 1.1).line(cx, cy - 12, cx, cy + 12, 1.1).line(cx - R, cy, cx - R, cy + 22, 1.1).line(cx + R, cy, cx + R, cy + 22, 1.1).line(cx - R, cy + 22, cx + R, cy + 22, 1.1);
  }
  return [p.done()];
}
export function eyechart(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), CAP = 0.686, rows: [number, string][] = [[200, "C"], [100, "D H"], [70, "K N Z"], [50, "R S V O"], [40, "H C D N K"], [30, "Z O R S V D"], [25, "N K C H Z O R"], [20, "S D V R K N C O"]];
  p.text(M, 46, "Eye chart for 10 feet", 15, BOOK).text(M, 62, "For practice and play. It doesn't replace an eye exam.", 10, { c: SOFT });
  let y = 84;
  // At 10 feet a 20/20 letter covers five minutes of arc, which is 4.43 mm.
  for (const [v, t] of rows) { const cap = (v / 20) * 4.433 * MM, fs = cap / CAP, ls = t.split(" "), gap = Math.min(cap * 1.75, (p.w - 2 * M - 60) / Math.max(1, ls.length)); y += cap; ls.forEach((c, i) => p.text(p.w / 2 + (i - (ls.length - 1) / 2) * gap, y, c, fs, { ...mid, bold: true })); p.text(p.w - M, y, `20/${v}`, 10, { align: "end", c: SOFT }); y += Math.max(22, Math.min(38, cap * 0.45)); }
  return [p.done()];
}

// ---------- reference
/** Area under the standard normal curve to the left of z. */
export const phi = (z: number): number => { if (z < 0) return 1 - phi(-z); let s = z, t = z; for (let k = 1; k < 160; k++) { t *= (z * z) / (2 * k + 1); s += t; } return 0.5 + (s * Math.exp((-z * z) / 2)) / Math.sqrt(2 * Math.PI); };
export function ztable(o: Opts): Sheet[] {
  const page = (neg: boolean) => {
    const p = new Pen(ps(o)), top = 88, cw = (p.w - 2 * M) / 11, h = (p.h - top - M) / 36;
    header(p, neg ? "Z table, negative scores" : "Z table, positive scores", "Area under the normal curve to the left of z.", false);
    p.rect(M, top, p.w - 2 * M, h, { fill: WASH }).text(M + cw - 8, top + h * 0.7, "z", 10, { bold: true, align: "end" });
    for (let c = 0; c < 10; c++) p.text(M + cw * (c + 2) - 6, top + h * 0.7, `.0${c}`, 9.5, { bold: true, align: "end" });
    for (let r = 0; r < 35; r++) { const t = neg ? 34 - r : r, y = top + h * (r + 1); if (r % 5 === 0 && r) p.line(M, y, p.w - M, y, 0.6, RULE); p.text(M + cw - 8, y + h * 0.7, `${neg ? "−" : ""}${(t / 10).toFixed(1)}`, 9.5, { bold: true, align: "end" }); for (let c = 0; c < 10; c++) p.text(M + cw * (c + 2) - 6, y + h * 0.7, phi((neg ? -1 : 1) * (t / 10 + c / 100)).toFixed(4).replace(/^0/, ""), 9.5, { align: "end" }); }
    return p.done();
  };
  return [page(false), page(true)];
}
export const ELEMENTS = `H Hydrogen 1.008|He Helium 4.003|Li Lithium 6.94|Be Beryllium 9.012|B Boron 10.81|C Carbon 12.011|N Nitrogen 14.007|O Oxygen 15.999|F Fluorine 18.998|Ne Neon 20.180|Na Sodium 22.990|Mg Magnesium 24.305|Al Aluminum 26.982|Si Silicon 28.085|P Phosphorus 30.974|S Sulfur 32.06|Cl Chlorine 35.45|Ar Argon 39.95|K Potassium 39.098|Ca Calcium 40.078|Sc Scandium 44.956|Ti Titanium 47.867|V Vanadium 50.942|Cr Chromium 51.996|Mn Manganese 54.938|Fe Iron 55.845|Co Cobalt 58.933|Ni Nickel 58.693|Cu Copper 63.546|Zn Zinc 65.38|Ga Gallium 69.723|Ge Germanium 72.630|As Arsenic 74.922|Se Selenium 78.971|Br Bromine 79.904|Kr Krypton 83.798|Rb Rubidium 85.468|Sr Strontium 87.62|Y Yttrium 88.906|Zr Zirconium 91.224|Nb Niobium 92.906|Mo Molybdenum 95.95|Tc Technetium (97)|Ru Ruthenium 101.07|Rh Rhodium 102.91|Pd Palladium 106.42|Ag Silver 107.87|Cd Cadmium 112.41|In Indium 114.82|Sn Tin 118.71|Sb Antimony 121.76|Te Tellurium 127.60|I Iodine 126.90|Xe Xenon 131.29|Cs Cesium 132.91|Ba Barium 137.33|La Lanthanum 138.91|Ce Cerium 140.12|Pr Praseodymium 140.91|Nd Neodymium 144.24|Pm Promethium (145)|Sm Samarium 150.36|Eu Europium 151.96|Gd Gadolinium 157.25|Tb Terbium 158.93|Dy Dysprosium 162.50|Ho Holmium 164.93|Er Erbium 167.26|Tm Thulium 168.93|Yb Ytterbium 173.05|Lu Lutetium 174.97|Hf Hafnium 178.49|Ta Tantalum 180.95|W Tungsten 183.84|Re Rhenium 186.21|Os Osmium 190.23|Ir Iridium 192.22|Pt Platinum 195.08|Au Gold 196.97|Hg Mercury 200.59|Tl Thallium 204.38|Pb Lead 207.2|Bi Bismuth 208.98|Po Polonium (209)|At Astatine (210)|Rn Radon (222)|Fr Francium (223)|Ra Radium (226)|Ac Actinium (227)|Th Thorium 232.04|Pa Protactinium 231.04|U Uranium 238.03|Np Neptunium (237)|Pu Plutonium (244)|Am Americium (243)|Cm Curium (247)|Bk Berkelium (247)|Cf Californium (251)|Es Einsteinium (252)|Fm Fermium (257)|Md Mendelevium (258)|No Nobelium (259)|Lr Lawrencium (262)|Rf Rutherfordium (267)|Db Dubnium (268)|Sg Seaborgium (269)|Bh Bohrium (270)|Hs Hassium (269)|Mt Meitnerium (278)|Ds Darmstadtium (281)|Rg Roentgenium (282)|Cn Copernicium (285)|Nh Nihonium (286)|Fl Flerovium (289)|Mc Moscovium (290)|Lv Livermorium (293)|Ts Tennessine (294)|Og Oganesson (294)`.split("|").map((t) => t.split(" ") as [string, string, string]);
/** Column and row of element n in the usual 18-column layout. */
export function spot(n: number): [number, number] {
  if (n === 1) return [1, 1]; if (n === 2) return [18, 1];
  for (const [first, row] of [[3, 2], [11, 3]]) if (n < first + 8) return n < first + 2 ? [n - first + 1, row] : [n - first + 11, row];
  if (n < 37) return [n - 18, 4]; if (n < 55) return [n - 36, 5];
  for (const [first, row] of [[55, 6], [87, 7]]) if (n < first + 32) { const k = n - first; return k < 2 ? [k + 1, row] : k < 17 ? [k + 2, row + 2.4] : [k - 13, row]; }
  return [0, 0];
}
const NONMETAL = new Set([1, 6, 7, 8, 15, 16, 34]), HALO = new Set([9, 17, 35, 53, 85, 117]), NOBLE = new Set([2, 10, 18, 36, 54, 86, 118]), SEMI = new Set([5, 14, 32, 33, 51, 52]);
export function periodic(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), blank = o.fill === "symbols", a = 20, cw = (p.w - 2 * a) / 18, ch = Math.min(52, (p.h - 92) / 9.6), top = 64, tint = (n: number) => (o.shade === "no" ? undefined : NOBLE.has(n) ? "#d9e4f7" : HALO.has(n) ? "#ffe9a3" : NONMETAL.has(n) ? "#fff6d2" : SEMI.has(n) ? "#e9edf2" : undefined);
  p.text(a, 42, "Periodic table of the elements", 23, BOOK);
  ELEMENTS.forEach(([s, name, w], i) => {
    const n = i + 1, [c, r] = spot(n), x = a + (c - 1) * cw, y = top + (r - 1) * ch;
    p.rect(x, y, cw, ch, { stroke: SOFT, sw: 0.6, fill: tint(n) }).text(x + 3, y + 8.5, n, 7).text(x + cw / 2, y + (blank ? 32 : 26), s, 16, { ...mid, bold: true });
    if (!blank) p.text(x + cw / 2, y + 35.5, name, Math.min(6.6, (cw - 3) / wide(name, "sans-bold")), mid).text(x + cw / 2, y + 44.5, w, 6.6, { ...mid, c: SOFT });
  });
  for (const [r, t] of [[6, "57–71"], [7, "89–103"]] as [number, string][]) p.rect(a + 2 * cw, top + (r - 1) * ch, cw, ch, { stroke: SOFT, sw: 0.6 }).text(a + 2.5 * cw, top + (r - 0.5) * ch + 3, t, 8, { ...mid, c: SOFT });
  if (o.shade !== "no") ([["Other nonmetals", "#fff6d2"], ["Halogens", "#ffe9a3"], ["Noble gases", "#d9e4f7"], ["Metalloids", "#e9edf2"]] as const).forEach(([t, f], i) => p.rect(a + 3.2 * cw + i * 100, top + 14, 11, 11, { fill: f, stroke: SOFT, sw: 0.5 }).text(a + 3.2 * cw + 16 + i * 100, top + 23, t, 9));
  return [p.done()];
}
export function temps(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), rows: [string, string, string][] = [["Chicken and turkey, whole, parts or ground", "165°F", "74°C"], ["Ground beef, pork, veal and lamb", "160°F", "71°C"], ["Beef, pork, veal and lamb steaks, chops and roasts", "145°F", "63°C"], ["Fresh ham, raw", "145°F", "63°C"], ["Fish", "145°F", "63°C"], ["Egg dishes", "160°F", "71°C"], ["Leftovers and casseroles", "165°F", "74°C"]], top = 118, h = 72;
  p.text(M, 70, "Safe cooking temperatures", 32, BOOK).text(M, 94, "Lowest inside temperature, from the USDA. Let steaks, chops, roasts and ham rest 3 minutes.", 11.5, { c: SOFT });
  rows.forEach(([t, f, c], i) => { const y = top + i * h; p.line(M, y, p.w - M, y, i ? 0.75 : 1.75, i ? RULE : INK).text(M, y + 43, t, 15).text(p.w - M - 62, y + 48, f, 34, { ...BOOK, align: "end" }).text(p.w - M, y + 46, c, 15, { align: "end", c: SOFT }); });
  p.line(M, top + rows.length * h, p.w - M, top + rows.length * h, 0.75, RULE).text(M, top + rows.length * h + 28, "Put the thermometer in the thickest part, away from bone. Keep the fridge at 40°F or below.", 11.5);
  return [p.done()];
}

// ---------- paperwork and cards
export function invoice(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), from = String(o.from ?? "").trim().slice(0, 34), n = 13, top = 292, h = 25, cols: [string, number][] = [["Description", 300], ["Qty", 56], ["Price", 88], ["Amount", 96]];
  p.text(M, 78, o.doc === "estimate" ? "Estimate" : "Invoice", 40, BOOK);
  if (from) p.text(p.w - M, 60, from, Math.min(16, 260 / wide(from, "sans-bold")), { align: "end", bold: true });
  for (let i = 0; i < 3; i++) p.line(p.w - M - 220, 84 + i * 20, p.w - M, 84 + i * 20, 0.6, RULE);
  ["Number", "Date", "Due"].forEach((t, i) => p.text(M, 116 + i * 22, t, 11, { c: SOFT }).line(M + 54, 118 + i * 22, M + 200, 118 + i * 22, 0.7, RULE));
  p.text(M, 206, "Bill to", 11, { bold: true }); for (let i = 0; i < 3; i++) p.line(M, 226 + i * 20, M + 290, 226 + i * 20, 0.6, RULE);
  const W = p.w - 2 * M; p.rect(M, top, W, 24, { fill: WASH }); let x = M;
  cols.forEach(([t, w], i) => { const ww = (w / 540) * W; p.text(i ? x + ww - 6 : x + 6, top + 16, t, 11, { bold: true, align: i ? "end" : "start" }); if (i) p.line(x, top, x, top + 24 + n * h, 0.6, RULE); x += ww; });
  for (let r = 0; r <= n; r++) p.line(M, top + 24 + r * h, p.w - M, top + 24 + r * h, r ? 0.6 : 1.5, r ? RULE : INK);
  const y = top + 24 + n * h; ["Subtotal", "Tax", "Total"].forEach((t, i) => p.text(p.w - M - 112, y + 22 + i * 23, t, i === 2 ? 14 : 11, { align: "end", bold: i === 2 }).line(p.w - M - 96, y + 26 + i * 23, p.w - M, y + 26 + i * 23, i === 2 ? 1.5 : 0.6, i === 2 ? INK : RULE));
  p.text(M, y + 22, "How to pay", 11, { bold: true }); for (let i = 0; i < 2; i++) p.line(M, y + 46 + i * 22, M + 290, y + 46 + i * 22, 0.6, RULE);
  return [p.done()];
}
export function receipt(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), h = (p.h - 2 * M) / 3;
  for (let k = 0; k < 3; k++) {
    const y = M + k * h, r = p.w - M; if (k) p.line(0, y - 6, p.w, y - 6, 0.6, RULE, [5, 5]);
    p.text(M, y + 30, "Receipt", 24, BOOK).text(r - 238, y + 28, "No.", 11, { c: SOFT }).line(r - 214, y + 30, r - 140, y + 30, 0.7, RULE).text(r - 126, y + 28, "Date", 11, { c: SOFT }).line(r - 96, y + 30, r, y + 30, 0.7, RULE);
    p.text(M, y + 68, "Received from", 11.5).line(M + 84, y + 70, r - 130, y + 70, 0.7, RULE).rect(r - 116, y + 48, 116, 28, { stroke: INK, sw: 1.25 }).text(r - 108, y + 67, "$", 15);
    p.text(M, y + 100, "Amount in words", 11.5).line(M + 94, y + 102, r, y + 102, 0.7, RULE).text(M, y + 132, "For", 11.5).line(M + 26, y + 134, r, y + 134, 0.7, RULE);
    ["Cash", "Check", "Card", "Other"].forEach((t, i) => p.rect(M + i * 70, y + 156, 12, 12, { stroke: INK, sw: 0.9 }).text(M + 18 + i * 70, y + 166, t, 11));
    p.text(M, y + 200, "Balance due", 11.5).line(M + 70, y + 202, M + 210, y + 202, 0.7, RULE).text(r - 236, y + 200, "Received by", 11.5).line(r - 168, y + 202, r, y + 202, 0.7, RULE);
  }
  return [p.done()];
}
export function recipe(o: Opts): Sheet[] {
  const out: Sheet[] = [], W = 432, H = 288;
  for (const back of o.back === "yes" ? [false, true] : [false]) {
    const p = new Pen(ps(o)), x = (p.w - W) / 2, gap = p.h > 800 ? 60 : 48;
    for (let k = 0; k < 2; k++) {
      const y = (p.h - 2 * H - gap) / 2 + k * (H + gap), r = x + W - 18, l = x + 18;
      for (const [cx, cy, dx, dy] of [[x, y, -1, -1], [x + W, y, 1, -1], [x, y + H, -1, 1], [x + W, y + H, 1, 1]]) p.line(cx + dx * 4, cy, cx + dx * 18, cy, 0.6, SOFT).line(cx, cy + dy * 4, cx, cy + dy * 18, 0.6, SOFT);
      if (back) { p.text(l, y + 30, "Steps, continued", 13, BOOK); for (let q = y + 54; q < y + H - 12; q += 21) p.line(l, q, r, q, 0.6, RULE); continue; }
      p.text(l, y + 34, "Recipe", 15, BOOK).line(l + 58, y + 36, r, y + 36, 1.25, RED);
      ["Serves", "Prep", "Bake or cook"].forEach((t, i) => { const a = l + [0, 120, 224][i], e = l + [110, 214, 396][i]; p.text(a, y + 56, t, 9.5, { c: SOFT }).line(a + t.length * 5 + 6, y + 58, e, y + 58, 0.6, RULE); });
      p.text(l, y + 82, "Ingredients", 11, { bold: true }).text(l + 160, y + 82, "Steps", 11, { bold: true });
      for (let q = y + 102; q < y + H - 12; q += 20) p.line(l, q, l + 146, q, 0.6, RULE).line(l + 160, q, r, q, 0.6, RULE);
    }
    out.push(p.done());
  }
  return out;
}
export function nametags(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), w = 243, h = 168, gx = 18, x0 = (p.w - 2 * w - gx) / 2, y0 = (p.h - 4 * h) / 2, C = o.color === "red" ? RED : o.color === "black" ? INK : "#1b45a6", line = String(o.line ?? "").trim().slice(0, 26);
  for (let i = 0; i < 8; i++) { const x = x0 + (i % 2) * (w + gx), y = y0 + Math.floor(i / 2) * h; p.rect(x, y, w, h, { stroke: FAINT, sw: 0.6 }).rect(x + 7, y + 7, w - 14, 54, { fill: C }).rect(x + 7, y + 7, w - 14, h - 14, { stroke: C, sw: 1.5 }).text(x + w / 2, y + 34, "Hello", 24, { ...BOOK, ...mid, c: "#ffffff" }).text(x + w / 2, y + 51, "my name is", 12, { ...mid, c: "#ffffff" }); if (line) p.text(x + w / 2, y + h - 15, line, 10, { ...mid, c: SOFT }); }
  return [p.done()];
}
export function gifttags(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), cols = 3, rows = 5, w = 168, h = 126, gx = (p.w - cols * w) / (cols + 1), gy = (p.h - rows * h) / (rows + 1), C = o.color === "red" ? RED : o.color === "black" ? INK : "#1b45a6";
  for (let i = 0; i < cols * rows; i++) { const x = gx + (i % cols) * (w + gx), y = gy + Math.floor(i / cols) * (h + gy), k = 20; p.line(x + k, y, x + w, y, 1, C).line(x + w, y, x + w, y + h, 1, C).line(x + w, y + h, x + k, y + h, 1, C).line(x + k, y + h, x, y + h - k, 1, C).line(x, y + h - k, x, y + k, 1, C).line(x, y + k, x + k, y, 1, C).circle(x + 18, y + h / 2, 5.5, { stroke: C, sw: 1 }); p.text(x + 38, y + 46, "To", 17, BOOK).line(x + 66, y + 48, x + w - 14, y + 48, 0.8, RULE).text(x + 38, y + 88, "From", 17, BOOK).line(x + 92, y + 90, x + w - 14, y + 90, 0.8, RULE); }
  return [p.done()];
}
