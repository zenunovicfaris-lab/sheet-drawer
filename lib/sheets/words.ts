import { Pen, RED, RULE, SOFT, type Sheet } from "../draw";
import { M, header, num, ps, rng, wide, type Opts } from "./shared";

type I = (a: number, b: number) => number;
type Story = [text: string, answer: string, check: number];
const NAMES = ["Maya", "Ben", "Ava", "Luis", "Priya", "Sam", "Zoe", "Omar", "Ella", "Jake", "Nora", "Theo", "Lena", "Marcus", "Ruby", "Dev"];
const money = (c: number) => (c % 100 ? `$${(c / 100).toFixed(2)}` : `$${c / 100}`);
type Who = (k: number) => string;
export const STORIES: Record<string, { name: string; make: ((i: I, w: Who) => Story)[] }> = {
  g1: { name: "Word problems, first grade", make: [
    (i, w) => { const a = i(3, 11), b = i(2, 8); return [`${w(0)} has ${a} stickers. ${w(1)} gives ${w(0)} ${b} more. How many stickers does ${w(0)} have now?`, `${a + b} stickers`, a + b]; },
    (i) => { const a = i(11, 19), b = i(2, 8); return [`There were ${a} birds on a fence. ${b} flew away. How many are left?`, `${a - b} birds`, a - b]; },
    (i, w) => { const b = i(3, 9), d = i(2, 7); return [`${w(0)} found ${b} shells. ${w(1)} found ${d} more than ${w(0)}. How many did ${w(1)} find?`, `${b + d} shells`, b + d]; },
    (i) => { const a = i(4, 9), t = a + i(3, 9); return [`A box holds ${t} crayons. ${a} are in the box. How many are missing?`, `${t - a} crayons`, t - a]; },
    (i, w) => { const a = i(2, 6), b = i(2, 6), c = i(2, 6); return [`${w(0)} picks ${a} red apples, ${b} green apples and ${c} yellow apples. How many apples is that?`, `${a + b + c} apples`, a + b + c]; },
    (i, w) => { const a = i(10, 18), b = i(3, 9); return [`${w(0)} read ${a} pages and ${w(1)} read ${b}. How many more pages did ${w(0)} read?`, `${a - b} pages`, a - b]; },
    (i) => { const a = i(6, 12), b = i(2, 5); return [`${a} children are in the pool. ${b} more jump in. How many children are in the pool?`, `${a + b} children`, a + b]; },
    (i, w) => { const t = i(11, 18), a = i(3, 9); return [`${w(0)} had some grapes and ate ${a}. Now there are ${t - a}. How many grapes were there at the start?`, `${t} grapes`, t]; },
  ] },
  g2: { name: "Word problems, second grade", make: [
    (i, w) => { const a = i(24, 58), b = i(16, 39); return [`${w(0)}'s class collected ${a} cans on Monday and ${b} on Tuesday. How many cans did they collect?`, `${a + b} cans`, a + b]; },
    (i) => { const a = i(52, 95), b = i(17, 44); return [`A bakery made ${a} muffins and sold ${b} before noon. How many were left?`, `${a - b} muffins`, a - b]; },
    (i, w) => { const a = i(20, 45), b = i(11, 25), c = i(5, 15); return [`${w(0)} had ${a} marbles, won ${b} and then lost ${c}. How many marbles does ${w(0)} have?`, `${a + b - c} marbles`, a + b - c]; },
    (i) => { const a = i(35, 70), d = i(12, 28); return [`The oak tree is ${a} feet tall. The pine is ${d} feet taller. How tall is the pine?`, `${a + d} feet`, a + d]; },
    (i, w) => { const q = i(1, 3), d = i(1, 4), n = i(1, 3); return [`${w(0)} has ${q} ${q === 1 ? "quarter" : "quarters"}, ${d} ${d === 1 ? "dime" : "dimes"} and ${n} ${n === 1 ? "nickel" : "nickels"}. How many cents is that?`, `${q * 25 + d * 10 + n * 5} cents`, q * 25 + d * 10 + n * 5]; },
    (i) => { const r = i(2, 5), s = i(3, 5); return [`Chairs are set up in ${r} rows with ${s} chairs in each row. How many chairs are there?`, `${r * s} chairs`, r * s]; },
    (i, w) => { const a = i(60, 99), b = i(25, 55); return [`A ribbon is ${a} inches long. ${w(0)} cuts off ${b} inches. How long is the piece that's left?`, `${a - b} inches`, a - b]; },
    (i) => { const t = i(48, 90), a = i(19, 40); return [`There are ${t} seats on the bus and ${a} are taken. How many are empty?`, `${t - a} seats`, t - a]; },
  ] },
  g3: { name: "Word problems, third grade", make: [
    (i, w) => { const a = i(3, 9), b = i(4, 9); return [`${w(0)} buys ${a} packs of markers. Each pack has ${b} markers. How many markers is that?`, `${a * b} markers`, a * b]; },
    (i) => { const b = i(3, 9), q = i(4, 9); return [`${b * q} students are split into teams of ${b}. How many teams are there?`, `${q} teams`, q]; },
    (i, w) => { const p = i(3, 9), n = i(3, 8), bill = Math.ceil((p * n + 3) / 10) * 10; return [`Tickets cost $${p} each. ${w(0)} buys ${n} and pays with $${bill}. How much change does ${w(0)} get?`, `$${bill - p * n}`, bill - p * n]; },
    (i) => { const l = i(5, 12), v = i(3, 9); return [`A garden is ${l} feet long and ${v} feet wide. What is its area?`, `${l * v} square feet`, l * v]; },
    (i) => { const l = i(8, 20), v = i(5, 15); return [`A yard is ${l} yards long and ${v} yards wide. How much fence goes all the way around?`, `${2 * (l + v)} yards`, 2 * (l + v)]; },
    (i, w) => { const a = i(215, 480), b = i(125, 390); return [`${w(0)}'s family drove ${a} miles on Saturday and ${b} on Sunday. How far did they drive in all?`, `${a + b} miles`, a + b]; },
    (i, w) => { const m = i(2, 5) * 10 + 5, s = i(1, 4) * 5, t = s + m, e = t % 60, h = 3 + Math.floor(t / 60); return [`${w(0)} starts homework at 3:${String(s).padStart(2, "0")} and works for ${m} minutes. What time is it when ${w(0)} is done?`, `${h}:${String(e).padStart(2, "0")}`, h * 60 + e]; },
    (i, w) => { const n = i(3, 6), each = i(4, 8), x = i(2, 9); return [`${w(0)} bakes ${n} trays of ${each} rolls and drops ${x} of them. How many good rolls are there?`, `${n * each - x} rolls`, n * each - x]; },
  ] },
  g4: { name: "Word problems, fourth grade", make: [
    (i) => { const a = i(12, 36), b = i(14, 28); return [`A theater has ${a} rows with ${b} seats in each. How many seats does it have?`, `${a * b} seats`, a * b]; },
    (i) => { const b = i(4, 9), q = i(12, 38), r = i(1, b - 1), t = b * q + r; return [`${t} eggs are packed into cartons of ${b}. How many cartons are full, and how many eggs are left over?`, `${q} full, ${r} left over`, q * 100 + r]; },
    (i, w) => { const p = i(12, 35), n = i(3, 6), f = i(5, 15); return [`${w(0)} orders ${n} shirts for $${p} each and pays $${f} for shipping. What is the total?`, `$${p * n + f}`, p * n + f]; },
    (i, w) => { const d = [4, 5, 6, 8][i(0, 3)], k = i(3, 9), n = i(1, d - 1); return [`${w(0)} has ${d * k} baseball cards. ${n}/${d} of them are from last year. How many is that?`, `${n * k} cards`, n * k]; },
    (i) => { const a = i(1250, 4800), b = i(1100, 3900); return [`The museum had ${a.toLocaleString("en-US")} visitors in May and ${b.toLocaleString("en-US")} in June. How many came in the two months?`, `${(a + b).toLocaleString("en-US")} visitors`, a + b]; },
    (i, w) => { const f = i(3, 8), n = i(2, 11); return [`${w(0)} is ${f} feet ${n} ${n === 1 ? "inch" : "inches"} from the wall. How many inches is that?`, `${f * 12 + n} inches`, f * 12 + n]; },
    (i) => { const l = i(8, 24), s = i(6, 12); return [`A rectangle has an area of ${l * s} square inches. One side is ${s} inches. How long is the other side?`, `${l} inches`, l]; },
    (i, w) => { const t = i(3, 7), a = i(25, 60), s = i(40, 120); return [`${w(0)} saves $${a} a month for ${t} months, then spends $${s > a * t - 10 ? a : s}. How much is left?`, `$${a * t - (s > a * t - 10 ? a : s)}`, a * t - (s > a * t - 10 ? a : s)]; },
  ] },
  g5: { name: "Word problems, fifth grade", make: [
    (i, w) => { const p = i(5, 19) * 25, n = i(3, 8); return [`One notebook costs ${money(p)}. How much does ${w(0)} pay for ${n}?`, money(p * n), p * n]; },
    (i, w) => { const n = i(3, 8), p = i(60, 190) * 5; return [`${w(0)} and friends split a bill of ${money(p * n)} evenly among ${n} people. What does each one pay?`, money(p), p]; },
    (i) => { const a = i(3, 9), b = i(4, 10), c = i(2, 8); return [`A box is ${a} inches long, ${b} inches wide and ${c} inches high. What is its volume?`, `${a * b * c} cubic inches`, a * b * c]; },
    (i, w) => { const d = [3, 4, 5][i(0, 2)], n = i(1, d - 1), k = i(2, 6), t = n * k, f = t % d; return [`A recipe needs ${n}/${d} cup of sugar. ${w(0)} makes it ${k} times. How much sugar is that?`, f ? `${t >= d ? `${Math.floor(t / d)} ` : ""}${frac(f, d)} ${t > d ? "cups" : "cup"}` : `${t / d} ${t === d ? "cup" : "cups"}`, t / d]; },
    (i) => { const v = i(45, 65), h = i(3, 7); return [`A train goes ${v} miles in an hour. How far does it go in ${h} hours and 30 minutes?`, `${v * h + v / 2} miles`, v * h + v / 2]; },
    (i, w) => { const a = i(125, 480), b = i(105, a - 15); return [`${w(0)} jumped ${(a / 100).toFixed(2)} meters and ${w(1)} jumped ${(b / 100).toFixed(2)} meters. How much farther did ${w(0)} jump?`, `${((a - b) / 100).toFixed(2)} meters`, (a - b) / 100]; },
    (i) => { const b = i(12, 28), q = i(14, 45), r = i(1, b - 1); return [`${b * q + r} people are going by bus. Each bus holds ${b}. How many buses are needed?`, `${q + 1} buses`, q + 1]; },
    (i, w) => { const p = i(2, 9) * 10, o = [10, 20, 25, 50][i(0, 3)]; return [`A $${p} jacket is ${o}% off. What does ${w(0)} pay?`, money(p * 100 - p * o), p * 100 - p * o]; },
  ] },
};
const g2 = (a: number, b: number): number => (b ? g2(b, a % b) : a);
function frac(n: number, d: number) { const g = g2(n, d); return `${n / g}/${d / g}`; }
export function makeStories(id: string, seed: number): Story[] {
  const r = rng(seed * 211 + id.length * 7 + Number(id[1])), i: I = (a, b) => a + Math.floor(r() * (b - a + 1)), mix = <T,>(a: T[]) => { const b = [...a]; for (let k = b.length - 1; k > 0; k--) { const j = i(0, k); [b[k], b[j]] = [b[j], b[k]]; } return b; };
  const who = mix(NAMES); let at = 0;
  return mix(STORIES[id].make).slice(0, 6).map((f) => { const a = at; at += 2; return f(i, (k) => who[(a + k) % who.length]); });
}
export const fold = (t: string, size: number, room: number) => { const out: string[] = []; for (const w of t.split(" ")) { const l = out[out.length - 1]; if (l !== undefined && wide(`${l} ${w}`) * size <= room) out[out.length - 1] = `${l} ${w}`; else out.push(w); } return out; };
export function stories(o: Opts): Sheet[] {
  const id = String(o.grade) in STORIES ? String(o.grade) : "g3", seed = num(o.seed, 1, 999999, 1), list = makeStories(id, seed);
  const page = (key: boolean) => {
    const p = new Pen(ps(o)), top = 104, h = (p.h - top - M) / 6, fs = 15;
    header(p, STORIES[id].name, key ? `Answer key, sheet ${seed}` : "Show your work in the space under each problem.", !key);
    list.forEach(([t, a], k) => {
      const y = top + k * h; p.text(M, y + 14, `${k + 1}.`, 11, { c: SOFT });
      fold(t, fs, p.w - 2 * M - 26).forEach((l, j) => p.text(M + 24, y + 14 + j * 20, l, fs, { font: "school" }));
      if (key) p.text(p.w - M, y + h - 22, a, 16, { font: "school", bold: true, c: RED, align: "end" }); else p.text(p.w - M - 176, y + h - 22, "Answer", 10, { c: SOFT, align: "end" }).line(p.w - M - 170, y + h - 20, p.w - M, y + h - 20, 0.75, RULE);
    });
    return p.done();
  };
  return o.answers === "no" ? [page(false)] : [page(false), page(true)];
}
