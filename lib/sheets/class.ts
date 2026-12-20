import { INK, Pen, RED, RULE, SOFT, WASH, type Sheet } from "../draw";
import { M, header, num, ps, rng, wide, type Opts } from "./shared";

const BOOK = { bold: true, font: "book" as const }, SCHOOL = { font: "school" as const };
const seedOf = (o: Opts) => num(o.seed, 1, 999999, 1);

// ---------- 100 facts on a page
const FACTS: Record<string, [name: string, op: string, make: (I: (a: number, b: number) => number) => [number, number, number]]> = {
  add: ["100 addition facts", "+", (I) => { const a = I(0, 10), b = I(0, 10); return [a, b, a + b]; }],
  sub: ["100 subtraction facts", "−", (I) => { const b = I(0, 10), c = I(0, 10); return [b + c, b, c]; }],
  mul: ["100 multiplication facts", "×", (I) => { const a = I(0, 10), b = I(0, 10); return [a, b, a * b]; }],
  mul12: ["100 multiplication facts to 12", "×", (I) => { const a = I(1, 12), b = I(1, 12); return [a, b, a * b]; }],
  div: ["100 division facts", "÷", (I) => { const b = I(1, 10), c = I(1, 10); return [b * c, b, c]; }],
};
export const FACT_NAMES: [string, string][] = Object.entries(FACTS).map(([k, v]) => [k, v[0]]);
export function makeFacts(id: string, seed: number) {
  const f = FACTS[id] ?? FACTS.mul, r = rng(seed * 97 + id.length), I = (a: number, b: number) => a + Math.floor(r() * (b - a + 1)), out: [number, number, number][] = [], seen = new Set<string>();
  while (out.length < 100) { const q = f[2](I), k = q.join(); if (seen.has(k)) continue; seen.add(k); out.push(q); }
  return { op: f[1], list: out };
}
export function facts(o: Opts): Sheet[] {
  const id = String(o.facts) in FACTS ? String(o.facts) : "mul", seed = seedOf(o), { op, list } = makeFacts(id, seed);
  const page = (key: boolean) => {
    const p = new Pen(ps(o)), top = 96, cw = (p.w - 2 * M) / 10, ch = (p.h - top - M + 6) / 10;
    header(p, FACTS[id][0], key ? `Answer key, sheet ${seed}` : `Sheet ${seed}. Time ________ Score ________ of 100`, !key);
    list.forEach(([a, b, c], i) => {
      const x = M + (i % 10) * cw + cw - 10, y = top + Math.floor(i / 10) * ch + 14;
      p.text(x, y, a, 15, { ...SCHOOL, align: "end" }).text(x, y + 18, b, 15, { ...SCHOOL, align: "end" }).text(x - 34, y + 18, op, 14, SCHOOL).line(x - 36, y + 23, x + 3, y + 23, 0.9);
      if (key) p.text(x, y + 39, c, 14, { ...SCHOOL, bold: true, c: RED, align: "end" });
    });
    return p.done();
  };
  return o.answers === "no" ? [page(false)] : [page(false), page(true)];
}

