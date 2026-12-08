import type { JournalExercise, Lesson, Question } from "./types";

const bank = { id: "1930", label: "1930 Företagskonto" };
const kund = { id: "1510", label: "1510 Kundfordringar" };
const lev = { id: "2440", label: "2440 Leverantörsskulder" };
const fors = { id: "3001", label: "3001 Försäljning inom Sverige, 25 % moms" };
const utMoms = { id: "2611", label: "2611 Utgående moms, 25 %" };
const inMoms = { id: "2641", label: "2641 Debiterad ingående moms" };
const kontor = { id: "6110", label: "6110 Kontorsmateriel" };
const it = { id: "6540", label: "6540 IT-tjänster" };
const varor = { id: "4010", label: "4010 Inköp av handelsvaror i Sverige" };
const ned = { id: "1519", label: "1519 Nedskrivning av kundfordringar" };
const befarad = { id: "6352", label: "6352 Befarade förluster på kundfordringar" };
const konstaterad = { id: "6351", label: "6351 Konstaterade förluster på kundfordringar" };
const ater = { id: "3950", label: "3950 Återvunna, tidigare avskrivna kundfordringar" };
const ranta = { id: "8313", label: "8313 Ränteintäkter från kortfristiga fordringar" };
const rantaLev = { id: "8422", label: "8422 Dröjsmålsräntor för leverantörsskulder" };
const avgift = { id: "3590", label: "3590 Övriga fakturerade kostnader" };
const el = { id: "5020", label: "5020 El" };
const ejAnkomna = { id: "2995", label: "2995 Ej ankomna leverantörsfakturor" };

