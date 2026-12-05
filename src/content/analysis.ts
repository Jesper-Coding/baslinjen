import type { Lesson, Question } from "./types";
import { moreAnalysisLessons, moreAnalysisQuestions } from "./analysis-more";

export const analysisQuestions: Question[] = [
  {
    id: "q-piv-1",
    prompt: "Vad gör en pivottabell?",
    choices: [
      { id: "a", text: "Den sammanfattar rader: antal, summa eller snitt per de grupper du väljer." },
      { id: "b", text: "Den bokför verifikationerna i BAS-ordning." },
      { id: "c", text: "Den ändrar källdatan så att dubbletter försvinner för alltid." },
      { id: "d", text: "Den ersätter behovet av att veta vilka kolumner filen har." },
    ],
    correctId: "a",
    explanation: "Pivottabellen grupperar och räknar. Det är samma idé som GROUP BY och SUM i SQL. Källraderna ska ligga kvar orörda.",
  },
  {
    id: "q-piv-2",
    prompt: "Du har en rad per faktura, med kolumnerna förening, månad och belopp. Var lägger du belopp?",
    choices: [
      { id: "a", text: "I värden, med summa." },
      { id: "b", text: "Bara som filter, aldrig som värde." },
      { id: "c", text: "I stället för källfilen." },
      { id: "d", text: "Som en rubrik ovanför hela arbetsboken, utanför tabellen." },
    ],
    correctId: "a",
    explanation: "Förening och månad är grupper, rader eller kolumner. Belopp är det som ska summeras och hör hemma i värden.",
  },
  {
    id: "q-piv-3",
    prompt: "Varför ska källan vara en tabell med en rad per händelse, inte en redan summerad rapport?",
    choices: [
      { id: "a", text: "Då kan du byta gruppering utan att be om ett nytt utdrag." },
      { id: "b", text: "Excel kan inte summera tal under 1 000 kr." },
      { id: "c", text: "En summerad rapport innehåller alltid moms två gånger." },
      { id: "d", text: "Pivottabeller fungerar bara på text." },
    ],
    correctId: "a",
    explanation: "En rad per faktura eller avgift kan grupperas per förening, månad eller status. En fil som redan är summerad går inte att dela upp igen.",
  },
  {
    id: "q-mod-1",
    prompt: "Vad är en faktatabell i en enkel datamodell?",
    choices: [
      { id: "a", text: "Tabellen med händelser och belopp, till exempel fakturor eller avgifter." },
      { id: "b", text: "Listan över godkända konton i BAS." },
      { id: "c", text: "Förvaltningsberättelsen." },
      { id: "d", text: "Ett diagram utan underliggande tal." },
    ],
    correctId: "a",
    explanation: "Faktatabellen är det som mäts: belopp, datum, status. Dimensionerna beskriver vem och vad, till exempel förening och månad.",
  },
  {
    id: "q-mod-2",
    prompt: "Varför kopplar man föreningens namn via id i stället för att klistra in namnet i varje formel?",
    choices: [
      { id: "a", text: "Namnet underhålls på ett ställe. Byter föreningen stavning följer rapporterna med." },
      { id: "b", text: "Id får inte finnas i en datamodell." },
      { id: "c", text: "Excel kräver att varje cell innehåller hela årsredovisningen." },
      { id: "d", text: "En relation ersätter avstämningen mot huvudboken." },
    ],
    correctId: "a",
    explanation: "Det är samma skäl som JOIN i SQL. Fakturans forening_id pekar på föreningen. Namnet står en gång i dimensionen.",
  },
  {
    id: "q-mod-3",
    prompt: "Vilken relation stämmer för övningsdatabasen?",
    choices: [
      { id: "a", text: "En förening har många fakturor. Varje faktura tillhör en förening." },
      { id: "b", text: "Varje faktura har många föreningar." },
      { id: "c", text: "Förening och faktura får inte kopplas." },
      { id: "d", text: "En relation kräver att alla belopp är lika." },
    ],
    correctId: "a",
    explanation: "Det är en till många. Föreningens id finns på varje faktura. Samma mönster gäller lägenheter och medlemmar.",
  },
  {
    id: "q-mat-1",
    prompt: "Vad är ett mått i Power BI, till skillnad från en beräknad kolumn?",
    choices: [
      { id: "a", text: "Ett mått räknas när det används i en visualisering och tar hänsyn till aktuella filter. En beräknad kolumn räknas per rad och lagras." },
      { id: "b", text: "Ett mått är alltid ett kontonummer." },
      { id: "c", text: "En beräknad kolumn ändras av slicers, ett mått gör det aldrig." },
      { id: "d", text: "De är samma sak och lagras båda som text." },
    ],
    correctId: "a",
    explanation: "Måttet SUM av belopp ger olika svar om du filtrerar på en förening eller en månad. Kolumnen ligger kvar på raden oavsett filter.",
  },
  {
    id: "q-mat-2",
    prompt: "Vilken beskrivning av SUM i ett mått är rätt?",
    choices: [
      { id: "a", text: "SUM lägger ihop beloppen i den kolumn du pekar på, inom de filter som gäller just nu." },
      { id: "b", text: "SUM väljer alltid det högsta värdet." },
      { id: "c", text: "SUM fungerar bara om tabellen har exakt tolv rader." },
      { id: "d", text: "SUM bokför differensen mot 1930." },
    ],
    correctId: "a",
    explanation: "I DAX är SUM en aggregering. CALCULATE kan ändra filtret, till exempel så att ett mått bara ser rader med status obetald. Formeln ska testas mot tal du redan kan.",
  },
  {
    id: "q-mat-3",
    prompt: "Ett mått för andel obetalt delar obetalt belopp med allt belopp. Vad måste du se upp med?",
    choices: [
      { id: "a", text: "Nämnaren kan vara noll, och filtret måste vara detsamma som du tror att du tittar på." },
      { id: "b", text: "Andelar får inte visas i procent." },
      { id: "c", text: "Obetalda rader ska räknas dubbelt enligt BAS." },
      { id: "d", text: "Måttet blir automatiskt en verifikation." },
    ],
    correctId: "a",
    explanation: "Delning med noll ger inget användbart tal. Och om filtret redan är obetalt blir andelen 100 % utan att du menade det. Skriv ned vad måttet ska svara på och testa med en känd förening.",
  },
  {
    id: "q-upp-1",
    prompt: "Vad är första steget när du får en export från ekonomisystemet?",
    choices: [
      { id: "a", text: "Se vilka kolumner som finns: datum, konto, belopp, förening, status. Kolla att en känd summa stämmer." },
      { id: "b", text: "Klistra in värden över alla formler så att ingen kan ändra filen." },
      { id: "c", text: "Radera kolumner du inte känner igen, utan att spara originalet." },
      { id: "d", text: "Publicera filen innan du sett innehållet." },
    ],
    correctId: "a",
    explanation: "Originalet behålls. En kontrollsumma mot reskontran eller huvudboken visar om utdraget är komplett innan du bygger en pivot.",
  },
  {
    id: "q-upp-2",
    prompt: "När är Power BI ett rimligt nästa steg efter Excel?",
    choices: [
      { id: "a", text: "När samma modell ska uppdateras varje månad och flera personer ska se samma filter." },
      { id: "b", text: "När du har tre rader och bara ska dela med tolv en gång." },
      { id: "c", text: "När underlaget inte får gå att stämma av." },
      { id: "d", text: "När föreningen saknar verifikationer." },
    ],
    correctId: "a",
    explanation: "Excel räcker för en enstaka analys. En återkommande modell med relationer och mått är det Power BI är byggt för. Båda kräver att källan är begriplig.",
  },
  {
    id: "q-upp-3",
    prompt: "Vad ska följa med en rapport som någon annan ska uppdatera?",
    choices: [
      { id: "a", text: "Var siffrorna kommer ifrån, vilka filter som gäller och hur en avvikelse ska tolkas." },
      { id: "b", text: "Bara ett diagram, utan tal." },
      { id: "c", text: "Lösenord till banken i samma blad som pivottabellen." },
      { id: "d", text: "En instruktion om att aldrig stämma av." },
    ],
    correctId: "a",
    explanation: "Den som tar över filen måste kunna lita på den och förnya den. Källa, filter och avstämning är dokumentationen. Behörigheter hör inte hemma i klartext i arbetsboken.",
  },
];

