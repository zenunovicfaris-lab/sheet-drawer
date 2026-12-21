// Checks the facts people rely on: dates, holidays, arithmetic, and that every sheet stays on the page.
import assert from "node:assert/strict";
import { ALL } from "../lib/catalog";
import * as fontkit from "@pdf-lib/fontkit";
import fs from "node:fs";
import { FILES } from "./raster";
import { GUIDES } from "../lib/guides";
import { DAYS, closures, daysIn, dow, easter, holidays } from "../lib/dates";
import { KINDS, renderKind } from "../lib/kinds";
import { DRILLS, makeDrill, prime, roman } from "../lib/sheets/math2";
import { ELEMENTS, phi, ringmm, spot } from "../lib/sheets/useful";
import { MAPS, STATES } from "../lib/sheets/maps";
import { STORIES, makeStories } from "../lib/sheets/words";
import { HUBS, SKILLS_BY_GRADE } from "../lib/hubs";
import { DOLCH, makeFacts } from "../lib/sheets/class";
import { WORDS, makeBingo, makeMaze, makeSearch, makeSudoku, singlesOnly, solutions, times } from "../lib/sheets/games";
import { SKILLS, makeProblems } from "../lib/sheets/math";

// Federal holidays as listed by the US Office of Personnel Management.
const fed = (y: number) => holidays(y).filter((h) => h.federal).map((h) => `${h.m}/${h.d}`).join(" ");
assert.equal(fed(2027), "1/1 1/18 2/15 5/31 6/19 7/4 9/6 10/11 11/11 11/25 12/25");
assert.equal(fed(2028), "1/1 1/17 2/21 5/29 6/19 7/4 9/4 10/9 11/11 11/23 12/25");
const obs = (y: number, s: string) => holidays(y).find((h) => h.short === s)?.observed;
assert.equal(obs(2027, "Juneteenth"), "Friday, June 18");
assert.equal(obs(2027, "July 4th"), "Monday, July 5");
assert.equal(obs(2027, "Christmas"), "Friday, December 24");
assert.equal(obs(2028, "New Year's Day"), "Friday, December 31, 2027");
assert.deepEqual([2025, 2026, 2027, 2028].map(easter), [[4, 20], [4, 5], [3, 28], [4, 16]]);
assert.equal(DAYS[dow(2027, 1, 1)], "Friday");
assert.equal(daysIn(2028, 2), 29);

assert.equal(closures(2027).length, 12); // includes Dec 31 for New Year's Day 2028
assert.equal(closures(2028).length, 10);
assert.ok(closures(2027).some(([m, d]) => m === 12 && d === 31));

const T0 = Date.now(), lap = (n: string) => process.env.LAPS && console.log(n, Date.now() - T0);

// Every answer key is recomputed here, and each skill must match its name.
for (const skill of Object.keys(SKILLS))
  for (let seed = 1; seed <= 300; seed++)
    for (const q of makeProblems(skill, 25, seed)) {
      const t = `${skill} ${q.a}${q.op}${q.b}`, ones = (q.a % 10) + (q.b % 10);
      if (q.op === "+") assert.equal(q.a + q.b, q.ans, t);
      if (q.op === "−") { assert.equal(q.a - q.b, q.ans, t); assert.ok(q.ans >= 0, t); }
      if (q.op === "×") assert.equal(q.a * q.b, q.ans, t);
      if (q.op === "÷") { assert.equal(q.b * q.ans + (q.rem ?? 0), q.a, t); assert.ok((q.rem ?? 0) < q.b, t); }
      if (skill === "add10" || skill === "sub10") assert.ok(Math.max(q.a, q.b, q.ans) <= 10, t);
      if (/20$|addsub/.test(skill)) assert.ok(Math.max(q.a, q.b, q.ans) <= 20, t);
      if (skill === "add2") assert.ok(ones < 10 && q.ans < 100, t);
      if (skill === "add2r" || skill === "add3r") assert.ok(ones > 9, t);
      if (skill === "sub2") assert.ok(q.a % 10 >= q.b % 10, t);
      if (skill === "sub2r" || skill === "sub3r") assert.ok(q.a % 10 < q.b % 10, t);
      if (skill === "divr") assert.ok(q.rem! > 0, t);
      if (skill === "div21") assert.equal(q.rem, 0, t);
    }

