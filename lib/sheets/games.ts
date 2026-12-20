import { FAINT, INK, Pen, RED, RULE, SOFT, WASH, type Sheet } from "../draw";
import { MORE_WORDS } from "../places";
import { M, header, num, ps, rng, type Opts } from "./shared";

const SCHOOL = { font: "school" as const };
const seedOf = (o: Opts) => num(o.seed, 1, 999999, 1);
type Rand = () => number;
const shuffle = <T,>(a: T[], r: Rand) => {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
};

// ---------- sudoku
const N9 = Array.from({ length: 81 }, (_, i) => i), bits = (x: number) => { let n = 0; for (; x; x &= x - 1) n++; return n; };
const box = (i: number) => Math.floor(i / 27) * 3 + Math.floor((i % 9) / 3);
/** Counts solutions up to `max`, always filling the cell with the fewest choices first. */
export function solutions(g: number[], max = 2, r?: Rand): { count: number; first: number[] } {
  const R = Array(9).fill(0), C = Array(9).fill(0), B = Array(9).fill(0), a = [...g];
  let count = 0, first: number[] = [];
  const put = (i: number, v: number) => { const b = 1 << v; R[(i / 9) | 0] ^= b; C[i % 9] ^= b; B[box(i)] ^= b; };
  N9.forEach((i) => a[i] && put(i, a[i]));
  const go = () => {
    let at = -1, best = 10, free = 0;
    for (const i of N9) {
      if (a[i]) continue;
      const f = ~(R[(i / 9) | 0] | C[i % 9] | B[box(i)]) & 1022, n = bits(f);
      if (n < best) { best = n; at = i; free = f; if (n < 2) break; }
    }
    if (at < 0) { count++; if (!first.length) first = [...a]; return; }
    const vs = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => free & (1 << v));
    for (const v of r ? shuffle(vs, r) : vs) {
      a[at] = v; put(at, v);
      go();
      put(at, v); a[at] = 0;
      if (count >= max) return;
    }
  };
  go();
  return { count, first };
}
/** True when the puzzle can be finished by only ever filling a cell or a spot that has one choice left. */
export function singlesOnly(g: number[]): boolean {
  const a = [...g];
  const units = Array.from({ length: 9 }, (_, k) => [N9.filter((i) => ((i / 9) | 0) === k), N9.filter((i) => i % 9 === k), N9.filter((i) => box(i) === k)]).flat();
  const can = (i: number, v: number) => !a[i] && !N9.some((j) => a[j] === v && (((j / 9) | 0) === ((i / 9) | 0) || j % 9 === i % 9 || box(j) === box(i)));
  for (let moved = true; moved; ) {
    moved = false;
    for (const i of N9) if (!a[i]) { const vs = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((v) => can(i, v)); if (vs.length === 1) { a[i] = vs[0]; moved = true; } }
    for (const u of units) for (let v = 1; v < 10; v++) { const at = u.filter((i) => can(i, v)); if (at.length === 1) { a[at[0]] = v; moved = true; } }
  }
  return a.every(Boolean);
}
const GIVENS: Record<string, number> = { easy: 40, medium: 32, hard: 26 };
export function makeSudoku(level: string, seed: number) {
  const want = GIVENS[level] ?? 40, r = rng(seed * 7 + want);
  for (;;) {
    const full = solutions(Array(81).fill(0), 1, r).first, g = [...full];
    let left = 81;
    for (const i of shuffle(N9.slice(0, 41), r)) { // remove in mirrored pairs, as printed sudoku usually does
      if (left <= want) break;
      const j = 80 - i, a = g[i], b = g[j];
      g[i] = g[j] = 0;
      if (solutions(g).count !== 1 || (level !== "hard" && !singlesOnly(g))) { g[i] = a; g[j] = b; } else left -= i === j ? 1 : 2;
    }
    if (left <= want + 2) return { puzzle: g, solution: full };
  }
}
export function sudoku(o: Opts): Sheet[] {
  const level = String(o.level) in GIVENS ? String(o.level) : "easy", per = num(o.per, 1, 4, 1) > 1 ? 4 : 1, seed = seedOf(o);
  const list = Array.from({ length: per }, (_, i) => makeSudoku(level, seed * 10 + i)), name = `${level[0].toUpperCase()}${level.slice(1)} sudoku`;
  const draw = (answers: boolean) => {
    const p = new Pen(ps(o));
    header(p, name, answers ? `Solution, puzzle ${seed}` : `Puzzle ${seed}. Every row, column and box holds 1 to 9 once.`, false);
    const s = per > 1 ? 252 : 504, gx = p.w - 2 * M - 2 * s, gy = per > 1 ? 46 : 0;
    list.forEach(({ puzzle, solution }, k) => {
      const x = per > 1 ? M + (k % 2) * (s + gx) : (p.w - s) / 2, y = 112 + Math.floor(k / 2) * (s + gy), c = s / 9;
      N9.forEach((i) => {
        const v = puzzle[i] || (answers ? solution[i] : 0);
        if (v) p.text(x + c * ((i % 9) + 0.5), y + c * (Math.floor(i / 9) + 0.5) + c * 0.19, v, c * 0.54, { align: "middle", c: puzzle[i] ? INK : RED, bold: !puzzle[i] });
      });
      for (const thick of [false, true]) for (let i = 0; i < 10; i++) if ((i % 3 === 0) === thick) p.line(x, y + c * i, x + s, y + c * i, thick ? 2 : 0.6, thick ? INK : SOFT).line(x + c * i, y, x + c * i, y + s, thick ? 2 : 0.6, thick ? INK : SOFT);
    });
    return p.done();
  };
  return o.answers === "no" ? [draw(false)] : [draw(false), draw(true)];
}

