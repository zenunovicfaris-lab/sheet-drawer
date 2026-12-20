// Draws a contact sheet. Usage: npx tsx scripts/sheetpeek.ts out.png 'kind {"opt":1} page' ...
import "../lib/maps-data";
import sharp from "sharp";
import { renderKind } from "../lib/kinds";
import { rasterizer } from "./raster";
const [out, ...list] = process.argv.slice(2), r = await rasterizer(), W = 430;
const ims = [];
for (const s of list) { const m = /^(\S+)\s*(\{.*\})?\s*(\d*)$/.exec(s)!; const t = Date.now(), all = renderKind(m[1], JSON.parse(m[2] || "{}")); console.log(m[1], Date.now() - t, "ms", all.length, "pages"); ims.push(await sharp(await r.png(all[Number(m[3] || 0)], W)).png().toBuffer()); }
await r.close();
const cols = Math.min(4, ims.length), rows = Math.ceil(ims.length / cols);
await sharp({ create: { width: cols * (W + 10), height: rows * 570, channels: 3, background: "#777" } }).composite(ims.map((input, i) => ({ input, left: (i % cols) * (W + 10), top: Math.floor(i / cols) * 570 }))).png().toFile(out);
