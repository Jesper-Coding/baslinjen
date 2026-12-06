import type { JournalExercise, Lesson, Question } from "./types";

const cash = { id: "1000", label: "1000 Cash (kassa)" };
const ar = { id: "1100", label: "1100 Accounts receivable (kundfordringar)" };
const allowance = { id: "1150", label: "1150 Allowance for doubtful accounts (reserv för osäkra fordringar)" };
const inventory = { id: "1200", label: "1200 Inventory (varulager)" };
const prepaid = { id: "1400", label: "1400 Prepaid insurance (förutbetald försäkring)" };
const equipment = { id: "1500", label: "1500 Equipment (inventarier)" };
const accum = { id: "1550", label: "1550 Accumulated depreciation (ackumulerade avskrivningar)" };
const rou = { id: "1700", label: "1700 Right-of-use asset (nyttjanderättstillgång)" };
const ap = { id: "2000", label: "2000 Accounts payable (leverantörsskulder)" };
const salesTax = { id: "2100", label: "2100 Sales tax payable (skuld för sales tax)" };
const accrued = { id: "2200", label: "2200 Accrued expenses (upplupna kostnader)" };
const contract = { id: "2300", label: "2300 Contract liability (avtalsskuld)" };
const leaseLiab = { id: "2500", label: "2500 Lease liability (leasingskuld)" };
const stock = { id: "3000", label: "3000 Common stock (aktiekapital)" };
const retained = { id: "3200", label: "3200 Retained earnings (balanserade vinstmedel)" };
const sales = { id: "4000", label: "4000 Sales revenue (försäljningsintäkt)" };
const service = { id: "4100", label: "4100 Service revenue (tjänsteintäkt)" };
const cogs = { id: "5000", label: "5000 Cost of goods sold (kostnad för sålda varor)" };
const rent = { id: "6000", label: "6000 Rent expense (hyreskostnad)" };
const insurance = { id: "6100", label: "6100 Insurance expense (försäkringskostnad)" };
const depreciation = { id: "6200", label: "6200 Depreciation expense (avskrivning)" };
const badDebt = { id: "6300", label: "6300 Bad debt expense (kundförlust)" };
const salaries = { id: "6400", label: "6400 Salaries expense (lönekostnad)" };
const supplies = { id: "6500", label: "6500 Supplies expense (förbrukningsmaterial)" };

export const usJournalExercises: JournalExercise[] = [
  {
    id: "us-j-stock",
    title: "Ägarna skjuter till kontanter",
    prompt:
      "Northline Inc., ett påhittat handelsföretag och C corporation, får 10 000 dollar i cash (kassa) mot nyemitterat common stock (aktiekapital). Bokför tillskottet. Beloppet är hela dollar.",
    accounts: [cash, stock, ap, sales, retained],
    lines: [
      { side: "debet", account: "1000", amount: 10000 },
      { side: "kredit", account: "3000", amount: 10000 },
    ],
    explanation:
      "Cash är en tillgång och ökar i debet på 1000. Common stock är eget kapital och ökar i kredit på 3000. Det är inte en intäkt. Retained earnings (balanserade vinstmedel) rörs inte förrän bolaget har ett resultat att föra över.",
    currency: "usd",
  },
  {
    id: "us-j-pay-ap",
    title: "Betala en leverantörsskuld",
    prompt:
      "Northline Inc. har redan bokfört en accounts payable (leverantörsskuld) på 2 400 dollar. Nu betalas den från cash. Bokför betalningen, inte den ursprungliga fakturan.",
    accounts: [ap, cash, stock, rent, sales],
    lines: [
      { side: "debet", account: "2000", amount: 2400 },
      { side: "kredit", account: "1000", amount: 2400 },
    ],
    explanation:
      "Skulden på 2000 minskar i debet. Cash på 1000 minskar i kredit. Kostnaden bokfördes när fakturan kom och ska inte bokföras igen.",
    currency: "usd",
  },
  {
    id: "us-j-cash-sale",
    title: "Kontantförsäljning utan sales tax",
    prompt:
      "Northline Inc. säljer varor kontant för 800 dollar. I den här övningen är sales tax med flit utelämnad. Bokför bara cash och sales revenue (försäljningsintäkt). Kostnaden för varorna kommer i lagerlektionen.",
    accounts: [cash, sales, ar, cogs, inventory],
    lines: [
      { side: "debet", account: "1000", amount: 800 },
      { side: "kredit", account: "4000", amount: 800 },
    ],
    explanation:
      "1000 Cash är en balanspost. 4000 Sales revenue är en resultaträkning. Vinsten flyttas till retained earnings när perioden stängs, inte i den här raden. Sales tax tas i en egen lektion.",
    currency: "usd",
  },
  {
    id: "us-j-accrue-rev",
    title: "Utfört arbete, inte fakturerat",
    prompt:
      "Harbor Studio LLC, ett påhittat tjänstebolag, har utfört ett designuppdrag för 4 500 dollar. Kunden ska betala, men fakturan är inte skickad. Rätten att fakturera är ovillkorlig, bortsett från att fakturan saknas. Bokför accounts receivable och service revenue.",
    accounts: [ar, service, cash, contract, sales],
    lines: [
      { side: "debet", account: "1100", amount: 4500 },
      { side: "kredit", account: "4100", amount: 4500 },
    ],
    explanation:
      "Intäkten är intjänad. 4100 krediteras. Fordran på 1100 debiteras. Cash rörs inte. En contract liability (avtalsskuld) används när kunden har betalat i förväg, inte här. Skillnaden mot en contract asset tas i lektionen om ASC 606.",
    currency: "usd",
  },
  {
    id: "us-j-accrue-exp",
    title: "Upplupen lön vid månadsskifte",
    prompt:
      "Harbor Studio LLC har lönekostnad på 3 200 dollar som hör till månaden men inte är betald. Bokför salaries expense (lönekostnad) och accrued expenses (upplupna kostnader). Bokför inte utbetalningen.",
    accounts: [salaries, accrued, cash, ap, service],
    lines: [
      { side: "debet", account: "6400", amount: 3200 },
      { side: "kredit", account: "2200", amount: 3200 },
    ],
    explanation:
      "Kostnaden hör till månaden som gått, så 6400 debiteras. Skulden är beräknad och krediteras 2200, inte 2000 Accounts payable, eftersom någon leverantörsfaktura inte finns. Cash rörs inte förrän lönen betalas.",
    currency: "usd",
  },
  {
    id: "us-j-sales-tax",
    title: "Försäljning med exempel på sales tax",
    prompt:
      "Northline Inc. säljer varor på faktura för 1 000 dollar plus 8 procent sales tax. 8 procent är en påhittad sammanlagd delstatlig och lokal sats för exemplet, inte en nationell sats. Kunden har inte betalat. Bokför fordran, försäljning och sales tax payable.",
    accounts: [ar, sales, salesTax, cash, service],
    lines: [
      { side: "debet", account: "1100", amount: 1080 },
      { side: "kredit", account: "4000", amount: 1000 },
      { side: "kredit", account: "2100", amount: 80 },
    ],
    explanation:
      "Kunden ska betala 1 080 dollar, så 1100 debiteras med brutto. Intäkten är 1 000 dollar på 4000. Skatten 80 dollar är inte en intäkt. Den är en skuld till delstaten eller kommunen och krediteras 2100.",
    currency: "usd",
  },
  {
    id: "us-j-tax-cost",
    title: "Inköp där sales tax ingår i kostnaden",
    prompt:
      "Harbor Studio LLC köper förbrukningsmaterial kontant. Priset är 200 dollar plus 16 dollar i samma påhittade sales tax på 8 procent. Bolaget kostnadsför små inköp direkt. Bokför hela utbetalningen som supplies expense (förbrukningsmaterial). Ingen fordran på skatten.",
    accounts: [supplies, cash, salesTax, inventory, ap],
    lines: [
      { side: "debet", account: "6500", amount: 216 },
      { side: "kredit", account: "1000", amount: 216 },
    ],
    explanation:
      "Sales tax på ett inköp är normalt en del av kostnaden, inte en avdragsgill ingående skatt som svensk moms. 216 dollar debiterar 6500 och krediterar 1000. 2100 används när bolaget tar in skatt av sina kunder, inte när det själv betalar skatt på ett litet inköp.",
    currency: "usd",
  },
  {
    id: "us-j-allowance",
    title: "Reserv för osäkra kundfordringar",
    prompt:
      "Northline Inc. uppskattar att 900 dollar av kundfordringarna inte kommer att betalas. Beloppet är givet i övningen, inte en procentsats ur lagen. Bokför bad debt expense (kundförlust) mot allowance for doubtful accounts (reserven).",
    accounts: [badDebt, allowance, ar, sales, ap],
    lines: [
      { side: "debet", account: "6300", amount: 900 },
      { side: "kredit", account: "1150", amount: 900 },
    ],
    explanation:
      "Kostnaden 6300 debiteras. Reserven 1150 är ett kontrattillgångskonto och ökar i kredit. Kundfordran 1100 rörs inte förrän en bestämd faktura skrivs bort. Nettofordran är 1100 minus 1150.",
    currency: "usd",
  },
  {
    id: "us-j-writeoff",
    title: "Skriv bort en konstaterad kundförlust",
    prompt:
      "En bestämd kundfordran på 250 dollar är förlorad. Northline Inc. använder reservmetoden och har redan en allowance. Bokför bortskrivningen. Ingen ny kostnad.",
    accounts: [allowance, ar, badDebt, cash, sales],
    lines: [
      { side: "debet", account: "1150", amount: 250 },
      { side: "kredit", account: "1100", amount: 250 },
    ],
    explanation:
      "Reserven minskar i debet och fordran minskar i kredit. Nettofordran är oförändrad, eftersom båda kontona minskar. Kostnaden togs när reserven bokfördes. Direct write-off, att debitera 6300 först nu, är inte den här metoden.",
    currency: "usd",
  },
  {
    id: "us-j-buy-inv",
    title: "Köp av handelsvaror, löpande lager",
    prompt:
      "Northline Inc. köper handelsvaror på faktura för 6 000 dollar. Bolaget använder perpetual inventory (löpande lagerredovisning): lagret uppdateras vid köpet. Sales tax är utelämnad i beloppet. Bokför inventory (varulager) och accounts payable.",
    accounts: [inventory, ap, cash, cogs, sales],
    lines: [
      { side: "debet", account: "1200", amount: 6000 },
      { side: "kredit", account: "2000", amount: 6000 },
    ],
    explanation:
      "1200 är en tillgång och debiteras. 2000 krediteras tills fakturan betalas. Cost of goods sold bokförs när varorna säljs, inte när de köps, i en löpande redovisning.",
    currency: "usd",
  },
  {
    id: "us-j-sell-inv",
    title: "Försäljning och kostnad för sålda varor",
    prompt:
      "Northline Inc. säljer varor på faktura för 2 500 dollar. Anskaffningsvärdet enligt bolagets FIFO-beräkning är 1 500 dollar. Det talet är givet. Bokför både intäkten och cost of goods sold. Ingen sales tax.",
    accounts: [ar, sales, cogs, inventory, cash],
    lines: [
      { side: "debet", account: "1100", amount: 2500 },
      { side: "kredit", account: "4000", amount: 2500 },
      { side: "debet", account: "5000", amount: 1500 },
      { side: "kredit", account: "1200", amount: 1500 },
    ],
    explanation:
      "Intäkten är 2 500 dollar: debet 1100, kredit 4000. Kostnaden är 1 500 dollar: debet 5000, kredit 1200. Debet och kredit är båda 4 000 dollar. Bruttovinsten är 1 000 dollar och syns när rapporten ställs upp, inte som ett eget konto i den här verifikationen.",
    currency: "usd",
  },
  {
    id: "us-j-buy-asset",
    title: "Köp av inventarier",
    prompt:
      "Millworks Inc., ett påhittat tillverkande bolag, köper en maskin kontant för 12 000 dollar. Eventuell sales tax ingår redan i beloppet och är en del av anskaffningsvärdet. Bokför equipment (inventarier) och cash. Ingen avskrivning ännu.",
    accounts: [equipment, cash, ap, accum, depreciation],
    lines: [
      { side: "debet", account: "1500", amount: 12000 },
      { side: "kredit", account: "1000", amount: 12000 },
    ],
    explanation:
      "1500 är en anläggningstillgång och debiteras med hela anskaffningsvärdet. 1000 krediteras. Accumulated depreciation används först när maskinen skrivs av. Till skillnad från svensk moms blir betald sales tax inte en egen fordran.",
    currency: "usd",
  },
  {
    id: "us-j-depr",
    title: "Linjär avskrivning, år ett",
    prompt:
      "Samma maskin skrivs av linjärt på fem år utan restvärde. Bokför år ett: 2 400 dollar. Rör inte anskaffningsvärdet på 1500.",
    accounts: [depreciation, accum, equipment, cash, rent],
    lines: [
      { side: "debet", account: "6200", amount: 2400 },
      { side: "kredit", account: "1550", amount: 2400 },
    ],
    explanation:
      "12 000 / 5 = 2 400 dollar. Kostnaden är 6200. Motkontot 1550 är ett kontrattillgångskonto. 1500 står kvar på 12 000. Bokfört värde är skillnaden, 9 600 dollar efter första året.",
    currency: "usd",
  },
  {
    id: "us-j-prepaid",
    title: "Försäkring som gäller hela året",
    prompt:
      "Harbor Studio LLC betalar 12 000 dollar i cash den 1 januari för en försäkring som gäller tolv månader. Bokför den ännu inte som kostnad. Lägg den som prepaid insurance (förutbetald försäkring).",
    accounts: [prepaid, cash, insurance, ap, accrued],
    lines: [
      { side: "debet", account: "1400", amount: 12000 },
      { side: "kredit", account: "1000", amount: 12000 },
    ],
    explanation:
      "1400 är en tillgång: bolaget har betalat för skydd som ännu inte förbrukats. Kostnaden 6100 kommer när tiden går. Cash minskar nu.",
    currency: "usd",
  },
  {
    id: "us-j-prepaid-month",
    title: "En månad av försäkringen",
    prompt:
      "En tolftedel av premien på 12 000 dollar har gått. Bokför månadens insurance expense och minska prepaid insurance. Cash rörs inte.",
    accounts: [insurance, prepaid, cash, accrued, rent],
    lines: [
      { side: "debet", account: "6100", amount: 1000 },
      { side: "kredit", account: "1400", amount: 1000 },
    ],
    explanation:
      "12 000 / 12 = 1 000 dollar blir kostnad på 6100. Tillgången 1400 minskar i kredit. Det är en adjusting entry (bokslutstransaktion under månaden). Betalningen är redan gjord.",
    currency: "usd",
  },
  {
    id: "us-j-contract",
    title: "Årsabonnemang betalt i förväg",
    prompt:
      "Ledgerlane Inc., ett påhittat SaaS-bolag och C corporation, tar emot 12 000 dollar i cash den 1 januari för ett års åtkomst till tjänsten. Lektionen behandlar avtalet som en enda performance obligation som uppfylls över tid. Bokför cash och contract liability (avtalsskuld). Ingen intäkt ännu.",
    accounts: [cash, contract, service, ar, sales],
    lines: [
      { side: "debet", account: "1000", amount: 12000 },
      { side: "kredit", account: "2300", amount: 12000 },
    ],
    explanation:
      "Pengarna har kommit, men prestationen ligger i framtiden. 2300 är en skuld, ibland kallad deferred revenue eller unearned revenue. Service revenue bokförs när bolaget uppfyller åtagandet, här månad för månad i nästa övning.",
    currency: "usd",
  },
  {
    id: "us-j-recognize",
    title: "En månad av abonnemanget",
    prompt:
      "Ledgerlane Inc. har tillhandahållit tjänsten i en månad. En tolftedel av de 12 000 dollarna är intjänad. Bokför omföringen från contract liability till service revenue.",
    accounts: [contract, service, cash, ar, sales],
    lines: [
      { side: "debet", account: "2300", amount: 1000 },
      { side: "kredit", account: "4100", amount: 1000 },
    ],
    explanation:
      "12 000 / 12 = 1 000 dollar. Skulden minskar i debet. Intäkten ökar i kredit. Cash rörs inte den här månaden. Linjär fördelning är en förenkling när åtkomsten är en jämn tjänst över tiden.",
    currency: "usd",
  },
  {
    id: "us-j-lease",
    title: "Leasing vid starten",
    prompt:
      "Harbor Studio LLC tar en lokal på leasing som leasetagare. Nuvärdet av de obetalda leasingavgifterna är givet: 27 000 dollar. Räkna inte fram räntan. Inga initiala merkostnader och ingen betalning vid starten i den här övningen. Bokför right-of-use asset (nyttjanderättstillgång) och lease liability (leasingskuld).",
    accounts: [rou, leaseLiab, cash, rent, accum],
    lines: [
      { side: "debet", account: "1700", amount: 27000 },
      { side: "kredit", account: "2500", amount: 27000 },
    ],
    explanation:
      "Under ASC 842 tar leasetagaren upp de flesta avtal i balansräkningen. 1700 debiteras och 2500 krediteras med det givna nuvärdet. Senare betalningar delas i praktiken mellan ränta och amortering. Den delningen ingår inte här, eftersom räntan inte är given.",
    currency: "usd",
  },
  {
    id: "us-j-missed-bill",
    title: "En faktura som kontrollen hittade",
    prompt:
      "Månadsavstämningen hos Northline Inc. hittar en hyresfaktura på 1 800 dollar som aldrig bokfördes. Fakturan är inte betald. Bokför rent expense och accounts payable. Det här är korrigeringen, inte attestflödet.",
    accounts: [rent, ap, cash, accrued, prepaid],
    lines: [
      { side: "debet", account: "6000", amount: 1800 },
      { side: "kredit", account: "2000", amount: 1800 },
    ],
    explanation:
      "Kostnaden hör till perioden och debiterar 6000. Skulden krediterar 2000. Cash rörs inte förrän någon betalar. Att fakturan hittades beror på att en annan person än den som betalar stämde öppna fakturor mot kontot.",
    currency: "usd",
  },
  {
    id: "us-j-elim",
    title: "Eliminera en koncernintern skuld",
    prompt:
      "Northline Inc. har en fordran på 5 000 dollar på sitt helägda dotterbolag. Dotterbolaget har en lika stor accounts payable till moderbolaget. Bokför elimineringen som i ett koncernblad: skulden i debet och fordran i kredit. Det är inte en betalning och inte en post i moderbolagets juridiska bokföring.",
    accounts: [ap, ar, cash, sales, stock],
    lines: [
      { side: "debet", account: "2000", amount: 5000 },
      { side: "kredit", account: "1100", amount: 5000 },
    ],
    explanation:
      "I koncernen kan bolaget inte ha en skuld till sig självt. Elimineringen tar bort 2000 och 1100 med 5 000 dollar. Cash rörs inte. Verifikationen i övningen använder samma formulär som en vanlig bokning, men i praktiken ligger raden i konsolideringsbladet.",
    currency: "usd",
  },
];