// ---------- maze
const SIZES: Record<string, number> = { easy: 12, medium: 20, hard: 32 };
export function makeMaze(cols: number, rows: number, seed: number) {
  const r = rng(seed), right = Array(cols * rows).fill(true), down = Array(cols * rows).fill(true), seen = Array(cols * rows).fill(false), stack = [0];
  seen[0] = true;
  const next = (i: number) => [i % cols ? i - 1 : -1, i % cols < cols - 1 ? i + 1 : -1, i - cols, i + cols < cols * rows ? i + cols : -1].filter((j) => j >= 0);
  const open = (i: number, j: number) => void ((Math.abs(i - j) === 1 && cols > 1 ? right : down)[Math.min(i, j)] = false);
  while (stack.length) {
    const i = stack[stack.length - 1], n = next(i).filter((j) => !seen[j]);
    if (!n.length) { stack.pop(); continue; }
    const j = n[Math.floor(r() * n.length)];
    open(i, j); seen[j] = true; stack.push(j);
  }
  const closed = (i: number, j: number) => (Math.abs(i - j) === 1 ? right : down)[Math.min(i, j)];
  const from = Array(cols * rows).fill(-1), q = [0];
  for (let k = 0; k < q.length; k++) for (const j of next(q[k])) if (j && from[j] < 0 && !closed(q[k], j)) { from[j] = q[k]; q.push(j); }
  const path = [cols * rows - 1];
  while (path[0]) path.unshift(from[path[0]]);
  return { right, down, path, reached: q.length };
}
export function maze(o: Opts): Sheet[] {
  const level = String(o.level) in SIZES ? String(o.level) : "easy", seed = seedOf(o), cols = SIZES[level];
  const draw = (answers: boolean) => {
    const p = new Pen(ps(o)), top = 100, s = (p.w - 2 * M) / cols, rows = Math.floor((p.h - top - M - 14) / s), { right, down, path } = makeMaze(cols, rows, seed), at = (i: number) => [M + s * ((i % cols) + 0.5), top + s * (Math.floor(i / cols) + 0.5)];
    header(p, `${level[0].toUpperCase()}${level.slice(1)} maze`, answers ? `Solution, maze ${seed}` : `Maze ${seed}. Start at the top left and find the way out at the bottom right.`, false);
    if (answers) for (let k = 1; k < path.length; k++) { const [a, b] = at(path[k - 1]), [c, d] = at(path[k]); p.line(a, b, c, d, Math.min(5, s * 0.22), RED); }
    const w = Math.min(2, s * 0.09), R = M + s * cols, B = top + s * rows;
    p.line(M + s, top, R, top, w).line(M, top, M, B, w).line(M, B, R - s, B, w).line(R, top, R, B, w);
    // Neighboring wall pieces are joined into one line, which keeps the file small.
    for (let y = 0; y < rows - 1; y++) for (let x = 0, a = -1; x <= cols; x++) { const on = x < cols && down[y * cols + x]; if (on && a < 0) a = x; if (!on && a >= 0) { p.line(M + s * a, top + s * (y + 1), M + s * x, top + s * (y + 1), w); a = -1; } }
    for (let x = 0; x < cols - 1; x++) for (let y = 0, a = -1; y <= rows; y++) { const on = y < rows && right[y * cols + x]; if (on && a < 0) a = y; if (!on && a >= 0) { p.line(M + s * (x + 1), top + s * a, M + s * (x + 1), top + s * y, w); a = -1; } }
    if (!answers) p.text(M, top - 7, "Start", 10, { bold: true }).text(R, B + 13, "Finish", 10, { bold: true, align: "end" });
    return p.done();
  };
  return o.answers === "no" ? [draw(false)] : [draw(false), draw(true)];
}

