# Sheet Drawer: kako se pokreće i pušta

**Pregled na računaru:** `npm run build`, pa `node scripts/serve.mjs`, pa otvori http://localhost:4310

**Kad kupiš domenu** (sve je u `lib/site.ts`):
1. Upiši `name`, `domain`, `url`, `email` ako se ime promijeni, i `live: true`. Dok je `live: false`, Google ne indeksira sajt.
2. `queueStart` stavi na dan poslije puštanja. Od tada svaki dan izlazi jedna nova stranica (64 ih čeka u redu: pisana i štampana slova A do Z i mjeseci 2028, dakle oko dva mjeseca).
3. GitHub repo treba tajne `CLOUDFLARE_API_TOKEN` i `CLOUDFLARE_ACCOUNT_ID`. Objavu radi `.github/workflows/site.yml`.
4. Kad AdSense odobri sajt, upiši `adsense: "ca-pub-..."` i dodaj `public/ads.txt`. U AdSenseu uključi Googleovu poruku za pristanak (EU).

**Facebook:** `npx tsx scripts/facebook.ts 2027-02` pravi slike i tekstove u `facebook/2027-02`.
S dodatkom `--schedule` ih i zakaže. Za to trebaju tajne `FB_PAGE_ID` i `FB_PAGE_TOKEN`. Na GitHubu to radi sam svakog 28. u mjesecu (`facebook.yml`).

**Novi listovi:** stranice su u `lib/` (`catalog.ts`, `classroom.ts`, `everyday.ts`, `places.ts`, `more.ts`), crteži u `lib/sheets/`. Test ne dozvoljava isti pasus na dvije stranice.

**Provjere:** `npm test` (datumi, računi, tekstovi), `node scripts/look.mjs shots` (izgled), `node scripts/use.mjs shots` (alat i linkovi).
