import { bi, both, iso, lastDay, MONTHS, nextFifteenth, row, splitNet } from "./format";
import type { Account, JournalLine, Party } from "./types";
import { Year } from "./year";

const company: Party = { name: "Lyktan AB", lines: ["Strandgatan 4", "590 80 Sjövik", "Org.nr 559184-2207"] };
const maja = "Maja Holm";

const hotel: Party = { name: "Sjöviks Hotell AB", lines: ["Kajpromenaden 2", "590 80 Sjövik"] };
const kajen: Party = { name: "Kajens Kontor AB", lines: ["Magasinvägen 9", "590 80 Sjövik"] };
const norrsken: Party = { name: "Norrsken Gross AB", lines: ["Lagergränd 15", "590 80 Sjövik"] };
const kaffe: Party = { name: "Kaffebruket AB", lines: ["Rosterigatan 3", "590 80 Sjövik"] };
const papper: Party = { name: "Papper & Penna AB", lines: ["Bokbindargatan 6", "590 80 Sjövik"] };
const landlord: Party = { name: "Lokalvärden Sjövik AB", lines: ["Torget 1", "590 80 Sjövik"] };
const insurer: Party = { name: "Försäkringsbolaget Sjövik AB", lines: ["Hamnplan 2", "590 80 Sjövik"] };
const workshop: Party = { name: "Verkstad Sjövik AB", lines: ["Smidesgatan 8", "590 80 Sjövik"] };
const office: Party = { name: "Kontoristen AB", lines: ["Pennvägen 1", "590 80 Sjövik"] };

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
  acc("1220", "Inventarier, verktyg och installationer", "Equipment, tools and installations (Inventarier, verktyg och installationer)", "asset", 10),
  acc("1229", "Ackumulerade avskrivningar på inventarier, verktyg och installationer", "Accumulated depreciation, equipment (Ackumulerade avskrivningar på inventarier)", "contra", 20),
  acc("1460", "Lager av handelsvaror", "Inventory of goods for resale (Lager av handelsvaror)", "asset", 30),
  acc("1510", "Kundfordringar", "Accounts receivable (Kundfordringar)", "asset", 40),
  acc("1630", "Avräkning för skatter och avgifter (skattekonto)", "Tax account (Skattekonto, 1630)", "asset", 50, undefined, true),
  acc("1730", "Förutbetalda försäkringspremier", "Prepaid insurance (Förutbetalda försäkringspremier)", "asset", 60),
  acc("1910", "Kassa", "Cash on hand (Kassa)", "asset", 70),
  acc("1930", "Företagskonto", "Business account (Företagskonto)", "asset", 80),
  acc("2081", "Aktiekapital", "Share capital (Aktiekapital)", "equity", 10),
  acc("2091", "Balanserad vinst eller förlust", "Retained earnings (Balanserad vinst eller förlust)", "equity", 20),
  acc("2099", "Årets resultat", "Net income for the year (Årets resultat)", "equity", 30),
  acc("2350", "Andra långfristiga skulder till kreditinstitut", "Long-term bank loan (Andra långfristiga skulder till kreditinstitut)", "liability", 10),
  acc("2440", "Leverantörsskulder", "Accounts payable (Leverantörsskulder)", "liability", 20),
  acc("2512", "Beräknad inkomstskatt", "Estimated income tax (Beräknad inkomstskatt)", "liability", 30),
  acc("2611", "Utgående moms, 25 %", "Output VAT, 25% (Utgående moms, 25 %)", "liability", 40),
  acc("2621", "Utgående moms, 12 %", "Output VAT, 12% (Utgående moms, 12 %)", "liability", 50),
  acc("2631", "Utgående moms, 6 %", "Output VAT, 6% (Utgående moms, 6 %)", "liability", 60),
  acc("2641", "Debiterad ingående moms", "Input VAT (Debiterad ingående moms)", "asset", 55, undefined, true),
  acc("2650", "Redovisningskonto för moms", "VAT settlement account (Redovisningskonto för moms)", "liability", 70, undefined, true),
  acc("2710", "Personalskatt", "Employee withholding (Personalskatt)", "liability", 80),
  acc("2731", "Avräkning lagstadgade sociala avgifter", "Employer contributions payable (Avräkning lagstadgade sociala avgifter)", "liability", 90),
  acc("2995", "Ej ankomna leverantörsfakturor", "Invoices not yet received (Ej ankomna leverantörsfakturor)", "liability", 100),
  acc("3001", "Försäljning inom Sverige, 25 % moms", "Sales in Sweden, 25% VAT (Försäljning inom Sverige, 25 % moms)", "income", 10, "revenue"),
  acc("3002", "Försäljning inom Sverige, 12 % moms", "Sales in Sweden, 12% VAT (Försäljning inom Sverige, 12 % moms)", "income", 20, "revenue"),
  acc("3003", "Försäljning inom Sverige, 6 % moms", "Sales in Sweden, 6% VAT (Försäljning inom Sverige, 6 % moms)", "income", 30, "revenue"),
  acc("4010", "Inköp av handelsvaror i Sverige", "Purchases of goods for resale (Inköp av handelsvaror i Sverige)", "expense", 10, "cogs"),
  acc("4960", "Förändring av lager av handelsvaror", "Change in inventory (Förändring av lager av handelsvaror)", "expense", 20, "cogs"),
  acc("5010", "Lokalhyra", "Rent (Lokalhyra)", "expense", 30, "operating"),
  acc("5020", "El", "Electricity (El)", "expense", 40, "operating"),
  acc("6110", "Kontorsmateriel", "Office supplies (Kontorsmateriel)", "expense", 50, "operating"),
  acc("6310", "Företagsförsäkringar", "Business insurance (Företagsförsäkringar)", "expense", 60, "operating"),
  acc("6351", "Konstaterade förluster på kundfordringar", "Confirmed bad debts (Konstaterade förluster på kundfordringar)", "expense", 70, "operating"),
  acc("7010", "Löner till kollektivanställda", "Wages, collective employees (Löner till kollektivanställda)", "expense", 80, "operating"),
  acc("7510", "Arbetsgivaravgifter 31,42 %", "Employer contributions 31.42% (Arbetsgivaravgifter 31,42 %)", "expense", 90, "operating"),
  acc("7832", "Avskrivningar på inventarier, verktyg och installationer", "Depreciation of equipment (Avskrivningar på inventarier, verktyg och installationer)", "expense", 100, "operating"),
  acc("8410", "Räntekostnader för långfristiga skulder", "Interest on long-term liabilities (Räntekostnader för långfristiga skulder)", "expense", 110, "financial"),
  acc("8910", "Skatt som belastar årets resultat", "Tax on the profit for the year (Skatt som belastar årets resultat)", "expense", 120, "tax"),
];