export const reskontraJournals: JournalExercise[] = [
  {
    id: "j-rk-kund-betalar",
    title: "Kunden betalar en öppen faktura",
    prompt:
      "Måne Studio AB, ett påhittat bolag, betalar 6 250 kr till företagskontot. Beloppet är faktura K-1048 och ligger redan som kundfordran. Bokför inbetalningen. Intäkt och moms ska inte bokföras igen.",
    accounts: [bank, kund, fors, utMoms, lev],
    lines: [
      { side: "debet", account: "1930", amount: 6250 },
      { side: "kredit", account: "1510", amount: 6250 },
    ],
    explanation:
      "Företagskontot ökar i debet. Kundfordran minskar i kredit. I kundreskontran stängs K-1048. Huvudboken ser bara 1510, inte fakturanumret.",
  },
  {
    id: "j-rk-lev-betalas",
    title: "Betala en öppen leverantörsfaktura",
    prompt:
      "Faktura L-220 från det påhittade bolaget Kontor & Papper AB är redan bokförd som skuld, 10 000 kr. Den betalas från företagskontot. Bokför betalningen, inte kostnaden en gång till.",
    accounts: [lev, bank, kontor, inMoms, kund],
    lines: [
      { side: "debet", account: "2440", amount: 10000 },
      { side: "kredit", account: "1930", amount: 10000 },
    ],
    explanation:
      "Leverantörsskulden minskar i debet och banken minskar i kredit. L-220 stängs i leverantörsreskontran. 2440 ska efteråt stämma med de fakturor som är kvar.",
  },
  {
    id: "j-rk-kundfaktura",
    title: "Kundfaktura, 25 procent",
    prompt:
      "Solbacken Handel AB fakturerar det påhittade bolaget Kajsa Lind Design AB för varor: 8 000 kr plus 25 procent moms. Kunden har inte betalat. Bokför kundfordran, försäljningen och den utgående momsen.",
    accounts: [kund, fors, utMoms, bank, inMoms, lev],
    lines: [
      { side: "debet", account: "1510", amount: 10000 },
      { side: "kredit", account: "3001", amount: 8000 },
      { side: "kredit", account: "2611", amount: 2000 },
    ],
    explanation:
      "8 000 × 0,25 = 2 000. Kunden ska betala 10 000 kr, så 1510 debiteras med brutto. Intäkten 8 000 kr krediteras 3001. Momsen är en skuld och krediteras 2611. Samma 10 000 kr läggs som öppen post i kundreskontran.",
  },
  {
    id: "j-rk-kund-ocr",
    title: "Inbetalning som redan är fakturerad",
    prompt:
      "Kajsa Lind Design AB betalar 10 000 kr. Fakturan är redan bokförd som kundfordran, med intäkt och moms. Bokför bara inbetalningen.",
    accounts: [bank, kund, fors, utMoms, lev],
    lines: [
      { side: "debet", account: "1930", amount: 10000 },
      { side: "kredit", account: "1510", amount: 10000 },
    ],
    explanation:
      "Pengarna ökar 1930. Fordran minskar 1510. Att kreditera 3001 och 2611 igen skulle räkna försäljningen två gånger. OCR-referensen används för att peka ut rätt faktura i reskontran, och är inget konto.",
  },
  {
    id: "j-rk-kundfaktura-stor",
    title: "En större kundfaktura",
    prompt:
      "En ny faktura till det påhittade bolaget Hedvig & Holm AB: 24 000 kr plus 25 procent moms. Ingen betalning. Bokför fordran, intäkt och utgående moms.",
    accounts: [kund, fors, utMoms, bank, lev, inMoms],
    lines: [
      { side: "debet", account: "1510", amount: 30000 },
      { side: "kredit", account: "3001", amount: 24000 },
      { side: "kredit", account: "2611", amount: 6000 },
    ],
    explanation:
      "24 000 × 0,25 = 6 000. Brutto är 30 000 kr. Debet på 1510 är 30 000 kr. Kredit är 24 000 kr på 3001 och 6 000 kr på 2611.",
  },
  {
    id: "j-rk-lev-kontor",
    title: "Leverantörsfaktura, kontorsmaterial",
    prompt:
      "Kontor & Papper AB skickar en faktura: kontorsmaterial 2 400 kr plus 25 procent moms. Den är inte betald. I det här exemplet är momsen avdragsgill. Bokför kostnaden, den ingående momsen och skulden.",
    accounts: [kontor, inMoms, lev, bank, utMoms, fors],
    lines: [
      { side: "debet", account: "6110", amount: 2400 },
      { side: "debet", account: "2641", amount: 600 },
      { side: "kredit", account: "2440", amount: 3000 },
    ],
    explanation:
      "2 400 × 0,25 = 600. Kostnaden exklusive moms debiteras 6110. Ingående moms debiteras 2641. Hela 3 000 kr krediteras 2440 och blir en öppen post i leverantörsreskontran.",
  },
  {
    id: "j-rk-lev-varor",
    title: "Inköp av handelsvaror på faktura",
    prompt:
      "Nordlampa AB, ett påhittat bolag, fakturerar handelsvaror: 40 000 kr plus 25 procent moms. Fakturan är attesterad och obetald. Bokför varuinköpet, momsen och leverantörsskulden.",
    accounts: [varor, inMoms, lev, bank, kontor, utMoms],
    lines: [
      { side: "debet", account: "4010", amount: 40000 },
      { side: "debet", account: "2641", amount: 10000 },
      { side: "kredit", account: "2440", amount: 50000 },
    ],
    explanation:
      "40 000 × 0,25 = 10 000. Netto debiteras 4010, momsen 2641 och brutto 50 000 kr krediteras 2440. Attesten är godkännandet innan betalning. Den är ingen egen rad i verifikationen.",
  },
  {
    id: "j-rk-lev-betala-kontor",
    title: "Betala kontorsfakturan",
    prompt:
      "Kontorsfakturan på 3 000 kr är redan bokförd på 2440. Den betalas på förfallodagen från företagskontot. Bokför betalningen.",
    accounts: [lev, bank, kontor, inMoms, kund],
    lines: [
      { side: "debet", account: "2440", amount: 3000 },
      { side: "kredit", account: "1930", amount: 3000 },
    ],
    explanation:
      "Skulden minskar. Kostnaden och momsen bokfördes när fakturan registrerades. En andra debet på 6110 skulle dubblera kostnaden.",
  },
  {
    id: "j-rk-kredit-kund",
    title: "Kreditfaktura till kund",
    prompt:
      "En kund får en kreditfaktura för returnerade varor: 6 000 kr plus 25 procent moms. Den ursprungliga fakturan är redan bokförd och fortfarande obetald. Bokför kreditfakturan.",
    accounts: [fors, utMoms, kund, bank, inMoms, lev],
    lines: [
      { side: "debet", account: "3001", amount: 6000 },
      { side: "debet", account: "2611", amount: 1500 },
      { side: "kredit", account: "1510", amount: 7500 },
    ],
    explanation:
      "6 000 × 0,25 = 1 500. Brutto 7 500 kr minskar kundfordran. Intäkten och den utgående momsen minskar med samma belopp som de ökade vid försäljningen. Det är ingen kundförlust.",
  },
  {
    id: "j-rk-delbet-kund",
    title: "Delbetalning från kund",
    prompt:
      "Kunden betalar 4 000 kr av en större öppen faktura. Resten ska ligga kvar. Intäkten är redan bokförd. Bokför bara den del som betalats.",
    accounts: [bank, kund, fors, utMoms, lev],
    lines: [
      { side: "debet", account: "1930", amount: 4000 },
      { side: "kredit", account: "1510", amount: 4000 },
    ],
    explanation:
      "1510 minskar med 4 000 kr. Fakturan stängs inte i reskontran. Kvarvarande belopp är fortfarande en öppen post, och det finns ingen förlust att bokföra.",
  },
  {
    id: "j-rk-kredit-lev",
    title: "Kreditfaktura från leverantör",
    prompt:
      "Bryggan IT AB, ett påhittat bolag, skickar en kreditfaktura på en IT-tjänst: 3 200 kr plus 25 procent moms. Ursprungsfakturan ligger som skuld och momsen var avdragsgill. Bokför kreditfakturan.",
    accounts: [lev, it, inMoms, bank, utMoms, fors],
    lines: [
      { side: "debet", account: "2440", amount: 4000 },
      { side: "kredit", account: "6540", amount: 3200 },
      { side: "kredit", account: "2641", amount: 800 },
    ],
    explanation:
      "3 200 × 0,25 = 800. Skulden minskar med 4 000 kr. Kostnaden och den ingående momsen minskar. Att debitera 2641 igen skulle öka avdraget, fast fakturan är en kreditering.",
  },
  {
    id: "j-rk-delbet-lev",
    title: "Delbetalning till leverantör",
    prompt:
      "En leverantörsskuld på 7 500 kr är redan bokförd. Solbacken betalar 5 000 kr från företagskontot. Resten förblir öppen. Bokför delbetalningen.",
    accounts: [lev, bank, varor, inMoms, kund],
    lines: [
      { side: "debet", account: "2440", amount: 5000 },
      { side: "kredit", account: "1930", amount: 5000 },
    ],
    explanation:
      "2440 minskar med det som faktiskt betalats, 5 000 kr. Öppet belopp i leverantörsreskontran blir 2 500 kr. Kostnaden rörs inte.",
  },
  {
    id: "j-rk-en-betalning",
    title: "En inbetalning för två fakturor",
    prompt:
      "Björkströms Café AB betalar 20 000 kr. Beloppet täcker två redan bokförda fakturor, 12 500 kr och 7 500 kr. Bokför en verifikation med hela beloppet på 1510. Uppdelningen på fakturor görs i reskontran, inte som två kreditposter här.",
    accounts: [bank, kund, fors, utMoms, lev],
    lines: [
      { side: "debet", account: "1930", amount: 20000 },
      { side: "kredit", account: "1510", amount: 20000 },
    ],
    explanation:
      "Huvudboken får en kredit på 1510 med 20 000 kr. Kundreskontran stänger båda fakturorna. Summan i reskontran minskar lika mycket som 1510. Intäkten är redan bokförd.",
  },
  {
    id: "j-rk-for-mycket",
    title: "Kunden betalar för mycket",
    prompt:
      "Måne Studio AB har en öppen faktura på 6 250 kr och betalar 7 000 kr. Bokför hela inbetalningen mot kundfordran. Överskottet är inget intäktskonto.",
    accounts: [bank, kund, fors, utMoms, lev],
    lines: [
      { side: "debet", account: "1930", amount: 7000 },
      { side: "kredit", account: "1510", amount: 7000 },
    ],
    explanation:
      "Hela 7 000 kr krediteras 1510. Fakturan på 6 250 kr stängs, och kunden får ett tillgodo på 750 kr i reskontran. Tillgodot är ett kreditsaldo, inte en ny försäljning.",
  },
  {
    id: "j-rk-aterbetalning",
    title: "Betala tillbaka ett tillgodo",
    prompt:
      "En kund har ett tillgodo på 750 kr i kundreskontran. Saldot har redan minskat 1510. Betala tillbaka 750 kr från företagskontot.",
    accounts: [kund, bank, fors, utMoms, lev],
    lines: [
      { side: "debet", account: "1510", amount: 750 },
      { side: "kredit", account: "1930", amount: 750 },
    ],
    explanation:
      "Återbetalningen debiterar 1510, så kreditsaldot försvinner, och krediterar 1930. Ingen intäkt och ingen moms ändras. Momsen hörde till den ursprungliga fakturan.",
  },
  {
    id: "j-rk-ranta",
    title: "Räntefaktura till kund",
    prompt:
      "Solbacken fakturerar Björkströms Café AB dröjsmålsränta 360 kr och en avtalad påminnelseavgift 60 kr. I exemplet är båda beloppen utan moms. Förseningsersättningen på 450 kr ingår inte. Bokför fordran, ränteintäkten och avgiften.",
    accounts: [kund, ranta, avgift, fors, utMoms, bank],
    lines: [
      { side: "debet", account: "1510", amount: 420 },
      { side: "kredit", account: "8313", amount: 360 },
      { side: "kredit", account: "3590", amount: 60 },
    ],
    explanation:
      "360 + 60 = 420. Fordran debiteras 1510, så posten syns i kundreskontran. Räntan krediteras 8313. Påminnelseavgiften krediteras 3590. Ingen momsrad i det här exemplet.",
  },
  {
    id: "j-rk-ranta-lev",
    title: "Dröjsmålsränta till leverantör",
    prompt:
      "En leverantör har lagt på 275 kr i dröjsmålsränta. Beloppet är givet i övningen och ska inte räknas om. Räntan är inte betald. Bokför kostnaden och öka leverantörsskulden.",
    accounts: [rantaLev, lev, bank, inMoms, kontor],
    lines: [
      { side: "debet", account: "8422", amount: 275 },
      { side: "kredit", account: "2440", amount: 275 },
    ],
    explanation:
      "Dröjsmålsränta på en leverantörsskuld debiteras 8422 och krediteras 2440, så den kommer med i leverantörsreskontran tills den betalas. 275 kr är ett exempelbelopp, inte ett lagstadgat tak.",
  },
  {
    id: "j-rk-ranta-betalas",
    title: "Kunden betalar ränta och avgift",
    prompt:
      "Björkströms Café AB betalar räntefakturan på 420 kr. Den ligger redan på 1510. Bokför inbetalningen.",
    accounts: [bank, kund, ranta, avgift, utMoms],
    lines: [
      { side: "debet", account: "1930", amount: 420 },
      { side: "kredit", account: "1510", amount: 420 },
    ],
    explanation:
      "Banken ökar och fordran minskar. Räntan och avgiften bokfördes när räntefakturan ställdes ut.",
  },
  {
    id: "j-rk-befarad",
    title: "Befarad förlust, exklusive moms",
    prompt:
      "En obetald faktura är 10 000 kr inklusive moms, varav 8 000 kr är netto och 2 000 kr är moms som redan redovisats. Förlusten är inte konstaterad. Skriv ner nettobeloppet. Rör inte 1510 och inte utgående moms.",
    accounts: [befarad, ned, kund, utMoms, konstaterad, bank],
    lines: [
      { side: "debet", account: "6352", amount: 8000 },
      { side: "kredit", account: "1519", amount: 8000 },
    ],
    explanation:
      "En befarad förlust debiterar 6352 och krediterar 1519 med beloppet exklusive moms. 1510 ligger kvar med 10 000 kr, så kundreskontran fortfarande stämmer mot huvudboken. Momsen justeras inte förrän förlusten är konstaterad.",
  },
  {
    id: "j-rk-konstaterad",
    title: "Konstaterad kundförlust",
    prompt:
      "En faktura på 20 000 kr inklusive 25 procent moms är en konstaterad kundförlust. Netto är 16 000 kr. Ingen nedskrivning är bokförd tidigare, och momsen är redan redovisad enligt faktureringsmetoden. Bokför bort fordran, kostnaden och minskningen av utgående moms.",
    accounts: [konstaterad, utMoms, kund, befarad, ned, inMoms],
    lines: [
      { side: "debet", account: "6351", amount: 16000 },
      { side: "debet", account: "2611", amount: 4000 },
      { side: "kredit", account: "1510", amount: 20000 },
    ],
    explanation:
      "16 000 + 4 000 = 20 000. Kostnaden exklusive moms debiteras 6351. Utgående moms minskar genom debet på 2611, samma sats som på fakturan, inte genom 2641. Hela fordran krediteras 1510 och tas bort ur kundreskontran. Regeln om när en förlust är konstaterad ska kontrolleras mot Skatteverket.",
  },
  {
    id: "j-rk-atervunnen",
    title: "Kunden betalar efter avskrivningen",
    prompt:
      "Kunden betalar senare hela den avskrivna fakturan, 20 000 kr, till företagskontot. Förlusten var bokförd på 6351 med 16 000 kr och momsen 4 000 kr var redan minskad. Bokför inbetalningen, den återvunna fordran och momsen igen.",
    accounts: [bank, ater, utMoms, kund, konstaterad, inMoms],
    lines: [
      { side: "debet", account: "1930", amount: 20000 },
      { side: "kredit", account: "3950", amount: 16000 },
      { side: "kredit", account: "2611", amount: 4000 },
    ],
    explanation:
      "Pengarna debiterar 1930. Netto krediteras 3950, som BAS har för återvunna, tidigare avskrivna kundfordringar. Momsen 4 000 kr krediteras 2611 så att den redovisas igen. Bokfördes förlusten samma år kan bolagets rutin i stället vara att återföra 6351. Övningen använder 3950.",
  },
  {
    id: "j-rk-ratt-intakt",
    title: "Inbetalning som hamnat på intäkten",
    prompt:
      "En inbetalning på 5 000 kr krediterades 3001. Fakturan är redan stängd i kundreskontran, och banken stämmer. Intäkten och momsen bokfördes när fakturan skickades. Flytta 5 000 kr från intäkten till kundfordran.",
    accounts: [fors, kund, utMoms, bank, lev],
    lines: [
      { side: "debet", account: "3001", amount: 5000 },
      { side: "kredit", account: "1510", amount: 5000 },
    ],
    explanation:
      "Debet på 3001 tar bort den dubblerade intäkten. Kredit på 1510 minskar fordran, så huvudboken kommer ikapp reskontran. Banken rörs inte. Differensen var 5 000 kr, inte en ny affär.",
  },
  {
    id: "j-rk-ratt-kostnad",
    title: "Betalning som hamnat på kostnaden",
    prompt:
      "En betalning på 4 000 kr till en leverantör debiterades 6540 i stället för 2440. Fakturan är stängd i leverantörsreskontran. Banken stämmer. Rätta huvudboken.",
    accounts: [lev, it, bank, inMoms, kontor],
    lines: [
      { side: "debet", account: "2440", amount: 4000 },
      { side: "kredit", account: "6540", amount: 4000 },
    ],
    explanation:
      "2440 debiteras så skulden minskar i huvudboken, i takt med reskontran. 6540 krediteras så den felaktiga extrakostnaden försvinner. Betalningen är redan krediterad 1930.",
  },
  {
    id: "j-rk-kredit-saknas",
    title: "Kreditfaktura som saknas i huvudboken",
    prompt:
      "En kreditfaktura på 2 000 kr plus 25 procent moms ligger i kundreskontran men är aldrig bokförd i huvudboken. Bokför den nu.",
    accounts: [fors, utMoms, kund, bank, inMoms],
    lines: [
      { side: "debet", account: "3001", amount: 2000 },
      { side: "debet", account: "2611", amount: 500 },
      { side: "kredit", account: "1510", amount: 2500 },
    ],
    explanation:
      "2 000 × 0,25 = 500. När verifikationen är bokförd minskar 1510 med 2 500 kr, samma belopp som reskontran redan har minskat. Intäkt och utgående moms minskar också.",
  },
  {
    id: "j-rk-upplupet",
    title: "El utan faktura vid bokslut",
    prompt:
      "Vid bokslutet den 31 december saknas elfakturan för december. En uppskattning är 3 000 kr exklusive moms. Det finns ingen faktura att lägga i leverantörsreskontran. Bokför kostnaden mot ej ankomna leverantörsfakturor, utan momsrad.",
    accounts: [el, ejAnkomna, lev, inMoms, bank],
    lines: [
      { side: "debet", account: "5020", amount: 3000 },
      { side: "kredit", account: "2995", amount: 3000 },
    ],
    explanation:
      "Kostnaden hör till december, så 5020 debiteras. Motkontot är 2995, inte 2440. Då kan leverantörsreskontran fortfarande stämma med 2440. Utan faktura bokförs ingen ingående moms i det här exemplet.",
  },
  {
    id: "j-rk-faktura-kommer",
    title: "Elfakturan kommer i januari",
    prompt:
      "I januari kommer fakturan: el 3 200 kr plus 25 procent moms, alltså 4 000 kr att betala. Upplupet från bokslutet är 3 000 kr på 2995. Fakturan registreras i leverantörsreskontran. Lös upp upplupet, bokför mellanskillnaden och momsen, och sätt skulden på 2440.",
    accounts: [ejAnkomna, el, inMoms, lev, bank, utMoms],
    lines: [
      { side: "debet", account: "2995", amount: 3000 },
      { side: "debet", account: "5020", amount: 200 },
      { side: "debet", account: "2641", amount: 800 },
      { side: "kredit", account: "2440", amount: 4000 },
    ],
    explanation:
      "3 200 × 0,25 = 800. Upplupet 3 000 kr debiteras bort. Ytterligare 200 kr kostnad debiteras 5020. Momsen 800 kr debiteras 2641. Hela 4 000 kr krediteras 2440, samma belopp som den öppna posten i reskontran. Debet och kredit är 4 000 kr.",
  },
  {
    id: "j-rk-faktura-inne",
    title: "Faktura som redan ligger i reskontran",
    prompt:
      "En varufaktura är daterad i december, mottagen före bokslutet och registrerad i leverantörsreskontran: 8 000 kr plus 25 procent moms. Bokför den som leverantörsskuld, inte som upplupen kostnad.",
    accounts: [varor, inMoms, lev, ejAnkomna, bank, el],
    lines: [
      { side: "debet", account: "4010", amount: 8000 },
      { side: "debet", account: "2641", amount: 2000 },
      { side: "kredit", account: "2440", amount: 10000 },
    ],
    explanation:
      "Fakturan finns i reskontran, så motkontot är 2440 med 10 000 kr. 2995 används när fakturan inte har kommit. Netto 8 000 kr debiteras 4010 och momsen 2 000 kr debiteras 2641.",
  },
  {
    id: "j-rk-mar-kund",
    title: "Mars: kundfaktura K-1100",
    prompt:
      "Den 3 mars fakturerar Solbacken Björkströms Café AB, faktura K-1100: varor 20 000 kr plus 25 procent moms. Ingen betalning. Bokför fakturan.",
    accounts: [kund, fors, utMoms, bank, lev],
    lines: [
      { side: "debet", account: "1510", amount: 25000 },
      { side: "kredit", account: "3001", amount: 20000 },
      { side: "kredit", account: "2611", amount: 5000 },
    ],
    explanation:
      "20 000 × 0,25 = 5 000. K-1100 läggs öppen med 25 000 kr i kundreskontran, och 1510 ökar med samma belopp.",
  },
  {
    id: "j-rk-mar-lev",
    title: "Mars: leverantörsfaktura L-310",
    prompt:
      "Den 10 mars kommer faktura L-310 från Kontor & Papper AB: kontorsmaterial 1 600 kr plus 25 procent moms. Den är attesterad och obetald. Momsen är avdragsgill i exemplet. Bokför fakturan.",
    accounts: [kontor, inMoms, lev, bank, fors, utMoms],
    lines: [
      { side: "debet", account: "6110", amount: 1600 },
      { side: "debet", account: "2641", amount: 400 },
      { side: "kredit", account: "2440", amount: 2000 },
    ],
    explanation:
      "1 600 × 0,25 = 400. L-310 ligger öppen med 2 000 kr. Kostnaden är 1 600 kr på 6110, momsen 400 kr på 2641 och skulden 2 000 kr på 2440.",
  },
  {
    id: "j-rk-mar-del",
    title: "Mars: delbetalning på K-1100",
    prompt:
      "Den 18 mars betalar Björkströms Café AB 10 000 kr på K-1100. Fakturan var på 25 000 kr och är inte slutbetald. Bokför delbetalningen.",
    accounts: [bank, kund, fors, utMoms, lev],
    lines: [
      { side: "debet", account: "1930", amount: 10000 },
      { side: "kredit", account: "1510", amount: 10000 },
    ],
    explanation:
      "1510 minskar med 10 000 kr. K-1100 är kvar som öppen post. Intäkten på 20 000 kr och momsen på 5 000 kr ligger redan från den 3 mars.",
  },
  {
    id: "j-rk-mar-kredit",
    title: "Mars: kreditfaktura på K-1100",
    prompt:
      "Den 25 mars krediteras Björkströms Café AB för returnerade varor på K-1100: 4 000 kr plus 25 procent moms. Bokför kreditfakturan.",
    accounts: [fors, utMoms, kund, bank, inMoms],
    lines: [
      { side: "debet", account: "3001", amount: 4000 },
      { side: "debet", account: "2611", amount: 1000 },
      { side: "kredit", account: "1510", amount: 5000 },
    ],
    explanation:
      "4 000 × 0,25 = 1 000. Kundfordran minskar med 5 000 kr. Efter delbetalningen 10 000 kr och den här krediten är 10 000 kr kvar av de ursprungliga 25 000 kr.",
  },
];

