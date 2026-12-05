import type { CodeExercise, Lesson, Question } from "./types";
import { moreCodeExercises, moreProgrammingLessons, moreProgrammingQuestions } from "./programming-more";

export const codeExercises: CodeExercise[] = [
  {
    id: "code-manadsavgift",
    title: "Årsavgift per månad",
    prompt: "Skriv funktionen manadsavgift. Den får årsavgiften i kronor och ska returnera beloppet per månad.",
    fnName: "manadsavgift",
    starter: "function manadsavgift(arsavgift) {\n  const manad = arsavgift\n  return manad\n}",
    solution: "function manadsavgift(arsavgift) {\n  const manad = arsavgift / 12\n  return manad\n}",
    cases: [
      { label: "120 000 kr på ett år", args: [120000], expected: 10000 },
      { label: "18 600 kr på ett år", args: [18600], expected: 1550 },
    ],
    hint: "Dela med 12 och returnera resultatet. Spara gärna mellansteget i en variabel.",
  },
  {
    id: "code-momsbelopp",
    title: "Räkna ut momsen",
    prompt: "Skriv momsbelopp(netto, procent). Den ska returnera momsen i kronor, inte priset inklusive moms.",
    fnName: "momsbelopp",
    starter: "function momsbelopp(netto, procent) {\n  return netto\n}",
    solution: "function momsbelopp(netto, procent) {\n  return netto * procent / 100\n}",
    cases: [
      { label: "10 000 kr med 25 %", args: [10000, 25], expected: 2500 },
      { label: "8 000 kr med 6 %", args: [8000, 6], expected: 480 },
    ],
    hint: "Momsen är netto gånger procentsatsen, delat med 100.",
  },
  {
    id: "code-paminnelse",
    title: "När ska påminnelsen iväg?",
    prompt: "Skriv paminnelse(dagar). Returnera \"Påminnelse\" om dagen är mer än 10, annars \"Vänta\".",
    fnName: "paminnelse",
    starter: "function paminnelse(dagar) {\n  return \"Vänta\"\n}",
    solution: "function paminnelse(dagar) {\n  if (dagar > 10) {\n    return \"Påminnelse\"\n  }\n  return \"Vänta\"\n}",
    cases: [
      { label: "0 dagar", args: [0], expected: "Vänta" },
      { label: "10 dagar", args: [10], expected: "Vänta" },
      { label: "11 dagar", args: [11], expected: "Påminnelse" },
    ],
    hint: "Dag 10 ska fortfarande vänta. Villkoret är strikt större än 10.",
  },
  {
    id: "code-avgiftstyp",
    title: "Hög, mellan eller låg",
    prompt: "Skriv avgiftstyp(belopp). 50 000 kr eller mer är \"Hög\". 20 000 kr eller mer är \"Mellan\". Resten är \"Låg\".",
    fnName: "avgiftstyp",
    starter: "function avgiftstyp(belopp) {\n  return \"Låg\"\n}",
    solution: "function avgiftstyp(belopp) {\n  if (belopp >= 50000) {\n    return \"Hög\"\n  }\n  if (belopp >= 20000) {\n    return \"Mellan\"\n  }\n  return \"Låg\"\n}",
    cases: [
      { label: "61 000 kr", args: [61000], expected: "Hög" },
      { label: "22 000 kr", args: [22000], expected: "Mellan" },
      { label: "19 999 kr", args: [19999], expected: "Låg" },
    ],
    hint: "Testa det högsta gränsvärdet först. Annars fångar mellan-gränsen även de höga beloppen.",
  },
  {
    id: "code-summa",
    title: "Summera en lista",
    prompt: "Skriv summa(tal). Den får en lista med tal och ska returnera summan. En tom lista ska ge 0.",
    fnName: "summa",
    starter: "function summa(tal) {\n  return 0\n}",
    solution: "function summa(tal) {\n  let total = 0\n  for (const n of tal) {\n    total = total + n\n  }\n  return total\n}",
    cases: [
      { label: "100, 250 och 50", args: [[100, 250, 50]], expected: 400 },
      { label: "tom lista", args: [[]], expected: 0 },
    ],
    hint: "Börja på 0. Gå igenom listan med for...of och lägg till varje tal.",
  },
  {
    id: "code-rakna",
    title: "Räkna obetalda",
    prompt: "Skriv raknaObetalda(rader). Varje rad har ett fält status. Räkna hur många som är \"obetald\".",
    fnName: "raknaObetalda",
    starter: "function raknaObetalda(rader) {\n  return rader.length\n}",
    solution: "function raknaObetalda(rader) {\n  let antal = 0\n  for (const rad of rader) {\n    if (rad.status === \"obetald\") {\n      antal = antal + 1\n    }\n  }\n  return antal\n}",
    cases: [
      {
        label: "två obetalda av tre",
        args: [[{ status: "betald" }, { status: "obetald" }, { status: "obetald" }]],
        expected: 2,
      },
      { label: "inga rader", args: [[]], expected: 0 },
    ],
    hint: "Öka en räknare bara när rad.status är exakt obetald.",
  },
  {
    id: "code-filter",
    title: "Plocka ut de obetalda",
    prompt: "Skriv baraObetalda(rader). Returnera en ny lista med bara de rader vars status är \"obetald\".",
    fnName: "baraObetalda",
    starter: "function baraObetalda(rader) {\n  return []\n}",
    solution: "function baraObetalda(rader) {\n  const resultat = []\n  for (const rad of rader) {\n    if (rad.status === \"obetald\") {\n      resultat.push(rad)\n    }\n  }\n  return resultat\n}",
    cases: [
      {
        label: "en betald och en obetald",
        args: [
          [
            { id: 1, status: "betald" },
            { id: 2, status: "obetald" },
          ],
        ],
        expected: [{ id: 2, status: "obetald" }],
      },
      { label: "alla betalda", args: [[{ id: 3, status: "betald" }]], expected: [] },
    ],
    hint: "Skapa en tom lista. push lägger till en rad i den.",
  },
  {
    id: "code-namn",
    title: "En lista med bara namn",
    prompt: "Skriv namnLista(medlemmar). Varje medlem har ett fält namn. Returnera en lista med namnen, i samma ordning.",
    fnName: "namnLista",
    starter: "function namnLista(medlemmar) {\n  return medlemmar\n}",
    solution: "function namnLista(medlemmar) {\n  const namn = []\n  for (const medlem of medlemmar) {\n    namn.push(medlem.namn)\n  }\n  return namn\n}",
    cases: [
      {
        label: "Nora och Amir",
        args: [[{ namn: "Nora Exempel" }, { namn: "Amir Demoström" }]],
        expected: ["Nora Exempel", "Amir Demoström"],
      },
    ],
    hint: "Pusha medlem.namn, inte hela medlemsobjektet.",
  },
  {
    id: "code-snitt",
    title: "Snitt med skydd för tom lista",
    prompt: "Skriv snitt(tal). Returnera medelvärdet. Om listan är tom ska du returnera 0, inte dela med noll.",
    fnName: "snitt",
    starter: "function snitt(tal) {\n  return tal.length\n}",
    solution: "function snitt(tal) {\n  if (tal.length === 0) {\n    return 0\n  }\n  let total = 0\n  for (const n of tal) {\n    total = total + n\n  }\n  return total / tal.length\n}",
    cases: [
      { label: "62, 78, 45 och 91", args: [[62, 78, 45, 91]], expected: 69 },
      { label: "tom lista", args: [[]], expected: 0 },
    ],
    hint: "Avbryt med return 0 innan loopen om längden är 0. Annars blir det delning med noll.",
  },
  {
    id: "code-kvm",
    title: "Kostnad per kvadratmeter",
    prompt: "Skriv kostnadPerKvm(belopp, yta). Returnera beloppet delat med ytan. Om ytan är 0 ska du returnera 0.",
    fnName: "kostnadPerKvm",
    starter: "function kostnadPerKvm(belopp, yta) {\n  return belopp / yta\n}",
    solution: "function kostnadPerKvm(belopp, yta) {\n  if (yta === 0) {\n    return 0\n  }\n  return belopp / yta\n}",
    cases: [
      { label: "88 000 kr på 80 kvm", args: [88000, 80], expected: 1100 },
      { label: "yta 0", args: [1000, 0], expected: 0 },
    ],
    hint: "Kontrollera ytan först. Den ofärdiga koden kraschar när ytan är 0.",
  },
];

