import { INK, Pen, RULE, SOFT, type Sheet } from "../draw";
import { M, header, ps, wide, type Opts } from "./shared";

export type MapData = { x0?: number; w: number; h: number; items: [name: string, d: string, x: number, y: number][] };
/** Filled in by the module that needs a map, so other pages never download the outlines. */
export const MAPS: Record<string, MapData> = {};

export const STATES: [name: string, abbr: string, capital: string][] = "Alabama AL Montgomery|Alaska AK Juneau|Arizona AZ Phoenix|Arkansas AR Little Rock|California CA Sacramento|Colorado CO Denver|Connecticut CT Hartford|Delaware DE Dover|Florida FL Tallahassee|Georgia GA Atlanta|Hawaii HI Honolulu|Idaho ID Boise|Illinois IL Springfield|Indiana IN Indianapolis|Iowa IA Des Moines|Kansas KS Topeka|Kentucky KY Frankfort|Louisiana LA Baton Rouge|Maine ME Augusta|Maryland MD Annapolis|Massachusetts MA Boston|Michigan MI Lansing|Minnesota MN Saint Paul|Mississippi MS Jackson|Missouri MO Jefferson City|Montana MT Helena|Nebraska NE Lincoln|Nevada NV Carson City|New Hampshire NH Concord|New Jersey NJ Trenton|New Mexico NM Santa Fe|New York NY Albany|North Carolina NC Raleigh|North Dakota ND Bismarck|Ohio OH Columbus|Oklahoma OK Oklahoma City|Oregon OR Salem|Pennsylvania PA Harrisburg|Rhode Island RI Providence|South Carolina SC Columbia|South Dakota SD Pierre|Tennessee TN Nashville|Texas TX Austin|Utah UT Salt Lake City|Vermont VT Montpelier|Virginia VA Richmond|Washington WA Olympia|West Virginia WV Charleston|Wisconsin WI Madison|Wyoming WY Cheyenne".split("|").map((s) => { const m = /^(.+) ([A-Z]{2}) (.+)$/.exec(s)!; return [m[1], m[2], m[3]]; });
const ABBR = Object.fromEntries(STATES.map(([n, a]) => [n, a]));
/** Where a label sits better than in the middle of the outline, in map units. */
const MOVE: Record<string, [number, number]> = { California: [75, 316], Idaho: [192, 168], Louisiana: [572, 480], Florida: [781, 512], Michigan: [690, 196], Minnesota: [521, 145], Maryland: [0, 0], Virginia: [804, 316], "West Virginia": [760, 290], Hawaii: [242, 580], Alaska: [118, 522], Kentucky: [699, 317], Tennessee: [672, 363], "New York": [836, 176], "North Carolina": [814, 351], "South Carolina": [785, 394], Nevada: [120, 252], Oklahoma: [492, 382], Texas: [442, 470], Wisconsin: [599, 184], Maine: [926, 95], Pennsylvania: [809, 230], Illinois: [622, 284], Mississippi: [618, 432] };
/** States too small for a label get one beside the coast: label position. */
const SIDE: Record<string, [number, number]> = { Vermont: [806, 92], "New Hampshire": [836, 62], Massachusetts: [972, 166], "Rhode Island": [972, 186], Connecticut: [972, 206], "New Jersey": [938, 250], Delaware: [938, 270], Maryland: [938, 290], "District of Columbia": [938, 310] };