export const analysisLessons: Lesson[] = [
  {
    id: "an-pivot",
    trackId: "analys",
    level: "nyborjare",
    title: "Från lista till pivottabell",
    minutes: 5,
    lede: "En pivottabell svarar på hur mycket, per grupp, utan att du skriver om källraderna.",
    blocks: [
      {
        t: "p",
        text: "Börja med en lista där varje rad är en händelse. I övningsdatabasen är varje faktura en rad: förening, leverantör, datum, belopp, status. Klistra inte in en redan summerad pdf och försök pivotera den.",
      },
      {
        t: "ul",
        items: [
          "Rader: det du vill se en rad per, till exempel förening.",
          "Kolumner: det du vill jämföra i sidled, till exempel månad eller status.",
          "Värden: det som ska räknas, oftast summa av belopp eller antal rader.",
          "Filter: det du tillfälligt vill dölja, till exempel bara år 2026.",
        ],
      },
      {
        t: "p",
        text: "Obetalt belopp per förening är värden = summa av belopp, rader = förening, filter = status obetald. Det är samma uppdelning som SQL-frågan med WHERE, GROUP BY och SUM. Pivottabellen ändrar inte fakturorna. Uppdatera den när källistan ändras.",
      },
      {
        t: "note",
        text: "Markera källan som en tabell innan du skapar pivoten, så att nya rader nästa månad kommer med när du uppdaterar. Kontrollera att totalsumman stämmer mot reskontran innan du visar rapporten.",
      },
    ],
    questionIds: ["q-piv-1", "q-piv-2", "q-piv-3"],
  },
  {
    id: "an-modell",
    trackId: "analys",
    level: "nyborjare",
    title: "Datamodell: fakta och dimensioner",
    minutes: 6,
    lede: "En modell skiljer det som händer från det som beskriver det.",
    blocks: [
      {
        t: "p",
        text: "Faktatabellen innehåller händelser och mått: fakturans belopp, avgiftens månad, status. Dimensionerna beskriver sammanhanget: vilken förening, vilken lägenhet, vilken månad. I övningsdatabasen är faktura och avgift fakta. forening, lagenhet och medlem är dimensioner.",
      },
      {
        t: "p",
        text: "Relationen är en till många. En förening har många fakturor. Nyckeln är forening.id på ena sidan och faktura.forening_id på den andra. Det är JOIN, fast ritad som en linje i stället för skriven i SQL.",
      },
      {
        t: "p",
        text: "Lägg inte föreningens ort som en kopia i varje fakturarad om du kan slå upp den. När orten ska rättas gör du det en gång. Kopierade namn driver isär: Exempellunden i en rad och Exempel-lunden i en annan blir två föreningar i rapporten.",
      },
      {
        t: "note",
        text: "En stjärna, med faktat i mitten och dimensioner runt, är den vanliga enkla modellen. Du behöver inte fler tabeller än frågorna kräver. Vakant lägenhet 403 ska finnas i dimensionen även om den saknar medlem, annars försvinner ytan ur beståndet.",
      },
    ],
    questionIds: ["q-mod-1", "q-mod-2", "q-mod-3"],
  },
  {
    id: "an-matt",
    trackId: "analys",
    level: "nyborjare",
    title: "Mått som följer filtret",
    minutes: 6,
    lede: "Ett mått är en formel som räknas om när du filtrerar, inte ett tal som klistrats in i cellen.",
    blocks: [
      {
        t: "p",
        text: "I Power BI är ett mått en beräkning i DAX som får sitt svar i den filterkontext som visualiseringen har. En beräknad kolumn räknas däremot en gång per rad och ligger kvar. Summan av belopp ska vara ett mått om du vill att den ska bli olika saker för Brf Exempellunden och för hela beståndet.",
      },
      { t: "code", text: "Summa belopp = SUM ( faktura[belopp] )\n\nObetalt = CALCULATE ( [Summa belopp], faktura[status] = \"obetald\" )" },
      {
        t: "p",
        text: "SUM lägger ihop kolumnen. CALCULATE räknar samma mått med ett extra filter. Formlerna är den vanliga DAX-formen. De är inte en hel kurs. Testa dem mot övningsdatabasen: obetalt på fakturor ska bli 95 500 kr om alla fyra föreningar är med och inget annat filter ligger på.",
      },
      {
        t: "p",
        text: "Andel obetalt är obetalt delat med summan av allt. Nämnaren får inte vara noll. Och om sidan redan är filtrerad på obetald blir andelen 100 procent, vilket inte säger att hela beståndet är obetalt. Skriv vad måttet ska betyda i en mening innan du döper det.",
      },
      {
        t: "note",
        text: "Ett mått med ett luddigt namn, till exempel Belopp2, går inte att granska. Döp det efter frågan: Obetalt fakturabelopp.",
      },
    ],
    questionIds: ["q-mat-1", "q-mat-2", "q-mat-3"],
  },
  {
    id: "an-uppfoljning",
    trackId: "analys",
    level: "nyborjare",
    title: "Från utdrag till månadsuppföljning",
    minutes: 6,
    lede: "Systemekonomen äger kedjan: utdrag, kontroll, modell, och en siffra någon annan kan uppdatera.",
    blocks: [
      {
        t: "p",
        text: "En vanlig månad i förvaltningen börjar i ekonomisystemet, inte i diagrammet. Ta ut reskontra eller huvudbok. Kontrollera att kolumnerna är de du tror: datum, konto, belopp, förening, status. Stäm en totalsumma mot systemet innan du bygger vidare. Behåll originalfilen.",
      },
      {
        t: "ul",
        items: [
          "Excel och en pivottabell räcker när frågan är engångs: vad är obetalt just nu?",
          "En datamodell lönar sig när samma frågor kommer varje månad och flera ska se samma filter.",
          "Klistra inte värden över formler om någon annan ska uppdatera filen. Då dör spåret till källan.",
          "Skriv källa, datum för utdraget och vilka filter som gäller. En siffra utan det går inte att försvara på styrelsemötet.",
        ],
      },
      {
        t: "p",
        text: "Avvikelse är intressant först när basen är rätt. Obetalt på 95 500 kr i övningsdatan är ett påhittat facit. I en riktig förening är facit reskontran, inte det tal modellen råkade visa.",
      },
      {
        t: "note",
        text: "Lösenord, personnummer och fullständiga medlemsregister hör inte hemma i en arbetsbok som mejlas runt. Mer om det finns i spåret om AI och ansvar. Analysen ska gå att dela utan att lämna ut mer än frågan kräver.",
      },
    ],
    questionIds: ["q-upp-1", "q-upp-2", "q-upp-3"],
  },
  ...moreAnalysisLessons,
];

analysisQuestions.push(...moreAnalysisQuestions);