export const programmingQuestions: Question[] = [
  {
    id: "q-prog-var-1",
    prompt: "Vad är en variabel?",
    choices: [
      { id: "a", text: "Ett namn på ett värde du vill använda igen." },
      { id: "b", text: "En tabell i databasen." },
      { id: "c", text: "Ett konto i BAS-kontoplanen." },
      { id: "d", text: "En faktura som redan är betald." },
    ],
    correctId: "a",
    explanation: "const manad = arsavgift / 12 sparar resultatet under namnet manad. Du kan returnera det eller använda det i nästa rad.",
  },
  {
    id: "q-prog-var-2",
    prompt: "Vilken rad stämmer med JavaScript i de här övningarna?",
    choices: [
      { id: "a", text: "const moms = 2500" },
      { id: "b", text: "moms := 2500" },
      { id: "c", text: "SET moms TO 2500" },
      { id: "d", text: "konto 2611 = 2500" },
    ],
    correctId: "a",
    explanation: "const namn = värde skapar en variabel. Samma idé i Python skrivs utan const: moms = 2500.",
  },
  {
    id: "q-prog-var-3",
    prompt: "Varför liknar det här ett arbete i ekonomisystemet?",
    choices: [
      { id: "a", text: "Ett skript kan räkna om samma regel, till exempel årsavgift delat på tolv, utan att du gör det för hand varje gång." },
      { id: "b", text: "En variabel bokför sig själv i huvudboken." },
      { id: "c", text: "JavaScript ersätter verifikationen." },
      { id: "d", text: "Tal i kod behöver ingen kontroll." },
    ],
    correctId: "a",
    explanation: "Regeln är liten och upprepad. Då är den värd att skriva ned. Resultatet ska fortfarande stämmas av, precis som en formel i Excel.",
  },
  {
    id: "q-prog-if-1",
    prompt: "När körs raderna inuti if?",
    choices: [
      { id: "a", text: "Bara om villkoret är sant." },
      { id: "b", text: "Alltid, och villkoret är en kommentar." },
      { id: "c", text: "Bara om villkoret är ett kontonummer." },
      { id: "d", text: "En gång per kolumn i databasen." },
    ],
    correctId: "a",
    explanation: "if (dagar > 10) väljer väg. Är villkoret falskt hoppar programmet över det blocket.",
  },
  {
    id: "q-prog-if-2",
    prompt: "Vad betyder dagar > 10 när dagar är 10?",
    choices: [
      { id: "a", text: "Villkoret är falskt. 10 är inte mer än 10." },
      { id: "b", text: "Villkoret är sant, eftersom 10 ingår." },
      { id: "c", text: "Programmet stannar med ett fel." },
      { id: "d", text: "> betyder lika med." },
    ],
    correctId: "a",
    explanation: "> är strikt större än. Vill du att 10 också ska ingå skriver du >=.",
  },
  {
    id: "q-prog-if-3",
    prompt: "Du testar belopp >= 20000 före belopp >= 50000. Vad händer med 61 000 kr?",
    choices: [
      { id: "a", text: "Det fångas av det första villkoret och blir aldrig prövat mot 50 000." },
      { id: "b", text: "Båda villkoren returnerar var sitt svar." },
      { id: "c", text: "JavaScript väljer alltid det högsta gränsvärdet själv." },
      { id: "d", text: "Funktionen returnerar 61000." },
    ],
    correctId: "a",
    explanation: "Return avbryter funktionen. Därför testas den snävare, högre gränsen först. Annars blir även höga belopp klassade som mellan.",
  },
  {
    id: "q-prog-loop-1",
    prompt: "Vad gör en loop?",
    choices: [
      { id: "a", text: "Den upprepar ett stycke kod, till exempel en gång per rad i en lista." },
      { id: "b", text: "Den skapar en ny databas." },
      { id: "c", text: "Den sorterar konton i BAS-ordning." },
      { id: "d", text: "Den kan bara köras en gång." },
    ],
    correctId: "a",
    explanation: "for (const n of tal) går igenom varje tal. Samma mönster används när ett skript läser en export av fakturor rad för rad.",
  },
  {
    id: "q-prog-loop-2",
    prompt: "Varför börjar summan på 0?",
    choices: [
      { id: "a", text: "Då har du ett startvärde att lägga varje tal till. En tom lista förblir 0." },
      { id: "b", text: "0 betyder att listan är fel." },
      { id: "c", text: "JavaScript kräver att alla tal är 0." },
      { id: "d", text: "0 tar bort negativa tal." },
    ],
    correctId: "a",
    explanation: "let total = 0 är startläget. Varje varv lägger till nästa tal. Utan startvärde finns inget att addera till.",
  },
  {
    id: "q-prog-loop-3",
    prompt: "Vilken koppling till ekonomiarbetet stämmer?",
    choices: [
      { id: "a", text: "En loop kan summera eller räkna poster i en fil på samma sätt varje månad." },
      { id: "b", text: "En loop ersätter avstämningen mot huvudboken." },
      { id: "c", text: "Loopar fungerar bara på löner, inte på fakturor." },
      { id: "d", text: "En loop bokför moms automatiskt och rätt." },
    ],
    correctId: "a",
    explanation: "Upprepningen är poängen. Du beskriver regeln en gång. Att summan sedan stämmer mot reskontran är fortfarande ditt ansvar.",
  },
  {
    id: "q-prog-list-1",
    prompt: "Vad är en lista i de här övningarna?",
    choices: [
      { id: "a", text: "Flera värden i ordning, till exempel tre fakturarader." },
      { id: "b", text: "Ett enda tal." },
      { id: "c", text: "Ett BAS-konto." },
      { id: "d", text: "En verifikation som redan är låst." },
    ],
    correctId: "a",
    explanation: "En lista skrivs med hakparenteser: [100, 250, 50]. Den kan också innehålla objekt, alltså rader med fält som status och namn.",
  },
  {
    id: "q-prog-list-2",
    prompt: "Vad gör push?",
    choices: [
      { id: "a", text: "Den lägger till ett värde sist i listan." },
      { id: "b", text: "Den sorterar listan." },
      { id: "c", text: "Den tar bort alla obetalda rader." },
      { id: "d", text: "Den delar listan med 12." },
    ],
    correctId: "a",
    explanation: "resultat.push(rad) bygger en ny lista. Det är så ett filter samlar träffarna i stället för att bara räkna dem.",
  },
  {
    id: "q-prog-list-3",
    prompt: "Du vill ha namnen, inte hela medlemsraden. Vad ska du lägga i den nya listan?",
    choices: [
      { id: "a", text: "medlem.namn" },
      { id: "b", text: "medlem" },
      { id: "c", text: "medlemmar.length" },
      { id: "d", text: "\"namn\"" },
    ],
    correctId: "a",
    explanation: "Punkten hämtar ett fält. medlem är hela raden. medlem.namn är texten. \"namn\" inom citattecken är bara ordet namn, inte värdet.",
  },
  {
    id: "q-prog-fn-1",
    prompt: "Vad är en funktion?",
    choices: [
      { id: "a", text: "En namngiven bit kod som tar emot värden och lämnar tillbaka ett resultat." },
      { id: "b", text: "En rad i resultaträkningen." },
      { id: "c", text: "Ett annat ord för JOIN." },
      { id: "d", text: "En lista som inte kan ändras." },
    ],
    correctId: "a",
    explanation: "manadsavgift(120000) anropar funktionen med ett argument. return skickar tillbaka resultatet till den som anropade.",
  },
  {
    id: "q-prog-fn-2",
    prompt: "Varför returnera 0 när ytan är 0?",
    choices: [
      { id: "a", text: "Delning med noll är inte ett användbart svar. Ett tydligt nollvärde är lättare att upptäcka." },
      { id: "b", text: "Yta 0 betyder att beloppet ska dubblas." },
      { id: "c", text: "JavaScript förbjuder if-satser efter return." },
      { id: "d", text: "0 kvm är standardyta i BAS." },
    ],
    correctId: "a",
    explanation: "Ett vakant fält eller en felaktig export kan ha yta 0. Funktionen ska inte krascha. I en riktig rapport vill du dessutom se att underlaget var fel, inte gömma det.",
  },
  {
    id: "q-prog-fn-3",
    prompt: "Vad är den viktigaste kopplingen mellan en funktion och ett ekonomisystem?",
    choices: [
      { id: "a", text: "Regeln får ett namn och kan återanvändas, men utfallet måste kunna kontrolleras." },
      { id: "b", text: "Funktionen blir automatiskt en verifikation." },
      { id: "c", text: "Ett funktionsnamn måste vara ett kontonummer." },
      { id: "d", text: "Funktioner kan bara skrivas av en systemleverantör." },
    ],
    correctId: "a",
    explanation: "När du ber om en automatisering beskriver du just en funktion: vilka uppgifter som går in och vad som ska komma ut. Du ska kunna testa den med tal du redan kan.",
  },
];

