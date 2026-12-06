import type { Lesson, Question, SqlExercise } from "./types";

export const moreSqlExercises: SqlExercise[] = [
  {
    id: "sql-klass",
    title: "Stor eller liten faktura",
    prompt:
      "Obetalda fakturor. Visa leverantor, belopp och klass. klass ska vara stor när beloppet är minst 10 000, annars liten. Högst belopp först.",
    starter: "SELECT leverantor, belopp\nFROM faktura\nWHERE status = 'obetald'\nORDER BY belopp DESC",
    solution:
      "SELECT leverantor, belopp,\n  CASE WHEN belopp >= 10000 THEN 'stor' ELSE 'liten' END AS klass\nFROM faktura\nWHERE status = 'obetald'\nORDER BY belopp DESC",
    orderMatters: true,
    hint: "CASE WHEN villkor THEN värde ELSE annat END AS klass. Filtret obetald ligger kvar i WHERE.",
  },
  {
    id: "sql-null-utfall",
    title: "Projekt utan utfall",
    prompt: "Vilka projekt saknar utfall? Visa id och namn, lägst id först.",
    starter: "SELECT id, namn\nFROM projekt\nWHERE utfall = NULL\nORDER BY id",
    solution: "SELECT id, namn\nFROM projekt\nWHERE utfall IS NULL\nORDER BY id",
    orderMatters: true,
    hint: "NULL jämförs med IS NULL. Likamedtecknet blir aldrig sant mot NULL.",
  },
  {
    id: "sql-storre-an-snitt",
    title: "Större än den egna föreningen",
    prompt:
      "Visa nummer och yta_kvm för lägenheter som är större än snittytan i sin egen förening. Lägst nummer först.",
    starter: "SELECT nummer, yta_kvm\nFROM lagenhet\nWHERE yta_kvm > 60\nORDER BY nummer",
    solution:
      "SELECT nummer, yta_kvm\nFROM lagenhet\nWHERE yta_kvm > (\n  SELECT AVG(yta_kvm) FROM lagenhet AS andra WHERE andra.forening_id = lagenhet.forening_id\n)\nORDER BY nummer",
    orderMatters: true,
    hint: "Subfrågan räknar AVG för den förening raden själv tillhör. Jämför med > , inte med ett fast tal.",
  },
  {
    id: "sql-utan-dubbel",
    title: "Två summor utan att dubbla",
    prompt:
      "En rad per föreningsnamn. Kolumnerna ska heta namn, obetalda_fakturor och obetalda_avgifter. Saknas obetalt på ena sidan ska det stå 0. Sortera på namn.",
    starter:
      "SELECT forening.namn,\n  SUM(faktura.belopp) AS obetalda_fakturor,\n  SUM(avgift.belopp) AS obetalda_avgifter\nFROM forening\nLEFT JOIN faktura ON faktura.forening_id = forening.id AND faktura.status = 'obetald'\nLEFT JOIN avgift ON avgift.forening_id = forening.id AND avgift.status = 'obetald'\nGROUP BY forening.id, forening.namn\nORDER BY forening.namn",
    solution:
      "SELECT forening.namn,\n  COALESCE(fa.obetalt, 0) AS obetalda_fakturor,\n  COALESCE(av.obetalt, 0) AS obetalda_avgifter\nFROM forening\nLEFT JOIN (\n  SELECT forening_id, SUM(belopp) AS obetalt\n  FROM faktura\n  WHERE status = 'obetald'\n  GROUP BY forening_id\n) AS fa ON fa.forening_id = forening.id\nLEFT JOIN (\n  SELECT forening_id, SUM(belopp) AS obetalt\n  FROM avgift\n  WHERE status = 'obetald'\n  GROUP BY forening_id\n) AS av ON av.forening_id = forening.id\nORDER BY forening.namn",
    orderMatters: true,
    hint: "Summera faktura för sig och avgift för sig. Koppla sedan de färdiga summorna till forening. COALESCE gör NULL till 0.",
  },
  {
    id: "sql-cte-minus",
    title: "Månad med minus",
    prompt:
      "Vilka föreningar har minst en månad där kostnaden är högre än intäkten i tabellen manad? Visa forening_id, lägst id först.",
    starter: "SELECT DISTINCT forening_id\nFROM manad\nORDER BY forening_id",
    solution:
      "WITH resultat AS (\n  SELECT forening_id, intakt - kostnad AS resultat\n  FROM manad\n)\nSELECT DISTINCT forening_id\nFROM resultat\nWHERE resultat < 0\nORDER BY forening_id",
    orderMatters: true,
    hint: "Döp mellansteget med WITH. Filtrera där resultat är negativt och ta DISTINCT så föreningen bara kommer en gång.",
  },
  {
    id: "sql-cte-over",
    title: "Över snittet av obetalt",
    prompt:
      "Vilka föreningar har obetalda fakturor på tillsammans mer än snittet av föreningarnas obetalda fakturasummor? Visa forening_id och obetalt.",
    starter:
      "SELECT forening_id, SUM(belopp) AS obetalt\nFROM faktura\nWHERE status = 'obetald'\nGROUP BY forening_id",
    solution:
      "WITH per AS (\n  SELECT forening_id, SUM(belopp) AS obetalt\n  FROM faktura\n  WHERE status = 'obetald'\n  GROUP BY forening_id\n)\nSELECT forening_id, obetalt\nFROM per\nWHERE obetalt > (SELECT AVG(obetalt) FROM per)",
    orderMatters: false,
    hint: "CTE:n per är en rad per förening. Jämför varje obetalt med AVG av samma CTE.",
  },
  {
    id: "sql-lopande",
    title: "Löpande resultat",
    prompt:
      "För forening_id 1: visa manad, resultat och ackumulerat. resultat är intakt minus kostnad. ackumulerat är summan av resultat från januari fram till den raden. Månadsordning.",
    starter:
      "SELECT manad,\n  intakt - kostnad AS resultat,\n  intakt - kostnad AS ackumulerat\nFROM manad\nWHERE forening_id = 1\nORDER BY manad",
    solution:
      "SELECT manad,\n  intakt - kostnad AS resultat,\n  SUM(intakt - kostnad) OVER (ORDER BY manad) AS ackumulerat\nFROM manad\nWHERE forening_id = 1\nORDER BY manad",
    orderMatters: true,
    hint: "OVER (ORDER BY manad) gör SUM till en löpande summa. WHERE ligger kvar utanför fönstret.",
  },
  {
    id: "sql-lag",
    title: "Förändring mot förra månaden",
    prompt:
      "För forening_id 1: visa manad, intakt och forandring. forandring är månadens intäkt minus föregående månads intäkt. Januari har inget föregående värde. Månadsordning.",
    starter: "SELECT manad, intakt, 0 AS forandring\nFROM manad\nWHERE forening_id = 1\nORDER BY manad",
    solution:
      "SELECT manad,\n  intakt,\n  intakt - LAG(intakt) OVER (ORDER BY manad) AS forandring\nFROM manad\nWHERE forening_id = 1\nORDER BY manad",
    orderMatters: true,
    hint: "LAG(intakt) OVER (ORDER BY manad) hämtar raden före. Januari blir NULL, inte 0.",
  },
  {
    id: "sql-saknas-belopp",
    title: "Avstämning utan belopp",
    prompt: "Vilka rader i avstamning saknar belopp? Visa id och kalla, lägst id först.",
    starter: "SELECT id, kalla\nFROM avstamning\nWHERE belopp = 0\nORDER BY id",
    solution: "SELECT id, kalla\nFROM avstamning\nWHERE belopp IS NULL\nORDER BY id",
    orderMatters: true,
    hint: "Ett saknat belopp är NULL, inte 0. Skriv IS NULL.",
  },
  {
    id: "sql-dubblett",
    title: "Samma rad två gånger",
    prompt:
      "Hitta dubbletter i avstamning: samma forening_id, samma kalla och samma belopp på mer än en rad. Hoppa över rader utan belopp. Visa forening_id, kalla, belopp och antal.",
    starter:
      "SELECT forening_id, kalla, belopp, COUNT(*) AS antal\nFROM avstamning\nGROUP BY forening_id, kalla, belopp",
    solution:
      "SELECT forening_id, kalla, belopp, COUNT(*) AS antal\nFROM avstamning\nWHERE belopp IS NOT NULL\nGROUP BY forening_id, kalla, belopp\nHAVING COUNT(*) > 1",
    orderMatters: false,
    hint: "WHERE tar bort NULL före grupperingen. HAVING COUNT(*) > 1 behåller bara grupper med fler än en rad.",
  },
];