// ---------- word search
export const WORDS: Record<string, [string, string[]]> = {
  animals: ["Animals", ["TIGER", "ZEBRA", "MONKEY", "RABBIT", "GIRAFFE", "ELEPHANT", "KANGAROO", "DOLPHIN", "TURTLE", "PENGUIN", "SQUIRREL", "HEDGEHOG", "CHEETAH", "OTTER", "BADGER"]],
  fruit: ["Fruit", ["PLUM", "BANANA", "CHERRY", "ORANGE", "MANGO", "PEACH", "GRAPE", "LEMON", "PAPAYA", "APRICOT", "BLUEBERRY", "PINEAPPLE", "COCONUT", "RASPBERRY", "MELON"]],
  space: ["Space", ["PLANET", "COMET", "SATURN", "JUPITER", "GALAXY", "ROCKET", "ORBIT", "ECLIPSE", "ASTEROID", "NEPTUNE", "TELESCOPE", "GRAVITY", "MERCURY", "URANUS", "METEOR"]],
  weather: ["Weather", ["THUNDER", "RAINBOW", "CLOUDY", "BLIZZARD", "SUNSHINE", "FROST", "HURRICANE", "DRIZZLE", "TORNADO", "BREEZE", "LIGHTNING", "FOGGY", "ICICLE", "STORM", "HUMID"]],
  school: ["School", ["PENCIL", "TEACHER", "NOTEBOOK", "LIBRARY", "RECESS", "SCIENCE", "BACKPACK", "ERASER", "CRAYON", "READING", "HISTORY", "MARKER", "DESK", "LESSON", "RULER"]],
  winter: ["Winter", ["SNOWMAN", "MITTENS", "SCARF", "ICICLE", "SLED", "BLIZZARD", "FROZEN", "JANUARY", "PENGUIN", "SNOWFLAKE", "SHOVEL", "FIREPLACE", "SKATING", "COCOA", "BOOTS"]],
  spring: ["Spring", ["TULIP", "BLOSSOM", "RAINBOW", "UMBRELLA", "BUTTERFLY", "GARDEN", "SPROUT", "PUDDLE", "ROBIN", "DAFFODIL", "SEEDS", "SHOWERS", "LADYBUG", "NEST", "MEADOW"]],
  summer: ["Summer", ["BEACH", "SUNSCREEN", "PICNIC", "SWIMMING", "LEMONADE", "VACATION", "SANDCASTLE", "CAMPING", "SUNGLASSES", "POPSICLE", "FIREFLY", "HAMMOCK", "OCEAN", "SANDALS", "SPRINKLER"]],
  fall: ["Fall", ["PUMPKIN", "ACORN", "HARVEST", "SCARECROW", "LEAVES", "OCTOBER", "HAYRIDE", "SWEATER", "CORNFIELD", "ORCHARD", "SQUASH", "CIDER", "BONFIRE", "MAPLE", "RAKE"]],
};
WORDS.christmas = ["Christmas", ["REINDEER", "ORNAMENT", "STOCKING", "MISTLETOE", "PRESENTS", "SLEIGH", "CHIMNEY", "CAROLS", "GARLAND", "WREATH", "CANDLE", "COOKIES", "TINSEL", "GINGERBREAD", "HOLLY"]];
for (const [k, name, words] of MORE_WORDS) WORDS[k] = [name, words];
const BLOCK = ["ASS", "SEX", "TIT", "CUM", "FUC", "FUK", "SHIT", "DICK", "COCK", "CUNT", "PISS", "FAG", "NIG", "RAPE", "SLUT", "HOE", "KKK", "GOD", "DAMN", "HELL", "NAZI", "PORN", "ANAL", "ANUS", "POO", "PEE", "BUM", "DIE", "KILL", "GUN"];
const DIRS: Record<string, [number, number][]> = { easy: [[1, 0], [0, 1]], medium: [[1, 0], [0, 1], [1, 1], [1, -1]], hard: [[1, 0], [0, 1], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]] };
const lines = (g: string[], n: number) => {
  const out: string[] = [], run = (x: number, y: number, dx: number, dy: number) => { let s = ""; for (; x >= 0 && y >= 0 && x < n && y < n; x += dx, y += dy) s += g[y * n + x]; out.push(s, [...s].reverse().join("")); };
  for (let i = 0; i < n; i++) { run(0, i, 1, 0); run(i, 0, 0, 1); run(i, 0, 1, 1); run(i, 0, -1, 1); if (i) { run(0, i, 1, 1); run(n - 1, i, -1, 1); } }
  return out;
};
export const times = (g: string[], n: number, w: string) => lines(g, n).reduce((a, s) => { let k = 0; for (let i = s.indexOf(w); i >= 0; i = s.indexOf(w, i + 1)) k++; return a + k; }, 0);
export function makeSearch(topic: string, level: string, seed: number) {
  const words = [...(WORDS[topic] ?? WORDS.animals)[1]].sort((a, b) => b.length - a.length), n = level === "easy" ? 12 : 15, pick = level === "easy" ? words.slice(5) : words, dirs = DIRS[level] ?? DIRS.easy;
  for (let t = 0; ; t++) {
    const r = rng(seed * 101 + t), g: string[] = Array(n * n).fill(""), spots: Record<string, [number, number, number, number]> = {};
    const placed = pick.every((w) => {
      for (let k = 0; k < 300; k++) {
        const [dx, dy] = dirs[Math.floor(r() * dirs.length)], x = Math.floor(r() * n), y = Math.floor(r() * n), L = w.length - 1, ex = x + dx * L, ey = y + dy * L;
        if (ex < 0 || ey < 0 || ex >= n || ey >= n || [...w].some((c, i) => g[(y + dy * i) * n + x + dx * i] && g[(y + dy * i) * n + x + dx * i] !== c)) continue;
        [...w].forEach((c, i) => (g[(y + dy * i) * n + x + dx * i] = c));
        spots[w] = [x, y, ex, ey];
        return true;
      }
      return false;
    });
    if (!placed) continue;
    const kept = [...g], clean = (s: string[]) => { const ls = lines(s.map((c) => c || "."), n); return !BLOCK.some((b) => ls.some((l) => l.includes(b) && !pick.some((w) => w.includes(b) || [...w].reverse().join("").includes(b)))); };
    for (let k = 0; k < 40; k++) {
      const f = kept.map((c) => c || "ABCDEFGHIKLMNOPRSTUWY"[Math.floor(r() * 21)]);
      if (clean(f) && pick.every((w) => times(f, n, w) === 1)) return { grid: f, n, words: [...pick].sort(), spots };
    }
  }
}
export function search(o: Opts): Sheet[] {
  const topic = String(o.topic) in WORDS ? String(o.topic) : "animals", level = String(o.level) in DIRS ? String(o.level) : "easy", seed = seedOf(o), q = makeSearch(topic, level, seed);
  const how = level === "easy" ? "Words go across and down." : level === "medium" ? "Words go across, down and diagonally." : "Words go in every direction, also backwards.";
  const draw = (answers: boolean) => {
    const p = new Pen(ps(o)), top = 98, s = 480, c = s / q.n, x0 = (p.w - s) / 2;
    header(p, `${WORDS[topic][0]} word search`, answers ? `Solution, puzzle ${seed}` : how, !answers);
    if (answers) for (const [x, y, ex, ey] of Object.values(q.spots)) p.line(x0 + c * (x + 0.5), top + c * (y + 0.5), x0 + c * (ex + 0.5), top + c * (ey + 0.5), c * 0.62, "#ffe27a");
    q.grid.forEach((ch, i) => p.text(x0 + c * ((i % q.n) + 0.5), top + c * (Math.floor(i / q.n) + 0.5) + c * 0.2, ch, c * 0.56, { ...SCHOOL, align: "middle" }));
    p.rect(x0, top, s, s, { stroke: INK, sw: 1.25 });
    const per = Math.ceil(q.words.length / 3);
    q.words.forEach((w, i) => p.text(x0 + 10 + Math.floor(i / per) * (s / 3), top + s + 32 + (i % per) * 23, w[0] + w.slice(1).toLowerCase(), 15, SCHOOL));
    return p.done();
  };
  return o.answers === "no" ? [draw(false)] : [draw(false), draw(true)];
}

