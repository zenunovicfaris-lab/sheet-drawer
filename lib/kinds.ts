import { MONTHS } from "./dates";
import type { Sheet } from "./draw";
import * as cal from "./sheets/calendar";
import * as math from "./sheets/math";
import * as paper from "./sheets/paper";
import * as math2 from "./sheets/math2";
import { cursive } from "./sheets/cursive";
import * as cls from "./sheets/class";
import * as use from "./sheets/useful";
import * as maps from "./sheets/maps";
import { STORIES, stories } from "./sheets/words";
import * as xm from "./sheets/christmas";
import * as games from "./sheets/games";
import * as logs from "./sheets/logs";
import * as charts from "./sheets/charts";
import type { Opts } from "./sheets/shared";

export type { Opts };
export type Field =
  | { key: string; label: string; type: "select"; options: [string | number, string][] }
  | { key: string; label: string; type: "number"; min: number; max: number }
  | { key: string; label: string; type: "text"; max: number }
  | { key: string; label: string; type: "seed" };
export type Kind = { fields: Field[]; defaults: Opts; render: (o: Opts) => Sheet[] };

const pick = (key: string, label: string, options: [string | number, string][]): Field => ({ key, label, type: "select", options });
const count = (key: string, label: string, min: number, max: number): Field => ({ key, label, type: "number", min, max });
const yes = (key: string, label: string, y = "Show", n = "Hide") => pick(key, label, [["yes", y], ["no", n]]);
const PAPER = pick("paper", "Paper", [["letter", "US Letter"], ["a4", "A4"]]);
const START = pick("start", "Week starts on", [["sun", "Sunday"], ["mon", "Monday"]]);
const TURN = pick("turn", "Page direction", [["landscape", "Landscape"], ["portrait", "Portrait"]]);
const HOLIDAYS = yes("holidays", "US holidays");
const NOTES = yes("notes", "Notes area");
const YEAR = count("year", "Year", 1900, 2199);
const ANSWERS = pick("answers", "Answer key", [["yes", "On the last page"], ["no", "Leave out"]]);
const FILL = pick("fill", "Numbers", [["full", "All filled in"], ["some", "Some missing"], ["blank", "Empty grid"]]);
const COLOR = pick("color", "Line color", [["blue", "Blue"], ["gray", "Gray"], ["black", "Black"]]);
const SEED: Field = { key: "seed", label: "New problems", type: "seed" };
const base = { paper: "letter" };

const LEVEL = pick("level", "Difficulty", [["easy", "Easy"], ["medium", "Medium"], ["hard", "Hard"]]);
const SOLVED = pick("answers", "Solution", [["yes", "On the last page"], ["no", "Leave out"]]);
const game = { ...base, level: "easy", answers: "yes", seed: 1 };

