# Baslinjen

En övningsbok för den som går från förvaltningsadministration mot systemekonom. Sju spår, från nybörjare till avancerad, och ingen inloggning:

- **SQL** mot en påhittad databas med bostadsrättsföreningar, avgifter, fakturor, lägenheter och medlemmar. Frågorna körs i webbläsaren med SQLite (sql.js) och rättas genom att resultatet jämförs med facit.
- **Programmering** i JavaScript: variabler, villkor, loopar, listor och funktioner, med koppling till ekonomirutiner.
- **Redovisning Sverige**: debet och kredit, BAS 2026, kund- och leverantörsfakturor, moms 25/12/6 procent, löner och arbetsgivaravgifter, lager, avskrivning, periodisering och bokslut för aktiebolag, med enskild firma och bostadsrättsförening som särskilda fall. Kontonamn och regler är hämtade från BAS, Skatteverket, bokföringslagen och Bokföringsnämnden.
- **Reskontra**: kundreskontra och leverantörsreskontra i ett påhittat handelsbolag. Faktura till betalning, kredit och delbetalning, påminnelse och dröjsmålsränta, osäkra fordringar, avstämning mot 1510 och 2440, och periodisering vid bokslut. Svensk praxis. Avgifter och räntor som kan ändras är markerade som något att kontrollera.
- **Redovisning USA**: US GAAP för handelsföretag, tjänstebolag, tillverkande bolag och SaaS. Exempelkontoplan, inte en nationell standard. De fyra rapporterna, sales tax, lager med LIFO, ASC 606, ASC 842 och en översikt av skillnaderna mot IFRS och K2/K3.
- **Excel och Power BI**: pivottabell, datamodell och mått.
- **AI**: språkmodeller, promptar, användning i ekonomiarbetet, ansvar (GDPR och AI-förordningen på översiktlig nivå) och agenter.

Progress, svit och utkast sparas i `localStorage` på enheten. Det finns inget konto och ingen server.

Alla föreningar, personer och belopp är påhittade.

## Köra lokalt

```bash
npm install
npm test
npm run dev
```

Öppna adressen som Vite skriver ut. På samma nät kan telefonen använda datorns adress, till exempel `http://192.168.x.x:5173`.

Produktionsbygge:

```bash
npm run build
npm run preview
```

`npm test` kontrollerar att lösningarna ger rätt SQL-resultat, att startkoden inte redan är rätt, att bokföringsövningarna balanserar, att svensk och engelsk text finns för varje post och att varje spår har minst tio lektioner med quiz på nivåerna nybörjare, mellan och avancerad.

## Offline och hemskärm

Appen är en PWA. Efter första besöket cachar en service worker skal, lektioner och SQLite-filen.

På iPhone: öppna sidan i Safari, tryck på dela-knappen och välj **Lägg till på hemskärmen**. Öppna sedan ikonen. Första gången behöver nät. Därefter ska lektionerna gå att öppna offline.

På Mac: Safari eller Chrome. I Chrome kan sidan installeras via ikonen i adressfältet.

## Publicera

`npm run build` sätter bassökvägen till `/baslinjen/`. Manifestets `start_url` och `scope` blir samma sökväg, och service workern registreras under den. Lokal utveckling (`npm run dev`) använder `/`.

Arbetsflödet i `.github/workflows/pages.yml` bygger med `VITE_BASE=/baslinjen/` och publicerar `dist` till GitHub Pages när `main` pushas. Pages-källan ska vara GitHub Actions. Den publika adressen är då `https://jesper-coding.github.io/baslinjen/`.
