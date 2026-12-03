# KONCEPT – Bråkbitarna

**Mål (en sak):** barnet ser ett bråk och målar exakt så många delar av en helhet.

**Målgrupp:** matematik åk 1–3. **Lgr22:** MA.1-3.1.4 ”Tal i bråkform som del av helhet och del
av antal samt hur delarna benämns och uttrycks som enkla bråk.”

**Kärnmekanik (touch först):** ett tryck på en del målar den, ett tryck till tar bort färgen.
När antalet målade delar stämmer med bråkets täljare firar Kotten. Bråket står stort som siffror
(3 över 4) och meningen skrivs + läses upp.

**Innehåll:** 15 uppgifter i tre nivåer.
- Nivå 1: en chokladkaka i 2 eller 4 delar (en halv, en fjärdedel, tre fjärdedelar).
- Nivå 2: en pizza i 3, 4 eller 6 delar (en tredjedel, två tredjedelar, fem sjättedelar).
- Nivå 3: del av antal – en rad äpplen (8, 10 eller 12) och barnet tar hälften, en fjärdedel,
  en tredjedel eller en sjättedel av dem.

**5-minuterssession:** 15 uppgifter, en stjärna per uppgift som lösts utan att måla för många.
Fel kostar ingen stjärna: för många målade delar ger en vänlig rad och en ny chans.

**Belöning barnet kan berätta om:** att tre av fyra delar är tre fjärdedelar, och att en fjärdedel
av tolv äpplen är tre.

**Varför det funkar på iPad:** allt ritas i kod, stora tryckytor (≥56 px), inget scrollar,
rösten är förinspelad mp3 och varje mening står också skriven (många klassrum har ljudet av).

## Testplan (mätbara krav)
1. `node verify.cjs` 0 fel: varje uppgift mot handskrivet facit (täljare < nämnare, jämnt delbar
   antal, unik rätt mängd), varje replik har mp3, ingen talsyntes i koden.
2. Alla 15 uppgifter går att lösa med ett tryck per del (elementträff i canvasens delområde).
3. 0 px scroll i 1024×768, 768×1024, 390×844, 1440×900.
4. Hela rundan spelad med äkta touch på driftsatt URL, felvägen (för många) prövad.
5. Kottens hörn tomt i start, spel och slut.