export const KINDS: Record<string, Kind> = {
  month: { fields: [{ key: "events", label: "Your own dates, like 14 Dentist, 22 Game", type: "text", max: 300 }, pick("month", "Month", MONTHS.map((m, i) => [i + 1, m])), YEAR, START, HOLIDAYS, TURN, NOTES, PAPER], defaults: { ...base, events: "", year: 2027, month: 1, start: "sun", holidays: "yes", turn: "landscape", notes: "no" }, render: cal.month },
  blank: { fields: [START, TURN, NOTES, PAPER], defaults: { ...base, mode: "blank", start: "sun", turn: "landscape", notes: "no" }, render: cal.month },
  year: { fields: [YEAR, START, HOLIDAYS, TURN, PAPER], defaults: { ...base, year: 2027, start: "sun", holidays: "yes", turn: "portrait" }, render: cal.year },
  school: { fields: [count("year", "Starts in fall of", 1900, 2198), START, HOLIDAYS, TURN, PAPER], defaults: { ...base, year: 2027, from: 8, start: "sun", holidays: "yes", turn: "portrait" }, render: cal.year },
  week: { fields: [START, pick("hours", "Rows", [["no", "Open lines"], ["yes", "Every hour"]]), PAPER], defaults: { ...base, start: "mon", hours: "no" }, render: cal.week },
  day: { fields: [pick("from", "First hour", [[5, "5 am"], [6, "6 am"], [7, "7 am"], [8, "8 am"], [9, "9 am"]]), PAPER], defaults: { ...base, from: 6 }, render: cal.day },
  todo: { fields: [{ key: "title", label: "Heading", type: "text", max: 28 }, pick("cols", "Columns", [[1, "One"], [2, "Two"]]), PAPER], defaults: { ...base, title: "To do", cols: 1 }, render: cal.todo },
  habit: { fields: [count("habits", "Number of habits", 5, 20), PAPER], defaults: { ...base, habits: 12 }, render: cal.habit },

  log: { fields: [PAPER], defaults: { ...base, log: "pressure" }, render: logs.log },
  weeklog: { fields: [START, PAPER], defaults: { ...base, log: "time", start: "mon" }, render: logs.log },
  meals: { fields: [START, yes("shop", "Shopping list"), PAPER], defaults: { ...base, start: "mon", shop: "yes" }, render: logs.meals },
  chores: { fields: [{ key: "who", label: "Name, if you like", type: "text", max: 14 }, count("rows", "Number of chores", 4, 14), START, PAPER], defaults: { ...base, who: "", rows: 8, start: "mon" }, render: logs.chores },
  budget: { fields: [PAPER], defaults: base, render: logs.budget },
  timetable: { fields: [count("periods", "Rows", 4, 12), PAPER], defaults: { ...base, periods: 8 }, render: logs.timetable },
  ruler: { fields: [count("count", "Rulers on the page", 1, 4), PAPER], defaults: { ...base, count: 3 }, render: logs.ruler },

  chart: { fields: [pick("size", "Goes up to", [[10, "10 × 10"], [12, "12 × 12"], [15, "15 × 15"], [20, "20 × 20"]]), FILL, PAPER], defaults: { ...base, size: 12, fill: "full", seed: 1 }, render: math.chart },
  arithmetic: { fields: [pick("skill", "Skill", Object.entries(math.SKILLS)), ANSWERS, PAPER, SEED], defaults: { ...base, skill: "add20", answers: "yes", seed: 1 }, render: math.arithmetic },
  table: { fields: [count("table", "Times table", 2, 20), pick("order", "Practice order", [["mixed", "Mixed up"], ["inorder", "In order"]]), ANSWERS, PAPER, SEED], defaults: { ...base, table: 2, order: "mixed", answers: "yes", seed: 1 }, render: math.table },
  hundred: { fields: [pick("max", "Counts to", [[50, "50"], [100, "100"], [120, "120"], [200, "200"]]), FILL, pick("step", "Highlight counting by", [[0, "Nothing"], [2, "2s"], [3, "3s"], [4, "4s"], [5, "5s"], [10, "10s"]]), PAPER], defaults: { ...base, max: 100, fill: "full", step: 0, seed: 1 }, render: math.hundred },
  drill: { fields: [pick("drill", "Skill", Object.entries(math2.DRILLS).map(([k, d]) => [k, d.name])), ANSWERS, PAPER, SEED], defaults: { ...base, drill: "compare20", answers: "yes", seed: 1 }, render: math2.drill },
  divide: { fields: [count("by", "Divide by", 2, 12), pick("order", "Order", [["mixed", "Mixed up"], ["inorder", "In order"]]), ANSWERS, PAPER, SEED], defaults: { ...base, by: 2, order: "mixed", answers: "yes", seed: 1 }, render: math2.divide },
  flash: { fields: [pick("table", "Cards", [[0, "2s to 9s, 36 cards"], ...Array.from({ length: 11 }, (_, i): [number, string] => [i + 2, `${i + 2}s, 12 cards`])]), PAPER], defaults: { ...base, table: 0, op: "mul" }, render: math2.flash },
  rects: { fields: [pick("find", "Find the", [["area", "Area"], ["perimeter", "Perimeter"]]), ANSWERS, PAPER, SEED], defaults: { ...base, find: "area", answers: "yes", seed: 1 }, render: math2.rects },
  coins: { fields: [pick("level", "Coins", [["easy", "Without quarters"], ["all", "With quarters"]]), ANSWERS, PAPER, SEED], defaults: { ...base, level: "all", answers: "yes", seed: 1 }, render: math2.coins },
  addchart: { fields: [pick("size", "Goes up to", [[10, "10 + 10"], [12, "12 + 12"]]), pick("fill", "Numbers", [["full", "All filled in"], ["blank", "Empty grid"]]), PAPER], defaults: { ...base, size: 10, fill: "full" }, render: math2.addchart },
  roman: { fields: [PAPER], defaults: base, render: math2.romanchart },
  primes: { fields: [PAPER], defaults: base, render: math2.primes },
  decfrac: { fields: [pick("set", "Chart", [["common", "Common fractions"], ["inch", "64ths of an inch"]]), PAPER], defaults: { ...base, set: "common" }, render: charts.decfrac },
  kitchen: { fields: [pick("units", "Units", [["both", "US and metric"], ["us", "US only"]]), PAPER], defaults: { ...base, units: "both" }, render: charts.kitchen },
  fedholidays: { fields: [count("year", "Year", 2022, 2199), PAPER], defaults: { ...base, year: 2027 }, render: charts.fedholidays },
  julian: { fields: [YEAR, PAPER], defaults: { ...base, year: 2027 }, render: charts.julian },
  squares: { fields: [PAPER], defaults: base, render: math2.squares },
  cursive: { fields: [pick("set", "Letters", [["lower", "Lowercase a to z"], ["upper", "Capitals A to Z"]]), PAPER], defaults: { ...base, set: "lower" }, render: cursive },
  cursiveletter: { fields: [PAPER], defaults: { ...base, set: "letter", text: "a" }, render: cursive },
  cursivename: { fields: [{ key: "text", label: "Name or word", type: "text", max: 14 }, PAPER], defaults: { ...base, set: "name", text: "Olivia" }, render: cursive },
  place: { fields: [pick("range", "Columns", [["thousands", "Ones to thousands"], ["millions", "Ones to millions"], ["decimals", "With decimals"]]), count("rows", "Rows", 1, 10), PAPER], defaults: { ...base, range: "thousands", rows: 6 }, render: math.place },
  fractions: { fields: [yes("labels", "Labels"), PAPER], defaults: { ...base, labels: "yes" }, render: math.fractions },
  clocks: { fields: [pick("step", "Times to the nearest", [[60, "Hour"], [30, "Half hour"], [15, "Quarter hour"], [5, "Five minutes"], [1, "Minute"]]), pick("task", "Task", [["read", "Write the time"], ["draw", "Draw the hands"]]), ANSWERS, PAPER, SEED], defaults: { ...base, step: 60, task: "read", answers: "yes", seed: 1 }, render: math.clocks },
  numberline: { fields: [count("from", "Starts at", -100, 100), count("span", "Number of steps", 5, 30), count("step", "Counts by", 1, 100), count("lines", "Lines on the page", 1, 8), PAPER], defaults: { ...base, from: 0, span: 20, step: 1, lines: 6 }, render: math.numberline },

  lined: { fields: [pick("rule", "Line spacing", [["wide", "Wide, 11/32 inch"], ["college", "College, 9/32 inch"], ["narrow", "Narrow, 1/4 inch"]]), yes("margin", "Red margin line"), COLOR, PAPER], defaults: { ...base, rule: "college", margin: "yes", color: "blue" }, render: paper.lined },
  graph: { fields: [pick("grid", "Square size", Object.entries(paper.GRID).map(([k, v]) => [k, v[1]])), pick("heavy", "Heavier line", [[0, "None"], [4, "Every 4 squares"], [5, "Every 5 squares"], [10, "Every 10 squares"]]), yes("axes", "X and Y axes"), COLOR, PAPER], defaults: { ...base, grid: "quarter", heavy: 0, axes: "no", color: "blue" }, render: paper.graph },
  dots: { fields: [pick("grid", "Dot spacing", [["5mm", "5 mm"], ["quarter", "1/4 inch"]]), COLOR, PAPER], defaults: { ...base, grid: "5mm", color: "gray" }, render: paper.dots },
  iso: { fields: [COLOR, PAPER], defaults: { ...base, color: "blue" }, render: paper.iso },
  hex: { fields: [pick("size", "Hexagon sides", [["small", "1/8 inch"], ["large", "1/4 inch"]]), COLOR, PAPER], defaults: { ...base, size: "large", color: "blue" }, render: paper.hex },
  music: { fields: [count("staves", "Staves", 6, 14), PAPER], defaults: { ...base, staves: 12 }, render: paper.music },
  cornell: { fields: [yes("lines", "Lines in the notes area"), COLOR, PAPER], defaults: { ...base, lines: "yes", color: "blue" }, render: paper.cornell },
  handwriting: { fields: [pick("height", "Letter height", [["large", "3/4 inch"], ["medium", "1/2 inch"], ["small", "3/8 inch"]]), yes("picture", "Picture box"), PAPER], defaults: { ...base, height: "medium", picture: "no" }, render: paper.handwriting },
  trace: { fields: [PAPER], defaults: { ...base, set: "upper" }, render: paper.trace },
  facts: { fields: [pick("facts", "Facts", cls.FACT_NAMES), ANSWERS, PAPER, SEED], defaults: { ...base, facts: "mul", answers: "yes", seed: 1 }, render: cls.facts },
  organizer: { fields: [pick("org", "Organizer", cls.ORG_NAMES), PAPER], defaults: { ...base, org: "venn" }, render: cls.organizer },
  spelling: { fields: [pick("words", "Number of words", [[10, "10"], [12, "12"], [15, "15"], [20, "20"], [25, "25"], [30, "30"]]), PAPER], defaults: { ...base, words: 20 }, render: cls.spelling },
  sightlist: { fields: [PAPER], defaults: { ...base, list: "k" }, render: cls.sightlist },
  sighttrace: { fields: [pick("list", "List", Object.entries(cls.DOLCH).map(([k, v]) => [k, v[0]])), PAPER], defaults: { ...base, list: "k" }, render: cls.sighttrace },
  sightcards: { fields: [pick("list", "List", Object.entries(cls.DOLCH).map(([k, v]) => [k, v[0]])), PAPER], defaults: { ...base, list: "k" }, render: cls.sightcards },
  bigcards: { fields: [PAPER], defaults: { ...base, cards: "letters" }, render: cls.bigcards },
  certificate: { fields: [{ key: "who", label: "Name", type: "text", max: 60 }, pick("award", "Award", cls.AWARD_NAMES), PAPER], defaults: { ...base, who: "", award: "award" }, render: cls.certificate },
  reward: { fields: [{ key: "who", label: "Name, if you like", type: "text", max: 14 }, pick("spots", "Spots to fill", [[10, "10"], [20, "20"], [30, "30"], [40, "40"]]), PAPER], defaults: { ...base, who: "", spots: 20 }, render: cls.reward },
  fax: { fields: [PAPER], defaults: base, render: cls.fax },
  tabs: { fields: [pick("strings", "Strings", [["6", "Guitar, 6"], ["4", "Bass, 4"]]), count("systems", "Lines on the page", 5, 10), PAPER], defaults: { ...base, strings: "6", systems: 8 }, render: cls.tabs },
  allmonths: { fields: [YEAR, START, HOLIDAYS, TURN, NOTES, PAPER], defaults: { ...base, year: 2027, start: "sun", holidays: "yes", turn: "landscape", notes: "no" }, render: use.allmonths },
  stack: { fields: [pick("first", "First month", MONTHS.map((m, i) => [i + 1, m])), YEAR, pick("count", "Months on the page", [[2, "2"], [3, "3"]]), START, HOLIDAYS, PAPER], defaults: { ...base, year: 2027, first: 1, count: 3, start: "sun", holidays: "yes" }, render: use.stack },
  rings: { fields: [PAPER], defaults: base, render: use.rings },
  protractor: { fields: [pick("count", "On the page", [["2", "Two"], ["1", "One"]]), PAPER], defaults: { ...base, count: "2" }, render: use.protractor },
  eyechart: { fields: [PAPER], defaults: base, render: use.eyechart },
  ztable: { fields: [PAPER], defaults: base, render: use.ztable },
  periodic: { fields: [pick("fill", "In each box", [["full", "Name and mass"], ["symbols", "Symbol only"]]), pick("shade", "Shading", [["yes", "Nonmetals and metalloids"], ["no", "None"]]), PAPER], defaults: { ...base, fill: "full", shade: "yes" }, render: use.periodic },
  temps: { fields: [PAPER], defaults: base, render: use.temps },
  invoice: { fields: [{ key: "from", label: "Your name or business", type: "text", max: 34 }, pick("doc", "Kind", [["invoice", "Invoice"], ["estimate", "Estimate"]]), PAPER], defaults: { ...base, from: "", doc: "invoice" }, render: use.invoice },
  receipt: { fields: [PAPER], defaults: base, render: use.receipt },
  recipe: { fields: [pick("back", "Back of the card", [["no", "Leave empty"], ["yes", "More lines"]]), PAPER], defaults: { ...base, back: "no" }, render: use.recipe },
  nametags: { fields: [{ key: "line", label: "Small line at the bottom", type: "text", max: 26 }, pick("color", "Color", [["blue", "Blue"], ["red", "Red"], ["black", "Black"]]), PAPER], defaults: { ...base, line: "", color: "blue" }, render: use.nametags },
  gifttags: { fields: [pick("color", "Color", [["red", "Red"], ["blue", "Blue"], ["black", "Black"]]), PAPER], defaults: { ...base, color: "red" }, render: use.gifttags },
  usmap: { fields: [pick("labels", "Labels", [["none", "None"], ["abbr", "Abbreviations"], ["names", "State names"]]), PAPER], defaults: { ...base, labels: "none" }, render: maps.usmap },
  worldmap: { fields: [pick("labels", "Labels", [["none", "None"], ["names", "Continents and oceans"]]), PAPER], defaults: { ...base, region: "world", labels: "none" }, render: maps.worldmap },
  region: { fields: [PAPER], defaults: { ...base, region: "europe", labels: "none" }, render: maps.worldmap },
  capitals: { fields: [pick("quiz", "Leave out", [["no", "Nothing"], ["capital", "The capitals"], ["state", "The states"]]), PAPER], defaults: { ...base, quiz: "no" }, render: maps.capitals },
  stories: { fields: [pick("grade", "Level", Object.entries(STORIES).map(([k, v]) => [k, v.name.replace(/.*, /, "").replace(/^./, (c) => c.toUpperCase())])), ANSWERS, PAPER, SEED], defaults: { ...base, grade: "g3", answers: "yes", seed: 1 }, render: stories },
  xletter: { fields: [{ key: "hello", label: "Greeting", type: "text", max: 30 }, pick("lines", "Lines", [["plain", "Ruled"], ["primary", "Large, for kids"], ["none", "None"]]), PAPER], defaults: { ...base, hello: "Dear Santa,", lines: "plain" }, render: xm.letter },
  xwishes: { fields: [{ key: "who", label: "Name, if you like", type: "text", max: 18 }, PAPER], defaults: { ...base, who: "" }, render: xm.wishes },
  xdinner: { fields: [PAPER], defaults: base, render: xm.dinner },
  xcountdown: { fields: [pick("order", "Numbers", [["up", "1 to 24"], ["down", "24 to 1"]]), PAPER], defaults: { ...base, order: "up" }, render: xm.countdown },
  xsanta: { fields: [PAPER], defaults: base, render: xm.santa },
  xthanks: { fields: [pick("color", "Heading", [["red", "Red"], ["black", "Black"]]), PAPER], defaults: { ...base, color: "red" }, render: xm.thanks },
  xcolor: { fields: [pick("picture", "Picture", xm.PICS), pick("answers", "Finished picture", [["yes", "On the last page"], ["no", "Leave out"]]), PAPER], defaults: { ...base, picture: "tree", answers: "yes" }, render: xm.colorby },
  xbingo: { fields: [count("pages", "Pages, two cards each", 1, 15), PAPER, SEED], defaults: { ...base, pages: 2, seed: 1 }, render: xm.wordbingo },
  sudoku: { fields: [LEVEL, pick("per", "Puzzles on the page", [[1, "One large"], [4, "Four"]]), SOLVED, PAPER, SEED], defaults: { ...game, per: 1 }, render: games.sudoku },
  maze: { fields: [LEVEL, SOLVED, PAPER, SEED], defaults: game, render: games.maze },
  search: { fields: [pick("topic", "Topic", Object.entries(games.WORDS).map(([k, v]) => [k, v[0]])), LEVEL, SOLVED, PAPER, SEED], defaults: { ...game, topic: "animals" }, render: games.search },
  bingo: { fields: [count("pages", "Pages, four cards each", 1, 10), yes("numbers", "Numbers", "Filled in", "Empty"), yes("free", "Free space"), PAPER, SEED], defaults: { ...base, pages: 1, numbers: "yes", free: "yes", seed: 1 }, render: games.bingo },
  calls: { fields: [PAPER], defaults: base, render: games.calls },
  tictactoe: { fields: [pick("boards", "Boards on the page", [[1, "1"], [4, "4"], [12, "12"], [20, "20"]]), PAPER], defaults: { ...base, boards: 12 }, render: games.tictactoe },
  dotsboxes: { fields: [pick("size", "Spacing", [["large", "Wide"], ["small", "Narrow"]]), PAPER], defaults: { ...base, size: "large" }, render: games.dotsboxes },
  battleship: { fields: [PAPER], defaults: base, render: games.battleship },
  name: { fields: [{ key: "text", label: "Name or word", type: "text", max: 14 }, PAPER], defaults: { ...base, set: "name", text: "Olivia" }, render: paper.trace },
};

export const renderKind = (kind: string, o: Opts = {}) => KINDS[kind].render({ ...KINDS[kind].defaults, ...o });
