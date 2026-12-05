import type { CodeExercise, Lesson, Question } from "./types";

export const moreCodeExercises: CodeExercise[] = [
  {
    id: "code-faktura",
    title: "Ett objekt för fakturan",
    prompt:
      "Skriv obetaldFaktura(leverantor, belopp). Returnera ett objekt med fälten leverantor, belopp och status. status ska vara \"obetald\".",
    fnName: "obetaldFaktura",
    starter: "function obetaldFaktura(leverantor, belopp) {\n  return { leverantor, belopp }\n}",
    solution:
      "function obetaldFaktura(leverantor, belopp) {\n  return { leverantor, belopp, status: \"obetald\" }\n}",
    cases: [
      {
        label: "Exempel El, 12 500 kr",
        args: ["Exempel El AB", 12500],
        expected: { leverantor: "Exempel El AB", belopp: 12500, status: "obetald" },
      },
    ],
    hint: "Lägg status: \"obetald\" i samma objekt. Returnera objektet, inte bara beloppet.",
  },
  {
    id: "code-saldo",
    title: "Saldo på ett konto",
    prompt:
      "Skriv saldoPaKonto(rader, konto). Varje rad har konto, sida (\"debet\" eller \"kredit\") och belopp. Debet ökar saldot, kredit minskar det. Räkna bara raderna för det konto som skickas in.",
    fnName: "saldoPaKonto",
    starter:
      "function saldoPaKonto(rader, konto) {\n  let summa = 0\n  for (const rad of rader) {\n    if (rad.sida === \"debet\") summa = summa + rad.belopp\n  }\n  return summa\n}",
    solution:
      "function saldoPaKonto(rader, konto) {\n  let summa = 0\n  for (const rad of rader) {\n    if (rad.konto !== konto) continue\n    if (rad.sida === \"debet\") summa = summa + rad.belopp\n    else summa = summa - rad.belopp\n  }\n  return summa\n}",
    cases: [
      {
        label: "1930 efter in och ut",
        args: [
          [
            { konto: "1930", sida: "debet", belopp: 10000 },
            { konto: "1930", sida: "kredit", belopp: 2500 },
            { konto: "2440", sida: "kredit", belopp: 2500 },
          ],
          "1930",
        ],
        expected: 7500,
      },
      {
        label: "inget på kontot",
        args: [[{ konto: "2440", sida: "kredit", belopp: 100 }], "1930"],
        expected: 0,
      },
    ],
    hint: "Hoppa över rad.konto som inte är det efterfrågade. Kredit ska dras av, inte ignoreras.",
  },
  {
    id: "code-obetalt-belopp",
    title: "Obetalt med filter och reduce",
    prompt:
      "Skriv obetaltBelopp(rader). Varje rad har status och belopp. Returnera summan av belopp där status är \"obetald\". En tom lista ska ge 0.",
    fnName: "obetaltBelopp",
    starter: "function obetaltBelopp(rader) {\n  return rader.reduce((summa, rad) => summa + rad.belopp, 0)\n}",
    solution:
      "function obetaltBelopp(rader) {\n  return rader\n    .filter((rad) => rad.status === \"obetald\")\n    .reduce((summa, rad) => summa + rad.belopp, 0)\n}",
    cases: [
      {
        label: "100 obetald och 40 betald",
        args: [[{ status: "obetald", belopp: 100 }, { status: "betald", belopp: 40 }]],
        expected: 100,
      },
      { label: "tom lista", args: [[]], expected: 0 },
    ],
    hint: "filter först, reduce sedan. Ge reduce ett startvärde 0 så att tom lista inte kraschar.",
  },
  {
    id: "code-stora",
    title: "Namn på de stora",
    prompt:
      "Skriv storaLeverantorer(rader, grans). Returnera en lista med leverantor för rader vars belopp är minst grans, i samma ordning som de kom.",
    fnName: "storaLeverantorer",
    starter: "function storaLeverantorer(rader, grans) {\n  return rader.map((rad) => rad.leverantor)\n}",
    solution:
      "function storaLeverantorer(rader, grans) {\n  return rader.filter((rad) => rad.belopp >= grans).map((rad) => rad.leverantor)\n}",
    cases: [
      {
        label: "minst 10 000",
        args: [
          [
            { leverantor: "Exempel El AB", belopp: 12500 },
            { leverantor: "Fiktiv VVS", belopp: 4500 },
            { leverantor: "Exempel El AB", belopp: 15000 },
          ],
          10000,
        ],
        expected: ["Exempel El AB", "Exempel El AB"],
      },
    ],
    hint: "filter behåller raderna. map plockar ut leverantor ur dem som är kvar.",
  },
  {
    id: "code-kontorad",
    title: "Konto och namn på en rad",
    prompt:
      "Skriv kontorad(konto, namn). Returnera kontonumret, ett mellanslag och namnet utan blanksteg i början eller slutet. \"  Företagskonto  \" ska bli \"Företagskonto\".",
    fnName: "kontorad",
    starter: "function kontorad(konto, namn) {\n  return konto\n}",
    solution: "function kontorad(konto, namn) {\n  return konto + \" \" + namn.trim()\n}",
    cases: [
      { label: "1930 med mellanslag", args: ["1930", "  Företagskonto  "], expected: "1930 Företagskonto" },
      { label: "redan trimmat", args: ["2440", "Leverantörsskulder"], expected: "2440 Leverantörsskulder" },
    ],
    hint: "trim tar blanksteg i ändarna. Plus slår ihop texter.",
  },
  {
    id: "code-dagar",
    title: "Dagar efter förfallo",
    prompt:
      "Skriv dagarForsenade(forfallo, idag). Båda är text på formen ÅÅÅÅ-MM-DD. Returnera hur många hela dagar idag ligger efter förfallodagen. Samma dag och datum i framtiden ska ge 0.",
    fnName: "dagarForsenade",
    starter: "function dagarForsenade(forfallo, idag) {\n  return 0\n}",
    solution:
      "function dagarForsenade(forfallo, idag) {\n  const till = (iso) => {\n    const [ar, manad, dag] = iso.split(\"-\").map(Number)\n    return Date.UTC(ar, manad - 1, dag)\n  }\n  const diff = Math.round((till(idag) - till(forfallo)) / 86400000)\n  if (diff < 0) return 0\n  return diff\n}",
    cases: [
      { label: "1 mars till 11 mars", args: ["2026-03-01", "2026-03-11"], expected: 10 },
      { label: "samma dag", args: ["2026-03-11", "2026-03-11"], expected: 0 },
      { label: "ännu inte förfallen", args: ["2026-04-01", "2026-03-20"], expected: 0 },
    ],
    hint: "Dela datumet på bindestreck. Date.UTC räknar dygn utan att tidszonen flyttar dagen. Negativ skillnad ska bli 0.",
  },
  {
    id: "code-kvm-saker",
    title: "Kr per kvm, eller null",
    prompt:
      "Skriv krPerKvm(belopp, yta). Returnera beloppet delat med ytan. Om ytan inte är ett tal större än 0 ska du returnera null, inte Infinity och inte ett påhittat tal.",
    fnName: "krPerKvm",
    starter: "function krPerKvm(belopp, yta) {\n  return belopp / yta\n}",
    solution:
      "function krPerKvm(belopp, yta) {\n  if (typeof yta !== \"number\" || yta <= 0) return null\n  return belopp / yta\n}",
    cases: [
      { label: "80 000 kr på 80 kvm", args: [80000, 80], expected: 1000 },
      { label: "yta 0", args: [80000, 0], expected: null },
      { label: "yta saknas", args: [80000, null], expected: null },
    ],
    hint: "Kontrollera typ och att ytan är större än 0 innan du delar. null är ett medvetet saknat svar.",
  },
  {
    id: "code-las-belopp",
    title: "Läs ett belopp ur text",
    prompt:
      "Skriv lasBelopp(text). Texten kan innehålla mellanslag, till exempel \"12 500\". Ta bort mellanslagen och returnera talet om hela resten är siffror. Annars null. Tom text ska ge null.",
    fnName: "lasBelopp",
    starter: "function lasBelopp(text) {\n  return Number(text)\n}",
    solution:
      "function lasBelopp(text) {\n  const rensad = String(text).replaceAll(\" \", \"\")\n  if (!/^[0-9]+$/.test(rensad)) return null\n  return Number(rensad)\n}",
    cases: [
      { label: "12 500", args: ["12 500"], expected: 12500 },
      { label: "abc", args: ["abc"], expected: null },
      { label: "tomt", args: ["  "], expected: null },
    ],
    hint: "replaceAll tar bort mellanslag. Testa att det bara är siffror kvar innan Number. Number(\"abc\") blir inte null.",
  },
  {
    id: "code-senare",
    title: "Summera via ett löfte",
    prompt:
      "Skriv summeraSenare(tal). Den ska returnera ett löfte som blir summan av talen. En tom lista ska bli 0. Funktionen får vara async.",
    fnName: "summeraSenare",
    starter: "function summeraSenare(tal) {\n  return tal.length\n}",
    solution:
      "function summeraSenare(tal) {\n  const summa = tal.reduce((ack, n) => ack + n, 0)\n  return Promise.resolve(summa)\n}",
    cases: [
      { label: "100, 250 och 50", args: [[100, 250, 50]], expected: 400 },
      { label: "tom lista", args: [[]], expected: 0 },
    ],
    hint: "Promise.resolve(summa) är ett färdigt löfte. reduce behöver startvärdet 0.",
  },
  {
    id: "code-antal-fel",
    title: "Räkna fall som inte stämde",
    prompt:
      "Skriv antalFel(fall). Varje fall har faktiskt och vantat. Returnera hur många fall som inte är strikt lika. En tom lista ska ge 0.",
    fnName: "antalFel",
    starter: "function antalFel(fall) {\n  return 0\n}",
    solution:
      "function antalFel(fall) {\n  return fall.filter((rad) => rad.faktiskt !== rad.vantat).length\n}",
    cases: [
      {
        label: "ett fel av två",
        args: [[{ faktiskt: 2500, vantat: 2500 }, { faktiskt: 3125, vantat: 2500 }]],
        expected: 1,
      },
      { label: "inga fall", args: [[]], expected: 0 },
    ],
    hint: "filter behåller olikheterna. length är antalet. Jämför med !==.",
  },
  {
    id: "code-resultat",
    title: "Intäkt, kostnad, resultat",
    prompt:
      "Skriv resultatPerTyp(rader). Varje rad har typ, \"intakt\" eller \"kostnad\", och belopp. Returnera ett objekt med intakter, kostnader och resultat. resultat är intäkter minus kostnader.",
    fnName: "resultatPerTyp",
    starter: "function resultatPerTyp(rader) {\n  return { intakter: 0, kostnader: 0, resultat: 0 }\n}",
    solution:
      "function resultatPerTyp(rader) {\n  const intakter = rader.filter((rad) => rad.typ === \"intakt\").reduce((summa, rad) => summa + rad.belopp, 0)\n  const kostnader = rader.filter((rad) => rad.typ === \"kostnad\").reduce((summa, rad) => summa + rad.belopp, 0)\n  return { intakter, kostnader, resultat: intakter - kostnader }\n}",
    cases: [
      {
        label: "200 000 minus 120 000",
        args: [[
          { typ: "intakt", belopp: 200000 },
          { typ: "kostnad", belopp: 108000 },
          { typ: "kostnad", belopp: 12000 },
        ]],
        expected: { intakter: 200000, kostnader: 120000, resultat: 80000 },
      },
      { label: "inga rader", args: [[]], expected: { intakter: 0, kostnader: 0, resultat: 0 } },
    ],
    hint: "Summera varje typ för sig. Resultatet är skillnaden, inte summan av allt.",
  },
  {
    id: "code-per-kvm",
    title: "Avgift per kvm i en lista",
    prompt:
      "Skriv avgiftPerKvm(rader). Varje rad har namn, avgift och yta. Returnera en ny lista med namn och perKvm. perKvm är avgiften delad med ytan, avrundad till heltal. Om ytan är 0 ska perKvm vara null.",
    fnName: "avgiftPerKvm",
    starter: "function avgiftPerKvm(rader) {\n  return rader\n}",
    solution:
      "function avgiftPerKvm(rader) {\n  return rader.map((rad) => ({\n    namn: rad.namn,\n    perKvm: rad.yta === 0 ? null : Math.round(rad.avgift / rad.yta),\n  }))\n}",
    cases: [
      {
        label: "två föreningar",
        args: [[
          { namn: "Brf Exempellunden", avgift: 620000, yta: 1000 },
          { namn: "Brf Provhamnen", avgift: 500000, yta: 0 },
        ]],
        expected: [
          { namn: "Brf Exempellunden", perKvm: 620 },
          { namn: "Brf Provhamnen", perKvm: null },
        ],
      },
    ],
    hint: "map bygger en ny lista. Math.round avrundar. Dela inte när ytan är 0.",
  },
];