export const programmingLessons: Lesson[] = [
  {
    id: "prog-variabler",
    trackId: "programmering",
    level: "nyborjare",
    title: "Variabler och enkla tal",
    minutes: 5,
    lede: "En variabel är ett namn på ett värde, så att du kan räkna i steg.",
    blocks: [
      {
        t: "p",
        text: "Övningarna är JavaScript, eftersom det kan köras direkt i telefonen. Idéerna är samma i Python. Du behöver inte bli utvecklare. Du behöver kunna läsa en liten regel och se var den hör hemma i ekonomiarbetet.",
      },
      { t: "h", text: "Samma idé, två språk" },
      {
        t: "table",
        headers: ["Idé", "JavaScript", "Python"],
        rows: [
          ["Variabel", "const manad = 10000", "manad = 10000"],
          ["Villkor", "if (dagar > 10) { }", "if dagar > 10:"],
          ["Loop", "for (const n of tal)", "for n in tal:"],
          ["Funktion", "function s(a) { return a }", "def s(a):"],
        ],
      },
      {
        t: "p",
        text: "const manad = arsavgift / 12 sparar delningen. return manad lämnar tillbaka värdet. Utan return får den som anropar inget resultat att testa.",
      },
      {
        t: "note",
        text: "I ett ekonomisystem är det här en beräkning som annars sitter i ett kalkylblad eller görs för hand: årsavgift delat på tolv, moms på ett netto. Skriptet gör samma sak om och om igen. Du stämmer fortfarande av.",
      },
    ],
    codeExerciseIds: ["code-manadsavgift", "code-momsbelopp"],
    questionIds: ["q-prog-var-1", "q-prog-var-2", "q-prog-var-3"],
  },
  {
    id: "prog-villkor",
    trackId: "programmering",
    level: "nyborjare",
    title: "Välj väg med if",
    minutes: 5,
    lede: "if är en regel: om det här är sant, gör det här.",
    blocks: [
      {
        t: "p",
        text: "Mycket av det som kallas automatisering är villkor. Om fakturan är obetald och förfallen med mer än tio dagar ska den med på en påminnelselista. Annars inte.",
      },
      { t: "code", text: "if (dagar > 10) {\n  return \"Påminnelse\"\n}\nreturn \"Vänta\"" },
      {
        t: "ul",
        items: [
          "> betyder större än. >= betyder större än eller lika med.",
          "=== betyder exakt lika med, till exempel status === \"obetald\".",
          "return avbryter. Det första sanna villkoret vinner om du återvänder där.",
        ],
      },
      {
        t: "p",
        text: "Testa därför den snävare gränsen först. Ett belopp på 61 000 kr är både minst 20 000 och minst 50 000. Hög-gränsen måste prövas innan mellan-gränsen.",
      },
      {
        t: "note",
        text: "När du beställer en automatisering av en kollega eller en konsult är if-satsen kravet: exakt vilket gränsvärde, och vad som ska hända på gränsen.",
      },
    ],
    codeExerciseIds: ["code-paminnelse", "code-avgiftstyp"],
    questionIds: ["q-prog-if-1", "q-prog-if-2", "q-prog-if-3"],
  },
  {
    id: "prog-loopar",
    trackId: "programmering",
    level: "nyborjare",
    title: "Loopar: en gång per rad",
    minutes: 6,
    lede: "En loop går igenom en lista så att du slipper skriva samma rad hundra gånger.",
    blocks: [
      {
        t: "p",
        text: "En export från reskontran är en lista av rader. En loop läser en rad, gör något, och går vidare. Det är så ett skript summerar en fil eller räknar hur många som är obetalda.",
      },
      { t: "code", text: "let total = 0\nfor (const n of tal) {\n  total = total + n\n}\nreturn total" },
      {
        t: "p",
        text: "let betyder att värdet får ändras. const skulle inte gå att räkna upp. Starta på 0, annars finns inget att addera till. En tom lista ger då 0, vilket är rätt summa.",
      },
      {
        t: "p",
        text: "Inuti loopen kan ett if välja vilka rader som räknas. Samma två byggstenar, loop och villkor, räcker för många månadsrutiner: räkna, summera, flagga.",
      },
      {
        t: "note",
        text: "En loop som aldrig tar slut fryser fliken. Övningarna körs med en tidsgräns. Om koden avbryts, titta efter ett villkor som alltid är sant.",
      },
    ],
    codeExerciseIds: ["code-summa", "code-rakna"],
    questionIds: ["q-prog-loop-1", "q-prog-loop-2", "q-prog-loop-3"],
  },
  {
    id: "prog-listor",
    trackId: "programmering",
    level: "nyborjare",
    title: "Listor och fält",
    minutes: 6,
    lede: "En lista samlar flera värden. Ett objekt samlar fält på en rad.",
    blocks: [
      {
        t: "p",
        text: "Tal-listan [100, 250, 50] är enklast. En fakturarad är ett objekt: { id: 2, status: \"obetald\" }. En export är en lista av sådana objekt.",
      },
      {
        t: "p",
        text: "rad.status hämtar fältet status. resultat.push(rad) lägger raden sist i en ny lista. Så bygger du en träfflista i stället för att bara räkna.",
      },
      { t: "code", text: "const resultat = []\nfor (const rad of rader) {\n  if (rad.status === \"obetald\") {\n    resultat.push(rad)\n  }\n}" },
      {
        t: "p",
        text: "Vill du bara ha namnen pushar du medlem.namn, inte hela medlem. Ordningen följer listan du går igenom, om du inte sorterar.",
      },
      {
        t: "note",
        text: "I Excel är filtret samma idé: behåll rader där kolumnen Status är Obetald. I SQL är det WHERE. Listan är bara ett annat sätt att hålla raderna.",
      },
    ],
    codeExerciseIds: ["code-filter", "code-namn"],
    questionIds: ["q-prog-list-1", "q-prog-list-2", "q-prog-list-3"],
  },
  {
    id: "prog-funktioner",
    trackId: "programmering",
    level: "nyborjare",
    title: "Funktioner du kan testa",
    minutes: 6,
    lede: "En funktion har ett namn, tar emot värden och lämnar tillbaka ett svar.",
    blocks: [
      {
        t: "p",
        text: "Hittills har varje övning redan varit en funktion. Nu är det själva poängen. Namnet beskriver vad den gör. Argumenten är det som varierar. return är kontraktet: det här får den som anropar tillbaka.",
      },
      { t: "code", text: "function kostnadPerKvm(belopp, yta) {\n  if (yta === 0) {\n    return 0\n  }\n  return belopp / yta\n}" },
      {
        t: "p",
        text: "Skyddet mot noll är en del av kontraktet. Utan det stannar körningen när underlaget är trasigt. Med det får du 0, och kan se att ytan saknades. I en skarp rapport är nästa steg att flagga raden, inte att hitta på en yta.",
      },
      {
        t: "p",
        text: "När du ber någon automatisera en rutin, beskriv den som en funktion. Vad går in? Vad ska komma ut? Vilka undantag finns? Hur testar vi med tre rader där du redan vet svaret? Kan du inte testa den, kan du inte lita på den i bokslutet.",
      },
    ],
    codeExerciseIds: ["code-snitt", "code-kvm"],
    questionIds: ["q-prog-fn-1", "q-prog-fn-2", "q-prog-fn-3"],
  },
  ...moreProgrammingLessons,
];

codeExercises.push(...moreCodeExercises);
programmingQuestions.push(...moreProgrammingQuestions);