// ---------- bingo
export function makeBingo(seed: number) {
  const r = rng(seed * 13 + 5);
  return Array.from({ length: 5 }, (_, c) => shuffle(Array.from({ length: 15 }, (_, i) => c * 15 + i + 1), r).slice(0, 5));
}
export function bingo(o: Opts): Sheet[] {
  const pages = num(o.pages, 1, 10, 1), blank = o.numbers === "no", free = o.free !== "no", seed = seedOf(o), out: Sheet[] = [];
  for (let g = 0; g < pages; g++) {
    const p = new Pen(ps(o)), s = 250, gx = p.w - 2 * M - 2 * s, hh = 50, c = s / 5, gy = Math.min(36, p.h - 2 * M - 2 * (s + hh));
    for (let k = 0; k < 4; k++) {
      const card = makeBingo((seed * 1000 + g * 4 + k) % 999999), x = M + (k % 2) * (s + gx), y = (p.h - 2 * (s + hh) - gy) / 2 + Math.floor(k / 2) * (s + hh + gy);
      p.rect(x, y, s, hh, { fill: INK });
      [..."BINGO"].forEach((ch, i) => p.text(x + c * (i + 0.5), y + 36, ch, 31, { align: "middle", bold: true, c: "#ffffff" }));
      if (free) p.rect(x + 2 * c, y + hh + 2 * c, c, c, { fill: WASH });
      for (let i = 0; i < 25; i++) {
        const cx = x + c * ((i % 5) + 0.5), cy = y + hh + c * (Math.floor(i / 5) + 0.5);
        if (i === 12 && free) p.text(cx, cy + 5, "FREE", 13, { align: "middle", bold: true });
        else if (!blank) p.text(cx, cy + 9, card[i % 5][Math.floor(i / 5)], 25, { align: "middle" });
      }
      for (let i = 0; i < 6; i++) p.line(x, y + hh + c * i, x + s, y + hh + c * i, i % 5 ? 0.75 : 1.75, i % 5 ? SOFT : INK).line(x + c * i, y + hh, x + c * i, y + hh + s, i % 5 ? 0.75 : 1.75, i % 5 ? SOFT : INK);
    }
    out.push(p.done());
  }
  return out;
}
/** The 75 numbers to call, ready to cut out. */
export function calls(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), top = 92, cw = (p.w - 2 * M) / 5, h = (p.h - top - M) / 15;
  header(p, "Bingo call sheet", "Cut along the lines and draw from a bowl, or check off each number.", false);
  for (let c = 0; c < 5; c++) for (let r = 0; r < 15; r++) p.text(M + cw * (c + 0.5), top + h * (r + 0.5) + 7, `${"BINGO"[c]} ${c * 15 + r + 1}`, 19, { align: "middle", bold: true });
  for (let r = 0; r <= 15; r++) p.line(M, top + h * r, p.w - M, top + h * r, 0.6, RULE);
  for (let c = 0; c <= 5; c++) p.line(M + cw * c, top, M + cw * c, p.h - M, 0.6, RULE);
  return [p.done()];
}