export const moreProgrammingQuestions: Question[] = [
  {
    id: "q-prog-obj-1",
    prompt: "Vad är ett objekt i den här kursen?",
    choices: [
      { id: "a", text: "En post med namngivna fält, till exempel leverantor, belopp och status på samma faktura." },
      { id: "b", text: "En lista där plats 0 alltid är namnet och plats 1 alltid är beloppet, utan fältnamn." },
      { id: "c", text: "Ett BAS-konto." },
      { id: "d", text: "En funktion som inte returnerar något." },
    ],
    correctId: "a",
    explanation: "Fältnamnet gör raden läsbar. rad.belopp är tydligare än rad[1] när nästa person ska granska koden.",
  },
  {
    id: "q-prog-obj-2",
    prompt: "Du skriver saldo = saldo + rad för varje rad. Vad blir fel om rad är ett objekt?",
    choices: [
      { id: "a", text: "Du lägger ihop objektet, inte talet i rad.belopp. Saldot blir inte ett belopp." },
      { id: "b", text: "Objektet omvandlas alltid till sitt belopp." },
      { id: "c", text: "JavaScript vägrar att skapa objekt, så raden finns inte." },
      { id: "d", text: "Bara fältet status räknas." },
    ],
    correctId: "a",
    explanation: "Välj fältet du menar. Hela fakturan är inte ett tal, även om ett av fälten är det.",
  },
  {
    id: "q-prog-obj-3",
    prompt: "Varför returnera ett nytt objekt i stället för att ändra raden som kom in?",
    choices: [
      { id: "a", text: "Den som anropade funktionen har kvar sitt underlag och kan jämföra före och efter." },
      { id: "b", text: "Objekt får inte läsas, bara skrivas över." },
      { id: "c", text: "Ett nytt objekt kan inte innehålla tal." },
      { id: "d", text: "Det gör att funktionen inte behöver testas." },
    ],
    correctId: "a",
    explanation: "Underlaget är källan. En funktion som ändrar det på plats gör det svårt att se vad som var utdraget och vad som var beräkningen.",
  },
  {
    id: "q-prog-arr-1",
    prompt: "Vad gör filter?",
    choices: [
      { id: "a", text: "Bygger en ny lista med de element där villkoret är sant. Den gamla listan ligger kvar." },
      { id: "b", text: "Tar bort elementen ur ursprungslistan." },
      { id: "c", text: "Summerar belopp." },
      { id: "d", text: "Sorterar fallande." },
    ],
    correctId: "a",
    explanation: "filter är ett urval. reduce är en ihopvikning till ett värde. map är en omvandling av varje element.",
  },
  {
    id: "q-prog-arr-2",
    prompt: "Varför ska reduce få ett startvärde, till exempel 0?",
    choices: [
      { id: "a", text: "En tom lista har inget första element att börja på. Utan startvärde kastar reduce då." },
      { id: "b", text: "Startvärdet gör att betalda rader också summeras." },
      { id: "c", text: "0 betyder att funktionen är klar och inte behöver läsa listan." },
      { id: "d", text: "Det byter ut alla belopp mot noll." },
    ],
    correctId: "a",
    explanation: "Startvärdet är summan innan första raden. För en tom reskontra är det också det enda svaret: 0.",
  },
  {
    id: "q-prog-arr-3",
    prompt: "I Python skriver man ofta en listkomprehension i stället för filter och map. Vad är det som är gemensamt?",
    choices: [
      { id: "a", text: "Båda bygger en ny följd ur en gammal, utan att kursen här kräver att du kör Python." },
      { id: "b", text: "Python och JavaScript har samma stavning, så koden kan klistras rakt av." },
      { id: "c", text: "Listkomprehensionen ändrar källistan på plats." },
      { id: "d", text: "Python kan inte filtrera tal." },
    ],
    correctId: "a",
    explanation: "Idén är densamma: beskriv urvalet och vad varje rad ska bli. Övningarna körs i JavaScript eftersom det är det webbläsaren kör här.",
  },
  {
    id: "q-prog-txt-1",
    prompt: "Vad gör trim på en text?",
    choices: [
      { id: "a", text: "Tar bort blanksteg i början och slutet, inte mitt i texten." },
      { id: "b", text: "Tar bort alla mellanslag, även mellan ord." },
      { id: "c", text: "Gör om texten till ett tal." },
      { id: "d", text: "Kastar fel om texten innehåller å, ä eller ö." },
    ],
    correctId: "a",
    explanation: "\"  Företagskonto  \" blir \"Företagskonto\". Mellanslaget i ett belopp som \"12 500\" sitter inte i kanten och påverkas inte av trim.",
  },
  {
    id: "q-prog-txt-2",
    prompt: "Varför är new Date(\"2026-03-05\") ett dåligt sätt att räkna förfallodagar i den här kursen?",
    choices: [
      { id: "a", text: "Tolkningen beror på tidszon. Ett datum utan klockslag kan hamna på fel dygn." },
      { id: "b", text: "JavaScript kan inte läsa årtal efter 2020." },
      { id: "c", text: "Datum måste alltid vara talet 20260305." },
      { id: "d", text: "Det fungerar bara i Excel." },
    ],
    correctId: "a",
    explanation: "Dela texten på bindestreck och räkna dygn med Date.UTC, eller jämför delarna. Då flyttar inte tidszonen dagen.",
  },
  {
    id: "q-prog-txt-3",
    prompt: "Number(\"12 500\") i JavaScript. Vad blir det?",
    choices: [
      { id: "a", text: "NaN, alltså inte ett tal, eftersom mellanslaget inte ingår i det vanliga talformatet." },
      { id: "b", text: "12500." },
      { id: "c", text: "12." },
      { id: "d", text: "Texten \"12 500\" oförändrad." },
    ],
    correctId: "a",
    explanation: "Ta bort mellanslagen först, och kontrollera att resten är siffror. Annars ser ett misslyckat läsande ut som ett belopp som inte går att summera.",
  },
  {
    id: "q-prog-fel-1",
    prompt: "Vad händer i JavaScript om du delar 80 000 med ytan 0 och inte kontrollerar först?",
    choices: [
      { id: "a", text: "Du får Infinity, inte ett fel som stoppar funktionen." },
      { id: "b", text: "Du får alltid null." },
      { id: "c", text: "Du får 0." },
      { id: "d", text: "Funktionen väntar tills ytan blir större än noll." },
    ],
    correctId: "a",
    explanation: "Infinity kan smita in i en summa och förstöra rapporten utan att programmet kraschar. Returnera null, eller kasta ett fel du fångar, när ytan saknas.",
  },
  {
    id: "q-prog-fel-2",
    prompt: "När är det rimligt att kasta ett fel i stället för att returnera null?",
    choices: [
      { id: "a", text: "När anroparen måste stanna, till exempel om kontonumret är tomt och bokningen inte får skrivas." },
      { id: "b", text: "Aldrig. null är alltid tydligare för den som läser en lång lista." },
      { id: "c", text: "Bara när beloppet är större än 100 kr." },
      { id: "d", text: "När du vill att felet ska räknas som 0 i summan." },
    ],
    correctId: "a",
    explanation: "null i en lista betyder att just den raden saknar ett värde och de andra kan summeras. Ett kast betyder att hela steget är ogiltigt och inte ska gå vidare tyst.",
  },
  {
    id: "q-prog-fel-3",
    prompt: "try och catch. Vad fångar catch?",
    choices: [
      { id: "a", text: "Ett fel som kastats i try-blocket, så att du kan visa det eller gå vidare med flit." },
      { id: "b", text: "Bara felstavade kontonamn i BAS-kontoplanen." },
      { id: "c", text: "Alla framtida fel i andra filer." },
      { id: "d", text: "Inget. catch döljer felet så att det inte längre finns." },
    ],
    correctId: "a",
    explanation: "catch tar emot felet du väntade dig. Att svälja det utan att visa raden gör buggen osynlig. Logga vad som inte gick att läsa.",
  },
  {
    id: "q-prog-asy-1",
    prompt: "Vad är ett löfte, ett Promise, i den här kursen?",
    choices: [
      { id: "a", text: "Ett värde som kan komma senare. Du väntar med await, eller tar emot det med then." },
      { id: "b", text: "Ett annat ord för en lista." },
      { id: "c", text: "En bokföringsorder som redan är attesterad." },
      { id: "d", text: "Ett tal som alltid är färdigt i samma ögonblick som raden körs." },
    ],
    correctId: "a",
    explanation: "Funktionen kan returnera löftet direkt. Den som anropar måste vänta innan den läser summan. Annars summerar den själva löftet, inte talet.",
  },
  {
    id: "q-prog-asy-2",
    prompt: "Du glömmer await och lägger löftet i en summa. Vad är det typiska felet?",
    choices: [
      { id: "a", text: "Summan blir inte talet. Du har lagt ihop ett objekt som ännu inte är klart." },
      { id: "b", text: "JavaScript väntar automatiskt i alla funktioner." },
      { id: "c", text: "Löftet blir alltid 0." },
      { id: "d", text: "await behövs bara i Python." },
    ],
    correctId: "a",
    explanation: "async och await hör ihop. Utan await fortsätter koden med löftet som värde. Det syns sällan förrän rapporten visar något som inte är kronor.",
  },
  {
    id: "q-prog-asy-3",
    prompt: "En hämtning till ett ekonomisystem kan misslyckas. Vad bör funktionen göra då?",
    choices: [
      { id: "a", text: "Låta felet synas, så att nästa steg inte bokför ett tomt svar som om det vore noll." },
      { id: "b", text: "Returnera 0, eftersom en misslyckad hämtning betyder att inget är obetalt." },
      { id: "c", text: "Vänta utan gräns tills servern svarar." },
      { id: "d", text: "Köra samma bokning en gång till för säkerhets skull, utan att veta om den första gick fram." },
    ],
    correctId: "a",
    explanation: "Nätfel och en riktig nolla är olika saker. Visa felet. Upprepa en betalning eller en verifikation bara när du vet att den första inte skrevs.",
  },
  {
    id: "q-prog-test-1",
    prompt: "Vad är ett testfall i de här övningarna?",
    choices: [
      { id: "a", text: "Ett känt indata och det svar du redan räknat ut, som koden ska träffa." },
      { id: "b", text: "En kommentar som beskriver att funktionen nog är rätt." },
      { id: "c", text: "Samma sak som att köra funktionen en gång på hela årets fil." },
      { id: "d", text: "Ett test som bara får innehålla tomma listor." },
    ],
    correctId: "a",
    explanation: "Ett litet fall med känt facit fångar fel innan funktionen rör en riktig reskontra. Tom lista och noll är också fall, inte bara de vanliga talen.",
  },
  {
    id: "q-prog-test-2",
    prompt: "Startkoden i en övning returnerar 0 för antalFel, och ett fall har fel belopp. Varför räcker inte det?",
    choices: [
      { id: "a", text: "0 säger att inget fall misslyckades, även när ett faktiskt värde skiljer sig från det väntade." },
      { id: "b", text: "0 är alltid rätt svar när listan har poster." },
      { id: "c", text: "Testet jämför bara längden på funktionens namn." },
      { id: "d", text: "Ett felaktigt fall ska inte ingå i ett test." },
    ],
    correctId: "a",
    explanation: "Testet är till för att säga emot. En funktion som alltid säger att allt stämde är grön och ändå oanvändbar.",
  },
  {
    id: "q-prog-test-3",
    prompt: "Vilket extra fall är mest värt att ha med när du summerar belopp?",
    choices: [
      { id: "a", text: "En tom lista, och en lista där en rad inte ska räknas, till exempel en betald faktura." },
      { id: "b", text: "Bara det största beloppet du kan komma på." },
      { id: "c", text: "Ett fall utan förväntat svar, så att testet inte kan få fel." },
      { id: "d", text: "Samma fall tio gånger." },
    ],
    correctId: "a",
    explanation: "Kanterna är där summor brukar gå sönder: inga rader, noll, och rader som filtret ska hoppa över.",
  },
  {
    id: "q-prog-data-1",
    prompt: "Du får rader med typ intakt eller kostnad. Hur får du resultatet?",
    choices: [
      { id: "a", text: "Summera intäkterna, summera kostnaderna, och ta skillnaden." },
      { id: "b", text: "Lägg ihop alla belopp oavsett typ." },
      { id: "c", text: "Ta första radens belopp." },
      { id: "d", text: "Dela antalet rader med två." },
    ],
    correctId: "a",
    explanation: "Typen avgör tecknet. En kostnad är inte en intäkt bara för att den ligger i samma lista.",
  },
  {
    id: "q-prog-data-2",
    prompt: "Avgift 620 000 kr och yta 0. Vad ska per kvm bli i övningen?",
    choices: [
      { id: "a", text: "null. Division med noll ska inte bli ett tal i rapporten." },
      { id: "b", text: "0, eftersom föreningen då inte har någon avgift." },
      { id: "c", text: "620 000, alltså hela avgiften." },
      { id: "d", text: "1." },
    ],
    correctId: "a",
    explanation: "Ytan saknas eller är noll. null syns i nästa steg. 0 skulle se ut som en förening utan avgift.",
  },
  {
    id: "q-prog-data-3",
    prompt: "Varför bygga en ny lista med map i stället för att skriva ut talen med console.log och inte returnera något?",
    choices: [
      { id: "a", text: "Returvärdet kan testas och skickas vidare. En utskrift är bara text i loggen." },
      { id: "b", text: "console.log sparar raderna i databasen." },
      { id: "c", text: "map kan bara returnera text, inte objekt." },
      { id: "d", text: "En funktion utan return är lättare att stämma av mot reskontran." },
    ],
    correctId: "a",
    explanation: "Nästa funktion kan ta listan och räkna vidare. En logg kan du läsa, men du kan inte summera den utan att tolka texten igen.",
  },
];

