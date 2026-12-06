import type { JournalText, LessonText, QuestionText } from "./shape";

const cash = { id: "1000", label: "1000 Cash" };
const ar = { id: "1100", label: "1100 Accounts receivable" };
const allowance = { id: "1150", label: "1150 Allowance for doubtful accounts" };
const inventory = { id: "1200", label: "1200 Inventory" };
const prepaid = { id: "1400", label: "1400 Prepaid insurance" };
const equipment = { id: "1500", label: "1500 Equipment" };
const accum = { id: "1550", label: "1550 Accumulated depreciation" };
const rou = { id: "1700", label: "1700 Right-of-use asset" };
const ap = { id: "2000", label: "2000 Accounts payable" };
const salesTax = { id: "2100", label: "2100 Sales tax payable" };
const accrued = { id: "2200", label: "2200 Accrued expenses" };
const contract = { id: "2300", label: "2300 Contract liability" };
const leaseLiab = { id: "2500", label: "2500 Lease liability" };
const stock = { id: "3000", label: "3000 Common stock" };
const retained = { id: "3200", label: "3200 Retained earnings" };
const sales = { id: "4000", label: "4000 Sales revenue" };
const service = { id: "4100", label: "4100 Service revenue" };
const cogs = { id: "5000", label: "5000 Cost of goods sold" };
const rent = { id: "6000", label: "6000 Rent expense" };
const insurance = { id: "6100", label: "6100 Insurance expense" };
const depreciation = { id: "6200", label: "6200 Depreciation expense" };
const badDebt = { id: "6300", label: "6300 Bad debt expense" };
const salaries = { id: "6400", label: "6400 Salaries expense" };
const supplies = { id: "6500", label: "6500 Supplies expense" };

export const usJournalExercisesEn: Record<string, JournalText> = {
  "us-j-stock": {
    title: "The owners pay in cash",
    prompt:
      "Northline Inc., a fictional retailer and a C corporation, receives 10,000 dollars of cash for newly issued common stock. Book the contribution. The amount is in whole dollars.",
    explanation:
      "Cash is an asset and increases with a debit to 1000. Common stock is equity and increases with a credit to 3000. It is not revenue. Retained earnings are not touched until the company has a result to transfer.",
    accountLabels: [cash, stock, ap, sales, retained],
  },
  "us-j-pay-ap": {
    title: "Pay a supplier",
    prompt:
      "Northline Inc. has already recorded an accounts payable of 2,400 dollars. It is now paid from cash. Book the payment, not the original invoice.",
    explanation:
      "The liability on 2000 decreases with a debit. Cash on 1000 decreases with a credit. The cost was recorded when the invoice arrived and must not be recorded again.",
    accountLabels: [ap, cash, stock, rent, sales],
  },
  "us-j-cash-sale": {
    title: "A cash sale, without sales tax",
    prompt:
      "Northline Inc. sells goods for 800 dollars in cash. Sales tax is left out of this exercise on purpose. Book only cash and sales revenue. The cost of the goods comes in the inventory lesson.",
    explanation:
      "1000 Cash is a balance sheet account. 4000 Sales revenue is an income statement account. Profit moves to retained earnings when the period is closed, not on this line. Sales tax has its own lesson.",
    accountLabels: [cash, sales, ar, cogs, inventory],
  },
  "us-j-accrue-rev": {
    title: "Work done, not yet invoiced",
    prompt:
      "Harbor Studio LLC, a fictional service company, has completed a design job for 4,500 dollars. The customer has to pay, but the invoice has not been sent. The right to invoice is unconditional, apart from the missing invoice. Book accounts receivable and service revenue.",
    explanation:
      "The revenue has been earned. 4100 is credited. The receivable on 1100 is debited. Cash does not move. A contract liability is used when the customer has paid in advance, which is not this case. The difference from a contract asset is covered in the ASC 606 lesson.",
    accountLabels: [ar, service, cash, contract, sales],
  },
  "us-j-accrue-exp": {
    title: "Accrued salaries at month-end",
    prompt:
      "Harbor Studio LLC has salary cost of 3,200 dollars that belongs to the month but has not been paid. Book salaries expense and accrued expenses. Do not book the payment.",
    explanation:
      "The cost belongs to the month that has passed, so 6400 is debited. The liability is estimated and is credited to 2200, not to 2000 Accounts payable, because there is no supplier invoice. Cash does not move until the wages are paid.",
    accountLabels: [salaries, accrued, cash, ap, service],
  },
  "us-j-sales-tax": {
    title: "A sale with an example sales tax",
    prompt:
      "Northline Inc. sells goods on invoice for 1,000 dollars plus 8 percent sales tax. The 8 percent is a fictional combined state and local rate for the example, not a national rate. The customer has not paid. Book the receivable, the sale and sales tax payable.",
    explanation:
      "The customer owes 1,080 dollars, so 1100 is debited with the gross amount. Revenue is 1,000 dollars on 4000. The tax of 80 dollars is not revenue. It is a liability to the state or the city and is credited to 2100.",
    accountLabels: [ar, sales, salesTax, cash, service],
  },
  "us-j-tax-cost": {
    title: "A purchase where sales tax is part of the cost",
    prompt:
      "Harbor Studio LLC buys supplies for cash. The price is 200 dollars plus 16 dollars of the same fictional 8 percent sales tax. The company expenses small purchases immediately. Book the whole payment as supplies expense. There is no receivable for the tax.",
    explanation:
      "Sales tax on a purchase is normally part of the cost, not a recoverable input tax the way Swedish VAT (moms) is. 216 dollars debit 6500 and credit 1000. 2100 is used when the company collects tax from its own customers, not when it pays tax on a small purchase.",
    accountLabels: [supplies, cash, salesTax, inventory, ap],
  },
  "us-j-allowance": {
    title: "Allowance for doubtful accounts",
    prompt:
      "Northline Inc. estimates that 900 dollars of receivables will not be collected. The amount is given in the exercise, not a percentage taken from a statute. Book bad debt expense against the allowance for doubtful accounts.",
    explanation:
      "The expense 6300 is debited. The allowance 1150 is a contra-asset and increases with a credit. Accounts receivable 1100 is not touched until a specific invoice is written off. Net receivables are 1100 minus 1150.",
    accountLabels: [badDebt, allowance, ar, sales, ap],
  },
  "us-j-writeoff": {
    title: "Write off a specific bad debt",
    prompt:
      "A specific receivable of 250 dollars is lost. Northline Inc. uses the allowance method and already has an allowance. Book the write-off. No new expense.",
    explanation:
      "The allowance decreases with a debit and the receivable decreases with a credit. Net receivables are unchanged, because both accounts decrease. The expense was recorded when the allowance was booked. A direct write-off, debiting 6300 only now, is not this method.",
    accountLabels: [allowance, ar, badDebt, cash, sales],
  },
  "us-j-buy-inv": {
    title: "Buy merchandise, perpetual inventory",
    prompt:
      "Northline Inc. buys merchandise on invoice for 6,000 dollars. The company uses a perpetual inventory system: inventory is updated at the purchase. Sales tax is left out of the amount. Book inventory and accounts payable.",
    explanation:
      "1200 is an asset and is debited. 2000 is credited until the invoice is paid. Cost of goods sold is recorded when the goods are sold, not when they are bought, in a perpetual system.",
    accountLabels: [inventory, ap, cash, cogs, sales],
  },
  "us-j-sell-inv": {
    title: "Sale and cost of goods sold",
    prompt:
      "Northline Inc. sells goods on invoice for 2,500 dollars. The cost under the company's FIFO calculation is 1,500 dollars. That figure is given. Book both the revenue and the cost of goods sold. No sales tax.",
    explanation:
      "Revenue is 2,500 dollars: debit 1100, credit 4000. The cost is 1,500 dollars: debit 5000, credit 1200. Debit and credit are both 4,000 dollars. Gross profit is 1,000 dollars and appears when the statement is prepared, not as its own account in this entry.",
    accountLabels: [ar, sales, cogs, inventory, cash],
  },
  "us-j-buy-asset": {
    title: "Buy equipment",
    prompt:
      "Millworks Inc., a fictional manufacturer, buys a machine for 12,000 dollars in cash. Any sales tax is already included in the amount and is part of the cost. Book equipment and cash. No depreciation yet.",
    explanation:
      "1500 is a fixed asset and is debited with the full cost. 1000 is credited. Accumulated depreciation is used only when the machine is depreciated. Unlike Swedish input VAT, sales tax that has been paid does not become a separate receivable.",
    accountLabels: [equipment, cash, ap, accum, depreciation],
  },
  "us-j-depr": {
    title: "Straight-line depreciation, year one",
    prompt:
      "The same machine is depreciated straight-line over five years with no residual value. Book year one: 2,400 dollars. Do not touch the cost on 1500.",
    explanation:
      "12,000 / 5 = 2,400 dollars. The expense is 6200. The contra account 1550 is a contra-asset. 1500 stays at 12,000. Carrying amount is the difference, 9,600 dollars after the first year.",
    accountLabels: [depreciation, accum, equipment, cash, rent],
  },
  "us-j-prepaid": {
    title: "Insurance that covers the whole year",
    prompt:
      "Harbor Studio LLC pays 12,000 dollars in cash on 1 January for an insurance policy that covers twelve months. Do not expense it yet. Record it as prepaid insurance.",
    explanation:
      "1400 is an asset: the company has paid for cover it has not yet used. The expense 6100 comes as time passes. Cash decreases now.",
    accountLabels: [prepaid, cash, insurance, ap, accrued],
  },
  "us-j-prepaid-month": {
    title: "One month of the insurance",
    prompt:
      "One twelfth of the 12,000 dollar premium has been used. Book the month's insurance expense and reduce prepaid insurance. Cash does not move.",
    explanation:
      "12,000 / 12 = 1,000 dollars becomes an expense on 6100. The asset 1400 decreases with a credit. This is an adjusting entry. The payment has already been made.",
    accountLabels: [insurance, prepaid, cash, accrued, rent],
  },
  "us-j-contract": {
    title: "An annual subscription paid in advance",
    prompt:
      "Ledgerlane Inc., a fictional SaaS company and a C corporation, receives 12,000 dollars in cash on 1 January for a year of access to the service. The lesson treats the contract as a single performance obligation satisfied over time. Book cash and a contract liability. No revenue yet.",
    explanation:
      "The money has arrived, but the performance is in the future. 2300 is a liability, sometimes called deferred revenue or unearned revenue. Service revenue is recorded when the company satisfies the obligation, here month by month in the next exercise.",
    accountLabels: [cash, contract, service, ar, sales],
  },
  "us-j-recognize": {
    title: "One month of the subscription",
    prompt:
      "Ledgerlane Inc. has provided the service for one month. One twelfth of the 12,000 dollars has been earned. Book the transfer from the contract liability to service revenue.",
    explanation:
      "12,000 / 12 = 1,000 dollars. The liability decreases with a debit. Revenue increases with a credit. Cash does not move this month. Straight-line recognition is a simplification when access is an even service over time.",
    accountLabels: [contract, service, cash, ar, sales],
  },
  "us-j-lease": {
    title: "A lease at commencement",
    prompt:
      "Harbor Studio LLC leases an office as the lessee. The present value of the unpaid lease payments is given: 27,000 dollars. Do not compute the interest. There are no initial direct costs and no payment at commencement in this exercise. Book the right-of-use asset and the lease liability.",
    explanation:
      "Under ASC 842 the lessee recognises most leases on the balance sheet. 1700 is debited and 2500 is credited with the given present value. Later payments are in practice split between interest and principal. That split is not part of this exercise, because the interest rate is not given.",
    accountLabels: [rou, leaseLiab, cash, rent, accum],
  },
  "us-j-missed-bill": {
    title: "An invoice the control found",
    prompt:
      "The month-end reconciliation at Northline Inc. finds a rent invoice of 1,800 dollars that was never recorded. The invoice has not been paid. Book rent expense and accounts payable. This is the correction, not the approval workflow.",
    explanation:
      "The cost belongs to the period and debits 6000. The liability credits 2000. Cash does not move until someone pays. The invoice was found because someone other than the person who pays reconciled open invoices to the account.",
    accountLabels: [rent, ap, cash, accrued, prepaid],
  },
  "us-j-elim": {
    title: "Eliminate an intercompany balance",
    prompt:
      "Northline Inc. has a receivable of 5,000 dollars from its wholly owned subsidiary. The subsidiary has an accounts payable of the same amount to the parent. Book the elimination as on a consolidation worksheet: debit the payable and credit the receivable. It is not a payment and it is not an entry in the parent's legal-entity books.",
    explanation:
      "Inside the group the company cannot owe itself. The elimination removes 2000 and 1100 for 5,000 dollars. Cash does not move. The exercise uses the same form as an ordinary entry, but in practice the line sits on the consolidation worksheet.",
    accountLabels: [ap, ar, cash, sales, stock],
  },
};