export const usQuestions: Question[] = [
  {
    id: "us-q-eq-1",
    prompt: "Vilken ekvation är balansräkningens accounting equation i US GAAP, i sin korta form?",
    choices: [
      { id: "a", text: "Tillgångar = skulder + eget kapital." },
      { id: "b", text: "Tillgångar = intäkter − kostnader." },
      { id: "c", text: "Cash = common stock, alltid." },
      { id: "d", text: "Tillgångar = bara skulder. Eget kapital bokförs inte." },
    ],
    correctId: "a",
    explanation:
      "Assets = liabilities + equity. Intäkter och kostnader förklarar förändringen i eget kapital. De ersätter inte ekvationen. Common stock är en del av eget kapital, inte hela balansräkningen.",
  },
  {
    id: "us-q-eq-2",
    prompt: "En tillgång ökar. Vilken sida används i den amerikanska bokföringen?",
    choices: [
      { id: "a", text: "Kredit, eftersom USA vänder på debet och kredit." },
      { id: "b", text: "Debet." },
      { id: "c", text: "Båda sidor med samma konto och samma belopp." },
      { id: "d", text: "Ingen sida. Tillgångar bokförs bara i årsrapporten." },
    ],
    correctId: "b",
    explanation:
      "Debet och kredit fungerar som i Sverige. Tillgångar och kostnader ökar i debet. Skulder, eget kapital och intäkter ökar i kredit. Det som skiljer är orden och kontoplanen, inte sidan.",
  },
  {
    id: "us-q-eq-3",
    prompt: "Vad är exempelkontoplanen i det här spåret?",
    choices: [
      { id: "a", text: "Den amerikanska motsvarigheten till BAS, fastställd av FASB." },
      { id: "b", text: "En påhittad plan med vanliga nummer, till exempel 1000 Cash. Ett riktigt bolag kan använda andra nummer." },
      { id: "c", text: "BAS 2026, översatt till engelska." },
      { id: "d", text: "En plan som bara LLC får använda." },
    ],
    correctId: "b",
    explanation:
      "USA har ingen nationell kontoplan som BAS. FASB ger redovisningsregler, inte kontonummer. 1000 Cash och 2000 Accounts payable är vanliga exempel, inte ett lagkrav.",
  },
  {
    id: "us-q-fs-1",
    prompt: "Vilka är de fyra finansiella rapporterna som en amerikansk lärobok brukar räkna upp?",
    choices: [
      { id: "a", text: "Bara balansräkning och deklaration." },
      { id: "b", text: "Balansräkning, resultaträkning, kassaflödesanalys och rapport över eget kapital." },
      { id: "c", text: "Momsdeklaration, lönelista, budget och huvudbok." },
      { id: "d", text: "BAS-klass 1, 2, 3 och 8." },
    ],
    correctId: "b",
    explanation:
      "Balance sheet, income statement, statement of cash flows och statement of stockholders' equity. Ett privat bolag har inte alltid samma formkrav som ett börsbolag, men de fyra rapporterna är ramverket i US GAAP.",
  },
  {
    id: "us-q-fs-2",
    prompt: "Northline har sålt kontant för 800 dollar. Var syns de 800 dollarna innan året är stängt?",
    choices: [
      { id: "a", text: "Bara som minskning av common stock." },
      { id: "b", text: "Som kostnad på 5000." },
      { id: "c", text: "Som ökning av cash och som sales revenue. Vinsten ingår i eget kapital när rapporten ställs upp, och flyttas till retained earnings när kontona stängs." },
      { id: "d", text: "Som sales tax payable." },
    ],
    correctId: "c",
    explanation:
      "1000 ökar och 4000 ökar. 4000 är ett resultatkonto. Retained earnings är det konto dit resultatet förs vid stängning. Själva försäljningen krediterar inte 3200 direkt i övningen.",
  },
  {
    id: "us-q-fs-3",
    prompt: "En utdelning, dividend, till ägarna är vad?",
    choices: [
      { id: "a", text: "En rörelsekostnad, som hyra." },
      { id: "b", text: "En fördelning av eget kapital. Den minskar retained earnings och är inte en kostnad i resultaträkningen." },
      { id: "c", text: "Alltid en intäkt." },
      { id: "d", text: "En sales tax." },
    ],
    correctId: "b",
    explanation:
      "Dividends är inte expenses. De minskar retained earnings och, när de betalas, cash. I kassaflödet är betalda utdelningar finansiering under US GAAP.",
  },
  {
    id: "us-q-ac-1",
    prompt: "Vad skiljer accrual basis (periodiserad redovisning) från cash basis i den här lektionen?",
    choices: [
      { id: "a", text: "Accrual bokför intäkt när den är intjänad och kostnad när resursen förbrukas. Cash basis tittar i första hand på när pengarna rör sig." },
      { id: "b", text: "Accrual betyder att bara kontanter får bokföras." },
      { id: "c", text: "Cash basis är obligatorisk för alla C corporations enligt ASC 606." },
      { id: "d", text: "De två metoderna ger alltid samma resultat." },
    ],
    correctId: "a",
    explanation:
      "US GAAP-rapporter för de flesta bolag använder accrual. Cash basis kan förekomma i skattebokföring för vissa mindre verksamheter. Skattebokföring och GAAP-bokföring är inte samma sak.",
  },
  {
    id: "us-q-ac-2",
    prompt: "Harbor har utfört uppdraget men inte fakturerat. Rätten att få betalt är ovillkorlig så snart fakturan skickas. Vilken bokning stämmer i lektionens exempel?",
    choices: [
      { id: "a", text: "Debet contract liability och kredit cash." },
      { id: "b", text: "Ingen bokning förrän pengarna kommer." },
      { id: "c", text: "Debet accounts receivable och kredit service revenue." },
      { id: "d", text: "Debet service revenue och kredit accounts receivable." },
    ],
    correctId: "c",
    explanation:
      "Intäkten är intjänad och fordran finns. 1100 debiteras och 4100 krediteras. Contract liability används när betalningen kommer före prestationen.",
  },
  {
    id: "us-q-ac-3",
    prompt: "Vad är matching principle i den här lektionen, och vad är den inte?",
    choices: [
      { id: "a", text: "En paragraf i ASC 606 som alltid slår ut de fem stegen." },
      { id: "b", text: "Ett läroboksord för att kostnader läggs i den period de hör ihop med intäkten eller förbrukningen. FASB:s föreställningsram använder inte ordet som en egen regel ovanför kodifieringen." },
      { id: "c", text: "Kravet att debet och kredit ska vara olika stora." },
      { id: "d", text: "Ett annat namn på sales tax." },
    ],
    correctId: "b",
    explanation:
      "Ordet är användbart i undervisningen. Intäkten styrs av ASC 606, som kommer i en senare lektion. En kostnad bokförs inte i fel år bara för att resultatet ska se jämnt ut.",
  },
  {
    id: "us-q-tx-1",
    prompt: "Vad är sales tax i USA, i den här lektionens mening?",
    choices: [
      { id: "a", text: "En federal moms med satsen 25 procent och avdrag för ingående skatt." },
      { id: "b", text: "En skatt som delstater och ofta kommuner tar ut. Det finns ingen federal moms. Satsen och vad som är skattepliktigt skiljer sig åt." },
      { id: "c", text: "Alltid 8 procent i hela landet." },
      { id: "d", text: "En kostnad som säljaren bokför på 4000 tillsammans med intäkten." },
    ],
    correctId: "b",
    explanation:
      "8 procent i övningen är ett påhittat exempel för en ort, inte en nationell sats. Skatten som tas ut av kunden är en skuld, inte en intäkt.",
  },
  {
    id: "us-q-tx-2",
    prompt: "En vara kostar 1 000 dollar plus 80 dollar i sales tax, såld på faktura. Hur bokar säljaren?",
    choices: [
      { id: "a", text: "Debet accounts receivable 1 080, kredit sales revenue 1 000 och kredit sales tax payable 80." },
      { id: "b", text: "Kredit sales revenue 1 080. Skatten är också intäkt." },
      { id: "c", text: "Debet sales tax payable 80 och kredit cash 80 redan vid fakturan." },
      { id: "d", text: "Ingen skuld, eftersom USA inte har skatt på försäljning." },
    ],
    correctId: "a",
    explanation:
      "Bruttofordran är 1 080. Intäkten är nettot, 1 000. 80 dollar är sales tax payable tills beloppet betalas in till myndigheten.",
  },
  {
    id: "us-q-tx-3",
    prompt: "Harbor betalar sales tax på förbrukningsmaterial som bolaget själv köper. Hur behandlas skatten i exemplet?",
    choices: [
      { id: "a", text: "Som en avdragsgill ingående moms på ett eget konto, samma idé som svensk 2641." },
      { id: "b", text: "Som en del av kostnaden för materialet. Den är inte en fordran mot delstaten i exemplet." },
      { id: "c", text: "Som common stock." },
      { id: "d", text: "Den bokförs inte, eftersom köparen aldrig möter sales tax." },
    ],
    correctId: "b",
    explanation:
      "Det finns ingen allmän avdragsrätt som för svensk ingående moms. Skatten på inköpet följer med varan, lagret eller kostnaden. Use tax kan dessutom uppstå när säljaren inte tog ut skatt. Den räknas inte i övningen.",
  },
  {
    id: "us-q-ar-1",
    prompt: "Hur fungerar allowance method (reservmetoden) i lektionen?",
    choices: [
      { id: "a", text: "Kostnaden bokförs först när en namngiven kund har gått i konkurs, direkt mot kundfordran." },
      { id: "b", text: "En uppskattad förlust debiterar bad debt expense och krediterar allowance for doubtful accounts. En senare bortskrivning minskar reserven och fordran, utan ny kostnad." },
      { id: "c", text: "Reserven är en intäkt." },
      { id: "d", text: "Reserven bokförs bara i skattedeklarationen, aldrig i huvudboken." },
    ],
    correctId: "b",
    explanation:
      "1150 är ett kontrakonto till 1100. Nettofordran är skillnaden. ASC 326 kräver för de flesta bolag en uppskattning av förväntade kreditförluster. Övningens belopp är givet.",
  },
  {
    id: "us-q-ar-2",
    prompt: "En fordran på 250 dollar skrivs bort mot en befintlig reserv. Vad händer med nettofordran?",
    choices: [
      { id: "a", text: "Den minskar med 250 dollar, och en ny kostnad bokförs." },
      { id: "b", text: "Den ökar, eftersom reserven försvinner." },
      { id: "c", text: "Den är oförändrad. Både fordran och reserven minskar." },
      { id: "d", text: "Cash minskar med 250 dollar." },
    ],
    correctId: "c",
    explanation:
      "Debet 1150 och kredit 1100 tar bort samma belopp på båda sidor av nettofordran. Kostnaden låg redan i reservbokningen.",
  },
  {
    id: "us-q-ar-3",
    prompt: "Vad är accounts payable?",
    choices: [
      { id: "a", text: "Kundfordringar, det kunderna ska betala till bolaget." },
      { id: "b", text: "Aktiekapital." },
      { id: "c", text: "En intäkt." },
      { id: "d", text: "Leverantörsskulder, det bolaget ska betala för sådant det redan har tagit emot och bokfört." },
    ],
    correctId: "d",
    explanation:
      "2000 Accounts payable ökar i kredit när fakturan bokförs och minskar i debet när den betalas. 1100 är accounts receivable, motsatsen i riktning.",
  },
  {
    id: "us-q-inv-1",
    prompt: "Priserna stiger. Samma varor säljs. Hur skiljer sig FIFO och LIFO i lektionens räkneexempel?",
    choices: [
      { id: "a", text: "LIFO ger högre kostnad för sålda varor och lägre kvarvarande lager än FIFO." },
      { id: "b", text: "FIFO och LIFO ger alltid samma kostnad." },
      { id: "c", text: "LIFO är förbjuden i US GAAP och obligatorisk i IFRS." },
      { id: "d", text: "FIFO bokför lagret som en skuld." },
    ],
    correctId: "a",
    explanation:
      "När det senaste inköpet är dyrare lägger LIFO den högre kostnaden i resultatet och lämnar det äldre, billigare lagret i balansräkningen. IFRS tillåter inte LIFO. US GAAP gör det.",
  },
  {
    id: "us-q-inv-2",
    prompt: "Tio enheter köps för 10 dollar och tio för 14 dollar. Tio enheter säljs. Vad är cost of goods sold vid vägt genomsnitt i periodexemplet?",
    choices: [
      { id: "a", text: "100 dollar." },
      { id: "b", text: "140 dollar." },
      { id: "c", text: "120 dollar. Genomsnittet är 12 dollar per enhet." },
      { id: "d", text: "240 dollar, hela lagret." },
    ],
    correctId: "c",
    explanation:
      "(100 + 140) / 20 = 12 dollar. Tio sålda enheter kostar 120 dollar. Kvar i lager är också 120 dollar. Exemplet är ett periodgenomsnitt efter båda inköpen, inte ett löpande glidande snitt.",
  },
  {
    id: "us-q-inv-3",
    prompt: "Vilket lager värderas till lower of cost or net realizable value efter förenklingen i ASC 330, och vilket gör det inte?",
    choices: [
      { id: "a", text: "Allt lager, inklusive LIFO, värderas på exakt samma sätt." },
      { id: "b", text: "FIFO och vägt genomsnitt värderas till lägsta av anskaffningsvärde och nettoförsäljningsvärde. LIFO och retail inventory method ligger kvar på lower of cost or market." },
      { id: "c", text: "Bara SaaS-bolag skriver ner lager." },
      { id: "d", text: "Lager får aldrig skrivas ner under anskaffningsvärdet i US GAAP." },
    ],
    correctId: "b",
    explanation:
      "ASU 2015-11 ändrade mätningen för FIFO och genomsnitt. LIFO och retail method undantogs. En nedskrivning av lager återförs inte senare under US GAAP. Övningen bokför inte själva nedskrivningen.",
  },
  {
    id: "us-q-fa-1",
    prompt: "Maskinen kostar 12 000 dollar, nyttjandeperioden är fem år och restvärdet är noll. Vad är den linjära avskrivningen år ett?",
    choices: [
      { id: "a", text: "12 000 dollar. Hela tillgången kostnadsförs direkt." },
      { id: "b", text: "4 800 dollar, alltså dubbel degressiv avskrivning." },
      { id: "c", text: "2 400 dollar. Debet depreciation expense och kredit accumulated depreciation." },
      { id: "d", text: "0 dollar. Inventarier skrivs inte av under US GAAP." },
    ],
    correctId: "c",
    explanation:
      "12 000 / 5 = 2 400. Anskaffningsvärdet på 1500 står kvar. 1550 är kontraktillgångskontot. Dubbel degressiv avskrivning år ett hade varit 40 procent, alltså 4 800 dollar, och är en annan metod.",
  },
  {
    id: "us-q-fa-2",
    prompt: "Vad är MACRS i den här lektionen?",
    choices: [
      { id: "a", text: "Den metod US GAAP kräver i balansräkningen." },
      { id: "b", text: "Ett annat namn på linjär avskrivning enligt ASC 360." },
      { id: "c", text: "En skattemässig avskrivning i USA. Den styr inte automatiskt avskrivningen i GAAP-bokslutet. Procentsatserna, inklusive bonus depreciation, ändras och räknas inte här." },
      { id: "d", text: "Reserven för osäkra kundfordringar." },
    ],
    correctId: "c",
    explanation:
      "Bok och skatt får skilja sig åt. Uppskjuten skatt hör till ASC 740 och bokförs inte i övningen. Skriv inte in en MACRS-tabell i 6200 utan att veta att det är bokens metod.",
  },
  {
    id: "us-q-fa-3",
    prompt: "Millworks betalar sales tax som redan ingår i maskinens pris på 12 000 dollar. Var hamnar den skatten?",
    choices: [
      { id: "a", text: "I anskaffningsvärdet. Den är inte en avdragsgill ingående moms." },
      { id: "b", text: "På 2100 som en skuld, även om leverantören redan tagit betalt." },
      { id: "c", text: "Som en intäkt." },
      { id: "d", text: "Den minskar common stock." },
    ],
    correctId: "a",
    explanation:
      "Det som krävs för att få tillgången på plats och i bruk ingår i anskaffningsvärdet. Sales tax på köpet är en sådan utgift i exemplet. 2100 är skuld för skatt som bolaget tar ut av sina egna kunder.",
  },
  {
    id: "us-q-adj-1",
    prompt: "Vilka fyra lägen täcker lektionens adjusting entries?",
    choices: [
      { id: "a", text: "Bara betalningar till leverantörer." },
      { id: "b", text: "Förutbetald kostnad, förutbetald intäkt, upplupen kostnad och upplupen intäkt." },
      { id: "c", text: "Fyra olika momssatser." },
      { id: "d", text: "Bara avskrivning, fyra gånger om året." },
    ],
    correctId: "b",
    explanation:
      "Prepaid expense och unearned revenue har redan rört cash. Accrued expense och accrued revenue har inte gjort det ännu. Justeringen träffar inte cash.",
  },
  {
    id: "us-q-adj-2",
    prompt: "Premien är 12 000 dollar för tolv månader och betalades i januari. Vad bokförs i slutet av januari?",
    choices: [
      { id: "a", text: "Debet cash 1 000 och kredit insurance expense 1 000." },
      { id: "b", text: "Hela 12 000 dollar som kostnad i januari." },
      { id: "c", text: "Debet insurance expense 1 000 och kredit prepaid insurance 1 000." },
      { id: "d", text: "Ingen bokning. Försäkringen kostnadsförs när avtalet skrevs, oavsett period." },
    ],
    correctId: "c",
    explanation:
      "12 000 / 12 = 1 000 dollar har förbrukats. Tillgången minskar. Cash påverkades vid betalningen, inte vid månadens justering.",
  },
  {
    id: "us-q-adj-3",
    prompt: "Vad hör hemma i ett förenklat month-end close i lektionen?",
    choices: [
      { id: "a", text: "Att radera verifikationer som inte stämmer, så att saldolistan går jämnt ut." },
      { id: "b", text: "Bara att betala alla räkningar, utan periodisering." },
      { id: "c", text: "Att skicka in en federal momsdeklaration. Den finns inte." },
      { id: "d", text: "Stäm av bank och reskontror, bokför justeringar, läs saldolistan och ställ upp rapporterna. Det finns inte en enda lagstadgad checklista för alla bolag." },
    ],
    correctId: "d",
    explanation:
      "Ett privat bolag och ett börsbolag har olika externa deadlines. SEC:s tidsfrister beror på filer-kategori och lärs inte ut som ett enda antal dagar här. Själva avstämningen är ändå densamma.",
  },
  {
    id: "us-q-rev-1",
    prompt: "Vilka är de fem stegen i ASC 606, i rätt ordning?",
    choices: [
      { id: "a", text: "Ta betalt, bokför intäkt, skriv avtal, dela priset, identifiera skyldigheter." },
      { id: "b", text: "Identifiera avtalet, identifiera performance obligations, bestäm transaktionspriset, fördela priset, redovisa intäkt när skyldigheten är uppfylld." },
      { id: "c", text: "FIFO, LIFO, genomsnitt, MACRS och SOX." },
      { id: "d", text: "Bara ett steg: bokför när pengarna kommer." },
    ],
    correctId: "b",
    explanation:
      "Intäkten följer överföringen av kontroll, antingen över tid eller vid en tidpunkt. Betalningen kan komma före eller efter. De fem stegen är ramen. Detaljer om rörligt pris, licenser och principal mot agent räknas inte i övningen.",
  },
  {
    id: "us-q-rev-2",
    prompt: "Kunden betalar 12 000 dollar den 1 januari för ett års SaaS-åtkomst. Lektionen antar en enda skyldighet som uppfylls över tid. Vad bokförs den 1 januari?",
    choices: [
      { id: "a", text: "Debet cash 12 000 och kredit service revenue 12 000." },
      { id: "b", text: "Debet cash 12 000 och kredit contract liability 12 000." },
      { id: "c", text: "Debet contract liability 12 000 och kredit cash 12 000." },
      { id: "d", text: "Ingen bokning, eftersom abonnemang inte är intäkt under US GAAP." },
    ],
    correctId: "b",
    explanation:
      "Prestationen ligger framför bolaget, så beloppet är en skuld. Varje månad flyttas 1 000 dollar till service revenue i exemplet. Linjär fördelning är en förenkling när tjänsten är jämn.",
  },
  {
    id: "us-q-rev-3",
    prompt: "När är en fordran en accounts receivable och inte en contract asset, i lektionens förenkling?",
    choices: [
      { id: "a", text: "Aldrig. ASC 606 avskaffade kundfordringar." },
      { id: "b", text: "Så snart avtalet är påskrivet, även om bolaget inte har gjort något." },
      { id: "c", text: "När rätten att få betalt är ovillkorlig och det bara återstår att tiden går, till exempel att fakturan ska skickas. En contract asset används när bolaget har presterat men rätten fortfarande beror på något annat än tid." },
      { id: "d", text: "Bara om kunden betalar kontant." },
    ],
    correctId: "c",
    explanation:
      "Gränsen står i ASC 606 och är en bedömning. Övningen med Harbor bokför accounts receivable eftersom rätten beskrivs som ovillkorlig. Byt inte konto utan att ha läst avtalet.",
  },
  {
    id: "us-q-ls-1",
    prompt: "Vad gör en leasetagare med de flesta leasingavtal under ASC 842?",
    choices: [
      { id: "a", text: "Tar upp en right-of-use asset och en lease liability. Korta avtal kan undantas om villkoren är uppfyllda." },
      { id: "b", text: "Kostnadsför alla framtida hyror på dag ett och tar inte upp någon skuld." },
      { id: "c", text: "Bokför leasing bara om avtalet är en försäljning." },
      { id: "d", text: "Använder alltid MACRS på skulden." },
    ],
    correctId: "a",
    explanation:
      "Undantaget för korta avtal kräver bland annat att löptiden är högst tolv månader och att det inte finns en köpoption som leasetagaren är rimligt säker på att använda. Det är ett principval per slag av tillgång, inte en automatisk regel.",
  },
  {
    id: "us-q-ls-2",
    prompt: "Vad skiljer finance lease från operating lease för leasetagaren under ASC 842?",
    choices: [
      { id: "a", text: "Bara finance lease ligger i balansräkningen. Operating lease är alltid utanför." },
      { id: "b", text: "Båda ligger i balansräkningen. Finance lease delar upp räntekostnad och avskrivning. Operating lease ger i normalfallet en enda leasingkostnad, ofta linjär." },
      { id: "c", text: "Operating lease bokförs som common stock." },
      { id: "d", text: "Det finns ingen skillnad i resultatet och ingen skillnad i balansräkningen." },
    ],
    correctId: "b",
    explanation:
      "Klassningen följer kriterier i ASC 842. De gamla gränserna 75 procent av ekonomisk livslängd och 90 procent av verkligt värde är inte skarpa regler längre, även om de används som tumregler. Övningen bokför bara starten, med givet nuvärde.",
  },
  {
    id: "us-q-ls-3",
    prompt: "Nuvärdet är givet till 27 000 dollar. Vad bokförs vid starten i övningen?",
    choices: [
      { id: "a", text: "Debet rent expense 27 000 och kredit cash 27 000." },
      { id: "b", text: "Debet lease liability 27 000 och kredit right-of-use asset 27 000." },
      { id: "c", text: "Debet right-of-use asset 27 000 och kredit lease liability 27 000." },
      { id: "d", text: "Ingen bokning förrän sista hyran är betald." },
    ],
    correctId: "c",
    explanation:
      "Tillgången och skulden ökar med samma givna nuvärde. Räntan räknas inte fram här. En betalning vid starten hade minskat skulden och ingår inte i övningen.",
  },
  {
    id: "us-q-sox-1",
    prompt: "Vem träffas av Sarbanes-Oxley, i lektionens översikt?",
    choices: [
      { id: "a", text: "I huvudsak bolag som rapporterar till SEC. Ett privat LLC har inte den plikten. Mindre och nyare börsbolag kan vara undantagna från revisorns intygande. Kontrollidéerna är ändå användbara." },
      { id: "b", text: "Alla svenska aktiebolag, genom BAS." },
      { id: "c", text: "Bara enskilda firmor i USA." },
      { id: "d", text: "Inget bolag efter 2010." },
    ],
    correctId: "a",
    explanation:
      "Section 404(a) är ledningens bedömning av den interna kontrollen över den finansiella rapporteringen. Section 404(b) är revisorns intygande och har undantag som beror på filer-kategori. Lektionen listar inte trösklarna, eftersom de ändras.",
  },
  {
    id: "us-q-sox-2",
    prompt: "Vilka fem komponenter har COSO:s ramverk från 2013, så som lektionen räknar dem?",
    choices: [
      { id: "a", text: "FIFO, LIFO, genomsnitt, MACRS och sales tax." },
      { id: "b", text: "Kontrollmiljö, riskbedömning, kontrollaktiviteter, information och kommunikation, samt uppföljning." },
      { id: "c", text: "Bara attest och lösenord." },
      { id: "d", text: "De fem stegen i ASC 606." },
    ],
    correctId: "b",
    explanation:
      "COSO är det ramverk börsbolag oftast pekar på när de bedömer intern kontroll. Det är inte en lagparagraf som räknar upp konton. Att samma person både lägger in fakturor och betalar dem är en svag kontrollaktivitet.",
  },
  {
    id: "us-q-sox-3",
    prompt: "Avstämningen hittar en hyresfaktura på 1 800 dollar som inte är bokförd och inte betald. Vilken verifikation stämmer?",
    choices: [
      { id: "a", text: "Debet cash 1 800 och kredit rent expense 1 800." },
      { id: "b", text: "Debet rent expense 1 800 och kredit accounts payable 1 800." },
      { id: "c", text: "Debet common stock 1 800 och kredit cash 1 800." },
      { id: "d", text: "Ingen bokning. Kontrollen ersätter verifikationen." },
    ],
    correctId: "b",
    explanation:
      "Kostnaden och skulden ska finnas. Betalningen är ett senare steg. Kontrollen är anledningen till att felet hittades, inte ett alternativ till bokningen.",
  },
  {
    id: "us-q-ga-1",
    prompt: "Vad är FASB Accounting Standards Codification?",
    choices: [
      { id: "a", text: "Källan för auktoritativ US GAAP för icke-statliga enheter. Ändringar kommer som Accounting Standards Updates. Delstater och kommuner följer ofta GASB i stället." },
      { id: "b", text: "Den svenska BAS-kontoplanen på engelska." },
      { id: "c", text: "En skattetabell för sales tax." },
      { id: "d", text: "Ett krav på att alla bolag använder kontonummer som slutar på 000." },
    ],
    correctId: "a",
    explanation:
      "ASC 606, 330, 842 och de andra numren är ämnen i den kodifieringen. Ett ASU ändrar kodifieringen. Det ersätter inte behovet av att läsa själva ämnet när ett skarpt bokslut avviker från lektionens förenkling.",
  },
  {
    id: "us-q-ga-2",
    prompt: "När konsoliderar ett moderbolag ett dotterbolag, i lektionens översikt?",
    choices: [
      { id: "a", text: "Bara om ägarandelen är exakt 100 procent. Allt annat är förbjudet." },
      { id: "b", text: "Aldrig. US GAAP har inga koncerner." },
      { id: "c", text: "När moderbolaget har ett bestämmande inflytande, ofta en majoritet av rösterna. Vissa bolag utan den röstmajoriteten konsolideras ändå som variable interest entities. Övningen är inte en sådan bedömning." },
      { id: "d", text: "Så snart bolagen har samma revisor." },
    ],
    correctId: "c",
    explanation:
      "ASC 810 har både en röstmodell och en VIE-modell. Primary beneficiary bedöms efter makt och ekonomi, inte efter ett enda procenttal. Elimineringen i övningen förutsätter att koncernen redan ska upprättas.",
  },
  {
    id: "us-q-ga-3",
    prompt: "Moderbolaget har en fordran på 5 000 dollar på det helägda dotterbolaget. Vad gör elimineringen i koncernbladet?",
    choices: [
      { id: "a", text: "Debet cash 5 000 och kredit sales revenue 5 000 i moderbolagets juridiska bokföring." },
      { id: "b", text: "Tar bort den interna fordran och den interna skulden. Det är inte en betalning." },
      { id: "c", text: "Ökar omsättningen med 5 000 dollar." },
      { id: "d", text: "Bokför goodwill på 5 000 dollar." },
    ],
    correctId: "b",
    explanation:
      "Koncernen kan inte ha en fordran på sig själv. Debet accounts payable och kredit accounts receivable i elimineringen. Goodwill är något annat: skillnaden mellan köpeskilling och verkligt värde på nettotillgångar, och den räknas inte i övningen.",
  },
];