function base(o: Opts, id: string, title: string, sub: string, land: boolean) {
  const map = MAPS[id]; if (!map) throw new Error(`Map ${id} is not loaded`);
  const p = new Pen(ps(o), land); header(p, title, sub);
  const x0 = map.x0 ?? 0, top = sub ? 92 : 82, k = Math.min((p.w - 2 * M) / map.w, (p.h - top - M) / map.h), x = (p.w - map.w * k) / 2 - x0 * k, y = top + (p.h - top - M - map.h * k) / 2;
  for (const [, d] of map.items) p.path(x, y, k, d, { fill: "#ffffff", stroke: INK, sw: 0.7 });
  return { p, map, k, at: (u: number, v: number) => [x + u * k, y + v * k] as const };
}
export function usmap(o: Opts): Sheet[] {
  const mode = String(o.labels), { p, map, at } = base(o, "us", "United States", mode === "none" ? "Write in the names or abbreviations." : "", true);
  if (mode === "none") return [p.done()];
  for (const [name, , cx, cy] of map.items) {
    const t = mode === "names" ? name : (ABBR[name] ?? "DC"), side = SIDE[name];
    if (side) {
      const [x, y] = at(...side), [a, b] = at(cx, cy), up = side[1] < 100, label = name === "District of Columbia" ? "DC" : t, w = wide(label, "sans-bold") * 8;
      if (up) p.line(x, y + 3, a, b, 0.45, SOFT).text(x, y, label, 8, { align: "middle" });
      else { const lx = Math.min(x, p.w - 20 - w); p.line(lx - 3, y - 3, a, b, 0.45, SOFT).text(lx, y, label, 8); }
      continue;
    }
    const [x, y] = at(...(MOVE[name] ?? [cx, cy])), words = mode === "names" ? t.split(" ") : [t], fs = mode === "names" ? (name === "Mississippi" ? 6.6 : 8) : 10.5;
    words.forEach((w, i) => p.text(x, y + 3 + (i - (words.length - 1) / 2) * fs * 1.05, w, fs, { align: "middle", bold: mode !== "names" }));
  }
  return [p.done()];
}
const PLACES: Record<string, [title: string, land: boolean, labels: [string, number, number, number?][]]> = {
  world: ["World map", true, [["North America", 205, 150], ["South America", 312, 322], ["Europe", 528, 108], ["Africa", 530, 252], ["Asia", 720, 140], ["Australia", 846, 356], ["Pacific Ocean", 70, 262, 1], ["Atlantic Ocean", 400, 214, 1], ["Indian Ocean", 680, 340, 1], ["Arctic Ocean", 500, 16, 1]]],
  europe: ["Map of Europe", false, []], africa: ["Map of Africa", false, []], asia: ["Map of Asia", true, []], south: ["Map of South America", false, []], north: ["Map of North America", false, []],
};
export function worldmap(o: Opts): Sheet[] {
  const id = String(o.region) in PLACES ? String(o.region) : "world", [title, land, labels] = PLACES[id], on = o.labels === "names" && labels.length > 0, { p, at } = base(o, id, title, on ? "" : "Write in the names.", land);
  if (on) for (const [t, u, v, sea] of labels) { const [x, y] = at(u, v), fs = sea ? 9 : 11, w = wide(t, "sans-bold") * fs; if (!sea) p.rect(x - w / 2 - 3, y - fs, w + 6, fs + 5, { fill: "#ffffff" }); p.text(x, y, t, fs, { align: "middle", bold: !sea, c: sea ? "#1b45a6" : INK }); }
  return [p.done()];
}
/** The fifty states as a list, with capitals given or left out. */
export function capitals(o: Opts): Sheet[] {
  const p = new Pen(ps(o)), quiz = String(o.quiz), top = 112, rows = 25, h = (p.h - top - M) / rows, cw = (p.w - 2 * M + 18) / 2;
  header(p, "States and capitals", quiz === "no" ? "" : quiz === "state" ? "Write the state for each capital." : "Write the capital of each state.", quiz !== "no");
  for (const c of [0, 1]) p.text(M + c * cw, top - 8, "State", 10, { bold: true }).text(M + c * cw + 128, top - 8, "Capital", 10, { bold: true });
  STATES.forEach(([s, a, cap], i) => {
    const x = M + Math.floor(i / rows) * cw, y = top + (i % rows) * h, b = y + h * 0.68;
    if (quiz !== "state") p.text(x, b, s, 12).text(x + 118, b, a, 9, { c: SOFT, align: "end" });
    if (quiz !== "capital") p.text(x + 128, b, cap, 12, { bold: quiz === "no" });
    p.line(x, y + h, x + cw - 18, y + h, 0.6, RULE);
  });
  return [p.done()];
}
