import type { JournalText, LessonText, QuestionText } from "./shape";

const bank = { id: "1930", label: "1930 Business account (Företagskonto)" };
const lev = { id: "2440", label: "2440 Accounts payable (Leverantörsskulder)" };
const kund = { id: "1510", label: "1510 Accounts receivable (Kundfordringar)" };
const fors25 = { id: "3001", label: "3001 Domestic sales, 25% VAT (Försäljning inom Sverige, 25 % moms)" };
const forsFri = { id: "3004", label: "3004 Domestic sales, exempt from VAT (Försäljning inom Sverige, momsfri)" };
const utMoms = { id: "2611", label: "2611 Output VAT, 25% (Utgående moms, 25 %)" };
const inMoms = { id: "2641", label: "2641 Deductible input VAT (Debiterad ingående moms)" };
const kontor = { id: "6110", label: "6110 Office supplies (Kontorsmateriel)" };
const it = { id: "6540", label: "6540 IT services (IT-tjänster)" };
const forut = { id: "1730", label: "1730 Prepaid insurance premiums (Förutbetalda försäkringspremier)" };
const forsakring = { id: "6310", label: "6310 Business insurance (Företagsförsäkringar)" };
const revision = { id: "6420", label: "6420 Auditor's fees (Ersättningar till revisor)" };
const upplupenRev = { id: "2992", label: "2992 Estimated audit fee (Beräknat arvode för revision)" };
const inv = { id: "1220", label: "1220 Equipment, tools and installations (Inventarier, verktyg och installationer)" };
const ackInv = {
  id: "1229",
  label:
    "1229 Accumulated depreciation of equipment, tools and installations (Ackumulerade avskrivningar på inventarier, verktyg och installationer)",
};
const avskrInv = {
  id: "7832",
  label: "7832 Depreciation of equipment, tools and installations (Avskrivningar på inventarier, verktyg och installationer)",
};
const lager = { id: "1460", label: "1460 Inventory of goods for resale (Lager av handelsvaror)" };
const lagerfor = { id: "4960", label: "4960 Change in inventory of goods for resale (Förändring av lager av handelsvaror)" };
const momsred = { id: "2650", label: "2650 VAT settlement account (Redovisningskonto för moms)" };
const skatt = { id: "8910", label: "8910 Tax on the profit for the year (Skatt som belastar årets resultat)" };
const skuld = { id: "2512", label: "2512 Estimated income tax (Beräknad inkomstskatt)" };
const balans = { id: "2091", label: "2091 Retained earnings (Balanserad vinst eller förlust)" };
const fond = { id: "2088", label: "2088 Fund for external maintenance (Fond för yttre underhåll)" };
const byggAv = { id: "7821", label: "7821 Depreciation of buildings (Avskrivningar på byggnader)" };
const byggAck = { id: "1119", label: "1119 Accumulated depreciation of buildings (Ackumulerade avskrivningar på byggnader)" };

export const journalExercisesEn: Record<string, JournalText> = {
  "j-betala-lev": {
    title: "Pay a supplier invoice",
    prompt:
      "A supplier invoice of 8,000 kr has already been booked as a liability. Now it is paid from the business account. Book the payment itself, not the original invoice.",
    explanation:
      "The liability on 2440 decreases with a debit. The money on 1930 decreases with a credit. The cost itself was booked when the invoice arrived and must not be booked again.",
    accountLabels: [bank, lev, kund, fors25, inMoms],
  },
  "j-kund-betalar": {
    title: "A customer pays an invoice",
    prompt:
      "A customer pays 12,500 kr into the business account. The amount was recorded as an account receivable. Book the payment received.",
    explanation:
      "The business account increases with a debit. The receivable decreases with a credit. The revenue and the VAT were booked when the invoice was sent, not when the money arrives.",
    accountLabels: [bank, kund, lev, fors25, utMoms],
  },
  "j-kontor": {
    title: "Office supplies, without VAT in the example",
    prompt:
      "A simplified exercise: office supplies for 600 kr are paid directly from the business account. In the example the amount has no VAT, so that you only practise the account class. Real office supplies usually carry 25% VAT. That comes in the VAT lesson.",
    explanation:
      "6110 is in account class 6, other external expenses, and increases with a debit. The business account decreases with a credit. The example leaves out VAT on purpose.",
    accountLabels: [kontor, bank, lev, kund, inMoms],
  },
  "j-forsaljning": {
    title: "Sale on invoice, 25%",
    prompt:
      "A company invoices a service: 10,000 kr plus 25% VAT. The customer has not paid. Book the receivable, the sale and the output VAT.",
    explanation:
      "The customer is to pay 12,500 kr, so 1510 is debited with the gross amount. The revenue of 10,000 kr is credited to 3001. The VAT of 2,500 kr is a liability to the state and is credited to 2611. Debit and credit are both 12,500 kr.",
    accountLabels: [kund, fors25, utMoms, bank, inMoms, lev],
  },
  "j-inkop": {
    title: "IT service on invoice, 25%",
    prompt:
      "An invoice for IT services: 8,000 kr plus 25% VAT, not yet paid. Book the cost, the input VAT and the supplier liability.",
    explanation:
      "The cost excluding VAT is debited to 6540 IT services (IT-tjänster). Deductible input VAT is debited to 2641. The full amount to pay, 10,000 kr, is credited to 2440.",
    accountLabels: [it, inMoms, lev, bank, utMoms, fors25],
  },
  "j-momsfri": {
    title: "VAT-free payment received",
    prompt:
      "4,500 kr is paid into the business account for a domestic sale that is exempt from VAT. Use 3004. No VAT line.",
    explanation:
      "The bank increases with a debit and the VAT-free revenue increases with a credit on 3004. The example can be an exempt service, for example insurance, in a service company. A housing cooperative's annual fee (årsavgift) is normally also exempt from VAT, but which revenue account the cooperative uses is set out in its own chart of accounts. It may be an account in group 3910 instead of 3004.",
    accountLabels: [bank, forsFri, fors25, utMoms, kund],
  },
  "j-forut": {
    title: "Insurance that covers the whole year",
    prompt:
      "An insurance premium of 12,000 kr is paid from the business account in January and covers the whole year. Do not book it as a cost yet. Record it as a prepaid expense.",
    explanation:
      "1730 is an asset: the company has paid for cover it has not yet used. The cost is spread over the year in the next step. The premium in the example has no VAT, which fits with insurance services normally being exempt from VAT. The same account is used in a retailer, a service company and a cooperative.",
    accountLabels: [forut, bank, forsakring, lev, inMoms],
  },
  "j-manad": {
    title: "One month of the insurance",
    prompt:
      "One twelfth of the 12,000 kr premium has been used. Book the month's cost and reduce the prepaid item.",
    explanation:
      "12,000 / 12 = 1,000 kr becomes a cost on 6310. The asset 1730 decreases with a credit. The business account is not touched this month. The payment has already been made.",
    accountLabels: [forsakring, forut, bank, lev, upplupenRev],
  },
  "j-revision": {
    title: "Accrued audit fee",
    prompt:
      "The year-end accounts need an estimated audit fee of 15,000 kr. The invoice has not arrived. Book the cost excluding VAT against the dedicated accrual account. The VAT is included when the invoice arrives, if it is deductible.",
    explanation:
      "The cost belongs to the year that has passed, so 6420 is debited. The liability is an estimate and is credited to 2992 Estimated audit fee (Beräknat arvode för revision), not 2440, because there is no invoice yet.",
    accountLabels: [revision, upplupenRev, lev, bank, inMoms],
  },
  "j-kop-inv": {
    title: "Buying equipment",
    prompt:
      "Exempelboden AB, a fictional company that applies K2, buys shelving. The invoice is 75,000 kr including 25% VAT. The net 60,000 kr is the acquisition cost. Book the liability to the supplier, not the payment.",
    explanation:
      "The acquisition cost excluding VAT goes on 1220. The VAT, 15,000 kr, is input VAT on 2641 if the company has the right to deduct it. The whole invoice, 75,000 kr, is a liability on 2440 until it is paid.",
    accountLabels: [inv, inMoms, lev],
  },
  "j-avskriv": {
    title: "This year's depreciation on the equipment",
    prompt:
      "The same shelving is depreciated on a straight-line basis. The company has set the useful life at five years, which K2 allows for equipment. Book year 1: 12,000 kr. Do not touch the acquisition cost.",
    explanation:
      "The cost is 7832. The contra account is 1229, accumulated depreciation. 1220 stays at 60,000 kr. The book value is the difference, 48,000 kr after the first year.",
    accountLabels: [avskrInv, ackInv],
  },
  "j-lager": {
    title: "The inventory has been counted",
    prompt:
      "Opening inventory of goods for resale was 40,000 kr. The count shows 55,000 kr. The purchases for the year are already on 4010. Book only the change in inventory.",
    explanation:
      "Inventory has increased by 15,000 kr. 1460 is debited. 4960 is credited and reduces the year's cost, because part of the purchases is still in stock. Had the inventory decreased, the sides would have been the other way round.",
    accountLabels: [lager, lagerfor],
  },
  "j-moms-omfor": {
    title: "Transfer the VAT to the settlement account",
    prompt:
      "Output VAT on 2611 is 25,000 kr (credit). Input VAT on 2641 is 10,000 kr (debit). Book the transfer to 2650. Do not book the payment to the Swedish Tax Agency (Skatteverket).",
    explanation:
      "2611 and 2641 are cleared against 2650. What is left to pay is 15,000 kr as a credit on 2650. The payment itself often goes via 1630, the tax account, and is a later voucher.",
    accountLabels: [utMoms, inMoms, momsred],
  },
  "j-skatt": {
    title: "Estimated corporate tax",
    prompt:
      "Exempelboden AB, a fictional retailer, has taxable income of 100,000 kr. Corporate tax is 20.6 percent. Book the tax. This is a limited company (aktiebolag). A sole trader and a housing cooperative that is a private housing company do not book the tax this way.",
    explanation:
      "20.6 percent of 100,000 kr is 20,600 kr. The cost is 8910. The liability is 2512 until it is paid. A cooperative that is a private housing company (privatbostadsföretag) does not book tax on the member fees this way. A sole trader does not pay corporate tax. The owner is taxed on the surplus.",
    accountLabels: [skatt, skuld],
  },
  "j-fond": {
    title: "Transfer to the external maintenance fund",
    prompt:
      "The general meeting (föreningsstämma) of a fictional housing cooperative has decided to set aside 40,000 kr to the fund for external maintenance (fond för yttre underhåll), out of retained earnings. Book the transfer. It is not a cost.",
    explanation:
      "K3 says the reservation is a reclassification from unrestricted to restricted equity once the competent body has decided. 2091 decreases. 2088 increases. The maintenance itself is booked separately, as a cost or as a component, not as this line.",
    accountLabels: [balans, fond],
  },
  "j-komponent": {
    title: "Depreciation of a building",
    prompt:
      "A fictional property company, a limited company that applies K3, depreciates a component by 80,000 kr for the year. The same entry is used in a housing cooperative. Book the depreciation of the building. The acquisition cost on 1110 must stay as it is.",
    explanation:
      "The cost is 7821. Accumulated depreciation of buildings is 1119. In a fixed-asset register the amount is allocated to the components. The BAS account 1119 can be the common contra account even when the components are tracked separately.",
    accountLabels: [byggAv, byggAck],
  },
};