// Drills: work every problem out again from what is printed on the page, and compare with the key.
const calc = (t: string) => Function(`return (${t.replace(/−/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/--/g, "- -").replace(/,(?=\d{3})/g, "")})`)() as number;
const read = (t: string) => { const m = /^(?:(\d+) )?(\d+)\/(\d+)$/.exec(t); return m ? Number(m[1] ?? 0) + Number(m[2]) / Number(m[3]) : calc(t); };
for (const id of Object.keys(DRILLS)) for (let seed = 1; seed <= 60; seed++) for (const q of makeDrill(id, seed)) {
  const parts = q.bits.map((b) => (typeof b === "string" ? b : "n" in b ? `(${b.n}/${b.d})` : "box" in b ? "#" : "")), t = parts.join(" ").trim(), why = `${id}: ${t} -> ${q.ans}`, ok = (a: number, b: number) => assert.ok(Math.abs(a - b) < 1e-9, why);
  const line = q.bits.find((b) => typeof b === "object" && "line" in b) as { a: string } | undefined;
  if (line) assert.equal(line.a.replace("x = ", ""), q.ans, why);
  const low = /(\d+)\/(\d+)$/.exec(q.ans);
  if (low) { const [a, b] = [Number(low[1]), Number(low[2])]; for (let k = 2; k <= a; k++) assert.ok(a % k || b % k, `not in lowest terms, ${why}`); assert.ok(a < b, why); }
  if (/^(compare|fcompare)/.test(id)) { const [a, b] = t.split("#").map(calc), d = a - b; assert.equal(q.ans, Math.abs(d) < 1e-12 ? "=" : d < 0 ? "<" : ">", why); }
  else if (id.startsWith("round")) { const u = Number(id.slice(5)), n = calc(t); ok(read(q.ans), Math.round(n / u) * u); }
  else if (id === "missing") { const [a, b] = t.replace("#", q.ans).split("=").map(calc); ok(a, b); }
  else if (id === "evenodd") assert.equal(q.ans, calc(t) % 2 ? "odd" : "even");
  else if (id === "fequal") { const [a, b] = t.replace("?", q.ans).split("=").map(calc); ok(a, b); }
  else if (id === "percent") { const m = /(\d+)% of (\d+)/.exec(t)!; ok(Number(q.ans), (Number(m[1]) * Number(m[2])) / 100); assert.ok(Number.isInteger(Number(q.ans)), why); }
  else if (id === "equations") { const [a, b] = t.replace(/(\d)x/, "$1*x").replace("x", `(${q.ans})`).split("=").map(calc); ok(a, b); }
  else if (id === "change") { const m = /Cost \$([\d.]+), paid \$([\d.]+)/.exec(t)!; ok(Number(q.ans.slice(1)), Number(m[2]) - Number(m[1])); assert.ok(Number(q.ans.slice(1)) > 0, why); }
  else ok(read(q.ans), calc(t.replace("=", "")));
}
assert.equal(Array.from({ length: 100 }, (_, i) => i + 1).filter(prime).length, 25);
assert.deepEqual([4, 9, 14, 40, 88, 90, 99, 2027].map(roman), ["IV", "IX", "XIV", "XL", "LXXXVIII", "XC", "XCIX", "MMXXVII"]);

// Maps and stories.
assert.equal(STATES.length, 50); assert.equal(new Set(STATES.map((s) => s[2])).size, 50);
for (const [n] of STATES) assert.ok(MAPS.us.items.some((i) => i[0] === n), `no outline for ${n}`);
for (const id of Object.keys(STORIES)) for (let seed = 1; seed <= 300; seed++) for (const [t, a, c] of makeStories(id, seed)) {
  assert.ok(c > 0 && Number.isFinite(c), `${id} ${seed}: ${t} ${a}`);
  assert.ok(!/NaN|undefined|\$-|-\d/.test(t + a), `${t} ${a}`); assert.ok(!/(^| )1 (stickers|birds|cups|cartons|teams|quarters|dimes|nickels|inches|rolls|seats)\b/.test(`${t} ${a}`), `${t} ${a}`);
}

// Reference: normal table against published values, ring sizes, and the shape of the periodic table.
for (const [z, v] of [[0, 0.5], [1, 0.8413], [1.96, 0.975], [-1.64, 0.0505], [2.58, 0.9951], [3.49, 0.9998], [-3.49, 0.0002]]) assert.equal(phi(z).toFixed(4), v.toFixed(4), `z ${z}`);
assert.equal(ringmm(7).toFixed(1), "17.3"); assert.equal(ringmm(10).toFixed(1), "19.8");
assert.equal(ELEMENTS.length, 118); assert.equal(new Set(ELEMENTS.map((e) => e[0])).size, 118); assert.equal(new Set(ELEMENTS.map((_, i) => spot(i + 1).join())).size, 118);
for (const [n, c, r] of [[5, 13, 2], [10, 18, 2], [13, 13, 3], [26, 8, 4], [36, 18, 4], [47, 11, 5], [72, 4, 6], [79, 11, 6], [86, 18, 6], [104, 4, 7], [118, 18, 7]]) assert.deepEqual(spot(n), [c, r], `element ${n}`);

