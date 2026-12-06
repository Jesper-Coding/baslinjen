/** English copy for tracks, levels, sources and schema blurbs. Lesson bodies live in the other files. */
export const levelsEn: Record<string, { title: string; text: string }> = {
  nyborjare: {
    title: "Beginner",
    text: "The basics. Start here if the track is new.",
  },
  mellan: {
    title: "Intermediate",
    text: "More conditions, common mistakes and larger examples.",
  },
  avancerad: {
    title: "Advanced",
    text: "The whole picture, the traps, and what you check before anyone else relies on the figure.",
  },
};

export const tracksEn: Record<string, { title: string; kicker: string; blurb: string }> = {
  sql: {
    title: "SQL",
    kicker: "Get the figures",
    blurb: "Read the fictional housing-cooperative database: filters, totals and links between tables.",
  },
  programmering: {
    title: "Programming",
    kicker: "Automate",
    blurb: "Variables, conditions, loops and functions, and how they connect to finance routines.",
  },
  redovisning: {
    title: "Accounting Sweden",
    kicker: "Swedish rules",
    blurb:
      "Limited companies, sole traders and cooperatives: the BAS chart, VAT (moms), payroll, inventory, depreciation, accruals and the close under K2 or K3.",
  },
  "redovisning-usa": {
    title: "Accounting USA (US GAAP)",
    kicker: "US GAAP",
    blurb:
      "Double-entry, the four statements, inventory, leases and ASC 606. An example chart of accounts, not a national standard.",
  },
  analys: {
    title: "Excel and Power BI",
    kicker: "See the pattern",
    blurb: "Pivot tables, a data model and measures, without losing the source.",
  },
  ai: {
    title: "AI",
    kicker: "Check the answers",
    blurb: "Language models, prompts, finance work, responsibility and agents. No price lists and no version numbers.",
  },
};

