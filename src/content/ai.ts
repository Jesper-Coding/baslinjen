import type { ChoiceExercise, Lesson, Question } from "./types";
import { moreAiLessons, moreAiQuestions, moreChoiceExercises } from "./ai-more";

export const choiceExercises: ChoiceExercise[] = [
  {
    id: "ai-val-rapport",
    title: "Välj den bättre prompten",
    mode: "prompt",
    intro:
      "Du vill ha en punktlista över beslut i ett påhittat protokoll. Vilken instruktion ger modellen tillräckligt med ramar?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Gör en rapport.",
      },
      {
        id: "b",
        label: "B",
        text: "Du hjälper en förvaltningsadministratör. Här är ett påhittat protokoll från Brf Exempellunden. Lista bara beslut som står i texten, som punktlista. Hitta inte på beslut. Skriv sist vilka meningar du är osäker på.",
      },
    ],
    correctId: "b",
    explanation:
      "B anger roll, klistrar in underlaget, säger vilken form svaret ska ha och förbjuder påhitt. A säger inte vad en rapport är i det här fallet, så modellen fyller i själv.",
  },
  {
    id: "ai-val-excel",
    title: "Be om en formel som går att testa",
    mode: "prompt",
    intro: "Du vill ha en Excel-formel för obetalt belopp. Vilken prompt går att kontrollera mot kända tal?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Fixa excel åt mig, det ser fel ut.",
      },
      {
        id: "b",
        label: "B",
        text: "Kolumn A är status och innehåller texten obetald eller betald. Kolumn B är belopp i kronor. Skriv en SUMMA.OM-formel som summerar B när A är obetald. Testa med två rader: obetald 100 och betald 40. Förväntat svar är 100. Förklara cellerna.",
      },
    ],
    correctId: "b",
    explanation:
      "B beskriver kolumnerna, ger ett facit och ber om förklaringen. Då kan du se om formeln träffar 100 innan du använder den på hela filen. A innehåller inget underlag.",
  },
  {
    id: "ai-fel-moms",
    title: "Vad är fel i momssvaret?",
    mode: "fel",
    intro: "En chatt fick frågan hur mycket moms som ingår i 12 500 kr när satsen är 25 %. Så här svarade den.",
    artifact: {
      label: "Svar från chatten",
      text: "Momsen är 12 500 × 0,25 = 3 125 kr. Netto blir då 9 375 kr. Bokför 3 125 kr i kredit på 2611.",
    },
    options: [
      {
        id: "a",
        label: "Felet",
        text: "25 % ska räknas på nettot. I ett pris inklusive moms är momsen 20 % av priset, alltså 2 500 kr, och nettot är 10 000 kr.",
      },
      {
        id: "b",
        label: "Inget fel",
        text: "Uträkningen stämmer. Moms av ett bruttobelopp är alltid satsen gånger brutto.",
      },
      {
        id: "c",
        label: "Annat fel",
        text: "Felet är att 2611 används. Utgående moms på svensk försäljning med 25 % ska bokföras på 1930.",
      },
    ],
    correctId: "a",
    explanation:
      "Skatteverket beskriver 25 % moms som 20 % av priset inklusive moms. 12 500 × 0,20 = 2 500, och 10 000 × 0,25 = 2 500. Kontot 2611 är däremot rätt typ av konto för utgående moms. Modellen räknade fel och lät säkert.",
  },
  {
    id: "ai-fel-sql",
    title: "Vad är fel i SQL-förslaget?",
    mode: "fel",
    intro:
      "Du bad om obetalt fakturabelopp per föreningsnamn i övningsdatabasen. Chatten svarade med den här frågan. Kör den inte mot ett skarpt system.",
    artifact: {
      label: "Förslag från chatten",
      text: "SELECT namn, SUM(belopp) AS obetalt\nFROM forening\nWHERE status = 'obetald'\nGROUP BY namn",
    },
    options: [
      {
        id: "a",
        label: "Felet",
        text: "forening har varken status eller belopp. Obetalda belopp ligger i faktura och måste kopplas med JOIN.",
      },
      {
        id: "b",
        label: "Inget fel",
        text: "Alla tabeller har kolumnerna status och belopp, så frågan fungerar.",
      },
      {
        id: "c",
        label: "Annat fel",
        text: "SELECT är otillåtet. Obetalda belopp måste hämtas med DELETE.",
      },
    ],
    correctId: "a",
    explanation:
      "Tabellen forening har id, namn, ort och byggar. status och belopp finns på faktura och avgift. En riktig fråga joinar forening med faktura, filtrerar på obetald och summerar. Kontrollen är att köra frågan i övningseditorn och läsa felmeddelandet eller raderna, inte att lita på att koden ser prydlig ut.",
  },
  {
    id: "ai-fel-lag",
    title: "Ett säkert påstående som inte stämmer",
    mode: "fel",
    intro: "Chatten fick en fråga om hur en bostadsrättsförening bokför årsavgiften. Bedöm svaret.",
    artifact: {
      label: "Svar från chatten",
      text: "Enligt bokföringslagen måste varje bostadsrättsförening bokföra årsavgiften på konto 3004. Annat konto gör bokföringen olaglig.",
    },
    options: [
      {
        id: "a",
        label: "Felet",
        text: "Lagen kräver bokföring och verifikation, men inte kontot 3004. BAS är en kontoplan. Föreningens plan kan använda ett annat intäktskonto, till exempel i grupp 3910.",
      },
      {
        id: "b",
        label: "Inget fel",
        text: "3004 är lagstadgat för årsavgifter i alla föreningar.",
      },
      {
        id: "c",
        label: "Annat fel",
        text: "Felet är momssatsen. Årsavgift för bostad ska normalt ha 25 % moms.",
      },
    ],
    correctId: "a",
    explanation:
      "Bokföringslagen säger inte vilket BAS-konto som ska användas. 3004 betyder momsfri försäljning inom Sverige i BAS 2026, och kan vara rätt i en viss kontoplan, men det är inte ett lagkrav. Årsavgift för bostad är normalt undantagen från moms, så alternativ C är också fel.",
  },
  {
    id: "ai-val-data",
    title: "Vilken text får klistras in i en öppen chatt?",
    mode: "prompt",
    intro:
      "Föreningen har inget avtal med chattjänsten och har inte godkänt verktyget för medlemsuppgifter. Vilken prompt håller sig till påhittade uppgifter?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Skriv ett kravbrev. Klistra in personnummer, lägenhetsnummer, namn och skuld från medlemsregistret.",
      },
      {
        id: "b",
        label: "B",
        text: "Skriv ett kort utkast till påminnelse om obetald avgift. Använd platshållarna [namn], [lägenhet] och [belopp]. Nämn inte personnummer. Texten ska vara hövlig och be om betalning inom tio dagar.",
      },
    ],
    correctId: "b",
    explanation:
      "B ber om en mall. A är skriven som ett riktigt ärende: identitetsnummer, lägenhet, skuld och namn. Även om talen i övningen är påhittade är mönstret fel mot ett verktyg föreningen inte har avtal med. Personnummer och kravlistor hör hemma i systemet, inte i en öppen chatt.",
  },
  {
    id: "ai-val-agent",
    title: "Vilken automatisering är lättare att stå för?",
    mode: "prompt",
    intro:
      "Du vill följa upp obetalda avgifter i den påhittade föreningen Brf Exempellunden. En agent kan använda verktyg i flera steg. Vilket upplägg börjar säkrast?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Låt agenten mejla alla medlemmar som den tror är obetalda, utan att du läser utskicken.",
      },
      {
        id: "b",
        label: "B",
        text: "Låt agenten, mot övningsdatabasen, skriva en lista med lägenhetsnummer och belopp. Du läser listan och skickar själv det som stämmer.",
      },
    ],
    correctId: "b",
    explanation:
      "En agent som får skicka poster kan sprida ett fel belopp eller träffa fel person. Listan i B kan du jämföra med reskontran innan något lämnar huset. Samma försiktighet gäller ett skarpt system: godkänn utskick och bokföring, kör inte dem obevakade från start.",
  },
];

