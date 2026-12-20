// Makes 30 Facebook posts for a month, and can schedule them on the page.
//   npx tsx scripts/facebook.ts 2027-02              writes images and texts to facebook/2027-02
//   npx tsx scripts/facebook.ts 2027-02 --schedule   also schedules them (needs FB_PAGE_ID and FB_PAGE_TOKEN)
import fs from "node:fs";
import { chromium } from "playwright";
import { ALL, path, type Page } from "../lib/catalog";
import { MONTHS } from "../lib/dates";
import { svgInner } from "../lib/draw";
import { renderKind } from "../lib/kinds";
import { knitSvg } from "../lib/knit";
import { season } from "../lib/season";
import { SITE } from "../lib/site";
import { FILES } from "./raster";

const API = "https://graph.facebook.com/v27.0";
const now = new Date(), next = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + 1, 1)).toISOString().slice(0, 7);
const ym = process.argv.slice(2).find((a) => /^\d{4}-\d\d$/.test(a)) ?? next, send = process.argv.includes("--schedule");
const [y, m] = ym.split("-").map(Number), days = Math.min(30, new Date(Date.UTC(y, m, 0)).getUTCDate()), dir = `facebook/${ym}`;
const { FB_PAGE_ID: pageId, FB_PAGE_TOKEN: token } = process.env;
if (send && (!pageId || !token)) throw new Error("Set FB_PAGE_ID and FB_PAGE_TOKEN first.");
if (send && !SITE.live) throw new Error("The site is not live yet, so the links in the posts would not work.");

// The 1st shows this month's calendar, the 25th next month's. The other days walk through the catalog without repeats.
const iso = (d: number) => `${ym}-${String(d).padStart(2, "0")}`, out = (p: Page, d: number) => !p.publish || p.publish < iso(d);
const cal = (yy: number, mm: number) => ALL.find((p) => p.slug === `${MONTHS[(mm - 1) % 12].toLowerCase()}-${mm > 12 ? yy + 1 : yy}-calendar`);
const SEASON: Record<string, number[]> = { winter: [12, 1, 2], spring: [3, 4, 5], summer: [6, 7, 8], fall: [9, 10, 11] };
const rest = ALL.filter((p) => p.kind !== "month" && !p.publish && (SEASON[String(p.opts.topic)] ?? [m]).includes(m)), by = ["math", "planners", "games", "writing", "math", "paper", "planners", "games"].map((c) => rest.filter((p) => p.cat === c));
const used = new Set<Page>(), monthNo = y * 12 + m;
const pick = (d: number): Page => {
  const c = d === 1 ? cal(y, m) : d === 25 ? cal(y, m + 1) : undefined;
  if (c && out(c, d)) return c;
  const n = (monthNo * 30 + d) * 7; // 7 steps ahead each time, so neighbors are not alike
  for (let k = 0; ; k++) {
    const pool = by[(d + Math.floor(k / 50)) % by.length], p = pool[(n + k) % pool.length];
    if (!used.has(p)) return p;
  }
};
const posts = Array.from({ length: days }, (_, i) => {
  const d = i + 1, page = pick(d);
  used.add(page);
  const tip = [...page.body].reverse().find((b) => b.p.length)!;
  // 14:00 UTC is 9 or 10 in the morning in New York.
  return { date: `${iso(d)}T14:00:00Z`, page, image: `${dir}/${String(d).padStart(2, "0")}-${page.slug}.jpg`, text: `${page.h1}\n\n${page.lead} ${tip.p[0]}\n\nPrint it free: ${SITE.url}${path(page)}` };
});