export const usQuestionsEn: Record<string, QuestionText> = {
  "us-q-eq-1": {
    prompt: "Which equation is the balance sheet accounting equation under US GAAP, in its short form?",
    choices: [
      { id: "a", text: "Assets = liabilities + equity." },
      { id: "b", text: "Assets = revenues − expenses." },
      { id: "c", text: "Cash = common stock, always." },
      { id: "d", text: "Assets = liabilities only. Equity is not recorded." },
    ],
    explanation:
      "Assets = liabilities + equity. Revenues and expenses explain the change in equity. They do not replace the equation. Common stock is part of equity, not the whole balance sheet.",
  },
  "us-q-eq-2": {
    prompt: "An asset increases. Which side is used in US bookkeeping?",
    choices: [
      { id: "a", text: "Credit, because the United States reverses debit and credit." },
      { id: "b", text: "Debit." },
      { id: "c", text: "Both sides, with the same account and the same amount." },
      { id: "d", text: "Neither side. Assets are recorded only in the annual report." },
    ],
    explanation:
      "Debit and credit work as they do in Sweden. Assets and expenses increase with a debit. Liabilities, equity and revenues increase with a credit. What differs is the vocabulary and the chart of accounts, not the side.",
  },
  "us-q-eq-3": {
    prompt: "What is the example chart of accounts in this track?",
    choices: [
      { id: "a", text: "The US equivalent of BAS, issued by the FASB." },
      { id: "b", text: "A fictional chart with common numbers, for example 1000 Cash. A real company may use other numbers." },
      { id: "c", text: "BAS 2026, translated into English." },
      { id: "d", text: "A chart that only an LLC may use." },
    ],
    explanation:
      "The United States has no national chart of accounts the way BAS is one. The FASB sets accounting standards, not account numbers. 1000 Cash and 2000 Accounts payable are common examples, not a legal requirement.",
  },
  "us-q-fs-1": {
    prompt: "Which four financial statements does a US textbook usually list?",
    choices: [
      { id: "a", text: "Only the balance sheet and the tax return." },
      { id: "b", text: "Balance sheet, income statement, statement of cash flows and statement of stockholders' equity." },
      { id: "c", text: "The VAT return, the payroll list, the budget and the general ledger." },
      { id: "d", text: "BAS classes 1, 2, 3 and 8." },
    ],
    explanation:
      "Balance sheet, income statement, statement of cash flows and statement of stockholders' equity. A private company does not always have the same filing rules as a public company, but the four statements are the US GAAP framework.",
  },
  "us-q-fs-2": {
    prompt: "Northline has sold goods for 800 dollars in cash. Where do those 800 dollars appear before the year is closed?",
    choices: [
      { id: "a", text: "Only as a decrease in common stock." },
      { id: "b", text: "As an expense on 5000." },
      { id: "c", text: "As an increase in cash and as sales revenue. The profit is part of equity when the statements are prepared, and it is transferred to retained earnings when the accounts are closed." },
      { id: "d", text: "As sales tax payable." },
    ],
    explanation:
      "1000 increases and 4000 increases. 4000 is an income statement account. Retained earnings is the account the result is moved to at closing. The sale itself does not credit 3200 directly in the exercise.",
  },
  "us-q-fs-3": {
    prompt: "A dividend to the owners is what?",
    choices: [
      { id: "a", text: "An operating expense, like rent." },
      { id: "b", text: "A distribution of equity. It reduces retained earnings and is not an expense on the income statement." },
      { id: "c", text: "Always revenue." },
      { id: "d", text: "A sales tax." },
    ],
    explanation:
      "Dividends are not expenses. They reduce retained earnings and, when paid, cash. In the statement of cash flows, dividends paid are financing under US GAAP.",
  },
  "us-q-ac-1": {
    prompt: "What separates the accrual basis from the cash basis in this lesson?",
    choices: [
      { id: "a", text: "Accrual records revenue when it is earned and an expense when the resource is used. The cash basis looks first at when the money moves." },
      { id: "b", text: "Accrual means that only cash may be recorded." },
      { id: "c", text: "The cash basis is mandatory for every C corporation under ASC 606." },
      { id: "d", text: "The two methods always give the same result." },
    ],
    explanation:
      "US GAAP financial statements for most companies use accrual. The cash basis can appear in the tax accounts of some smaller businesses. Tax accounting and GAAP accounting are not the same thing.",
  },
  "us-q-ac-2": {
    prompt: "Harbor has done the work but has not invoiced it. The right to be paid is unconditional as soon as the invoice is sent. Which entry matches the lesson's example?",
    choices: [
      { id: "a", text: "Debit contract liability and credit cash." },
      { id: "b", text: "No entry until the money arrives." },
      { id: "c", text: "Debit accounts receivable and credit service revenue." },
      { id: "d", text: "Debit service revenue and credit accounts receivable." },
    ],
    explanation:
      "The revenue has been earned and the receivable exists. 1100 is debited and 4100 is credited. A contract liability is used when the payment arrives before the performance.",
  },
  "us-q-ac-3": {
    prompt: "What is the matching principle in this lesson, and what is it not?",
    choices: [
      { id: "a", text: "A paragraph in ASC 606 that always overrides the five steps." },
      { id: "b", text: "A textbook word for putting expenses in the period they belong with the revenue or the consumption. The FASB conceptual framework does not use the word as a rule above the Codification." },
      { id: "c", text: "The requirement that debit and credit must be different amounts." },
      { id: "d", text: "Another name for sales tax." },
    ],
    explanation:
      "The word is useful for teaching. Revenue is governed by ASC 606, which comes in a later lesson. An expense is not put in the wrong year just to make the result look smooth.",
  },
  "us-q-tx-1": {
    prompt: "What is sales tax in the United States, in the sense of this lesson?",
    choices: [
      { id: "a", text: "A federal VAT at 25 percent, with a deduction for input tax." },
      { id: "b", text: "A tax set by states and often by cities. There is no federal VAT. The rate, and what is taxable, differs." },
      { id: "c", text: "Always 8 percent nationwide." },
      { id: "d", text: "An expense the seller records on 4000 together with the revenue." },
    ],
    explanation:
      "The 8 percent in the exercise is a fictional example for one place, not a national rate. Tax collected from the customer is a liability, not revenue.",
  },
  "us-q-tx-2": {
    prompt: "Goods cost 1,000 dollars plus 80 dollars of sales tax, sold on invoice. How does the seller record it?",
    choices: [
      { id: "a", text: "Debit accounts receivable 1,080, credit sales revenue 1,000 and credit sales tax payable 80." },
      { id: "b", text: "Credit sales revenue 1,080. The tax is revenue too." },
      { id: "c", text: "Debit sales tax payable 80 and credit cash 80 already when the invoice is issued." },
      { id: "d", text: "No liability, because the United States has no tax on sales." },
    ],
    explanation:
      "The gross receivable is 1,080. Revenue is the net amount, 1,000. The 80 dollars are sales tax payable until the amount is remitted to the authority.",
  },
  "us-q-tx-3": {
    prompt: "Harbor pays sales tax on supplies the company buys itself. How is that tax treated in the example?",
    choices: [
      { id: "a", text: "As recoverable input VAT on its own account, the same idea as Swedish 2641." },
      { id: "b", text: "As part of the cost of the supplies. It is not a receivable from the state in the example." },
      { id: "c", text: "As common stock." },
      { id: "d", text: "It is not recorded, because a buyer never meets sales tax." },
    ],
    explanation:
      "There is no general right of deduction the way there is for Swedish input VAT (ingående moms). Tax on the purchase follows the item, the inventory or the expense. Use tax can also arise when the seller did not collect sales tax. The exercise does not compute it.",
  },
  "us-q-ar-1": {
    prompt: "How does the allowance method work in the lesson?",
    choices: [
      { id: "a", text: "The expense is recorded only when a named customer has gone bankrupt, directly against the receivable." },
      { id: "b", text: "An estimated loss debits bad debt expense and credits the allowance for doubtful accounts. A later write-off reduces the allowance and the receivable, with no new expense." },
      { id: "c", text: "The allowance is revenue." },
      { id: "d", text: "The allowance is recorded only on the tax return, never in the general ledger." },
    ],
    explanation:
      "1150 is a contra account to 1100. Net receivables are the difference. ASC 326 requires most companies to estimate expected credit losses. The amount in the exercise is given.",
  },
  "us-q-ar-2": {
    prompt: "A receivable of 250 dollars is written off against an existing allowance. What happens to net receivables?",
    choices: [
      { id: "a", text: "They fall by 250 dollars, and a new expense is recorded." },
      { id: "b", text: "They rise, because the allowance disappears." },
      { id: "c", text: "They are unchanged. Both the receivable and the allowance decrease." },
      { id: "d", text: "Cash decreases by 250 dollars." },
    ],
    explanation:
      "Debit 1150 and credit 1100 remove the same amount from both sides of net receivables. The expense was already in the allowance entry.",
  },
  "us-q-ar-3": {
    prompt: "What is accounts payable?",
    choices: [
      { id: "a", text: "Accounts receivable, what customers owe the company." },
      { id: "b", text: "Share capital." },
      { id: "c", text: "Revenue." },
      { id: "d", text: "Amounts the company owes suppliers for things it has already received and recorded." },
    ],
    explanation:
      "2000 Accounts payable increases with a credit when the invoice is recorded and decreases with a debit when it is paid. 1100 is accounts receivable, the opposite direction.",
  },
  "us-q-inv-1": {
    prompt: "Prices are rising. The same goods are sold. How do FIFO and LIFO differ in the lesson's numerical example?",
    choices: [
      { id: "a", text: "LIFO gives a higher cost of goods sold and a lower remaining inventory than FIFO." },
      { id: "b", text: "FIFO and LIFO always give the same cost." },
      { id: "c", text: "LIFO is forbidden under US GAAP and mandatory under IFRS." },
      { id: "d", text: "FIFO records inventory as a liability." },
    ],
    explanation:
      "When the latest purchase is more expensive, LIFO puts the higher cost in the result and leaves the older, cheaper inventory on the balance sheet. IFRS does not allow LIFO. US GAAP does.",
  },
  "us-q-inv-2": {
    prompt: "Ten units are bought for 10 dollars and ten for 14 dollars. Ten units are sold. What is cost of goods sold under weighted average in the periodic example?",
    choices: [
      { id: "a", text: "100 dollars." },
      { id: "b", text: "140 dollars." },
      { id: "c", text: "120 dollars. The average is 12 dollars per unit." },
      { id: "d", text: "240 dollars, the whole inventory." },
    ],
    explanation:
      "(100 + 140) / 20 = 12 dollars. Ten units sold cost 120 dollars. What remains in inventory is also 120 dollars. The example is a periodic average after both purchases, not a moving average.",
  },
  "us-q-inv-3": {
    prompt: "Which inventory is measured at the lower of cost and net realizable value after the simplification in ASC 330, and which is not?",
    choices: [
      { id: "a", text: "All inventory, including LIFO, is measured in exactly the same way." },
      { id: "b", text: "FIFO and weighted average are measured at the lower of cost and net realizable value. LIFO and the retail inventory method stay at the lower of cost or market." },
      { id: "c", text: "Only SaaS companies write inventory down." },
      { id: "d", text: "Inventory may never be written down below cost under US GAAP." },
    ],
    explanation:
      "ASU 2015-11 changed the measurement for FIFO and average cost. LIFO and the retail method were excluded. An inventory write-down is not reversed later under US GAAP. The exercise does not record the write-down.",
  },
  "us-q-fa-1": {
    prompt: "The machine costs 12,000 dollars, the useful life is five years and the residual value is zero. What is straight-line depreciation in year one?",
    choices: [
      { id: "a", text: "12,000 dollars. The whole asset is expensed at once." },
      { id: "b", text: "4,800 dollars, which is double-declining balance." },
      { id: "c", text: "2,400 dollars. Debit depreciation expense and credit accumulated depreciation." },
      { id: "d", text: "0 dollars. Equipment is not depreciated under US GAAP." },
    ],
    explanation:
      "12,000 / 5 = 2,400. The cost on 1500 stays. 1550 is the contra-asset account. Double-declining balance in year one would have been 40 percent, that is 4,800 dollars, and that is a different method.",
  },
  "us-q-fa-2": {
    prompt: "What is MACRS in this lesson?",
    choices: [
      { id: "a", text: "The method US GAAP requires on the balance sheet." },
      { id: "b", text: "Another name for straight-line depreciation under ASC 360." },
      { id: "c", text: "US tax depreciation. It does not automatically set the depreciation in the GAAP accounts. The percentages, including bonus depreciation, change and are not calculated here." },
      { id: "d", text: "The allowance for doubtful accounts." },
    ],
    explanation:
      "Book and tax are allowed to differ. Deferred tax belongs to ASC 740 and is not recorded in the exercise. Do not put a MACRS table into 6200 unless you know it is the book method.",
  },
  "us-q-fa-3": {
    prompt: "Millworks pays sales tax that is already included in the machine's price of 12,000 dollars. Where does that tax go?",
    choices: [
      { id: "a", text: "Into the cost of the asset. It is not recoverable input VAT." },
      { id: "b", text: "To 2100 as a liability, even though the supplier has already been paid." },
      { id: "c", text: "As revenue." },
      { id: "d", text: "It reduces common stock." },
    ],
    explanation:
      "What is needed to get the asset in place and ready for use is part of its cost. Sales tax on the purchase is such a cost in the example. 2100 is the liability for tax the company collects from its own customers.",
  },
  "us-q-adj-1": {
    prompt: "Which four situations do the lesson's adjusting entries cover?",
    choices: [
      { id: "a", text: "Only payments to suppliers." },
      { id: "b", text: "Prepaid expense, unearned revenue, accrued expense and accrued revenue." },
      { id: "c", text: "Four different VAT rates." },
      { id: "d", text: "Only depreciation, four times a year." },
    ],
    explanation:
      "A prepaid expense and unearned revenue have already moved cash. An accrued expense and accrued revenue have not yet. The adjustment does not hit cash.",
  },
  "us-q-adj-2": {
    prompt: "The premium is 12,000 dollars for twelve months and was paid in January. What is recorded at the end of January?",
    choices: [
      { id: "a", text: "Debit cash 1,000 and credit insurance expense 1,000." },
      { id: "b", text: "The whole 12,000 dollars as an expense in January." },
      { id: "c", text: "Debit insurance expense 1,000 and credit prepaid insurance 1,000." },
      { id: "d", text: "No entry. The insurance is expensed when the contract was signed, whatever the period." },
    ],
    explanation:
      "12,000 / 12 = 1,000 dollars have been used. The asset decreases. Cash was affected when the premium was paid, not at the month-end adjustment.",
  },
  "us-q-adj-3": {
    prompt: "What belongs in a simplified month-end close in the lesson?",
    choices: [
      { id: "a", text: "Deleting entries that do not agree, so that the trial balance balances." },
      { id: "b", text: "Only paying every bill, with no accruals." },
      { id: "c", text: "Filing a federal VAT return. There is no such return." },
      { id: "d", text: "Reconcile the bank and the subledgers, post adjusting entries, read the trial balance and prepare the statements. There is no single statutory checklist for every company." },
    ],
    explanation:
      "A private company and a public company have different external deadlines. SEC deadlines depend on filer category and are not taught here as a single number of days. The reconciliation is the same anyway.",
  },
  "us-q-rev-1": {
    prompt: "What are the five steps in ASC 606, in the right order?",
    choices: [
      { id: "a", text: "Collect cash, record revenue, write the contract, split the price, identify the obligations." },
      { id: "b", text: "Identify the contract, identify the performance obligations, determine the transaction price, allocate the price, recognise revenue when the obligation is satisfied." },
      { id: "c", text: "FIFO, LIFO, average, MACRS and SOX." },
      { id: "d", text: "Only one step: record revenue when the cash arrives." },
    ],
    explanation:
      "Revenue follows the transfer of control, either over time or at a point in time. Payment can come before or after. The five steps are the framework. Variable consideration, licences and principal versus agent are not calculated in the exercise.",
  },
  "us-q-rev-2": {
    prompt: "The customer pays 12,000 dollars on 1 January for a year of SaaS access. The lesson assumes a single obligation satisfied over time. What is recorded on 1 January?",
    choices: [
      { id: "a", text: "Debit cash 12,000 and credit service revenue 12,000." },
      { id: "b", text: "Debit cash 12,000 and credit contract liability 12,000." },
      { id: "c", text: "Debit contract liability 12,000 and credit cash 12,000." },
      { id: "d", text: "No entry, because a subscription is not revenue under US GAAP." },
    ],
    explanation:
      "The performance is still ahead of the company, so the amount is a liability. Each month, 1,000 dollars move to service revenue in the example. Straight-line recognition is a simplification when the service is even.",
  },
  "us-q-rev-3": {
    prompt: "When is a receivable an accounts receivable rather than a contract asset, in the lesson's simplification?",
    choices: [
      { id: "a", text: "Never. ASC 606 abolished accounts receivable." },
      { id: "b", text: "As soon as the contract is signed, even if the company has done nothing." },
      { id: "c", text: "When the right to be paid is unconditional and only the passage of time remains, for example sending the invoice. A contract asset is used when the company has performed but the right still depends on something other than time." },
      { id: "d", text: "Only if the customer pays cash." },
    ],
    explanation:
      "The line is in ASC 606 and it is a judgement. The Harbor exercise records accounts receivable because the right is described as unconditional. Do not change the account without reading the contract.",
  },
  "us-q-ls-1": {
    prompt: "What does a lessee do with most leases under ASC 842?",
    choices: [
      { id: "a", text: "Recognises a right-of-use asset and a lease liability. Short leases can be excluded if the conditions are met." },
      { id: "b", text: "Expenses all future rents on day one and recognises no liability." },
      { id: "c", text: "Records a lease only if the contract is a sale." },
      { id: "d", text: "Always uses MACRS on the liability." },
    ],
    explanation:
      "The short-term exemption requires, among other things, that the term is twelve months or less and that there is no purchase option the lessee is reasonably certain to exercise. It is a policy election by class of asset, not an automatic rule.",
  },
  "us-q-ls-2": {
    prompt: "What separates a finance lease from an operating lease for the lessee under ASC 842?",
    choices: [
      { id: "a", text: "Only a finance lease is on the balance sheet. An operating lease is always off it." },
      { id: "b", text: "Both are on the balance sheet. A finance lease splits interest expense and amortisation. An operating lease generally gives a single lease cost, often straight-line." },
      { id: "c", text: "An operating lease is recorded as common stock." },
      { id: "d", text: "There is no difference in the result and no difference on the balance sheet." },
    ],
    explanation:
      "Classification follows criteria in ASC 842. The old bright lines of 75 percent of economic life and 90 percent of fair value are no longer mandatory rules, even though they are still used as rules of thumb. The exercise records only commencement, with a given present value.",
  },
  "us-q-ls-3": {
    prompt: "The present value is given as 27,000 dollars. What is recorded at commencement in the exercise?",
    choices: [
      { id: "a", text: "Debit rent expense 27,000 and credit cash 27,000." },
      { id: "b", text: "Debit lease liability 27,000 and credit right-of-use asset 27,000." },
      { id: "c", text: "Debit right-of-use asset 27,000 and credit lease liability 27,000." },
      { id: "d", text: "No entry until the last rent has been paid." },
    ],
    explanation:
      "The asset and the liability increase by the same given present value. Interest is not computed here. A payment at commencement would have reduced the liability and is not part of the exercise.",
  },
  "us-q-sox-1": {
    prompt: "Who does Sarbanes-Oxley apply to, in the lesson's overview?",
    choices: [
      { id: "a", text: "Mainly companies that report to the SEC. A private LLC does not have that duty. Smaller and newer public companies can be exempt from the auditor's attestation. The control ideas are still useful." },
      { id: "b", text: "Every Swedish limited company, through BAS." },
      { id: "c", text: "Only sole traders in the United States." },
      { id: "d", text: "No company after 2010." },
    ],
    explanation:
      "Section 404(a) is management's assessment of internal control over financial reporting. Section 404(b) is the auditor's attestation and has exemptions that depend on filer category. The lesson does not list the thresholds, because they change.",
  },
  "us-q-sox-2": {
    prompt: "Which five components does the 2013 COSO framework have, as the lesson lists them?",
    choices: [
      { id: "a", text: "FIFO, LIFO, average, MACRS and sales tax." },
      { id: "b", text: "Control environment, risk assessment, control activities, information and communication, and monitoring." },
      { id: "c", text: "Only approval and passwords." },
      { id: "d", text: "The five steps in ASC 606." },
    ],
    explanation:
      "COSO is the framework public companies usually point to when they assess internal control. It is not a statute that lists accounts. One person who both enters invoices and pays them is a weak control activity.",
  },
  "us-q-sox-3": {
    prompt: "The reconciliation finds a rent invoice of 1,800 dollars that is not recorded and not paid. Which entry is right?",
    choices: [
      { id: "a", text: "Debit cash 1,800 and credit rent expense 1,800." },
      { id: "b", text: "Debit rent expense 1,800 and credit accounts payable 1,800." },
      { id: "c", text: "Debit common stock 1,800 and credit cash 1,800." },
      { id: "d", text: "No entry. The control replaces the voucher." },
    ],
    explanation:
      "The expense and the liability have to be there. The payment is a later step. The control is why the error was found, not a substitute for the entry.",
  },
  "us-q-ga-1": {
    prompt: "What is the FASB Accounting Standards Codification?",
    choices: [
      { id: "a", text: "The source of authoritative US GAAP for nongovernmental entities. Changes arrive as Accounting Standards Updates. State and local governments often follow GASB instead." },
      { id: "b", text: "The Swedish BAS chart of accounts in English." },
      { id: "c", text: "A tax table for sales tax." },
      { id: "d", text: "A requirement that every company use account numbers ending in 000." },
    ],
    explanation:
      "ASC 606, 330, 842 and the other numbers are topics in that Codification. An ASU amends the Codification. It does not remove the need to read the topic itself when a real close is not the lesson's simplification.",
  },
  "us-q-ga-2": {
    prompt: "When does a parent consolidate a subsidiary, in the lesson's overview?",
    choices: [
      { id: "a", text: "Only if the ownership interest is exactly 100 percent. Anything else is forbidden." },
      { id: "b", text: "Never. US GAAP has no groups." },
      { id: "c", text: "When the parent has a controlling financial interest, often a majority of the votes. Some entities without that voting majority are still consolidated as variable interest entities. The exercise is not that assessment." },
      { id: "d", text: "As soon as the companies have the same auditor." },
    ],
    explanation:
      "ASC 810 has both a voting model and a VIE model. The primary beneficiary is judged on power and economics, not on a single percentage. The elimination in the exercise assumes the group is already to be prepared.",
  },
  "us-q-ga-3": {
    prompt: "The parent has a receivable of 5,000 dollars from the wholly owned subsidiary. What does the elimination on the worksheet do?",
    choices: [
      { id: "a", text: "Debit cash 5,000 and credit sales revenue 5,000 in the parent's legal-entity books." },
      { id: "b", text: "Removes the internal receivable and the internal payable. It is not a payment." },
      { id: "c", text: "Increases revenue by 5,000 dollars." },
      { id: "d", text: "Records goodwill of 5,000 dollars." },
    ],
    explanation:
      "The group cannot have a receivable from itself. Debit accounts payable and credit accounts receivable in the elimination. Goodwill is something else: the excess of consideration over the fair value of net assets, and it is not calculated in the exercise.",
  },
};

