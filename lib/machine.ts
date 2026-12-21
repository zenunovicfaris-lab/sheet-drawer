// Text files for machines: ads.txt, llms.txt, the feed, the web manifest and the IndexNow key. Written into public/ by the build.
import { CATS, PAGES, imgOf, inCat, path, type Cat } from "./catalog";
import { GRADES } from "./grades";
import { SITE } from "./site";
import { LIVE_GUIDES, guidePath } from "./guides";

const x = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const line = (name: string, url: string, note: string) => `- [${name}](${SITE.url}${url}): ${note}`;
const newest = () => PAGES.filter((p) => p.publish).sort((a, b) => b.publish!.localeCompare(a.publish!)).slice(0, 30);

export const machineFiles = (): Record<string, string> => ({
  ...(SITE.adsense ? { "ads.txt": `google.com, ${SITE.adsense.replace("ca-", "")}, DIRECT, f08c47fec0942fa0\n` } : {}),
  [`${SITE.indexnow}.txt`]: SITE.indexnow,
  "manifest.webmanifest": JSON.stringify({ name: SITE.name, short_name: SITE.name, description: "Free calendars, worksheets, maps and paper to print.", start_url: "/", display: "browser", background_color: "#ffffff", theme_color: "#ffe873", icons: [192, 512].map((n) => ({ src: `/icon-${n}.png`, sizes: `${n}x${n}`, type: "image/png" })) }),
  "llms.txt": `# ${SITE.name}

> Free printable calendars, planners, worksheets, maps, paper and puzzles for US parents, teachers and offices. Every sheet can be changed before printing and downloads as a PDF in US Letter or A4. No account.

Facts on the sheets: federal holidays follow the US Office of Personnel Management, grade levels follow the Common Core, map outlines come from the US Census Bureau and Natural Earth. Answer keys are calculated and tested.

${(Object.keys(CATS) as Cat[]).map((c) => `## ${CATS[c].name}\n\n${inCat(c).map((p) => line(p.h1, path(p), p.lead)).join("\n")}`).join("\n\n")}

## Worksheets by grade

${GRADES.map((g) => line(g.h1, `/worksheets/${g.slug}`, g.desc)).join("\n")}

${LIVE_GUIDES.length ? `## Guides\n\n${LIVE_GUIDES.map((g) => line(g.h1, guidePath(g), g.lead)).join("\n")}\n\n` : ""}## About

${line("About", "/about", "Who runs the site")}
${line("How sheets are made and checked", "/editorial-policy", "Sources, checks and corrections")}
${line("Terms of use", "/terms", "Free for home, classroom and office; no resale")}
`,
  "feed.xml": `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${x(SITE.name)}: new sheets</title><link>${SITE.url}</link><description>New free printables, one a day.</description><language>en-us</language><atom:link href="${SITE.url}/feed.xml" rel="self" type="application/rss+xml"/>
${newest().map((p) => `<item><title>${x(p.h1)}</title><link>${SITE.url}${path(p)}</link><guid>${SITE.url}${path(p)}</guid><pubDate>${new Date(p.publish + "T09:30:00Z").toUTCString()}</pubDate><description>${x(p.lead)}</description><enclosure url="${SITE.url}${imgOf(p)}" type="image/webp" length="0"/></item>`).join("\n")}
</channel></rss>
`,
});