// ---------- graphic organizers
const label = (p: Pen, x: number, y: number, t: string, size = 14) => p.text(x, y, t, size, BOOK);
const ruled = (p: Pen, x0: number, x1: number, y0: number, y1: number, gap = 25) => { for (let y = y0; y <= y1; y += gap) p.line(x0, y, x1, y, 0.7, RULE); };
const ORGANIZERS: Record<string, { name: string; land: boolean; draw: (p: Pen) => void }> = {
  venn: { name: "Venn diagram", land: true, draw: (p) => {
    const R = 205, cy = 330, dx = 118, cx = p.w / 2;
    p.circle(cx - dx, cy, R, { stroke: INK, sw: 1.5 }).circle(cx + dx, cy, R, { stroke: INK, sw: 1.5 });
    p.line(cx - dx - 150, 112, cx - dx + 10, 112, 0.75, RULE).line(cx + dx - 10, 112, cx + dx + 150, 112, 0.75, RULE).text(cx, 116, "both", 12, { align: "middle", c: SOFT });
  } },
  venn3: { name: "Three-circle Venn diagram", land: false, draw: (p) => {
    const R = 168, cx = p.w / 2;
    p.circle(cx - 92, 290, R, { stroke: INK, sw: 1.5 }).circle(cx + 92, 290, R, { stroke: INK, sw: 1.5 }).circle(cx, 450, R, { stroke: INK, sw: 1.5 });
    p.line(M + 10, 108, M + 170, 108, 0.75, RULE).line(p.w - M - 170, 108, p.w - M - 10, 108, 0.75, RULE).line(cx - 80, 646, cx + 80, 646, 0.75, RULE);
  } },
  tchart: { name: "T-chart", land: false, draw: (p) => { p.line(M, 128, p.w - M, 128, 1.75).line(p.w / 2, 92, p.w / 2, p.h - M, 1.75); ruled(p, M, p.w / 2 - 12, 160, p.h - M, 28); ruled(p, p.w / 2 + 12, p.w - M, 160, p.h - M, 28); } },
  kwl: { name: "KWL chart", land: true, draw: (p) => { const w = (p.w - 2 * M) / 3; ["What I know", "What I want to know", "What I learned"].forEach((t, i) => { const x = M + i * w; p.rect(x, 88, w, p.h - 88 - M, { stroke: INK, sw: 1 }).rect(x, 88, w, 34, { fill: WASH, stroke: INK, sw: 1 }); label(p, x + 12, 110, t, 15); ruled(p, x + 12, x + w - 12, 152, p.h - M - 10, 28); }); } },
  story: { name: "Story map", land: false, draw: (p) => {
    const W = p.w - 2 * M, half = (W - 14) / 2, box = (x: number, y: number, w: number, h: number, t: string) => { p.rect(x, y, w, h, { stroke: INK, sw: 1 }); label(p, x + 10, y + 20, t, 13); ruled(p, x + 10, x + w - 10, y + 46, y + h - 8, 24); };
    p.text(M, 102, "Title", 11, { c: SOFT }).line(M + 30, 104, p.w - M, 104, 0.75, RULE);
    box(M, 118, half, 112, "Who is in it?"); box(M + half + 14, 118, half, 112, "Where and when?");
    box(M, 244, W, 112, "What is the problem?"); box(M, 370, W, 88, "First"); box(M, 472, W, 88, "Then"); box(M, 574, W, 88, "After that"); box(M, 676, W, Math.min(88, p.h - M - 676), "How does it end?");
  } },
  web: { name: "Idea web", land: true, draw: (p) => {
    const cx = p.w / 2, cy = 340, pts: [number, number][] = Array.from({ length: 6 }, (_, i) => { const a = (i * Math.PI) / 3 + Math.PI / 6; return [cx + Math.cos(a) * 265, cy + Math.sin(a) * 168]; });
    pts[1] = [cx, cy + 178]; pts[4] = [cx, cy - 178];
    for (const [x, y] of pts) p.line(cx, cy, x, y, 1, SOFT);
    p.circle(cx, cy, 78, { stroke: INK, sw: 2, fill: "#ffffff" });
    for (const [x, y] of pts) p.circle(x, y, 62, { stroke: INK, sw: 1.25, fill: "#ffffff" });
  } },
  compare: { name: "Compare and contrast chart", land: false, draw: (p) => {
    const w = (p.w - 2 * M - 16) / 2; p.line(M, 112, M + w, 112, 0.75, RULE).line(M + w + 16, 112, p.w - M, 112, 0.75, RULE);
    p.rect(M, 126, p.w - 2 * M, 222, { stroke: INK, sw: 1 }); label(p, M + 12, 148, "How they are alike"); ruled(p, M + 12, p.w - M - 12, 178, 340, 27);
    [M, M + w + 16].forEach((x) => { p.rect(x, 364, w, p.h - M - 364, { stroke: INK, sw: 1 }); label(p, x + 12, 386, "How this one is different", 13); ruled(p, x + 12, x + w - 12, 418, p.h - M - 10, 27); });
  } },
  cause: { name: "Cause and effect chart", land: true, draw: (p) => {
    const w = 300, h = (p.h - 112 - M - 36) / 4; label(p, M, 102, "Cause"); label(p, p.w - M - w, 102, "Effect");
    for (let i = 0; i < 4; i++) { const y = 112 + i * (h + 12), m = y + h / 2; for (const x of [M, p.w - M - w]) { p.rect(x, y, w, h, { stroke: INK, sw: 1 }); ruled(p, x + 12, x + w - 12, y + 32, y + h - 8, 24); } p.line(M + w + 16, m, p.w - M - w - 16, m, 1.75).line(p.w - M - w - 28, m - 8, p.w - M - w - 16, m, 1.75).line(p.w - M - w - 28, m + 8, p.w - M - w - 16, m, 1.75); }
  } },
};
export const ORG_NAMES: [string, string][] = Object.entries(ORGANIZERS).map(([k, v]) => [k, v.name]);
export function organizer(o: Opts): Sheet[] { const q = ORGANIZERS[String(o.org)] ?? ORGANIZERS.venn, p = new Pen(ps(o), q.land); header(p, q.name); q.draw(p); return [p.done()]; }