export const reskontraQuestions: Question[] = [
  {
    id: "q-rk-vad-1",
    prompt: "Vad ska summan av öppna kundfakturor stämma mot?",
    choices: [
      { id: "a", text: "1510 Kundfordringar i huvudboken." },
      { id: "b", text: "2440 Leverantörsskulder." },
      { id: "c", text: "3001 Försäljning, inklusive årets betalda fakturor." },
      { id: "d", text: "1930 Företagskonto." },
    ],
    correctId: "a",
    explanation:
      "Kundreskontran är specifikationen bakom 1510. Leverantörsreskontran stäms på samma sätt mot 2440. Intäkten och banken är andra konton.",
  },
  {
    id: "q-rk-vad-2",
    prompt: "Kundreskontran visar 43 750 kr och 1510 visar 43 750 kr. Vad betyder det?",
    choices: [
      { id: "a", text: "Listan och huvudboken stämmer med varandra. Det säger inte att fakturorna är betalda." },
      { id: "b", text: "Alla kunder har betalat." },
      { id: "c", text: "Bolaget ska bokföra 43 750 kr en gång till, så att summan syns på två ställen." },
      { id: "d", text: "Momsen är betald till Skatteverket." },
    ],
    correctId: "a",
    explanation:
      "Avstämningen kontrollerar att två sammanställningar visar samma sak. Öppna poster är just obetalda. En ny verifikation på samma summa skulle dubblera fordran.",
  },
  {
    id: "q-rk-vad-3",
    prompt: "Varför räcker det inte att bara titta på saldot på 1510?",
    choices: [
      { id: "a", text: "Saldot säger inte vilken kund eller vilken faktura beloppet består av, och en felmatchad betalning kan döljas i summan." },
      { id: "b", text: "1510 används bara i enskild firma." },
      { id: "c", text: "Huvudboken får inte innehålla kundfordringar." },
      { id: "d", text: "Reskontran ersätter verifikationerna." },
    ],
    correctId: "a",
    explanation:
      "Huvudboken har kontrollkontot. Reskontran har faktura, kund, förfallodag och öppet belopp. En betalning på fel faktura kan lämna saldot rätt och ändå ge fel påminnelse.",
  },
  {
    id: "q-rk-kund-1",
    prompt: "En kundfaktura är 8 000 kr plus 25 procent moms. Vad ska kunden betala?",
    choices: [
      { id: "a", text: "10 000 kr." },
      { id: "b", text: "8 000 kr." },
      { id: "c", text: "2 000 kr." },
      { id: "d", text: "8 200 kr." },
    ],
    correctId: "a",
    explanation: "8 000 × 0,25 = 2 000. Brutto är 10 000 kr. Det är det belopp som debiteras 1510 och som står öppet i kundreskontran.",
  },
  {
    id: "q-rk-kund-2",
    prompt: "Var bokförs utgående moms på 25 procent när kundfakturan ställs ut?",
    choices: [
      { id: "a", text: "I kredit på 2611. Intäkten på 3001 är exklusive moms." },
      { id: "b", text: "I debet på 2641." },
      { id: "c", text: "Tillsammans med intäkten, allt på 3001." },
      { id: "d", text: "Ingenstans förrän kunden betalar, i det här spårets faktureringsmetod." },
    ],
    correctId: "a",
    explanation:
      "Spåret använder faktureringsmetoden. Momsen redovisas när fakturan bokförs, som kredit på 2611. 2641 är ingående moms. Bokslutsmetoden är en annan regel och används inte i övningarna.",
  },
  {
    id: "q-rk-kund-3",
    prompt: "Vad används OCR-referensen till i den här lektionen?",
    choices: [
      { id: "a", text: "Att matcha inbetalningen mot rätt faktura i kundreskontran. Den är inget bokföringskonto." },
      { id: "b", text: "Att räkna ut momsen." },
      { id: "c", text: "Att ersätta attesten på leverantörsfakturor." },
      { id: "d", text: "Att visa att beloppet är rätt även om det skiljer sig från fakturan." },
    ],
    correctId: "a",
    explanation:
      "Referensen pekar ut fakturan. Belopp, kund och referens ska stämma. Skiljer beloppet ska posten inte tvingas ihop. Själva bokningen är fortfarande debet 1930 och kredit 1510.",
  },
  {
    id: "q-rk-lev-1",
    prompt: "En IT-faktura är 8 000 kr plus 2 000 kr moms och är obetald. Vilket konto krediteras, och med hur mycket?",
    choices: [
      { id: "a", text: "2440 med 10 000 kr." },
      { id: "b", text: "2440 med 8 000 kr." },
      { id: "c", text: "6540 med 10 000 kr." },
      { id: "d", text: "1930 med 10 000 kr." },
    ],
    correctId: "a",
    explanation:
      "Leverantörsskulden är bruttobeloppet. Kostnaden debiteras exklusive moms och den ingående momsen debiteras 2641, om den är avdragsgill. Betalningen krediterar 1930 först när den görs.",
  },
  {
    id: "q-rk-lev-2",
    prompt: "Vad är attest i leverantörsflödet?",
    choices: [
      { id: "a", text: "Ett godkännande innan fakturan betalas. Det är ingen egen bokföringsrad." },
      { id: "b", text: "Själva betalningen från 1930." },
      { id: "c", text: "En kredit på 2440." },
      { id: "d", text: "Momsdeklarationen." },
    ],
    correctId: "a",
    explanation:
      "Kontering väljer kontona. Attest betyder att någon med rätt att godkänna har gjort det. Verifikationen bokför skuld, kostnad och moms. Betalningen kommer senare och debiterar 2440.",
  },
  {
    id: "q-rk-lev-3",
    prompt: "Fakturan är bokförd. Vad händer med kostnaden när den betalas?",
    choices: [
      { id: "a", text: "Ingenting. Betalningen debiterar 2440 och krediterar 1930." },
      { id: "b", text: "Kostnaden debiteras en gång till." },
      { id: "c", text: "Ingående moms bokförs först nu." },
      { id: "d", text: "2440 krediteras, så skulden ökar." },
    ],
    correctId: "a",
    explanation:
      "Kostnad och moms hör till fakturan. Betalningen minskar skulden och banken. I reskontran stängs den öppna posten.",
  },
  {
    id: "q-rk-kredit-1",
    prompt: "Hur påverkar en kundkredit på 25 procent den utgående momsen?",
    choices: [
      { id: "a", text: "2611 debiteras med momsen på kreditfakturan, så skulden till staten minskar." },
      { id: "b", text: "2611 krediteras en gång till." },
      { id: "c", text: "2641 debiteras." },
      { id: "d", text: "Momsen lämnas orörd tills året är slut." },
    ],
    correctId: "a",
    explanation:
      "Kreditfakturan speglar den ursprungliga fakturan. Netto debiterar 3001, momsen debiterar 2611 och brutto krediterar 1510. Öppen post i reskontran minskar med brutto.",
  },
  {
    id: "q-rk-kredit-2",
    prompt: "En kund betalar en del av fakturan. Vad ska reskontran visa efteråt?",
    choices: [
      { id: "a", text: "Fakturan är kvar som öppen post, med det som inte betalats." },
      { id: "b", text: "Hela fakturan stängs, och resten blir en kundförlust." },
      { id: "c", text: "Resten bokförs som ny intäkt." },
      { id: "d", text: "Momsen räknas om på den betalda delen och intäkten minskas." },
    ],
    correctId: "a",
    explanation:
      "Delbetalningen krediterar 1510 med det som kom in. Resten är fortfarande en fordran. En förlust kräver en egen bedömning, och intäkten bokfördes vid fakturan.",
  },
  {
    id: "q-rk-kredit-3",
    prompt: "En leverantörskredit gäller en kostnad där momsen var avdragsgill. Vad händer med 2641?",
    choices: [
      { id: "a", text: "2641 krediteras med momsen på kreditfakturan." },
      { id: "b", text: "2641 debiteras igen." },
      { id: "c", text: "2641 byts mot 2611." },
      { id: "d", text: "Ingenting. Bara 2440 rörs, med nettobeloppet." },
    ],
    correctId: "a",
    explanation:
      "Kreditfakturan minskar skulden med brutto, kostnaden med netto och den ingående momsen med momsbeloppet. 2440 debiteras, 6540 eller annat kostnadskonto krediteras, och 2641 krediteras.",
  },
  {
    id: "q-rk-match-1",
    prompt: "En inbetalning täcker två fakturor. Vad stämmer om huvudboken och reskontran?",
    choices: [
      { id: "a", text: "1510 kan krediteras med summan. Reskontran stänger varje faktura för sig." },
      { id: "b", text: "Huvudboken måste ha ett eget konto per faktura." },
      { id: "c", text: "Bara den äldsta fakturan får stängas. Resten är ränta." },
      { id: "d", text: "Summan krediteras 3001." },
    ],
    correctId: "a",
    explanation:
      "Kontrollkontot håller summan. Specifikationen håller fakturanumren. Intäkten är redan med från när fakturorna ställdes ut.",
  },
  {
    id: "q-rk-match-2",
    prompt: "Kunden betalar 7 000 kr på en faktura på 6 250 kr. Vad är överskottet?",
    choices: [
      { id: "a", text: "Ett tillgodo på 750 kr i kundreskontran, inte en intäkt." },
      { id: "b", text: "En intäkt på 750 kr på 3001." },
      { id: "c", text: "Utgående moms på 750 kr." },
      { id: "d", text: "En leverantörsskuld." },
    ],
    correctId: "a",
    explanation:
      "Hela betalningen krediteras 1510. Fakturan stängs och 750 kr blir kreditsaldo på kunden. Återbetalning debiterar 1510 och krediterar 1930.",
  },
  {
    id: "q-rk-match-3",
    prompt: "Ett förskott kommer in innan någon faktura finns. Var ska det inte bokföras?",
    choices: [
      { id: "a", text: "Inte som en öppen faktura på 1510. Det finns ingen faktura i kundreskontran att stämma av." },
      { id: "b", text: "Inte på banken." },
      { id: "c", text: "Inte alls. Förskott väntar till årsredovisningen utan verifikation." },
      { id: "d", text: "Alltid som konstaterad kundförlust." },
    ],
    correctId: "a",
    explanation:
      "Utan faktura finns ingen öppen post i kundreskontran. Förskott från kunder ligger i grupp 2420. Moms kan bli redovisningsskyldig redan när förskottet tas emot. Den tidpunkten ska kontrolleras mot Skatteverket, och övningarna bokför därför inte förskottet.",
  },
  {
    id: "q-rk-ink-1",
    prompt: "Ingen ränta är avtalad. Hur bestäms dröjsmålsräntan enligt räntelagen?",
    choices: [
      { id: "a", text: "Referensräntan plus 8 procentenheter. Referensräntan sätts varje halvår och ska kontrolleras." },
      { id: "b", text: "Alltid 10 procent, oavsett år." },
      { id: "c", text: "Alltid 60 kr, oavsett fakturabelopp." },
      { id: "d", text: "Bolagsskatten 20,6 procent." },
    ],
    correctId: "a",
    explanation:
      "Räntelagen 6 § använder referensräntan enligt 9 § plus 8 procentenheter när ingen annan ränta gäller. För 1 juli–31 december 2026 är referensräntan 2,00 procent, alltså 10 procent i exemplet. Nästa halvår kan basen vara en annan.",
  },
  {
    id: "q-rk-ink-2",
    prompt: "Gäldenären är ett annat företag. Vilken förseningsersättning beskriver lagen, som ska kontrolleras innan den tas ut?",
    choices: [
      { id: "a", text: "450 kr. De lägre påminnelse- och inkassoavgifterna får då bara tas ut till den del de överstiger 450 kr." },
      { id: "b", text: "450 kr även när kunden är konsument." },
      { id: "c", text: "60 kr är förseningsersättningen mellan företag." },
      { id: "d", text: "Ingen särskild ersättning finns i lagen." },
    ],
    correctId: "a",
    explanation:
      "Lag (1981:739) 4 a § har förseningsersättning med 450 kr mellan näringsidkare när dröjsmålsränta löper på en vara eller tjänst. 5 § begränsar påminnelse och inkasso mot den ersättningen. Beloppet gäller inte mot en konsument och kan ändras.",
  },
  {
    id: "q-rk-ink-3",
    prompt: "I exemplet är räntefakturan 360 kr ränta och 60 kr påminnelseavgift. Vad stämmer?",
    choices: [
      { id: "a", text: "Räntan krediteras 8313 och avgiften 3590. Exemplet har ingen momsrad. Räntan är räknad på fakturan inklusive moms, inte på avgiften." },
      { id: "b", text: "Båda beloppen är utgående moms." },
      { id: "c", text: "60 kr bokförs på 6351 som kundförlust." },
      { id: "d", text: "Räntan räknas på påminnelseavgiften." },
    ],
    correctId: "a",
    explanation:
      "360 + 60 = 420 kr på 1510. Dröjsmålsränta är normalt inte ett momspliktigt tillhandahållande. Är avgiften betalning för en tjänst kan momsen bedömas annorlunda, så den saken kontrolleras mot Skatteverket. Konsumentverket beskriver att ränta inte tas ut på själva påminnelseavgiften.",
  },
  {
    id: "q-rk-forlust-1",
    prompt: "En fordran bedöms osäker, men förlusten är inte konstaterad. Vad bokförs?",
    choices: [
      { id: "a", text: "Debet 6352 och kredit 1519, med beloppet exklusive moms. 1510 och 2611 rörs inte." },
      { id: "b", text: "Debet 2611 och kredit 1510 med hela bruttobeloppet." },
      { id: "c", text: "Kredit 3001 med bruttobeloppet." },
      { id: "d", text: "Inget förrän kunden har betalat." },
    ],
    correctId: "a",
    explanation:
      "Nedskrivningen ligger på 1519 så att kundreskontran fortfarande kan stämma med 1510. Momsen får inte minskas på en fordran som bara är osäker. Nettofordran i balansräkningen är 1510 minus 1519.",
  },
  {
    id: "q-rk-forlust-2",
    prompt: "När får den utgående momsen minskas för en kundförlust?",
    choices: [
      { id: "a", text: "När förlusten är konstaterad och momsen redan har redovisats. Samma momssats som på den ursprungliga fakturan. Regeln ska kontrolleras." },
      { id: "b", text: "Så fort fakturan är en dag försenad." },
      { id: "c", text: "Redan vid den befarade nedskrivningen." },
      { id: "d", text: "Aldrig. Momsen ligger kvar även efter en konkurs utan utdelning." },
    ],
    correctId: "a",
    explanation:
      "Skatteverket kräver en konstaterad förlust, till exempel att kunden saknar möjlighet att betala. Minskningen debiterar 2611, inte 2641. Beloppsgränsen 1 000 kr och tiden åtta månader i myndighetens exempel på en skuld som i praktiken inte går att driva in kan ändras.",
  },
  {
    id: "q-rk-forlust-3",
    prompt: "Kunden och bolaget är oense om priset. Hur rättas fordran?",
    choices: [
      { id: "a", text: "Med en kreditfaktura eller annan ändringsfaktura. Det är inte i sig en konstaterad kundförlust." },
      { id: "b", text: "Med debet 6351 och debet 2611, utan kreditfaktura." },
      { id: "c", text: "Genom att radera fakturan ur reskontran utan verifikation." },
      { id: "d", text: "Med kredit 3950 redan innan något är avskrivet." },
    ],
    correctId: "a",
    explanation:
      "En prissänkning är en ändring av försäljningen. Skatteverket skiljer det från en kundförlust. 3950 används när en tidigare avskriven fordran betalas.",
  },
  {
    id: "q-rk-av-1",
    prompt: "Kundreskontran visar 26 250 kr och 1510 visar 31 250 kr. Vad är nästa steg?",
    choices: [
      { id: "a", text: "Leta upp differensen på 5 000 kr. Den ska inte lämnas eller bokas till ett slaskkonto utan förklaring." },
      { id: "b", text: "Godkänna båda talen. Reskontran behöver inte stämma med huvudboken." },
      { id: "c", text: "Kreditera 3001 med 31 250 kr." },
      { id: "d", text: "Skriva bort 26 250 kr som kundförlust." },
    ],
    correctId: "a",
    explanation:
      "Avstämningen är klar först när listan och 1510 visar samma belopp och skillnaden är förklarad. 5 000 kr kan vara en inbetalning som inte nått 1510, eller en post som bara finns på ena sidan.",
  },
  {
    id: "q-rk-av-2",
    prompt: "En faktura är mer än 90 dagar förfallen. Vad följer av det ensamt?",
    choices: [
      { id: "a", text: "Den ska granskas. Åldern i sig gör inte förlusten konstaterad och minskar inte momsen." },
      { id: "b", text: "Den bokförs direkt som debet 6351 och debet 2611." },
      { id: "c", text: "Den tas bort ur reskontran utan verifikation." },
      { id: "d", text: "Den flyttas till 2440." },
    ],
    correctId: "a",
    explanation:
      "Åldersanalysen visar var uppföljningen ska börja. Osäker fordran kan skrivas ner via 1519. Konstaterad förlust och momsminskning kräver underlag, och villkoren kontrolleras mot Skatteverket.",
  },
  {
    id: "q-rk-av-3",
    prompt: "Vad är en avstämning av reskontran?",
    choices: [
      { id: "a", text: "Att den öppna listan och kontrollkontot i huvudboken visar samma sak, och att du har sett båda." },
      { id: "b", text: "Att en grön bock är ikryssad, även om listan saknas." },
      { id: "c", text: "Att årets försäljning är lika med 1510." },
      { id: "d", text: "Att banken är lika med 2440." },
    ],
    correctId: "a",
    explanation:
      "Två oberoende sammanställningar ska jämföras: reskontralistan och saldot på 1510 eller 2440. En bock utan båda underlagen är inte en avstämning. Försäljningen är inte samma tal som den öppna fordran.",
  },
  {
    id: "q-rk-bok-1",
    prompt: "Elen för december är förbrukad men fakturan har inte kommit. Var krediteras skulden?",
    choices: [
      { id: "a", text: "2995 Ej ankomna leverantörsfakturor, så att 2440 fortfarande kan stämma med leverantörsreskontran." },
      { id: "b", text: "2440, även om fakturan inte finns i reskontran." },
      { id: "c", text: "1510." },
      { id: "d", text: "3001." },
    ],
    correctId: "a",
    explanation:
      "2440 ska motsvara fakturor i leverantörsreskontran. En uppskattning utan faktura är en upplupen skuld. BAS 2026 har 2995 för ej ankomna leverantörsfakturor. Följ bolagets kontoplan om den använder ett annat upplupningskonto.",
  },
  {
    id: "q-rk-bok-2",
    prompt: "Varför saknar upplupet på 3 000 kr en momsrad?",
    choices: [
      { id: "a", text: "Det finns ingen faktura. I spårets faktureringsmetod bokförs ingående moms när fakturan bokförs." },
      { id: "b", text: "El är alltid momsfri." },
      { id: "c", text: "Moms bokförs bara på kundfakturor." },
      { id: "d", text: "3 000 kr är redan ett bruttobelopp med 25 procent moms." },
    ],
    correctId: "a",
    explanation:
      "Uppskattningen är exklusive moms. När fakturan kommer debiteras 2641 med momsen på fakturan. Bokslutsmetoden redovisar moms vid en annan tidpunkt och är inte metoden i övningen. Kontrollera vilken metod bolaget använder.",
  },
  {
    id: "q-rk-bok-3",
    prompt: "Elfakturan kommer med 4 000 kr att betala, varav upplupet var 3 000 kr exklusive moms. Vad krediteras 2440 med?",
    choices: [
      { id: "a", text: "4 000 kr, hela fakturabeloppet som ligger i reskontran." },
      { id: "b", text: "3 000 kr." },
      { id: "c", text: "200 kr." },
      { id: "d", text: "Ingenting. Fakturan stannar på 2995." },
    ],
    correctId: "a",
    explanation:
      "Upplupet löses upp med 3 000 kr, mellanskillnaden 200 kr debiterar 5020 och momsen 800 kr debiterar 2641. Skulden i reskontran är 4 000 kr, så 2440 krediteras med 4 000 kr.",
  },
  {
    id: "q-rk-manad-1",
    prompt: "K-1100 var 25 000 kr. Kunden har betalat 10 000 kr och en kreditfaktura har minskat fordran med 5 000 kr. Vad är öppet på K-1100?",
    choices: [
      { id: "a", text: "10 000 kr." },
      { id: "b", text: "15 000 kr." },
      { id: "c", text: "25 000 kr." },
      { id: "d", text: "5 000 kr." },
    ],
    correctId: "a",
    explanation: "25 000 − 10 000 − 5 000 = 10 000. Delbetalningen och kreditfakturan minskar samma öppna post. Intäkten minskar bara av kreditfakturan.",
  },
  {
    id: "q-rk-manad-2",
    prompt: "Den 1 mars fanns bara K-1048 på 6 250 kr. Efter mars händelser, vad ska 1510 visa?",
    choices: [
      { id: "a", text: "16 250 kr." },
      { id: "b", text: "25 000 kr." },
      { id: "c", text: "10 000 kr." },
      { id: "d", text: "31 250 kr." },
    ],
    correctId: "a",
    explanation:
      "K-1048 är orörd, 6 250 kr. K-1100 är öppen med 10 000 kr. Summan är 16 250 kr. Finns inga andra kundposter ska 1510 visa 16 250 kr.",
  },
  {
    id: "q-rk-manad-3",
    prompt: "Vilken marspost minskar försäljningsintäkten?",
    choices: [
      { id: "a", text: "Kreditfakturan på 4 000 kr exklusive moms." },
      { id: "b", text: "Delbetalningen på 10 000 kr." },
      { id: "c", text: "Leverantörsfakturan L-310." },
      { id: "d", text: "Själva avstämningen den 31 mars." },
    ],
    correctId: "a",
    explanation:
      "Kreditfakturan debiterar 3001 med nettobeloppet. Delbetalningen rör bara 1930 och 1510. L-310 är en kostnad. En avstämning som stämmer bokför ingen ny intäkt.",
  },
];

