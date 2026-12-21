# Handoff: Sheet Drawer (printables), stanje 20. 12. 2026. uveče

Read this first in a new chat, then `STATUS.md` and `UPUTSTVO.md`. Reply to the user in Bosnian (latinica), short. Site copy is US English.

## What exists
- Static Next 16 site in `D:\projekti\printables`, git `main`, all committed, no remote yet. Not deployed, domain not bought (`sheetdrawer.com` was free on 2026-12-20). `lib/site.ts` has `live: false` (noindex, no ad code) until launch.
- 271 published pages + 75 in the daily release queue (`queueStart` 2027-01-11), 702 PDFs. Sections: calendars, planners, math, writing, paper, games, maps, Christmas hub, grade pages `/worksheets/<grade>`.
- Every sheet is drawn once (`lib/sheets/*`) and becomes both the SVG preview and the PDF. Page copy: `lib/catalog.ts`, `more.ts`, `planners.ts`, `classroom.ts`, `everyday.ts`, `places.ts`, `christmas.ts`, `grades.ts`, `hubs.ts`, `extra.ts`, `examples.ts`.
- Design v2: yellow legal pad, Schola (schoolbook) headings, sheets at real size. Christmas look (red + knitted band) is on from 2026-12-01 to 2027-02-28 and switches off by date (`lib/season.ts`, dates in `lib/site.ts`). Old green design: `designs/v1-green`.
- Legal and AdSense setup mirrors soccer365: privacy, cookies, terms, disclaimer, DMCA, editorial policy, about (names Damir Babić, the editor, with his LinkedIn, and ZT Media; since 2026-12-21 Faris asked not to be named on the site), contact; ads.txt, consent defaults before the loader, Cookie settings button, ad slots waiting for unit ids (`ads` in `lib/site.ts`), llms.txt, feed.xml, IndexNow, JSON-LD.
- Automation: `.github/workflows/site.yml` (daily build and deploy to Cloudflare Workers, IndexNow), `facebook.yml` (on the 28th schedules next month's 30 posts; needs FB_PAGE_ID and FB_PAGE_TOKEN).

## Checks (run all before saying something is done)
- `npx tsx scripts/test.ts` (dates, every answer key, puzzles, layout, no repeated paragraph)
- `npm run build`, then `node scripts/look.mjs <dir>` (screenshots, overflow) and `node scripts/use.mjs <dir>` (real browser tasks, 1,600+ links)
- `node scripts/live-check.mjs <dir>` (builds as live and checks every page for indexing, AdSense, consent order, canonical, sitemap)

## Rules from the user
- Nothing may look or read as AI-made. Copy: no tidy closing maxims, no repeated paragraphs, contractions, varied length. Design: no template layouts.
- Avoid "low value content" at all costs (soccer365 was rejected three times). Prefer tool pages over articles.
- No gambling content, no trademarked characters. Don't put the user's personal details into outside services.

## Open items
1. URGENT for the user: sold soccer365.news still serves his AdSense id (ca-pub-1788818896309024) in ads.txt and on the home page. He must remove that site from his AdSense account before applying with this one.
2. Waiting on the user: domain, Cloudflare account, `hello@` mail, GitHub repo, Facebook page and token, Semrush login in Chrome (sem.groupseotools.net needs his login; never type passwords).
3. DONE 2026-12-21: `CONTENT-STRATEGY.md` (Semrush data in `D:\projekti\ideje\printables\semrush\`), 4 new charts (`lib/sheets/charts.ts`: decimal to fraction, kitchen conversion, federal holidays, julian date), richer cursive letter pages first in the queue, `/guides` (`lib/guides.ts`, 4 drafts). Guides are noindex and out of sitemap/llms/IndexNow until `approved` is set; `live-check.mjs` allows exactly that. Only Faris writes `take`. Next: the remaining guides in the strategy list, 2 to 3 a week; letter/number stencils; number line options. Semrush via Chrome: Keyword Magic "Questions" filter doesn't work on the group-buy, use top-100 by volume and filter KD in JS; never click "Update metrics". Original plan, for reference:
   - Semrush research once he is logged in: competitors' top pages (superstarworksheets.com, printabulls.com, suncatcherstudio.com, calendarlover.com, k5learning.com, teachprints.com), keyword gaps, questions. Save every result in `D:\projekti\ideje\printables\`. Public research already saved there: `ISTRAZIVANJE-2026-12-20.md`, `GOOGLE-PRIJEDLOZI-2026-12-20.txt`.
   - Write `CONTENT-STRATEGY.md`: tool pages first, then guides 2 to 3 a week (not daily), max 10 to 15 strong guides before applying to AdSense, each answering a real query with facts and tables and linking to a sheet, with a short take signed by Faris.
   - Build a `/guides` section (Article schema, author, sources, related sheets). Guides stay noindex until the editor (Damir Babić) reads them.
4. Ideas still open: more tools by demand (Google suggestions list), word problems by topic, more maps (single states?), 2029 calendars later in 2027.

## Preview
The temporary public link ends with the old session. To get a new one from the project folder: `node scripts/serve.mjs <folder with a build>`, then `<scratchpad>/cf/cloudflared.exe tunnel --no-autoupdate --url http://localhost:4310` (cloudflared is Cloudflare's signed binary; download again from github.com/cloudflare/cloudflared/releases if the scratchpad was cleared).