export const usLessons: Lesson[] = [
  {
    id: "us-equation",
    trackId: "redovisning-usa",
    level: "nyborjare",
    title: "Debet, kredit och accounting equation",
    minutes: 8,
    lede: "Tillgångar är lika med skulder plus eget kapital. Sidan en post ökar på är densamma som i Sverige.",
    blocks: [
      {
        t: "p",
        text: "US GAAP använder accrual accounting, periodiserad redovisning, för de finansiella rapporterna i de flesta bolag. Grunden är accounting equation: assets = liabilities + equity, alltså tillgångar = skulder + eget kapital. I ett C corporation, ett aktiebolag som själv är skattesubjekt, består eget kapital förenklat av common stock (aktiekapital) och retained earnings (balanserade vinstmedel). En utökad form som läroböcker skriver är tillgångar = skulder + common stock + ingående retained earnings + intäkter − kostnader − dividends (utdelning). Utdelning är inte en kostnad.",
      },
      {
        t: "p",
        text: "Spåret följer fyra påhittade bolag. Northline Inc. är ett C corporation och ett handelsföretag. Millworks Inc. är ett C corporation som tillverkar. Harbor Studio LLC är ett tjänstebolag. Ledgerlane Inc. är ett C corporation som säljer programvara som abonnemang, SaaS. En LLC är en amerikansk bolagsform. Den kan skattemässigt vara ett genomströmningsbolag, så att vinsten skattas hos ägarna, eller välja att beskattas som C corporation. Valet ändrar inte debet och kredit. Harbor bokförs med samma periodisering som de andra, men lektionerna kallar inte Harbors eget kapital för common stock.",
      },
      {
        t: "ul",
        items: [
          "Tillgångar ökar i debit (debet) och minskar i credit (kredit).",
          "Skulder och eget kapital ökar i kredit och minskar i debet.",
          "Intäkter ökar i kredit. Kostnader ökar i debet.",
          "Varje journal entry (verifikation) har lika stor debet och kredit.",
          "General ledger (huvudbok) samlar kontona. Trial balance (saldobalans) är listan som ska gå jämnt ut.",
        ],
      },
      {
        t: "table",
        caption: "Exempelkontoplan för de första övningarna. Det finns ingen nationell amerikansk plan som BAS. Ett riktigt bolag kan ha andra nummer.",
        headers: ["Konto", "Engelskt namn", "Svensk motsvarighet i ord"],
        rows: [
          ["1000", "Cash", "Kassa och bank"],
          ["1100", "Accounts receivable", "Kundfordringar"],
          ["2000", "Accounts payable", "Leverantörsskulder"],
          ["3000", "Common stock", "Aktiekapital i ett C corporation"],
          ["3200", "Retained earnings", "Balanserade vinstmedel"],
          ["4000", "Sales revenue", "Försäljningsintäkt"],
          ["4100", "Service revenue", "Tjänsteintäkt"],
        ],
      },
      {
        t: "p",
        text: "Senare lektioner använder samma påhittade plan för lager, reserv för kundförluster, förutbetalda kostnader, inventarier, sales tax, avtalsskuld och leasing. Numren är vanliga i läroböcker. De är inte utfärdade av FASB. Övningarna tar bara hela dollar, utan cent.",
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "Debet och kredit är inte omvända i USA. Det som saknas är BAS. Svensk kassa och bank ligger ofta på 1930, kundfordran på 1510 och leverantörsskuld på 2440. Ett svenskt aktiebolag har aktiekapital på 2081 och balanserad vinst på 2091. En enskild firma har inget aktiekapital. Eget kapital ligger i grupp 2010. IFRS har samma ekvation och samma sidor, och inte heller en nationell kontoplan.",
      },
      {
        t: "note",
        text: "Om debet och kredit inte är lika är verifikationen inte klar. Parkera inte differensen på ett slaskkonto utan att veta vad den är. Och kalla inte ett ägartillskott för intäkt.",
      },
    ],
    journalIds: ["us-j-stock", "us-j-pay-ap"],
    questionIds: ["us-q-eq-1", "us-q-eq-2", "us-q-eq-3"],
  },
  {
    id: "us-statements",
    trackId: "redovisning-usa",
    level: "nyborjare",
    title: "De fyra finansiella rapporterna",
    minutes: 9,
    lede: "Balansräkningen är läget en dag. Resultatet är periodens förändring. Kassaflödet visar pengarna. Eget kapital binder ihop dem.",
    blocks: [
      {
        t: "p",
        text: "Ett bolag som rapporterar enligt US GAAP ställer upp fyra rapporter. Balance sheet (balansräkning) visar tillgångar, skulder och eget kapital på en dag. Income statement (resultaträkning) visar intäkter och kostnader under en period. Statement of cash flows (kassaflödesanalys) visar in- och utbetalningar, delade i operating, investing och financing. Statement of stockholders' equity visar hur common stock, retained earnings och andra egetkapitalposter har rört sig. Ett privat bolag har inte samma inlämningskrav som ett börsbolag, men namnen och sambanden är desamma.",
      },
      {
        t: "p",
        text: "Northline Inc. startar med 10 000 dollar i cash mot common stock. Sedan säljer bolaget varor kontant för 800 dollar. Sales tax och varukostnad är utelämnade i just det här exemplet, så att rapporterna bara visar en sak i taget. Innan kontona stängs ligger intäkten kvar på 4000. När perioden stängs flyttas resultatet till retained earnings. Utdelning hade minskat retained earnings och är inte en rad i resultaträkningen.",
      },
      {
        t: "table",
        caption: "Northline efter tillskottet och den kontanta försäljningen, när resultatet har förts till retained earnings. Påhittat och ofullständigt.",
        headers: ["Rapport", "Rad", "Dollar"],
        rows: [
          ["Balansräkning", "Cash", "10 800"],
          ["Balansräkning", "Common stock", "10 000"],
          ["Balansräkning", "Retained earnings", "800"],
          ["Resultaträkning", "Sales revenue", "800"],
          ["Kassaflöde, löpande", "Inbetalning från kund", "800"],
          ["Kassaflöde, finansiering", "Nyemission", "10 000"],
          ["Eget kapital", "Utgående eget kapital", "10 800"],
        ],
      },
      {
        t: "p",
        text: "De tre delarna av kassaflödet ska tillsammans stämma med förändringen i cash. Här är förändringen 10 800 dollar, från noll. Under US GAAP, ASC 230, klassas betald ränta och erhållen ränta och utdelning som löpande verksamhet. Betald utdelning är finansiering. IFRS tillåter andra val för ränta och utdelning. Det är en verklig skillnad, inte bara ett annat ord. Ett börsnoterat bolag lämnar rapporterna till SEC. Vilka dagar som gäller beror på om bolaget är en stor eller liten filer, och de talen lärs inte ut här.",
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "Sverige har en lagstadgad uppställning i årsredovisningslagen. Mindre bolag använder ofta en kostnadsslagsindelad resultaträkning. USA har inte en enda blankett för privata bolag, och balansräkningen brukar börja med det som är mest likt cash. IFRS (IAS 1) kräver också de här sambanden, med egna presentationsval. Ett större svenskt bolag och en bostadsrättsförening ska ha kassaflödesanalys. Ett litet bolag på K2 har inte alltid det kravet. K3 styr hur raderna ställs upp när det regelverket gäller. BAS-kontot 1930 är inte samma rad som den amerikanska exempelplanens 1000, men båda är kassa.",
      },
      {
        t: "note",
        text: "Ett plus i resultatet kan finnas samtidigt som cash minskar. Läs kassaflödet innan du säger att bolaget har pengar. Och lägg inte utdelning bland kostnaderna.",
      },
    ],
    journalIds: ["us-j-cash-sale"],
    questionIds: ["us-q-fs-1", "us-q-fs-2", "us-q-fs-3"],
  },
  {
    id: "us-accrual",
    trackId: "redovisning-usa",
    level: "nyborjare",
    title: "Accrual, intäkt och matching",
    minutes: 8,
    lede: "Intäkten bokförs när den är intjänad. Kostnaden bokförs när resursen förbrukas. Pengarna kan komma en annan månad.",
    blocks: [
      {
        t: "p",
        text: "Accrual basis betyder att rapporten följer prestationen, inte bara kontoutdraget. Cash basis bokför i första hand när pengarna rör sig. US GAAP-rapporterna för Northline, Millworks, Harbor och Ledgerlane använder accrual. Vissa mindre verksamheter får använda cash basis i skattebokföringen. Den skattebokföringen är inte automatiskt bolagets GAAP-bokslut. Lektionen blandar inte ihop dem.",
      },
      {
        t: "p",
        text: "Revenue recognition principle, så som ordet används i en grundkurs, säger att intäkten redovisas när den är intjänad. Den detaljerade regeln är ASC 606 och kommer senare. Här räcker ett tjänstebolag: Harbor Studio LLC har gjort designjobbet för 4 500 dollar. Kunden ska betala, och det enda som saknas är fakturan. Då är det en accounts receivable och service revenue. Hade kunden betalat ett år i förväg hade beloppet varit en skuld tills Harbor utför arbetet.",
      },
      {
        t: "p",
        text: "Matching principle är ordet läroböcker använder när en kostnad läggs i samma period som den intäkt den hör ihop med, eller fördelas över den tid resursen förbrukas. FASB:s conceptual framework, föreställningsramen, beskriver accrual accounting och att kostnader redovisas när en resurs förbrukas eller när de hör till intäkten. Ramen använder inte matching som en paragraf som kan slå ut ASC 606. Använd ordet för att tänka, och slå upp kodifieringen när fallet är oklart. Lönen på 3 200 dollar som hör till månaden men betalas senare är en accrued expense: kostnad och skuld, ingen cash.",
      },
      {
        t: "table",
        caption: "Fyra lägen. Justeringen som inte redan är en betalning träffar inte cash.",
        headers: ["Läge", "Typ", "Exempelkonto"],
        rows: [
          ["Betald, ännu inte förbrukad", "Tillgång", "1400 Prepaid insurance"],
          ["Erhållen, ännu inte intjänad", "Skuld", "2300 Contract liability"],
          ["Förbrukad, inte betald", "Skuld", "2200 Accrued expenses"],
          ["Intjänad, inte fakturerad", "Fordran", "1100 Accounts receivable"],
        ],
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "Samma fyra lägen finns i svensk periodisering. Förutbetald försäkring ligger ofta på 1730, och en beräknad kostnad kan ligga i grupp 2990. IFRS har samma accrual-tanke. Skillnaden mot Sverige är inte sidan i verifikationen. Skillnaden är att ett svenskt onoterat bolag på K2 eller K3 inte tillämpar ASC 606, och att K3 har ett eget kapitel om intäkter. Kontantmetoden i en liten enskild firma är ett annat regelverk och kopieras inte in i Northlines rapport.",
      },
      {
        t: "note",
        text: "Periodisering är inte ett sätt att flytta resultatet till ett år där det ser bättre ut. Posten ska gå att förklara: vad den avser, hur beloppet är räknat och när den löses upp.",
      },
    ],
    journalIds: ["us-j-accrue-rev", "us-j-accrue-exp"],
    questionIds: ["us-q-ac-1", "us-q-ac-2", "us-q-ac-3"],
  },
  {
    id: "us-tax",
    trackId: "redovisning-usa",
    level: "nyborjare",
    title: "Sales tax, inte moms",
    minutes: 8,
    lede: "USA har ingen federal moms. Delstaten och ofta kommunen sätter sales tax. Säljaren tar in skatten och sitter på en skuld.",
    blocks: [
      {
        t: "p",
        text: "Sales tax är en skatt på köparen, som säljaren ofta tar in och redovisar vidare. Det finns ingen federal value added tax. Varje delstat bestämmer om den har sales tax, hur hög den är och om tjänster är skattepliktiga. Kommuner och distrikt lägger ofta på egen skatt, så två städer i samma delstat kan ha olika sammanlagd sats. Övningens 8 procent är påhittad för en ort. Använd den inte som landets sats.",
      },
      {
        t: "p",
        text: "När Northline säljer en vara för 1 000 dollar plus 80 dollar i skatt är intäkten 1 000 dollar. De 80 dollarna krediteras sales tax payable. De är inte sales revenue. När skatten betalas in minskar skulden och cash. Köper Harbor material och betalar sales tax själv ingår skatten i kostnaden eller i tillgångens anskaffningsvärde. Det finns inte ett allmänt avdrag för ingående skatt som i ett momssystem. Use tax är den skatt köparen kan bli skyldig när säljaren inte tog ut sales tax, till exempel vid ett köp från en annan delstat. Övningen räknar inte use tax.",
      },
      {
        t: "p",
        text: "Efter domen South Dakota mot Wayfair år 2018 kan en delstat kräva att en säljare tar in skatt även utan fysisk butik i delstaten, så kallad economic nexus. Många delstater har lagt tröskeln kring 100 000 dollar i försäljning. Det är inte en federal lag. Flera delstater har tagit bort ett äldre villkor om antal transaktioner. Trösklarna skiljer sig åt och ändras. Lektionen lär inte ut en lista över delstater.",
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "Svensk moms är en mervärdesskatt med utgående och ingående moms. Satserna är 25, 12 och 6 procent, plus sådant som är undantaget, och de sätts nationellt. Utgående moms 25 procent bokförs ofta i kredit på 2611 och ingående moms i debet på 2641. Avräkningen samlas på 2650. Sales tax har ingen sådan avräkning. IFRS-länder utanför USA har ofta moms, men IFRS säger inte vilken sats ett land ska ha. Ett svenskt bolag som säljer till en amerikansk kund måste ta reda på om någon delstat kräver sales tax. Det är en skattefråga vid sidan av K3.",
      },
      {
        t: "note",
        text: "Bokför inte sales tax som intäkt för att omsättningen ska se högre ut. Och behandla inte skatten på ett eget inköp som en fordran, om inte en verklig återbetalning finns.",
      },
    ],
    journalIds: ["us-j-sales-tax", "us-j-tax-cost"],
    questionIds: ["us-q-tx-1", "us-q-tx-2", "us-q-tx-3"],
  },
  {
    id: "us-receivables",
    trackId: "redovisning-usa",
    level: "mellan",
    title: "Kundfordringar, leverantörsskulder och kundförluster",
    minutes: 8,
    lede: "Reskontran visar vilka fakturor summan består av. Reserven fångar den förlust som ännu inte har ett namn.",
    blocks: [
      {
        t: "p",
        text: "Accounts receivable, 1100, är det kunderna ska betala. Summan i huvudboken ska stämma med kundreskontran, faktura för faktura. Accounts payable, 2000, är det bolaget ska betala. Summan ska stämma med leverantörsreskontran. Northline, handelsföretaget, har båda. Harbor, tjänstebolaget, har kundfakturor för uppdragen och leverantörsfakturor för hyra och annat. Millworks har leverantörsskulder för material. Stämmer reskontran inte med huvudboken är en post bokförd fel, en betalning hamnad på fel faktura, eller en bokning gjord direkt på huvudkontot.",
      },
      {
        t: "p",
        text: "Allowance method, reservmetoden, bokför en uppskattad kundförlust innan en bestämd faktura har skrivits bort. Debet 6300 Bad debt expense. Kredit 1150 Allowance for doubtful accounts. 1150 är ett contra-asset, ett kontrattillgångskonto, med kreditsaldo. Nettofordran, net realizable value i det här sammanhanget, är 1100 minus 1150. När en namngiven fordran på 250 dollar skrivs bort debiteras 1150 och krediteras 1100. Nettofordran ändras inte. Direct write-off, att ta kostnaden först när kunden har fallit bort, är normalt inte US GAAP om förlusten kan uppskattas.",
      },
      {
        t: "p",
        text: "Sedan ASC 326, current expected credit losses, ska de flesta bolag uppskatta förväntade kreditförluster på kundfordringar, inte vänta tills förlusten är konstaterad. En åldersanalys med historiska förlustprocent, justerad för hur det ser ut nu och för en rimlig prognos, är ett vanligt arbetssätt. Det är en uppskattning. Ikraftträdandet skilde sig mellan börsbolag och privata bolag, och äldre läroböcker beskriver ibland bara den tidigare incurred-loss-modellen. Övningens 900 dollar är ett givet antagande, inte en formel. Skattereglerna för när en förlust får dras av kan skilja sig från GAAP.",
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "I BAS är kundfordran 1510 och leverantörsskulden 2440. En reserv ligger ofta som ett kontrakonto i samma grupp, och kostnaden i grupp 6350. Underkontonas exakta namn står i bolagets kontoplan. K3 skriver ner kundfordringar när de är osäkra. Det är inte en kopia av ASC 326. IFRS 9 har en modell för förväntade kreditförluster som liknar tanken i ASC 326 mer än den gamla svenska schablonen gör, men orden och undantagen är inte identiska. Kopiera inte en amerikansk procentsats in i ett svenskt bokslut.",
      },
      {
        t: "note",
        text: "En grön bock på reskontran utan att du har sett både listan och huvudboken är inte en avstämning. Och skriv inte bort en fordran mot cash.",
      },
    ],
    journalIds: ["us-j-allowance", "us-j-writeoff"],
    questionIds: ["us-q-ar-1", "us-q-ar-2", "us-q-ar-3"],
  },
  {
    id: "us-inventory",
    trackId: "redovisning-usa",
    level: "mellan",
    title: "Lager: FIFO, LIFO och genomsnitt",
    minutes: 9,
    lede: "Samma varor kan ge olika kostnad och olika lager beroende på vilken ström du antar. LIFO är tillåtet i US GAAP.",
    blocks: [
      {
        t: "p",
        text: "Northline Inc. är ett handelsföretag. Lagret är handelsvaror. I perpetual inventory, löpande redovisning, debiteras 1200 Inventory vid köpet och cost of goods sold bokförs vid försäljningen. I periodic inventory samlas inköpen under perioden och lagret räknas vid slutet. Båda förekommer. Övningen använder den löpande varianten. Millworks Inc. tillverkar och skulle i sin egen plan dela lagret i råvaror, varor i arbete och färdiga varor. Exempelplanen behåller 1200 i övningen så att numren inte blir en låtsasstandard. Harbor och Ledgerlane har normalt inget varulager. Ett SaaS-bolag kan i vissa fall aktivera kostnader för att fullgöra ett avtal enligt ASC 340-40. Den lektionen gör inte det.",
      },
      {
        t: "p",
        text: "Kostnadsströmmen är ett antagande, inte ett krav på att just den fysiska varan lämnar hyllan. FIFO, first in first out, kostnadsför de äldsta inköpen först. LIFO, last in first out, kostnadsför de senaste först. Weighted average, vägt genomsnitt, använder ett snitt. Räkneexemplet är periodiskt och med flit skilt från övningens 1 500 dollar: tio enheter köps för 10 dollar styck och tio för 14 dollar. Tio enheter säljs. FIFO ger kostnad 100 dollar och lager 140 dollar. LIFO ger kostnad 140 dollar och lager 100 dollar. Genomsnittet är 12 dollar, så både kostnad och kvarvarande lager är 120 dollar. När priserna stiger ger LIFO högre kostnad, lägre resultat och lägre lager än FIFO.",
      },
      {
        t: "p",
        text: "LIFO är tillåtet under US GAAP, ASC 330. IFRS, IAS 2, tillåter inte LIFO. Om ett bolag använder LIFO i deklarationen kräver den amerikanska skatteregel som brukar kallas LIFO conformity rule, i interna revenue code, att bolaget inte visar ett högre lager med en annan metod i sina rapporter till ägare eller kreditgivare. Det är skatt, och lektionen tillämpar inte regeln. Ett löpande genomsnitt, moving average, kan dessutom skilja sig från periodens vägda genomsnitt. Exemplet är periodens snitt efter båda inköpen.",
      },
      {
        t: "p",
        text: "Lagret skrivs ner när det är värt mindre än anskaffningsvärdet. Efter ASU 2015-11 värderas lager som mäts med FIFO eller genomsnitt till lower of cost and net realizable value, lägsta av anskaffningsvärde och nettoförsäljningsvärde. Lager som mäts med LIFO eller retail inventory method ligger kvar på lower of cost or market, som har ett tak och ett golv och inte är samma tal. En nedskrivning av lager återförs inte under US GAAP, även om värdet kommer tillbaka. Övningen bokför inte nedskrivningen.",
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "K3 ligger nära IAS 2. LIFO används inte i K3 och inte i K2 i praktiken. Slå upp lagret i det regelverk bolaget faktiskt tillämpar innan du väljer metod. Svenska handelsvaror bokförs ofta som inköp under året och justeras vid inventeringen mot 1460 och 4960. Det är en annan teknik än Northlines löpande 1200 och 5000, men lägsta värdets princip finns i båda världarna. Årsredovisningslagen har lägsta värdets princip för omsättningstillgångar. Ett tillverkande svenskt bolag delar lagret i råvaror, produkter i arbete och färdiga varor, med förändringskonton i klass 49.",
      },
      {
        t: "note",
        text: "Skriv vilken ström du använder bredvid talet. FIFO-lager och LIFO-lager är inte samma tillgång bara för att hyllan ser likadan ut. Bland inte ihop räkneexemplets 100 dollar med övningens 1 500 dollar.",
      },
    ],
    journalIds: ["us-j-buy-inv", "us-j-sell-inv"],
    questionIds: ["us-q-inv-1", "us-q-inv-2", "us-q-inv-3"],
  },
  {
    id: "us-assets",
    trackId: "redovisning-usa",
    level: "mellan",
    title: "Inventarier och avskrivning",
    minutes: 8,
    lede: "En maskin är en tillgång. Avskrivningen fördelar anskaffningsvärdet. MACRS är skatt, inte bokens metod.",
    blocks: [
      {
        t: "p",
        text: "Millworks Inc. köper en maskin för 12 000 dollar kontant. Beloppet är anskaffningsvärdet, historical cost. Det som krävs för att få maskinen på plats och i det skick den ska användas ingår. Sales tax på köpet ingår därför i tillgången, till skillnad från svensk ingående moms. Små utgifter kan kostnadsföras direkt enligt bolagets princip för väsentlighet. US GAAP har inte ett lagstadgat minimibelopp i kronor eller dollar som gäller alla bolag. Mark skrivs inte av. Byggnader skrivs av. Övningen är en maskin.",
      },
      {
        t: "p",
        text: "Straight-line depreciation, linjär avskrivning, fördelar anskaffningsvärdet med lika belopp per år. Utan restvärde är årskostnaden 12 000 / 5 = 2 400 dollar. Debet 6200 Depreciation expense. Kredit 1550 Accumulated depreciation. 1500 står kvar. Bokfört värde efter år ett är 9 600 dollar. Double-declining balance, dubbel degressiv avskrivning, använder dubbla den linjära procentsatsen på det bokförda värdet. Satsen är 2 / 5 = 40 procent. År ett är 4 800 dollar. År två är 40 procent av 7 200 dollar, alltså 2 880 dollar. Läroböcker byter ibland till linjär metod mot slutet så att restvärdet träffas. ASC 360 kräver en systematisk och rimlig metod, inte just den formeln.",
      },
      {
        t: "p",
        text: "MACRS är den skattemässiga avskrivningen i USA. Bonus depreciation är en skatteavskrivning som kongressen har höjt, sänkt och fasat ut i omgångar. Lektionen anger ingen procentsats, eftersom den ändras och eftersom den inte är GAAP-avskrivningen. Skillnaden mellan bok och skatt kan ge uppskjuten skatt enligt ASC 740. Den bokförs inte här. Om en anläggningstillgång som ska behållas kanske inte kan motiveras med framtida kassaflöden har US GAAP ett nedskrivningstest i två steg i ASC 360. IFRS, IAS 36, använder ett steg och kan i vissa fall återföra en nedskrivning. US GAAP återför inte en sådan nedskrivning för tillgångar som ska behållas. Testet görs inte i övningen.",
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "I BAS debiteras avskrivning på inventarier ofta 7832 och krediteras 1229, medan anskaffningsvärdet står kvar på 1220. K2 tillåter att nyttjandeperioden för maskiner och inventarier sätts till fem år. Det är en förenkling i det regelverket, inte ett tal som gäller Millworks. K3 kräver att en byggnad delas i komponenter med olika förbrukning. Svensk skattemässig avskrivning på inventarier, huvudregeln och kompletteringsregeln, är skatt och inte samma sak som den planenliga avskrivningen. Procentsatserna har stått länge men hör hemma i inkomstskattelagen, inte i den här övningen. MACRS är den amerikanska skattevarianten av samma idé: skatt vid sidan av boken.",
      },
      {
        t: "note",
        text: "Kreditera inte 1500 när du skriver av, om bolaget använder ett konto för ackumulerade avskrivningar. Då försvinner anskaffningsvärdet och du kan inte längre läsa vad maskinen kostade.",
      },
    ],
    journalIds: ["us-j-buy-asset", "us-j-depr"],
    questionIds: ["us-q-fa-1", "us-q-fa-2", "us-q-fa-3"],
  },
  {
    id: "us-adjust",
    trackId: "redovisning-usa",
    level: "mellan",
    title: "Justeringar och månadsstängning",
    minutes: 8,
    lede: "Månadens sista verifikationer träffar inte banken. De flyttar det som redan har hänt till rätt period.",
    blocks: [
      {
        t: "p",
        text: "Adjusting entries är de verifikationer som behövs innan rapporterna stämmer med accrual. De fyra lägena är prepaid expense (förutbetald kostnad), unearned eller deferred revenue (förutbetald intäkt), accrued expense (upplupen kostnad) och accrued revenue (upplupen intäkt). Harbor betalar 12 000 dollar för en årsförsäkring den 1 januari. Hela beloppet är inte januaris kostnad. Först debiteras 1400 och krediteras 1000. I slutet av januari debiteras 6100 med 1 000 dollar och 1400 krediteras. Cash rörs inte den andra gången.",
      },
      {
        t: "p",
        text: "Ledgerlanes årsabonnemang som betalas i förväg är den spegelvända intäkten och bokförs som contract liability i nästa lektion. Harbors upplupna lön från nybörjarlektionen är accrued expense. En upplupen intäkt är arbetet som är gjort men inte fakturerat. Gemensamt för justeringarna är att de inte är ett sätt att betala en räkning. Betalningen har antingen redan hänt eller har inte hänt ännu.",
      },
      {
        t: "ul",
        items: [
          "Stäm cash mot kontoutdraget. Det som bara finns på den ena sidan ska förklaras.",
          "Stäm 1100 mot kundreskontran och 2000 mot leverantörsreskontran.",
          "Bokför försäkringar, hyror, löner och liknande som hör till månaden.",
          "Läs trial balance. Debet och kredit ska vara lika innan rapporterna ställs upp.",
          "Ett börsbolag har externa tidsfrister hos SEC. De beror på filer-kategori. Ett privat bolag har inte de fristerna, men behöver ändå en stängning som någon kan förklara.",
        ],
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "Svensk periodisering använder samma fyra lägen. Försäkringen hade hamnat på 1730 och kostnadskontot för försäkring, och en beräknad revisionskostnad på ett upplupet skuldkonto. Bokföringslagen kräver att affärshändelser bokförs löpande. Den kräver inte att varje amerikansk month-end close-checklista används. IFRS har samma accrual-tanke. Det som är amerikanskt här är orden prepaid, accrued och month-end close, inte idén att januari bara ska bära januaris försäkring.",
      },
      {
        t: "note",
        text: "En justering som debiterar och krediterar cash med samma belopp gör ingenting. Om pengarna redan har lämnat kontot ska den andra raden träffa tillgången eller skulden, inte banken en gång till.",
      },
    ],
    journalIds: ["us-j-prepaid", "us-j-prepaid-month"],
    questionIds: ["us-q-adj-1", "us-q-adj-2", "us-q-adj-3"],
  },
  {
    id: "us-revenue",
    trackId: "redovisning-usa",
    level: "avancerad",
    title: "Intäkt enligt ASC 606",
    minutes: 10,
    lede: "Fem steg. Intäkten följer när kunden får kontrollen, inte när fakturan eller pengarna råkar komma.",
    blocks: [
      {
        t: "p",
        text: "ASC 606 styr intäkter från avtal med kunder. De fem stegen är: identifiera avtalet med kunden, identifiera performance obligations (prestationsåtaganden), bestäm transaction price (transaktionspriset), fördela priset på åtagandena, och redovisa intäkten när eller allteftersom bolaget uppfyller ett åtagande genom att överföra kontroll. Ett åtagande uppfylls över tid om kunden tar emot och förbrukar nyttan samtidigt, om kunden kontrollerar tillgången medan den skapas, eller om tillgången inte har någon alternativ användning och bolaget har rätt till betalning för det som gjorts. Annars uppfylls det vid en tidpunkt. Den meningen är en förenkling av vägledningen.",
      },
      {
        t: "p",
        text: "Ledgerlane Inc. säljer ett års åtkomst till sin tjänst för 12 000 dollar, betalt den 1 januari. Lektionen antar att det finns ett avtal, en enda performance obligation och inget rörligt pris, och att åtkomsten uppfylls över tid. Då krediteras 2300 Contract liability, inte service revenue, den dagen pengarna kommer. Varje månad flyttas 1 000 dollar till 4100. Linjär fördelning passar en jämn tjänst. Den passar inte automatiskt om avtalet också innehåller en implementation som är ett eget åtagande, en rabatt som ska fördelas, eller en licens med egen vägledning. Principal mot agent, alltså om bolaget säljer själv eller förmedlar, räknas inte här.",
      },
      {
        t: "p",
        text: "En contract asset är en rätt till betalning som beror på något annat än att tiden går. Accounts receivable används när rätten är ovillkorlig. Harbors faktura som bara inte hade skickats behandlades som receivable i den tidigare lektionen, eftersom lektionen sa att rätten var ovillkorlig. Byt inte till contract asset av gammal vana, och kalla inte allt för deferred revenue om bolaget redan har presterat. Äldre böcker säger unearned revenue och deferred revenue. ASC 606-språket är contract liability för skyldigheten att prestera när betalningen redan har kommit.",
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "IFRS 15 har i stort samma fem steg. Skillnader finns kvar i detaljer, till exempel vissa licenser och nedskrivning av kostnader för att erhålla eller fullgöra avtal. K3 har ett intäktskapitel, kapitel 23 i BFNAR 2012:1. Det är inte ASC 606. Om kapitlen numreras om, följ rubriken om intäkter. K2 är enklare och är inte heller de fem stegen. Ett onoterat svenskt bolag bokför inte efter ASC 606 bara för att det har läst den här lektionen. En förutbetald intäkt i BAS ligger i grupp 2970. 2300 i exempelplanen är samma idé, annat nummer.",
      },
      {
        t: "note",
        text: "Tolv månader delat med tolv är en pedagogik, inte en slutsats du får dra utan att ha läst vad kunden faktiskt köper. Om implementationen är ett eget åtagande ska en del av priset dit.",
      },
    ],
    journalIds: ["us-j-contract", "us-j-recognize"],
    questionIds: ["us-q-rev-1", "us-q-rev-2", "us-q-rev-3"],
  },
  {
    id: "us-leases",
    trackId: "redovisning-usa",
    level: "avancerad",
    title: "Leasing enligt ASC 842",
    minutes: 9,
    lede: "Leasetagaren tar upp de flesta avtal som tillgång och skuld. Finance och operating skiljer sig i resultatet, inte genom att det ena avtalet försvinner ur balansräkningen.",
    blocks: [
      {
        t: "p",
        text: "ASC 842 gäller leasing. För leasetagaren, den som får använda tillgången, tas de flesta avtal upp som en right-of-use asset och en lease liability. Skulden är nuvärdet av obetalda leasingavgifter. Tillgången är skulden plus initiala direkta kostnader och förskott, minus incitament. Övningen sätter nuvärdet till givna 27 000 dollar och antar att de andra posterna är noll och att ingen betalning sker vid starten. Diskonteringsräntan är den implicita räntan om den går att utläsa utan större möda, annars leasetagarens marginella låneränta. Icke-publika bolag kan välja en riskfri ränta som praktisk lättnad. Det är ett principval, inte ett krav, och lektionen räknar inte fram någon ränta.",
      },
      {
        t: "p",
        text: "Ett avtal på högst tolv månader kan undantas om leasetagaren inte är reasonably certain, rimligt säker, att använda en köpoption. Undantaget väljs per slag av underliggande tillgång. Då kostnadsförs leasingavgiften, i normalfallet linjärt, och ingen skuld för de framtida avgifterna tas upp. Det är ett undantag med villkor, inte huvudregeln. Leasegivaren, den som hyr ut, har en annan modell, med operating, sales-type och direct financing. Den är inte en spegelbild av leasetagarens bokning och tas inte i övningen.",
      },
      {
        t: "p",
        text: "Leasetagaren klassar avtalet som finance lease eller operating lease. Båda ligger i balansräkningen. Finance lease ger räntekostnad och avskrivning av tillgången, ofta med högre kostnad i början. Operating lease ger i normalfallet en enda leasingkostnad, ofta linjär, även om skulden räknas med effektiv ränta i bakgrunden. Klassningen tittar bland annat på om ägandet övergår, om en köpoption är rimligt säker, om löptiden är en huvuddel av den ekonomiska livslängden, om nuvärdet är i stort sett hela det verkliga värdet, och om tillgången är specialiserad. ASC 842 har inte de gamla skarpa gränserna 75 procent och 90 procent som tvingande regler. De används fortfarande som tumregler. Klassningen är en bedömning.",
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "IFRS 16 har en modell för leasetagaren: tillgång och skuld, och i resultatet i praktiken ränta och avskrivning. IFRS 16 har ett undantag för tillgångar av lågt värde. ASC 842 har inte ett motsvarande allmänt undantag. Båda har undantag för korta avtal, med villkor som inte är identiska. K3 kapitel 20 skiljer finansiell och operationell leasing för leasetagaren. En operationell leasing kostnadsförs ofta löpande utan att alla framtida hyror tas upp som skuld. Det ligger närmare det äldre IAS 17 än ASC 842. En koncern som rapporterar enligt IFRS använder IFRS 16. Följ det regelverk bolaget faktiskt tillämpar. Om K3 omnumreras, följ rubriken om leasing.",
      },
      {
        t: "note",
        text: "Övningens 27 000 dollar är ett givet nuvärde. Lägg inte in en ränta du har hittat på för att få verifikationen att se avancerad ut. Nästa betalning är en senare bokning.",
      },
    ],
    journalIds: ["us-j-lease"],
    questionIds: ["us-q-ls-1", "us-q-ls-2", "us-q-ls-3"],
  },
  {
    id: "us-control",
    trackId: "redovisning-usa",
    level: "avancerad",
    title: "Intern kontroll och SOX",
    minutes: 8,
    lede: "SOX träffar bolag som rapporterar till SEC. Kontrollen som hittar en saknad faktura är användbar även i ett privat bolag.",
    blocks: [
      {
        t: "p",
        text: "Sarbanes-Oxley Act, SOX, är en amerikansk lag för bolag som rapporterar till SEC, alltså i huvudsak börsbolag. Section 302 innebär att verkställande direktör och finanschef intygar rapporterna. Section 404(a) innebär att ledningen bedömer den interna kontrollen över den finansiella rapporteringen. Section 404(b) är revisorns intygande av den kontrollen. Mindre och nyare bolag kan vara undantagna från 404(b). Vilka som är undantagna beror på filer-kategori, till exempel non-accelerated filer och emerging growth companies, och gränserna har ändrats. Lektionen lär inte ut ett börsvärde. I den här lektionen antas Northline vara ett sådant rapporterande bolag. I de tidigare lektionerna spelade det ingen roll. Harbor Studio LLC är privat och har inte SOX-plikt.",
      },
      {
        t: "p",
        text: "Ramverket bolagen oftast hänvisar till är COSO, Internal Control — Integrated Framework, uppdaterat 2013. De fem komponenterna är control environment (kontrollmiljö), risk assessment (riskbedömning), control activities (kontrollaktiviteter), information and communication, och monitoring (uppföljning). Attest, avstämning och behörigheter är kontrollaktiviteter. Segregation of duties betyder att den som förvarar tillgången, den som bokför och den som godkänner inte ska vara samma person utan motkontroll. Lagen säger inte att just två personer måste skriva under vid ett visst dollarbelopp. Den säger, för de bolag den träffar, att kontrollen över rapporteringen ska finnas och bedömas.",
      },
      {
        t: "ul",
        items: [
          "Stäm cash mot kontoutdraget, 1100 mot kundreskontran och 2000 mot leverantörsreskontran.",
          "Den som ensam både lägger in fakturor och betalar dem saknar motkontroll.",
          "En differens ska förklaras. Den ska inte parkera på ett avrundningskonto.",
          "Ett privat bolag har inte SOX-rapporten, men samma avstämning behövs innan någon litar på siffran.",
          "COSO är ett ramverk, inte en kontoplan och inte en ersättning för ASC 606 eller ASC 842.",
        ],
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "Sverige har inte SOX. Aktiebolagslagen och årsredovisningslagen ställer krav på styrelse, revisionsplikt för bolag över vissa gränser, och på att räkenskaperna går att följa. Revisionspliktens belopp har ändrats, så lär dig inte ett enda tröskelvärde utantill. Bokföringslagen kräver verifikationer och arkivering, inte en amerikansk 404-rapport. Ett svenskt bolag kan ändå använda COSO som sätt att beskriva sin kontroll. IFRS har inte ett kapitel som heter SOX. Intern kontroll är bolagsstyrning runt siffrorna, oavsett om regelverket heter US GAAP, IFRS eller K3.",
      },
      {
        t: "note",
        text: "Kontrollen ersätter inte verifikationen. När avstämningen hittar hyresfakturan på 1 800 dollar ska den bokföras. Att den hittades är poängen med kontrollen.",
      },
    ],
    journalIds: ["us-j-missed-bill"],
    questionIds: ["us-q-sox-1", "us-q-sox-2", "us-q-sox-3"],
  },
  {
    id: "us-frameworks",
    trackId: "redovisning-usa",
    level: "avancerad",
    title: "Koncern, FASB och skillnaderna",
    minutes: 11,
    lede: "Kodifieringen är källan. Koncernen tar bort interna poster. US GAAP, IFRS och K3 är tre regelverk, inte tre översättningar.",
    blocks: [
      {
        t: "p",
        text: "FASB ger ut US GAAP för icke-statliga enheter. Den auktoritativa texten är Accounting Standards Codification, ASC. Ändringar publiceras som Accounting Standards Updates, ASU, och arbetas in i kodifieringen. ASC 230 är kassaflöde, 330 lager, 326 kreditförluster, 360 anläggningstillgångar, 606 intäkt, 730 forskning och utveckling, 805 rörelseförvärv, 810 koncern och 842 leasing. Private Company Council kan ge alternativ som ett privat bolag får välja, till exempel att skriva av goodwill. Valet är inte automatiskt, och det gäller inte publika bolag. Delstater och kommuner följer ofta GASB, Governmental Accounting Standards Board. Det är ett annat regelverk. Lektionerna gäller bolag.",
      },
      {
        t: "p",
        text: "ASC 810 säger att ett moderbolag konsoliderar ett dotterbolag när det har ett bestämmande inflytande. I den vanliga röstmodellen är det ofta majoriteten av rösterna. Variable interest entities konsolideras av den primary beneficiary som har makten över de aktiviteter som påverkar ekonomin mest och som tar en betydande del av förluster eller vinster. Båda leden krävs. Övningen är inte en VIE-bedömning. Den förutsätter att Northline Inc. redan ska ta med ett helägt dotterbolag. Innehav utan bestämmande inflytande, noncontrolling interest, redovisas som eget kapital, inte som skuld. Goodwill är överskottet av köpeskillingen över de förvärvade nettotillgångarnas verkliga värde. Publika bolag skriver inte av goodwill utan prövar nedskrivning. Privata bolag kan välja avskrivning. Övningen räknar inte goodwill.",
      },
      {
        t: "p",
        text: "Elimineringar tar bort koncerninterna fordringar, skulder, försäljning och moderbolagets andel i dotterbolagets eget kapital. En intern vinst som ligger kvar i lagret är inte realiserad mot tredje man och elimineras också. Det sista räknas inte i övningen. Övningen tar bara bort en intern fordran och en intern skuld på 5 000 dollar. Raden hör hemma i konsolideringsbladet. Den är inte en betalning och bokförs inte som en vanlig verifikation i moderbolagets juridiska bokföring, om inte bolaget har en särskild rutin för just det. Formuläret i övningen är detsamma så att debet och kredit går att öva.",
      },
      {
        t: "table",
        caption: "Översikt, inte en checklista för ett skarpt bokslut. Detaljer och valmöjligheter står i respektive regelverk.",
        headers: ["Ämne", "US GAAP", "IFRS", "Sverige"],
        rows: [
          ["Lager, LIFO", "Tillåtet, ASC 330", "Inte tillåtet, IAS 2", "K3 nära IAS 2. Inte LIFO. Handelsvaror ofta 1460 och 4960"],
          ["Lagernedskrivning", "FIFO och snitt: lägsta av anskaffning och nettoförsäljningsvärde. Återförs inte", "Lägsta värdet, och återföring kan göras", "Årsredovisningslagens lägsta värdets princip. K3 nära IFRS"],
          ["Leasing, leasetagare", "ASC 842, två resultatmodeller, båda i balansräkningen", "IFRS 16, en modell, plus undantag för lågt värde", "K3 kapitel 20, operationell leasing ofta utanför balansräkningen"],
          ["Intäkt", "ASC 606, fem steg", "IFRS 15, i stort samma fem steg", "K2 och K3 har egna kapitel. Inte ASC 606"],
          ["Forskning", "ASC 730 kostnadsför. Viss programvara kan aktiveras enligt särskild vägledning", "IAS 38 kan aktivera utveckling när villkoren är uppfyllda", "K3 kan aktivera viss utveckling. K2 är snålare"],
          ["Kontoplan", "Ingen nationell standard", "Ingen nationell standard", "BAS. Kassa ofta 1930, kundfordran 1510, leverantör 2440"],
          ["Moms", "Ingen federal moms. Sales tax per delstat", "Moms finns i många IFRS-länder. IFRS sätter inte satsen", "Moms 25, 12 och 6 procent. Utgående ofta 2611, ingående 2641, avräkning 2650"],
          ["Bolagsskatt", "Federal skatt 21 procent plus delstat. ASC 740 för uppskjuten skatt", "IAS 12 för uppskjuten skatt", "Aktiebolag 20,6 procent. Enskild firma har inte den bolagsskatten"],
        ],
      },
      {
        t: "p",
        text: "Den federala bolagsskattesatsen 21 procent gäller C corporations och har gjort det sedan skattereformen som trädde i kraft efter 2017. Delstatsskatt tillkommer och kan vara avdragsgill federalt. Satsen är lag och kan ändras. Övningarna bokför ingen skatt. Ett LLC som inte har valt att beskattas som bolag betalar inte den skatten på bolagsnivå. Goodwill-valet, programvaruaktivering och ASC 326 är områden där vägledningen har uppdaterats. Läs ämnet om fallet inte är lektionens förenkling. Svensk bolagsskatt 20,6 procent är Skatteverkets sats för juridiska personer och hör till det svenska spåret.",
      },
      { t: "h", text: "Jämfört med Sverige/IFRS" },
      {
        t: "p",
        text: "Tabellen är jämförelsen. Det som är lätt att blanda ihop är tre saker. För det första är BAS en kontoplan och K2 och K3 regelverk. ASC är ett regelverk utan BAS. För det andra får ett svenskt onoterat bolag inte byta till US GAAP i juridisk person bara för att en post liknar den amerikanska. Koncerner som tillämpar IFRS som EU har antagit det följer IFRS, och det juridiska bolaget följer årsredovisningslagen. För det tredje är sales tax, MACRS och den federala skattesatsen skatt. De ändras utan att ASC 606 ändras. En bostadsrättsförening på K3 är ett särskilt fall i det svenska spåret, inte mallen för Northline.",
      },
      {
        t: "note",
        text: "Använd tabellen för att veta var du ska slå upp, inte som citat i ett bokslut. Om två rutor säger olika saker är nästa steg regeltexten, inte ett medelvärde.",
      },
    ],
    journalIds: ["us-j-elim"],
    questionIds: ["us-q-ga-1", "us-q-ga-2", "us-q-ga-3"],
  },
];
