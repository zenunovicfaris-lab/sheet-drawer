import fs from "node:fs";
import { chromium, type Browser } from "playwright";
import type { FontBytes, FontKey } from "../lib/pdf";
import { svgInner, type Sheet } from "../lib/draw";

const file = (p: string, w: number) => `node_modules/@fontsource/${p}/files/${p}-latin-${w}-normal.woff`;
export const FILES: Record<FontKey, string> = { sans: file("archivo", 400), "sans-bold": file("archivo", 700), school: file("andika", 400), "school-bold": file("andika", 700), "book-bold": "fonts/schola-bold.woff", cursive: file("playwrite-us-trad", 400) };
export const loadFonts = () => Object.fromEntries(Object.entries(FILES).map(([k, v]) => [k, new Uint8Array(fs.readFileSync(v))])) as FontBytes;

const face = (k: FontKey, fam: string, w: number) => `@font-face{font-family:${fam};font-weight:${w};src:url(data:font/woff;base64,${fs.readFileSync(FILES[k]).toString("base64")})}`;
const CSS = () => face("sans", "S", 400) + face("sans-bold", "S", 700) + face("school", "K", 400) + face("school-bold", "K", 700) + face("book-bold", "B", 700) + face("cursive", "C", 400) + ".fc{font-family:C}.fb{font-family:B}.fs{font-family:S}.fk{font-family:K}body{margin:0;background:#fff}svg{display:block}";

/** Screenshots sheets with the real fonts. `width` is the output width in pixels. */
export async function rasterizer(browser?: Browser) {
  const b = browser ?? (await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch()));
  const page = await b.newPage();
  await page.setContent(`<style>${CSS()}</style><svg><text class="fs">a<tspan font-weight="700">a</tspan></text><text class="fc">a</text><text class="fb" font-weight="700">a</text><text class="fk">a<tspan font-weight="700">a</tspan></text></svg><div id="o"></div>`);
  await page.evaluate(() => document.fonts.ready);
  return {
    async png(s: Sheet, width: number) {
      const h = Math.round((width * s.h) / s.w);
      await page.setViewportSize({ width, height: h });
      await page.evaluate(([i, w, hh, vb]) => { document.body.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${hh}">${i}</svg>`; }, [svgInner(s), String(width), String(h), `0 0 ${s.w} ${s.h}`]);
      return page.screenshot({ type: "png" });
    },
    close: () => b.close(),
  };
}