// Timed tests: 100 different facts, worked out again. Dolch lists have their published lengths.
for (const id of ["add", "sub", "mul", "mul12", "div"]) for (let seed = 1; seed <= 50; seed++) {
  const { op, list } = makeFacts(id, seed); assert.equal(new Set(list.map(String)).size, 100);
  for (const [a, b, c] of list) assert.equal(op === "+" ? a + b : op === "−" ? a - b : op === "×" ? a * b : a / b, c);
}
assert.deepEqual(Object.values(DOLCH).map(([, w]) => new Set(w).size), [40, 52, 41, 46, 41]);
assert.equal(new Set(Object.values(DOLCH).flatMap(([, w]) => w)).size, 220);
for (const p of ALL) for (const v of p.variants) for (const s of renderKind(p.kind, v.opts)) for (const q of s.ops) if (q.t === "text") assert.ok(!/ {2}/.test(q.s), `double space in ${p.slug}: ${q.s}`);

lap("before Puzzles:");
// Puzzles: one solution, an open way out, every word hidden exactly once, legal bingo cards.
for (const level of ["easy", "medium", "hard"]) for (let seed = 1; seed <= 60; seed++) {
  const { puzzle, solution } = makeSudoku(level, seed), r = solutions(puzzle), n = puzzle.filter(Boolean).length;
  assert.equal(r.count, 1); assert.deepEqual(r.first, solution);
  assert.ok(level === "easy" ? n >= 38 && n <= 42 : level === "medium" ? n >= 30 && n <= 34 : n < 30, `${level} ${n}`);
  if (level !== "hard") assert.ok(singlesOnly(puzzle), `${level} ${seed} needs guessing`);
  const c = { easy: 12, medium: 20, hard: 32 }[level]!, m = makeMaze(c, c + 5, seed);
  assert.equal(m.reached, c * (c + 5)); assert.equal(m.path[0], 0); assert.equal(m.path.at(-1), c * (c + 5) - 1);
}
for (const [, ws] of Object.values(WORDS)) for (const a of ws) for (const b of ws) assert.ok(a === b || !a.includes(b), `${b} hides inside ${a}`);
for (const topic of Object.keys(WORDS)) for (const level of ["easy", "medium", "hard"]) for (let seed = 1; seed <= 12; seed++) {
  const q = makeSearch(topic, level, seed);
  for (const w of q.words) assert.equal(times(q.grid, q.n, w), 1, `${topic} ${level} ${seed} ${w}`);
  assert.equal(q.words.length, level === "easy" ? 10 : 15);
}
for (let s = 1; s < 500; s++) makeBingo(s).forEach((c, i) => { assert.equal(new Set(c).size, 5); assert.ok(c.every((n) => n > i * 15 && n <= i * 15 + 15)); });