export const moreSqlQuestions: Question[] = [
  {
    id: "q-sql-case-1",
    prompt: "Vad gör CASE i en SELECT?",
    choices: [
      { id: "a", text: "Byter ut ett värde mot ett annat beroende på ett villkor, rad för rad." },
      { id: "b", text: "Skapar en ny tabell som sparas i databasen." },
      { id: "c", text: "Filtrerar bort grupper, som HAVING." },
      { id: "d", text: "Sorterar fallande utan ORDER BY." },
    ],
    correctId: "a",
    explanation: "CASE är ett uttryck. Det ändrar inte raderna i tabellen. Det räknar fram ett värde som du kan döpa med AS.",
  },
  {
    id: "q-sql-case-2",
    prompt: "Varför ger WHERE utfall = NULL inga rader, även när utfall saknas?",
    choices: [
      { id: "a", text: "En jämförelse med = mot NULL blir aldrig sann. Saknat värde testas med IS NULL." },
      { id: "b", text: "NULL är alltid lika med 0, så villkoret söker efter noll." },
      { id: "c", text: "SQLite har inte NULL. Kolumnen är en tom text." },
      { id: "d", text: "WHERE kan inte användas på tabellen projekt." },
    ],
    correctId: "a",
    explanation: "NULL betyder att värdet saknas. Det är inte lika med något, inte ens ett annat NULL. IS NULL är testet.",
  },
  {
    id: "q-sql-case-3",
    prompt: "COUNT(utfall) och COUNT(*) på projekt. Vad är skillnaden?",
    choices: [
      { id: "a", text: "COUNT(*) räknar rader. COUNT(utfall) hoppar över rader där utfall är NULL." },
      { id: "b", text: "De är alltid samma tal." },
      { id: "c", text: "COUNT(*) hoppar över NULL och COUNT(utfall) räknar dem som 1." },
      { id: "d", text: "COUNT(utfall) summerar beloppen." },
    ],
    correctId: "a",
    explanation: "I övningsdatan har tre projekt utfall och tre saknar utfall. COUNT(*) blir 6. COUNT(utfall) blir 3.",
  },
  {
    id: "q-sql-sub-1",
    prompt: "Vad är en subfråga?",
    choices: [
      { id: "a", text: "En SELECT inuti en annan fråga, till exempel för att jämföra med ett snitt." },
      { id: "b", text: "Ett annat namn för ORDER BY." },
      { id: "c", text: "En fråga som raderar raderna den läser." },
      { id: "d", text: "Bara tillåten i HAVING, aldrig i WHERE." },
    ],
    correctId: "a",
    explanation: "Subfrågan körs som ett eget resultat. Yttre frågan använder det, till exempel som ett tal att jämföra med.",
  },
  {
    id: "q-sql-sub-2",
    prompt: "Du har LEFT JOIN från lagenhet till medlem och lägger sedan WHERE medlem.namn IS NOT NULL. Vad händer med lägenhet 403?",
    choices: [
      { id: "a", text: "Den försvinner. Villkoret på den högra tabellen tar bort raden där namn är NULL, och LEFT JOIN beter sig som en inre JOIN." },
      { id: "b", text: "Den finns kvar med namn NULL, eftersom LEFT JOIN alltid vinner över WHERE." },
      { id: "c", text: "Alla lägenheter försvinner." },
      { id: "d", text: "403 dubbleras en gång per medlem i hela databasen." },
    ],
    correctId: "a",
    explanation: "WHERE körs efter kopplingen. Ett krav på att högersidans kolumn inte är NULL slänger de rader som LEFT JOIN just behöll.",
  },
  {
    id: "q-sql-sub-3",
    prompt: "Brf Exempellunden har tre obetalda fakturor och två obetalda avgiftsmånader. Du joinar båda tabellerna till föreningen och summerar fakturabeloppet. Vad är risken?",
    choices: [
      { id: "a", text: "Varje faktura paras med varje avgift. Summan av fakturorna räknas flera gånger." },
      { id: "b", text: "SUM kan bara räknas en gång per tabell, så resultatet blir alltid rätt." },
      { id: "c", text: "LEFT JOIN tar automatiskt bort dubbletter." },
      { id: "d", text: "GROUP BY namn gör om produkten till en enda oförändrad summa." },
    ],
    correctId: "a",
    explanation: "Tre fakturor gånger två avgifter ger sex rader. Obetalda fakturor på 26 000 kr blir 52 000 kr om du summerar efter den kopplingen. Summera varje tabell för sig först.",
  },
  {
    id: "q-sql-cte-1",
    prompt: "Vad är en CTE?",
    choices: [
      { id: "a", text: "Ett namngivet mellanresultat, skrivet med WITH, som den efterföljande frågan kan läsa." },
      { id: "b", text: "En tabell som ligger kvar efter att frågan är slut i den här övningsdatabasen." },
      { id: "c", text: "Ett index." },
      { id: "d", text: "Ett annat ord för NULL." },
    ],
    correctId: "a",
    explanation: "WITH namn AS (SELECT ...) gör resultatet läsbart längre ner i samma fråga. Det sparas inte som en tabell.",
  },
  {
    id: "q-sql-cte-2",
    prompt: "När är en CTE tydligare än en nästlad subfråga?",
    choices: [
      { id: "a", text: "När samma mellanresultat används mer än en gång, eller när stegen blir svåra att läsa inifrån och ut." },
      { id: "b", text: "Bara när frågan ändrar data." },
      { id: "c", text: "Aldrig. En CTE ger alltid ett annat resultat än samma SELECT nästlad." },
      { id: "d", text: "Bara i ORDER BY." },
    ],
    correctId: "a",
    explanation: "CTE:n ändrar inte reglerna för SUM eller WHERE. Den ger steget ett namn så att nästa person kan läsa frågan uppifrån och ner.",
  },
  {
    id: "q-sql-cte-3",
    prompt: "Du skriver WITH per AS (...) och sedan SELECT AVG(obetalt) FROM per. Vad är per?",
    choices: [
      { id: "a", text: "Namnet på mellanresultatet i just den frågan." },
      { id: "b", text: "En kolumn i tabellen faktura." },
      { id: "c", text: "Ett reserverat ord som betyder procent." },
      { id: "d", text: "Föreningens id." },
    ],
    correctId: "a",
    explanation: "Namnet efter WITH väljer du själv. per är inte en tabell i övningsdatabasen förrän frågan definierar det.",
  },
  {
    id: "q-sql-win-1",
    prompt: "Vad skiljer SUM(belopp) OVER (PARTITION BY forening_id) från SUM(belopp) med GROUP BY forening_id?",
    choices: [
      { id: "a", text: "Fönstret behåller detaljraderna och lägger summan på varje rad. GROUP BY gör om gruppen till en rad." },
      { id: "b", text: "De ger alltid exakt samma antal rader." },
      { id: "c", text: "OVER raderar de rader som inte ingår i partitionen." },
      { id: "d", text: "GROUP BY kan inte användas tillsammans med WHERE." },
    ],
    correctId: "a",
    explanation: "Fönsterfunktionen räknar över en ram men lämnar raderna kvar. Det är så ett löpande saldo kan ligga bredvid månadens eget resultat.",
  },
  {
    id: "q-sql-win-2",
    prompt: "Vad returnerar LAG(intakt) på januariraden om fönstret är sorterat på månad och ingen månad finns före?",
    choices: [
      { id: "a", text: "NULL." },
      { id: "b", text: "0." },
      { id: "c", text: "Samma intäkt som januari." },
      { id: "d", text: "Årets summa." },
    ],
    correctId: "a",
    explanation: "LAG tittar en rad bakåt. Finns ingen rad är värdet NULL. Gör inte om det till 0 om du inte menar att förändringen är noll.",
  },
  {
    id: "q-sql-win-3",
    prompt: "Du vill ha löpande resultat per förening, inte ett enda löpande tal för alla föreningar ihop. Vad saknas?",
    choices: [
      { id: "a", text: "PARTITION BY forening_id, så att varje förening börjar om." },
      { id: "b", text: "En extra WHERE som tar bort januari." },
      { id: "c", text: "GROUP BY manad, annars fungerar inte OVER." },
      { id: "d", text: "ORDER BY i stället för WHERE, och inget mer." },
    ],
    correctId: "a",
    explanation: "ORDER BY i OVER ger ordningen inuti fönstret. PARTITION BY delar fönstret. Utan partition fortsätter summan över föreningsgränsen om alla rader ligger i samma fråga.",
  },
  {
    id: "q-sql-kval-1",
    prompt: "Vad ändrar ett index i resultatet av en SELECT?",
    choices: [
      { id: "a", text: "Inget, om frågan är densamma. Indexet kan ändra hur databasen letar, inte vilka rader som uppfyller villkoret." },
      { id: "b", text: "Det lägger till rader som saknar index." },
      { id: "c", text: "Det tar bort dubbletter även utan DISTINCT eller GROUP BY." },
      { id: "d", text: "Det gör NULL till 0." },
    ],
    correctId: "a",
    explanation: "Rätt svar är en fråga om vilka rader som matchar. Index är en sökstruktur. Fel rader blir inte rätt för att en kolumn är indexerad.",
  },
  {
    id: "q-sql-kval-2",
    prompt: "Vad är en vy?",
    choices: [
      { id: "a", text: "En sparad SELECT med ett namn. Den som läser vyn kör frågan igen, om det inte är en materialiserad kopia." },
      { id: "b", text: "En kopia av tabellen som aldrig ändras när fakturorna ändras." },
      { id: "c", text: "Ett lösenord till databasen." },
      { id: "d", text: "Samma sak som ett index." },
    ],
    correctId: "a",
    explanation: "CREATE VIEW namn AS SELECT ... sparar frågan. I den här övningseditorn är CREATE avstängt, så du skriver SELECT direkt. Idén är densamma.",
  },
  {
    id: "q-sql-kval-3",
    prompt: "En avstämning har två bankrader med samma förening och samma belopp, och en rad där belopp är NULL. Vad är en rimlig första kontroll?",
    choices: [
      { id: "a", text: "Leta rader där belopp IS NULL, och grupper där COUNT är större än 1, innan du litar på summan." },
      { id: "b", text: "Ersätt NULL med föreningens hela omsättning så att rapporten blir fullständig." },
      { id: "c", text: "Ta bort GROUP BY så att dubbletterna försvinner." },
      { id: "d", text: "Ett index gör att dubbletterna inte längre räknas." },
    ],
    correctId: "a",
    explanation: "NULL och dubbletter ändrar summan på olika sätt. Kontrollen är en fråga som visar undantagen, inte en justering som döljer dem.",
  },
];