// ---------- spelling
export function spelling(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), n = num(o.words, 5, 30, 20), cols = n > 15 ? 2 : 1, rows = Math.ceil(n / cols), top = 112, w = (p.w - 2 * M - (cols - 1) * 28) / cols, extra = n <= 25 ? 92 : 0, h = Math.min(46, (p.h - top - M - extra) / rows);
  header(p, "Spelling test", "Date ________________");
  for (let i = 0; i < n; i++) { const x = M + Math.floor(i / rows) * (w + 28), y = top + ((i % rows) + 1) * h - 8; p.text(x + 20, y - 2, `${i + 1}.`, 14, { ...SCHOOL, align: "end" }).line(x + 28, y, x + w, y, 0.9, SOFT); }
  if (extra) { const y = p.h - M - 70; label(p, M, y, "Words to practice", 13); for (const k of [30, 62]) p.line(M, y + k, p.w - M, y + k, 0.75, RULE); }
  return [p.done()];
}

// ---------- sight words: the Dolch lists, published by Edward Dolch in 1936
const D = (s: string) => s.split(" ");
export const DOLCH: Record<string, [string, string[]]> = {
  prek: ["Pre-K", D("a and away big blue can come down find for funny go help here I in is it jump little look make me my not one play red run said see the three to two up we where yellow you")],
  k: ["Kindergarten", D("all am are at ate be black brown but came did do eat four get good have he into like must new no now on our out please pretty ran ride saw say she so soon that there they this too under want was well went what white who will with yes")],
  g1: ["Grade 1", D("after again an any as ask by could every fly from give going had has her him his how just know let live may of old once open over put round some stop take thank them then think walk were when")],
  g2: ["Grade 2", D("always around because been before best both buy call cold does don't fast first five found gave goes green its made many off or pull read right sing sit sleep tell their these those upon us use very wash which why wish work would write your")],
  g3: ["Grade 3", D("about better bring carry clean cut done draw drink eight fall far full got grow hold hot hurt if keep kind laugh light long much myself never only own pick seven shall show six small start ten today together try warm")],
};
const listOf = (o: Opts) => DOLCH[String(o.list)] ?? DOLCH.k;
export function sightlist(o: Opts): Sheet[] {
  const [name, ws] = listOf(o), p = new Pen(ps(o)), cols = 4, rows = Math.ceil(ws.length / cols), top = 96, cw = (p.w - 2 * M) / cols, h = Math.min(50, (p.h - top - M) / rows);
  header(p, `${name} sight words`, `${ws.length} words from the Dolch list`);
  ws.forEach((w, i) => { const x = M + Math.floor(i / rows) * cw, y = top + (i % rows) * h; p.rect(x, y + h / 2 - 7, 13, 13, { stroke: SOFT, sw: 1 }).text(x + 22, y + h / 2 + 7, w, 20, SCHOOL); });
  return [p.done()];
}
export function sighttrace(o: Opts): Sheet[] {
  const [name, ws] = listOf(o), per = 9, pages = Math.ceil(ws.length / per), h = 34, out: Sheet[] = [];
  for (let g = 0; g < pages; g++) {
    const p = new Pen(ps(o)); header(p, `${name} sight words`, `Trace, then write each word. Page ${g + 1} of ${pages}`);
    ws.slice(g * per, (g + 1) * per).forEach((w, i) => {
      const y = 104 + i * 73, fs = h / 0.72, ww = wide(w) * fs, gap = 24, n = Math.max(1, Math.min(3, Math.floor((p.w - 2 * M) / (ww + gap)) - 1));
      p.line(M, y, p.w - M, y, 0.8, "#5d8db3").line(M, y + h / 2, p.w - M, y + h / 2, 0.8, "#5d8db3", [4, 4]).line(M, y + h, p.w - M, y + h, 0.9, "#d9566b");
      for (let k = 0; k < n; k++) p.text(M + 4 + k * (ww + gap), y + h, w, fs, { ...SCHOOL, c: k ? "#b3b8c0" : INK });
    });
    out.push(p.done());
  }
  return out;
}
export function sightcards(o: Opts): Sheet[] {
  const [, ws] = listOf(o), out: Sheet[] = [], per = 10;
  for (let g = 0; g < ws.length; g += per) {
    const p = new Pen(ps(o)), cw = (p.w - 2 * M) / 2, ch = (p.h - 2 * M) / 5;
    ws.slice(g, g + per).forEach((w, i) => p.text(M + cw * ((i % 2) + 0.5), M + ch * (Math.floor(i / 2) + 0.5) + 17, w, 54, { ...SCHOOL, align: "middle" }));
    for (let c = 0; c <= 2; c++) p.line(M + c * cw, M, M + c * cw, p.h - M, 0.6, RULE, [4, 4]);
    for (let r = 0; r <= 5; r++) p.line(M, M + r * ch, p.w - M, M + r * ch, 0.6, RULE, [4, 4]);
    out.push(p.done());
  }
  return out;
}
/** Letters or numbers, four to a page. */
export function bigcards(o: Opts): Sheet[] {
  const set = o.cards === "numbers" ? Array.from({ length: 21 }, (_, i) => String(i)) : Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i) + String.fromCharCode(97 + i)), out: Sheet[] = [];
  for (let g = 0; g < set.length; g += 4) {
    const p = new Pen(ps(o)), cw = (p.w - 2 * M) / 2, ch = (p.h - 2 * M) / 2;
    set.slice(g, g + 4).forEach((w, i) => p.text(M + cw * ((i % 2) + 0.5), M + ch * (Math.floor(i / 2) + 0.5) + 48, w, 150, { ...SCHOOL, align: "middle" }));
    for (let c = 0; c <= 2; c++) p.line(M + c * cw, M, M + c * cw, p.h - M, 0.6, RULE, [4, 4]).line(M, M + c * ch, p.w - M, M + c * ch, 0.6, RULE, [4, 4]);
    out.push(p.done());
  }
  return out;
}