export const aiQuestions: Question[] = [
  {
    id: "q-ai-mod-1",
    prompt: "Vad är en token i en språkmodell?",
    choices: [
      { id: "a", text: "En bit av texten som modellen läser och fortsätter, ofta en del av ett ord." },
      { id: "b", text: "Ett BAS-konto." },
      { id: "c", text: "Ett lösenord till ekonomisystemet." },
      { id: "d", text: "En verifikation." },
    ],
    correctId: "a",
    explanation: "Texten delas i tokenar. Modellen gissar nästa token, lägger till den och gissar igen. Ett svenskt ord kan bli flera tokenar. Du behöver inte räkna dem för att använda verktyget.",
  },
  {
    id: "q-ai-mod-2",
    prompt: "Varför kan ett svar låta säkert och ändå vara fel?",
    choices: [
      { id: "a", text: "Modellen fortsätter text som ser trolig ut. Den slår inte upp ett facit och har ingen egen kontroll mot lagen eller din reskontra." },
      { id: "b", text: "Den ljuger bara när frågan är på engelska." },
      { id: "c", text: "Fel svar beror alltid på att användaren saknar ett visst abonnemang." },
      { id: "d", text: "Språkmodeller kan inte skriva siffror, så alla tal är platshållare." },
    ],
    correctId: "a",
    explanation: "Det kallas ofta hallucination: flytande text utan täckning. Ett påhittat kontonummer eller en påhittad paragraf kan se äkta ut. Säker ton är inte bevis.",
  },
  {
    id: "q-ai-mod-3",
    prompt: "Finns Brf Exempellundens fakturor i modellen från början?",
    choices: [
      { id: "a", text: "Nej. De finns bara om du klistrar in dem eller om ett verktyg hämtar dem. Övningsdatan är dessutom påhittad." },
      { id: "b", text: "Ja. Alla svenska föreningar ingår i träningen med aktuella saldon." },
      { id: "c", text: "Ja, men bara de obetalda." },
      { id: "d", text: "Ja, eftersom BAS-kontoplanen innehåller fakturarader." },
    ],
    correctId: "a",
    explanation: "Träningen ger modellen språk och allmänna mönster, inte er reskontra. Utan källa kan den bara gissa. Med källa kan den fortfarande läsa fel.",
  },
  {
    id: "q-ai-prompt-1",
    prompt: "Vilken beståndsdel saknas i prompten \"Sammanfatta det här\" om du inte klistrar in någon text?",
    choices: [
      { id: "a", text: "Underlaget. Modellen kan inte sammanfatta en text den inte har fått." },
      { id: "b", text: "Ett kontonummer." },
      { id: "c", text: "En momssats." },
      { id: "d", text: "Inget. Den hämtar protokollet själv från Bolagsverket." },
    ],
    correctId: "a",
    explanation: "Sammanhanget är texten den ska arbeta med. Be också om formen: punktlista, bara beslut, inga påhitt, och en markering där underlaget är otydligt.",
  },
  {
    id: "q-ai-prompt-2",
    prompt: "Varför ge ett litet exempel med ett känt svar?",
    choices: [
      { id: "a", text: "Då ser du om modellen förstått regeln innan du litar på den på hela filen." },
      { id: "b", text: "Exempel gör att modellen inte längre kan ha fel." },
      { id: "c", text: "Exempel behövs bara vid bilder, inte vid text." },
      { id: "d", text: "Ett exempel ersätter verifikationen." },
    ],
    correctId: "a",
    explanation: "Ett exempel med facit är ett test. Träffar formeln eller frågan inte 100 kr i exemplet ska den inte användas på månadens fil.",
  },
  {
    id: "q-ai-prompt-3",
    prompt: "Vad bör du be modellen visa förutom själva svaret?",
    choices: [
      { id: "a", text: "Vilka antaganden den gjort och vad du själv ska kontrollera mot källan." },
      { id: "b", text: "Ett löfte om att svaret är juridiskt bindande." },
      { id: "c", text: "Medlemmarnas personnummer, så att texten blir personlig." },
      { id: "d", text: "Inget. Ett kort svar är alltid tillräckligt kontrollerat." },
    ],
    correctId: "a",
    explanation: "Antagandena gör gissningarna synliga. Kontrollen gör du utanför chatten: mot fakturan, mot BAS och mot Skatteverket när det gäller regler.",
  },
  {
    id: "q-ai-eko-1",
    prompt: "Hur använder du en chatt säkrast när du skriver SQL mot övningsdatabasen?",
    choices: [
      { id: "a", text: "Be om en SELECT, kör den i editorn och jämför raderna med det du väntade dig." },
      { id: "b", text: "Klistra in svaret i det skarpa ekonomisystemet och kör det oläst." },
      { id: "c", text: "Be den radera obetalda fakturor så att rapporten blir kortare." },
      { id: "d", text: "Lita på frågan om den har indrag och versaler." },
    ],
    correctId: "a",
    explanation: "Editorn i det här spåret jämför resultatet med ett facit. I arbetet är facit reskontran. En snygg fråga kan peka på fel tabell. Frågor som ändrar data hör inte hemma i ett första utkast.",
  },
  {
    id: "q-ai-eko-2",
    prompt: "En chatt läser en fakturbild och säger att beloppet är 18 200 kr. Vad gör du innan du bokför?",
    choices: [
      { id: "a", text: "Jämför belopp, datum, motpart och moms med själva fakturan." },
      { id: "b", text: "Bokför 18 200 kr direkt. Bildtolkning har ingen felsiffra." },
      { id: "c", text: "Ändrar fakturan så att den matchar chatten." },
      { id: "d", text: "Lägger beloppet på 1930 i både debet och kredit." },
    ],
    correctId: "a",
    explanation: "En siffra kan läsas fel, till exempel 18200 i stället för 12800. Verifikationen är fakturan, inte sammanfattningen. Moms och konto kollas på samma sätt.",
  },
  {
    id: "q-ai-eko-3",
    prompt: "Vilken uppgift passar en chatt bättre än de andra?",
    choices: [
      { id: "a", text: "Ett första utkast till sammanfattning av en text du själv klistrar in och sedan läser mot källan." },
      { id: "b", text: "Att ensam avgöra om en avvikelse i bokslutet är godkänd." },
      { id: "c", text: "Att hitta på en momssats när du är osäker." },
      { id: "d", text: "Att ersätta sju års arkivering." },
    ],
    correctId: "a",
    explanation: "Utkast och omformuleringar är rimliga, om källan finns och du granskar. Beslut, satser och arkivering styrs av underlag och regler, inte av hur övertygande stycket låter.",
  },
  {
    id: "q-ai-ans-1",
    prompt: "Vad är en personuppgift i det här sammanhanget?",
    choices: [
      { id: "a", text: "En uppgift som kan knytas till en levande person, till exempel namn, personnummer eller en skuld kopplad till en lägenhet." },
      { id: "b", text: "Bara fotografier." },
      { id: "c", text: "Alla tal i en resultaträkning, även utan namn." },
      { id: "d", text: "Ett kontonummer i BAS, till exempel 1930." },
    ],
    correctId: "a",
    explanation: "Dataskyddsförordningen gäller personuppgifter. En skuld med namn och lägenhet pekar ut en person. Konto 1930 i sig gör det inte. Öva med påhittade uppgifter, som i den här appen.",
  },
  {
    id: "q-ai-ans-2",
    prompt: "Får du klistra in medlemsregistret i en chattjänst som föreningen inte har avtal med?",
    choices: [
      { id: "a", text: "Nej. Be om en mall med platshållare, eller använd bara verktyg föreningen har godkänt." },
      { id: "b", text: "Ja, om du skriver att uppgifterna är hemliga i prompten." },
      { id: "c", text: "Ja, personnummer är aldrig personuppgifter." },
      { id: "d", text: "Ja, om chatten lovar att svaret är korrekt." },
    ],
    correctId: "a",
    explanation: "En mening i prompten styr inte hur leverantören får behandla uppgifterna. Personnummer är en personuppgift och ska behandlas restriktivt. Det är inte automatiskt en känslig uppgift i förordningens särskilda lista, som gäller sådant som hälsa, men det hör ändå inte hemma i en öppen chatt.",
  },
  {
    id: "q-ai-ans-3",
    prompt: "Vilken mening om EU:s AI-förordning stämmer i december 2026?",
    choices: [
      { id: "a", text: "Förordningen införs stegvis. AI-kunnighet och vissa förbud gäller sedan den 2 februari 2025. Öppenhetsregler gäller sedan den 2 augusti 2026. Flera högriskregler börjar senare." },
      { id: "b", text: "Hela förordningen gäller först 2035, så inga skyldigheter finns nu." },
      { id: "c", text: "Förordningen förbjuder all användning av chatt i bokföring." },
      { id: "d", text: "Förordningen ersätter dataskyddsförordningen, så personuppgifter inte längre behöver skyddas." },
    ],
    correctId: "a",
    explanation: "AI-förordningen trädde i kraft den 1 augusti 2024 och tillämpas stegvis. Högriskreglerna i bilaga III ska tillämpas från den 2 december 2027, och högrisksystem i reglerade produkter från den 2 augusti 2028. Dataskyddsförordningen gäller fortfarande parallellt. Källa: EU-kommissionen, läst i december 2026.",
  },
  {
    id: "q-ai-ag-1",
    prompt: "Vad skiljer en agent från en vanlig chatt?",
    choices: [
      { id: "a", text: "Agenten kan ta flera steg och använda verktyg, till exempel läsa en fil eller skriva ett utkast i ett system. Chatten svarar i huvudsak med text." },
      { id: "b", text: "Agenten kan inte ha fel." },
      { id: "c", text: "En chatt använder tokenar, en agent gör det inte." },
      { id: "d", text: "Agenten är ett annat ord för verifikation." },
    ],
    correctId: "a",
    explanation: "Verktygen ger modellen möjlighet att göra något, inte bara säga något. Den gissar fortfarande nästa steg och kan välja fel verktyg eller fel uppgift.",
  },
  {
    id: "q-ai-ag-2",
    prompt: "Varför ska en människa godkänna utskick och bokföring?",
    choices: [
      { id: "a", text: "Då hinner du stoppa fel belopp, fel mottagare eller en bokning utan underlag." },
      { id: "b", text: "Godkännande behövs bara om beloppet är under 100 kr." },
      { id: "c", text: "AI-förordningen säger att agenter inte får visas för människor." },
      { id: "d", text: "Ett godkännande tar bort ansvaret för innehållet." },
    ],
    correctId: "a",
    explanation: "När texten lämnar huset eller hamnar i huvudboken är den en riktig handling. Den som bokför eller skickar står för den. Ett godkännande är kontrollen, inte ett sätt att slippa den.",
  },
  {
    id: "q-ai-ag-3",
    prompt: "Var börjar du om du vill prova en agent på ekonomiarbete?",
    choices: [
      { id: "a", text: "På påhittad eller särskild testdata, med en smal uppgift och en lista du själv läser." },
      { id: "b", text: "Direkt i produktionsbokföringen, med rätt att betala fakturor." },
      { id: "c", text: "Med medlemmarnas personnummer i prompten, så att testet blir verkligt." },
      { id: "d", text: "Genom att stänga av avstämningarna, annars motsäger agenten dem." },
    ],
    correctId: "a",
    explanation: "Övningsdatabasen i SQL-spåret är ett lagom första ställe. Jämför listan med facit. Koppla inte på betalningar, utskick eller bokföring förrän träffsäkerheten är känd och föreningen har sagt ja till verktyget.",
  },
];