export const accountingQuestionsEn: Record<string, QuestionText> = {
  "q-deb-1": {
    prompt: "An asset increases. Which side is used?",
    choices: [
      { id: "a", text: "Debit" },
      { id: "b", text: "Credit" },
      { id: "c", text: "Both sides, with the same account and the same amount" },
      { id: "d", text: "Neither. Assets are only recorded in the annual report." },
    ],
    explanation:
      "Account class 1 increases with a debit and decreases with a credit. The business account is an asset. A payment received debits 1930.",
  },
  "q-deb-2": {
    prompt: "What must be true of every voucher (verifikation)?",
    choices: [
      { id: "a", text: "Total debits must equal total credits." },
      { id: "b", text: "There may only be debits." },
      { id: "c", text: "Credits may be at most half the debits." },
      { id: "d", text: "Every account must be used exactly once a year." },
    ],
    explanation:
      "Double-entry bookkeeping means every transaction is booked on at least two accounts and the sides cancel each other out. A difference is an error, not a rounding to leave in place.",
  },
  "q-deb-3": {
    prompt: "Revenue increases. Where is the increase booked?",
    choices: [
      { id: "a", text: "As a credit" },
      { id: "b", text: "As a debit" },
      { id: "c", text: "Always on 1930" },
      { id: "d", text: "On the same side as an increase in a cost" },
    ],
    explanation:
      "Revenue in account class 3 increases with a credit. Costs increase with a debit. That is why a sale credits 3001 and debits the bank or accounts receivable.",
  },
  "q-bas-1": {
    prompt: "Which account class contains assets?",
    choices: [
      { id: "a", text: "Class 1" },
      { id: "b", text: "Class 3" },
      { id: "c", text: "Classes 5–6" },
      { id: "d", text: "Class 8" },
    ],
    explanation:
      "The BAS chart of accounts (BAS-kontoplanen) has class 1 for assets and class 2 for equity and liabilities. Classes 3–8 are income statement accounts. BAS-kontogruppen describes this in the basic layout of the chart.",
  },
  "q-bas-2": {
    prompt: "What do the first two digits of a four-digit account mean?",
    choices: [
      { id: "a", text: "The account group, for example 19 for cash and bank." },
      { id: "b", text: "The VAT rate." },
      { id: "c", text: "The voucher number." },
      { id: "d", text: "The financial year." },
    ],
    explanation:
      "The first digit is the account class and the first two are the account group. 1930 is in group 19. 2440 is in group 24.",
  },
  "q-bas-3": {
    prompt: "Which account is accounts payable in BAS 2026?",
    choices: [
      { id: "a", text: "2440" },
      { id: "b", text: "1510" },
      { id: "c", text: "1930" },
      { id: "d", text: "3001" },
    ],
    explanation:
      "2440 is accounts payable (leverantörsskulder). 1510 is accounts receivable, 1930 is the business account and 3001 is domestic sales with 25% VAT.",
  },
  "q-ver-1": {
    prompt: "What is a voucher (verifikation) under the Bookkeeping Act (bokföringslagen)?",
    choices: [
      { id: "a", text: "The documentation that shows a transaction or another accounting entry." },
      { id: "b", text: "The annual report itself." },
      { id: "c", text: "An optional memo that may have no amount." },
      { id: "d", text: "Only the bank statement, never the invoice." },
    ],
    explanation:
      "Chapter 5, section 6 of the Bookkeeping Act (5 kap. 6 § bokföringslagen) requires a voucher for every transaction. It can be an invoice received or a document the business compiles itself.",
  },
  "q-ver-2": {
    prompt: "What information must a voucher contain?",
    choices: [
      {
        id: "a",
        text: "When it was compiled, when the transaction took place, what it concerns, the amount, the counterparty and a voucher number or other identifier.",
      },
      { id: "b", text: "Only the amount." },
      { id: "c", text: "The board's signature on every supplier invoice." },
      { id: "d", text: "The customer's personal identity number (personnummer), even when the counterparty is a company." },
    ],
    explanation:
      "This follows from chapter 5, section 7 of the Bookkeeping Act (5 kap. 7 § bokföringslagen). It must be possible to identify the counterparty. A personal identity number is not a general requirement on every invoice.",
  },
  "q-ver-3": {
    prompt: "May several similar transactions share one voucher?",
    choices: [
      { id: "a", text: "Yes. The law allows one shared voucher for several similar transactions." },
      { id: "b", text: "No. Every krona must have its own piece of paper." },
      { id: "c", text: "Only if the amount is under 100 kr." },
      { id: "d", text: "Only for a sole trader, never in a cooperative." },
    ],
    explanation:
      "Chapter 5, section 6 of the Bookkeeping Act (5 kap. 6 § bokföringslagen) allows a shared voucher for several similar transactions. It must still be possible to follow the link between the documentation and the books.",
  },
  "q-moms-1": {
    prompt: "Which VAT (moms) rates exist in Sweden in 2026?",
    choices: [
      { id: "a", text: "25%, 12% and 6%, plus things that are exempt from VAT." },
      { id: "b", text: "Only 25%." },
      { id: "c", text: "20%, 10% and 5%." },
      { id: "d", text: "25% on everything except salaries, which have 12%." },
    ],
    explanation:
      "The standard rate is 25%. 12% and 6% are reduced rates. Some transactions, for example insurance services and letting a dwelling, are exempt. Source: the Swedish Tax Agency (Skatteverket).",
  },
  "q-moms-2": {
    prompt: "A price is 12,500 kr including 25% VAT. How much is the VAT?",
    choices: [
      { id: "a", text: "2,500 kr. The VAT is 20% of the price including VAT." },
      { id: "b", text: "3,125 kr, that is 25% of 12,500 kr." },
      { id: "c", text: "12,500 kr." },
      { id: "d", text: "750 kr, that is 6%." },
    ],
    explanation:
      "25% is calculated on the net amount. In a price including 25% VAT, the VAT share is 20%. 12,500 × 0.20 = 2,500, and the net amount is 10,000. The Swedish Tax Agency (Skatteverket) gives exactly those shares: 20% of the price at 25% VAT.",
  },
  "q-moms-3": {
    prompt: "How is output VAT on a domestic sale with 25% VAT booked, according to BAS 2026?",
    choices: [
      { id: "a", text: "As a credit on 2611, together with the revenue on 3001 and the receivable or bank as a debit." },
      { id: "b", text: "As a debit on 2641 and a credit on 1930, with no revenue." },
      { id: "c", text: "Only as a note outside the voucher." },
      { id: "d", text: "On 1510, because VAT is an account receivable." },
    ],
    explanation:
      "2611 is output VAT on domestic sales, 25%. 2641 is input VAT. 2650 is the settlement account used when the VAT is to be reported.",
  },
  "q-per-1": {
    prompt: "What is a prepaid expense?",
    choices: [
      { id: "a", text: "Something you have paid for but not yet used. It sits as an asset until it is expensed." },
      { id: "b", text: "Revenue that is never to be booked." },
      { id: "c", text: "A supplier liability that has already been paid." },
      { id: "d", text: "VAT to be paid next month." },
    ],
    explanation:
      "A premium that covers the whole year is an example. 1730 is debited when it is paid. Each month a part is moved to 6310.",
  },
  "q-per-2": {
    prompt: "The audit relates to this year, but the invoice arrives in January. What do you do at year-end?",
    choices: [
      { id: "a", text: "Book an accrued expense so that this year's result carries the cost." },
      { id: "b", text: "Wait, and let the whole cost fall on next year, whatever it relates to." },
      { id: "c", text: "Book it as revenue." },
      { id: "d", text: "Put it on 1930 as both a debit and a credit with the same amount." },
    ],
    explanation:
      "The cost belongs to the year the work relates to. 6420 is debited and 2992 Estimated audit fee (Beräknat arvode för revision) is credited until the invoice arrives.",
  },
  "q-per-3": {
    prompt: "A customer paid January's service fee already in December. Where does the amount belong in December?",
    choices: [
      { id: "a", text: "As deferred income, a liability, until January comes." },
      { id: "b", text: "As the whole year's revenue in December." },
      { id: "c", text: "As an asset in class 1 with no contra account." },
      { id: "d", text: "It should not be booked until the board says so in March." },
    ],
    explanation:
      "The money has arrived, but the revenue relates to January. The BAS group is 2970 Deferred income (Förutbetalda intäkter). A service company can use the group account. 2972 Prepaid membership fees (Förutbetalda medlemsavgifter) is the subaccount when it is a housing cooperative's fee. The liability is reduced when the period arrives.",
  },
  "q-res-1": {
    prompt: "What is the accounts receivable ledger (kundreskontra)?",
    choices: [
      { id: "a", text: "A breakdown of accounts receivable per customer. The total must match 1510." },
      { id: "b", text: "The list of employees." },
      { id: "c", text: "The bank statement." },
      { id: "d", text: "A pivot table that replaces the vouchers." },
    ],
    explanation:
      "The subsidiary ledger (reskontra) is the detail behind the general ledger. 1510 must equal the total of open customer invoices. The accounts payable ledger is reconciled against 2440 in the same way.",
  },
  "q-res-2": {
    prompt:
      "The accounts receivable ledger shows 10,000 + 25,000 + 5,000 kr. Account 1510 shows 40,000 kr. Does the reconciliation agree?",
    choices: [
      { id: "a", text: "Yes. Both are 40,000 kr." },
      { id: "b", text: "No. The difference is 40,000 kr." },
      { id: "c", text: "Yes, if at least one invoice has been paid." },
      { id: "d", text: "It cannot be reconciled without the VAT return." },
    ],
    explanation:
      "10,000 + 25,000 + 5,000 = 40,000. When the totals are equal there is no difference to explain. If the general ledger showed 42,000 kr, the difference would be 2,000 kr and it must be found before the year-end close.",
  },
  "q-res-3": {
    prompt: "What is compared in a bank reconciliation?",
    choices: [
      { id: "a", text: "The bank statement with the books for the business account, often 1930." },
      { id: "b", text: "The salaries with the VAT return." },
      { id: "c", text: "Only the accounts that end in 0." },
      { id: "d", text: "The profit for the year with the share capital." },
    ],
    explanation:
      "Every item on the bank statement must be traceable in the books, and the other way round. Outstanding payments explain a temporary difference. An unexplained difference is an error.",
  },
  "q-bok-1": {
    prompt: "How does a limited company close its financial year, compared with a small sole trader?",
    choices: [
      { id: "a", text: "The limited company prepares an annual report (årsredovisning). A small sole trader below the Bookkeeping Act's turnover threshold may use simplified annual accounts (förenklat årsbokslut). An economic association, for example a housing cooperative, also prepares an annual report." },
      { id: "b", text: "Everyone, including the large limited company, uses simplified annual accounts." },
      { id: "c", text: "The limited company does not need to close the books if turnover is unchanged." },
      { id: "d", text: "Only with a VAT return." },
    ],
    explanation:
      "Limited companies and economic associations close with an annual report. Simplified annual accounts are an exception for a small sole trader below the threshold in the Bookkeeping Act. The threshold has long been 3 million kronor. Check the amount for the year you are closing.",
  },
  "q-bok-2": {
    prompt: "Which framework must a housing cooperative use for financial years beginning after 31 December 2025, and what may a smaller limited company choose?",
    choices: [
      { id: "a", text: "The cooperative must use K3, BFNAR 2012:1. A smaller unlisted limited company may often choose K2 or K3. BAS is the chart of accounts, not the framework." },
      { id: "b", text: "K2 for the cooperative, even if the year begins in 2026." },
      { id: "c", text: "No K framework. BAS is enough as a framework." },
      { id: "d", text: "Only the statutes, not the Annual Accounts Act (årsredovisningslagen)." },
    ],
    explanation:
      "The Swedish Accounting Standards Board (Bokföringsnämnden) states that every housing cooperative must prepare its annual report under K3 for financial years beginning after 31 December 2025. A smaller unlisted limited company may often choose K2, BFNAR 2016:10, or K3. BAS is the chart of accounts, not the framework.",
  },
  "q-bok-3": {
    prompt:
      "How long must the accounting records be kept, according to the Swedish Accounting Standards Board's summary of the law?",
    choices: [
      { id: "a", text: "For seven years." },
      { id: "b", text: "Until the next annual general meeting." },
      { id: "c", text: "For one year." },
      { id: "d", text: "Until the invoice has been paid." },
    ],
    explanation:
      "The Swedish Accounting Standards Board (Bokföringsnämnden) summarises the requirement like this: the accounting records must be archived in good order in Sweden for seven years. That also applies to digital vouchers.",
  },
  "q-avsk-1": {
    prompt: "Where is this year's depreciation on equipment booked in BAS 2026, and where is the contra account?",
    choices: [
      { id: "a", text: "Debit 7832 and credit 1229. The acquisition cost on 1220 is not touched." },
      { id: "b", text: "Debit 1220 and credit 1930, so that the shelving disappears from the balance sheet at once." },
      { id: "c", text: "Debit 7832 and credit 1220, so that the acquisition cost decreases." },
      { id: "d", text: "Only in a note, never in the general ledger." },
    ],
    explanation:
      "7832 is depreciation of equipment, tools and installations (avskrivningar på inventarier, verktyg och installationer). 1229 is the accumulated depreciation. The book value is 1220 minus 1229.",
  },
  "q-avsk-2": {
    prompt:
      "Exempelboden applies K2 and sets the useful life of the shelving at five years. What applies to a housing cooperative in 2026?",
    choices: [
      {
        id: "a",
        text: "The cooperative applies K3 for financial years beginning after 31 December 2025. The five-year rule in K2 is not the cooperative's rule. The useful life is assessed per asset or component.",
      },
      { id: "b", text: "Every cooperative must use exactly five years, because BAS requires it." },
      { id: "c", text: "Cooperatives do not depreciate buildings." },
      { id: "d", text: "K2 and K3 have the same rules for components." },
    ],
    explanation:
      "A housing cooperative must not use K2 for such a year. K3 requires the building to be divided into components. Five years can be a judgement for an item of equipment, but it is not an automatic template for the cooperative.",
  },
  "q-avsk-3": {
    prompt: "Inventory increases from 40,000 kr to 55,000 kr. The purchases have already been expensed. Which voucher is right?",
    choices: [
      { id: "a", text: "Debit 1460 and credit 4960 with 15,000 kr." },
      { id: "b", text: "Debit 4960 and credit 1460 with 15,000 kr." },
      { id: "c", text: "Debit 4010 and credit 1930 with 55,000 kr." },
      { id: "d", text: "No voucher. Inventory is only counted in the tax return." },
    ],
    explanation:
      "The increase is an asset. 4960 as a credit reduces the year's cost. A decrease in inventory would have debited 4960 and credited 1460.",
  },
  "q-avsk-4": {
    prompt: "What does the lower of cost and net realisable value principle (lägsta värdets princip) mean for inventory, in brief?",
    choices: [
      {
        id: "a",
        text: "Inventory is stated at the lower of acquisition cost and net realisable value. The exercise only books the change in quantity.",
      },
      { id: "b", text: "Inventory is always stated at the selling price." },
      { id: "c", text: "Inventory may not appear in the balance sheet if it is goods for resale." },
      { id: "d", text: "A housing cooperative must have an inventory of goods for resale." },
    ],
    explanation:
      "The Annual Accounts Act (årsredovisningslagen) has the lower of cost and net realisable value principle for current assets. The Exempelboden example is a fictional limited company. An ordinary housing cooperative rarely has a stock of goods.",
  },
  "q-momdek-1": {
    prompt: "Output VAT of 25,000 kr and input VAT of 10,000 kr are transferred to 2650. What does 2650 show after the voucher?",
    choices: [
      { id: "a", text: "A credit of 15,000 kr, that is VAT to pay." },
      { id: "b", text: "A debit of 35,000 kr." },
      { id: "c", text: "Zero, because the VAT is already paid when it is booked on 2611." },
      { id: "d", text: "The whole turnover." },
    ],
    explanation:
      "2650 is the settlement account. The difference between output and input VAT is collected there. The payment is a later step.",
  },
  "q-momdek-2": {
    prompt: "Which accounts go with 12% and 6% output VAT respectively in BAS 2026?",
    choices: [
      { id: "a", text: "12% on 2621, often with revenue on 3002. 6% on 2631, often with revenue on 3003." },
      { id: "b", text: "Both on 2611. The rate only shows in the return." },
      { id: "c", text: "6% on 2621 and 12% on 1930." },
      { id: "d", text: "Output VAT is booked on 2641 whatever the rate." },
    ],
    explanation:
      "2611 is 25%, 2621 is 12% and 2631 is 6%. The revenue accounts 3001, 3002 and 3003 follow the same rates. 2641 is input VAT.",
  },
  "q-momdek-3": {
    prompt: "How should VAT on food and on restaurant services be handled from 1 April 2026?",
    choices: [
      {
        id: "a",
        text: "Food is 6%. Restaurant and catering services are 12%. Takeaway food without sufficient supporting services is food.",
      },
      { id: "b", text: "All food is 12%, including takeaway." },
      { id: "c", text: "All food is 6%, even when it is served at the table." },
      { id: "d", text: "Food became exempt from VAT on 1 April 2026." },
    ],
    explanation:
      "The Swedish Tax Agency (Skatteverket): from 1 April 2026 VAT on food is 6 percent. Restaurant services remain at 12 percent. The assessment is based on what the customer actually receives.",
  },
  "q-rr-1": {
    prompt: "Where does depreciation appear in an income statement classified by nature of expense?",
    choices: [
      { id: "a", text: "Among the operating expenses. It reduces the operating profit. It is not an appropriation." },
      { id: "b", text: "Among the revenue, with a minus sign in the text but plus in the account." },
      { id: "c", text: "Only in the balance sheet, never in the result." },
      { id: "d", text: "As a reduction of the share capital." },
    ],
    explanation:
      "7832 and 7821 are costs in class 7. Appropriations (bokslutsdispositioner), for example a tax allocation reserve (periodiseringsfond) in a limited company, are in group 88 and are something else.",
  },
  "q-rr-2": {
    prompt: "Exempelboden has a profit before tax of 100,000 kr and tax of 20,600 kr. What is the profit for the year?",
    choices: [
      { id: "a", text: "79,400 kr." },
      { id: "b", text: "100,000 kr. The tax is only booked in the balance sheet." },
      { id: "c", text: "120,600 kr." },
      { id: "d", text: "20,600 kr." },
    ],
    explanation:
      "The profit for the year is after tax. 100,000 minus 20,600 is 79,400. The liability of 20,600 kr stays on 2512 until it is paid.",
  },
  "q-rr-3": {
    prompt: "A balance sheet balances when which condition is met?",
    choices: [
      { id: "a", text: "Assets equal equity plus liabilities." },
      { id: "b", text: "Revenue equals costs." },
      { id: "c", text: "1930 equals 2099." },
      { id: "d", text: "VAT is zero." },
    ],
    explanation:
      "That is the balance sheet equation. The income statement can show a profit without assets being equal to revenue. The profit for the year is part of equity.",
  },
  "q-rr-4": {
    prompt: "Why does the exercise book corporate tax in a limited company and not in the housing cooperative?",
    choices: [
      {
        id: "a",
        text: "The limited company's tax is 20.6 percent of taxable income. A cooperative that is a private housing company (privatbostadsföretag) has limited tax liability (inskränkt skattskyldig), and that assessment is a separate question.",
      },
      { id: "b", text: "Housing cooperatives always pay 20.6 percent on the annual fees." },
      { id: "c", text: "Limited companies pay no tax." },
      { id: "d", text: "2512 may only be used by cooperatives." },
    ],
    explanation:
      "The Swedish Tax Agency (Skatteverket) gives 20.6 percent for legal entities. A private housing company, in everyday speech often called a genuine cooperative (äkta förening), is not taxed in the same way. K3 requires the administration report (förvaltningsberättelse) to state whether the cooperative is a private housing company.",
  },
  "q-kassa-1": {
    prompt: "Broadly, what parts does a cash flow statement have?",
    choices: [
      {
        id: "a",
        text: "Operating activities, investing activities and financing activities. The total is the change in cash and cash equivalents.",
      },
      { id: "b", text: "Only the income statement, copied line by line." },
      { id: "c", text: "Only the profit for the year." },
      { id: "d", text: "The boxes on the VAT return." },
    ],
    explanation:
      "The three parts separate operations from purchases of assets and from borrowing and repayments. A larger company and a housing cooperative must include the statement in the annual report, under chapter 2, section 1 of the Annual Accounts Act (2 kap. 1 § årsredovisningslagen). A small company on K2 does not always have that requirement.",
  },
  "q-kassa-2": {
    prompt:
      "The profit for the year is 50,000 kr, depreciation 12,000 kr, accounts receivable increase by 8,000 kr and accounts payable increase by 3,000 kr. Tax has already been paid. What is the cash flow from operating activities in the example?",
    choices: [
      { id: "a", text: "57,000 kr. 50,000 + 12,000 − 8,000 + 3,000." },
      { id: "b", text: "50,000 kr. The depreciation has already been paid." },
      { id: "c", text: "73,000 kr. Every item is added." },
      { id: "d", text: "27,000 kr. The depreciation is deducted a second time." },
    ],
    explanation:
      "Depreciation has reduced the result but not the cash, so it is added back. Increased receivables have not come in. Increased payables are costs that have not been paid yet.",
  },
  "q-kassa-3": {
    prompt:
      "The quick ratio (kassalikviditet) in this analysis measure is (current assets minus inventory) divided by current liabilities. Current assets 80,000, inventory 20,000, current liabilities 30,000. What is the figure?",
    choices: [
      { id: "a", text: "2.0." },
      { id: "b", text: "0.5." },
      { id: "c", text: "4.0." },
      { id: "d", text: "60,000 kr, that is an amount and not a ratio." },
    ],
    explanation:
      "(80,000 − 20,000) / 30,000 = 2. If you include inventory in the numerator you are calculating a different ratio, often called the current ratio (balanslikviditet). Say which measure you are using.",
  },
  "q-kassa-4": {
    prompt:
      "The equity ratio (soliditet) in this analysis measure is equity divided by total capital. Equity is 120,000 kr and total capital 200,000 kr. What is the equity ratio?",
    choices: [
      { id: "a", text: "60 percent." },
      { id: "b", text: "120 percent." },
      { id: "c", text: "40 percent." },
      { id: "d", text: "200,000 kr." },
    ],
    explanation:
      "120,000 / 200,000 = 0.60. It is an analysis measure for any company. It does not replace the key ratios (nyckeltal) that the Annual Accounts Act lists for a housing cooperative.",
  },
  "q-brf-1": {
    prompt: "How is a transfer to the fund for external maintenance (fond för yttre underhåll) reported under K3 chapter 38?",
    choices: [
      {
        id: "a",
        text: "As a reclassification from unrestricted to restricted equity, once the competent body has decided. Not as a cost that replaces depreciation.",
      },
      { id: "b", text: "Always as debit 5170 and credit 2440." },
      { id: "c", text: "As a liability on 2892, the same account as the internal fund." },
      { id: "d", text: "On 2087, the restricted share-premium reserve (bunden överkursfond)." },
    ],
    explanation:
      "2088 Fund for external maintenance (Fond för yttre underhåll) is restricted equity. 2892 is the internal maintenance fund (inre reparationsfond) and is a liability to the member. 2087 is not the maintenance fund. The size is set by the statutes, not by a figure in BAS.",
  },
  "q-brf-2": {
    prompt:
      "Annual fees 800,000 kr, area let as tenant-owned apartments (bostadsrätt) 1,000 sq m, interest-bearing debt 8,000,000 kr. What is the interest sensitivity under K3?",
    choices: [
      {
        id: "a",
        text: "8. The debt divided by the annual fees. The figure describes by how many percent the fees might need to rise if the interest rate goes up by one percentage point.",
      },
      { id: "b", text: "800 kr per sq m. That is the annual fee per sq m, not the interest sensitivity." },
      { id: "c", text: "10 percent, because the debt is divided by the area." },
      { id: "d", text: "Interest sensitivity does not exist for housing cooperatives." },
    ],
    explanation:
      "K3: interest-bearing debt at the balance sheet date is divided by revenue from annual fees. 8,000,000 / 800,000 = 8. The annual fee per sq m is 800 kr and is a different key ratio.",
  },
  "q-brf-3": {
    prompt: "What must be added to the profit for the year when savings per square metre are calculated, under K3?",
    choices: [
      {
        id: "a",
        text: "The year's depreciation, the year's disposals (utrangeringar) and the year's cost of planned maintenance. Significant items outside normal operations are also adjusted.",
      },
      { id: "b", text: "Only the cash on 1930." },
      { id: "c", text: "The members' contributions." },
      { id: "d", text: "The whole turnover, with no deductions." },
    ],
    explanation:
      "The adjusted result is then divided by the area of tenant-owned and rental apartments together. The annual fee per square metre, on the other hand, uses only the area let as tenant-owned apartments.",
  },
  "q-brf-4": {
    prompt: "Which control is a normal approval (attest), and what is it not?",
    choices: [
      {
        id: "a",
        text: "Two people approve a payment according to the company's or the cooperative's instruction. It is not a requirement tied to a particular amount in the Bookkeeping Act. The law requires that the transaction can be traced and that the voucher has its required information.",
      },
      { id: "b", text: "The auditor books the invoice." },
      { id: "c", text: "Using 3740 Rounding differences (Öres- och kronutjämning) for a difference of 10,000 kr." },
      { id: "d", text: "The same person both enters the invoice and pays it alone, because it is quicker." },
    ],
    explanation:
      "The approval instruction (attestinstruktion) is the company's or the cooperative's own control. 3740 is for rounding to the krona, not for hiding a reconciliation difference. Someone who can both register and pay without a counter-check is a weak link.",
  },
};

