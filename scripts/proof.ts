// Renders every kind of sheet onto contact sheets and into one PDF, to check by eye.
import fs from "node:fs";
import sharp from "sharp";
import { KINDS, renderKind, type Opts } from "../lib/kinds";
import { toPdf } from "../lib/pdf";
import { loadFonts, rasterizer } from "./raster";

const out = process.argv[2];
fs.mkdirSync(out, { recursive: true });
const extra: [string, Opts][] = [
  ["month", { month: 11, turn: "portrait", notes: "yes" }], ["month", { month: 5, notes: "yes" }], ["year", { turn: "landscape", paper: "a4" }], ["week", { hours: "yes" }],
  ["arithmetic", { skill: "mul22" }], ["arithmetic", { skill: "divr" }], ["arithmetic", { skill: "mix" }], ["chart", { size: 20 }], ["chart", { fill: "some" }], ["trace", { set: "lower" }],
  ["clocks", { step: 5, task: "draw" }], ["place", { range: "decimals" }], ["place", { range: "millions" }], ["hundred", { step: 5, max: 120 }], ["name", { text: "Christopher" }], ["graph", { heavy: 5, axes: "yes" }], ["handwriting", { picture: "yes" }],
];
const all = [...Object.keys(KINDS).map((k): [string, Opts] => [k, {}]), ...extra].map(([k, o]) => ({ k, s: renderKind(k, o) }));
const W = 310, H = 330, C = 6, r = await rasterizer();
for (let pg = 0; pg * 12 < all.length; pg++) {
  const tiles = [];
  for (const [i, a] of all.slice(pg * 12, pg * 12 + 12).entries()) {
    const s = a.k === "arithmetic" && i % 2 ? a.s[1] : a.s[0], w = Math.round(Math.min(W - 10, ((H - 10) * s.w) / s.h));
    tiles.push({ input: await r.png(s, w), left: (i % C) * W + 5, top: Math.floor(i / C) * H + 5 });
  }
  await sharp({ create: { width: W * C, height: H * 2, channels: 3, background: "#0c4a40" } }).composite(tiles).png().toFile(`${out}/proof${pg}.png`);
}
await r.close();
fs.writeFileSync(`${out}/proof.pdf`, await toPdf(all.flatMap((a) => a.s), loadFonts(), "Proof", "x"));
console.log(all.length, "sheets, pdf bytes", fs.statSync(`${out}/proof.pdf`).size);
