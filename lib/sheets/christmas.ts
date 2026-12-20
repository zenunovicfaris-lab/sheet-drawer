import { INK, Pen, RULE, SOFT, WASH, type Sheet } from "../draw";
import { KNIT } from "../knit";
import { M, header, num, ps, rng, wide, type Opts } from "./shared";

const BOOK = { bold: true, font: "book" as const }, SCHOOL = { font: "school" as const }, mid = { align: "middle" as const }, C = "#a81e2b";

/** A strip of the sweater pattern, centered so it ends the same on both sides. */
function band(p: Pen, y: number, cell = 3, c = C) {
  const n = Math.floor((p.w - 2 * M) / cell), x0 = (p.w - n * cell) / 2, w = KNIT[0].length, from = w * 20 + 6 - Math.floor(n / 2);
  KNIT.forEach((row, r) => { for (let i = 0, a = -1; i <= n; i++) { const on = i < n && row[(from + i) % w] === "#"; if (on && a < 0) a = i; if (!on && a >= 0) { p.rect(x0 + a * cell, y + r * cell, (i - a) * cell, cell, { fill: c }); a = -1; } } });
  return KNIT.length * cell;
}

// ---------- color by number
const COLORS: Record<string, [n: number, name: string, hex: string]> = { b: [1, "Light blue", "#cfe3f5"], g: [2, "Green", "#3f8f5a"], r: [3, "Red", "#cf3a45"], y: [4, "Yellow", "#f6cf4a"], w: [5, "Leave white", "#ffffff"], o: [6, "Orange", "#ee9a3a"], k: [7, "Black", "#3a3d44"] };
const tree = () => [0, 1, 0, 1, 2, 3, 2, 3, 4, 5, 3, 4, 5, 6, 7, 1, 1].map((h, r) => Array.from({ length: 17 }, (_, c) => { const d = Math.abs(c - 8); if (d > h) return "b"; if (r < 2) return "y"; if (r > 14) return "o"; return (c * 5 + r * 7) % 13 === 0 ? "r" : (c * 3 + r * 5) % 17 === 0 ? "y" : "g"; }).join(""));
const flake = () => Array.from({ length: 17 }, (_, r) => Array.from({ length: 17 }, (_, c) => { const a = Math.abs(r - 8), b = Math.abs(c - 8), lo = Math.min(a, b), hi = Math.max(a, b); return lo === 0 || (a === b && hi < 6) || (lo === 1 && hi === 7) || (lo === 2 && hi === 8) || (lo === 1 && hi === 5) || (lo === 2 && hi === 6) ? "w" : "b"; }).join(""));
const cane = () => ["....########.....", "...##########....", "..############...", "..####....####...", "..###......###...", "..###......###...", "...........###...", "...........###...", "...........###...", "...........###...", "...........###...", "...........###...", "...........###...", "...........###...", "...........###...", "...........###...", "............#...."].map((s, r) => [...s].map((ch, c) => (ch === "." ? "b" : (c + r) % 4 < 2 ? "r" : "w")).join(""));
const PICTURES: Record<string, [string, string[]]> = {
  tree: ["Christmas tree", tree()], snowflake: ["Snowflake", flake()], cane: ["Candy cane", cane()],
  snowman: ["Snowman", ["bbbbbbbbbbbbbbbbb", "bbbbbbkkkkkbbbbbb", "bbbbbbkkkkkbbbbbb", "bbbbbbrrrrrbbbbbb", "bbbbkkkkkkkkkbbbb", "bbbbbwwwwwwwbbbbb", "bbbbwwkwwwkwwbbbb", "bbbbwwwwowwwwbbbb", "bbbbwwkwwwkwwbbbb", "bbbbbwwkkkwwbbbbb", "bbbbrrrrrrrrrbbbb", "bbbwwwwwrrwwwwbbb", "bbwwwwwwkrrwwwwbb", "bbwwwwwwwrrwwwwbb", "bbwwwwwwkwwwwwwbb", "bbwwwwwwwwwwwwwbb", "bbbwwwwwkwwwwwbbb"]],
  stocking: ["Stocking", ["bbbbbbbbbbbbbbbbb", "bbbwwwwwwwwwbbbbb", "bbbwwwwwwwwwbbbbb", "bbbwwwwwwwwwbbbbb", "bbbbrrrrrrrbbbbbb", "bbbbrrrrrrrbbbbbb", "bbbbryrryrrbbbbbb", "bbbbrrrrrrrbbbbbb", "bbbbrryrryrbbbbbb", "bbbbrrrrrrrbbbbbb", "bbbbrrrrrrrrrbbbb", "bbbbgrrrrrrrrrrbb", "bbbbggrrrrrrrrggb", "bbbbgggrrrrrrgggb", "bbbbbggrrrrrrgggb", "bbbbbbbrrrrrrggbb", "bbbbbbbbbbbbbbbbb"]],
};
export const PICS: [string, string][] = Object.entries(PICTURES).map(([k, v]) => [k, v[0]]);
export const picture = (id: string) => PICTURES[id];
export function colorby(o: Opts): Sheet[] {
  const [name, rows] = PICTURES[String(o.picture)] ?? PICTURES.tree, used = Object.entries(COLORS).filter(([k]) => rows.some((r) => r.includes(k)));
  const page = (key: boolean) => {
    const p = new Pen(ps(o)), s = Math.min(31, (p.w - 2 * M) / 17), x0 = (p.w - 17 * s) / 2, top = 148;
    header(p, key ? name : "Color by number", key ? "The finished picture" : "What is it? Color each square to find out.", !key);
    used.forEach(([, [n, t, hex]], i) => { const x = M + (i % 4) * 135, y = 96 + Math.floor(i / 4) * 24; p.rect(x, y, 17, 17, { stroke: INK, sw: 0.8, fill: key ? hex : undefined }).text(x + 8.5, y + 13, n, 11.5, { ...mid, bold: true }).text(x + 24, y + 13, t, 12); });
    rows.forEach((r, i) => [...r].forEach((k, j) => { const x = x0 + j * s, y = top + i * s; p.rect(x, y, s, s, { stroke: key ? "#ffffff" : RULE, sw: 0.6, fill: key ? COLORS[k][2] : undefined }); if (!key) p.text(x + s / 2, y + s / 2 + 4, COLORS[k][0], 11, { ...mid, c: SOFT }); }));
    p.rect(x0, top, 17 * s, rows.length * s, { stroke: INK, sw: 1.25 });
    return p.done();
  };
  return o.answers === "no" ? [page(false)] : [page(false), page(true)];
}

