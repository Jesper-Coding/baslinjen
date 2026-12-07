import type { JournalExercise, Lesson, Question } from "./types";
import {
  accountingAdvancedLessons,
  accountingMellanLessons,
  moreAccountingQuestions,
  moreJournals,
} from "./accounting-more";

const bank = { id: "1930", label: "1930 Företagskonto" };
const lev = { id: "2440", label: "2440 Leverantörsskulder" };
const kund = { id: "1510", label: "1510 Kundfordringar" };
const fors25 = { id: "3001", label: "3001 Försäljning inom Sverige, 25 % moms" };
const forsFri = { id: "3004", label: "3004 Försäljning inom Sverige, momsfri" };
const utMoms = { id: "2611", label: "2611 Utgående moms, 25 %" };
const inMoms = { id: "2641", label: "2641 Debiterad ingående moms" };
const kontor = { id: "6110", label: "6110 Kontorsmateriel" };
const it = { id: "6540", label: "6540 IT-tjänster" };
const forut = { id: "1730", label: "1730 Förutbetalda försäkringspremier" };
const forsakring = { id: "6310", label: "6310 Företagsförsäkringar" };
const revision = { id: "6420", label: "6420 Ersättningar till revisor" };
const upplupenRev = { id: "2992", label: "2992 Beräknat arvode för revision" };

export const journalExercises: JournalExercise[] = [
  {
    id: "j-betala-lev",
    title: "Betala en leverantörsskuld",
    prompt:
      "En leverantörsfaktura på 8 000 kr är redan bokförd som skuld. Nu betalas den från företagskontot. Bokför själva betalningen, inte den ursprungliga fakturan.",
    accounts: [bank, lev, kund, fors25, inMoms],
    lines: [
      { side: "debet", account: "2440", amount: 8000 },
      { side: "kredit", account: "1930", amount: 8000 },
    ],
    explanation:
      "Skulden på 2440 minskar i debet. Pengarna på 1930 minskar i kredit. Själva kostnaden bokfördes när fakturan kom, och ska inte bokföras igen.",
  },
  {
    id: "j-kund-betalar",
    title: "Kunden betalar en faktura",
    prompt: "En kund betalar 12 500 kr till företagskontot. Beloppet låg som kundfordran. Bokför inbetalningen.",
    accounts: [bank, kund, lev, fors25, utMoms],
    lines: [
      { side: "debet", account: "1930", amount: 12500 },
      { side: "kredit", account: "1510", amount: 12500 },
    ],
    explanation:
      "Företagskontot ökar i debet. Kundfordran minskar i kredit. Intäkten och momsen bokfördes när fakturan skickades, inte när pengarna kommer.",
  },
  {
    id: "j-kontor",
    title: "Kontorsmaterial utan moms i exemplet",
    prompt:
      "Förenkla övningen: kontorsmaterial för 600 kr betalas direkt från företagskontot. I exemplet är beloppet utan moms, så att du bara övar kontoklass. Riktigt kontorsmaterial har oftast 25 % moms. Den kommer i momslektionen.",
    accounts: [kontor, bank, lev, kund, inMoms],
    lines: [
      { side: "debet", account: "6110", amount: 600 },
      { side: "kredit", account: "1930", amount: 600 },
    ],
    explanation:
      "6110 ligger i kontoklass 6, övriga externa kostnader, och ökar i debet. Företagskontot minskar i kredit. Exemplet utelämnar moms med flit.",
  },
  {
    id: "j-forsaljning",
    title: "Försäljning på faktura, 25 %",
    prompt:
      "Ett bolag fakturerar en tjänst: 10 000 kr plus 25 % moms. Kunden har inte betalat. Bokför kundfordran, försäljning och utgående moms.",
    accounts: [kund, fors25, utMoms, bank, inMoms, lev],
    lines: [
      { side: "debet", account: "1510", amount: 12500 },
      { side: "kredit", account: "3001", amount: 10000 },
      { side: "kredit", account: "2611", amount: 2500 },
    ],
    explanation:
      "Kunden ska betala 12 500 kr, så 1510 debiteras med brutto. Intäkten 10 000 kr krediteras 3001. Momsen 2 500 kr är en skuld till staten och krediteras 2611. Debet och kredit är båda 12 500 kr.",
  },
  {
    id: "j-inkop",
    title: "IT-tjänst på faktura, 25 %",
    prompt:
      "En faktura på IT-tjänster: 8 000 kr plus 25 % moms, inte betald. Bokför kostnaden, ingående moms och leverantörsskulden.",
    accounts: [it, inMoms, lev, bank, utMoms, fors25],
    lines: [
      { side: "debet", account: "6540", amount: 8000 },
      { side: "debet", account: "2641", amount: 2000 },
      { side: "kredit", account: "2440", amount: 10000 },
    ],
    explanation:
      "Kostnaden exklusive moms debiteras 6540 IT-tjänster. Avdragsgill ingående moms debiteras 2641. Hela beloppet att betala, 10 000 kr, krediteras 2440.",
  },
  {
    id: "j-momsfri",
    title: "Momsfri inbetalning",
    prompt:
      "4 500 kr betalas in på företagskontot för en momsfri försäljning inom Sverige. Använd 3004. Ingen momsrad.",
    accounts: [bank, forsFri, fors25, utMoms, kund],
    lines: [
      { side: "debet", account: "1930", amount: 4500 },
      { side: "kredit", account: "3004", amount: 4500 },
    ],
    explanation:
      "Banken ökar i debet och den momsfria intäkten ökar i kredit på 3004. Exemplet kan vara en undantagen tjänst, till exempel försäkring, i ett tjänstebolag. En bostadsrättsförenings årsavgift är normalt också momsfri, men vilket intäktskonto föreningen använder står i dess egen kontoplan. Det kan vara ett konto i grupp 3910 i stället för 3004.",
  },
  {
    id: "j-forut",
    title: "Försäkring som gäller hela året",
    prompt:
      "En försäkringspremie på 12 000 kr betalas från företagskontot i januari och gäller hela året. Bokför den ännu inte som kostnad. Lägg den som förutbetald kostnad.",
    accounts: [forut, bank, forsakring, lev, inMoms],
    lines: [
      { side: "debet", account: "1730", amount: 12000 },
      { side: "kredit", account: "1930", amount: 12000 },
    ],
    explanation:
      "1730 är en tillgång: bolaget har betalat för skydd som ännu inte förbrukats. Kostnaden fördelas över året i nästa steg. Premien i exemplet är momsfri, vilket stämmer med att försäkringstjänster normalt är undantagna från moms. Samma konto används i ett handelsföretag, ett tjänstebolag och en förening.",
  },
  {
    id: "j-manad",
    title: "En månad av försäkringen",
    prompt: "En tolftedel av premien på 12 000 kr har gått. Bokför månadens kostnad och minska den förutbetalda posten.",
    accounts: [forsakring, forut, bank, lev, upplupenRev],
    lines: [
      { side: "debet", account: "6310", amount: 1000 },
      { side: "kredit", account: "1730", amount: 1000 },
    ],
    explanation:
      "12 000 / 12 = 1 000 kr blir kostnad på 6310. Tillgången 1730 minskar i kredit. Företagskontot rörs inte den här månaden. Betalningen är redan gjord.",
  },
  {
    id: "j-revision",
    title: "Upplupet revisionsarvode",
    prompt:
      "Bokslutet behöver ett beräknat revisionsarvode på 15 000 kr. Fakturan har inte kommit. Bokför kostnaden exklusive moms mot det särskilda upplupningskontot. Momsen tas med när fakturan kommer, om den är avdragsgill.",
    accounts: [revision, upplupenRev, lev, bank, inMoms],
    lines: [
      { side: "debet", account: "6420", amount: 15000 },
      { side: "kredit", account: "2992", amount: 15000 },
    ],
    explanation:
      "Kostnaden hör till året som gått, så 6420 debiteras. Skulden är beräknad och krediteras 2992 Beräknat arvode för revision, inte 2440, eftersom någon faktura inte finns ännu.",
  },
];

