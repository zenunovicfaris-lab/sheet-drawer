// Tells Bing, Copilot and others which pages are new today. Google doesn't use this; it reads the sitemap.
//   npx tsx scripts/indexnow.ts          pages released today
//   npx tsx scripts/indexnow.ts --all    every page, once after launch
import { PAGES, path } from "../lib/catalog";
import { SITE } from "../lib/site";
import { LIVE_GUIDES, guidePath } from "../lib/guides";

const today = new Date().toISOString().slice(0, 10), all = process.argv.includes("--all");
const urls = [...PAGES.filter((p) => all || p.publish === today).map((p) => SITE.url + path(p)), ...LIVE_GUIDES.filter((g) => all || (g.release ?? g.approved) === today).map((g) => SITE.url + guidePath(g))];
if (!SITE.live) console.log("The site is not live yet, nothing sent.");
else if (!urls.length) console.log("No new pages today.");
else {
  const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: SITE.domain, key: SITE.indexnow, keyLocation: `${SITE.url}/${SITE.indexnow}.txt`, urlList: urls }) });
  console.log(`IndexNow ${r.status} for ${urls.length} pages`);
  if (!r.ok) process.exitCode = 1;
}
