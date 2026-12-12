# Bråkbitarna – måla delar av en helhet, åk 1–3

Måla så många delar av kakan, pizzan eller äpplena som bråket visar – och hör hur delen heter. Bråk i matematik åk 1–3.

![Bråkbitarna – måla delar av en helhet, åk 1–3](public/kort.png)

**Spela:** https://brakbitarna.skolappar.org · **På Skolappar:** [skolappar.org/app/brakbitarna](https://www.skolappar.org/app/brakbitarna) · öppen källkod (MIT)

## Om appen

Bråkbitarna tränar bråk som del av helhet och del av antal i matematik åk 1–3 (Lgr22 MA.1-3.1.4). Ett bråk står stort på skärmen (till exempel 3 över 4) och barnet målar så många delar som bråket visar: ett tryck målar en del, ett tryck till tar bort färgen, och när barnet trycker Klar firar Kotten om antalet stämmer.

Nivå 1 delar en chokladkaka i halvor och fjärdedelar. Nivå 2 delar en pizza i tredjedelar, fjärdedelar och sjättedelar. Nivå 3 går från helhet till antal: en rad äpplen (8, 10 eller 12) och barnet tar hälften, en fjärdedel, en tredjedel eller en sjättedel av dem.

Varje mening skrivs och läses upp med förinspelad röst, så appen fungerar med ljudet avstängt. Rätt svar ger en stjärna om barnet inte behövde försöka om; fel kostar ingen stjärna, utan ger en vänlig rad och efter två försök en ledtråd som pulserar på rätt delar. 15 uppgifter, 15 stjärnor, cirka fem minuter. Inga konton, ingen reklam, inga länkar ut, inga uppgifter om barn.

## Läroplanen

Bråkbitarna följer Lgr22 och tränar det här centrala innehållet:

- **Matematik, åk 1–3 – Taluppfattning och tals användning:** Tal i bråkform som del av helhet och del av antal samt hur delarna benämns och uttrycks som enkla bråk. Hur enkla bråk förhåller sig till naturliga tal. (MA.1-3.1.4)

## Om Skolappar

Bråkbitarna är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Bråkbitarna körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