// ---------- bingo with words
export const XMAS = ["Angel", "Bells", "Bow", "Candle", "Candy cane", "Carols", "Chimney", "Cocoa", "Cookies", "Elf", "Eggnog", "Fireplace", "Fruitcake", "Garland", "Gifts", "Gumdrops", "Holly", "Icicle", "Jingle", "Lights", "Mistletoe", "Mittens", "North Pole", "Ornament", "Pie", "Pinecone", "Present", "Reindeer", "Ribbon", "Santa", "Scarf", "Sleigh", "Snowflake", "Snowman", "Star", "Stocking", "Toys", "Tree", "Wreath"];
export function xmascard(seed: number) { const r = rng(seed * 19 + 3), a = [...XMAS]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, 24); }
export function wordbingo(o: Opts): Sheet[] {
  const n = num(o.pages, 1, 15, 2), seed = num(o.seed, 1, 999999, 1), out: Sheet[] = [];
  for (let g = 0; g < n; g++) {
    const p = new Pen(ps(o)), s = 62, W = 5 * s, gap = (p.h - 2 * (W + 46)) / 3;
    for (let k = 0; k < 2; k++) {
      const x = (p.w - W) / 2, y = gap + k * (W + 46 + gap), card = xmascard(seed * 100 + g * 2 + k);
      p.rect(x, y, W, 46, { fill: C }).text(x + W / 2, y + 32, "Christmas bingo", 25, { ...BOOK, ...mid, c: "#ffffff" });
      for (let i = 0; i < 25; i++) { const t = i === 12 ? "Free" : card[i < 12 ? i : i - 1], cx = x + s * ((i % 5) + 0.5), cy = y + 46 + s * (Math.floor(i / 5) + 0.5), ws = t.split(" "), fs = Math.min(13, (s - 6) / Math.max(...ws.map((w) => wide(w)))); if (i === 12) p.rect(x + 2 * s, y + 46 + 2 * s, s, s, { fill: WASH }); ws.forEach((w, q) => p.text(cx, cy + 4 + (q - (ws.length - 1) / 2) * 14, w, fs, { ...SCHOOL, ...mid, bold: i === 12 })); }
      for (let i = 0; i < 6; i++) p.line(x, y + 46 + i * s, x + W, y + 46 + i * s, i % 5 ? 0.75 : 1.5, i % 5 ? SOFT : INK).line(x + i * s, y + 46, x + i * s, y + 46 + W, i % 5 ? 0.75 : 1.5, i % 5 ? SOFT : INK);
    }
    out.push(p.done());
  }
  const p = new Pen(ps(o)); header(p, "Words to call", "Cut them apart and draw from a hat, or check them off.", false);
  const cw = (p.w - 2 * M) / 3, h = (p.h - 96 - M) / 13; XMAS.forEach((w, i) => { const x = M + Math.floor(i / 13) * cw, y = 96 + (i % 13) * h; p.rect(x, y, cw, h, { stroke: RULE, sw: 0.6 }).text(x + cw / 2, y + h / 2 + 6, w, 17, { ...SCHOOL, ...mid }); });
  return [...out, p.done()];
}

