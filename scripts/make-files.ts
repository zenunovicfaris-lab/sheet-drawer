// Writes the ready-made PDFs, preview images and fonts into public/. Unchanged sheets are skipped.
import { createHash } from "node:crypto";
import fs from "node:fs";
import sharp from "sharp";
import { PAGES, fileOf, imgOf, path } from "../lib/catalog";
import { knitSvg } from "../lib/knit";
import { machineFiles } from "../lib/machine";
import { renderKind } from "../lib/kinds";
import { toPdf } from "../lib/pdf";
import { GRADES } from "../lib/grades";
import { SITE } from "../lib/site";
import { FILES, loadFonts, rasterizer } from "./raster";

for (const d of ["files", "img", "fonts"]) fs.mkdirSync(`public/${d}`, { recursive: true });
for (const [k, f] of Object.entries(FILES)) fs.copyFileSync(f, `public/fonts/${k}.woff`);
const stampFile = "public/files/.stamps.json";
const old: Record<string, string> = fs.existsSync(stampFile) ? JSON.parse(fs.readFileSync(stampFile, "utf8")) : {};
const stamps: Record<string, string> = {}, fonts = loadFonts(), VERSION = 3;
const jobs = PAGES.flatMap((p) => p.variants.map((v) => ({ p, v, pdf: fileOf(p, v), img: imgOf(p, v), sheets: renderKind(p.kind, v.opts) })));
if (new Set(jobs.map((j) => j.pdf)).size !== jobs.length) throw new Error("Two variants share a file name");

const todo = jobs.filter((j) => {
  stamps[j.pdf] = createHash("sha1").update(VERSION + SITE.name + j.p.name + JSON.stringify(j.sheets)).digest("hex").slice(0, 12);
  return stamps[j.pdf] !== old[j.pdf] || !fs.existsSync("public" + j.pdf) || !fs.existsSync("public" + j.img);
});
if (todo.length) {
  const lanes = await Promise.all(Array.from({ length: 4 }, () => rasterizer()));
  await Promise.all(lanes.map(async (r) => {
    for (let j = todo.pop(); j; j = todo.pop()) {
      const name = `${j.p.name}, ${j.v.label}`;
      fs.writeFileSync("public" + j.pdf, await toPdf(j.sheets, fonts, name, SITE.name));
      const s = j.sheets[0], main = j.v === j.p.variants[0];
      await sharp(await r.png(s, main ? Math.round(s.w * 2) : Math.round(s.w))).webp({ quality: 86 }).toFile("public" + j.img);
      if (main) await sharp(await r.png(s, Math.round(s.w))).webp({ quality: 84 }).toFile("public" + j.img.replace(".webp", "-s.webp"));
    }
    await r.close();
  }));
}
// Remove files that no longer belong to a page.
fs.writeFileSync("public/search.json", JSON.stringify([...GRADES.map((g) => [g.h1, `/worksheets/${g.slug}`, "All sheets"]), ["Christmas printables", "/christmas", "All sheets"], ...PAGES.map((p) => [p.h1, path(p), p.grade ?? p.group])]));
fs.writeFileSync("public/knit.svg", knitSvg(3, "#ffffff"));
for (const [f, text] of Object.entries(machineFiles())) fs.writeFileSync(`public/${f}`, text);
if (!SITE.adsense) fs.rmSync("public/ads.txt", { force: true });
for (const [n, f] of [[192, "icon-192"], [512, "icon-512"], [180, "apple-touch-icon"]] as const) await sharp("public/icon.svg", { density: 600 }).resize(n, n).png().toFile(`public/${f}.png`);
const keep = new Set(jobs.flatMap((j) => [j.pdf, j.img, j.img.replace(".webp", "-s.webp")]));
for (const d of ["files", "img"]) for (const f of fs.readdirSync(`public/${d}`)) if (!f.startsWith(".") && !keep.has(`/${d}/${f}`)) fs.rmSync(`public/${d}/${f}`);
fs.writeFileSync(stampFile, JSON.stringify(stamps));
console.log(`${PAGES.length} pages, ${jobs.length} PDFs`);