// ---------- certificate
const AWARDS: Record<string, [title: string, line: string]> = {
  award: ["Certificate of Achievement", "for hard work and a job well done"], reading: ["Reading Award", "for reading every day this month"], student: ["Student of the Month", "for being someone the class can count on"],
  participation: ["Certificate of Participation", "for taking part from start to finish"], attendance: ["Perfect Attendance", "for being here every single day"], completion: ["Certificate of Completion", "for completing the course"], times: ["Times Table Champion", "for knowing every fact from 1 to 12"],
};
export const AWARD_NAMES: [string, string][] = Object.entries(AWARDS).map(([k, v]) => [k, v[0]]);
export function certificate(o: Opts): Sheet[] {
  const [title, line] = AWARDS[String(o.award)] ?? AWARDS.award, p = new Pen(ps(o), true), cx = p.w / 2, name = String(o.who ?? "").trim().slice(0, 28), mid = { align: "middle" as const };
  // A guilloche border: two waves that cross, like the edge of an old bond.
  const a = 30, per = 18, nx = Math.round((p.w - 2 * a) / per), ny = Math.round((p.h - 2 * a) / per), dx = (p.w - 2 * a) / nx, dy = (p.h - 2 * a) / ny, C = "#1b45a6";
  for (const s of [1, -1]) for (let k = 0; k < 4; k++) {
    const w = 8 - k * 2;
    const wave = (n: number, d: number, at: (t: number, v: number) => [number, number]) => { for (let i = 0; i < n * 8; i++) { const t0 = (i * d) / 8, t1 = ((i + 1) * d) / 8, f = (t: number) => s * Math.cos((t / d) * Math.PI) * w, [x0, y0] = at(t0, f(t0)), [x1, y1] = at(t1, f(t1)); p.line(x0, y0, x1, y1, 0.55, C); } };
    for (const y of [a, p.h - a]) wave(nx, dx, (t, v) => [a + t, y + v]);
    for (const x of [a, p.w - a]) wave(ny, dy, (t, v) => [x + v, a + t]);
  }
  p.rect(a + 16, a + 16, p.w - 2 * a - 32, p.h - 2 * a - 32, { stroke: C, sw: 1.5 });
  p.text(cx, 168, title, Math.min(50, 600 / wide(title, "book-bold")), { ...BOOK, ...mid }).text(cx, 226, "presented to", 16, { ...mid, c: SOFT });
  if (name) p.text(cx, 296, name, Math.min(52, 540 / wide(name, "cursive")), { font: "cursive", ...mid });
  p.line(cx - 270, 322, cx + 270, 322, 1).text(cx, 366, line, 18, mid);
  p.line(120, 490, 340, 490, 0.9).text(120, 507, "Date", 11, { c: SOFT }).line(p.w - 340, 490, p.w - 120, 490, 0.9).text(p.w - 340, 507, "Signed", 11, { c: SOFT });
  return [p.done()];
}