export const sourcesEn: Record<string, { title: string; detail: string }> = {
  Momssatser: {
    title: "VAT rates",
    detail:
      "The Swedish Tax Agency (Skatteverket), VAT rates and amounts for 2026. Food is 6% from 1 April 2026. Restaurant services stay at 12%.",
  },
  "BAS-kontoplanen": {
    title: "The BAS chart of accounts",
    detail:
      "BAS-kontogruppen, how the chart of accounts is built, and BAS 2026. Account names in the exercises follow that chart.",
  },
  Verifikationer: {
    title: "Vouchers (verifikationer)",
    detail: "The Bookkeeping Act (bokföringslagen, 1999:1078), chapter 5, sections 6 and 7.",
  },
  Bostadsrättsförening: {
    title: "Housing cooperative (bostadsrättsförening)",
    detail:
      "The Swedish Accounting Standards Board (Bokföringsnämnden): housing cooperatives must keep books, prepare an annual report (årsredovisning) and apply K3 for financial years that begin after 31 December 2025.",
  },
  "Moms i förening": {
    title: "VAT in a cooperative",
    detail:
      "The Swedish Tax Agency on VAT in a housing cooperative (bostadsrättsförening): the monthly fee for a dwelling, voluntary taxation of commercial premises, individual metering and parking spaces.",
  },
  "AI-förordningen": {
    title: "The AI Act",
    detail:
      "The European Commission, December 2026: phased application, AI literacy from 2 February 2025, transparency from 2 August 2026, high-risk rules in Annex III from 2 December 2027.",
  },
  Personuppgifter: {
    title: "Personal data",
    detail:
      "The GDPR (dataskyddsförordningen). A personal identity number (personnummer) is personal data, but it is not automatically special-category data under the specific list. The exercises use fictional data.",
  },
  "BAS 2026, senare lektioner": {
    title: "BAS 2026, later lessons",
    detail:
      "Account names in the later accounting lessons are taken from the BAS 2026 chart of accounts, including 1119, 1220, 1229, 1460, 2083, 2088, 2091, 2099, 2512, 2611, 2621, 2631, 2641, 2650, 2892, 3001–3004, 3911, 4010, 4960, 5170, 7821, 7832, 8910 and 8999. 2087 is the restricted share-premium reserve (bunden överkursfond), not the maintenance fund.",
  },
  "K3 för bostadsrättsförening": {
    title: "K3 for housing cooperatives",
    detail:
      "The Swedish Accounting Standards Board: every housing cooperative prepares its annual report under K3 (BFNAR 2012:1) for financial years that begin after 31 December 2025. Chapter 38 has special rules for the cooperative, including key ratios (nyckeltal), the cash flow statement, and that a transfer to the maintenance fund is a reclassification within equity (eget kapital).",
  },
  "Nyckeltal och kassaflöde": {
    title: "Key ratios and cash flow",
    detail:
      "The Annual Accounts Act (årsredovisningslagen), chapter 6 section 3 a and chapter 2 section 1: a housing cooperative's annual report must include a cash flow statement and disclosures including the annual fee per square metre, debt, savings, interest sensitivity and energy cost. The calculations in the lesson follow K3 chapter 38.",
  },
  Bolagsskatt: {
    title: "Corporate tax",
    detail:
      "The Swedish Tax Agency: state income tax for legal entities is 20.6 percent. The exercise records the tax in a fictional limited company (aktiebolag). A housing cooperative that is a private housing company (privatbostadsföretag) has limited tax liability, and the exercise does not make that assessment. A sole trader does not pay corporate tax. The owner is taxed on the surplus, and self-employment contributions (egenavgifter) are added.",
  },
  "Löner och arbetsgivaravgifter": {
    title: "Payroll and employer contributions",
    detail:
      "The Swedish Tax Agency (Skatteverket): the employer declaration, preliminary tax (personalskatt) and employer contributions (arbetsgivaravgifter). The general rate of 31.42 percent in the lesson is the full rate that has applied for several years. Reductions for young and older employees, and the age limits, change. The preliminary tax in the example is a round figure, not a tax table. Accounts 2710, 2731, 7210 and 7510 follow common BAS names. Follow the company's chart of accounts.",
  },
  "K2 och K3 för bolag": {
    title: "K2 and K3 for companies",
    detail:
      "K2 is BFNAR 2016:10 and K3 is BFNAR 2012:1. A smaller unlisted limited company may often choose. A larger company as defined in the Annual Accounts Act must use K3. The thresholds have been raised and are in the statute. A sole trader may, below a turnover threshold in the Bookkeeping Act, close with simplified annual accounts (förenklat årsbokslut). The threshold has long been 3 million kronor. Check the amount if you are closing a later year.",
  },
  "US GAAP": {
    title: "US GAAP",
    detail:
      "The FASB Accounting Standards Codification is the source of nongovernmental US GAAP. The lessons mention, among others, ASC 230, 326, 330, 360, 606, 810 and 842. The example chart of accounts is fictional. There is no national chart the way BAS is one. Amounts are whole dollars. Sales tax, MACRS, bonus depreciation, nexus thresholds and the federal corporate tax rate are tax rules and can change. SOX applies mainly to companies that report to the SEC.",
  },
};

export const tablesEn: Record<string, string> = {
  forening: "Four fictional housing cooperatives (bostadsrättsföreningar).",
  lagenhet: "Apartments. Number 403 has no member.",
  medlem: "Fictional members, one per occupied apartment.",
  avgift: "Monthly fee charges for 2026, January through April. Status is betald or obetald.",
  faktura: "Supplier invoices in whole kronor. moms_procent is 25 or 0.",
  manad: "Four months of 2026 per cooperative. Income and cost in whole kronor, for window functions and CTEs.",
  projekt: "Fictional projects. utfall can be NULL, meaning there is no actual yet. One name is duplicated on purpose.",
  avstamning: "Fictional reconciliation rows. One amount is missing and one bank row is duplicated.",
};