export const usLessonsEn: Record<string, LessonText> = {
  "us-equation": {
    title: "Debit, credit and the accounting equation",
    lede: "Assets equal liabilities plus equity. The side an item increases on is the same as in Sweden.",
    blocks: [
      {
        t: "p",
        text: "US GAAP uses accrual accounting for the financial statements of most companies. The base is the accounting equation: assets = liabilities + equity. In a C corporation, a company that is itself the taxpayer, equity in a simple picture is common stock and retained earnings. An expanded form textbooks write is assets = liabilities + common stock + beginning retained earnings + revenues − expenses − dividends. A dividend is not an expense.",
      },
      {
        t: "p",
        text: "The track follows four fictional companies. Northline Inc. is a C corporation and a retailer. Millworks Inc. is a C corporation that manufactures. Harbor Studio LLC is a service company. Ledgerlane Inc. is a C corporation that sells software as a subscription, SaaS. An LLC is a US form of company. For tax it can be a pass-through, so the profit is taxed at the owners, or it can elect to be taxed as a C corporation. The election does not change debit and credit. Harbor is booked with the same accruals as the others, but the lessons do not call Harbor's equity common stock.",
      },
      {
        t: "ul",
        items: [
          "Assets increase with a debit and decrease with a credit.",
          "Liabilities and equity increase with a credit and decrease with a debit.",
          "Revenue increases with a credit. Expenses increase with a debit.",
          "Every journal entry has equal debits and credits.",
          "The general ledger collects the accounts. The trial balance is the list that has to balance.",
        ],
      },
      {
        t: "table",
        caption: "Example chart for the first exercises. There is no national US chart the way BAS is one. A real company may use other numbers.",
        headers: ["Account", "English name", "Swedish equivalent, in words"],
        rows: [
          ["1000", "Cash", "Cash and bank"],
          ["1100", "Accounts receivable", "Customer receivables"],
          ["2000", "Accounts payable", "Supplier liabilities"],
          ["3000", "Common stock", "Share capital in a C corporation"],
          ["3200", "Retained earnings", "Accumulated profits"],
          ["4000", "Sales revenue", "Sales income"],
          ["4100", "Service revenue", "Service income"],
        ],
      },
      {
        t: "p",
        text: "Later lessons use the same fictional chart for inventory, the allowance for doubtful accounts, prepayments, equipment, sales tax, contract liabilities and leases. The numbers are common in textbooks. They are not issued by the FASB. The exercises use whole dollars only, with no cents.",
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "Debit and credit are not reversed in the United States. What is missing is BAS. Swedish cash and bank often sit on 1930, receivables on 1510 and payables on 2440. A Swedish limited company has share capital on 2081 and retained earnings on 2091. A sole trader has no share capital. Equity sits in group 2010. IFRS has the same equation and the same sides, and no national chart of accounts either.",
      },
      {
        t: "note",
        text: "If debit and credit are not equal, the entry is not finished. Do not park the difference on a suspense account without knowing what it is. And do not call an owner's contribution revenue.",
      },
    ],
  },
  "us-statements": {
    title: "The four financial statements",
    lede: "The balance sheet is the position on one day. The result is the period's change. The cash flow shows the money. Equity ties them together.",
    blocks: [
      {
        t: "p",
        text: "A company that reports under US GAAP prepares four statements. The balance sheet shows assets, liabilities and equity on one day. The income statement shows revenues and expenses for a period. The statement of cash flows shows receipts and payments, split into operating, investing and financing. The statement of stockholders' equity shows how common stock, retained earnings and other equity items have moved. A private company does not have the same filing duties as a public company, but the names and the links are the same.",
      },
      {
        t: "p",
        text: "Northline Inc. starts with 10,000 dollars of cash for common stock. The company then sells goods for 800 dollars in cash. Sales tax and the cost of goods are left out of this particular example, so that the statements show one thing at a time. Before the accounts are closed, the revenue stays on 4000. When the period is closed, the result moves to retained earnings. A dividend would have reduced retained earnings and is not a line on the income statement.",
      },
      {
        t: "table",
        caption: "Northline after the contribution and the cash sale, once the result has been moved to retained earnings. Fictional and incomplete.",
        headers: ["Statement", "Line", "Dollars"],
        rows: [
          ["Balance sheet", "Cash", "10,800"],
          ["Balance sheet", "Common stock", "10,000"],
          ["Balance sheet", "Retained earnings", "800"],
          ["Income statement", "Sales revenue", "800"],
          ["Cash flow, operating", "Receipt from the customer", "800"],
          ["Cash flow, financing", "Share issue", "10,000"],
          ["Equity", "Closing equity", "10,800"],
        ],
      },
      {
        t: "p",
        text: "The three parts of the cash flow statement together have to equal the change in cash. Here the change is 10,800 dollars, from zero. Under US GAAP, ASC 230, interest paid and interest and dividends received are operating. Dividends paid are financing. IFRS allows other choices for interest and dividends. That is a real difference, not just another word. A listed company files the statements with the SEC. Which days apply depends on whether the company is a large or a small filer, and those numbers are not taught here.",
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "Sweden has a statutory layout in the Annual Accounts Act (årsredovisningslagen). Smaller companies often use an income statement by nature of expense. The United States does not have one form for private companies, and the balance sheet usually starts with what is closest to cash. IFRS (IAS 1) requires the same links, with its own presentation choices. A larger Swedish company and a housing cooperative must present a cash flow statement. A small company on K2 does not always have that requirement. K3 governs how the lines are set out when that framework applies. BAS account 1930 is not the same line as 1000 in the US example chart, but both are cash.",
      },
      {
        t: "note",
        text: "A profit can exist at the same time as cash falls. Read the cash flow before you say the company has money. And do not put dividends among the expenses.",
      },
    ],
  },
  "us-accrual": {
    title: "Accrual, revenue and matching",
    lede: "Revenue is recorded when it is earned. An expense is recorded when the resource is used. The money can arrive in another month.",
    blocks: [
      {
        t: "p",
        text: "The accrual basis means the statements follow performance, not only the bank statement. The cash basis records first when the money moves. The US GAAP statements for Northline, Millworks, Harbor and Ledgerlane use accrual. Some smaller businesses may use the cash basis in their tax accounts. Those tax accounts are not automatically the company's GAAP close. The lesson does not mix them.",
      },
      {
        t: "p",
        text: "The revenue recognition principle, as the phrase is used in an introductory course, says that revenue is recognised when it is earned. The detailed rule is ASC 606 and comes later. Here a service company is enough: Harbor Studio LLC has done the design job for 4,500 dollars. The customer has to pay, and the only thing missing is the invoice. That is an accounts receivable and service revenue. If the customer had paid a year in advance, the amount would have been a liability until Harbor does the work.",
      },
      {
        t: "p",
        text: "Matching principle is the word textbooks use when an expense is put in the same period as the revenue it belongs with, or is spread over the time the resource is used. The FASB conceptual framework describes accrual accounting and that expenses are recognised when a resource is consumed or when they belong with revenue. The framework does not use matching as a paragraph that can override ASC 606. Use the word to think with, and look up the Codification when the case is unclear. The salary of 3,200 dollars that belongs to the month but is paid later is an accrued expense: an expense and a liability, no cash.",
      },
      {
        t: "table",
        caption: "Four situations. The adjustment that is not already a payment does not hit cash.",
        headers: ["Situation", "Type", "Example account"],
        rows: [
          ["Paid, not yet used", "Asset", "1400 Prepaid insurance"],
          ["Received, not yet earned", "Liability", "2300 Contract liability"],
          ["Used, not yet paid", "Liability", "2200 Accrued expenses"],
          ["Earned, not yet invoiced", "Receivable", "1100 Accounts receivable"],
        ],
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "The same four situations exist in Swedish accruals (periodisering). Prepaid insurance often sits on 1730, and an estimated cost can sit in group 2990. IFRS has the same accrual idea. The difference from Sweden is not the side of the entry. The difference is that an unlisted Swedish company on K2 or K3 does not apply ASC 606, and that K3 has its own chapter on revenue. The cash method in a small sole trader's books is a different framework and is not copied into Northline's statements.",
      },
      {
        t: "note",
        text: "An accrual is not a way to move the result into a year where it looks better. The item has to be explainable: what it is for, how the amount was calculated and when it reverses.",
      },
    ],
  },
  "us-tax": {
    title: "Sales tax, not VAT",
    lede: "The United States has no federal VAT. The state, and often the city, sets the sales tax. The seller collects the tax and holds a liability.",
    blocks: [
      {
        t: "p",
        text: "Sales tax is a tax on the buyer that the seller often collects and remits. There is no federal value added tax. Each state decides whether it has a sales tax, how high it is and whether services are taxable. Cities and districts often add their own tax, so two cities in the same state can have different combined rates. The 8 percent in the exercise is fictional for one place. Do not use it as the country's rate.",
      },
      {
        t: "p",
        text: "When Northline sells goods for 1,000 dollars plus 80 dollars of tax, revenue is 1,000 dollars. The 80 dollars are credited to sales tax payable. They are not sales revenue. When the tax is remitted, the liability and cash decrease. If Harbor buys supplies and pays sales tax itself, the tax is part of the expense or of the asset's cost. There is no general deduction for input tax the way there is in a VAT system. Use tax is the tax the buyer can owe when the seller did not collect sales tax, for example on a purchase from another state. The exercise does not compute use tax.",
      },
      {
        t: "p",
        text: "After South Dakota v. Wayfair in 2018, a state can require a seller to collect tax even without a physical shop in the state, called economic nexus. Many states have put the threshold around 100,000 dollars of sales. That is not a federal statute. Several states have removed an older condition about the number of transactions. The thresholds differ and they change. The lesson does not teach a list of states.",
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "Swedish VAT (moms) is a value added tax with output and input VAT. The rates are 25, 12 and 6 percent, plus what is exempt, and they are set nationally. Output VAT at 25 percent is often credited to 2611 and input VAT debited to 2641. The settlement is collected on 2650. Sales tax has no such settlement. IFRS countries outside the United States often have VAT, but IFRS does not say which rate a country must use. A Swedish company that sells to a US customer has to find out whether any state requires sales tax. That is a tax question alongside K3.",
      },
      {
        t: "note",
        text: "Do not record sales tax as revenue to make turnover look higher. And do not treat the tax on your own purchase as a receivable, unless a real refund exists.",
      },
    ],
  },
  "us-receivables": {
    title: "Receivables, payables and bad debts",
    lede: "The subledger shows which invoices the total is made of. The allowance captures the loss that does not yet have a name.",
    blocks: [
      {
        t: "p",
        text: "Accounts receivable, 1100, is what customers owe. The general ledger total has to agree with the customer subledger, invoice by invoice. Accounts payable, 2000, is what the company owes. The total has to agree with the supplier subledger. Northline, the retailer, has both. Harbor, the service company, has customer invoices for the jobs and supplier invoices for rent and other costs. Millworks has payables for materials. If the subledger does not agree with the general ledger, an item was booked wrong, a payment landed on the wrong invoice, or an entry was made straight to the control account.",
      },
      {
        t: "p",
        text: "The allowance method records an estimated credit loss before a specific invoice is written off. Debit 6300 Bad debt expense. Credit 1150 Allowance for doubtful accounts. 1150 is a contra-asset, with a credit balance. Net receivables, net realizable value in this context, are 1100 minus 1150. When a named receivable of 250 dollars is written off, 1150 is debited and 1100 is credited. Net receivables do not change. The direct write-off method, taking the expense only when the customer has failed, is normally not US GAAP if the loss can be estimated.",
      },
      {
        t: "p",
        text: "Since ASC 326, current expected credit losses, most companies have to estimate expected credit losses on receivables, not wait until the loss is incurred. An aging with historical loss rates, adjusted for how things look now and for a reasonable forecast, is a common approach. It is an estimate. The effective date differed between public and private companies, and older textbooks sometimes describe only the earlier incurred-loss model. The 900 dollars in the exercise are a given assumption, not a formula. The tax rules for when a loss may be deducted can differ from GAAP.",
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "In BAS, receivables are 1510 and payables are 2440. An allowance often sits as a contra account in the same group, and the expense in group 6350. The exact names of the subaccounts are in the company's chart. K3 writes receivables down when they are doubtful. That is not a copy of ASC 326. IFRS 9 has an expected-credit-loss model that is closer to the idea in ASC 326 than the old Swedish rule of thumb is, but the words and the exceptions are not identical. Do not copy an American percentage into a Swedish close.",
      },
      {
        t: "note",
        text: "A green tick on the subledger, without having seen both the list and the general ledger, is not a reconciliation. And do not write off a receivable against cash.",
      },
    ],
  },
  "us-inventory": {
    title: "Inventory: FIFO, LIFO and average",
    lede: "The same goods can give a different cost and a different inventory depending on which flow you assume. LIFO is allowed under US GAAP.",
    blocks: [
      {
        t: "p",
        text: "Northline Inc. is a retailer. The inventory is merchandise. In a perpetual system, 1200 Inventory is debited on purchase and cost of goods sold is recorded on sale. In a periodic system, purchases accumulate during the period and inventory is counted at the end. Both exist. The exercise uses the perpetual version. Millworks Inc. manufactures and would, in its own chart, split inventory into raw materials, work in progress and finished goods. The example chart keeps 1200 in the exercise so the numbers do not become a pretend standard. Harbor and Ledgerlane normally have no goods inventory. A SaaS company can in some cases capitalise costs to fulfil a contract under ASC 340-40. This lesson does not do that.",
      },
      {
        t: "p",
        text: "The cost-flow assumption is an assumption, not a requirement that the physical item leaves the shelf in that order. FIFO, first in first out, expenses the oldest purchases first. LIFO, last in first out, expenses the latest first. Weighted average uses an average. The numerical example is periodic and deliberately separate from the exercise's 1,500 dollars: ten units are bought at 10 dollars and ten at 14 dollars. Ten units are sold. FIFO gives a cost of 100 dollars and inventory of 140 dollars. LIFO gives a cost of 140 dollars and inventory of 100 dollars. The average is 12 dollars, so both the cost and the remaining inventory are 120 dollars. When prices rise, LIFO gives a higher cost, a lower profit and a lower inventory than FIFO.",
      },
      {
        t: "p",
        text: "LIFO is allowed under US GAAP, ASC 330. IFRS, IAS 2, does not allow LIFO. If a company uses LIFO on its tax return, the US tax rule usually called the LIFO conformity rule, in the Internal Revenue Code, requires that the company does not show a higher inventory under another method in its reports to owners or creditors. That is tax, and the lesson does not apply the rule. A moving average can also differ from the period's weighted average. The example is the period average after both purchases.",
      },
      {
        t: "p",
        text: "Inventory is written down when it is worth less than cost. After ASU 2015-11, inventory measured using FIFO or average cost is carried at the lower of cost and net realizable value. Inventory measured using LIFO or the retail inventory method stays at the lower of cost or market, which has a ceiling and a floor and is not the same number. An inventory write-down is not reversed under US GAAP, even if the value recovers. The exercise does not record the write-down.",
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "K3 is close to IAS 2. LIFO is not used in K3 and, in practice, not in K2. Look up inventory in the framework the company actually applies before you choose a method. Swedish merchandise is often recorded as purchases during the year and adjusted at the count against 1460 and 4960. That is a different technique from Northline's perpetual 1200 and 5000, but the lower of cost and net realizable value exists in both worlds. The Annual Accounts Act has that principle for current assets. A Swedish manufacturer splits inventory into raw materials, work in progress and finished goods, with change accounts in class 49.",
      },
      {
        t: "note",
        text: "Write the flow you used next to the figure. A FIFO inventory and a LIFO inventory are not the same asset just because the shelf looks the same. Do not mix the example's 100 dollars with the exercise's 1,500 dollars.",
      },
    ],
  },
  "us-assets": {
    title: "Equipment and depreciation",
    lede: "A machine is an asset. Depreciation spreads the cost. MACRS is tax, not the book method.",
    blocks: [
      {
        t: "p",
        text: "Millworks Inc. buys a machine for 12,000 dollars in cash. That amount is the historical cost. What is needed to get the machine in place and in the condition in which it will be used is included. Sales tax on the purchase is therefore part of the asset, unlike Swedish input VAT. Small outlays can be expensed at once under the company's materiality policy. US GAAP does not have a statutory minimum amount in dollars that applies to every company. Land is not depreciated. Buildings are. The exercise is a machine.",
      },
      {
        t: "p",
        text: "Straight-line depreciation spreads the cost in equal amounts per year. With no residual value, the annual expense is 12,000 / 5 = 2,400 dollars. Debit 6200 Depreciation expense. Credit 1550 Accumulated depreciation. 1500 stays. The carrying amount after year one is 9,600 dollars. Double-declining balance uses twice the straight-line rate on the carrying amount. The rate is 2 / 5 = 40 percent. Year one is 4,800 dollars. Year two is 40 percent of 7,200 dollars, which is 2,880 dollars. Textbooks sometimes switch to straight-line near the end so that the residual value is met. ASC 360 requires a systematic and rational method, not that particular formula.",
      },
      {
        t: "p",
        text: "MACRS is tax depreciation in the United States. Bonus depreciation is a tax write-off that Congress has raised, cut and phased out in turns. The lesson states no percentage, because it changes and because it is not the GAAP depreciation. The difference between book and tax can create deferred tax under ASC 740. That is not recorded here. If a long-lived asset to be held and used may not be recoverable from future cash flows, US GAAP has a two-step impairment test in ASC 360. IFRS, IAS 36, uses one step and can in some cases reverse an impairment. US GAAP does not reverse such an impairment for assets to be held and used. The test is not done in the exercise.",
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "In BAS, depreciation of equipment is often debited to 7832 and credited to 1229, while the cost stays on 1220. K2 allows the useful life of machinery and equipment to be set at five years. That is a simplification in that framework, not a number that applies to Millworks. K3 requires a building to be split into components with different consumption. Swedish tax depreciation of equipment, the main rule and the complementary rule, is tax and is not the same as depreciation in the accounts. The percentages have stood for a long time but they belong in the Income Tax Act, not in this exercise. MACRS is the US tax version of the same idea: tax beside the books.",
      },
      {
        t: "note",
        text: "Do not credit 1500 when you depreciate, if the company uses an accumulated depreciation account. Then the cost disappears and you can no longer see what the machine cost.",
      },
    ],
  },
  "us-adjust": {
    title: "Adjustments and the month-end close",
    lede: "The last entries of the month do not hit the bank. They move what has already happened into the right period.",
    blocks: [
      {
        t: "p",
        text: "Adjusting entries are the entries needed before the statements agree with accrual. The four situations are a prepaid expense, unearned or deferred revenue, an accrued expense and accrued revenue. Harbor pays 12,000 dollars for a year of insurance on 1 January. The whole amount is not January's expense. First 1400 is debited and 1000 is credited. At the end of January, 6100 is debited with 1,000 dollars and 1400 is credited. Cash does not move the second time.",
      },
      {
        t: "p",
        text: "Ledgerlane's annual subscription paid in advance is the mirror-image revenue and is recorded as a contract liability in the next lesson. Harbor's accrued salary from the beginner lesson is an accrued expense. Accrued revenue is work that has been done but not invoiced. What the adjustments share is that they are not a way to pay a bill. The payment has either already happened or has not happened yet.",
      },
      {
        t: "ul",
        items: [
          "Reconcile cash to the bank statement. What exists on only one side has to be explained.",
          "Reconcile 1100 to the customer subledger and 2000 to the supplier subledger.",
          "Record insurance, rent, salaries and similar items that belong to the month.",
          "Read the trial balance. Debit and credit have to be equal before the statements are prepared.",
          "A public company has external deadlines at the SEC. They depend on filer category. A private company does not have those deadlines, but it still needs a close that someone can explain.",
        ],
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "Swedish accruals use the same four situations. The insurance would have sat on 1730 and the insurance expense account, and an estimated audit fee on an accrued liability account. The Bookkeeping Act (bokföringslagen) requires transactions to be recorded on a current basis. It does not require every American month-end close checklist. IFRS has the same accrual idea. What is American here is the words prepaid, accrued and month-end close, not the idea that January should carry only January's insurance.",
      },
      {
        t: "note",
        text: "An adjustment that debits and credits cash for the same amount does nothing. If the money has already left the account, the other line should hit the asset or the liability, not the bank a second time.",
      },
    ],
  },
  "us-revenue": {
    title: "Revenue under ASC 606",
    lede: "Five steps. Revenue follows when the customer obtains control, not when the invoice or the cash happens to arrive.",
    blocks: [
      {
        t: "p",
        text: "ASC 606 governs revenue from contracts with customers. The five steps are: identify the contract with the customer, identify the performance obligations, determine the transaction price, allocate the price to the obligations, and recognise revenue when or as the company satisfies an obligation by transferring control. An obligation is satisfied over time if the customer simultaneously receives and consumes the benefit, if the customer controls the asset as it is created, or if the asset has no alternative use and the company has a right to payment for performance to date. Otherwise it is satisfied at a point in time. That sentence is a simplification of the guidance.",
      },
      {
        t: "p",
        text: "Ledgerlane Inc. sells a year of access to its service for 12,000 dollars, paid on 1 January. The lesson assumes there is a contract, a single performance obligation and no variable consideration, and that the access is satisfied over time. Then 2300 Contract liability is credited, not service revenue, on the day the cash arrives. Each month, 1,000 dollars move to 4100. Straight-line recognition fits an even service. It does not automatically fit if the contract also contains an implementation that is its own obligation, a discount that has to be allocated, or a licence with its own guidance. Principal versus agent, that is whether the company sells itself or arranges the sale, is not calculated here.",
      },
      {
        t: "p",
        text: "A contract asset is a right to consideration that depends on something other than the passage of time. Accounts receivable is used when the right is unconditional. Harbor's invoice that simply had not been sent was treated as a receivable in the earlier lesson, because the lesson said the right was unconditional. Do not switch to a contract asset out of habit, and do not call everything deferred revenue if the company has already performed. Older books say unearned revenue and deferred revenue. The ASC 606 language is contract liability for the obligation to perform when the payment has already arrived.",
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "IFRS 15 has largely the same five steps. Differences remain in the detail, for example some licences and impairment of costs to obtain or fulfil a contract. K3 has a revenue chapter, chapter 23 of BFNAR 2012:1. It is not ASC 606. If the chapters are renumbered, follow the heading on revenue. K2 is simpler and is not the five steps either. An unlisted Swedish company does not start applying ASC 606 just because it has read this lesson. Prepaid revenue in BAS sits in group 2970. 2300 in the example chart is the same idea, a different number.",
      },
      {
        t: "note",
        text: "Twelve months divided by twelve is a teaching device, not a conclusion you may draw without reading what the customer actually bought. If implementation is its own obligation, part of the price belongs there.",
      },
    ],
  },
  "us-leases": {
    title: "Leases under ASC 842",
    lede: "The lessee puts most contracts on the balance sheet as an asset and a liability. Finance and operating differ in the income statement, not by one of them disappearing from the balance sheet.",
    blocks: [
      {
        t: "p",
        text: "ASC 842 covers leases. For the lessee, the party that gets to use the asset, most contracts are recognised as a right-of-use asset and a lease liability. The liability is the present value of unpaid lease payments. The asset is the liability plus initial direct costs and prepayments, minus incentives. The exercise sets the present value at a given 27,000 dollars and assumes the other items are zero and that no payment is made at commencement. The discount rate is the rate implicit in the lease if it can be readily determined, otherwise the lessee's incremental borrowing rate. Non-public companies may elect a risk-free rate as a practical expedient. That is a policy choice, not a requirement, and the lesson does not compute a rate.",
      },
      {
        t: "p",
        text: "A lease of twelve months or less can be excluded if the lessee is not reasonably certain to exercise a purchase option. The election is made by class of underlying asset. The lease cost is then expensed, generally straight-line, and no liability is recognised for the future payments. That is an exception with conditions, not the main rule. The lessor, the party that rents the asset out, has a different model, with operating, sales-type and direct financing. It is not a mirror of the lessee's entry and it is not in the exercise.",
      },
      {
        t: "p",
        text: "The lessee classifies the contract as a finance lease or an operating lease. Both are on the balance sheet. A finance lease produces interest expense and amortisation of the asset, often with a higher cost at the start. An operating lease generally produces a single lease cost, often straight-line, even though the liability is accreted with the effective interest method in the background. Classification looks at, among other things, whether ownership transfers, whether a purchase option is reasonably certain, whether the term is a major part of the economic life, whether the present value is substantially all of the fair value, and whether the asset is specialised. ASC 842 does not keep the old bright lines of 75 percent and 90 percent as mandatory rules. They are still used as rules of thumb. Classification is a judgement.",
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "IFRS 16 has one lessee model: an asset and a liability, and in the income statement in practice interest and amortisation. IFRS 16 has an exemption for assets of low value. ASC 842 does not have a matching general exemption. Both have exemptions for short leases, with conditions that are not identical. K3 chapter 20 separates finance and operating leases for the lessee. An operating lease is often expensed as it runs, without recognising a liability for all future rents. That is closer to the older IAS 17 than to ASC 842. A group that reports under IFRS uses IFRS 16. Follow the framework the company actually applies. If K3 is renumbered, follow the heading on leases.",
      },
      {
        t: "note",
        text: "The 27,000 dollars in the exercise are a given present value. Do not invent an interest rate to make the entry look advanced. The next payment is a later entry.",
      },
    ],
  },
  "us-control": {
    title: "Internal control and SOX",
    lede: "SOX applies to companies that report to the SEC. The control that finds a missing invoice is useful in a private company too.",
    blocks: [
      {
        t: "p",
        text: "The Sarbanes-Oxley Act, SOX, is a US statute for companies that report to the SEC, mainly public companies. Section 302 means the chief executive and the chief financial officer certify the reports. Section 404(a) means management assesses internal control over financial reporting. Section 404(b) is the auditor's attestation of that control. Smaller and newer companies can be exempt from 404(b). Who is exempt depends on filer category, for example non-accelerated filers and emerging growth companies, and the thresholds have changed. The lesson does not teach a market-cap figure. In this lesson Northline is assumed to be such a reporting company. In the earlier lessons that did not matter. Harbor Studio LLC is private and does not have a SOX duty.",
      },
      {
        t: "p",
        text: "The framework companies usually refer to is COSO, Internal Control — Integrated Framework, updated in 2013. The five components are the control environment, risk assessment, control activities, information and communication, and monitoring. Approval, reconciliation and access rights are control activities. Segregation of duties means that the person who has custody of the asset, the person who records and the person who authorises should not be the same person without a counter-check. The statute does not say that exactly two people must sign at a particular dollar amount. For the companies it covers, it says that control over reporting has to exist and be assessed.",
      },
      {
        t: "ul",
        items: [
          "Reconcile cash to the bank statement, 1100 to the customer subledger and 2000 to the supplier subledger.",
          "A person who alone both enters invoices and pays them has no counter-check.",
          "A difference has to be explained. It should not be parked on a rounding account.",
          "A private company does not file a SOX report, but the same reconciliation is needed before anyone relies on the figure.",
          "COSO is a framework, not a chart of accounts and not a substitute for ASC 606 or ASC 842.",
        ],
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "Sweden does not have SOX. The Companies Act (aktiebolagslagen) and the Annual Accounts Act set duties for the board, a statutory audit for companies above certain thresholds, and a requirement that the records can be followed. The audit thresholds have changed, so do not memorise a single amount. The Bookkeeping Act requires vouchers and retention, not an American 404 report. A Swedish company can still use COSO as a way to describe its control. IFRS does not have a chapter called SOX. Internal control is governance around the figures, whether the framework is called US GAAP, IFRS or K3.",
      },
      {
        t: "note",
        text: "The control does not replace the entry. When the reconciliation finds the rent invoice of 1,800 dollars, it has to be recorded. That it was found is the point of the control.",
      },
    ],
  },
  "us-frameworks": {
    title: "Consolidation, the FASB and the differences",
    lede: "The Codification is the source. The group removes internal items. US GAAP, IFRS and K3 are three frameworks, not three translations.",
    blocks: [
      {
        t: "p",
        text: "The FASB issues US GAAP for nongovernmental entities. The authoritative text is the Accounting Standards Codification, the ASC. Changes are published as Accounting Standards Updates, ASUs, and folded into the Codification. ASC 230 is the cash flow statement, 330 inventory, 326 credit losses, 360 long-lived assets, 606 revenue, 730 research and development, 805 business combinations, 810 consolidation and 842 leases. The Private Company Council can offer alternatives a private company may elect, for example amortising goodwill. The election is not automatic, and it does not apply to public companies. State and local governments often follow GASB, the Governmental Accounting Standards Board. That is a different framework. The lessons are about companies.",
      },
      {
        t: "p",
        text: "ASC 810 says a parent consolidates a subsidiary when it has a controlling financial interest. In the ordinary voting model that is often a majority of the voting rights. Variable interest entities are consolidated by the primary beneficiary that has the power over the activities that most significantly affect the economics and that absorbs a significant share of the losses or the benefits. Both parts are required. The exercise is not a VIE assessment. It assumes Northline Inc. is already to include a wholly owned subsidiary. A noncontrolling interest is presented in equity, not as a liability. Goodwill is the excess of the consideration over the fair value of the net assets acquired. Public companies do not amortise goodwill. They test it for impairment. Private companies may elect amortisation. The exercise does not calculate goodwill.",
      },
      {
        t: "p",
        text: "Eliminations remove intercompany receivables, payables, sales and the parent's interest in the subsidiary's equity. An internal profit that is still in inventory has not been realised with a third party and is eliminated too. That last item is not in the exercise. The exercise only removes an internal receivable and an internal payable of 5,000 dollars. The line belongs on the consolidation worksheet. It is not a payment and it is not recorded as an ordinary voucher in the parent's legal-entity books, unless the company has a special routine for exactly that. The form in the exercise is the same so that debit and credit can be practised.",
      },
      {
        t: "table",
        caption: "An overview, not a checklist for a real close. The detail and the choices are in each framework.",
        headers: ["Topic", "US GAAP", "IFRS", "Sweden"],
        rows: [
          ["Inventory, LIFO", "Allowed, ASC 330", "Not allowed, IAS 2", "K3 is close to IAS 2. No LIFO. Merchandise often on 1460 and 4960"],
          ["Inventory write-down", "FIFO and average: lower of cost and net realizable value. Not reversed", "Lower of cost and net realizable value, and a reversal can be made", "The Annual Accounts Act's lower of cost and net realizable value. K3 is close to IFRS"],
          ["Leases, lessee", "ASC 842, two expense patterns, both on the balance sheet", "IFRS 16, one model, plus a low-value exemption", "K3 chapter 20, an operating lease often off the balance sheet"],
          ["Revenue", "ASC 606, five steps", "IFRS 15, largely the same five steps", "K2 and K3 have their own chapters. Not ASC 606"],
          ["Research", "ASC 730 expenses it. Some software can be capitalised under separate guidance", "IAS 38 can capitalise development when the conditions are met", "K3 can capitalise some development. K2 is stricter"],
          ["Chart of accounts", "No national standard", "No national standard", "BAS. Cash often 1930, receivables 1510, payables 2440"],
          ["VAT", "No federal VAT. Sales tax by state", "VAT exists in many IFRS countries. IFRS does not set the rate", "VAT at 25, 12 and 6 percent. Output often 2611, input 2641, settlement 2650"],
          ["Corporate tax", "Federal tax 21 percent plus state tax. ASC 740 for deferred tax", "IAS 12 for deferred tax", "Limited companies 20.6 percent. A sole trader does not pay that corporate tax"],
        ],
      },
      {
        t: "p",
        text: "The federal corporate tax rate of 21 percent applies to C corporations and has done so since the tax reform that took effect after 2017. State tax is added and can be deductible federally. The rate is statute and can change. The exercises record no tax. An LLC that has not elected to be taxed as a corporation does not pay that tax at entity level. The goodwill election, software capitalisation and ASC 326 are areas where the guidance has been updated. Read the topic if the case is not the lesson's simplification. Swedish corporate tax of 20.6 percent is the Swedish Tax Agency's rate for legal entities and belongs to the Swedish track.",
      },
      { t: "h", text: "Compared with Sweden/IFRS" },
      {
        t: "p",
        text: "The table is the comparison. Three things are easy to mix up. First, BAS is a chart of accounts and K2 and K3 are frameworks. The ASC is a framework without BAS. Second, an unlisted Swedish company may not switch to US GAAP in the legal entity just because an item looks like the American one. Groups that apply IFRS as adopted by the EU follow IFRS, and the legal entity follows the Annual Accounts Act. Third, sales tax, MACRS and the federal tax rate are tax. They change without ASC 606 changing. A housing cooperative on K3 is a special case in the Swedish track, not the template for Northline.",
      },
      {
        t: "note",
        text: "Use the table to know where to look something up, not as a quotation in a set of accounts. If two cells say different things, the next step is the text of the standard, not an average of the two.",
      },
    ],
  },
};