export const accountingLessonsEn: Record<string, LessonText> = {
  "red-debet": {
    title: "Debit, credit and equal amounts",
    lede: "Every transaction is booked on at least two accounts, and the two sides must be equal.",
    blocks: [
      {
        t: "p",
        text: "Debit (debet) is the left side and credit (kredit) is the right. It is not the same as plus and minus in everyday language. An account increases on one side and decreases on the other.",
      },
      {
        t: "ul",
        items: [
          "Assets, class 1, increase with a debit and decrease with a credit.",
          "Equity and liabilities, class 2, increase with a credit and decrease with a debit.",
          "Revenue increases with a credit.",
          "Costs increase with a debit.",
        ],
      },
      {
        t: "p",
        text: "If Exempelboden AB, a fictional retailer, pays a supplier from the bank, two things decrease: the debt and the money. The debt decreases with a debit. The bank account decreases with a credit. The total on both sides is the same, for example 8,000 kr. The same sides apply in a service company, a manufacturer and a sole trader, and also in a housing cooperative (bostadsrättsförening).",
      },
      {
        t: "note",
        text: "If debit and credit are not equal, the voucher (verifikation) is not finished. Do not park the difference on a suspense account without knowing what it is.",
      },
    ],
  },
  "red-bas": {
    title: "The BAS chart of accounts",
    lede: "BAS is the standard Swedish chart of accounts (BAS-kontoplanen). The first digit tells you what kind of account it is.",
    blocks: [
      {
        t: "p",
        text: "BAS-kontogruppen divides the chart of accounts into eight classes. Class 1 is assets. Class 2 is equity (eget kapital) and liabilities. Class 3 is revenue. Class 4 is costs of goods, materials and some purchased services. Classes 5 and 6 are other external expenses. Class 7 is staff costs, depreciation and similar items. Class 8 is financial items, tax and the profit or loss for the year. Classes 0 and 9 are used outside the formal chart, for supplementary information and internal accounting respectively.",
      },
      {
        t: "table",
        caption: "Accounts that recur in the exercises. The names follow BAS 2026.",
        headers: ["Account", "Name"],
        rows: [
          ["1510", "Accounts receivable (Kundfordringar)"],
          ["1630", "Settlement of taxes and charges, the tax account (Avräkning för skatter och avgifter, skattekonto)"],
          ["1930", "Business account (Företagskonto)"],
          ["2440", "Accounts payable (Leverantörsskulder)"],
          ["2611", "Output VAT, 25%, domestic sales (Utgående moms, 25 %, försäljning inom Sverige)"],
          ["2641", "Deductible input VAT (Debiterad ingående moms)"],
          ["3001", "Domestic sales, 25% VAT (Försäljning inom Sverige, 25 % moms)"],
          ["3004", "Domestic sales, exempt from VAT (Försäljning inom Sverige, momsfri)"],
          ["6110", "Office supplies (Kontorsmateriel)"],
        ],
      },
      {
        t: "p",
        text: "An account has four digits. 1930: the class is 1, the group is 19. If the number ends in 00, it is a group account. A company or cooperative chooses how detailed its chart should be, but keeps to the structure so that reports can be compared.",
      },
      {
        t: "p",
        text: "The classes are the same for a limited company (aktiebolag), a sole trader (enskild firma) and an association. Equity looks different. A limited company has share capital on 2081 and retained earnings on 2091. A sole trader has no share capital. The owner's deposits and withdrawals sit in group 2010. The subaccounts are often called 2013 and 2018, but follow the company's chart and BAS for the year, because the names can differ. A housing cooperative (bostadsrättsförening) has member contributions on 2083, not share capital on 2081.",
      },
      {
        t: "note",
        text: "How a maintenance fund is reported depends on the statutes and on K3, especially chapter 38. It is the cooperative's item, not an ordinary limited company's. 2087 is the restricted share-premium reserve (bunden överkursfond), not the maintenance fund. Do not guess the account. Read the company's or the cooperative's chart of accounts.",
      },
    ],
  },
  "red-ver": {
    title: "Vouchers",
    lede: "No entry without supporting documentation that can be traced.",
    blocks: [
      {
        t: "p",
        text: "The Bookkeeping Act (bokföringslagen) requires a voucher (verifikation) for every transaction. If the business has received the information, for example a supplier invoice or a file from the bank, that must be used as the voucher. If nothing has been received, the business may compile the voucher itself. This is needed for year-end entries, among other things.",
      },
      {
        t: "p",
        text: "Under chapter 5, section 7 (5 kap. 7 §), the voucher must state when it was compiled, when the transaction took place, what it concerns, the amount and the counterparty. It must have a voucher number or another identifier, and the link to the booked entry must be visible. Where applicable, it must also show which documents it is based on and where they are kept.",
      },
      {
        t: "ul",
        items: [
          "Several similar transactions may be documented in one shared voucher.",
          "In practice the number series is unbroken, often per year. The law requires an identifier, not a particular numbering system.",
          "The information must be durable. It must not be possible to delete it so that the documentation becomes unreadable.",
        ],
      },
      {
        t: "note",
        text: "An email saying \"book 10,000 somewhere\" is not a voucher. It does not say what the transaction concerns, and it often lacks the counterparty and the supporting documents.",
      },
    ],
  },
  "red-moms": {
    title: "VAT: 25, 12 and 6 percent",
    lede: "In a taxable transaction, VAT (moms) is not a cost. It is a liability to the state or a claim on it.",
    blocks: [
      {
        t: "p",
        text: "The standard rate is 25%. It applies to most goods and services. 12% applies to restaurant and catering services, room letting and certain repairs, among other things. 6% applies to books, newspapers and passenger transport, among other things. From 1 April 2026 VAT on food is 6%. Until then it was normally 12%. Restaurant services remain at 12%. These are the rates of the Swedish Tax Agency (Skatteverket).",
      },
      {
        t: "p",
        text: "Adding VAT to a net amount: 10,000 × 0.25 = 2,500. To pay: 12,500. Working backwards from a price including VAT, the VAT share is 20% at 25% VAT, about 10.71% at 12% and about 5.66% at 6%. 12,500 × 0.20 = 2,500. Taking 25% of the gross amount gives too much VAT.",
      },
      { t: "h", text: "How it is booked" },
      {
        t: "ul",
        items: [
          "Output VAT at 25% on domestic sales: credit 2611. The revenue on 3001 is net.",
          "Input VAT: debit 2641, if it is deductible. The cost is booked net.",
          "2650 is the VAT settlement account.",
          "Payment from the bank to the tax account: debit 1630, credit 1930.",
        ],
      },
      {
        t: "p",
        text: "A retailer books domestic sales of goods on 3001 when the rate is 25 percent, and on 3003 when the goods are food at 6 percent from 1 April 2026. A service company books IT services at 25 percent and a restaurant service at 12 percent. A manufacturer normally books sales of its goods at 25 percent. Insurance is exempt. Input VAT is deductible when the purchase belongs to the taxable business. That judgement is not automatic for every receipt.",
      },
      {
        t: "p",
        text: "A housing cooperative (bostadsrättsförening) is a special case, not the template for companies. The monthly fee for a dwelling is exempt, and the cooperative normally does not deduct VAT that belongs to that provision. Electricity, gas, water and heating by actual consumption must however carry VAT. If the cooperative lets commercial premises for permanent taxable business, voluntary taxation may apply. The Swedish Tax Agency (Skatteverket) describes the conditions.",
      },
      {
        t: "note",
        text: "The Swedish Tax Agency considers that letting a parking space is in most cases subject to VAT at 25%. The agency has said it will start applying the changed view on its own initiative from 1 April 2027. There are exceptions if the space is subordinate to the dwelling. Read the agency's position statement (ställningstagande) before you change the fee. This lesson does not grade that borderline case.",
      },
    ],
  },
  "red-period": {
    title: "Accruals",
    lede: "Accrual (periodisering) puts costs and revenue in the period they belong to, not just the month the money moves.",
    blocks: [
      {
        t: "p",
        text: "If a company pays an annual premium in January, it has bought cover that lasts twelve months. The whole amount is not January's cost. Exempelboden AB, the retailer, and a service company make the same accrual. And a fee for work in December is December's cost even if the invoice arrives in January. A housing cooperative (bostadsrättsförening) accrues in the same way.",
      },
      {
        t: "table",
        headers: ["Situation", "Type", "Example in BAS"],
        rows: [
          ["Paid, not yet used", "Asset", "1730 Prepaid insurance premiums (Förutbetalda försäkringspremier)"],
          ["Used, invoice missing", "Liability", "2992 Estimated audit fee (Beräknat arvode för revision)"],
          ["Revenue paid in advance", "Liability", "2970 Prepaid revenue (Förutbetalda intäkter). 2972 is the subaccount for membership fees."],
          [
            "Revenue earned, not invoiced",
            "Receivable",
            "1790 Other prepaid expenses and accrued income (Övriga förutbetalda kostnader och upplupna intäkter)",
          ],
        ],
      },
      {
        t: "p",
        text: "The 12,000 kr premium is debited to 1730 and credited to 1930. Each month 6310 is debited with 1,000 kr and 1730 is credited with 1,000 kr. After twelve months the asset is zero and the cost has been spread.",
      },
      {
        t: "note",
        text: "Accrual is not a way to move a result to a year where it looks better. The entry must be explainable: what it relates to, how the amount was calculated and when it is released.",
      },
    ],
  },
  "red-reskontra": {
    title: "Subsidiary ledgers and reconciliation",
    lede: "The general ledger shows the total. The subsidiary ledger (reskontra) shows which items make up the total.",
    blocks: [
      {
        t: "p",
        text: "The accounts receivable ledger (kundreskontra) lists open customer invoices. Its total must equal 1510 Accounts receivable (Kundfordringar). A retailer such as Exempelboden AB has many such invoices. A service company has fewer, but the same reconciliation. The accounts payable ledger (leverantörsreskontra) lists what the company has to pay, materials in a manufacturer just as much as rent in a service company. Its total must equal 2440. If they do not match, an item has been booked wrongly, a payment has been matched to the wrong invoice, or an entry has been made directly on the general ledger account without the subsidiary ledger being updated.",
      },
      {
        t: "p",
        text: "A bank reconciliation compares the bank statement with 1930. Tick off what appears in both places. What remains are outstanding items: a payment the bank has not yet processed, or an item in the books that does not appear at the bank. The latter must be explained, not just left.",
      },
      {
        t: "p",
        text: "A VAT reconciliation compares 2611, 2641 and 2650 with the VAT return. The settlement account 2650 collects what is to be paid or refunded. The payment to the tax account is booked against 1630, not by deleting the VAT liability without a trace.",
      },
      { t: "h", text: "Payroll and employer contributions" },
      {
        t: "p",
        text: "A service company often books salaries to staff on 7210. A manufacturer books collective employees on 7010. The example is a service company with a gross salary of 30,000 kr. The preliminary tax is set at 9,000 kr only so that the entry balances. The real tax comes from the Swedish Tax Agency's table, or from a decision on an adjustment (jämkning), and it is not 30 percent for everyone. Net pay is then 21,000 kr. The general employer contribution (arbetsgivaravgift) has for several years been 31.42 percent of cash gross salary. 30,000 × 0.3142 = 9,426 kr. There are reductions for young and older employees, and the age limits move. Use the Tax Agency's rate for the person and the year. The example uses the full rate to show the accounts, not to say that every employee has it.",
      },
      {
        t: "table",
        caption: "Two entries in the example. The account names are the usual ones in BAS. Follow the company's own chart if it has split the accounts.",
        headers: ["Entry", "Debit", "Credit"],
        rows: [
          ["Salary", "7210 with 30,000", "2710 Employee tax (Personalskatt) 9,000 and 1930 with 21,000"],
          ["Employer contribution", "7510 Statutory social contributions 9,426", "2731 Settlement of statutory social contributions 9,426"],
        ],
      },
      {
        t: "p",
        text: "When the tax and the contributions are paid, 2710 and 2731 are reconciled to the employer declaration (arbetsgivardeklaration). The payment often goes via 1630, the same tax account as VAT, and then against 1930 when the money leaves the bank. The declaration is normally filed every month. Accrued holiday pay and the employer contribution on that liability are recorded at the close as a liability, often in groups 2920 and 2940. The amount follows the Annual Leave Act and the agreements, not a percentage in this lesson. A sole trader has no employer contribution on the owner's own surplus. That is self-employment contributions (egenavgifter), and they are not calculated here.",
      },
      {
        t: "note",
        text: "Reconciliation is a check that two independent records show the same thing. A green tick without having seen both documents is not a reconciliation. That applies to the bank, the subledger, VAT and payroll tax.",
      },
    ],
  },
  "red-avskriv": {
    title: "Depreciation and inventory",
    lede: "An asset is used up over time. Inventory is counted and compared with what has already been expensed.",
    blocks: [
      {
        t: "p",
        text: "Exempelboden AB is a fictional limited company that sells goods. It buys shelving for 75,000 kr including 25 percent VAT. The net amount of 60,000 kr is the acquisition cost and goes on 1220 Equipment, tools and installations (Inventarier, verktyg och installationer). The VAT of 15,000 kr goes on 2641 if the company has the right to deduct it. The full 75,000 kr is a liability on 2440 until the invoice is paid. A service company depreciates computers and fittings the same way. A manufacturer does it with machines. A housing cooperative is not the template here.",
      },
      { t: "h", text: "Planned depreciation" },
      {
        t: "p",
        text: "Straight-line depreciation (avskrivning) spreads the acquisition cost in equal amounts per year over the useful life. Five years gives 12,000 kr a year. Debit 7832 Depreciation of equipment, tools and installations (Avskrivningar på inventarier, verktyg och installationer). Credit 1229 Accumulated depreciation of equipment, tools and installations (Ackumulerade avskrivningar på inventarier, verktyg och installationer). 1220 stays as it is. After year one the book value is 48,000 kr.",
      },
      {
        t: "p",
        text: "The company in the example applies K2. K2 allows the useful life of machinery, equipment and intangible fixed assets to be set at five years. That is a simplification within that framework, not a law of nature. A manufacturer that applies K3 assesses the useful life per asset. A housing cooperative applies K3 for financial years beginning after 31 December 2025 and does not use that standard rule as its own. The building is divided into components. That comes in the advanced lesson.",
      },
      { t: "h", text: "Inventory" },
      {
        t: "p",
        text: "Goods for resale are often booked as purchases on 4010 during the year. At year-end the inventory is counted. Exempelboden had 40,000 kr at the start of the year and 55,000 kr at the count. The increase is 15,000 kr. Debit 1460 Inventory of goods for resale (Lager av handelsvaror). Credit 4960 Change in inventory of goods for resale (Förändring av lager av handelsvaror). The credit reduces the year's cost, because the goods are still there.",
      },
      {
        t: "table",
        caption: "How to read the cost of goods. The amounts are fictional.",
        headers: ["Item", "Amount", "Effect on the result"],
        rows: [
          ["Purchases on 4010, already booked", "90 000", "Cost"],
          ["Inventory increase via 4960", "15 000", "Reduces the cost"],
          ["Cost of goods in the example", "75 000", "Purchases minus inventory increase"],
        ],
      },
      {
        t: "p",
        text: "The lower of cost and net realisable value principle (lägsta värdets princip) means inventory is stated at the lower of acquisition cost and net realisable value. The exercise only books that the value of the inventory in kronor has changed. It does not set a selling price. Exempelboden is a retailer and has merchandise on 1460. A manufacturer splits inventory into raw materials, work in progress and finished goods, with change accounts in class 49. A service company often has no inventory at all. An ordinary housing cooperative rarely has a stock of goods. LIFO, which US GAAP allows, is not used in K2 or K3.",
      },
      {
        t: "note",
        text: "If inventory decreases, the voucher is the other way round: debit 4960 and credit 1460. Do not book the inventory change against the bank. The purchase is already booked.",
      },
    ],
  },
  "red-momsdekl": {
    title: "The VAT return",
    lede: "The VAT return (momsdeklaration) is a reconciliation between the VAT accounts and what is to be paid or refunded.",
    blocks: [
      {
        t: "p",
        text: "During the period, output VAT has been booked as credits and input VAT as debits. For the return, the difference is collected on 2650 VAT settlement account (Redovisningskonto för moms). In the example 2611 has a credit of 25,000 kr and 2641 a debit of 10,000 kr. The transfer debits 2611 with 25,000, credits 2641 with 10,000 and credits 2650 with 15,000. What is left on 2650 is 15,000 kr to pay.",
      },
      {
        t: "table",
        caption: "BAS 2026, output VAT and a common revenue line. Input VAT is 2641 whatever rate the sale had.",
        headers: ["Rate", "Output VAT", "Revenue in BAS"],
        rows: [
          ["25%", "2611", "3001 Domestic sales, 25% VAT (Försäljning inom Sverige, 25 % moms)"],
          ["12%", "2621", "3002 Domestic sales, 12% VAT (Försäljning inom Sverige, 12 % moms)"],
          ["6%", "2631", "3003 Domestic sales, 6% VAT (Försäljning inom Sverige, 6 % moms)"],
          [
            "Exempt or VAT-free",
            "no output VAT",
            "3004 Domestic sales, exempt from VAT (Försäljning inom Sverige, momsfri) is VAT-free sales. Exempt activity normally gives no deduction for input VAT.",
          ],
        ],
      },
      {
        t: "p",
        text: "From 1 April 2026 VAT on food is 6 percent. Restaurant and catering services remain at 12 percent. Takeaway food without sufficient supporting services, such as table service and laying the table, is food. Food eaten on the premises with those services is a restaurant service. The Swedish Tax Agency (Skatteverket) describes the boundary. Read it again if you are booking a later year. The rate has been the subject of decisions that may be time-limited.",
      },
      {
        t: "p",
        text: "How often VAT is reported, monthly, quarterly or annually, depends on the taxable turnover and on what the Swedish Tax Agency has decided for the registered business. The thresholds change. The exercise teaches the transfer, not which box on the form applies this particular year. The payment is often booked via 1630 Settlement of taxes and charges (Avräkning för skatter och avgifter), the tax account: first 2650 against 1630, then 1630 against 1930 when the money leaves the business account. Do not mix those steps up with the transfer.",
      },
      {
        t: "note",
        text: "Reconcile 2611, 2621, 2631 and 2641 against the return before you clear them. A difference that you put on 3740 Rounding differences (Öres- och kronutjämning) is not a reconciliation.",
      },
    ],
  },
  "red-bokslut": {
    title: "Year-end close, in brief",
    lede: "The year-end close (bokslut) pulls the year together: reconcile, accrue, write the annual report.",
    blocks: [
      {
        t: "p",
        text: "A limited company (aktiebolag) must always keep books and closes the year with an annual report (årsredovisning): administration report, income statement, balance sheet and notes. A larger company must also include a cash flow statement. A small sole trader (enskild firma) may, below a turnover threshold in the Bookkeeping Act, close with simplified annual accounts (förenklat årsbokslut). The threshold has long been net turnover of at most 3 million kronor. Check the section if you are closing a later year, because amounts in the statute have been debated. An economic association, for example a housing cooperative, also prepares an annual report and does not use the simplified accounts. The Swedish Accounting Standards Board (Bokföringsnämnden) explains that the accounting records must be kept for seven years, in good order and in Sweden. That applies to companies and associations.",
      },
      {
        t: "p",
        text: "A smaller unlisted limited company may often choose K2, BFNAR 2016:10, or K3, BFNAR 2012:1. A larger company as defined in the Annual Accounts Act must use K3. The thresholds for employees, balance sheet total and net turnover have been raised. Look them up for the year you are closing, instead of memorising a single amount. For financial years beginning after 31 December 2025, every housing cooperative must apply K3. Special rules are in chapter 38. So K2 is not the cooperative's framework for that year. BAS is the chart of accounts, not a substitute for K2 or K3. Listed groups prepare consolidated accounts under IFRS as adopted by the EU. This lesson stays with K2 and K3 for an unlisted company.",
      },
      {
        t: "ul",
        items: [
          "Reconcile the bank, the customer ledger, the supplier ledger, VAT and the payroll liabilities on 2710 and 2731.",
          "Accrue what belongs to another year. Count inventory in a retailer or a manufacturer.",
          "Book depreciation (avskrivningar). In a limited company on K2, equipment follows the plan the company has set. Five years is an allowed simplification, not a requirement for every machine. Under K3 a building is divided into significant components, for example the roof and the pipework (stammar), which are depreciated separately. The useful life is a judgement.",
          "The annual report contains the administration report (förvaltningsberättelse), the income statement (resultaträkning), the balance sheet (balansräkning) and notes. A larger company and a housing cooperative must also include a cash flow statement (kassaflödesanalys), under chapter 2, section 1 of the Annual Accounts Act (2 kap. 1 § årsredovisningslagen). How the lines are set out is governed by K2 or K3.",
        ],
      },
      {
        t: "note",
        text: "During the year the profit or loss is often collected on 2099 and, after a decision, transferred within equity, for example to 2091. A limited company has share capital on 2081. A housing cooperative instead has member contributions, 2083, and the fund for external maintenance, 2088. Do not copy the cooperative's fund entry into the limited company, and do not copy the limited company's corporate tax into a sole trader. The lessons after this one take apart the income statement, the balance sheet and cash flow. The cooperative's own key ratios are a separate section.",
      },
    ],
  },
  "red-rapport": {
    title: "Income statement and balance sheet",
    lede: "The income statement (resultaträkning) is the year's change. The balance sheet (balansräkning) is the position on the last day. They must tie together.",
    blocks: [
      {
        t: "p",
        text: "An income statement classified by nature of expense (kostnadsslagsindelad), the format smaller companies and most cooperatives use, starts with operating revenue. Then come costs of various kinds, including depreciation. The difference is the operating profit. Financial items, such as interest, come below that. In a limited company, appropriations (bokslutsdispositioner) can follow, for example the change in the tax allocation reserve (periodiseringsfond) on 8810. Tax comes last among the result lines. The profit or loss for the year is transferred to 2099.",
      },
      {
        t: "p",
        text: "Exempelboden AB, still fictional, has a profit before tax of 100,000 kr. State income tax for legal entities is 20.6 percent. The taxable income is rounded down to the nearest ten kronor before the tax is calculated. 100,000 is already such an amount. The tax is 20,600 kr. Debit 8910 Tax on the profit for the year (Skatt som belastar årets resultat). Credit 2512 Estimated income tax (Beräknad inkomstskatt). The profit for the year is 79,400 kr.",
      },
      {
        t: "table",
        caption:
          "Simplified balance sheet for the same fictional company, so that the sides add up. Not a complete set of year-end accounts.",
        headers: ["Assets", "Kr", "Equity and liabilities", "Kr"],
        rows: [
          ["1220 Equipment (Inventarier)", "60 000", "2081 Share capital (Aktiekapital)", "50 000"],
          ["1229 Accumulated depreciation (Ackumulerade avskrivningar)", "−12 000", "2091 Retained earnings (Balanserad vinst)", "20 000"],
          ["1460 Inventory (Lager)", "30 000", "2099 Profit for the year (Årets resultat)", "79 400"],
          ["1510 Accounts receivable (Kundfordringar)", "25 000", "2440 Accounts payable (Leverantörsskulder)", "15 000"],
          ["1930 Business account (Företagskonto)", "86 000", "2512 Estimated income tax (Beräknad inkomstskatt)", "20 600"],
          ["", "", "2650 VAT (Moms)", "4 000"],
          ["Total assets", "189 000", "Total equity and liabilities", "189 000"],
        ],
      },
      {
        t: "p",
        text: "Assets are 189,000 kr. Equity and liabilities are also 189,000 kr. The profit for the year in the balance sheet is the same figure as the last line of the income statement. If it does not match, an item has ended up on the wrong side, or a line is missing. The check is the equation, not whether the total looks neat.",
      },
      {
        t: "p",
        text: "A housing cooperative has the same two statements, but its equity looks different. Member contributions are on 2083. The fund for external maintenance (fond för yttre underhåll) is on 2088. The cooperative has no share capital on 2081. And the tax in the table belongs to the limited company. A cooperative that is a private housing company (privatbostadsföretag) under the Income Tax Act (inkomstskattelagen) has limited tax liability (inskränkt skattskyldig). K3 chapter 38 requires the administration report (förvaltningsberättelse) to say whether or not the cooperative is one. The exercise does not decide that.",
      },
      {
        t: "note",
        text: "Appropriations are not how a cooperative builds its maintenance fund. The fund is a reclassification within equity. It is covered in the lesson on the cooperative, after cash flow.",
      },
    ],
  },
  "red-kassa": {
    title: "Cash flow and key ratios",
    lede: "The result can be positive while cash goes down. A ratio tells you which figure you divide by which.",
    blocks: [
      {
        t: "p",
        text: "A cash flow statement (kassaflödesanalys) shows payments in and out. It is divided into operating activities, investing activities and financing activities. The change across the three must match the change in cash and cash equivalents (likvida medel). Chapter 2, section 1 of the Annual Accounts Act (2 kap. 1 § årsredovisningslagen) says that the annual report of a larger company or of a housing cooperative must include a cash flow statement. So a cooperative does not escape it just because it is small. How the lines are set out is governed by K3. The indirect method starts from the result and adjusts for items that are not cash.",
      },
      {
        t: "table",
        caption: "Fictional worked example. Tax is assumed to be paid already, so it has no line of its own.",
        headers: ["Item", "Kr", "Why"],
        rows: [
          ["Profit for the year", "50 000", "Start"],
          ["Depreciation", "+12 000", "Has reduced the result, not the cash"],
          ["Increase in accounts receivable", "−8 000", "The revenue has not come in"],
          ["Increase in accounts payable", "+3 000", "The cost has not been paid"],
          ["Cash flow from operating activities", "57 000", "50 000 + 12 000 − 8 000 + 3 000"],
          ["Purchase of equipment", "−60 000", "Investing"],
          ["Loan repayment", "−20 000", "Financing"],
          ["Change in cash and cash equivalents", "−23 000", "57 000 − 60 000 − 20 000"],
        ],
      },
      {
        t: "p",
        text: "The cooperative may report its share of funds in a client funds account (klientmedelskonto) held by its financial administrator as cash and cash equivalents. K3 says so. That does not mean the administrator's whole account is the cooperative's cash. Only its share.",
      },
      { t: "h", text: "Two analysis measures, and then the cooperative's own" },
      {
        t: "p",
        text: "The quick ratio (kassalikviditet) in this lesson is current assets minus inventory, divided by current liabilities. 80,000 minus 20,000, divided by 30,000, is 2.0. If you include inventory in the numerator, it is a different measure. The equity ratio (soliditet) is equity divided by total capital. 120,000 divided by 200,000 is 60 percent. Both are analysis measures. They do not replace the key ratios (nyckeltal) that the Annual Accounts Act lists for a housing cooperative. Those figures, annual fee per square metre, debt, savings, interest sensitivity and energy cost, are calculated in the next lesson under K3 chapter 38.",
      },
      {
        t: "note",
        text: "Write the name of the measure next to the figure. A ratio without its numerator and denominator cannot be defended when someone asks what was included.",
      },
    ],
  },
  "red-brf": {
    title: "Companies, K2/K3 and control",
    lede: "An unlisted limited company often chooses K2 or K3. The cooperative's fund and key ratios are a special case, not the template.",
    blocks: [
      {
        t: "p",
        text: "A smaller unlisted limited company may often choose K2, BFNAR 2016:10, or K3, BFNAR 2012:1. A larger company must use K3. The thresholds are in the Annual Accounts Act and have been raised. A sole trader below the threshold for simplified annual accounts uses K1, not K2. For financial years beginning after 31 December 2025, every housing cooperative prepares its annual report under K3. K2 is not an option for that year. Special rules are in chapter 38. In the first year under K3 an opening balance sheet is prepared. The main rule restates the comparative figures, and the transition date is then the start of the previous year. A smaller cooperative may choose not to restate the comparatives. The transition date is then instead the first day of the year in which K3 is first applied. The Swedish Accounting Standards Board (Bokföringsnämnden) describes the choice. Do not memorise a single date without knowing which choice the cooperative has made.",
      },
      { t: "h", text: "Components and the fund" },
      {
        t: "p",
        text: "The building is divided into significant components that are used up at substantially different rates, for example the structure (stomme), the pipework (stammar), the facade, the roof and the lift. Each component is depreciated over its useful life. Parts the cooperative is not responsible for maintaining belong to the structure, unless they are reported as separate components. If the cooperative replaces a component, the new expenditure is recognised as an asset. What remains of the old component's carrying amount is removed.",
      },
      {
        t: "p",
        text: "The fund for external maintenance (fond för yttre underhåll) is not that depreciation. The statutes must state the basis for setting aside funds for maintenance of the building. K3 says the reservation is reported as a reclassification from unrestricted to restricted equity when the competent body has decided and the decision is carried out. In BAS 2026 the account is 2088 Fund for external maintenance (Fond för yttre underhåll). The contra account in the exercise is 2091 Retained earnings (Balanserad vinst eller förlust), that is, after the year has been closed. A year that is not yet closed can sit on 2099. Follow the cooperative's equity items. 2087 is the restricted share-premium reserve (bunden överkursfond), not the maintenance fund.",
      },
      {
        t: "p",
        text: "The internal fund is something else. 2892 Internal maintenance fund (Inre reparationsfond/underhållsfond) is a liability, because the member has a claim on the cooperative. Do not mix up 2892 and 2088. The work itself is booked separately: ongoing repairs can be a cost on 5170, while replacing a component is capitalised. The fund transfer neither creates nor uses up that money. It shows that part of the unrestricted equity is restricted.",
      },
      { t: "h", text: "The key ratios in the administration report" },
      {
        t: "table",
        caption:
          "Simplified from the Annual Accounts Act (ÅRL) chapter 6 section 3 a and K3 chapter 38. Floor area and what the annual fee includes have borderline cases. Follow the guidance in the real year-end accounts.",
        headers: ["Key ratio", "How it is calculated", "Denominator"],
        rows: [
          [
            "Annual fee per sq m",
            "Annual fees under the Housing Cooperatives Act (bostadsrättslagen)",
            "Sq m let as tenant-owned apartments (bostadsrätt)",
          ],
          ["Debt per sq m", "Interest-bearing debt at the balance sheet date", "Sq m tenant-owned and rental (bostadsrätt and hyresrätt)"],
          ["Savings per sq m", "Adjusted result", "Sq m tenant-owned and rental"],
          ["Interest sensitivity", "Interest-bearing debt / annual fees", "No area. The figure is a ratio"],
          ["Energy cost per sq m", "Heating, electricity and water", "Sq m tenant-owned and rental"],
        ],
      },
      {
        t: "p",
        text: "The adjusted result is the profit or loss for the year plus the year's depreciation, disposals (utrangeringar) and expensed planned maintenance. Significant income and expenses that are not part of normal operations are removed or added back respectively. Interest sensitivity shows by how many percent the annual fees might need to rise if the interest rate goes up by one percentage point. The annual fee can include individual metering of heating, electricity and water. Optional extras, for example a subscription the member can opt out of, are not included. K3 also requires debt per square metre let as tenant-owned apartments, the annual fees' share of operating revenue, and that the figures are given for the year and the three preceding years.",
      },
      {
        t: "p",
        text: "A fictional example: annual fees 800,000 kr, 1,000 square metres of tenant-owned apartments, interest-bearing debt 8,000,000 kr. The annual fee per square metre is 800 kr. The interest sensitivity is 8. Add the rental area before you calculate debt per square metre. Do not use 1,000 as the denominator if the cooperative also lets commercial premises.",
      },
      { t: "h", text: "Internal control" },
      {
        t: "ul",
        items: [
          "Reconcile 1930 against the bank statement, 2440 against the accounts payable ledger and 1510 against the accounts receivable ledger.",
          "Reconcile the VAT accounts against the return before they are cleared.",
          "Approval (attest): the company's or the cooperative's instruction says who may approve a payment and at what amount a second person is needed. The Bookkeeping Act (bokföringslagen) does not set that amount. It requires that the transaction can be traced.",
          "Someone who alone both enters invoices and pays them has no counter-check. It is a weak routine even though the law does not use the words two approvals.",
          "3740 Rounding differences (Öres- och kronutjämning) is for small roundings, not for a difference of thousands of kronor.",
        ],
      },
      {
        t: "note",
        text: "The texts are an exercise. The cooperative's statutes, K3 chapters 35 and 38, and whoever signs the annual report decide the items that are not clear-cut. Do not copy Exempelboden's limited-company accounts into the cooperative.",
      },
    ],
  },
};