export const accountingQuestions: Question[] = [
  {
    id: "q-deb-1",
    prompt: "En tillgång ökar. Vilken sida används?",
    choices: [
      { id: "a", text: "Debet" },
      { id: "b", text: "Kredit" },
      { id: "c", text: "Båda sidor med samma konto och samma belopp" },
      { id: "d", text: "Ingen sida. Tillgångar bokförs bara i årsredovisningen." },
    ],
    correctId: "a",
    explanation: "Kontoklass 1 ökar i debet och minskar i kredit. Företagskontot är en tillgång. Inbetalning debiterar 1930.",
  },
  {
    id: "q-deb-2",
    prompt: "Vad måste gälla i varje verifikation?",
    choices: [
      { id: "a", text: "Summan i debet ska vara lika med summan i kredit." },
      { id: "b", text: "Det får bara finnas debet." },
      { id: "c", text: "Kredit får vara högst hälften av debet." },
      { id: "d", text: "Varje konto ska användas exakt en gång per år." },
    ],
    correctId: "a",
    explanation: "Dubbel bokföring betyder att varje affärshändelse bokförs på minst två konton och att sidorna tar ut varandra. Differensen är ett fel, inte en avrundning att lämna.",
  },
  {
    id: "q-deb-3",
    prompt: "En intäkt ökar. Var bokförs ökningen?",
    choices: [
      { id: "a", text: "I kredit" },
      { id: "b", text: "I debet" },
      { id: "c", text: "Alltid på 1930" },
      { id: "d", text: "På samma sida som en kostnad ökar" },
    ],
    correctId: "a",
    explanation: "Intäkter i kontoklass 3 ökar i kredit. Kostnader ökar i debet. Det är därför en försäljning krediterar 3001 och debiterar bank eller kundfordran.",
  },
  {
    id: "q-bas-1",
    prompt: "Vilken kontoklass innehåller tillgångar?",
    choices: [
      { id: "a", text: "Klass 1" },
      { id: "b", text: "Klass 3" },
      { id: "c", text: "Klass 5–6" },
      { id: "d", text: "Klass 8" },
    ],
    correctId: "a",
    explanation: "BAS-kontoplanen har klass 1 för tillgångar och klass 2 för eget kapital och skulder. Klass 3–8 är resultatkonton. Det beskriver BAS-kontogruppen i kontoplanens grundschema.",
  },
  {
    id: "q-bas-2",
    prompt: "Vad betyder de två första siffrorna i ett fyrsiffrigt konto?",
    choices: [
      { id: "a", text: "Kontogruppen, till exempel 19 för kassa och bank." },
      { id: "b", text: "Momssatsen." },
      { id: "c", text: "Verifikationsnumret." },
      { id: "d", text: "Räkenskapsåret." },
    ],
    correctId: "a",
    explanation: "Första siffran är kontoklassen och de två första är kontogruppen. 1930 ligger i grupp 19. 2440 ligger i grupp 24.",
  },
  {
    id: "q-bas-3",
    prompt: "Vilket konto är leverantörsskulder i BAS 2026?",
    choices: [
      { id: "a", text: "2440" },
      { id: "b", text: "1510" },
      { id: "c", text: "1930" },
      { id: "d", text: "3001" },
    ],
    correctId: "a",
    explanation: "2440 är leverantörsskulder. 1510 är kundfordringar, 1930 är företagskonto och 3001 är försäljning inom Sverige med 25 % moms.",
  },
  {
    id: "q-ver-1",
    prompt: "Vad är en verifikation enligt bokföringslagen?",
    choices: [
      { id: "a", text: "Underlaget som visar en affärshändelse eller en annan bokföringspost." },
      { id: "b", text: "Själva årsredovisningen." },
      { id: "c", text: "Ett valfritt minnesanteckning som kan sakna belopp." },
      { id: "d", text: "Bara kontoutdraget, aldrig fakturan." },
    ],
    correctId: "a",
    explanation: "5 kap. 6 § bokföringslagen kräver en verifikation för varje affärshändelse. Det kan vara en mottagen faktura eller ett underlag som företaget själv ställer samman.",
  },
  {
    id: "q-ver-2",
    prompt: "Vilken uppgift ska en verifikation innehålla?",
    choices: [
      { id: "a", text: "När den sammanställdes, när affärshändelsen inträffade, vad den avser, belopp, motpart och ett verifikationsnummer eller annat identifieringstecken." },
      { id: "b", text: "Bara beloppet." },
      { id: "c", text: "Styrelsens underskrift på varje leverantörsfaktura." },
      { id: "d", text: "Kundens personnummer, även när motparten är ett företag." },
    ],
    correctId: "a",
    explanation: "Det följer 5 kap. 7 § bokföringslagen. Motparten ska gå att identifiera. Ett personnummer är inte ett allmänt krav på varje faktura.",
  },
  {
    id: "q-ver-3",
    prompt: "Får flera likartade affärshändelser ha en gemensam verifikation?",
    choices: [
      { id: "a", text: "Ja. Lagen tillåter en gemensam verifikation för flera likartade affärshändelser." },
      { id: "b", text: "Nej. Varje krona måste ha ett eget papper." },
      { id: "c", text: "Bara om beloppet är under 100 kr." },
      { id: "d", text: "Bara i enskild firma, aldrig i en förening." },
    ],
    correctId: "a",
    explanation: "5 kap. 6 § bokföringslagen tillåter gemensam verifikation för flera likartade affärshändelser. Sambandet mellan underlaget och bokföringen ska ändå gå att följa.",
  },
  {
    id: "q-moms-1",
    prompt: "Vilka momssatser finns i Sverige 2026?",
    choices: [
      { id: "a", text: "25 %, 12 % och 6 %, plus sådant som är undantaget från moms." },
      { id: "b", text: "Bara 25 %." },
      { id: "c", text: "20 %, 10 % och 5 %." },
      { id: "d", text: "25 % på allt utom löner, som har 12 %." },
    ],
    correctId: "a",
    explanation: "Normalsatsen är 25 %. 12 % och 6 % är reducerade satser. Vissa transaktioner, till exempel försäkringstjänster och upplåtelse av bostad, är undantagna. Källa: Skatteverket.",
  },
  {
    id: "q-moms-2",
    prompt: "Ett pris är 12 500 kr inklusive 25 % moms. Hur stor är momsen?",
    choices: [
      { id: "a", text: "2 500 kr. Momsen är 20 % av priset inklusive moms." },
      { id: "b", text: "3 125 kr, alltså 25 % av 12 500 kr." },
      { id: "c", text: "12 500 kr." },
      { id: "d", text: "750 kr, alltså 6 %." },
    ],
    correctId: "a",
    explanation: "25 % räknas på nettot. I ett pris inklusive 25 % moms är momsandelen 20 %. 12 500 × 0,20 = 2 500, och nettot är 10 000. Skatteverket anger just de andelarna: 20 % av priset vid 25 % moms.",
  },
  {
    id: "q-moms-3",
    prompt: "Hur bokförs utgående moms på en svensk försäljning med 25 % moms, enligt BAS 2026?",
    choices: [
      { id: "a", text: "I kredit på 2611, tillsammans med intäkten på 3001 och fordran eller bank i debet." },
      { id: "b", text: "I debet på 2641 och kredit på 1930, utan intäkt." },
      { id: "c", text: "Bara som en anteckning utanför verifikationen." },
      { id: "d", text: "På 1510, eftersom moms är en kundfordran." },
    ],
    correctId: "a",
    explanation: "2611 är utgående moms på försäljning inom Sverige, 25 %. 2641 är ingående moms. 2650 är redovisningskontot när momsen ska redovisas.",
  },
  {
    id: "q-per-1",
    prompt: "Vad är en förutbetald kostnad?",
    choices: [
      { id: "a", text: "Något ni har betalat men ännu inte förbrukat. Den ligger som tillgång tills den kostnadsförs." },
      { id: "b", text: "En intäkt som aldrig ska bokföras." },
      { id: "c", text: "En leverantörsskuld som redan är betald." },
      { id: "d", text: "Moms som ska betalas in nästa månad." },
    ],
    correctId: "a",
    explanation: "Premien som gäller hela året är ett exempel. 1730 debiteras vid betalningen. Varje månad flyttas en del till 6310.",
  },
  {
    id: "q-per-2",
    prompt: "Revisionen avser i år, men fakturan kommer i januari. Vad gör du i bokslutet?",
    choices: [
      { id: "a", text: "Bokför en upplupen kostnad så att årets resultat bär kostnaden." },
      { id: "b", text: "Väntar och låter hela kostnaden belasta nästa år, oavsett vad den avser." },
      { id: "c", text: "Bokför den som intäkt." },
      { id: "d", text: "Lägger den på 1930 i debet och kredit med samma belopp." },
    ],
    correctId: "a",
    explanation: "Kostnaden hör till det år arbetet avser. 6420 debiteras och 2992 Beräknat arvode för revision krediteras tills fakturan kommer.",
  },
  {
    id: "q-per-3",
    prompt: "En kund har betalat januaris serviceavgift redan i december. Var hör beloppet hemma i december?",
    choices: [
      { id: "a", text: "Som förutbetald intäkt, en skuld, tills januari kommer." },
      { id: "b", text: "Som årets hela intäkt i december." },
      { id: "c", text: "Som en tillgång i klass 1 utan motkonto." },
      { id: "d", text: "Det ska inte bokföras förrän styrelsen säger till i mars." },
    ],
    correctId: "a",
    explanation: "Pengarna har kommit, men intäkten avser januari. BAS-gruppen är 2970 Förutbetalda intäkter. Ett tjänstebolag kan ligga på gruppkontot. 2972 Förutbetalda medlemsavgifter är underkontot när det är en bostadsrättsförenings avgift. Skulden minskas när perioden kommer.",
  },
  {
    id: "q-res-1",
    prompt: "Vad är kundreskontran?",
    choices: [
      { id: "a", text: "En specifikation av kundfordringarna per kund. Summan ska stämma med 1510." },
      { id: "b", text: "Listan över anställda." },
      { id: "c", text: "Kontoutdraget från banken." },
      { id: "d", text: "En pivottabell som ersätter verifikationerna." },
    ],
    correctId: "a",
    explanation: "Reskontran är detaljen bakom huvudboken. 1510 ska vara lika med summan av öppna kundfakturor. Leverantörsreskontran stäms på samma sätt mot 2440.",
  },
  {
    id: "q-res-2",
    prompt: "Kundreskontran visar 10 000 + 25 000 + 5 000 kr. Konto 1510 visar 40 000 kr. Stämmer avstämningen?",
    choices: [
      { id: "a", text: "Ja. Båda är 40 000 kr." },
      { id: "b", text: "Nej. Differensen är 40 000 kr." },
      { id: "c", text: "Ja, om minst en faktura är betald." },
      { id: "d", text: "Det går inte att stämma av utan momsdeklarationen." },
    ],
    correctId: "a",
    explanation: "10 000 + 25 000 + 5 000 = 40 000. När summorna är lika finns ingen differens att förklara. Är huvudboken 42 000 kr är differensen 2 000 kr och den ska hittas före bokslutet.",
  },
  {
    id: "q-res-3",
    prompt: "Vad jämförs i en bankavstämning?",
    choices: [
      { id: "a", text: "Kontoutdraget med bokföringen på företagskontot, ofta 1930." },
      { id: "b", text: "Lönerna med momsdeklarationen." },
      { id: "c", text: "Bara de konton som slutar på 0." },
      { id: "d", text: "Årets resultat med aktiekapitalet." },
    ],
    correctId: "a",
    explanation: "Varje post på kontoutdraget ska gå att hitta i bokföringen, och tvärtom. Utestående betalningar förklarar en tillfällig skillnad. En oförklarad skillnad är ett fel.",
  },
  {
    id: "q-bok-1",
    prompt: "Hur avslutar ett aktiebolag räkenskapsåret, jämfört med en liten enskild firma?",
    choices: [
      { id: "a", text: "Aktiebolaget upprättar en årsredovisning. En liten enskild firma under bokföringslagens omsättningsgräns kan använda förenklat årsbokslut. En ekonomisk förening, till exempel en bostadsrättsförening, upprättar också årsredovisning." },
      { id: "b", text: "Alla, även det stora aktiebolaget, använder förenklat årsbokslut." },
      { id: "c", text: "Aktiebolaget behöver inte avsluta böckerna om omsättningen är oförändrad." },
      { id: "d", text: "Bara med en momsdeklaration." },
    ],
    correctId: "a",
    explanation: "Aktiebolag och ekonomiska föreningar avslutar med årsredovisning. Förenklat årsbokslut är ett undantag för en liten enskild näringsidkare under gränsen i bokföringslagen. Gränsen har länge varit 3 miljoner kronor. Kontrollera beloppet för året du stänger.",
  },
  {
    id: "q-bok-2",
    prompt: "Vilket regelverk ska en bostadsrättsförening använda för räkenskapsår som börjar efter den 31 december 2025, och vad kan ett mindre aktiebolag välja?",
    choices: [
      { id: "a", text: "Föreningen ska använda K3, BFNAR 2012:1. Ett mindre onoterat aktiebolag får ofta välja K2 eller K3. BAS är kontoplanen, inte regelverket." },
      { id: "b", text: "K2 för föreningen, även om året börjar 2026." },
      { id: "c", text: "Inget K-regelverk. BAS räcker som regelverk." },
      { id: "d", text: "Bara stadgarna, inte årsredovisningslagen." },
    ],
    correctId: "a",
    explanation: "Bokföringsnämnden anger att alla bostadsrättsföreningar ska upprätta årsredovisning enligt K3 för räkenskapsår som inleds efter den 31 december 2025. Ett mindre onoterat aktiebolag får ofta välja K2, BFNAR 2016:10, eller K3. BAS är kontoplanen, inte regelverket.",
  },
  {
    id: "q-bok-3",
    prompt: "Hur länge ska räkenskapsinformationen sparas, enligt Bokföringsnämndens sammanfattning av lagen?",
    choices: [
      { id: "a", text: "I sju år." },
      { id: "b", text: "Till nästa årsstämma." },
      { id: "c", text: "I ett år." },
      { id: "d", text: "Tills fakturan är betald." },
    ],
    correctId: "a",
    explanation: "Bokföringsnämnden sammanfattar kravet så: räkenskapsinformationen ska arkiveras i ordnat skick i Sverige i sju år. Det gäller även digitala verifikationer.",
  },
];