fs.mkdirSync(dir, { recursive: true });
const xmas = season(`${ym}-15`) === "christmas", strip = xmas ? `<div style="height:95px;margin:-64px -72px 0;background:url('data:image/svg+xml,${encodeURIComponent(knitSvg(5, "#ffffff"))}') 50% 0 repeat-x"></div>` : "";
const b64 = (f: string) => fs.readFileSync(f).toString("base64"), ui = "node_modules/@fontsource-variable/archivo/files/archivo-latin-wdth-normal.woff2";
const face = (n: string, w: string, f: string) => `@font-face{font-family:"${n}";font-weight:${w};font-stretch:62% 125%;src:url(data:font/woff2;base64,${b64(f)})}`;
const css = `${face("UI", "100 900", ui)}${face("S", "400", FILES.sans)}${face("S", "700", FILES["sans-bold"])}${face("K", "400", FILES.school)}${face("K", "700", FILES["school-bold"])}${face("C", "400", FILES.cursive)}${face("B", "700", FILES["book-bold"])}
*{box-sizing:border-box;margin:0}body{width:1080px;height:1350px;background:${xmas ? "#a81e2b" : "#ffe873"};color:${xmas ? "#ffffff" : "#16181d"};font-family:UI;padding:64px 72px;display:flex;flex-direction:column;gap:44px}
h1{font-family:B;font-size:72px;line-height:1.06;font-weight:700;letter-spacing:-.015em;text-wrap:balance}main{flex:1;min-height:0;display:flex;align-items:center;justify-content:center}
.s{background:#fff;box-shadow:0 3px 5px rgb(60 45 0/.35),0 24px 44px -14px rgb(60 45 0/.4)}.s svg{display:block;width:100%}.fc{font-family:C}.fb{font-family:B}.fs{font-family:S}.fk{font-family:K}footer{font-size:34px;font-weight:640}`;
const browser = await chromium.launch({ channel: "chrome" }), queue = [...posts];
await Promise.all(Array.from({ length: 4 }, async () => {
  const t = await browser.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let q = queue.shift(); q; q = queue.shift()) {
    const s = renderKind(q.page.kind, q.page.opts)[0], lines = q.page.h1.length > 26 ? 2 : 1, room = 1350 - (xmas ? 75 : 0) - 128 - 88 - 45 - 74 * lines - 30;
    const w = Math.min(936, (room * s.w) / s.h);
    await t.setContent(`<style>${css}</style>${strip}<h1>${q.page.h1}</h1><main><div class="s" style="width:${w}px"><svg viewBox="0 0 ${s.w} ${s.h}">${svgInner(s)}</svg></div></main><footer>${SITE.domain}</footer>`);
    await t.evaluate(() => document.fonts.ready);
    await t.screenshot({ path: q.image, type: "jpeg", quality: 90 });
  }
}));
await browser.close();
fs.writeFileSync(`${dir}/posts.txt`, posts.map((p) => `${p.date}\n${p.image}\n\n${p.text}`).join("\n\n==========\n\n"));
console.log(`${posts.length} posts in ${dir}`);

if (send) {
  const log = `${dir}/scheduled.json`, done: Record<string, string> = fs.existsSync(log) ? JSON.parse(fs.readFileSync(log, "utf8")) : {};
  // Ask the page what is already waiting, so running this twice never posts twice.
  const taken = new Set<number>();
  for (let u: string | undefined = `${API}/${pageId}/scheduled_posts?fields=scheduled_publish_time&limit=100&access_token=${token}`; u; ) {
    const r = await fetch(u), j = (await r.json()) as { data?: { scheduled_publish_time: string | number }[]; paging?: { next?: string }; error?: { message: string } };
    if (!j.data) throw new Error(`Facebook did not list scheduled posts: ${j.error?.message ?? r.status}`);
    for (const q of j.data) taken.add(typeof q.scheduled_publish_time === "number" ? q.scheduled_publish_time : Number(q.scheduled_publish_time) || Date.parse(q.scheduled_publish_time) / 1000);
    u = j.paging?.next;
  }
  for (const p of posts) {
    const at = Date.parse(p.date) / 1000;
    if (taken.has(at) || done[p.date] || at < Date.now() / 1000 + 900) continue; // already scheduled, or too late for that day
    const f = new FormData();
    f.set("source", new Blob([fs.readFileSync(p.image)], { type: "image/jpeg" }), "sheet.jpg");
    for (const [k, v] of Object.entries({ caption: p.text, published: "false", unpublished_content_type: "SCHEDULED", scheduled_publish_time: String(at), access_token: token! })) f.set(k, v);
    const r = await fetch(`${API}/${pageId}/photos`, { method: "POST", body: f }), j = (await r.json()) as { id?: string; error?: { message: string } };
    if (!j.id) throw new Error(`Facebook refused ${p.date}: ${j.error?.message ?? r.status}`);
    done[p.date] = j.id;
    fs.writeFileSync(log, JSON.stringify(done, null, 1));
  }
  console.log(`${Object.keys(done).length} scheduled`);
}
