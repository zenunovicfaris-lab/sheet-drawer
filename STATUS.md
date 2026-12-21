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

## Spremno za puštanje. Sljedeće, kad domena proradi
1. Google Search Console: prijaviti sitemap, gledati koje stranice Google uzima
2. Poslije 4 do 6 sedmica: širiti grupe koje dobijaju prikaze (red se prazni oko 15. marta 2027)
3. AdSense prijava kad krenu posjete

## Nije uspjelo / namjerno ostavljeno
- Hallmark FAIL 58 (više od 80 riječi na ekranu): stranice su za pretragu i čitanje, tekst ostaje

## Treba od Farisa
- Pročitaj 4 vodiča (http://localhost:4310/guides kad pokreneš pregled). Za svaki koji je u redu, u `lib/guides.ts` upiši `approved: "2026-12-22"` (datum kad si pročitao). Ako želiš, dodaj i `take: "..."`: 2 do 4 rečenice tvojim riječima. Bez odobrenja vodič ostaje van Googlea, sitemapa i llms.txt. Vodiči ne pomažu za AdSense dok ih ne odobriš
- Kad odobriš prvi vodič, na editorial policy se sama pojavi rečenica: "Faris Zenunović reads every guide and checks its numbers before it's listed. The date under the title is the day he did." Potvrdi da to stoji tako i da ćeš ih zaista čitati
- 26 stranica s kurzivnim slovima (red od 11. 1. 2027, prvo s, f, j, g) nema odobravanja kao vodiči. Opisi velikih slova su u `lib/more.ts` (`CURSIVE_CAPS`), provjereni prema fontu. Baci pogled prije 11. 1.
- Provjeri About stranicu: piše tvoje ime i ZT Media, kao na socceru
- Semrush (groupseotools) traži prijavu; kad se prijaviš u Chromeu, mogu provjeriti tačne brojke
- Domena (sheetdrawer.com je bila slobodna 20. 12. 2026) i email hello@
- Facebook stranica i token
- HITNO: soccer365.news i dalje ima tvoj AdSense broj (ads.txt i početna, provjereno 20. 12. 2026)
