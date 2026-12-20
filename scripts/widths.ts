// Writes the exact letter widths of the sheet fonts, so names and headings can be spaced without loading the fonts.
import * as fontkit from "@pdf-lib/fontkit";
import fs from "node:fs";
import { FILES } from "./raster";
const kit = ((fontkit as never as { default?: unknown }).default ?? fontkit) as { create(b: Uint8Array): { unitsPerEm: number; layout(s: string): { advanceWidth: number } } };
const chars = [...Array(95).keys()].map((i) => i + 32).concat([...Array(95).keys()].map((i) => i + 161), [0x2019]).map((c) => String.fromCharCode(c));
const out = Object.fromEntries((["school", "sans-bold", "book-bold", "cursive"] as const).map((k) => { const f = kit.create(fs.readFileSync(FILES[k])); return [k, Object.fromEntries(chars.map((c) => [c, Math.round((f.layout(c).advanceWidth / f.unitsPerEm) * 1000)]))]; }));
fs.writeFileSync("lib/widths.json", JSON.stringify(out));