export const moreSqlLessons: Lesson[] = [
  {
    id: "sql-case",
    trackId: "sql",
    level: "mellan",
    title: "CASE och NULL",
    video: { sv: "videos/sql-08-case-null.sv.mp4", en: "videos/sql-08-case-null.en.mp4" },
    minutes: 8,
    lede: "CASE döper om värden. NULL är ett saknat värde, och det följer inte vanliga jämförelser.",
    blocks: [
      {
        t: "p",
        text: "Hittills har filtren varit ja eller nej: obetald eller inte. Ofta vill du behålla raden och lägga till en etikett. Obetalda fakturor på minst 10 000 kr kan heta stor, resten liten, utan att du delar frågan i två.",
      },
      {
        t: "code",
        text: "SELECT leverantor, belopp,\n  CASE WHEN belopp >= 10000 THEN 'stor' ELSE 'liten' END AS klass\nFROM faktura\nWHERE status = 'obetald'",
      },
      {
        t: "p",
        text: "CASE läses uppifrån. Första sanna WHEN vinner. ELSE tar resten. Utan ELSE blir resultatet NULL när inget villkor stämmer. Det är lätt att missa i en rapport: tomma celler som ser ut som noll.",
      },
      { t: "h", text: "NULL är inte noll" },
      {
        t: "p",
        text: "Tabellen projekt har en kolumn utfall som får vara tom. Tomt betyder att utfallet inte är inlagt, inte att projektet kostade 0 kr. Jämförelsen utfall = NULL blir aldrig sann. Skriv utfall IS NULL. Motsatsen är IS NOT NULL.",
      },
      {
        t: "table",
        caption: "Tre sätt att räkna projekt. Skillnaden är hur NULL behandlas.",
        headers: ["Uttryck", "Vad det gör", "I övningsdatan"],
        rows: [
          ["COUNT(*)", "Räknar rader", "6"],
          ["COUNT(utfall)", "Hoppar över NULL", "3"],
          ["SUM(utfall)", "Hoppar över NULL, som om de inte fanns", "Bara de ifyllda utfallen"],
        ],
      },
      {
        t: "p",
        text: "COALESCE(utfall, 0) byter NULL mot 0 i resultatet. Gör det bara när 0 är vad du menar, till exempel en summa som ska visas som noll kronor. Gör det inte om du fortfarande behöver se att uppgiften saknas.",
      },
      {
        t: "note",
        text: "AVG hoppar också över NULL. Ett projekt utan utfall drar inte ner snittet. Det kan vara rätt, och det kan dölja att hälften av raderna inte är klara. Räkna saknade rader för sig.",
      },
    ],
    sqlExerciseIds: ["sql-klass", "sql-null-utfall"],
    questionIds: ["q-sql-case-1", "q-sql-case-2", "q-sql-case-3"],
  },
  {
    id: "sql-sub",
    trackId: "sql",
    level: "avancerad",
    title: "Subfrågor och JOIN-fällor",
    video: { sv: "videos/sql-09-subqueries.sv.mp4", en: "videos/sql-09-subqueries.en.mp4" },
    minutes: 9,
    lede: "En fråga kan använda svaret från en annan. En JOIN kan också multiplicera rader så att summan blir för stor.",
    blocks: [
      {
        t: "p",
        text: "En subfråga är en SELECT inom parentes. Den kan lämna ett enda tal, till exempel snittytan i samma förening, eller en lista. Den korrelerade varianten körs om för varje yttre rad: andra.forening_id = lagenhet.forening_id betyder den förening raden själv tillhör.",
      },
      {
        t: "code",
        text: "SELECT nummer, yta_kvm\nFROM lagenhet\nWHERE yta_kvm > (\n  SELECT AVG(yta_kvm)\n  FROM lagenhet AS andra\n  WHERE andra.forening_id = lagenhet.forening_id\n)",
      },
      {
        t: "p",
        text: "Snittet i Brf Exempellunden är 69 kvadratmeter. Lägenhet 101 på 62 kommer inte med. Lägenhet 102 på 78 kommer med. Ett fast villkor yta_kvm > 60 hade tagit med 101 och missat att föreningarna har olika bestånd.",
      },
      { t: "h", text: "LEFT JOIN som blir inre" },
      {
        t: "p",
        text: "LEFT JOIN från lagenhet behåller vakanta 403 med namn NULL. Skriver du sedan WHERE medlem.namn IS NOT NULL, eller filtrerar på medlem.inflytt, försvinner 403 igen. Villkoret på den högra tabellen hör hemma i ON om de vakanta raderna ska vara kvar.",
      },
      { t: "h", text: "Summan som räknas två gånger" },
      {
        t: "p",
        text: "Brf Exempellunden har tre obetalda fakturor, tillsammans 26 000 kr, och två obetalda avgiftsmånader. Kopplar du både faktura och avgift till föreningen innan du summerar paras varje faktura med varje avgift. Sex rader ger 52 000 kr i fakturasumma. Inget belopp är fel i tabellerna. Kopplingen har multiplicerat dem.",
      },
      {
        t: "table",
        caption: "Rätt väg: summera varje tabell för sig, koppla sedan summorna.",
        headers: ["Förening", "Obetalda fakturor", "Obetalda avgifter"],
        rows: [
          ["Brf Demogården", "5 500", "22 000"],
          ["Brf Exempellunden", "26 000", "96 500"],
          ["Brf Fiktivhöjden", "52 800", "183 000"],
          ["Brf Provhamnen", "11 200", "0"],
        ],
      },
      {
        t: "note",
        text: "Provhamnen har inga obetalda avgifter. En inre JOIN mot avgift skulle tappa föreningen. COALESCE(..., 0) visar noll, vilket är ett belopp. NULL skulle betyda att summan inte gick att räkna.",
      },
    ],
    sqlExerciseIds: ["sql-storre-an-snitt", "sql-utan-dubbel"],
    questionIds: ["q-sql-sub-1", "q-sql-sub-2", "q-sql-sub-3"],
  },
  {
    id: "sql-cte",
    trackId: "sql",
    level: "avancerad",
    title: "CTE: namnge ett mellanresultat",
    video: { sv: "videos/sql-10-cte.sv.mp4", en: "videos/sql-10-cte.en.mp4" },
    minutes: 8,
    lede: "WITH ger ett steg ett namn, så att nästa del av frågan kan läsa det utan att nästla parenteser.",
    blocks: [
      {
        t: "p",
        text: "En CTE, common table expression, är en subfråga som står först och har ett namn. Den finns bara medan frågan körs. I övningseditorn sparas inget. Nästa körning läser tabellerna på nytt.",
      },
      {
        t: "code",
        text: "WITH resultat AS (\n  SELECT forening_id, intakt - kostnad AS resultat\n  FROM manad\n)\nSELECT DISTINCT forening_id\nFROM resultat\nWHERE resultat < 0",
      },
      {
        t: "p",
        text: "Tabellen manad har intäkt och kostnad för januari till april, påhittade och i hela kronor. Brf Exempellunden har en månad på minus: mars, 48 000 minus 52 000. Brf Fiktivhöjden har också en, mars, 61 000 minus 70 000. De andra två föreningarna ligger på plus varje månad. DISTINCT gör att föreningen inte kommer en gång per dålig månad.",
      },
      {
        t: "p",
        text: "Samma CTE kan läsas två gånger. Först en rad per förening med obetalt fakturabelopp, sedan ett snitt av de raderna. Snittet av 26 000, 5 500, 52 800 och 11 200 är 23 875. Över det ligger Exempellunden och Fiktivhöjden. Utan CTE hade snittet behövt en subfråga som upprepade samma gruppering.",
      },
      {
        t: "ul",
        items: [
          "Döp CTE:n efter vad raden betyder: per, resultat, obetalt. Inte t1.",
          "Filtrera råa rader i CTE:n med WHERE. Filtrera det namngivna resultatet i yttre frågan.",
          "En CTE ändrar inte SUM. Den gör bara steget synligt.",
        ],
      },
      {
        t: "note",
        text: "Flera CTE:er skiljs med kommatecken: WITH a AS (...), b AS (...). b får läsa a. Ordningen är uppifrån och ner.",
      },
    ],
    sqlExerciseIds: ["sql-cte-minus", "sql-cte-over"],
    questionIds: ["q-sql-cte-1", "q-sql-cte-2", "q-sql-cte-3"],
  },
  {
    id: "sql-fonster",
    trackId: "sql",
    level: "avancerad",
    title: "Fönsterfunktioner",
    video: { sv: "videos/sql-11-window.sv.mp4", en: "videos/sql-11-window.en.mp4" },
    minutes: 9,
    lede: "Ett fönster räknar över flera rader och lämnar ändå kvar månadens egen rad.",
    blocks: [
      {
        t: "p",
        text: "GROUP BY svarar på en rad per förening. Styrelsen frågar ofta något annat: visa varje månad, och bredvid den hur året har gått hittills. Då ska raderna vara kvar. Fönsterfunktionen gör beräkningen i en extra kolumn.",
      },
      {
        t: "code",
        text: "SELECT manad,\n  intakt - kostnad AS resultat,\n  SUM(intakt - kostnad) OVER (ORDER BY manad) AS ackumulerat\nFROM manad\nWHERE forening_id = 1",
      },
      {
        t: "table",
        caption: "Brf Exempellunden, påhittade kronor.",
        headers: ["Månad", "Resultat", "Ackumulerat"],
        rows: [
          ["1", "7 000", "7 000"],
          ["2", "9 000", "16 000"],
          ["3", "−4 000", "12 000"],
          ["4", "4 500", "16 500"],
        ],
      },
      {
        t: "p",
        text: "OVER (ORDER BY manad) säger att summan växer i månadsordning. PARTITION BY forening_id skulle börja om för varje förening om frågan omfattade alla fyra. Utan partition och med alla föreningar i samma resultat skulle april i en förening läggas ovanpå en annan. Den här övningen filtrerar med WHERE forening_id = 1, så partitionen behövs inte.",
      },
      { t: "h", text: "LAG och radnummer" },
      {
        t: "p",
        text: "LAG(intakt) OVER (ORDER BY manad) hämtar föregående rad. Januari har ingen föregångare, så förändringen blir NULL. April minus mars är 48 500 minus 48 000, alltså 500. ROW_NUMBER() OVER (ORDER BY kostnad DESC) numrerar rader. Den ändrar inte sorteringen av det du ser om du inte också har ORDER BY ytterst. Fönstrets ORDER BY och frågans ORDER BY är två olika saker.",
      },
      {
        t: "note",
        text: "Fönstret läser raderna efter WHERE. Det filtrerar inte bort månader. Vill du bara se rader där det ackumulerade värdet är negativt får du lägga fönstret i en CTE och filtrera i yttre frågan. WHERE kan inte se aliaset ackumulerat.",
      },
    ],
    sqlExerciseIds: ["sql-lopande", "sql-lag"],
    questionIds: ["q-sql-win-1", "q-sql-win-2", "q-sql-win-3"],
  },
  {
    id: "sql-kvalitet",
    trackId: "sql",
    level: "avancerad",
    title: "Index, planer, vyer och datakvalitet",
    video: { sv: "videos/sql-12-data-quality.sv.mp4", en: "videos/sql-12-data-quality.en.mp4" },
    minutes: 8,
    lede: "Rätt svar beror på raderna. Index och vyer ändrar inte ett fel i underlaget.",
    blocks: [
      {
        t: "p",
        text: "När tabellen växer från arton fakturor till arton tusen tar samma SELECT längre tid. Ett index är en sorterad sökväg på en kolumn, till exempel faktura.status eller faktura.forening_id. Databasen kan då hoppa till obetalda rader i stället för att läsa hela tabellen. Resultatet ska vara detsamma med eller utan index. Blir siffran annorlunda är frågan fel, inte indexet.",
      },
      {
        t: "code",
        text: "CREATE INDEX idx_faktura_status ON faktura(status);\n\nEXPLAIN QUERY PLAN\nSELECT SUM(belopp) FROM faktura WHERE status = 'obetald';",
      },
      {
        t: "p",
        text: "EXPLAIN QUERY PLAN visar hur SQLite tänker läsa, inte svaret. Övningseditorn tar bara en SELECT eller WITH, så de två raderna ovan är läsexempel. CREATE och EXPLAIN stoppas med flit. Du ska kunna läsa en plan och veta att den inte är en avstämning.",
      },
      { t: "h", text: "Vyer" },
      {
        t: "p",
        text: "En vy är en namngiven SELECT. CREATE VIEW obetalt AS SELECT ... låter nästa fråga säga FROM obetalt. Vanliga vyer sparar inte raderna. De kör frågan igen. Då följer nya fakturor med. En materialiserad vy är en kopia och kan bli gammal. I den här appen skriver du SELECT varje gång. Vinsten med vyn i ett skarpt system är att alla använder samma definition av obetalt, inte var sin.",
      },
      { t: "h", text: "Kvalitet före rapport" },
      {
        t: "p",
        text: "Tabellen avstamning är byggd med två fel som är vanliga i utdrag. En bankrad saknar belopp. Brf Provhamnen har samma bankrad två gånger, 50 000 kr. Summerar du utan att se dem blir förening 2 osynlig i totalsumman, och förening 4 för stor. Kontrollen är två frågor: belopp IS NULL, och grupper med COUNT(*) > 1.",
      },
      {
        t: "ul",
        items: [
          "NULL är en saknad uppgift. 0 är ett belopp. Blanda dem inte i en avstämning.",
          "Dubbletter syns med GROUP BY och HAVING COUNT(*) > 1.",
          "Ett index gör sökningen snabbare. Det tar inte bort dubbletten.",
          "Stäm en summa mot källan, till exempel reskontran, innan du bygger nästa vy ovanpå.",
        ],
      },
      {
        t: "note",
        text: "Projekt namnet Fasadprov ligger två gånger på förening 3, en gång med budget 0 och utan utfall. Samma namn är inte samma rad. Ett id skiljer dem åt. Rapporten som grupperar bara på namn slår ihop dem.",
      },
    ],
    sqlExerciseIds: ["sql-saknas-belopp", "sql-dubblett"],
    questionIds: ["q-sql-kval-1", "q-sql-kval-2", "q-sql-kval-3"],
  },
];