export const accountingLessons: Lesson[] = [
  {
    id: "red-debet",
    trackId: "redovisning",
    level: "nyborjare",
    title: "Debet, kredit och lika belopp",
    video: { sv: "videos/red-01-debet.sv.mp4" },
    minutes: 6,
    lede: "Varje affärshändelse bokförs på minst två konton, och sidorna ska vara lika.",
    blocks: [
      {
        t: "p",
        text: "Debet är den vänstra sidan och kredit den högra. Det är inte samma sak som plus och minus i vardagsspråk. Ett konto ökar på den ena sidan och minskar på den andra.",
      },
      {
        t: "ul",
        items: [
          "Tillgångar, klass 1, ökar i debet och minskar i kredit.",
          "Eget kapital och skulder, klass 2, ökar i kredit och minskar i debet.",
          "Intäkter ökar i kredit.",
          "Kostnader ökar i debet.",
        ],
      },
      {
        t: "p",
        text: "Betalar Exempelboden AB, ett påhittat handelsföretag, en leverantörsskuld från banken minskar två saker: skulden och pengarna. Skulden minskar i debet. Bankkontot minskar i kredit. Summan på båda sidor är densamma, till exempel 8 000 kr. Samma sidor gäller i ett tjänstebolag, ett tillverkande bolag och en enskild firma, och också i en bostadsrättsförening.",
      },
      {
        t: "note",
        text: "Om debet och kredit inte är lika är verifikationen inte klar. Differensen ska inte parkeras på ett slaskkonto utan att du vet vad den är.",
      },
    ],
    journalIds: ["j-betala-lev", "j-kund-betalar"],
    questionIds: ["q-deb-1", "q-deb-2", "q-deb-3"],
  },
  {
    id: "red-bas",
    trackId: "redovisning",
    level: "nyborjare",
    title: "BAS-kontoplanen",
    minutes: 6,
    lede: "BAS är den vanliga svenska kontoplanen. Första siffran talar om vad kontot är.",
    blocks: [
      {
        t: "p",
        text: "BAS-kontogruppen delar kontoplanen i åtta klasser. Klass 1 är tillgångar. Klass 2 är eget kapital och skulder. Klass 3 är intäkter. Klass 4 är kostnader för varor, material och vissa köpta tjänster. Klass 5 och 6 är övriga externa kostnader. Klass 7 är personal, avskrivningar med mera. Klass 8 är finansiella poster, skatt och årets resultat. Klassen 0 och 9 används utanför den formella planen, för tilläggsuppgifter respektive internredovisning.",
      },
      {
        t: "table",
        caption: "Konto som återkommer i övningarna. Namnen följer BAS 2026.",
        headers: ["Konto", "Namn"],
        rows: [
          ["1510", "Kundfordringar"],
          ["1630", "Avräkning för skatter och avgifter (skattekonto)"],
          ["1930", "Företagskonto"],
          ["2440", "Leverantörsskulder"],
          ["2611", "Utgående moms, 25 %, försäljning inom Sverige"],
          ["2641", "Debiterad ingående moms"],
          ["3001", "Försäljning inom Sverige, 25 % moms"],
          ["3004", "Försäljning inom Sverige, momsfri"],
          ["6110", "Kontorsmateriel"],
        ],
      },
      {
        t: "p",
        text: "Ett konto har fyra siffror. 1930: klassen är 1, gruppen är 19. Slutar numret med 00 är det ett gruppkonto. Ett företag eller en förening väljer hur finfördelad planen ska vara, men håller sig till strukturen så att rapporter går att jämföra.",
      },
      {
        t: "p",
        text: "Klasserna är desamma för ett aktiebolag, en enskild firma och en förening. Eget kapital ser olika ut. Ett aktiebolag har aktiekapital på 2081 och balanserad vinst på 2091. En enskild firma har inget aktiekapital. Egna insättningar och egna uttag ligger i grupp 2010. Underkontona heter ofta 2013 och 2018, men följ bolagets kontoplan och BAS för året, eftersom namnen kan skilja. En bostadsrättsförening har medlemsinsatser på 2083, inte aktiekapital på 2081.",
      },
      {
        t: "note",
        text: "Hur en underhållsfond redovisas beror på stadgarna och på K3, särskilt kapitel 38. Det är föreningens post, inte ett vanligt aktiebolags. 2087 är bunden överkursfond, inte underhållsfonden. Gissa inte kontot. Läs bolagets eller föreningens kontoplan.",
      },
    ],
    journalIds: ["j-kontor"],
    questionIds: ["q-bas-1", "q-bas-2", "q-bas-3"],
  },
  {
    id: "red-ver",
    trackId: "redovisning",
    level: "nyborjare",
    title: "Verifikationer",
    minutes: 5,
    lede: "Ingen bokföringspost utan ett underlag som går att följa.",
    blocks: [
      {
        t: "p",
        text: "Bokföringslagen kräver en verifikation för varje affärshändelse. Har företaget tagit emot uppgiften, till exempel en leverantörsfaktura eller en fil från banken, ska den användas som verifikation. Saknas ett mottaget underlag får företaget ställa samman verifikationen själv. Det behövs bland annat vid bokslutsposter.",
      },
      {
        t: "p",
        text: "Enligt 5 kap. 7 § ska verifikationen ange när den sammanställdes, när affärshändelsen inträffade, vad den avser, belopp och motpart. Den ska ha ett verifikationsnummer eller annat identifieringstecken, och det ska gå att se sambandet med den bokförda posten. I förekommande fall ska det också framgå vilka handlingar som ligger till grund och var de finns.",
      },
      {
        t: "ul",
        items: [
          "Flera likartade affärshändelser får dokumenteras i en gemensam verifikation.",
          "Nummerserien är i praktiken obruten, ofta per år. Lagen kräver ett identifieringstecken, inte ett visst nummersystem.",
          "Uppgifterna ska vara varaktiga. De får inte gå att radera så att underlaget blir oläsligt.",
        ],
      },
      {
        t: "note",
        text: "Ett mejl som säger \"bokför 10 000 någonstans\" är inte en verifikation. Det saknar vad affärshändelsen avser och ofta motpart och underlag.",
      },
    ],
    questionIds: ["q-ver-1", "q-ver-2", "q-ver-3"],
  },
  {
    id: "red-moms",
    trackId: "redovisning",
    level: "nyborjare",
    title: "Moms: 25, 12 och 6 procent",
    minutes: 7,
    lede: "Moms är inte en kostnad i den momspliktiga affären. Den är en skuld eller en fordran mot staten.",
    blocks: [
      {
        t: "p",
        text: "Normalsatsen är 25 %. Den gäller de flesta varor och tjänster. 12 % gäller bland annat restaurang- och cateringtjänster, rumsuthyrning och vissa reparationer. 6 % gäller bland annat böcker, tidningar och persontransporter. Från den 1 april 2026 är momsen på livsmedel 6 %. Fram till dess var den normalt 12 %. Restaurangtjänster är fortsatt 12 %. Det är Skatteverkets satser.",
      },
      {
        t: "p",
        text: "Pålägg på netto: 10 000 × 0,25 = 2 500. Att betala: 12 500. Baklänges ur ett pris inklusive moms är andelarna 20 % vid 25 % moms, cirka 10,71 % vid 12 % och cirka 5,66 % vid 6 %. 12 500 × 0,20 = 2 500. Att ta 25 % av bruttobeloppet ger för mycket moms.",
      },
      { t: "h", text: "Så bokförs den" },
      {
        t: "ul",
        items: [
          "Utgående moms 25 % på svensk försäljning: kredit 2611. Intäkten på 3001 är netto.",
          "Ingående moms: debet 2641, om den är avdragsgill. Kostnaden bokförs netto.",
          "2650 är redovisningskontot för moms.",
          "Inbetalning till skattekontot från banken: debet 1630, kredit 1930.",
        ],
      },
      {
        t: "p",
        text: "Ett handelsföretag bokför varuförsäljning inom Sverige på 3001 när satsen är 25 procent, och på 3003 när det är livsmedel med 6 procent från den 1 april 2026. Ett tjänstebolag bokför IT-tjänster med 25 procent och en restaurangtjänst med 12 procent. Ett tillverkande bolag bokför normalt försäljning av sina varor med 25 procent. Försäkring är undantagen. Ingående moms är avdragsgill när köpet hör till den momspliktiga verksamheten. Den bedömningen är inte automatisk för varje kvitto.",
      },
      {
        t: "p",
        text: "En bostadsrättsförening är ett särskilt fall, inte mallen för bolagen. Månadsavgiften för bostaden är undantagen, och föreningen gör normalt inte avdrag för moms som hör till den upplåtelsen. El, gas, vatten och värme efter faktisk förbrukning ska däremot ha moms. Hyr föreningen ut en lokal för stadigvarande momspliktig verksamhet kan frivillig beskattning bli aktuell. Skatteverket beskriver villkoren.",
      },
      {
        t: "note",
        text: "Skatteverket anser att uthyrning av parkeringsplats i de flesta fall är momspliktig med 25 %. Myndigheten har sagt att den ändrade bedömningen börjar användas på myndighetens initiativ från den 1 april 2027. Det finns undantag om platsen är underordnad bostaden. Läs ställningstagandet innan ni ändrar avgiften. Den här lektionen betygsätter inte det gränsfallet.",
      },
    ],
    journalIds: ["j-forsaljning", "j-inkop", "j-momsfri"],
    questionIds: ["q-moms-1", "q-moms-2", "q-moms-3"],
  },
  {
    id: "red-period",
    trackId: "redovisning",
    level: "mellan",
    title: "Periodisering",
    minutes: 6,
    lede: "Kostnad och intäkt ska ligga i den period de hör till, inte bara i den månad pengarna rör sig.",
    blocks: [
      {
        t: "p",
        text: "Betalar ett bolag en årspremie i januari har det fått ett skydd som räcker tolv månader. Hela beloppet är inte januaris kostnad. Exempelboden AB, handelsföretaget, och ett tjänstebolag gör samma periodisering. Och ett arvode som avser december är decembers kostnad även om fakturan kommer i januari. En bostadsrättsförening periodiserar på samma sätt.",
      },
      {
        t: "table",
        headers: ["Läge", "Typ", "Exempel i BAS"],
        rows: [
          ["Betald, ännu inte förbrukad", "Tillgång", "1730 Förutbetalda försäkringspremier"],
          ["Förbrukad, faktura saknas", "Skuld", "2992 Beräknat arvode för revision"],
          ["Intäkt betald i förväg", "Skuld", "2970 Förutbetalda intäkter. 2972 är underkonto för medlemsavgifter."],
          ["Intäkt utförd, inte fakturerad", "Fordran", "1790 Övriga förutbetalda kostnader och upplupna intäkter"],
        ],
      },
      {
        t: "p",
        text: "Premien 12 000 kr debiterar 1730 och krediterar 1930. Varje månad debiteras 6310 med 1 000 kr och 1730 krediteras med 1 000 kr. Efter tolv månader är tillgången noll och kostnaden fördelad.",
      },
      {
        t: "note",
        text: "Periodisering är inte ett sätt att flytta ett resultat till ett år där det ser bättre ut. Posten ska gå att förklara: vad den avser, hur beloppet är räknat och när den löses upp.",
      },
    ],
    journalIds: ["j-forut", "j-manad", "j-revision"],
    questionIds: ["q-per-1", "q-per-2", "q-per-3"],
  },
  {
    id: "red-reskontra",
    trackId: "redovisning",
    level: "mellan",
    title: "Reskontra och avstämning",
    minutes: 6,
    lede: "Huvudboken visar summan. Reskontran visar vilka poster summan består av.",
    blocks: [
      {
        t: "p",
        text: "Kundreskontran listar öppna kundfakturor. Summan ska vara lika med 1510 Kundfordringar. Ett handelsföretag som Exempelboden AB har många sådana fakturor. Ett tjänstebolag har färre, men samma avstämning. Leverantörsreskontran listar det bolaget ska betala, material i ett tillverkande bolag lika väl som hyra i ett tjänstebolag. Summan ska vara lika med 2440. Stämmer det inte är antingen en post bokförd fel, en betalning hamnad på fel faktura, eller en bokning gjord direkt på huvudkontot utan att reskontran uppdaterades.",
      },
      {
        t: "p",
        text: "Bankavstämning jämför kontoutdraget med 1930. Bocka av det som finns på båda ställena. Kvar blir utestående poster: en betalning som banken inte hunnit med, eller en post i böckerna som inte finns på banken. Den senare ska förklaras, inte bara lämnas.",
      },
      {
        t: "p",
        text: "Momsavstämning jämför 2611, 2641 och 2650 med momsdeklarationen. Redovisningskontot 2650 samlar det som ska betalas eller fås tillbaka. Inbetalningen till skattekontot bokförs mot 1630, inte genom att radera momsskulden utan spår.",
      },
      { t: "h", text: "Löner och arbetsgivaravgifter" },
      {
        t: "p",
        text: "Ett tjänstebolag bokför ofta löner till tjänstemän på 7210. Ett tillverkande bolag bokför kollektivanställda på 7010. Exemplet är ett tjänstebolag med bruttolön 30 000 kr. Preliminärskatten är satt till 9 000 kr bara för att verifikationen ska gå jämnt ut. Den verkliga skatten kommer från Skatteverkets tabell, eller från ett beslut om jämkning, och är inte 30 procent för alla. Nettolönen blir då 21 000 kr. Den allmänna arbetsgivaravgiften har under flera år varit 31,42 procent av kontant bruttolön. 30 000 × 0,3142 = 9 426 kr. Nedsättning finns för unga och äldre, och åldersgränserna flyttas. Använd Skatteverkets sats för personen och året. Exemplet räknar den fulla satsen för att visa kontona, inte för att säga att varje anställd har den.",
      },
      {
        t: "table",
        caption: "Två verifikationer i exemplet. Kontonamnen är de vanliga i BAS. Följ bolagets egen plan om den har delat kontona.",
        headers: ["Verifikation", "Debet", "Kredit"],
        rows: [
          ["Lön", "7210 med 30 000", "2710 Personalskatt 9 000 och 1930 med 21 000"],
          ["Arbetsgivaravgift", "7510 Lagstadgade sociala avgifter 9 426", "2731 Avräkning lagstadgade sociala avgifter 9 426"],
        ],
      },
      {
        t: "p",
        text: "När skatten och avgifterna betalas stäms 2710 och 2731 mot arbetsgivardeklarationen. Betalningen går ofta via 1630, samma skattekonto som momsen, och sedan mot 1930 när pengarna lämnar banken. Deklarationen lämnas normalt varje månad. Upplupen semesterlön och arbetsgivaravgift på den skulden bokförs vid bokslutet som skuld, ofta i grupp 2920 och 2940. Beloppet följer semesterlagen och avtalen, inte en procentsats i den här lektionen. En enskild firma har inte arbetsgivaravgift på ägarens eget överskott. Där är det egenavgifter, och de räknas inte här.",
      },
      {
        t: "note",
        text: "Avstämning är en kontroll att två oberoende sammanställningar visar samma sak. En grön bock utan att du sett båda underlagen är inte en avstämning. Det gäller banken, reskontran, momsen och löneskatten.",
      },
    ],
    questionIds: ["q-res-1", "q-res-2", "q-res-3"],
  },
  {
    id: "red-bokslut",
    trackId: "redovisning",
    level: "avancerad",
    title: "Bokslut, kort",
    minutes: 6,
    lede: "Bokslutet samlar året: stäm av, periodisera, skriv årsredovisning.",
    blocks: [
      {
        t: "p",
        text: "Ett aktiebolag är alltid bokföringsskyldigt och avslutar året med en årsredovisning: förvaltningsberättelse, resultaträkning, balansräkning och noter. Ett större bolag ska också ha kassaflödesanalys. En liten enskild firma får under en omsättningsgräns i bokföringslagen avsluta med förenklat årsbokslut. Gränsen har länge varit högst 3 miljoner kronor i nettoomsättning. Kontrollera paragrafen om du bokför ett senare år, eftersom belopp i lagen har diskuterats. En ekonomisk förening, till exempel en bostadsrättsförening, upprättar också årsredovisning och använder inte det förenklade årsbokslutet. Bokföringsnämnden beskriver att räkenskapsinformationen ska sparas i sju år, i ordnat skick och i Sverige. Det gäller bolag och föreningar.",
      },
      {
        t: "p",
        text: "Ett mindre onoterat aktiebolag får ofta välja K2, BFNAR 2016:10, eller K3, BFNAR 2012:1. Ett större företag enligt årsredovisningslagen ska använda K3. Gränserna för anställda, balansomslutning och nettoomsättning har höjts. Slå upp dem för det år du stänger, i stället för att lära dig ett enda belopp. För räkenskapsår som börjar efter den 31 december 2025 ska alla bostadsrättsföreningar tillämpa K3. Särskilda regler finns i kapitel 38. K2 är alltså inte föreningens regelverk det året. BAS är kontoplanen, inte ett substitut för K2 eller K3. Noterade koncerner upprättar koncernredovisning enligt IFRS som EU har antagit. Den här lektionen stannar vid K2 och K3 för ett onoterat bolag.",
      },
      {
        t: "ul",
        items: [
          "Stäm av bank, kundreskontra, leverantörsreskontra, moms och löneskulderna på 2710 och 2731.",
          "Periodisera det som hör till ett annat år. Räkna lagret i ett handelsföretag eller ett tillverkande bolag.",
          "Bokför avskrivningar. I ett aktiebolag på K2 följer inventarierna den plan bolaget har satt. Fem år är en tillåten förenkling, inte ett krav för varje maskin. Under K3 delas en byggnad i betydande komponenter, till exempel tak och stammar, som skrivs av var för sig. Nyttjandeperioden är en bedömning.",
          "Årsredovisningen innehåller förvaltningsberättelse, resultaträkning, balansräkning och noter. Ett större företag och en bostadsrättsförening ska också ha kassaflödesanalys, enligt 2 kap. 1 § årsredovisningslagen. Hur raderna ställs upp styrs av K2 eller K3.",
        ],
      },
      {
        t: "note",
        text: "Årets resultat samlas under året ofta mot 2099 och förs efter beslut över i eget kapital, till exempel 2091. I ett aktiebolag finns aktiekapital på 2081. I en bostadsrättsförening finns i stället medlemsinsatser, 2083, och fond för yttre underhåll, 2088. Kopiera inte föreningens fondpost in i aktiebolaget, och kopiera inte aktiebolagets bolagsskatt in i en enskild firma. Lektionerna efter den här tar isär resultat, balans och kassaflöde. Föreningens egna nyckeltal är ett särskilt avsnitt.",
      },
    ],
    questionIds: ["q-bok-1", "q-bok-2", "q-bok-3"],
  },
];

const bokslutLesson = accountingLessons.pop();
accountingLessons.push(...accountingMellanLessons);
if (bokslutLesson) accountingLessons.push(bokslutLesson);
accountingLessons.push(...accountingAdvancedLessons);
accountingQuestions.push(...moreAccountingQuestions);
journalExercises.push(...moreJournals);
