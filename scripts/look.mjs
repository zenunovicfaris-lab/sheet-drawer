// Screenshots and basic layout checks of the built site in out/. Usage: node scripts/look.mjs <outdir>
import fs from "node:fs";
import { chromium } from "playwright";
import { serve } from "./serve.mjs";

const dir = process.argv[2] ?? "shots";
fs.mkdirSync(dir, { recursive: true });
const { base, close } = serve();
const browser = await chromium.launch({ channel: "chrome" });
const PAGES = { home: "/", month: "/calendars/january-2027-calendar", math: "/math/2-digit-addition-with-regrouping", graph: "/paper/graph-paper-quarter-inch", name: "/writing/name-tracing", cat: "/math", plan: "/planners", log: "/planners/blood-pressure-log", sudoku: "/games/easy-sudoku", about: "/about", privacy: "/privacy-policy", cookies: "/cookie-policy", terms: "/terms", policy: "/editorial-policy", contact: "/contact", frac: "/math/adding-fractions-different-denominators", cursive: "/writing/cursive-alphabet-lowercase", writ: "/writing", maps: "/maps", xmas: "/christmas", santa: "/writing/letter-to-santa", school: "/calendars/2026-2027-school-calendar", year: "/calendars/2027-calendar", grade: "/worksheets/3rd-grade", usmap: "/maps/blank-us-map", cert: "/planners/award-certificate", missing: "/nope" };
const SIZES = { desk: [1280, 800], wide: [1920, 1080], tab: [820, 1100], phone: [390, 844], small: [320, 640] };
let bad = 0;
const all = new Map();
const jobs = Object.entries(PAGES).flatMap(([n, u]) => Object.entries(SIZES).map(([s, wh]) => [n, u, s, wh]));
await Promise.all(Array.from({ length: 5 }, async () => {
  for (let j = jobs.shift(); j; j = jobs.shift()) {
    const [n, u, s, [width, height]] = j, p = await browser.newPage({ viewport: { width, height } }), errs = [];
    p.on("pageerror", (e) => errs.push(e.message));
    p.on("response", (r) => r.status() > 399 && n !== "missing" && errs.push(`404 ${r.url().replace(base, "")}`));
    await p.goto(base + u, { waitUntil: "networkidle" });
    errs.push(...await p.evaluate(() => {
      const out = [], W = innerWidth;
      for (const e of document.querySelectorAll("main *, header *, footer *")) {
        const r = e.getBoundingClientRect();
        if (r.width && (r.right > W + 1 || r.left < -1) && !e.closest("svg, .sr, .skip, .zoom")) out.push(`outside: ${e.tagName}.${e.className}`);
        if (["A", "BUTTON", "INPUT", "SELECT"].includes(e.tagName) && r.width && r.height < 24 && !e.closest("p, td")) out.push(`small target ${Math.round(r.height)}px: ${e.textContent.slice(0, 30)}`);
      }
      if (document.documentElement.scrollWidth > W) out.push(`page is ${document.documentElement.scrollWidth}px wide`);
      for (const e of document.querySelectorAll("table")) if (e.scrollWidth > e.parentElement.clientWidth + 1) out.push("table wider than its column");
      if (document.querySelectorAll("h1").length !== 1) out.push("h1 count");
      return [...new Set(out)].slice(0, 5);
    }));
    if (errs.length) { bad++; for (const e of errs) all.set(e, [...(all.get(e) ?? []), `${n}/${s}`]); }
    if (s !== "small") await p.screenshot({ path: `${dir}/${n}-${s}.png` });
    if (s === "desk" || s === "phone") {
      const H = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < H; y += 600) { await p.evaluate((v) => scrollTo(0, v), y); await p.waitForTimeout(25); }
      await p.waitForLoadState("networkidle");
      await p.evaluate(() => scrollTo(0, 0));
      await p.screenshot({ path: `${dir}/${n}-${s}-full.png`, fullPage: true });
    }
    await p.close();
  }
}));
await browser.close();
close();
for (const [e, at] of all) console.log(`${e}  (${at.length}x, ${at[0]})`);
console.log(bad ? `${bad} pages with problems` : "OK");