// ---------- rewards, fax, guitar
export function reward(o: Opts): Sheet[] {
  const p = new Pen(ps(o), true), n = num(o.spots, 10, 40, 20), who = String(o.who ?? "").trim().slice(0, 14), cols = n > 30 ? 10 : n > 20 ? 8 : n > 12 ? 5 : 4, rows = Math.ceil(n / cols), top = 96, cw = (p.w - 2 * M) / cols, ch = (p.h - top - M - 44) / rows, R = Math.min(cw, ch) / 2 - 7;
  p.text(M, 62, who ? `${who}: reward chart` : "Reward chart", 27, BOOK).text(p.w - M - 300, 60, "I'm working on", 11, { c: SOFT }).line(p.w - M - 218, 62, p.w - M, 62, 0.75, RULE);
  for (let i = 0; i < n; i++) { const x = M + cw * ((i % cols) + 0.5), y = top + ch * (Math.floor(i / cols) + 0.5); p.circle(x, y, R, { stroke: SOFT, sw: 1.25, fill: i === n - 1 ? "#ffe27a" : undefined }).text(x, y + 6, i + 1, Math.min(18, R * 0.6), { align: "middle", c: i === n - 1 ? INK : RULE, bold: true }); }
  p.text(M, p.h - M, "When it's full I get", 13).line(M + 130, p.h - M + 2, p.w - M, p.h - M + 2, 0.75, RULE);
  return [p.done()];
}
export function fax(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), L = (x: number, y: number, t: string, w: number) => p.text(x, y, t, 11, { bold: true }).line(x + 74, y + 2, x + w, y + 2, 0.8, SOFT);
  p.text(M, 86, "Fax", 64, BOOK); const w = (p.w - 2 * M - 28) / 2, x = M + w + 28;
  ["To", "Company", "Fax number", "Phone"].forEach((t, i) => L(M, 146 + i * 36, t, w)); ["From", "Company", "Fax number", "Phone"].forEach((t, i) => L(x, 146 + i * 36, t, w));
  L(M, 300, "Date", w); L(x, 300, "Pages", w); L(M, 336, "Subject", p.w - 2 * M);
  ["Urgent", "For review", "Please comment", "Please reply"].forEach((t, i) => p.rect(M + i * 136, 366, 13, 13, { stroke: INK, sw: 1 }).text(M + 20 + i * 136, 377, t, 11.5));
  p.line(M, 400, p.w - M, 400, 1.75); label(p, M, 426, "Message"); ruled(p, M, p.w - M, 460, p.h - M - 54, 27);
  p.text(M, p.h - M - 14, "This fax may contain private information. If it reached you by mistake, please call the sender and", 9.5, { c: SOFT }).text(M, p.h - M, "destroy all pages.", 9.5, { c: SOFT });
  return [p.done()];
}
export function tabs(o: Opts): Sheet[] {
  const bass = o.strings === "4", n = bass ? 4 : 6, p = new Pen(ps(o)), top = 104, g = 11, count = num(o.systems, 5, 10, 8), gap = (p.h - top - M - (n - 1) * g) / (count - 1), names = bass ? "GDAE" : "eBGDAE";
  header(p, bass ? "Bass tab" : "Guitar tab", "Song ____________________________ Tuning ______________", false);
  for (let s = 0; s < count; s++) { const y = top + s * gap; for (let i = 0; i < n; i++) p.line(M + 14, y + i * g, p.w - M, y + i * g, 0.7, SOFT).text(M + 2, y + i * g + 3.5, names[i], 9.5, { bold: true }); for (let b = 0; b <= 4; b++) { const x = M + 14 + (b * (p.w - 2 * M - 14)) / 4; p.line(x, y, x, y + (n - 1) * g, b % 4 ? 0.7 : 1.2, b % 4 ? SOFT : INK); } }
  return [p.done()];
}