export const aiLessons: Lesson[] = [
  {
    id: "ai-modell",
    trackId: "ai",
    level: "nyborjare",
    title: "Vad en språkmodell gör",
    minutes: 6,
    lede: "Den skriver trolig text. Den slår inte upp er reskontra.",
    blocks: [
      {
        t: "p",
        text: "Generativ AI skapar nytt innehåll: text, bild eller kod. En stor språkmodell är den sort som arbetar med text. Den har tränats genom att se enorma mängder text och justera sig så att den blir bättre på att fortsätta den. Efter grundträningen styrs modeller ofta vidare med exempel på hjälpsamma svar och mänsklig återkoppling, så att de följer en instruktion i stället för att bara fortsätta en mening.",
      },
      { t: "h", text: "Tokenar" },
      {
        t: "p",
        text: "Texten delas i tokenar, bitar som kan vara ett ord eller en del av ett ord. Modellen gissar nästa token, lägger till den och gissar igen. Därför kan svaret växa fram stycke för stycke. Du behöver inte veta hur många tokenar en mening kostar för att använda verktyget med omdöme. Priser och modellnamn ändras och tas inte upp här.",
      },
      { t: "h", text: "Varför svaret kan vara påhittat" },
      {
        t: "p",
        text: "Modellen väljer en fortsättning som liknar sådant den sett, inte ett svar den har slagit upp i en faktadatabas. Det kallas hallucination när texten är flytande och fel. Ett kontonummer, en paragraf eller ett datum kan se äkta ut. Modellen har inte Brf Exempellundens fakturor, och den föreningen är ändå påhittad. Har produkten ett verktyg, till exempel sök eller en databas, kan den hämta underlag. Då ska du fortfarande läsa källan. Verktyget kan träffa fel sida, och modellen kan återge den fel.",
      },
      {
        t: "note",
        text: "Säker ton är en stil, inte ett bevis. Be om källa när frågan gäller regler, och öppna källan. I de här lektionerna är källorna Skatteverket, BAS, bokföringslagen, Bokföringsnämnden och EU-kommissionen, inte chattens minne.",
      },
    ],
    questionIds: ["q-ai-mod-1", "q-ai-mod-2", "q-ai-mod-3"],
  },
  {
    id: "ai-prompt",
    trackId: "ai",
    level: "nyborjare",
    title: "Skriv en prompt som går att granska",
    minutes: 6,
    lede: "Roll, underlag, exempel och en kontroll. Då har du något att jämföra svaret med.",
    blocks: [
      {
        t: "p",
        text: "En prompt är instruktionen. En kort mening ger modellen fritt fram att gissa syfte, mottagare och fakta. Fyra tillägg räcker långt.",
      },
      {
        t: "ul",
        items: [
          "Roll: vem den ska hjälpa, till exempel en förvaltningsadministratör som skriver till en styrelse.",
          "Underlag: texten, tabellen eller de påhittade raderna den ska hålla sig till. Säg åt den att inte lägga till rader.",
          "Exempel: ett litet facit. Två rader där du redan vet summan.",
          "Steg och kontroll: be den visa antaganden och peka på det du ska läsa i källan.",
        ],
      },
      { t: "h", text: "Sämre och bättre" },
      { t: "code", text: "Sämre: Gör en rapport.\n\nBättre: Du hjälper en förvaltningsadministratör. Här är fyra påhittade fakturarader för Brf Exempellunden. Summan obetalt ska bli 26 000 kr om du bara tar status obetald. Visa summan och säg vilka rader du uteslöt. Hitta inte på fler fakturor." },
      {
        t: "p",
        text: "26 000 kr är det påhittade obetalda fakturabeloppet för förening 1 i SQL-spåret: 12 500 + 4 500 + 9 000. Stämmer inte chattens summa har den tappat en rad eller hittat på en. Då använder du inte texten.",
      },
      {
        t: "note",
        text: "Skriv på svenska om svaret ska användas på svenska. Säg vilken form du vill ha: tre punkter, en tabell, en formel. Be den inte om ett löfte att svaret är korrekt. Det löftet kan den inte ge.",
      },
    ],
    choiceIds: ["ai-val-rapport", "ai-val-excel"],
    questionIds: ["q-ai-prompt-1", "q-ai-prompt-2", "q-ai-prompt-3"],
  },
  {
    id: "ai-ekonomi",
    trackId: "ai",
    level: "nyborjare",
    title: "AI i ekonomiarbetet",
    minutes: 7,
    lede: "Utkast, formler och frågor är användbara. Bokföring och belopp kräver underlaget.",
    blocks: [
      {
        t: "p",
        text: "I förvaltning och redovisning är de rimliga uppdragen små och kontrollerbara. Sammanfatta ett protokoll du klistrar in, och be om bara beslut och vem som ska göra vad. Stryk allt som inte står i texten. Skriv ett första mejlutkast med platshållare, inte med riktiga medlemmar.",
      },
      { t: "h", text: "Excel, SQL och fakturor" },
      {
        t: "p",
        text: "Beskriv kolumnerna och be om formeln, inte om att \"fixa filen\". Testa formeln på två rader med känt svar. För SQL: be om en SELECT, kör den i övningseditorn och jämför. Frågan i lektionen om JOIN som ger obetalt per föreningsnamn är ett bra facit att hålla emot ett förslag. Be aldrig ett första utkast att ändra eller radera data.",
      },
      {
        t: "p",
        text: "En fakturbild kan läsas fel i en siffra. Jämför motpart, datum, netto, moms och brutto med pdf:en innan du bokför. En föreslagen kontering är ett förslag. 6540 för en IT-tjänst kan vara rätt i BAS, och fel om fakturan egentligen är el på 5020. Underlaget avgör.",
      },
      {
        t: "code",
        text: "Påhittad prompt: Här är tre fiktiva rader för Brf Provhamnen, april 2026.\nLägenhet 401, avgift 4 200 kr, status betald.\nLägenhet 402, avgift 5 100 kr, status betald.\nLägenhet 403, avgift 2 800 kr, status obetald.\nSkriv en SUMMA.OM-formel för obetalt. Förväntat svar: 2 800. Använd inte andra tal.",
      },
      {
        t: "note",
        text: "Raderna ovan är inte tabellen avgift i SQL-spåret. De är ett eget litet exempel så att prompten bär sitt facit. Blanda inte ihop exemplen när du kontrollerar.",
      },
    ],
    choiceIds: ["ai-fel-moms", "ai-fel-sql", "ai-fel-lag"],
    questionIds: ["q-ai-eko-1", "q-ai-eko-2", "q-ai-eko-3"],
  },
  {
    id: "ai-ansvar",
    trackId: "ai",
    level: "mellan",
    title: "Ansvar, uppgifter och regler",
    minutes: 7,
    lede: "Du står för det som bokförs och skickas. Verktyget är inte en part i föreningen.",
    blocks: [
      {
        t: "p",
        text: "Kontrollera tal mot fakturan eller reskontran, konton mot BAS och föreningens kontoplan, och regler mot Skatteverket eller lagtexten. En chatt kan återge en regel fel, eller återge en regel som har ändrats. Momssatserna i redovisningsspåret är hämtade från Skatteverket för 2026 just därför.",
      },
      { t: "h", text: "Personuppgifter" },
      {
        t: "p",
        text: "En personuppgift är en upplysning om en levande person. Namn, personnummer och en skuld knuten till en lägenhet är personuppgifter. Personnummer är inte automatiskt en känslig uppgift i dataskyddsförordningens särskilda mening. Den listan tar upp sådant som hälsa. Personnummer ska ändå behandlas restriktivt. Klistra inte in medlemsregister, kravlistor eller personnummer i en chattjänst som föreningen inte har avtal med. Öva med platshållare eller med den påhittade databasen.",
      },
      {
        t: "p",
        text: "Behandlar en leverantör personuppgifter för föreningens räkning behövs normalt ett personuppgiftsbiträdesavtal, och föreningen måste ha en rättslig grund. Vilket verktyg som får användas är ett beslut för styrelsen eller arbetsgivaren, inte för den som råkar ha ett konto. Även uppgifter som inte är personuppgifter kan vara förtroliga: lånevillkor, offerter, pågående tvister.",
      },
      { t: "h", text: "AI-förordningen, översiktligt" },
      {
        t: "p",
        text: "EU:s AI-förordning trädde i kraft den 1 augusti 2024 och börjar gälla stegvis. Sedan den 2 februari 2025 gäller förbud mot vissa användningar och en skyldighet för den som tillhandahåller eller använder AI-system att hjälpa sin personal att bli AI-kunnig. Lagen kräver inte att varje person ska nå en viss uppmätt nivå. Sedan den 2 augusti 2025 gäller regler för allmänna AI-modeller. Sedan den 2 augusti 2026 gäller bland annat öppenhetsreglerna: i vissa fall ska en person få veta att den interagerar med ett AI-system. Tillsynen är igång.",
      },
      {
        t: "p",
        text: "Reglerna för högrisksystem i känsliga områden, bland annat vissa användningar inom biometri, utbildning och anställning, ska tillämpas från den 2 december 2027. Högrisksystem som sitter i reglerade produkter har övergång till den 2 augusti 2028. Datumen justerades i en förenkling som trädde i kraft sommaren 2026. Att be en chatt sammanfatta ett påhittat protokoll är normalt inte ett högrisksystem. Ansvaret för fakta, personuppgifter och arbetsgivarens regler finns ändå. Det här är en orientering, inte juridisk rådgivning.",
      },
    ],
    choiceIds: ["ai-val-data"],
    questionIds: ["q-ai-ans-1", "q-ai-ans-2", "q-ai-ans-3"],
  },
  {
    id: "ai-agenter",
    trackId: "ai",
    level: "mellan",
    title: "Agenter och automatisering",
    minutes: 5,
    lede: "En agent kan göra flera steg med verktyg. Felet kan då bli en handling, inte bara en mening.",
    blocks: [
      {
        t: "p",
        text: "En vanlig chatt svarar med text. En agent är en uppsättning där modellen får ett mål och kan använda verktyg i flera steg: läsa en fil, köra en fråga, skriva ett utkast, skapa ett mejl. Den är fortfarande en modell som väljer nästa steg. Den förstår inte föreningens ansvar bättre för att den har verktyg.",
      },
      {
        t: "ul",
        items: [
          "Smal uppgift: lista obetalda lägenheter och belopp. Bred och farlig uppgift: sköt påminnelserna.",
          "Testdata först. Övningsdatabasen är byggd för det. Ingen riktig medlem finns där.",
          "Människan godkänner innan något skickas, betalas eller bokförs.",
          "En funktion du kan läsa, som i programmeringsspåret, är ofta lättare att testa än en agent som själv hittar på stegen.",
        ],
      },
      {
        t: "p",
        text: "Behörigheten ska vara så liten som möjligt. En agent som får läsa en export behöver inte få betala fakturor. Logga vad den gjorde så att du kan förklara en rad i efterhand. Kan du inte förklara raden är den inte redo för huvudboken.",
      },
      {
        t: "note",
        text: "Automatisering utan facit är bara ett snabbare sätt att göra fel. Jämför med reskontran, som i avstämningslektionen. Stämmer inte listan skickas den inte.",
      },
    ],
    choiceIds: ["ai-val-agent"],
    questionIds: ["q-ai-ag-1", "q-ai-ag-2", "q-ai-ag-3"],
  },
  ...moreAiLessons,
];

choiceExercises.push(...moreChoiceExercises);
aiQuestions.push(...moreAiQuestions);