export const reskontraLessons: Lesson[] = [
  {
    id: "rk-vad",
    trackId: "reskontra",
    level: "nyborjare",
    title: "Vad är reskontra?",
    minutes: 6,
    lede: "Huvudboken har summan. Reskontran har fakturorna bakom summan.",
    blocks: [
      {
        t: "p",
        text: "En reskontra är en specifikation vid sidan av huvudboken. Kundreskontran listar varje öppen kundfaktura: kund, fakturanummer, förfallodag och belopp. Leverantörsreskontran gör samma sak för det bolaget ska betala. Huvudboken har bara kontrollkontot. Spåret följer svensk praxis och BAS-kontoplanen. Bolaget i exemplen, Solbacken Handel AB, är påhittat, och det är även kunderna och leverantörerna.",
      },
      {
        t: "ul",
        items: [
          "Kundreskontran stäms mot 1510 Kundfordringar.",
          "Leverantörsreskontran stäms mot 2440 Leverantörsskulder.",
          "En betalning på fel faktura kan lämna saldot rätt och ändå ge fel krav till kunden.",
          "En bokning direkt i huvudboken, utan att reskontran uppdateras, syns som en differens.",
        ],
      },
      {
        t: "p",
        text: "Den 31 mars har Solbacken tre öppna kundfakturor. Summan är 12 500 + 6 250 + 25 000 = 43 750 kr. Konto 1510 ska visa 43 750 kr. Två leverantörsfakturor är öppna, 10 000 + 4 000 = 14 000 kr, och 2440 ska visa 14 000 kr.",
      },
      {
        t: "table",
        caption: "Öppna kundfakturor den 31 mars. Alla parter är påhittade.",
        headers: ["Faktura", "Kund", "Belopp, kr"],
        rows: [
          ["K-1042", "Björkströms Café AB", "12 500"],
          ["K-1048", "Måne Studio AB", "6 250"],
          ["K-1051", "Hedvig & Holm AB", "25 000"],
          ["Summa", "", "43 750"],
        ],
      },
      {
        t: "table",
        caption: "Öppna leverantörsfakturor samma dag.",
        headers: ["Faktura", "Leverantör", "Belopp, kr"],
        rows: [
          ["L-220", "Kontor & Papper AB", "10 000"],
          ["L-228", "Nordlampa AB", "4 000"],
          ["Summa", "", "14 000"],
        ],
      },
      {
        t: "p",
        text: "I BAS 2026 är 1510 och 2440 gruppkonton. Underkontot 1511 heter också Kundfordringar, och 2441 heter Leverantörsskulder. Övningarna bokför på 1510 och 2440, på samma sätt som de andra svenska lektionerna. Följ bolagets kontoplan om den använder underkontona.",
      },
      {
        t: "note",
        text: "Stämmer listan inte med kontrollkontot ska differensen letas upp. Den ska inte parkeras på ett slaskkonto utan att du vet vilken faktura eller vilken betalning den hör till.",
      },
    ],
    journalIds: ["j-rk-kund-betalar", "j-rk-lev-betalas"],
    questionIds: ["q-rk-vad-1", "q-rk-vad-2", "q-rk-vad-3"],
  },
  {
    id: "rk-kund",
    trackId: "reskontra",
    level: "nyborjare",
    title: "Kundfaktura till betalning",
    minutes: 7,
    lede: "Fakturan skapar fordran, intäkt och moms. Betalningen rör bara fordran och bank.",
    blocks: [
      {
        t: "p",
        text: "Solbacken säljer varor med 25 procent moms och använder faktureringsmetoden. Den 2 april ställs faktura K-1060 ut till det påhittade bolaget Kajsa Lind Design AB: 16 000 kr plus moms. Momsen är 16 000 × 0,25 = 4 000 kr. Att betala är 20 000 kr. Förfallodagen är 30 dagar senare. OCR-referensen på fakturan är ett påhittat nummer som bankfilen kan använda för att peka ut K-1060. Referensen är inget konto, och den bevisar inte att beloppet är rätt om det skiljer sig från fakturan.",
      },
      {
        t: "table",
        caption: "Verifikation när K-1060 ställs ut. Kunden har inte betalat.",
        headers: ["Konto", "Debet", "Kredit"],
        rows: [
          ["1510 Kundfordringar", "20 000", ""],
          ["3001 Försäljning inom Sverige, 25 % moms", "", "16 000"],
          ["2611 Utgående moms, 25 %", "", "4 000"],
        ],
      },
      {
        t: "p",
        text: "Samma 20 000 kr läggs som öppen post i kundreskontran, med kund, förfallodag och OCR-referens. När Kajsa Lind Design AB betalar 20 000 kr och referensen pekar på K-1060 matchas posten och fakturan stängs. Bokningen är debet 1930 och kredit 1510 med 20 000 kr. Intäkten och momsen ligger redan. En ny kredit på 3001 skulle räkna försäljningen två gånger.",
      },
      {
        t: "p",
        text: "Saknas referensen kan pengarna ändå ha nått banken. Då får någon matcha belopp och avsändare mot öppna fakturor. Stängs fakturan i reskontran men 1510 aldrig krediteras, eller tvärtom, skiljer listan och huvudboken sig åt. Den skillnaden tas i avstämningen längre fram. Bokslutsmetoden, där momsen kan redovisas vid betalningen, är en annan regel och används inte här. Kontrollera vilken metod bolaget har valt.",
      },
      {
        t: "note",
        text: "Ta inte 25 procent av bruttobeloppet. På 20 000 kr inklusive moms är momsen 20 000 × 0,20 = 4 000 kr. Pålägg på netto och avlyft från brutto är olika räkningar.",
      },
    ],
    journalIds: ["j-rk-kundfaktura", "j-rk-kund-ocr", "j-rk-kundfaktura-stor"],
    questionIds: ["q-rk-kund-1", "q-rk-kund-2", "q-rk-kund-3"],
  },
  {
    id: "rk-lev",
    trackId: "reskontra",
    level: "nyborjare",
    title: "Leverantörsfaktura",
    minutes: 7,
    lede: "Registrera, kontera, attestera, betala. Kostnaden bokförs en gång.",
    blocks: [
      {
        t: "p",
        text: "En leverantörsfaktura kommer in, registreras i leverantörsreskontran och konteras. Attest betyder att en person som får godkänna fakturan har gjort det. Utan attest ska den normalt inte betalas. Förfallodagen styr när betalningen läggs i förslaget. Själva attesten är ingen rad i verifikationen.",
      },
      {
        t: "p",
        text: "Bryggan IT AB, ett påhittat bolag, fakturerar en IT-tjänst: 12 000 kr plus 25 procent moms, 3 000 kr. Att betala är 15 000 kr, förfallodag 20 april. I exemplet hör köpet till den momspliktiga verksamheten, så den ingående momsen är avdragsgill. Den bedömningen är inte automatisk för varje faktura.",
      },
      {
        t: "table",
        caption: "Fakturan registreras. Den är inte betald.",
        headers: ["Konto", "Debet", "Kredit"],
        rows: [
          ["6540 IT-tjänster", "12 000", ""],
          ["2641 Debiterad ingående moms", "3 000", ""],
          ["2440 Leverantörsskulder", "", "15 000"],
        ],
      },
      {
        t: "p",
        text: "Reskontran får en öppen post på 15 000 kr. När fakturan betalas debiteras 2440 och krediteras 1930 med 15 000 kr. Kostnaden och momsen rörs inte. Betalas fakturan före attest är felet ett kontrollfel, även om kontona i övrigt är rätt.",
      },
      {
        t: "note",
        text: "Handelsvaror bokförs på 4010 Inköp av handelsvaror i Sverige, inte på ett konto för externa tjänster. Kontorsmaterial bokförs på 6110. Momsen är fortfarande 25 procent i de här exemplen, och skulden är fortfarande brutto på 2440.",
      },
    ],
    journalIds: ["j-rk-lev-kontor", "j-rk-lev-varor", "j-rk-lev-betala-kontor"],
    questionIds: ["q-rk-lev-1", "q-rk-lev-2", "q-rk-lev-3"],
  },
  {
    id: "rk-kredit",
    trackId: "reskontra",
    level: "mellan",
    title: "Kreditfakturor och delbetalningar",
    minutes: 8,
    lede: "En kredit minskar den ursprungliga posten. En delbetalning lämnar resten öppen.",
    blocks: [
      {
        t: "p",
        text: "K-1060 till Kajsa Lind Design AB var 20 000 kr, varav 16 000 kr netto och 4 000 kr moms. Kunden returnerar varor för 4 000 kr netto. Kreditfakturan är 4 000 × 0,25 = 1 000 kr i moms, alltså 5 000 kr brutto. Öppen post faller från 20 000 kr till 15 000 kr. Det är en minskning av försäljningen, inte en kundförlust.",
      },
      {
        t: "table",
        caption: "Kreditfaktura på kundsidan.",
        headers: ["Konto", "Debet", "Kredit"],
        rows: [
          ["3001 Försäljning inom Sverige, 25 % moms", "4 000", ""],
          ["2611 Utgående moms, 25 %", "1 000", ""],
          ["1510 Kundfordringar", "", "5 000"],
        ],
      },
      {
        t: "p",
        text: "Kunden betalar sedan 9 000 kr av de kvarvarande 15 000 kr. Debet 1930 och kredit 1510 med 9 000 kr. Fakturan stängs inte. Kvar är 6 000 kr, både i reskontran och i huvudboken. Intäkten ändras inte av delbetalningen.",
      },
      {
        t: "p",
        text: "Samma mönster på leverantörssidan. En kreditfaktura på en IT-tjänst minskar skulden med brutto, kostnaden med netto och den ingående momsen med momsbeloppet: debet 2440, kredit 6540, kredit 2641. En delbetalning debiterar 2440 och krediterar 1930 med det som betalats. Resten ligger kvar som öppen post tills förfallodagen eller nästa betalning.",
      },
      {
        t: "note",
        text: "Stäng inte en faktura bara för att en del har kommit in, och bokför inte resten som förlust. Förlust kräver en egen bedömning, i en senare lektion. En prissänkning som ni är överens om är en kreditfaktura.",
      },
    ],
    journalIds: ["j-rk-kredit-kund", "j-rk-delbet-kund", "j-rk-kredit-lev", "j-rk-delbet-lev"],
    questionIds: ["q-rk-kredit-1", "q-rk-kredit-2", "q-rk-kredit-3"],
  },
  {
    id: "rk-match",
    trackId: "reskontra",
    level: "mellan",
    title: "En betalning, flera fakturor",
    minutes: 7,
    lede: "Huvudboken tar summan. Reskontran pekar ut varje faktura, och ett överskott blir tillgodo.",
    blocks: [
      {
        t: "p",
        text: "Björkströms Café AB har två öppna fakturor, K-1042 på 12 500 kr och en senare på 7 500 kr. En inbetalning på 20 000 kr täcker båda. I huvudboken räcker en rad: debet 1930 20 000 kr och kredit 1510 20 000 kr. I kundreskontran stängs båda fakturorna. Övningen ber om just en kreditpost, så att skillnaden mellan summan och specifikationen blir tydlig. Två kreditposter på 1510, 12 500 kr och 7 500 kr, vore också i balans, men det är inte facit här.",
      },
      {
        t: "p",
        text: "Måne Studio AB har en öppen faktura på 6 250 kr och betalar 7 000 kr. Hela 7 000 kr krediteras 1510. Fakturan stängs och kunden får ett tillgodo på 750 kr, ett kreditsaldo i reskontran. Överskottet är inte intäkt och inte moms. Betalas 750 kr tillbaka debiteras 1510 och krediteras 1930. Då är kundens saldo noll, och banken har netto tagit emot de 6 250 kr som fakturan avsåg.",
      },
      {
        t: "p",
        text: "Några kronor i skillnad, till exempel att kunden betalar 12 499 kr på en faktura på 12 500 kr, kan föras mot 3740 Öres- och kronutjämning om bolagets rutin säger det. Lämna inte en krona som en öppen faktura utan att veta varför den finns. Större skillnader ska inte gömmas på 3740.",
      },
      {
        t: "note",
        text: "Ett förskott innan någon faktura finns är inte en öppen post på 1510, eftersom kundreskontran inte har en faktura att stämma av. Förskott från kunder ligger i grupp 2420, med 2429 för övriga förskott. Moms kan bli redovisningsskyldig redan när förskottet tas emot. Kontrollera den tidpunkten mot Skatteverket. Övningarna bokför inte förskott, just för att momstidpunkten inte ska förenklas bort.",
      },
    ],
    journalIds: ["j-rk-en-betalning", "j-rk-for-mycket", "j-rk-aterbetalning"],
    questionIds: ["q-rk-match-1", "q-rk-match-2", "q-rk-match-3"],
  },
  {
    id: "rk-inkasso",
    trackId: "reskontra",
    level: "mellan",
    title: "Påminnelse, ränta och inkasso",
    minutes: 8,
    lede: "Först en påminnelse. Ränta och avgifter har tak och satser som ska kontrolleras.",
    blocks: [
      {
        t: "p",
        text: "När förfallodagen har passerat skickar Solbacken en påminnelse. Själva påminnelsen är ingen verifikation om inget nytt belopp läggs på. Dröjsmålsränta och en påminnelseavgift är nya belopp och ska bokföras, med underlag.",
      },
      {
        t: "p",
        text: "Är ingen ränta avtalad säger räntelagen (1975:635) 6 § att räntan är referensräntan plus 8 procentenheter. Riksbanken fastställer referensräntan varje kalenderhalvår, enligt 9 §. För 1 juli–31 december 2026 är referensräntan 2,00 procent, så den lagstadgade räntan i exemplet är 10 procent. Kontrollera referensräntan för det halvår du räknar. Ett avtal kan säga något annat. Mot en konsument får räntan inte vara oskälig.",
      },
      {
        t: "p",
        text: "Exemplet räknar på en faktura på 36 500 kr inklusive moms, 10 procent ränta och 36 dagar: 36 500 × 0,10 × 36 / 365 = 360 kr. Delningen med 365 är exemplets dagberäkning. Avtalet eller bolagets rutin kan använda en annan. Kontrollera den. Räntan räknas på fakturabeloppet inklusive moms, inte på påminnelseavgiften. Det beskriver Konsumentverket. Kontrollera om ditt fall är ett annat.",
      },
      {
        t: "ul",
        items: [
          "Påminnelseavgift högst 60 kr, och bara om den avtalats senast när skulden uppstod. Lag (1981:739) 2 och 4 §§.",
          "Inkassokrav högst 180 kr, och en amorteringsplan högst 170 kr, om inte särskilda skäl finns. Samma lag, 4 §.",
          "Mellan näringsidkare är förseningsersättningen 450 kr när dröjsmålsränta löper på en vara eller tjänst. Påminnelse och inkasso får då bara tas ut till den del de överstiger 450 kr. 4 a och 5 §§. Ersättningen gäller inte när gäldenären är konsument.",
          "Beloppen står i lagen och kan ändras. Kontrollera paragrafen innan du tar ut avgiften.",
        ],
      },
      {
        t: "p",
        text: "Övningens räntefaktura till Björkströms Café AB är bara 360 kr ränta och 60 kr påminnelseavgift. Förseningsersättningen på 450 kr är med flit inte med, så att kontona syns var för sig. I ett skarpt fall mellan företag kontrollerar du om 450 kr ersätter de lägre avgifterna. I exemplet är räntan och avgiften utan moms. Dröjsmålsränta är normalt inte ett momspliktigt tillhandahållande. Är avgiften i stället betalning för en tjänst kan bedömningen vara en annan. Kontrollera Skatteverket.",
      },
      {
        t: "table",
        caption: "Räntefakturan. 360 + 60 = 420 kr i kundreskontran.",
        headers: ["Konto", "Debet", "Kredit"],
        rows: [
          ["1510 Kundfordringar", "420", ""],
          ["8313 Ränteintäkter från kortfristiga fordringar", "", "360"],
          ["3590 Övriga fakturerade kostnader", "", "60"],
        ],
      },
      {
        t: "p",
        text: "När kunden betalar 420 kr är bokningen debet 1930 och kredit 1510. På leverantörssidan debiteras dröjsmålsränta 8422 och krediteras 2440, så räntan följer med i leverantörsreskontran tills den betalas. Ett inkassokrav är ett formellt krav enligt inkassolagen, inte bara en vänlig påminnelse. Kravet i sig bokförs inte. Avgiften bokförs om den tas ut och underlaget finns.",
      },
      {
        t: "note",
        text: "60, 180, 170 och 450 kronor, och referensräntan 2,00 procent andra halvåret 2026, är fakta att kontrollera. Lär dig inte beloppen som om de gällde varje år. Räkneexemplet med 360 kr visar metoden för just de talen.",
      },
    ],
    journalIds: ["j-rk-ranta", "j-rk-ranta-lev", "j-rk-ranta-betalas"],
    questionIds: ["q-rk-ink-1", "q-rk-ink-2", "q-rk-ink-3"],
  },
  {
    id: "rk-forlust",
    trackId: "reskontra",
    level: "mellan",
    title: "Osäkra fordringar och kundförluster",
    minutes: 8,
    lede: "Osäker fordran skrivs ner utan moms. Konstaterad förlust tar bort fakturan och kan minska momsen.",
    blocks: [
      {
        t: "p",
        text: "En faktura som är gammal är inte automatiskt förlorad. Solbacken bedömer varje fordran. Är det osäkert om kunden betalar, men kravet finns kvar, är förlusten befarad. Är det visat att kunden sannolikt inte kan betala, eller att skulden i praktiken inte går att driva in, kan förlusten vara konstaterad. En tvist om priset är inte en kundförlust. Då ställs en kreditfaktura ut.",
      },
      {
        t: "p",
        text: "Hedvig & Holm AB har en obetald faktura på 12 500 kr, varav 10 000 kr netto och 2 500 kr moms. Momsen är redan redovisad. Vid bokslutet bedöms fordran osäker, inte konstaterad. Nedskrivningen görs exklusive moms, eftersom momsen inte får minskas ännu. Kundreskontran behåller fakturan på 12 500 kr, och 1510 rörs inte. Då stämmer listan fortfarande med huvudboken. Netto i balansräkningen är 1510 minus 1519.",
      },
      {
        t: "table",
        caption: "Befarad förlust. 1510 är fortfarande 12 500 kr.",
        headers: ["Konto", "Debet", "Kredit"],
        rows: [
          ["6352 Befarade förluster på kundfordringar", "10 000", ""],
          ["1519 Nedskrivning av kundfordringar", "", "10 000"],
        ],
      },
      {
        t: "p",
        text: "Blir förlusten senare konstaterad återförs nedskrivningen först, så att samma förlust inte ligger två gånger: debet 1519 10 000 kr och kredit 6352 10 000 kr. Därefter tas fakturan bort. Debet 6351 med 10 000 kr, debet 2611 med 2 500 kr och kredit 1510 med 12 500 kr. Posten lämnar kundreskontran. Momsen minskas på kontot för utgående moms, med samma sats som på den ursprungliga fakturan, inte som ingående moms på 2641.",
      },
      {
        t: "p",
        text: "Skatteverket beskriver en konstaterad förlust som att kunden sannolikt inte kommer att betala, till exempel efter en konkurs utan förväntad utdelning eller en utredning från Kronofogden som visar att tillgångarna inte räcker. Myndigheten beskriver också ett fall där skulden i praktiken inte går att driva in: fakturan understiger 1 000 kr, minst åtta månader har gått sedan förfallodagen, och både påminnelse och inkassokrav har skickats. Varje faktura bedöms för sig. En påminnelse ensam räcker inte. Beloppsgränsen, tidsgränsen och den övriga bedömningen kan ändras. Kontrollera Skatteverket innan du minskar momsen. Spåret använder faktureringsmetoden. Har momsen aldrig redovisats, till exempel under bokslutsmetoden, är momskorrigeringen en annan fråga.",
      },
      {
        t: "p",
        text: "Betalar kunden efter avskrivningen redovisas momsen igen. Inbetalningen debiterar 1930. Netto krediteras 3950 Återvunna, tidigare avskrivna kundfordringar, och momsen krediterar 2611. Bokfördes förlusten samma år kan bolagets rutin vara att återföra 6351 i stället för 3950. Övningen använder 3950. Följ kontoplanen, och kontrollera att momsen kommer med.",
      },
      {
        t: "note",
        text: "Skriv inte ner en osäker fordran genom att kreditera 1510. Då slutar kundreskontran att stämma, och momsen kan råka följa med för tidigt. 1519 är värderegleringen. 1510 är fortfarande listans kontrollkonto.",
      },
    ],
    journalIds: ["j-rk-befarad", "j-rk-konstaterad", "j-rk-atervunnen"],
    questionIds: ["q-rk-forlust-1", "q-rk-forlust-2", "q-rk-forlust-3"],
  },
  {
    id: "rk-avstam",
    trackId: "reskontra",
    level: "mellan",
    title: "Avstämning mot huvudboken",
    minutes: 7,
    lede: "Reskontralistan och kontrollkontot ska visa samma kronor. Åldern visar var du ska leta, inte att pengarna är förlorade.",
    blocks: [
      {
        t: "p",
        text: "Avstämningen jämför den öppna reskontralistan med saldot på kontrollkontot. Kundlistan mot 1510, leverantörslistan mot 2440. Båda underlagen ska finnas. En bock utan listan är inte en avstämning. Stämmer beloppen är du inte klar förrän du också förstår att inga poster ligger på fel kund eller fel faktura. Saldot kan vara rätt även då, men påminnelsen går till fel mottagare.",
      },
      {
        t: "p",
        text: "Ett påhittat läge: kundreskontran visar 12 500 + 7 500 + 6 250 = 26 250 kr. Konto 1510 visar 31 250 kr. Differensen är 5 000 kr. I exemplet har en inbetalning på 5 000 kr stängt fakturan i reskontran, men i huvudboken krediterades 3001 i stället för 1510. Banken stämmer. Rättelsen debiterar 3001 med 5 000 kr och krediterar 1510 med 5 000 kr. Därefter visar båda 26 250 kr. Intäkten var redan bokförd när fakturan ställdes ut, så den andra krediten på 3001 var en dubblett.",
      },
      {
        t: "p",
        text: "På leverantörssidan kan en betalning ha debiterat kostnadskontot igen i stället för 2440. Rättelsen debiterar 2440 och krediterar kostnadskontot. En kreditfaktura som bara ligger i reskontran bokförs i huvudboken med samma belopp som listan redan har minskat. Börja med den sortens kända fel innan du letar ören.",
      },
      {
        t: "table",
        caption: "Åldersanalys per den 1 april 2026. Dagarna är räknade från förfallodagen. Beloppen är påhittade.",
        headers: ["Faktura", "Kund", "Förfall", "Belopp, kr", "Dagar"],
        rows: [
          ["K-1042", "Björkströms Café AB", "15 mars 2026", "12 500", "17"],
          ["K-1048", "Måne Studio AB", "1 februari 2026", "6 250", "59"],
          ["K-0990", "Hedvig & Holm AB", "1 december 2025", "25 000", "121"],
        ],
      },
      {
        t: "p",
        text: "Intervallen blir 1–30 dagar 12 500 kr, 31–60 dagar 6 250 kr, 61–90 dagar 0 kr och över 90 dagar 25 000 kr. Analysen säger var uppföljningen ska börja. Den gör inte förlusten konstaterad och den minskar inte momsen. Posten över 90 dagar kan behöva en nedskrivning via 1519 om bedömningen är att den är osäker. Underlaget för en konstaterad förlust är ett annat steg.",
      },
      {
        t: "note",
        text: "Stäm listan mot huvudboken innan du använder saldot i en rapport eller en påminnelsekörning. En differens är ett fel att förklara, inte en avrundning att lämna.",
      },
    ],
    journalIds: ["j-rk-ratt-intakt", "j-rk-ratt-kostnad", "j-rk-kredit-saknas"],
    questionIds: ["q-rk-av-1", "q-rk-av-2", "q-rk-av-3"],
  },
  {
    id: "rk-bokslut",
    trackId: "reskontra",
    level: "avancerad",
    title: "Periodisering vid bokslut",
    minutes: 8,
    lede: "2440 ska bara innehålla fakturor som finns i leverantörsreskontran. Saknas fakturan är skulden upplupen.",
    blocks: [
      {
        t: "p",
        text: "Vid bokslutet den 31 december ska kostnader som hör till året med, även om fakturan kommer i januari. Samtidigt ska 2440 fortfarande kunna stämmas mot leverantörsreskontran. De två kraven pekar på olika konton. Finns fakturan och är den registrerad i reskontran hör den hemma på 2440. Finns den inte är skulden upplupen. BAS 2026 har 2995 Ej ankomna leverantörsfakturor. Bolagets kontoplan kan använda ett annat konto i grupp 2990. Följ planen, men blanda inte in posten i 2440 om den inte finns på listan.",
      },
      {
        t: "p",
        text: "El för december uppskattas till 3 000 kr exklusive moms. Ingen faktura har kommit. Debet 5020 El 3 000 kr, kredit 2995 3 000 kr. Ingen momsrad: det finns ingen faktura, och spåret använder faktureringsmetoden, där ingående moms bokförs när fakturan bokförs. Bokslutsmetoden har en annan tidpunkt. Kontrollera vilken metod bolaget använder.",
      },
      {
        t: "p",
        text: "I januari kommer fakturan på 3 200 kr plus 25 procent moms, 800 kr. Att betala är 4 000 kr, och fakturan registreras i reskontran. Upplupet löses upp med 3 000 kr, de extra 200 kr debiterar 5020, momsen debiterar 2641 och hela 4 000 kr krediterar 2440. Debet och kredit är båda 4 000 kr. Listan och 2440 visar samma skuld.",
      },
      {
        t: "table",
        caption: "Januari, när elfakturan finns. Upplupet var 3 000 kr.",
        headers: ["Konto", "Debet", "Kredit"],
        rows: [
          ["2995 Ej ankomna leverantörsfakturor", "3 000", ""],
          ["5020 El", "200", ""],
          ["2641 Debiterad ingående moms", "800", ""],
          ["2440 Leverantörsskulder", "", "4 000"],
        ],
      },
      {
        t: "p",
        text: "En varufaktura som redan är mottagen och lagd i reskontran bokförs på 2440 även om varorna levererades i december. Den ska inte dessutom läggas på 2995. På kundsidan gäller spegelbilden: en leverans i december som inte är fakturerad är inte en post på 1510. Upplupen intäkt kan ligga på 1790 Övriga förutbetalda kostnader och upplupna intäkter tills fakturan ställs ut och kundreskontran får en post. Övningarna i den här lektionen stannar vid leverantörsskulden.",
      },
      {
        t: "note",
        text: "Periodiseringen ska gå att förklara: vad den avser, hur beloppet är räknat och vilket konto den löses upp mot. Den är inte ett sätt att välja ett resultat. När fakturan kommer ska upplupet bort, så att kostnaden inte ligger både som upplupen och som faktura.",
      },
    ],
    journalIds: ["j-rk-upplupet", "j-rk-faktura-kommer", "j-rk-faktura-inne"],
    questionIds: ["q-rk-bok-1", "q-rk-bok-2", "q-rk-bok-3"],
  },
  {
    id: "rk-manad",
    trackId: "reskontra",
    level: "avancerad",
    title: "En månad i reskontran",
    minutes: 8,
    lede: "Fyra verifikationer i mars, och en avstämning som ska gå jämnt ut.",
    blocks: [
      {
        t: "p",
        text: "Den 1 mars har Solbacken en enda öppen kundfaktura: K-1048 till Måne Studio AB på 6 250 kr. Den ligger på 1510. Leverantörsreskontran är tom och 2440 är 0 kr. Under månaden händer fyra saker. Varje övning är en egen verifikation. Alla motparter är påhittade.",
      },
      {
        t: "ul",
        items: [
          "3 mars: K-1100 till Björkströms Café AB, varor 20 000 kr plus 25 procent moms, 5 000 kr. Att betala 25 000 kr. Förfallodag 2 april.",
          "10 mars: L-310 från Kontor & Papper AB, kontorsmaterial 1 600 kr plus moms 400 kr. Att betala 2 000 kr. Fakturan är attesterad och obetald.",
          "18 mars: Björkströms Café AB betalar 10 000 kr på K-1100. Resten är öppet.",
          "25 mars: kreditfaktura på returnerade varor, 4 000 kr plus moms 1 000 kr, mot K-1100.",
        ],
      },
      {
        t: "p",
        text: "Efter kreditfakturan är K-1100 öppen med 25 000 − 10 000 − 5 000 = 10 000 kr. K-1048 är orörd. Kundreskontran den 31 mars är 10 000 + 6 250 = 16 250 kr, och 1510 ska visa 16 250 kr. L-310 är obetald, så leverantörsreskontran och 2440 ska visa 2 000 kr. Stämmer båda listorna finns ingen differens att bokföra. Avstämningen är ändå gjord, eftersom båda underlagen är lästa.",
      },
      {
        t: "table",
        caption: "Öppet den 31 mars, om de fyra verifikationerna är rätt.",
        headers: ["Lista", "Poster", "Belopp, kr"],
        rows: [
          ["Kundreskontra", "K-1100 10 000 och K-1048 6 250", "16 250"],
          ["Konto 1510", "Samma poster", "16 250"],
          ["Leverantörsreskontra", "L-310", "2 000"],
          ["Konto 2440", "Samma faktura", "2 000"],
        ],
      },
      {
        t: "p",
        text: "Intäkten i mars från de här posterna är 20 000 − 4 000 = 16 000 kr på 3001. Utgående moms är 5 000 − 1 000 = 4 000 kr. Delbetalningen påverkar inte de talen. Kostnaden är 1 600 kr på 6110 och ingående moms 400 kr på 2641. Använd de talen när du kontrollerar övningarna, inte som en ny verifikation.",
      },
      {
        t: "note",
        text: "Månaden är ett slutet exempel. Ligger något annat öppet i ett riktigt bolag ska det med i listan. En avstämning som glömmer en gammal faktura ser jämn ut och är ändå fel.",
      },
    ],
    journalIds: ["j-rk-mar-kund", "j-rk-mar-lev", "j-rk-mar-del", "j-rk-mar-kredit"],
    questionIds: ["q-rk-manad-1", "q-rk-manad-2", "q-rk-manad-3"],
  },
];
