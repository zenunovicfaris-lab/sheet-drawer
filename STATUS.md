# STATUS (rad dok Faris nije kući, počelo 20. 12. 2026)

Pregled: `node scripts/serve.mjs`, pa http://localhost:4310

## PRAVILO BROJ 1 (Faris, 20. 12.)
Sajt ni u jednom trenutku ne smije odavati da ga je napravio AI. Svaki krug se prvo mjeri time, pa tek onda svim ostalim. Za tekst: bez "mudrih" završnih rečenica, bez ponovljenih pasusa, sa skraćenicama (don't, it's), različita dužina i oblik.

## Gotovo
- Krug 1: novi dizajn (žuti blok, školska slova, listovi u pravoj veličini). Stari: `designs/v1-green` i git
- Krug 2: kategorije Games i Planners, pretraga, telefon (ime i Download na vrhu)
- Krug 3: nezavisan pregled (nalaz: dizajn prolazi, tekst odaje mašinu), tekstovi prerađeni
- Krug 4: pisana slova, razlomci, decimale, negativni brojevi, jednačine, novac, dijeljenje po brojevima, kartice, tabele, školska godina, upis vlastitih datuma u kalendar
- Krug 5: Lighthouse 99–100 brzina, 100 pristupačnost; testovi od 100 zadataka, sight words, organizatori, diplome, kartice, tabovi
- Krug 6: 109 izmjena teksta od urednika, 12 činjeničnih grešaka ispravljeno, test zabranjuje isti pasus na dvije stranice
- Krug 7: potražnja iz Googleovih prijedloga (`D:\projekti\ideje\printables\GOOGLE-PRIJEDLOZI-2026-12-20.txt`); cijela 2027., kvartali, faktura, račun, recepti, oznake, mjera za prsten, uglomjer, periodni sistem, z-tabela, temperature
- Krug 8: kategorija Maps (SAD, svijet, kontinenti, glavni gradovi), tekstualni zadaci 1–5. razred, 8 novih osmosmjerki; podaci mapa se učitavaju samo na mapama (310 KB manje po stranici)
- Krug 9: osam stranica po razredima, početna s ručno biranim listovima, nova About stranica
- Krug 10: treći pregled (sajt stvarno korišten na računaru, telefonu i tastaturom). Ispravljeno: naslov i ime fajla prate izbor, dugo ime na diplomi, poruke za pogrešan broj, tabele na 320 px, pretraga s greškama u kucanju, opisi za čitače ekrana. Novo: do 30 različitih listova s ključevima u jednom PDF-u
- Krug 11: božićna tema do 28. 2. 2027. i 11 božićnih listova; pravne stranice, AdSense priprema (pristanak, ads.txt, mjesta za oglase), llms.txt, feed, IndexNow, manifest, ikone, sheme
- Krug 12: četiri SEO/GEO/AdSense provjere. Dodani odgovori u tekst, popunjeni primjeri i vodiči na svim sekcijama; 11 stranica za dijeljenje spojeno u jednu, slične osmosmjerke idu u red za kasnije
- Krug 13 (21. 12.): Semrush istraživanje i plan sadržaja (`CONTENT-STRATEGY.md`, podaci u `D:\projekti\ideje\printables\semrush\`). Novo: tablica decimala u razlomke, kuhinjska tablica mjera, federalni praznici 2027., julijanski kalendar 2027. Kurzivna slova A–Z dobila opis velikog slova, česte greške i riječi za vježbu, i idu prva u red (s, f, j, g... po broju pretraga). Sekcija `/guides` s 4 vodiča (prsten, zahvalnica, expanded form, college/wide ruled): noindex dok ih ne odobriš
- Stanje: 275 objavljenih stranica + 4 nacrta vodiča, 75 u redu

## UŽIVO (21. 12. 2026)
- https://sheetdrawer.com radi (Cloudflare Workers, deploy iz GitHub Actions, tajne CLOUDFLARE_API_TOKEN i CLOUDFLARE_ACCOUNT_ID postavljene). `live: true`, robots index.
- Cloudflare: www -> apex 301 (redirect rule + proxied A www 192.0.2.1), Always Use HTTPS uključen.
- AdSense ID izbačen (`adsense: ""`): nema ad koda ni ads.txt dok ne stigne prijateljev ca-pub. Kad stigne: upiši ga u lib/site.ts i pushaj.
- IndexNow `--all` vratio 403 (nova domena, Bing još ne vidi ključ). Dnevni workflow šalje nove stranice; ponovi `npx tsx scripts/indexnow.ts --all` za dan-dva.
- Ostaje: Google Search Console + Bing Webmaster (sitemap https://sheetdrawer.com/sitemap.xml).
- Mail: hello@sheetdrawer.com radi preko Cloudflare Email Routing, prosljeđuje na waltermachine4@gmail.com (samo prijem).

- Vodiči 5–12 odobreni 21. 12.; izlaze sami (polje `release`): 24. 12. equivalent fractions, 28. 12. A4 vs Letter, 31. 12. negative times negative, 4. 1. cursive capitals, 7. 1. comparing fractions, 11. 1. Dolch vs Fry, 14. 1. how to tell time, 18. 1. Cornell notes.

## Spremno za puštanje. Sljedeće, kad domena proradi
1. Google Search Console: prijaviti sitemap, gledati koje stranice Google uzima
2. Poslije 4 do 6 sedmica: širiti grupe koje dobijaju prikaze (red se prazni oko 15. marta 2027)
3. AdSense prijava kad krenu posjete

## Nije uspjelo / namjerno ostavljeno
- Hallmark FAIL 58 (više od 80 riječi na ekranu): stranice su za pretragu i čitanje, tekst ostaje

## Urednik (21. 12.)
Na sajtu je kao urednik naveden Damir Babić, s linkom na LinkedIn (`owner` u `lib/site.ts`). Tvoje ime više nije nigdje na sajtu. `approved` znači da je Damir pročitao vodič. Za About stranicu fali njegova kratka biografija (čime se bavi), pošalji kad budeš imao.

## Treba od Farisa
- 21. 12.: sva 4 vodiča odobrena (sada u indeksu, sitemapu, llms.txt; link "Guides" u podnožju). Po želji dodaj `take` u `lib/guides.ts`. Svaki novi vodič ide kao nacrt dok ne upišeš `approved`
- 26 stranica s kurzivnim slovima (red od 11. 1. 2027, prvo s, f, j, g) nema odobravanja kao vodiči. Opisi velikih slova su u `lib/more.ts` (`CURSIVE_CAPS`), provjereni prema fontu. Baci pogled prije 11. 1.
- Provjeri About stranicu: piše tvoje ime i ZT Media, kao na socceru
- Semrush (groupseotools) traži prijavu; kad se prijaviš u Chromeu, mogu provjeriti tačne brojke
- Domena (sheetdrawer.com je bila slobodna 20. 12. 2026) i email hello@
- Facebook stranica i token
- HITNO: soccer365.news i dalje ima tvoj AdSense broj (ads.txt i početna, provjereno 20. 12. 2026)