export const moreProgrammingLessons: Lesson[] = [
  {
    id: "prog-objekt",
    trackId: "programmering",
    level: "mellan",
    title: "Objekt: en rad med fält",
    minutes: 8,
    lede: "En faktura är inte tre lösa variabler. Den är en post där fälten hör ihop.",
    blocks: [
      {
        t: "p",
        text: "En lista av tal räcker när allt är kronor av samma sort. En faktura har leverantör, belopp och status på samma gång. Tar du isär dem i tre listor kan rad två i den ena höra till rad tre i den andra. Ett objekt håller ihop fälten.",
      },
      {
        t: "code",
        text: "const faktura = {\n  leverantor: \"Exempel El AB\",\n  belopp: 12500,\n  status: \"obetald\",\n}\n\nfaktura.belopp",
      },
      {
        t: "p",
        text: "Punkt slår upp fältet. faktura.belopp är talet 12500. faktura.status är texten obetald. Skriver du bara faktura i en summa får du inte talet. Du får hela posten, och summan blir oanvändbar.",
      },
      {
        t: "p",
        text: "Saldo på ett konto är debet minus kredit, men bara för det kontot. En rad med konto 2440 får inte påverka 1930. I funktionen testar du rad.konto innan du rör summan. Kredit dras av. Debet läggs till. Det är samma riktning som i redovisningen för ett tillgångskonto: debet ökar.",
      },
      {
        t: "note",
        text: "Returnera ett nytt objekt när du lägger till ett fält. Ändra inte fakturan som kom in, om den är underlaget du ska kunna visa igen.",
      },
    ],
    codeExerciseIds: ["code-faktura", "code-saldo"],
    questionIds: ["q-prog-obj-1", "q-prog-obj-2", "q-prog-obj-3"],
  },
  {
    id: "prog-metoder",
    trackId: "programmering",
    level: "mellan",
    title: "map, filter och reduce",
    minutes: 8,
    lede: "Tre metoder räcker långt: välj rader, bygg om dem, vik ihop dem till ett tal.",
    blocks: [
      {
        t: "p",
        text: "En loop är fortfarande giltig. map, filter och reduce är samma sak, skrivet som en pipeline. De ändrar inte listan du skickade in. De lämnar en ny lista eller ett enda värde.",
      },
      {
        t: "code",
        text: "const obetalt = rader\n  .filter((rad) => rad.status === \"obetald\")\n  .reduce((summa, rad) => summa + rad.belopp, 0)",
      },
      {
        t: "ul",
        items: [
          "filter behåller rader där funktionen returnerar sant.",
          "map byter varje rad mot något annat, till exempel bara leverantörens namn.",
          "reduce viker listan till ett värde. Startvärdet 0 gör att en tom lista blir 0 i stället för att krascha.",
        ],
      },
      {
        t: "p",
        text: "Ordningen spelar roll. map först och filter sedan kan fungera, men då filtrerar du på det map lämnade, inte på den ursprungliga raden. För obetalt belopp är filter före reduce den raka vägen.",
      },
      {
        t: "p",
        text: "I Python ser urvalet ofta ut som en listkomprehension: nytt = [rad.belopp for rad in rader if rad.status == \"obetald\"]. Ordningen och stavningen är annorlunda. Idén är densamma, en ny följd ur en gammal. Övningarna här är JavaScript, för det är det som körs i webbläsaren. Du behöver inte installera Python för att följa spåret.",
      },
      {
        t: "note",
        text: "reduce utan startvärde använder första elementet som start. På en tom reskontra finns inget första element, och anropet kastar. Skriv 0.",
      },
    ],
    codeExerciseIds: ["code-obetalt-belopp", "code-stora"],
    questionIds: ["q-prog-arr-1", "q-prog-arr-2", "q-prog-arr-3"],
  },
  {
    id: "prog-text",
    trackId: "programmering",
    level: "mellan",
    title: "Text och datum",
    minutes: 8,
    lede: "Utdrag kommer som text. Mellanslag, datum och tal måste tolkas innan de summeras.",
    blocks: [
      {
        t: "p",
        text: "Ett kontonamn från en fil har ofta blanksteg i kanten: \"  Företagskonto  \". trim tar bort dem. Det rör inte mellanslag mitt i texten. Kontoraden du vill visa är numret, ett mellanslag och det rensade namnet.",
      },
      {
        t: "p",
        text: "Beloppet \"12 500\" är text. Number på den texten blir inte 12500, eftersom mellanslaget inte hör till talet. Ta bort mellanslagen och kontrollera att varje tecken som är kvar är en siffra. Annars är svaret null, inte ett tyst NaN som förstör en summa.",
      },
      { t: "h", text: "Datum utan tidszon" },
      {
        t: "p",
        text: "Förfallodatum i övningsdatan är text, 2026-03-05. new Date på en sådan text tolkas som ett ögonblick, och vilken kalenderdag du får beror på tidszonen. För ett antal dagar mellan två datum: dela texten på bindestreck, bygg ett UTC-dygn och dela skillnaden med 86 400 000 millisekunder. Avrunda till heltal. Om resultatet är negativt har fakturan inte förfallit. Då är svaret 0, inte ett negativt antal påminnelsedagar.",
      },
      {
        t: "code",
        text: "const [ar, manad, dag] = iso.split(\"-\").map(Number)\nconst dygn = Date.UTC(ar, manad - 1, dag)",
      },
      {
        t: "note",
        text: "Månad i Date.UTC är 0 för januari. Därför drar du av 1. Datumet i texten är 1 för januari. Blanda inte de två.",
      },
    ],
    codeExerciseIds: ["code-kontorad", "code-dagar"],
    questionIds: ["q-prog-txt-1", "q-prog-txt-2", "q-prog-txt-3"],
  },
  {
    id: "prog-fel",
    trackId: "programmering",
    level: "mellan",
    title: "Fel som syns",
    minutes: 7,
    lede: "En delning med noll kraschar inte alltid. Den kan lämna Infinity, och det är värre.",
    blocks: [
      {
        t: "p",
        text: "kr per kvadratmeter är belopp delat med yta. Ytan 0 ger Infinity i JavaScript. Funktionen tar inte slut. Nästa summa kan bli Infinity, och rapporten ser ut att ha ett tal. Det har den inte. Kontrollera att ytan är ett tal större än 0. Annars returnerar du null.",
      },
      {
        t: "p",
        text: "null betyder att just den raden saknar ett svar och att de andra raderna fortfarande kan räknas. Det är rätt när en lägenhet i en lista saknar yta. throw är rätt när hela steget är ogiltigt, till exempel när ett kontonummer är tomt och verifikationen inte får skrivas. Då ska anroparen stanna.",
      },
      {
        t: "code",
        text: "function krPerKvm(belopp, yta) {\n  if (typeof yta !== \"number\" || yta <= 0) return null\n  return belopp / yta\n}",
      },
      {
        t: "p",
        text: "try och catch fångar ett fel du väntar dig, till exempel att en text inte går att läsa som tal. Fånga det och tala om vilken rad som föll bort. En tom catch som inte lämnar spår gör att bokningen ser klar ut.",
      },
      {
        t: "note",
        text: "Number(\"abc\") blir NaN. NaN är inte null, och NaN === NaN är falskt. Testa texten innan du gör om den, så att felaktiga rader blir null som du kan räkna.",
      },
    ],
    codeExerciseIds: ["code-kvm-saker", "code-las-belopp"],
    questionIds: ["q-prog-fel-1", "q-prog-fel-2", "q-prog-fel-3"],
  },
  {
    id: "prog-async",
    trackId: "programmering",
    level: "avancerad",
    title: "Async: vänta på svaret",
    minutes: 8,
    lede: "En hämtning är inte klar på nästa rad. Löftet är platsen där talet kommer att ligga.",
    blocks: [
      {
        t: "p",
        text: "Allt du har skrivit hittills har räknats färdigt innan funktionen returnerade. En fråga mot ett system, en fil eller ett annat program är annorlunda. Funktionen kan återvända direkt med ett löfte, ett Promise, och talet kommer när arbetet är klart. I de här övningarna är löftet redan klart, via Promise.resolve, så att du ser formen utan ett nätverk.",
      },
      {
        t: "code",
        text: "async function summeraSenare(tal) {\n  const summa = tal.reduce((ack, n) => ack + n, 0)\n  return summa\n}\n\nconst svar = await summeraSenare([100, 250, 50])",
      },
      {
        t: "p",
        text: "async gör att return packas in i ett löfte. await packar upp det. Glömmer du await och adderar löftet får du inte 400. Du får ett objekt som ännu föreställer ett svar. Rättaren i den här appen väntar på löftet åt dig. I egen kod måste du vänta själv, i en funktion som får vara async.",
      },
      {
        t: "ul",
        items: [
          "Skilj på noll och på att hämtningen misslyckades. Noll obetalda är ett resultat. Ett nätfel är inget resultat.",
          "Vänta inte för evigt. En gräns i tid är bättre än en funktion som hänger.",
          "Upprepa inte en betalning eller en verifikation bara för att svaret dröjde. Ta reda på om den första skrevs.",
        ],
      },
      {
        t: "note",
        text: "then är samma väntan utan async. löfte.then((summa) => ...). Välj en av formerna och blanda inte så att samma svar räknas två gånger.",
      },
    ],
    codeExerciseIds: ["code-senare"],
    questionIds: ["q-prog-asy-1", "q-prog-asy-2", "q-prog-asy-3"],
  },
  {
    id: "prog-test",
    trackId: "programmering",
    level: "avancerad",
    title: "Testa mot ett känt svar",
    minutes: 7,
    lede: "Ett test är ett fall där du redan vet svaret. Koden får inte säga att allt stämde om det inte gjorde det.",
    blocks: [
      {
        t: "p",
        text: "Varje övning i det här spåret är redan ett test. Funktionen körs på några rader, och svaret jämförs med ett facit. Du kan skriva samma sorts kontroll själv. Ett fall har det du skickar in och det du väntar dig. antalFel räknar hur många som inte träffar.",
      },
      {
        t: "code",
        text: "const fall = [\n  { faktiskt: 2500, vantat: 2500 },\n  { faktiskt: 3125, vantat: 2500 },\n]\n\nfall.filter((rad) => rad.faktiskt !== rad.vantat).length",
      },
      {
        t: "p",
        text: "Det andra fallet är moms räknad på brutto i stället för på netto: 12 500 gånger 0,25 blir 3 125, men momsen i priset är 2 500. Testet ska säga 1, inte 0. En funktion som alltid returnerar 0 är grön och ändå meningslös. Den kallas ibland ett test som inte kan få fel.",
      },
      {
        t: "ul",
        items: [
          "Ta med den tomma listan. Summan ska vara 0, inte ett krasch.",
          "Ta med en rad som ska filtreras bort, till exempel status betald.",
          "Ta med ett känt fel belopp, så att du ser att testet kan bli rött.",
          "Jämför med ett facit du räknat för hand på tre rader, inte med förra körningen av samma funktion.",
        ],
      },
      {
        t: "note",
        text: "Rättaren här jämför med deepEqual. Tal som ligger mycket nära varandra godtas. Text och null måste stämma exakt. Infinity är inte null.",
      },
    ],
    codeExerciseIds: ["code-antal-fel"],
    questionIds: ["q-prog-test-1", "q-prog-test-2", "q-prog-test-3"],
  },
  {
    id: "prog-data",
    trackId: "programmering",
    level: "avancerad",
    title: "Räkna på ekonomiska rader",
    minutes: 8,
    lede: "En lista med typ och belopp räcker för ett litet resultat. Nyckeln är att inte blanda typerna.",
    blocks: [
      {
        t: "p",
        text: "Ett utdrag kan vara en lista av objekt: typ och belopp. Intäkt 200 000, kostnad 108 000, avskrivning 12 000 som också är en kostnad. Resultatet är 80 000. Lägger du ihop alla belopp får du 320 000, vilket inte är ett resultat. Funktionen delar på typ, summerar var för sig och tar skillnaden.",
      },
      {
        t: "table",
        caption: "Påhittat utdrag, hela kronor.",
        headers: ["typ", "belopp", "Ingår i"],
        rows: [
          ["intakt", "200 000", "intäkter"],
          ["kostnad", "108 000", "kostnader"],
          ["kostnad", "12 000", "kostnader"],
        ],
      },
      {
        t: "p",
        text: "Samma mönster ger avgift per kvadratmeter. map bygger en ny rad med namn och perKvm. Math.round ger heltal, så 620 000 delat med 1 000 blir 620. Ytan 0 får inte bli Infinity. Den raden får perKvm null, och namnet är kvar så att du ser vilken förening som saknar yta.",
      },
      {
        t: "p",
        text: "Det här är inte ett bokslut. Det är en bearbetning av rader du redan litar på. Om källan har dubbletter eller saknade belopp räknar funktionen dem som de står. Kontrollen av underlaget hör hemma före funktionen, på samma sätt som en SQL-fråga inte lagar en dubbel faktura.",
      },
      {
        t: "note",
        text: "Returnera objektet. Skriver du bara ut det med console.log har nästa steg ingen lista att arbeta med. Loggen är för dig. Returvärdet är för programmet och för testet.",
      },
    ],
    codeExerciseIds: ["code-resultat", "code-per-kvm"],
    questionIds: ["q-prog-data-1", "q-prog-data-2", "q-prog-data-3"],
  },
];
