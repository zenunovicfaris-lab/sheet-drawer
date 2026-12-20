# Sheet Drawer: kako se pokreće i pušta

**Pregled na računaru:** `npm run build`, pa `node scripts/serve.mjs`, pa otvori http://localhost:4310

**Kad kupiš domenu** (podaci su u `lib/site.ts`):
1. Upiši `domain`, `url` i `email` ako se promijene, stavi današnji datum u `published`, `updated` i `policies`, pa `live: true`. Dok je `live: false`, Google ne indeksira sajt i AdSense kod se ne učitava.
2. `queueStart` je dan kad kreće objava po jedne stranice dnevno (75 čeka: mjeseci 2028, osmosmjerke, pa slova).
3. GitHub repo treba tajne `CLOUDFLARE_API_TOKEN` i `CLOUDFLARE_ACCOUNT_ID`. Objavu radi `.github/workflows/site.yml`.
4. Provjera prije puštanja: `node scripts/live-check.mjs neki-folder`. Pregleda svaku stranicu: indeksiranje, AdSense kod, pristanak prije oglasa, kanonske adrese, sitemap.
5. Google Search Console i Bing Webmaster Tools: prijavi `sitemap.xml`. Jednom pokreni `npx tsx scripts/indexnow.ts --all`.

**AdSense** (kod, `ads.txt` i pravne stranice su spremni):
1. Ukloni soccer365.news sa svog naloga, pa dodaj novi sajt pod Sites.
2. Privacy & messaging: uključi europsku poruku za pristanak i poruku za američke države. Dugme "Cookie settings" u podnožju je otvara.
3. Na početku uključi samo oglase u stranici i sidro, bez vinjeta.
4. Poslije odobrenja upiši brojeve oglasa u `ads` (`sheet` i `list`). Mjesto je već rezervisano.

**Božićna tema:** traje od 1. 12. 2026. do 28. 2. 2027. i gasi se sama. Datumi su u `christmas`, dodaj nove za iduću godinu. Pregled bez nje: `SEASON=off npx next build`.

**Facebook:** `npx tsx scripts/facebook.ts 2027-02` pravi slike i tekstove u `facebook/2027-02`.
S dodatkom `--schedule` ih i zakaže. Za to trebaju tajne `FB_PAGE_ID` i `FB_PAGE_TOKEN`. Na GitHubu to radi sam svakog 28. u mjesecu (`facebook.yml`).

**Novi listovi:** stranice su u `lib/` (`catalog.ts`, `classroom.ts`, `everyday.ts`, `places.ts`, `more.ts`), crteži u `lib/sheets/`. Test ne dozvoljava isti pasus na dvije stranice.

**Provjere:** `npm test` (datumi, računi, tekstovi), `node scripts/look.mjs shots` (izgled), `node scripts/use.mjs shots` (alat i linkovi).