// ---------- paper, lists and planning
export function letter(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), h = band(p, 34), hello = String(o.hello ?? "").trim().slice(0, 30), b = p.h - 34 - h, big = o.lines === "primary";
  band(p, b);
  let y = 34 + h + 50;
  if (hello) { p.text(M + 10, y, hello, Math.min(30, (p.w - 2 * M - 20) / wide(hello, "cursive")), { font: "cursive" }); y += 24; }
  if (big) for (y += 6; y + 32 < b - 12; y += 52) p.line(M + 10, y, p.w - M - 10, y, 0.7, "#8fb3cf").line(M + 10, y + 16, p.w - M - 10, y + 16, 0.7, "#8fb3cf", [4, 4]).line(M + 10, y + 32, p.w - M - 10, y + 32, 0.8, "#d9566b");
  else if (o.lines !== "none") for (y += 18; y < b - 14; y += 27) p.line(M + 10, y, p.w - M - 10, y, 0.7, RULE);
  return [p.done()];
}
export function wishes(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), h = band(p, 34), top = 34 + h + 64, w = (p.w - 2 * M - 18) / 2, bh = (p.h - top - M - 18) / 2, who = String(o.who ?? "").trim().slice(0, 18), t = who ? `${who}: Christmas list` : "My Christmas list";
  p.text(p.w / 2, 34 + h + 40, t, Math.min(32, (p.w - 2 * M) / wide(t, "book-bold")), { ...BOOK, ...mid });
  ["Something I want", "Something I need", "Something to wear", "Something to read"].forEach((l, i) => { const x = M + (i % 2) * (w + 18), y = top + Math.floor(i / 2) * (bh + 18); p.rect(x, y, w, bh, { stroke: C, sw: 1.5 }).text(x + 14, y + 27, l, 16, BOOK); for (let q = y + 62; q < y + bh - 8; q += 30) p.line(x + 14, q, x + w - 14, q, 0.7, RULE); });
  return [p.done()];
}
export function santa(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), q = ["Favorite color", "Favorite candy or snack", "Coffee, tea or cocoa?", "Shirt and sock size", "Favorite restaurant or store", "A book, show or band I like", "Something I collect or do for fun", "I already have too many of these", "Allergies, also pets and scents", "Small thing I'd never buy for myself"], top = 112, h = (p.h - top - M) / q.length;
  header(p, "Secret Santa questionnaire", "Fill it in and give it to the person drawing names.");
  q.forEach((t, i) => p.text(M, top + h * i + 14, t, 12.5, { bold: true }).line(M, top + h * i + 44, p.w - M, top + h * i + 44, 0.75, RULE));
  return [p.done()];
}
export function countdown(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), h = band(p, 34), top = 34 + h + 66, cols = 4, w = (p.w - 2 * M) / cols, rows = 6, ch = (p.h - top - M - 78) / rows;
  p.text(p.w / 2, 34 + h + 42, "Countdown to Christmas", 31, { ...BOOK, ...mid });
  for (let i = 0; i < 24; i++) { const x = M + (i % cols) * w, y = top + Math.floor(i / cols) * ch; p.rect(x, y, w, ch, { stroke: RULE, sw: 0.8 }).text(x + 9, y + 24, o.order === "down" ? 24 - i : i + 1, 20, BOOK); }
  p.rect(M, top + rows * ch, p.w - 2 * M, 78, { fill: C }).text(p.w / 2, top + rows * ch + 50, o.order === "down" ? "It's Christmas" : "25", 32, { ...BOOK, ...mid, c: "#ffffff" });
  return [p.done()];
}
export function dinner(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), half = (p.w - 2 * M - 20) / 2, r = p.w - M;
  header(p, "Christmas dinner planner", "", false); p.text(M, 92, "Eating at", 11, { c: SOFT }).line(M + 50, 94, M + 150, 94, 0.75, RULE).text(M + 170, 92, "People", 11, { c: SOFT }).line(M + 210, 94, M + 280, 94, 0.75, RULE).text(M + 300, 92, "Allergies", 11, { c: SOFT }).line(M + 350, 94, r, 94, 0.75, RULE);
  const top = 118, rows = 12, h = 27, cols: [string, number][] = [["Dish", 0], ["Who makes it", 0.46], ["Start", 0.7], ["Oven", 0.85]];
  p.rect(M, top, r - M, 24, { fill: WASH }); cols.forEach(([t, s]) => p.text(M + 6 + s * (r - M), top + 16, t, 11, { bold: true }));
  for (let i = 0; i <= rows; i++) p.line(M, top + 24 + i * h, r, top + 24 + i * h, i ? 0.7 : 1.5, i ? RULE : INK); for (const [, s] of cols.slice(1)) p.line(M + s * (r - M), top, M + s * (r - M), top + 24 + rows * h, 0.6, RULE);
  const y = top + 24 + rows * h + 34;
  [["The day before", M], ["To buy", M + half + 20]].forEach(([t, x]) => { p.text(Number(x), y, String(t), 15, BOOK).line(Number(x), y + 8, Number(x) + half, y + 8, 1.5); for (let q = y + 34; q <= p.h - M; q += 24) p.rect(Number(x), q - 12, 11, 11, { stroke: SOFT, sw: 0.9 }).line(Number(x) + 19, q, Number(x) + half, q, 0.6, RULE); });
  return [p.done()];
}
export function thanks(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), H = p.h / 2;
  for (const k of [0, 1]) {
    const y = k * H, x = M + 20, r = p.w - M - 20; if (k) p.line(0, y, p.w, y, 0.6, RULE, [5, 5]);
    p.text(p.w / 2, y + 82, "Thank you", 42, { font: "cursive", ...mid, c: o.color === "black" ? INK : C });
    p.text(x, y + 134, "Dear", 15, SCHOOL).line(x + 40, y + 136, r, y + 136, 0.8, RULE).text(x, y + 172, "Thank you for", 15, SCHOOL).line(x + 106, y + 174, r, y + 174, 0.8, RULE).text(x, y + 210, "I like it because", 15, SCHOOL).line(x + 122, y + 212, r, y + 212, 0.8, RULE).line(x, y + 250, r, y + 250, 0.8, RULE).line(x, y + 288, r, y + 288, 0.8, RULE).text(x + 250, y + 330, "From", 15, SCHOOL).line(x + 292, y + 332, r, y + 332, 0.8, RULE);
  }
  return [p.done()];
}