// ---------- paper and pencil games
export function tictactoe(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), n = num(o.boards, 1, 24, 12), cols = n > 12 ? 4 : n > 4 ? 3 : n > 1 ? 2 : 1, rows = Math.ceil(n / cols), top = 88, cw = (p.w - 2 * M) / cols, ch = (p.h - top - M) / rows, s = Math.min(cw, ch) - 28;
  header(p, "Tic tac toe", "Three in a row wins.", false);
  for (let i = 0; i < n; i++) {
    const x = M + cw * ((i % cols) + 0.5) - s / 2, y = top + ch * (Math.floor(i / cols) + 0.5) - s / 2;
    for (const k of [1, 2]) p.line(x + (s * k) / 3, y, x + (s * k) / 3, y + s, 2.25).line(x, y + (s * k) / 3, x + s, y + (s * k) / 3, 2.25);
  }
  return [p.done()];
}
export function dotsboxes(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), big = o.size !== "small", top = 100, cols = big ? 15 : 18;
  const s = (p.w - 2 * M - 8) / cols, rows = Math.floor((p.h - top - M) / s);
  header(p, "Dots and boxes", "Take turns joining two dots. Close a box, write your initial in it and go again.", false);
  for (let i = 0; i <= cols; i++) for (let j = 0; j <= rows; j++) p.circle(M + 4 + i * s, top + j * s, 2, { fill: INK });
  return [p.done()];
}
export function battleship(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), s = 28, top = 104, gap = (p.h - top - M + 10 - 2 * 11 * s) / 1;
  header(p, "Battleship grids", "Place 5 ships on your own waters: 5, 4, 3, 3 and 2 squares long.", true);
  ["My waters", "Enemy waters"].forEach((t, k) => {
    const x = M, y = top + k * (11 * s + Math.min(26, gap));
    p.rect(x, y, 11 * s, s, { fill: WASH }).rect(x, y, s, 11 * s, { fill: WASH });
    for (let i = 1; i < 11; i++) p.text(x + s * (i + 0.5), y + s * 0.68, i, 13, { align: "middle", bold: true }).text(x + s / 2, y + s * (i + 0.68), "ABCDEFGHIJ"[i - 1], 13, { align: "middle", bold: true });
    for (let i = 0; i < 12; i++) p.line(x, y + s * i, x + 11 * s, y + s * i, 0.75, i % 11 ? RULE : INK).line(x + s * i, y, x + s * i, y + 11 * s, 0.75, i % 11 ? RULE : INK);
    const tx = x + 11 * s + 28;
    p.text(tx, y + 18, t, 15, { bold: true });
    if (k) ["Mark a miss with a dot", "and a hit with an X.", "Say sunk when every", "square of a ship is hit."].forEach((l, i) => p.text(tx, y + 42 + i * 16, l, 11, { c: SOFT }));
    else ([["Carrier", 5], ["Battleship", 4], ["Cruiser", 3], ["Submarine", 3], ["Destroyer", 2]] as const).forEach(([l, n], i) => {
      p.text(tx, y + 48 + i * 40, l, 11.5);
      for (let q = 0; q < n; q++) p.rect(tx + q * 17, y + 54 + i * 40, 15, 15, { stroke: INK, sw: 0.9, fill: FAINT });
    });
  });
  return [p.done()];
}