const cards = [
  { goods: 50000, cafe: 12000, books: 4000 },
  { goods: 48000, cafe: 11000, books: 3500 },
  { goods: 55000, cafe: 13000, books: 4500 },
  { goods: 60000, cafe: 14000, books: 4000 },
  { goods: 62000, cafe: 15000, books: 5000 },
  { goods: 70000, cafe: 16000, books: 4500 },
  { goods: 58000, cafe: 20000, books: 6000 },
  { goods: 54000, cafe: 18000, books: 5500 },
  { goods: 60000, cafe: 14000, books: 4000 },
  { goods: 66000, cafe: 13000, books: 7000 },
  { goods: 72000, cafe: 15000, books: 8000 },
  { goods: 80000, cafe: 22000, books: 9000 },
];

const goodsIn = [28000, 26000, 32000, 34000, 36000, 40000, 30000, 28000, 32000, 36000, 38000, 44000];
const cafeIn = [5000, 4500, 5500, 6000, 6500, 7000, 8000, 7500, 5500, 5000, 6000, 9000];
const booksIn = [2500, 2000, 3000, 2500, 3500, 3000, 4000, 3500, 2500, 4500, 5000, 6000];

function purchaseLines(net: number, a: string, b: string) {
  const [first, second] = splitNet(net);
  const rows = [row(bi(a, b), first, null)];
  if (second > 0) rows.push(row(bi(`${a}, resten av följesedeln`, `${b}, the rest of the delivery note`), second, null));
  return rows;
}

