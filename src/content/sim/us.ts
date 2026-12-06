import { bi, both, iso, lastDay, MONTHS, nextFifteenth, row, splitNet } from "./format";
import type { Account, JournalLine, Party } from "./types";
import { Year } from "./year";

const company: Party = { name: "Harbor & Pine Supply, Inc.", lines: ["18 Pine Street", "Eastbridge, EB 00000", "EIN 99-9999999"] };
const inn: Party = { name: "Lakeside Inn", lines: ["4 Lake Road", "Eastbridge"] };
const maple: Party = { name: "Maple Street Market", lines: ["90 Maple Street", "Eastbridge"] };
const northwind: Party = { name: "Northwind Wholesale", lines: ["200 Dock Street", "Eastbridge"] };
const cedar: Party = { name: "Cedar Roasters", lines: ["12 Kiln Lane", "Eastbridge"] };
const landlord: Party = { name: "Eastbridge Properties", lines: ["1 Square", "Eastbridge"] };
const insurer: Party = { name: "Eastbridge Mutual", lines: ["8 Policy Court", "Eastbridge"] };
const iron: Party = { name: "Iron & Oak Equipment", lines: ["40 Foundry Road", "Eastbridge"] };
const stationery: Party = { name: "Pine Stationery", lines: ["3 Paper Row", "Eastbridge"] };

function acc(
  id: string,
  sv: string,
  en: string,
  report: Account["report"],
  order: number,
  pnl?: Account["pnl"],
  flip?: boolean,
): Account {
  return { id, name: { sv, en }, report, order, pnl, flip };
}

const accounts: Account[] = [
  acc("1000", "Bank", "Cash in bank (1000)", "asset", 10),
  acc("1010", "Kassa", "Cash on hand (1010)", "asset", 20),
  acc("1200", "Kundfordringar", "Accounts receivable (1200)", "asset", 30),
  acc("1300", "Lager", "Inventory (1300)", "asset", 40),
  acc("1400", "Förutbetald försäkring", "Prepaid insurance (1400)", "asset", 50),
  acc("1500", "Inventarier", "Equipment (1500)", "asset", 60),
  acc("1510", "Ackumulerade avskrivningar, inventarier", "Accumulated depreciation, equipment (1510)", "contra", 70),
  acc("2000", "Leverantörsskulder", "Accounts payable (2000)", "liability", 10),
  acc("2100", "Sales tax-skuld", "Sales tax payable (2100)", "liability", 20, undefined, true),
  acc("2210", "Innehållen federal inkomstskatt", "Federal income tax withheld (2210)", "liability", 30),
  acc("2220", "Socialförsäkring och Medicare", "Social Security and Medicare payable (2220)", "liability", 40),
  acc("2230", "Arbetslöshetsskatter", "Unemployment taxes payable (2230)", "liability", 50),
  acc("2300", "Federal bolagsskatt", "Federal income tax payable (2300)", "liability", 60),
  acc("2400", "Banklån", "Notes payable (2400)", "liability", 70),
  acc("2500", "Upplupna kostnader", "Accrued expenses (2500)", "liability", 80),
  acc("3000", "Aktiekapital", "Common stock (3000)", "equity", 10),
  acc("3100", "Balanserade vinstmedel", "Retained earnings (3100)", "equity", 20),
  acc("3200", "Årets resultat", "Current year earnings (3200)", "equity", 30),
  acc("4000", "Försäljning", "Sales (4000)", "income", 10, "revenue"),
  acc("5100", "Varuinköp", "Purchases (5100)", "expense", 10, "cogs"),
  acc("5200", "Lagerförändring", "Inventory change (5200)", "expense", 20, "cogs"),
  acc("6000", "Hyra", "Rent expense (6000)", "expense", 30, "operating"),
  acc("6010", "El och värme", "Utilities (6010)", "expense", 40, "operating"),
  acc("6100", "Försäkring", "Insurance expense (6100)", "expense", 50, "operating"),
  acc("6200", "Löner", "Wages (6200)", "expense", 60, "operating"),
  acc("6210", "Löneskatter, arbetsgivare", "Payroll tax expense (6210)", "expense", 70, "operating"),
  acc("6300", "Avskrivningar", "Depreciation expense (6300)", "expense", 80, "operating"),
  acc("6400", "Kundförluster", "Bad debt expense (6400)", "expense", 90, "operating"),
  acc("6500", "Förbrukningsmaterial", "Office supplies (6500)", "expense", 100, "operating"),
  acc("7000", "Räntekostnader", "Interest expense (7000)", "expense", 110, "financial"),
  acc("8000", "Inkomstskatt", "Income tax expense (8000)", "expense", 120, "tax"),
];