lap("before Nothing m");
// Nothing may be drawn off the page, for every page variant on both paper sizes and every select option.
const kit = ((fontkit as never as { default?: unknown }).default ?? fontkit) as { create(b: Uint8Array): { unitsPerEm: number; layout(s: string): { advanceWidth: number } } };
const faces = Object.fromEntries(Object.entries(FILES).map(([k, f]) => [k, kit.create(fs.readFileSync(f))])), widths = new Map<string, number>();
const widthOf = (s: string, face: string) => {
  const k = face + s;
  if (!widths.has(k)) widths.set(k, faces[face].layout(s).advanceWidth / faces[face].unitsPerEm);
  return widths.get(k)!;
};
const fits = (kind: string, o: object, tag: string) => {
  for (const s of renderKind(kind, o as never))
    for (const q of s.ops) {
      if (q.t === "text" && q.y === 60 && q.x === 36) { const end = q.x + widthOf(q.s, q.font + (q.bold ? "-bold" : "")) * q.size, n = s.ops.find((z) => z.t === "text" && z.s === "Name" && z.y === 58); if (n && n.t === "text") assert.ok(end < (n.align === "end" ? n.x - widthOf("Name", "sans") * 10 : n.x), `${tag} title runs into the name`); }
      const pts = q.t === "line" ? [[q.x1, q.y1], [q.x2, q.y2]] : q.t === "rect" ? [[q.x, q.y], [q.x + q.w, q.y + q.h]] : q.t === "circle" ? [[q.x - q.r, q.y - q.r], [q.x + q.r, q.y + q.r]] : [[q.x, q.y]];
      for (const [x, y] of pts) assert.ok(x >= -0.1 && y >= -0.1 && x <= s.w + 0.1 && y <= s.h + 0.1, `${tag} leaves the page at ${x},${y}`);
      if (q.t === "text") {
        const w = widthOf(String(q.s), (q.font ?? "sans") + (q.bold ? "-bold" : "")) * q.size, l = q.align === "start" ? q.x : q.align === "end" ? q.x - w : q.x - w / 2;
        assert.ok(l > 8 && l + w < s.w - 8, `${tag} text too wide: ${q.s}`);
      }
    }
};
assert.ok(ALL.filter((p) => p.cat === "math").every((p, i, a) => !i || a.findIndex((q) => q.group === p.group) <= i && (a[i - 1].group === p.group || !a.slice(0, i - 1).some((q) => q.group === p.group))), "math groups are split");
for (const p of ALL) for (const v of p.variants) for (const paper of ["letter", "a4"]) fits(p.kind, { ...v.opts, paper }, `${p.slug}/${v.id}/${paper}`);
for (const [k, K] of Object.entries(KINDS)) for (const f of K.fields) if (f.type === "select") for (const [val] of f.options) fits(k, { [f.key]: val }, `${k}.${f.key}=${val}`);

for (const [k, K] of Object.entries(KINDS)) for (const f of K.fields) {
  if (f.type === "number") for (const v of [f.min, f.max]) for (const paper of ["letter", "a4"]) fits(k, { [f.key]: v, paper }, `${k}.${f.key}=${v}`);
  if (f.type === "text") for (const c of "WMmwgi@%ÆæÅG8") fits(k, { [f.key]: c.repeat(f.max) }, `${k}.${f.key}=${c} x${f.max}`);
}

lap("before Copy: uni");
// Copy: unique addresses, titles and descriptions, sensible lengths, no dashes used as punctuation.
for (const key of ["title", "desc", "h1", "lead"] as const) {
  const seen = new Map<string, string>();
  for (const p of ALL) {
    if (key !== "lead" && seen.has(p[key])) assert.fail(`${key} used twice: ${p[key]} (${p.slug}, ${seen.get(p[key])})`);
    seen.set(p[key], p.slug);
  }
}
assert.equal(new Set(ALL.map((p) => p.cat + p.slug)).size, ALL.length);
// Links in the guide tables must lead to sheets that are online from the first day.
for (const t of [...Object.values(HUBS).flatMap((h) => h.flatMap((b) => b.rows ?? [])), ...Object.values(SKILLS_BY_GRADE).flat()].flat()) { const [slug, text] = t.split("|"); if (text) assert.ok(ALL.some((p) => p.slug === slug && !p.publish), `guide links to ${slug}`); }
// No paragraph may appear on two pages.
const para = new Map<string, string>(), twice: string[] = [];
for (const p of [...ALL, ...GUIDES]) for (const b of p.body) for (const t of b.p ?? []) { if (para.has(t)) twice.push(`${p.slug} = ${para.get(t)}: ${t}`); para.set(t, p.slug); }
for (const g of GUIDES) { for (const s of g.sheets) assert.ok(ALL.some((p) => p.slug === s), `guide ${g.slug} links to missing sheet ${s}`); assert.ok(g.desc.length <= 170 && g.title.length <= 75, `guide ${g.slug} title or description too long`); }
assert.equal(twice.length, 0, `paragraphs used twice:\n${twice.join("\n")}`);
for (const p of ALL) {
  for (const b of p.body) assert.ok(b.p.length || b.rows?.length, `empty block in ${p.slug}: ${b.h}`);
  assert.ok(p.title.length <= 75, `title too long (${p.title.length}): ${p.title}`);
  assert.ok(!/(?<!\d)[—–]|[—–](?!\d)/.test(JSON.stringify([p.title, p.lead, p.desc, p.body])), `dash in ${p.slug}`);
}
console.log(`OK: ${ALL.length} pages, ${ALL.reduce((a, p) => a + p.variants.length, 0)} variants, ${Object.keys(SKILLS).length} skills`);