export function buildSweden() {
  const cash = 280000;
  const debits: Record<string, number> = { "1930": cash, "1510": 25000, "1460": 80000, "1220": 60000, "1630": 4000 };
  const credits: Record<string, number> = { "1229": 24000, "2081": 50000, "2440": 40000, "2350": 120000, "2710": 6000, "2731": 7855 };
  const retained = Object.values(debits).reduce((sum, n) => sum + n, 0) - Object.values(credits).reduce((sum, n) => sum + n, 0);
  credits["2091"] = retained;
  const lines: JournalLine[] = [
    ...Object.entries(debits).map(([account, amount]) => ({ side: "debet" as const, account, amount })),
    ...Object.entries(credits).map(([account, amount]) => ({ side: "kredit" as const, account, amount })),
  ];

  const year = new Year({
    id: "se-lyktan",
    region: "se",
    year: 2025,
    currency: "SEK",
    legalName: "Lyktan AB",
    orgLine: bi("Organisationsnummer 559184-2207, påhittat", "Organisation number 559184-2207, fictional"),
    about: bi(
      "Ett påhittat privat aktiebolag i det påhittade Sjövik. Butik med lampor och hemtextil, och ett café i samma lokal. Räkenskapsåret är 2025.",
      "A fictional private limited company in the fictional town of Sjövik. A shop for lamps and home textiles, and a café in the same premises. The financial year is 2025.",
    ),
    story: bi(
      `Lyktan AB har en anställd, ${maja}, född 1990. Aktiekapitalet är 50 000 kr. Lägst tillåtna aktiekapital för ett privat aktiebolag är 25 000 kr. Bolaget bokför enligt faktureringsmetoden och använder BAS 2026. Alla personer, belopp och adresser är påhittade.`,
      `Lyktan AB has one employee, ${maja}, born in 1990. Share capital is 50,000 kr. The minimum share capital of a Swedish private limited company is 25,000 kr. The company records invoices when they are issued or received and uses the BAS 2026 chart. Every person, amount and address is fictional.`,
    ),
    notes: [
      bi(
        "Arbetsgivaravgiften är 31,42 procent, den allmänna satsen för den som är född 1959 eller senare. Maja är född 1990 i exemplet. Andra åldrar har lägre satser. Från den 1 april 2026 finns en tillfällig nedsättning för vissa 19–23-åringar. Den ingår inte, eftersom året är 2025. Kontot 7510 heter i BAS 2026 Arbetsgivaravgifter 31,42 %.",
        "The employer contribution is 31.42 percent, the general rate for someone born in 1959 or later. In this example Maja was born in 1990. Other ages have lower rates. From 1 April 2026 there is a temporary reduction for some ages 19–23. It is not in this case, because the year is 2025. In BAS 2026 account 7510 is named employer contributions 31.42%.",
      ),
      bi(
        "Preliminärskatten är 6 000 kr varje månad på 25 000 kr i bruttolön. Det är inte en skattetabell. Tabellen beror på kommun, kolumn och år.",
        "Preliminary tax is 6,000 kr every month on gross pay of 25,000 kr. It is not a tax table. The table depends on municipality, column and year.",
      ),
      bi(
        "Bolagsskatten är 20,6 procent. I exemplet finns inga ej avdragsgilla kostnader, ingen underskottsavräkning och inga bokslutsdispositioner, så resultatet före skatt används som beskattningsbar inkomst. Den beskattningsbara inkomsten avrundas nedåt till helt tiotal kronor. Här är resultatet redan ett sådant belopp, och 20,6 procent blir hela kronor. Det här är inte en årsredovisning enligt K2 eller K3. Uppskjuten skatt, noter och periodiseringsfond saknas.",
        "Corporate tax is 20.6 percent. This example has no non-deductible expenses, no loss carryforward and no appropriations, so profit before tax is used as taxable income. Taxable income is rounded down to the nearest ten kronor. Here the profit is already such an amount, and 20.6 percent is a whole number of kronor. This is not an annual report under K2 or K3. Deferred tax, notes and a tax allocation reserve are left out.",
      ),
      bi(
        "Varuförsäljningen har 25 procent moms, caféet är en restaurangtjänst med 12 procent och böckerna har 6 procent. Inköpen av kaffe och fika är livsmedel. År 2025 är momsen på livsmedel 12 procent. Från den 1 april 2026 är den 6 procent. Det här året påverkas inte. Restaurangtjänster låg kvar på 12 procent. Hyresvärden har frivillig skattskyldighet, därför har hyran 25 procent moms. Försäkringen är undantagen från moms.",
        "Goods are sold at 25 percent VAT, the café is a restaurant service at 12 percent and the books are at 6 percent. Purchases of coffee and food are foodstuffs. In 2025 VAT on foodstuffs is 12 percent. From 1 April 2026 it is 6 percent. This year is not affected. Restaurant services stayed at 12 percent. The landlord has opted into VAT, so the rent carries 25 percent VAT. Insurance is exempt from VAT.",
      ),
      bi(
        "Momsen stäms av kvartalsvis mot 2650 och betalas via skattekontot 1630. Fjärde kvartalet är bokfört men inte betalt vid årets slut. Hur ofta ett bolag deklarerar moms beror på omsättningen. Arbetsgivaravgift och personalskatt för december betalas i januari nästa år. Kortförsäljningen sätts direkt in på 1930, utan kortavräkningskonto.",
        "VAT is reconciled quarterly to 2650 and paid through the tax account 1630. The fourth quarter is recorded but not paid at year-end. How often a company files VAT depends on turnover. December's employer contributions and withholding are paid in January of the next year. Card sales are deposited straight to 1930, with no card-clearing account.",
      ),
      bi(
        "Räntan är 600 kr varje månad, 7 200 kr om året, vilket är 6 procent av den ingående skulden 120 000 kr. På ett riktigt lån sjunker räntan när man amorterar. Avskrivningen är linjär på fem år utan restvärde. Maskinen som köps i juli skrivs av i sex månader. Ett riktigt bolag följer K2 eller K3 och sin anläggningsförteckning. Kundförlusten bokförs när den är konstaterad, utan tidigare reservering.",
        "Interest is 600 kr every month, 7,200 kr for the year, which is 6 percent of the opening loan of 120,000 kr. On a real loan the interest falls as the principal is repaid. Depreciation is straight-line over five years with no residual value. The machine bought in July is depreciated for six months. A real company follows K2 or K3 and its asset register. The bad debt is recorded when it is confirmed, with no earlier allowance.",
      ),
      bi(
        "Satserna är lästa mot Skatteverket, Bolagsverket och BAS-kontoplanen 2026 i december 2026. Regler ändras. Övningen är inte råd för ett riktigt bokslut.",
        "The rates were read against the Swedish Tax Agency, the Companies Registration Office and the BAS 2026 chart in December 2026. Rules change. The exercise is not advice for a real year-end close.",
      ),
    ],
    accounts,
    company,
    cashAccount: "1930",
    pocketAccount: "1910",
    resultAccount: "2099",
    apAccount: "2440",
    arAccount: "1510",
    vatInput: "2641",
    vatSettle: "2650",
    taxClearing: "1630",
    inventory: { asset: "1460", change: "4960", modulus: 500 },
    incomeTax: {
      expense: "8910",
      liability: "2512",
      of: (profit) => {
        if (profit % 500 !== 0) throw new Error(`Resultat ${profit} är inte delbart med 500`);
        const tax = (profit * 206) / 1000;
        if (!Number.isInteger(tax)) throw new Error(`Skatt ${tax}`);
        return tax;
      },
    },
  });

  year.opening(
    iso(2025, 1, 1),
    lines,
    bi(
      `Ingående balans är förra årets utgående balans. Aktiekapitalet 50 000 kr ligger på 2081. Balanserad vinst ${both(retained, "SEK").sv} ligger på 2091 och är resultatet av tidigare påhittade år, inte ett avrundat övningsbelopp. Inventarier står kvar till anskaffningsvärde på 1220. Ackumulerade avskrivningar 24 000 kr krediteras 1229, två år av en femårsplan. Kundfakturan och leverantörsfakturan från december 2024 är fortfarande obetalda. Momsen för 2024 är redan reglerad. På skattekontot finns 4 000 kr. Personalskatt 6 000 kr och arbetsgivaravgift 7 855 kr från decemberlönen, 31,42 procent av 25 000 kr, är ännu inte betalda.`,
      `The opening balance is last year's closing balance. Share capital of 50,000 kr is on 2081. Retained earnings of ${both(retained, "SEK").en} are on 2091 and come from earlier fictional years, not a rounded exercise figure. Equipment stays at cost on 1220. Accumulated depreciation of 24,000 kr is credited to 1229, two years of a five-year plan. The December 2024 customer invoice and supplier invoice are still unpaid. VAT for 2024 is already settled. The tax account holds 4,000 kr. Employee withholding of 6,000 kr and employer contributions of 7,855 kr from December's salary, 31.42 percent of 25,000 kr, are not yet paid.`,
    ),
    [
      { label: bi("Bolag", "Company"), value: bi("Lyktan AB", "Lyktan AB") },
      { label: bi("Aktiekapital", "Share capital"), value: both(50000, "SEK") },
      { label: bi("Balanserad vinst", "Retained earnings"), value: both(retained, "SEK") },
      { label: bi("Personal", "Employee"), value: bi(maja, maja) },
    ],
  );
  year.setSwedishPayrollDue(6000, 7855);

  for (let month = 1; month <= 12; month += 1) {
    const name = MONTHS[month - 1];
    year.rentInvoice(iso(2025, month, 1), 8000, 25, landlord);
    if (month === 1) {
      year.payOpeningAp(
        iso(2025, 1, 7),
        40000,
        norrsken.name,
        "NG-2024-412",
        bi(
          "Leverantörsskulden från förra året betalas. 2440 debiteras och 1930 krediteras med 40 000 kr. Momsen drogs redan förra året, så 2641 rörs inte.",
          "Last year's accounts payable are paid. Debit 2440 and credit 1930 with 40,000 kr. The VAT was deducted last year, so 2641 is not used.",
        ),
      );
      year.collectOpeningAr(
        iso(2025, 1, 8),
        25000,
        hotel.name,
        "F-2024-118",
        bi(
          "Kunden betalar förra årets faktura, 20 000 kr plus moms 5 000 kr. 1930 debiteras och 1510 krediteras med 25 000 kr. Intäkten bokfördes 2024.",
          "The customer pays last year's invoice, 20,000 kr plus VAT of 5,000 kr. Debit 1930 and credit 1510 with 25,000 kr. The revenue was recorded in 2024.",
        ),
      );
      year.insurancePremium(iso(2025, 1, 9), 12000, insurer, 1000);
    }
    if (month === 7) {
      year.paidExpense({
        date: iso(2025, 7, 3),
        title: bi("Kaffemaskin", "Coffee machine"),
        explanation: bi(
          "Maskinen är en inventarie, inte en kostnad direkt. Anskaffningsvärdet 20 000 kr debiteras 1220. Momsen 5 000 kr debiteras 2641. 1930 krediteras med 25 000 kr. Avskrivningen tas i bokslutet, sex månader av fem år.",
          "The machine is equipment, not an expense at once. Cost of 20,000 kr is debited to 1220. VAT of 5,000 kr is debited to 2641. Credit 1930 with 25,000 kr. Depreciation is taken at year-end, six months of five years.",
        ),
        role: "asset",
        kind: "invoice-in",
        from: workshop,
        rows: [row(bi("Kaffemaskin Barista, inventarie", "Coffee machine, equipment"), 20000, 25, 1, 20000)],
        lines: [
          { side: "debet", account: "1220", amount: 20000 },
          { side: "debet", account: "2641", amount: 5000 },
          { side: "kredit", account: "1930", amount: 25000 },
        ],
      });
    }
    if (month === 4) {
      year.paidExpense({
        date: iso(2025, 4, 6),
        title: bi("Kontorsmateriel", "Office supplies"),
        explanation: bi(
          "Kvittot är 800 kr plus moms 200 kr och betalas direkt från företagskontot. 6110 debiteras med nettot, 2641 med momsen och 1930 krediteras med 1 000 kr.",
          "The receipt is 800 kr plus VAT of 200 kr and is paid at once from the business account. Debit 6110 with the net, 2641 with the VAT and credit 1930 with 1,000 kr.",
        ),
        role: "purchase",
        from: office,
        rows: [row(bi("Pennor, block och tejp", "Pens, pads and tape"), 800, 25)],
        lines: [
          { side: "debet", account: "6110", amount: 800 },
          { side: "debet", account: "2641", amount: 200 },
          { side: "kredit", account: "1930", amount: 1000 },
        ],
      });
    }
    if (month === 10) {
      year.creditSale({
        date: iso(2025, 10, 8),
        due: iso(2025, 11, 11),
        customer: hotel,
        holdId: "oct",
        rows: [{ text: bi("Vägglampor, 125 st", "Wall lamps, 125"), net: 50000, rate: 25, income: "3001", vat: "2611", qty: 125, unit: 400 }],
      });
    }
    year.payRent(iso(2025, month, 10));
    if (month === 11) year.collectHeld(iso(2025, 11, 11), "oct");
    if (month === 12) {
      year.creditSale({
        date: iso(2025, 12, 11),
        due: iso(2026, 1, 15),
        customer: hotel,
        holdId: "dec",
        rows: [{ text: bi("Julbelysning, 60 st", "Holiday lights, 60"), net: 24000, rate: 25, income: "3001", vat: "2611", qty: 60, unit: 400 }],
      });
    }
    year.paySwedishPayroll(iso(2025, month, 12));
    if (month === 5) {
      year.creditSale({
        date: iso(2025, 5, 13),
        due: iso(2025, 6, 16),
        customer: hotel,
        holdId: "may",
        rows: [{ text: bi("Taklampor till lobbyn, 150 st", "Ceiling lamps for the lobby, 150"), net: 60000, rate: 25, income: "3001", vat: "2611", qty: 150, unit: 400 }],
      });
    }
    if (month === 2) {
      year.creditSale({
        date: iso(2025, 2, 14),
        due: iso(2025, 3, 14),
        customer: hotel,
        holdId: "feb",
        rows: [{ text: bi("Bordslampor, 100 st", "Table lamps, 100"), net: 40000, rate: 25, income: "3001", vat: "2611", qty: 100, unit: 400 }],
      });
    }
    if (month === 3) year.collectHeld(iso(2025, 3, 14), "feb");
    if (month > 1) year.payDuePurchases(iso(2025, month, 15));

    const goodsRows = purchaseLines(goodsIn[month - 1], "Lampor och hemtextil", "Lamps and home textiles").map((item) => ({ ...item, rate: 25 as number | null }));
    year.purchase({
      date: iso(2025, month, 15),
      due: nextFifteenth(2025, month),
      supplier: norrsken,
      expense: "4010",
      rows: goodsRows,
      title: { sv: `Varuinköp ${name.sv}`, en: `Goods purchase ${name.en}` },
      explanation: bi(
        `Inköpet bokförs på 4010 med nettot, ingående moms på 2641 och skulden på 2440. Lagret ändras inte vid varje inköp. Förändringen bokförs vid inventeringen. Momsen är 25 procent.`,
        `The purchase is recorded on 4010 at the net amount, input VAT on 2641 and the liability on 2440. Inventory is not changed on each purchase. The change is recorded at the count. VAT is 25 percent.`,
      ),
    });
    if (month === 6) year.collectHeld(iso(2025, 6, 16), "may");
    const cafeRows = purchaseLines(cafeIn[month - 1], "Kaffe och fikaråvaror", "Coffee and café ingredients").map((item) => ({ ...item, rate: 12 as number | null }));
    year.purchase({
      date: iso(2025, month, 16),
      due: nextFifteenth(2025, month),
      supplier: kaffe,
      expense: "4010",
      rows: cafeRows,
      title: { sv: `Fikaråvaror ${name.sv}`, en: `Café supplies ${name.en}` },
      explanation: bi(
        `Råvarorna är livsmedel. År 2025 är momsen 12 procent. Från den 1 april 2026 är momsen på livsmedel 6 procent. Det här inköpet hör till 2025. Netto på 4010, moms på 2641, skuld på 2440.`,
        `The ingredients are foodstuffs. In 2025 the VAT is 12 percent. From 1 April 2026 VAT on foodstuffs is 6 percent. This purchase belongs to 2025. Net on 4010, VAT on 2641, liability on 2440.`,
      ),
    });
    const bookRows = purchaseLines(booksIn[month - 1], "Böcker", "Books").map((item) => ({ ...item, rate: 6 as number | null }));
    year.purchase({
      date: iso(2025, month, 17),
      due: nextFifteenth(2025, month),
      supplier: papper,
      expense: "4010",
      rows: bookRows,
      title: { sv: `Bokinköp ${name.sv}`, en: `Book purchase ${name.en}` },
      explanation: bi(
        `Böcker har 6 procent moms. Netto debiteras 4010, momsen 2641 och skulden krediteras 2440.`,
        `Books carry 6 percent VAT. Debit the net to 4010, the VAT to 2641 and credit the liability to 2440.`,
      ),
    });
    if (month === 11) year.writeOff(iso(2025, 11, 18), "aug", "6351");
    if (month === 7) {
      year.cashSale(
        iso(2025, 7, 19),
        [
          { text: bi("Varor, kontant", "Goods, cash"), net: 4000, rate: 25, income: "3001", vat: "2611" },
          { text: bi("Café, kontant", "Café, cash"), net: 2000, rate: 12, income: "3002", vat: "2621" },
          { text: bi("Böcker, kontant", "Books, cash"), net: 1000, rate: 6, income: "3003", vat: "2631" },
        ],
        "1910",
      );
      year.deposit(iso(2025, 7, 20), 8300, "1910");
    }
    if (month === 4 || month === 7 || month === 10) year.paySwedishVat(iso(2025, month, 21));
    if (month === 8) {
      year.creditSale({
        date: iso(2025, 8, 22),
        due: iso(2025, 9, 22),
        customer: kajen,
        holdId: "aug",
        rows: [{ text: bi("Golvlampor, 50 st", "Floor lamps, 50"), net: 20000, rate: 25, income: "3001", vat: "2611", qty: 50, unit: 400 }],
      });
    }
    year.swedishPayroll(iso(2025, month, 25), 25000, 6000);
    year.loan(iso(2025, month, 27), 1000, 600, "2350", "8410", 120000);
    const card = cards[month - 1];
    year.cardSales(iso(2025, month, 28), [
      { text: { sv: `Varor, kort, ${name.sv}`, en: `Goods, card, ${name.en}` }, net: card.goods, rate: 25, income: "3001", vat: "2611" },
      { text: { sv: `Café, kort, ${name.sv}`, en: `Café, card, ${name.en}` }, net: card.cafe, rate: 12, income: "3002", vat: "2621" },
      { text: { sv: `Böcker, kort, ${name.sv}`, en: `Books, card, ${name.en}` }, net: card.books, rate: 6, income: "3003", vat: "2631" },
    ]);
    year.insuranceAccrual(lastDay(2025, month), 1000);
    if (month % 3 === 0) year.swedishVatSettle(lastDay(2025, month));
  }

  year.depreciation(
    iso(2025, 12, 31),
    14000,
    "7832",
    "1229",
    bi(
      "De gamla inventarierna kostade 60 000 kr och skrivs av linjärt på fem år, 12 000 kr. Kaffemaskinen kostade 20 000 kr i juli och skrivs av i sex månader, 2 000 kr. Tillsammans 14 000 kr. 7832 debiteras och 1229 krediteras. 1220 står kvar med anskaffningsvärdet. Inget restvärde är antaget. Planen är bolagets exempel, inte en schablon ur lagen.",
      "The old equipment cost 60,000 kr and is depreciated straight-line over five years, 12,000 kr. The coffee machine cost 20,000 kr in July and is depreciated for six months, 2,000 kr. Together 14,000 kr. Debit 7832 and credit 1229. 1220 stays at cost. No residual value is assumed. The plan is the company's example, not a statutory template.",
    ),
    [
      { label: bi("Inventarier från tidigare år", "Equipment from earlier years"), value: bi("60 000 kr / 5 år = 12 000 kr", "60,000 kr / 5 years = 12,000 kr") },
      { label: bi("Kaffemaskin, juli, halvt år", "Coffee machine, July, half a year"), value: bi("20 000 kr × 6/12 / 5 = 2 000 kr", "20,000 kr × 6/12 / 5 = 2,000 kr") },
      { label: bi("Summa", "Total"), value: both(14000, "SEK") },
    ],
  );
  year.accrue(
    iso(2025, 12, 31),
    2400,
    "5020",
    "2995",
    bi("Upplupen el", "Accrued electricity"),
    bi(
      "Elfakturan för december har inte kommit. Uppskattningen från mätarställningen är 2 400 kr exklusive moms. Momsen bokförs när fakturan kommer. 5020 debiteras och 2995 Ej ankomna leverantörsfakturor krediteras.",
      "The December electricity invoice has not arrived. The estimate from the meter is 2,400 kr excluding VAT. VAT is recorded when the invoice arrives. Debit 5020 and credit 2995, invoices not yet received.",
    ),
    bi("Uppskattad elförbrukning i december, exklusive moms.", "Estimated December electricity, excluding VAT."),
  );
  year.inventory(iso(2025, 12, 31), ({ opening, closing, diff }) => ({
    title: bi("Lagerinventering", "Inventory count"),
    explanation: bi(
      `Lagret räknades till anskaffningsvärde ${both(closing, "SEK").sv}. Ingående lager var ${both(opening, "SEK").sv}, så förändringen är ${both(diff, "SEK").sv}. Ökning debiterar 1460 och krediterar 4960, och minskar årets kostnad eftersom varorna finns kvar. Minskning går åt andra hållet. Inköpen ligger redan på 4010. Lägsta värdets princip gäller, men i exemplet behövs ingen nedskrivning under anskaffningsvärdet.`,
      `Inventory was counted at cost, ${both(closing, "SEK").en}. Opening inventory was ${both(opening, "SEK").en}, so the change is ${both(diff, "SEK").en}. An increase debits 1460 and credits 4960, and reduces the year's cost because the goods are still there. A decrease goes the other way. Purchases are already on 4010. The lower-of-cost-or-net-realisable-value rule applies, but this example needs no write-down below cost.`,
    ),
  }));
  year.incomeTax(iso(2025, 12, 31), ({ profitBeforeTax, tax }) => ({
    title: bi("Bolagsskatt", "Corporate income tax"),
    explanation: bi(
      `Resultatet före skatt är ${both(profitBeforeTax, "SEK").sv}. Statlig inkomstskatt för juridiska personer är 20,6 procent, ${both(tax, "SEK").sv}. Beloppet är redan jämnt tiotal kronor, så nedrundningen av den beskattningsbara inkomsten ändrar inget, och skatten blir hela kronor. 8910 debiteras och 2512 krediteras. Inga bokslutsdispositioner ingår. Skatten betalas inte i det här året.`,
      `Profit before tax is ${both(profitBeforeTax, "SEK").en}. State income tax for legal entities is 20.6 percent, ${both(tax, "SEK").en}. The amount is already a multiple of ten kronor, so rounding the taxable income down changes nothing, and the tax is a whole number of kronor. Debit 8910 and credit 2512. No appropriations are included. The tax is not paid in this year.`,
    ),
  }));
  year.close(iso(2025, 12, 31), ({ profit }) => ({
    title: bi("Omföring av resultatkonton", "Closing the income accounts"),
    explanation: bi(
      `Varje intäktskonto med kreditsaldo debiteras, och varje kostnadskonto med debetsaldo krediteras, så att de blir noll. Årets resultat ${both(profit, "SEK").sv} krediteras 2099. Ett konto som har motsatt saldo, till exempel en lagerökning på 4960, omförs åt andra hållet. 2091 rörs inte. Överföringen dit hör till nästa år. Ingen utdelning bokförs.`,
      `Each revenue account with a credit balance is debited, and each expense account with a debit balance is credited, so they end at zero. Net income of ${both(profit, "SEK").en} is credited to 2099. An account with the opposite balance, for example an inventory increase on 4960, is closed the other way. 2091 is not touched. The transfer there belongs to next year. No dividend is recorded.`,
    ),
  }));

  return year.finish();
}