const sales = [9000, 8500, 10000, 11000, 12000, 14000, 13000, 11000, 12000, 13000, 15000, 18000];
const goodsIn = [4000, 3800, 4500, 5000, 5200, 6000, 4800, 4200, 5000, 5500, 6200, 7000];
const coffeeIn = [1500, 1200, 1600, 1800, 2000, 2200, 2500, 2200, 1600, 1400, 1800, 2600];

function purchaseLines(net: number, sv: string, en: string) {
  const [first, second] = splitNet(net);
  const rows = [{ text: bi(sv, en), net: first, rate: null as number | null }];
  if (second > 0) rows.push({ text: bi(`${sv}, resten`, `${en}, the rest`), net: second, rate: null });
  return rows;
}

export function buildUsa() {
  const cash = 52000;
  const debits: Record<string, number> = { "1000": cash, "1200": 2160, "1300": 18000, "1500": 15000 };
  const credits: Record<string, number> = { "1510": 6000, "2000": 4000, "2400": 20000, "2210": 480, "2220": 612, "3000": 10000 };
  const retained = Object.values(debits).reduce((sum, n) => sum + n, 0) - Object.values(credits).reduce((sum, n) => sum + n, 0);
  credits["3100"] = retained;
  const lines: JournalLine[] = [
    ...Object.entries(debits).map(([account, amount]) => ({ side: "debet" as const, account, amount })),
    ...Object.entries(credits).map(([account, amount]) => ({ side: "kredit" as const, account, amount })),
  ];

  const year = new Year({
    id: "us-harbor",
    region: "us",
    year: 2025,
    currency: "USD",
    legalName: "Harbor & Pine Supply, Inc.",
    orgLine: bi("Exempel-EIN 99-9999999, inget riktigt nummer", "Example EIN 99-9999999, not a real number"),
    about: bi(
      "Ett påhittat amerikanskt C-bolag i den påhittade delstaten Eastbridge. Butik för hemvaror och en liten kaffedisk. Räkenskapsåret är 2025. Kontonumren är ett exempel, inte en lagstadgad plan.",
      "A fictional US C corporation in the fictional state of Eastbridge. A home-goods shop with a small coffee counter. The financial year is 2025. The account numbers are an example, not a required chart.",
    ),
    story: bi(
      "Harbor & Pine Supply, Inc. har en anställd, Noah Hale. Bolaget har ett aktiekapital på 10 000 USD. Sales tax i exemplet är 8 procent på försäljning. Inköp för vidareförsäljning är utan sales tax, eftersom ett resale certificate finns. Alla personer, belopp och myndigheter är påhittade.",
      "Harbor & Pine Supply, Inc. has one employee, Noah Hale. Common stock is 10,000 USD. Sales tax in the example is 8 percent on sales. Purchases for resale have no sales tax, because a resale certificate is on file. Every person, amount and agency is fictional.",
    ),
    notes: [
      bi(
        "Kontoplanen är ett exempel för övningen. Amerikanska bolag måste inte använda de här numren. Sales tax 8 procent och delstaten Eastbridge är påhittade. Skatten läggs ovanpå priset och är en skuld, inte en intäkt och inte moms.",
        "The chart of accounts is an example for practice. US companies are not required to use these numbers. The 8 percent sales tax and the state of Eastbridge are fictional. The tax is added on top of the price and is a liability, not revenue and not VAT.",
      ),
      bi(
        "Inköp för vidareförsäljning har ingen sales tax i exemplet, på grund av ett resale certificate. Sales tax på inventarien räknas in i anskaffningsvärdet. Sales tax på förbrukningsmaterial räknas in i kostnaden. Ingenting av det är en fordran, till skillnad från svensk ingående moms.",
        "Purchases for resale have no sales tax in this example, because of a resale certificate. Sales tax on the equipment is included in its cost. Sales tax on supplies is included in the expense. Neither is a receivable, unlike Swedish input VAT.",
      ),
      bi(
        "Federal inkomstskatt som dras på lönen är förenklade 12 procent, inte tabellerna i IRS Publication 15 för 2025. Socialförsäkring är 6,2 procent för den anställde och 6,2 procent för arbetsgivaren. Lönebasen 2025 är 176 100 USD. Medicare är 1,45 procent för båda, utan tak. Additional Medicare Tax på 0,9 procent gäller inte, lönen är under 200 000 USD. FUTA är 0,6 procent på årets första 7 000 USD, det vill säga 6,0 procent minus högsta delstatskredit 5,4 procent, förutsatt att delstaten betalas i tid och inte är en credit reduction state. SUTA är ett exempel på 2 procent på årets första 12 000 USD, inte en riktig delstatsavgift. Betalningen av löneskatter är samlad till en utbetalning. I praktiken går federal skatt och FICA via EFTPS.",
        "Federal income tax withheld is a simplified 12 percent, not the 2025 IRS Publication 15 tables. Social Security is 6.2 percent for the employee and 6.2 percent for the employer. The 2025 wage base is 176,100 USD. Medicare is 1.45 percent for both, with no wage base. Additional Medicare Tax of 0.9 percent does not apply, because wages stay under 200,000 USD. FUTA is 0.6 percent on the first 7,000 USD of the year, that is 6.0 percent minus the maximum 5.4 percent state credit, assuming state tax is paid on time and the state is not a credit reduction state. SUTA is an example 2 percent on the first 12,000 USD, not a real state tax. Payroll tax deposits are combined into one payment. In practice federal income tax and FICA go through EFTPS.",
      ),
      bi(
        "Federal bolagsskatt är 21 procent av resultatet före skatt. Ingen delstatlig bolagsskatt, ingen uppskjuten skatt och inga skillnader mellan bokfört och skattemässigt resultat ingår. Avskrivningen är linjär i bokföringen, inte MACRS. Kundförlusten skrivs av direkt. US GAAP använder normalt en reservering för osäkra fordringar. Sales tax på kundförlusten minskar skulden i exemplet. Delstater gör olika.",
        "Federal corporate income tax is 21 percent of profit before tax. No state income tax, no deferred tax and no book-to-tax differences are included. Depreciation is straight-line for the books, not MACRS. The bad debt is a direct write-off. US GAAP normally uses an allowance for doubtful accounts. Sales tax on the bad debt reduces the liability in this example. States differ.",
      ),
      bi(
        "Räntan är 100 USD varje månad, 6 procent av den ingående skulden 20 000 USD på ett år. På ett riktigt lån sjunker räntan när skulden amorteras. Fjärde kvartalets sales tax och decembers löneskatter är obetalda vid årets slut. Kortförsäljningen sätts in samma dag, utan avgift till kortinlösaren.",
        "Interest is 100 USD every month, 6 percent of the opening loan of 20,000 USD for a year. On a real loan the interest falls as the principal is repaid. Fourth-quarter sales tax and December payroll taxes are unpaid at year-end. Card sales are deposited the same day, with no card-processor fee.",
      ),
      bi(
        "Satserna för socialförsäkring, Medicare, FUTA och bolagsskatt är lästa mot IRS Publication 15 (2025), instruktionerna till Form 940 för 2025 och den federala skattesatsen 21 procent. Eastbridge, sales tax och SUTA är påhittade. Övningen är inte råd för ett riktigt bokslut.",
        "The Social Security, Medicare, FUTA and corporate tax rates were read against IRS Publication 15 (2025), the 2025 Form 940 instructions and the federal 21 percent rate. Eastbridge, the sales tax and SUTA are fictional. The exercise is not advice for a real year-end close.",
      ),
    ],
    accounts,
    company,
    cashAccount: "1000",
    pocketAccount: "1010",
    resultAccount: "3200",
    apAccount: "2000",
    arAccount: "1200",
    salesTax: "2100",
    inventory: { asset: "1300", change: "5200", modulus: 100 },
    incomeTax: {
      expense: "8000",
      liability: "2300",
      of: (profit) => {
        if (profit % 100 !== 0) throw new Error(`Profit ${profit} is not a multiple of 100`);
        const tax = (profit * 21) / 100;
        if (!Number.isInteger(tax)) throw new Error(`Tax ${tax}`);
        return tax;
      },
    },
  });

  year.opening(
    iso(2025, 1, 1),
    lines,
    bi(
      `Ingående balans är förra årets utgående balans. Aktiekapitalet 10 000 USD ligger på 3000. Balanserade vinstmedel ${both(retained, "USD").sv} ligger på 3100. Inventarier står till anskaffningsvärde på 1500, och ackumulerade avskrivningar 6 000 USD krediteras 1510. Kundfakturan är 2 000 USD plus exempel-sales tax 160 USD. Leverantörsskulden är ett inköp utan sales tax. Löneskulderna från december är federal skatt 480 USD och FICA 612 USD. FUTA- och SUTA-baserna var redan fyllda då, så de är noll. Sales tax för förra året är betald.`,
      `The opening balance is last year's closing balance. Common stock of 10,000 USD is on 3000. Retained earnings of ${both(retained, "USD").en} are on 3100. Equipment stays at cost on 1500, and accumulated depreciation of 6,000 USD is credited to 1510. The customer invoice is 2,000 USD plus example sales tax of 160 USD. The supplier balance is a purchase with no sales tax. December payroll liabilities are federal withholding of 480 USD and FICA of 612 USD. The FUTA and SUTA wage bases were already full, so those are zero. Last year's sales tax has been remitted.`,
    ),
    [
      { label: bi("Bolag", "Company"), value: bi("Harbor & Pine Supply, Inc.", "Harbor & Pine Supply, Inc.") },
      { label: bi("Aktiekapital", "Common stock"), value: both(10000, "USD") },
      { label: bi("Balanserade vinstmedel", "Retained earnings"), value: both(retained, "USD") },
      { label: bi("Personal", "Employee"), value: bi("Noah Hale", "Noah Hale") },
    ],
  );
  year.setAmericanPayrollDue(480, 612, 0);

  for (let month = 1; month <= 12; month += 1) {
    const name = MONTHS[month - 1];
    year.rentInvoice(iso(2025, month, 1), 1800, 0, landlord);
    if (month === 4 || month === 7 || month === 10) year.paySalesTax(iso(2025, month, 2));
    if (month === 1) {
      year.payOpeningAp(
        iso(2025, 1, 7),
        4000,
        northwind.name,
        "NW-2024-88",
        bi(
          "Förra årets leverantörsskuld betalas. 2000 debiteras och 1000 krediteras med 4 000 USD. Ingen sales tax, inköpet gjordes med resale certificate.",
          "Last year's accounts payable are paid. Debit 2000 and credit 1000 with 4,000 USD. There is no sales tax, because the purchase was made with a resale certificate.",
        ),
      );
      year.collectOpeningAr(
        iso(2025, 1, 8),
        2160,
        inn.name,
        "F-2024-40",
        bi(
          "Kunden betalar förra årets faktura, 2 000 USD plus sales tax 160 USD. 1000 debiteras och 1200 krediteras med 2 160 USD. Intäkten och skatten bokfördes 2024.",
          "The customer pays last year's invoice, 2,000 USD plus sales tax of 160 USD. Debit 1000 and credit 1200 with 2,160 USD. The revenue and the tax were recorded in 2024.",
        ),
      );
      year.insurancePremium(iso(2025, 1, 9), 2400, insurer, 200);
    }
    if (month === 7) {
      year.paidExpense({
        date: iso(2025, 7, 3),
        title: bi("Espressomaskin", "Espresso machine"),
        explanation: bi(
          "Maskinen kostar 5 000 USD plus exempel-sales tax 400 USD. I USA blir skatten en del av anskaffningsvärdet, inte en fordran. 1500 debiteras med 5 400 USD och banken krediteras. Avskrivningen tas i bokslutet, sex månader av fem år.",
          "The machine costs 5,000 USD plus example sales tax of 400 USD. In the US the tax becomes part of the asset's cost, not a receivable. Debit 1500 with 5,400 USD and credit the bank. Depreciation is taken at year-end, six months of five years.",
        ),
        role: "asset",
        kind: "invoice-in",
        from: iron,
        rows: [row(bi("Espressomaskin", "Espresso machine"), 5000, 8, 1, 5000)],
        lines: [
          { side: "debet", account: "1500", amount: 5400 },
          { side: "kredit", account: "1000", amount: 5400 },
        ],
      });
    }
    if (month === 4) {
      year.paidExpense({
        date: iso(2025, 4, 6),
        title: bi("Förbrukningsmaterial", "Office supplies"),
        explanation: bi(
          "Kvittot är 200 USD plus sales tax 16 USD. Skatten är inte avdragsgill som en fordran. Hela 216 USD debiteras 6500 och banken krediteras.",
          "The receipt is 200 USD plus sales tax of 16 USD. The tax is not a receivable. Debit all 216 USD to 6500 and credit the bank.",
        ),
        role: "purchase",
        from: stationery,
        rows: [row(bi("Block, pennor och tejp", "Pads, pens and tape"), 200, 8)],
        lines: [
          { side: "debet", account: "6500", amount: 216 },
          { side: "kredit", account: "1000", amount: 216 },
        ],
      });
    }
    if (month === 10) {
      year.creditSale({
        date: iso(2025, 10, 8),
        due: iso(2025, 11, 11),
        customer: inn,
        holdId: "oct",
        rows: [{ text: bi("Hemtextil, 70 enheter", "Home textiles, 70 units"), net: 7000, rate: 8, income: "4000", vat: "2100", qty: 70, unit: 100 }],
      });
    }
    year.payRent(iso(2025, month, 10));
    if (month === 11) year.collectHeld(iso(2025, 11, 11), "oct");
    if (month === 12) {
      year.creditSale({
        date: iso(2025, 12, 11),
        due: iso(2026, 1, 15),
        customer: inn,
        holdId: "dec",
        rows: [{ text: bi("Julpynt, 40 enheter", "Holiday goods, 40 units"), net: 4000, rate: 8, income: "4000", vat: "2100", qty: 40, unit: 100 }],
      });
    }
    year.payAmericanPayroll(iso(2025, month, 12));
    if (month === 5) {
      year.creditSale({
        date: iso(2025, 5, 13),
        due: iso(2025, 6, 16),
        customer: inn,
        holdId: "may",
        rows: [{ text: bi("Lampor, 80 enheter", "Lamps, 80 units"), net: 8000, rate: 8, income: "4000", vat: "2100", qty: 80, unit: 100 }],
      });
    }
    if (month === 2) {
      year.creditSale({
        date: iso(2025, 2, 14),
        due: iso(2025, 3, 14),
        customer: inn,
        holdId: "feb",
        rows: [{ text: bi("Kökshanddukar, 50 enheter", "Kitchen towels, 50 units"), net: 5000, rate: 8, income: "4000", vat: "2100", qty: 50, unit: 100 }],
      });
    }
    if (month === 3) year.collectHeld(iso(2025, 3, 14), "feb");
    if (month > 1) year.payDuePurchases(iso(2025, month, 15));
    year.purchase({
      date: iso(2025, month, 15),
      due: nextFifteenth(2025, month),
      supplier: northwind,
      expense: "5100",
      rows: purchaseLines(goodsIn[month - 1], "Hemvaror", "Home goods"),
      title: { sv: `Varuinköp ${name.sv}`, en: `Goods purchase ${name.en}` },
      explanation: bi(
        "Inköpet är för vidareförsäljning och har ingen sales tax, eftersom resale certificate finns. 5100 debiteras och 2000 krediteras. Lagret ändras inte förrän inventeringen. Reglerna skiljer sig mellan delstater. Det här är exemplet.",
        "The purchase is for resale and has no sales tax, because a resale certificate is on file. Debit 5100 and credit 2000. Inventory does not change until the count. Rules differ by state. This is the example.",
      ),
    });
    if (month === 6) year.collectHeld(iso(2025, 6, 16), "may");
    year.purchase({
      date: iso(2025, month, 16),
      due: nextFifteenth(2025, month),
      supplier: cedar,
      expense: "5100",
      rows: purchaseLines(coffeeIn[month - 1], "Kaffe", "Coffee"),
      title: { sv: `Kaffeinköp ${name.sv}`, en: `Coffee purchase ${name.en}` },
      explanation: bi(
        "Kaffet köps för försäljning i disken, utan sales tax i exemplet. 5100 debiteras och 2000 krediteras.",
        "The coffee is bought for sale at the counter, with no sales tax in this example. Debit 5100 and credit 2000.",
      ),
    });
    if (month === 11) year.writeOff(iso(2025, 11, 18), "aug", "6400");
    if (month === 7) {
      year.cashSale(
        iso(2025, 7, 19),
        [{ text: bi("Kontantförsäljning", "Cash sale"), net: 500, rate: 8, income: "4000", vat: "2100" }],
        "1010",
      );
      year.deposit(iso(2025, 7, 20), 540, "1010");
    }
    if (month === 8) {
      year.creditSale({
        date: iso(2025, 8, 22),
        due: iso(2025, 9, 22),
        customer: maple,
        holdId: "aug",
        rows: [{ text: bi("Köksset, 30 enheter", "Kitchen sets, 30 units"), net: 3000, rate: 8, income: "4000", vat: "2100", qty: 30, unit: 100 }],
      });
    }
    year.americanPayroll(iso(2025, month, 25), 4000);
    year.loan(iso(2025, month, 27), 200, 100, "2400", "7000", 20000);
    year.cardSales(iso(2025, month, 28), [
      { text: { sv: `Kortförsäljning ${name.sv}`, en: `Card sales ${name.en}` }, net: sales[month - 1], rate: 8, income: "4000", vat: "2100" },
    ]);
    year.insuranceAccrual(lastDay(2025, month), 200);
  }

  year.depreciation(
    iso(2025, 12, 31),
    3540,
    "6300",
    "1510",
    bi(
      "De gamla inventarierna kostade 15 000 USD och skrivs av linjärt på fem år, 3 000 USD. Espressomaskinen kostade 5 400 USD inklusive sales tax och skrivs av i sex månader, 540 USD. Tillsammans 3 540 USD. 6300 debiteras och 1510 krediteras. 1500 står kvar. Det här är bokföringsmässig avskrivning, inte MACRS.",
      "The old equipment cost 15,000 USD and is depreciated straight-line over five years, 3,000 USD. The espresso machine cost 5,400 USD including sales tax and is depreciated for six months, 540 USD. Together 3,540 USD. Debit 6300 and credit 1510. 1500 stays at cost. This is book depreciation, not MACRS.",
    ),
    [
      { label: bi("Äldre inventarier", "Older equipment"), value: bi("15 000 USD / 5 år = 3 000 USD", "15,000 USD / 5 years = 3,000 USD") },
      { label: bi("Maskin, juli, halvt år", "Machine, July, half a year"), value: bi("5 400 USD × 6/12 / 5 = 540 USD", "5,400 USD × 6/12 / 5 = 540 USD") },
      { label: bi("Summa", "Total"), value: both(3540, "USD") },
    ],
  );
  year.accrue(
    iso(2025, 12, 31),
    360,
    "6010",
    "2500",
    bi("Upplupen el", "Accrued utilities"),
    bi(
      "Elräkningen för december har inte kommit. Uppskattningen är 360 USD. 6010 debiteras och 2500 krediteras. Ingen särskild sales tax är med i uppskattningen.",
      "The December utility bill has not arrived. The estimate is 360 USD. Debit 6010 and credit 2500. No separate sales tax is included in the estimate.",
    ),
    bi("Uppskattad el och värme i december.", "Estimated December utilities."),
  );
  year.inventory(iso(2025, 12, 31), ({ opening, closing, diff }) => ({
    title: bi("Lagerinventering", "Inventory count"),
    explanation: bi(
      `Lagret räknades till anskaffningsvärde ${both(closing, "USD").sv}. Ingående lager var ${both(opening, "USD").sv}, så förändringen är ${both(diff, "USD").sv}. Ökning debiterar 1300 och krediterar 5200. Inköpen ligger redan på 5100. Ingen nedskrivning under anskaffningsvärdet görs i exemplet.`,
      `Inventory was counted at cost, ${both(closing, "USD").en}. Opening inventory was ${both(opening, "USD").en}, so the change is ${both(diff, "USD").en}. An increase debits 1300 and credits 5200. Purchases are already on 5100. No write-down below cost is made in this example.`,
    ),
  }));
  year.incomeTax(iso(2025, 12, 31), ({ profitBeforeTax, tax }) => ({
    title: bi("Federal bolagsskatt", "Federal corporate income tax"),
    explanation: bi(
      `Resultatet före skatt är ${both(profitBeforeTax, "USD").sv}. Federal skatt för ett C-bolag är 21 procent, ${both(tax, "USD").sv}. 8000 debiteras och 2300 krediteras. Ingen delstatlig bolagsskatt och ingen uppskjuten skatt ingår. Skatten betalas inte i det här året.`,
      `Profit before tax is ${both(profitBeforeTax, "USD").en}. Federal tax for a C corporation is 21 percent, ${both(tax, "USD").en}. Debit 8000 and credit 2300. No state income tax and no deferred tax are included. The tax is not paid in this year.`,
    ),
  }));
  year.close(iso(2025, 12, 31), ({ profit }) => ({
    title: bi("Omföring av resultatkonton", "Closing the income accounts"),
    explanation: bi(
      `Intäktskonton med kreditsaldo debiteras och kostnadskonton med debetsaldo krediteras, så att de blir noll. Årets resultat ${both(profit, "USD").sv} krediteras 3200. 3100 rörs inte förrän ett senare år. Ingen utdelning bokförs.`,
      `Revenue accounts with a credit balance are debited and expense accounts with a debit balance are credited, so they end at zero. Net income of ${both(profit, "USD").en} is credited to 3200. 3100 is not touched until a later year. No dividend is recorded.`,
    ),
  }));

  return year.finish();
}
