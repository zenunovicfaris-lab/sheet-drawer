# Sheet Drawer: plan sadržaja (21. 12. 2026)

Cilj: da AdSense ne odbije zbog „low value content". Izvor: Semrush US (podaci od 19. do 21. 12. 2026). Sirovi podaci su u `D:\projekti\ideje\printables\semrush\`.

## Šta smo naučili iz Semrusha

1. **calendarlover.com je najbolji uzor.** Domena je registrovana u martu 2025, ima AdSense, a najviše posjeta dobija na stranicama s datumima, ne na kalendarima: `/easter/` (30,5K, „when is easter 2026"), `/julian-calendar/` (7,6K), `/leap-years/` (3,9K), `/us-holidays/` (3,6K), `/week-number/`. To su kratke stranice s tačnim odgovorom i tabelom. Datume već računamo u `lib/dates.ts`, pa nas to malo košta.
2. **k5learning.com dobija promet s bloga** („rectangular prism volume" 8,4K, „negative times negative" 3K). Vodič koji tačno odgovara na pitanje i vodi na radni list radi i velikom sajtu.
3. **superstarworksheets.com** (483K, pada 11 %) najviše nosi s bojankama, praćenjem slova, kurzivom i šablonima (srce, pahulja, list). Bojanke i šabloni su crteži, ne naša jača strana.
4. **printabulls.com i suncatcherstudio.com** žive od mjesečnih kalendara. Tu se borimo samo na 2027. i 2028.
5. **Zamke** (KD izgleda nisko, a nije): „time card calculator" (110K, KD 6) drže QuickBooks, Clockify i Homebase; „cursive generator" (74K) traži fontove za kopiranje, ne listove. Ne radimo ih.

## Pravilo izbora
KD do oko 30, najmanje oko 1.000 pretraga, i list koji već imamo ili ga `lib/sheets` može nacrtati. Bez zaštićenih imena (Monopoly, Yahtzee, Scrabble, Battleship), bez zdravlja i novca kao savjeta.

## Faza 1: alati i stranice s podacima (indeksirane, prve)
Za AdSense one rade glavni posao, jer ih pregledač vidi.

| Stranica | Ključna riječ (pretrage/KD) | Stanje |
|---|---|---|
| Tablica decimala u razlomke | decimal to fraction 74K/29, .375 as a fraction 49,5K/27, .875 40,5K/25, .125 22K/25 | NOVO |
| Federalni praznici 2027. (lista za print) | federal holidays 2027 9,9K/10, us holidays 2027 590/25 | NOVO |
| Julijanski kalendar 2027. (redni broj dana) | julian date calendar 5,4K/16, julian date converter 9,9K/39 | NOVO |
| Kuhinjska tablica mjera | kitchen conversion chart 2,9K/15, unit conversion chart 5,4K/21 | NOVO |
| Tablica višekratnika | multiples of 3/4/8 po 12,1K/23–30 | NOVO |
| Kurzivna slova A–Z | cursive s 74K/23, cursive f 60K/23, cursive j 40K/12, s in cursive 27K/12 | već postoji u redu, pomjereno na početak reda |
| 2027 calendar with holidays | 9,9K/14 | postoji (`2027-calendar`), provjeriti naslov |
| Fraction chart | 9,9K/15 | postoji kao fraction strips, dodati naziv |
| Šablone slova i brojeva | letter stencils 6,6K/23, number stencils 2,4K/13 | kasnije |
| Brojevna prava po želji | number line generator 1,9K/7 | kasnije (proširiti postojeću) |

## Faza 2: vodiči (`/guides`)
- Dva do tri sedmično, ne svaki dan. Do AdSense prijave najviše 10 do 15 jakih.
- Svaki odgovara na jedno stvarno pitanje: brojke, tabela, primjer, i link na list koji to vježba.
- **Dok ih Damir Babić (urednik) ne pročita, vodiči su noindex** i nema ih u sitemapu, feedu, llms.txt ni IndexNow. Pregledač AdSensea ih tada ne broji, pa se odbrana od „low value" i dalje oslanja na Fazu 1.
- Kutiju s napomenom urednika piše samo Damir. Nema izmišljenog iskustva u prvom licu.

Redoslijed (pretrage/KD → list na koji vodi):
1. How to measure ring size at home (135K/31) → ring size chart
2. How to write a thank-you note (110K/25) → thank-you notes
3. What is expanded form (14,8K/17) → expanded form
4. Equivalent fractions (14,8K/26) → equivalent fractions, fraction chart
5. College ruled vs wide ruled (3,6K/24) → papir
6. Comparing fractions (3,6K/17) → comparing fractions
7. Negative times negative (4,4K/29) → multiplying integers
8. Cursive capital letters (9,9K/20) → cursive capitals
9. Fry vs Dolch sight words (2,9K/24, 9,9K/36) → sight words
10. How to teach telling time (2,4K/26) → telling time
11. When is Thanksgiving / Easter 2027 (3,6K/21, 40,5K/40) → kalendari
12. Cornell notes method (590/8) → Cornell paper

## Prije AdSense prijave
1. soccer365.news skinut s AdSense naloga (HITNO, i dalje ima tvoj broj).
2. Sajt živ na domeni najmanje 3 do 4 sedmice, Search Console bez grešaka.
3. Faza 1 objavljena. Najmanje 8 vodiča koje je Damir pročitao i pustio u indeks, s njegovom kratkom napomenom na bar polovini.
4. About, kontakt i pravne stranice provjerene, kontakt mail radi.

## Šta treba od Farisa
- Pročitati svaki vodič. Za puštanje u indeks u `lib/guides.ts` staviti `approved: "YYYY-MM-DD"`, a po želji upisati i `take` (2 do 4 rečenice, tvojim riječima).
- Domena, Cloudflare, GitHub, hello@ mail (kao prije).
