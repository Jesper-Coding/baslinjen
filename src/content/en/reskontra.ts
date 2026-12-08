import type { JournalText, LessonText, QuestionText } from "./shape";

const bank = { id: "1930", label: "1930 Business account (Företagskonto)" };
const kund = { id: "1510", label: "1510 Accounts receivable (Kundfordringar)" };
const lev = { id: "2440", label: "2440 Accounts payable (Leverantörsskulder)" };
const fors = { id: "3001", label: "3001 Domestic sales, 25% VAT (Försäljning inom Sverige, 25 % moms)" };
const utMoms = { id: "2611", label: "2611 Output VAT, 25% (Utgående moms, 25 %)" };
const inMoms = { id: "2641", label: "2641 Deductible input VAT (Debiterad ingående moms)" };
const kontor = { id: "6110", label: "6110 Office supplies (Kontorsmateriel)" };
const it = { id: "6540", label: "6540 IT services (IT-tjänster)" };
const varor = { id: "4010", label: "4010 Purchases of goods for resale in Sweden (Inköp av handelsvaror i Sverige)" };
const ned = { id: "1519", label: "1519 Write-down of accounts receivable (Nedskrivning av kundfordringar)" };
const befarad = { id: "6352", label: "6352 Anticipated losses on accounts receivable (Befarade förluster på kundfordringar)" };
const konstaterad = { id: "6351", label: "6351 Confirmed losses on accounts receivable (Konstaterade förluster på kundfordringar)" };
const ater = { id: "3950", label: "3950 Recovered receivables previously written off (Återvunna, tidigare avskrivna kundfordringar)" };
const ranta = { id: "8313", label: "8313 Interest income on current receivables (Ränteintäkter från kortfristiga fordringar)" };
const rantaLev = { id: "8422", label: "8422 Late-payment interest on accounts payable (Dröjsmålsräntor för leverantörsskulder)" };
const avgift = { id: "3590", label: "3590 Other recharged costs (Övriga fakturerade kostnader)" };
const el = { id: "5020", label: "5020 Electricity (El)" };
const ejAnkomna = { id: "2995", label: "2995 Supplier invoices not yet received (Ej ankomna leverantörsfakturor)" };

export const reskontraJournalExercisesEn: Record<string, JournalText> = {
  "j-rk-kund-betalar": {
    title: "A customer pays an open invoice",
    prompt:
      "Måne Studio AB, a fictional company, pays 6,250 kr into the business account. The amount is invoice K-1048 and is already an account receivable. Book the payment. Do not book revenue or VAT (moms) again.",
    explanation:
      "The business account increases with a debit. The receivable decreases with a credit. K-1048 is closed in the customer ledger (kundreskontran). The general ledger only sees 1510, not the invoice number.",
    accountLabels: [bank, kund, fors, utMoms, lev],
  },
  "j-rk-lev-betalas": {
    title: "Pay an open supplier invoice",
    prompt:
      "Invoice L-220 from the fictional company Kontor & Papper AB is already booked as a liability, 10,000 kr. It is paid from the business account. Book the payment, not the cost a second time.",
    explanation:
      "The accounts payable balance decreases with a debit and the bank decreases with a credit. L-220 is closed in the supplier ledger (leverantörsreskontran). After that, 2440 should agree with the invoices that remain.",
    accountLabels: [lev, bank, kontor, inMoms, kund],
  },
  "j-rk-kundfaktura": {
    title: "Customer invoice, 25 percent",
    prompt:
      "Solbacken Handel AB invoices the fictional company Kajsa Lind Design AB for goods: 8,000 kr plus 25 percent VAT. The customer has not paid. Book the receivable, the sale and the output VAT.",
    explanation:
      "8,000 × 0.25 = 2,000. The customer is to pay 10,000 kr, so 1510 is debited with the gross amount. Revenue of 8,000 kr is credited to 3001. The VAT is a liability and is credited to 2611. The same 10,000 kr is added as an open item in the customer ledger.",
    accountLabels: [kund, fors, utMoms, bank, inMoms, lev],
  },
  "j-rk-kund-ocr": {
    title: "A payment for an invoice already recorded",
    prompt:
      "Kajsa Lind Design AB pays 10,000 kr. The invoice is already booked as a receivable, with revenue and VAT. Book only the payment.",
    explanation:
      "The money increases 1930. The receivable decreases 1510. Crediting 3001 and 2611 again would count the sale twice. The OCR reference is used to point out the right invoice in the subsidiary ledger. It is not an account.",
    accountLabels: [bank, kund, fors, utMoms, lev],
  },
  "j-rk-kundfaktura-stor": {
    title: "A larger customer invoice",
    prompt:
      "A new invoice to the fictional company Hedvig & Holm AB: 24,000 kr plus 25 percent VAT. No payment. Book the receivable, the revenue and the output VAT.",
    explanation:
      "24,000 × 0.25 = 6,000. The gross amount is 30,000 kr. The debit to 1510 is 30,000 kr. The credit is 24,000 kr on 3001 and 6,000 kr on 2611.",
    accountLabels: [kund, fors, utMoms, bank, lev, inMoms],
  },
  "j-rk-lev-kontor": {
    title: "Supplier invoice, office supplies",
    prompt:
      "Kontor & Papper AB sends an invoice: office supplies of 2,400 kr plus 25 percent VAT. It is not paid. In this example the VAT is deductible. Book the cost, the input VAT and the liability.",
    explanation:
      "2,400 × 0.25 = 600. The cost excluding VAT is debited to 6110. Input VAT is debited to 2641. The full 3,000 kr is credited to 2440 and becomes an open item in the supplier ledger.",
    accountLabels: [kontor, inMoms, lev, bank, utMoms, fors],
  },
  "j-rk-lev-varor": {
    title: "Purchase of goods for resale on invoice",
    prompt:
      "Nordlampa AB, a fictional company, invoices goods for resale: 40,000 kr plus 25 percent VAT. The invoice is approved (attesterad) and unpaid. Book the purchase, the VAT and the accounts payable.",
    explanation:
      "40,000 × 0.25 = 10,000. The net amount is debited to 4010, the VAT to 2641 and the gross 50,000 kr is credited to 2440. Approval (attest) is the sign-off before payment. It is not a line of its own in the voucher.",
    accountLabels: [varor, inMoms, lev, bank, kontor, utMoms],
  },
  "j-rk-lev-betala-kontor": {
    title: "Pay the office invoice",
    prompt:
      "The office invoice of 3,000 kr is already booked on 2440. It is paid on the due date from the business account. Book the payment.",
    explanation:
      "The liability decreases. The cost and the VAT were booked when the invoice was recorded. A second debit to 6110 would double the cost.",
    accountLabels: [lev, bank, kontor, inMoms, kund],
  },
  "j-rk-kredit-kund": {
    title: "Credit note to a customer",
    prompt:
      "A customer receives a credit note for returned goods: 6,000 kr plus 25 percent VAT. The original invoice is already booked and still unpaid. Book the credit note.",
    explanation:
      "6,000 × 0.25 = 1,500. The gross amount of 7,500 kr reduces the receivable. Revenue and output VAT decrease by the same amounts they increased by on the sale. This is not a bad debt.",
    accountLabels: [fors, utMoms, kund, bank, inMoms, lev],
  },
  "j-rk-delbet-kund": {
    title: "Part payment from a customer",
    prompt:
      "The customer pays 4,000 kr of a larger open invoice. The rest is to remain open. Revenue is already booked. Book only the part that was paid.",
    explanation:
      "1510 decreases by 4,000 kr. The invoice is not closed in the subsidiary ledger. The remaining amount is still an open item, and there is no loss to book.",
    accountLabels: [bank, kund, fors, utMoms, lev],
  },
  "j-rk-kredit-lev": {
    title: "Credit note from a supplier",
    prompt:
      "Bryggan IT AB, a fictional company, sends a credit note for an IT service: 3,200 kr plus 25 percent VAT. The original invoice is a liability and the VAT was deductible. Book the credit note.",
    explanation:
      "3,200 × 0.25 = 800. The liability decreases by 4,000 kr. The cost and the input VAT decrease. Debiting 2641 again would increase the deduction, although the document is a credit note.",
    accountLabels: [lev, it, inMoms, bank, utMoms, fors],
  },
  "j-rk-delbet-lev": {
    title: "Part payment to a supplier",
    prompt:
      "A supplier liability of 7,500 kr is already booked. Solbacken pays 5,000 kr from the business account. The rest stays open. Book the part payment.",
    explanation:
      "2440 decreases by what was actually paid, 5,000 kr. The open amount in the supplier ledger becomes 2,500 kr. The cost is not touched.",
    accountLabels: [lev, bank, varor, inMoms, kund],
  },
  "j-rk-en-betalning": {
    title: "One payment for two invoices",
    prompt:
      "Björkströms Café AB pays 20,000 kr. The amount covers two invoices already booked, 12,500 kr and 7,500 kr. Book one voucher with the whole amount on 1510. The split across invoices is done in the subsidiary ledger, not as two credit lines here.",
    explanation:
      "The general ledger gets one credit to 1510 of 20,000 kr. The customer ledger closes both invoices. The subsidiary ledger total decreases by the same amount as 1510. Revenue is already booked.",
    accountLabels: [bank, kund, fors, utMoms, lev],
  },
  "j-rk-for-mycket": {
    title: "The customer pays too much",
    prompt:
      "Måne Studio AB has an open invoice of 6,250 kr and pays 7,000 kr. Book the whole payment against the receivable. The surplus is not a revenue account.",
    explanation:
      "The full 7,000 kr is credited to 1510. The invoice of 6,250 kr is closed, and the customer has a credit balance of 750 kr in the subsidiary ledger. That credit balance is not a new sale.",
    accountLabels: [bank, kund, fors, utMoms, lev],
  },
  "j-rk-aterbetalning": {
    title: "Refund a credit balance",
    prompt:
      "A customer has a credit balance of 750 kr in the customer ledger. The balance has already reduced 1510. Refund 750 kr from the business account.",
    explanation:
      "The refund debits 1510, so the credit balance disappears, and credits 1930. No revenue and no VAT changes. The VAT belonged to the original invoice.",
    accountLabels: [kund, bank, fors, utMoms, lev],
  },
  "j-rk-ranta": {
    title: "Interest invoice to a customer",
    prompt:
      "Solbacken invoices Björkströms Café AB for late-payment interest of 360 kr and an agreed reminder fee of 60 kr. In the example both amounts are without VAT. The late-payment compensation of 450 kr is not included. Book the receivable, the interest income and the fee.",
    explanation:
      "360 + 60 = 420. The receivable is debited to 1510, so the item appears in the customer ledger. The interest is credited to 8313. The reminder fee is credited to 3590. There is no VAT line in this example.",
    accountLabels: [kund, ranta, avgift, fors, utMoms, bank],
  },
  "j-rk-ranta-lev": {
    title: "Late-payment interest to a supplier",
    prompt:
      "A supplier has added 275 kr of late-payment interest. The amount is given in the exercise and is not to be recalculated. The interest is not paid. Book the cost and increase accounts payable.",
    explanation:
      "Late-payment interest on a supplier liability is debited to 8422 and credited to 2440, so it stays in the supplier ledger until it is paid. 275 kr is an example amount, not a statutory cap.",
    accountLabels: [rantaLev, lev, bank, inMoms, kontor],
  },
  "j-rk-ranta-betalas": {
    title: "The customer pays interest and the fee",
    prompt:
      "Björkströms Café AB pays the interest invoice of 420 kr. It is already on 1510. Book the payment.",
    explanation: "The bank increases and the receivable decreases. The interest and the fee were booked when the interest invoice was issued.",
    accountLabels: [bank, kund, ranta, avgift, utMoms],
  },
  "j-rk-befarad": {
    title: "Anticipated loss, excluding VAT",
    prompt:
      "An unpaid invoice is 10,000 kr including VAT, of which 8,000 kr is the net amount and 2,000 kr is VAT already reported. The loss is not confirmed. Write down the net amount. Do not touch 1510 or output VAT.",
    explanation:
      "An anticipated loss debits 6352 and credits 1519 with the amount excluding VAT. 1510 stays at 10,000 kr, so the customer ledger still agrees with the general ledger. VAT is not adjusted until the loss is confirmed.",
    accountLabels: [befarad, ned, kund, utMoms, konstaterad, bank],
  },
  "j-rk-konstaterad": {
    title: "Confirmed customer loss",
    prompt:
      "An invoice of 20,000 kr including 25 percent VAT is a confirmed customer loss (konstaterad kundförlust). The net amount is 16,000 kr. No write-down was booked earlier, and the VAT has already been reported under the invoice method (fakturametoden). Remove the receivable, and book the cost and the reduction of output VAT.",
    explanation:
      "16,000 + 4,000 = 20,000. The cost excluding VAT is debited to 6351. Output VAT decreases through a debit to 2611, at the same rate as on the invoice, not through 2641. The whole receivable is credited to 1510 and removed from the customer ledger. The rule for when a loss is confirmed should be checked against the Swedish Tax Agency (Skatteverket).",
    accountLabels: [konstaterad, utMoms, kund, befarad, ned, inMoms],
  },
  "j-rk-atervunnen": {
    title: "The customer pays after the write-off",
    prompt:
      "The customer later pays the whole written-off invoice, 20,000 kr, into the business account. The loss was booked on 6351 at 16,000 kr and the VAT of 4,000 kr had already been reduced. Book the payment, the recovered receivable and the VAT again.",
    explanation:
      "The money debits 1930. The net amount is credited to 3950, which BAS uses for recovered receivables that were previously written off. The VAT of 4,000 kr is credited to 2611 so that it is reported again. If the loss was booked in the same year, the company's routine may instead be to reverse 6351. This exercise uses 3950.",
    accountLabels: [bank, ater, utMoms, kund, konstaterad, inMoms],
  },
  "j-rk-ratt-intakt": {
    title: "A payment that was posted to revenue",
    prompt:
      "A payment of 5,000 kr was credited to 3001. The invoice is already closed in the customer ledger, and the bank agrees. Revenue and VAT were booked when the invoice was sent. Move 5,000 kr from revenue to the receivable.",
    explanation:
      "A debit to 3001 removes the duplicated revenue. A credit to 1510 reduces the receivable, so the general ledger catches up with the subsidiary ledger. The bank is not touched. The difference was 5,000 kr, not a new transaction.",
    accountLabels: [fors, kund, utMoms, bank, lev],
  },
  "j-rk-ratt-kostnad": {
    title: "A payment that was posted to the cost",
    prompt:
      "A payment of 4,000 kr to a supplier was debited to 6540 instead of 2440. The invoice is closed in the supplier ledger. The bank agrees. Correct the general ledger.",
    explanation:
      "2440 is debited so the liability decreases in the general ledger, in step with the subsidiary ledger. 6540 is credited so the mistaken extra cost disappears. The payment has already been credited to 1930.",
    accountLabels: [lev, it, bank, inMoms, kontor],
  },
  "j-rk-kredit-saknas": {
    title: "A credit note missing from the general ledger",
    prompt:
      "A credit note of 2,000 kr plus 25 percent VAT is in the customer ledger but was never posted in the general ledger. Book it now.",
    explanation:
      "2,000 × 0.25 = 500. Once the voucher is posted, 1510 decreases by 2,500 kr, the same amount the subsidiary ledger has already decreased by. Revenue and output VAT decrease as well.",
    accountLabels: [fors, utMoms, kund, bank, inMoms],
  },
  "j-rk-upplupet": {
    title: "Electricity with no invoice at the close",
    prompt:
      "At the close on 31 December the electricity invoice for December is missing. An estimate is 3,000 kr excluding VAT. There is no invoice to put in the supplier ledger. Book the cost against supplier invoices not yet received, with no VAT line.",
    explanation:
      "The cost belongs to December, so 5020 is debited. The other account is 2995, not 2440. The supplier ledger can then still agree with 2440. With no invoice, no input VAT is booked in this example.",
    accountLabels: [el, ejAnkomna, lev, inMoms, bank],
  },
  "j-rk-faktura-kommer": {
    title: "The electricity invoice arrives in January",
    prompt:
      "In January the invoice arrives: electricity of 3,200 kr plus 25 percent VAT, so 4,000 kr to pay. The accrual from the close is 3,000 kr on 2995. The invoice is recorded in the supplier ledger. Reverse the accrual, book the difference and the VAT, and put the liability on 2440.",
    explanation:
      "3,200 × 0.25 = 800. The accrual of 3,000 kr is debited away. A further 200 kr of cost is debited to 5020. The VAT of 800 kr is debited to 2641. The full 4,000 kr is credited to 2440, the same amount as the open item in the subsidiary ledger. Debit and credit are 4,000 kr.",
    accountLabels: [ejAnkomna, el, inMoms, lev, bank, utMoms],
  },
  "j-rk-faktura-inne": {
    title: "An invoice that is already in the subsidiary ledger",
    prompt:
      "A goods invoice is dated in December, received before the close and recorded in the supplier ledger: 8,000 kr plus 25 percent VAT. Book it as accounts payable, not as an accrued cost.",
    explanation:
      "The invoice is in the subsidiary ledger, so the other side is 2440 with 10,000 kr. 2995 is used when the invoice has not arrived. The net 8,000 kr is debited to 4010 and the VAT of 2,000 kr is debited to 2641.",
    accountLabels: [varor, inMoms, lev, ejAnkomna, bank, el],
  },
  "j-rk-mar-kund": {
    title: "March: customer invoice K-1100",
    prompt:
      "On 3 March Solbacken invoices Björkströms Café AB, invoice K-1100: goods of 20,000 kr plus 25 percent VAT. No payment. Book the invoice.",
    explanation:
      "20,000 × 0.25 = 5,000. K-1100 is added as an open item of 25,000 kr in the customer ledger, and 1510 increases by the same amount.",
    accountLabels: [kund, fors, utMoms, bank, lev],
  },
  "j-rk-mar-lev": {
    title: "March: supplier invoice L-310",
    prompt:
      "On 10 March invoice L-310 arrives from Kontor & Papper AB: office supplies of 1,600 kr plus 25 percent VAT. It is approved and unpaid. The VAT is deductible in the example. Book the invoice.",
    explanation:
      "1,600 × 0.25 = 400. L-310 stays open at 2,000 kr. The cost is 1,600 kr on 6110, the VAT is 400 kr on 2641 and the liability is 2,000 kr on 2440.",
    accountLabels: [kontor, inMoms, lev, bank, fors, utMoms],
  },
  "j-rk-mar-del": {
    title: "March: part payment on K-1100",
    prompt:
      "On 18 March Björkströms Café AB pays 10,000 kr on K-1100. The invoice was 25,000 kr and is not paid in full. Book the part payment.",
    explanation:
      "1510 decreases by 10,000 kr. K-1100 remains an open item. The revenue of 20,000 kr and the VAT of 5,000 kr have been there since 3 March.",
    accountLabels: [bank, kund, fors, utMoms, lev],
  },
  "j-rk-mar-kredit": {
    title: "March: credit note on K-1100",
    prompt:
      "On 25 March Björkströms Café AB is credited for goods returned on K-1100: 4,000 kr plus 25 percent VAT. Book the credit note.",
    explanation:
      "4,000 × 0.25 = 1,000. The receivable decreases by 5,000 kr. After the part payment of 10,000 kr and this credit, 10,000 kr remains of the original 25,000 kr.",
    accountLabels: [fors, utMoms, kund, bank, inMoms],
  },
};

export const reskontraQuestionsEn: Record<string, QuestionText> = {
  "q-rk-vad-1": {
    prompt: "What should the total of open customer invoices agree with?",
    choices: [
      { id: "a", text: "1510 Accounts receivable (Kundfordringar) in the general ledger." },
      { id: "b", text: "2440 Accounts payable." },
      { id: "c", text: "3001 Sales, including invoices paid during the year." },
      { id: "d", text: "1930 Business account." },
    ],
    explanation:
      "The customer ledger is the specification behind 1510. The supplier ledger is reconciled in the same way to 2440. Revenue and the bank are other accounts.",
  },
  "q-rk-vad-2": {
    prompt: "The customer ledger shows 43,750 kr and 1510 shows 43,750 kr. What does that mean?",
    choices: [
      { id: "a", text: "The list and the general ledger agree. It does not mean the invoices have been paid." },
      { id: "b", text: "Every customer has paid." },
      { id: "c", text: "The company should book 43,750 kr once more, so the total appears in two places." },
      { id: "d", text: "The VAT has been paid to the Swedish Tax Agency." },
    ],
    explanation:
      "A reconciliation checks that two summaries show the same thing. Open items are unpaid. A new voucher for the same total would double the receivable.",
  },
  "q-rk-vad-3": {
    prompt: "Why is it not enough to look only at the balance of 1510?",
    choices: [
      { id: "a", text: "The balance does not say which customer or which invoice the amount consists of, and a mismatched payment can hide inside the total." },
      { id: "b", text: "1510 is used only by a sole trader." },
      { id: "c", text: "The general ledger is not allowed to contain accounts receivable." },
      { id: "d", text: "The subsidiary ledger replaces the vouchers." },
    ],
    explanation:
      "The general ledger has the control account. The subsidiary ledger has the invoice, the customer, the due date and the open amount. A payment on the wrong invoice can leave the balance right and still produce the wrong reminder.",
  },
  "q-rk-kund-1": {
    prompt: "A customer invoice is 8,000 kr plus 25 percent VAT. What should the customer pay?",
    choices: [
      { id: "a", text: "10,000 kr." },
      { id: "b", text: "8,000 kr." },
      { id: "c", text: "2,000 kr." },
      { id: "d", text: "8,200 kr." },
    ],
    explanation:
      "8,000 × 0.25 = 2,000. The gross amount is 10,000 kr. That is the amount debited to 1510 and left open in the customer ledger.",
  },
  "q-rk-kund-2": {
    prompt: "Where is output VAT at 25 percent booked when the customer invoice is issued?",
    choices: [
      { id: "a", text: "As a credit to 2611. Revenue on 3001 is excluding VAT." },
      { id: "b", text: "As a debit to 2641." },
      { id: "c", text: "Together with the revenue, all of it on 3001." },
      { id: "d", text: "Nowhere until the customer pays, under the invoice method used in this track." },
    ],
    explanation:
      "This track uses the invoice method (fakturametoden). VAT is reported when the invoice is booked, as a credit to 2611. 2641 is input VAT. The year-end method (bokslutsmetoden) is a different rule and is not used in the exercises.",
  },
  "q-rk-kund-3": {
    prompt: "What is the OCR reference used for in this lesson?",
    choices: [
      { id: "a", text: "To match the payment to the right invoice in the customer ledger. It is not an accounting account." },
      { id: "b", text: "To calculate the VAT." },
      { id: "c", text: "To replace approval of supplier invoices." },
      { id: "d", text: "To show that the amount is right even when it differs from the invoice." },
    ],
    explanation:
      "The reference points out the invoice. Amount, customer and reference should agree. If the amount differs, the items should not be forced together. The entry itself is still a debit to 1930 and a credit to 1510.",
  },
  "q-rk-lev-1": {
    prompt: "An IT invoice is 8,000 kr plus 2,000 kr of VAT and is unpaid. Which account is credited, and with how much?",
    choices: [
      { id: "a", text: "2440 with 10,000 kr." },
      { id: "b", text: "2440 with 8,000 kr." },
      { id: "c", text: "6540 with 10,000 kr." },
      { id: "d", text: "1930 with 10,000 kr." },
    ],
    explanation:
      "The accounts payable amount is the gross amount. The cost is debited excluding VAT and the input VAT is debited to 2641, if it is deductible. The payment credits 1930 only when it is made.",
  },
  "q-rk-lev-2": {
    prompt: "What is approval (attest) in the supplier flow?",
    choices: [
      { id: "a", text: "A sign-off before the invoice is paid. It is not an accounting line of its own." },
      { id: "b", text: "The payment itself from 1930." },
      { id: "c", text: "A credit to 2440." },
      { id: "d", text: "The VAT return." },
    ],
    explanation:
      "Coding (kontering) chooses the accounts. Approval means someone with authority to approve has done so. The voucher records the liability, the cost and the VAT. The payment comes later and debits 2440.",
  },
  "q-rk-lev-3": {
    prompt: "The invoice is booked. What happens to the cost when it is paid?",
    choices: [
      { id: "a", text: "Nothing. The payment debits 2440 and credits 1930." },
      { id: "b", text: "The cost is debited once more." },
      { id: "c", text: "Input VAT is booked only now." },
      { id: "d", text: "2440 is credited, so the liability increases." },
    ],
    explanation:
      "The cost and the VAT belong to the invoice. The payment reduces the liability and the bank. The open item is closed in the subsidiary ledger.",
  },
  "q-rk-kredit-1": {
    prompt: "How does a customer credit note at 25 percent affect output VAT?",
    choices: [
      { id: "a", text: "2611 is debited with the VAT on the credit note, so the liability to the state decreases." },
      { id: "b", text: "2611 is credited once more." },
      { id: "c", text: "2641 is debited." },
      { id: "d", text: "The VAT is left unchanged until the year ends." },
    ],
    explanation:
      "The credit note mirrors the original invoice. The net amount debits 3001, the VAT debits 2611 and the gross amount credits 1510. The open item in the subsidiary ledger decreases by the gross amount.",
  },
  "q-rk-kredit-2": {
    prompt: "A customer pays part of an invoice. What should the subsidiary ledger show afterwards?",
    choices: [
      { id: "a", text: "The invoice remains an open item, for the amount that was not paid." },
      { id: "b", text: "The whole invoice is closed, and the rest becomes a customer loss." },
      { id: "c", text: "The rest is booked as new revenue." },
      { id: "d", text: "The VAT is recalculated on the amount paid and revenue is reduced." },
    ],
    explanation:
      "The part payment credits 1510 with what came in. The rest is still a receivable. A loss needs its own assessment, and the revenue was booked when the invoice was issued.",
  },
  "q-rk-kredit-3": {
    prompt: "A supplier credit note relates to a cost whose VAT was deductible. What happens to 2641?",
    choices: [
      { id: "a", text: "2641 is credited with the VAT on the credit note." },
      { id: "b", text: "2641 is debited again." },
      { id: "c", text: "2641 is replaced by 2611." },
      { id: "d", text: "Nothing. Only 2440 moves, by the net amount." },
    ],
    explanation:
      "The credit note reduces the liability by the gross amount, the cost by the net amount and the input VAT by the VAT amount. 2440 is debited, 6540 or another cost account is credited, and 2641 is credited.",
  },
  "q-rk-match-1": {
    prompt: "One payment covers two invoices. What is true of the general ledger and the subsidiary ledger?",
    choices: [
      { id: "a", text: "1510 can be credited with the total. The subsidiary ledger closes each invoice on its own." },
      { id: "b", text: "The general ledger must have an account of its own for each invoice." },
      { id: "c", text: "Only the oldest invoice may be closed. The rest is interest." },
      { id: "d", text: "The total is credited to 3001." },
    ],
    explanation:
      "The control account holds the total. The specification holds the invoice numbers. Revenue is already included from when the invoices were issued.",
  },
  "q-rk-match-2": {
    prompt: "The customer pays 7,000 kr on an invoice of 6,250 kr. What is the surplus?",
    choices: [
      { id: "a", text: "A credit balance of 750 kr in the customer ledger, not revenue." },
      { id: "b", text: "Revenue of 750 kr on 3001." },
      { id: "c", text: "Output VAT of 750 kr." },
      { id: "d", text: "A supplier liability." },
    ],
    explanation:
      "The whole payment is credited to 1510. The invoice is closed and 750 kr becomes a credit balance on that customer. A refund debits 1510 and credits 1930.",
  },
  "q-rk-match-3": {
    prompt: "An advance arrives before any invoice exists. Where should it not be booked?",
    choices: [
      { id: "a", text: "Not as an open invoice on 1510. There is no invoice in the customer ledger to reconcile." },
      { id: "b", text: "Not on the bank." },
      { id: "c", text: "Not at all. An advance waits until the annual report, with no voucher." },
      { id: "d", text: "Always as a confirmed customer loss." },
    ],
    explanation:
      "Without an invoice there is no open item in the customer ledger. Advances from customers sit in group 2420. VAT can become chargeable when the advance is received. That timing should be checked against the Swedish Tax Agency, and the exercises therefore do not book the advance. Account 2429 is the usual detail account for other customer advances.",
  },
  "q-rk-ink-1": {
    prompt: "No interest rate was agreed. How is late-payment interest set under the Swedish Interest Act (räntelagen)?",
    choices: [
      { id: "a", text: "The reference rate plus 8 percentage points. The reference rate is set every half-year and must be checked." },
      { id: "b", text: "Always 10 percent, whatever the year." },
      { id: "c", text: "Always 60 kr, whatever the invoice amount." },
      { id: "d", text: "The corporate tax rate of 20.6 percent." },
    ],
    explanation:
      "Section 6 of the Interest Act uses the reference rate under section 9 plus 8 percentage points when no other interest applies. For 1 July–31 December 2026 the reference rate is 2.00 percent, so the example uses 10 percent. The base can be different next half-year.",
  },
  "q-rk-ink-2": {
    prompt: "The debtor is another business. Which late-payment compensation does the statute describe, and which you should check before charging it?",
    choices: [
      { id: "a", text: "450 kr. The lower reminder and collection fees may then be charged only to the extent they exceed 450 kr." },
      { id: "b", text: "450 kr even when the customer is a consumer." },
      { id: "c", text: "60 kr is the late-payment compensation between businesses." },
      { id: "d", text: "The statute has no separate compensation." },
    ],
    explanation:
      "Section 4 a of the 1981:739 Act sets late-payment compensation at 450 kr between traders when late-payment interest runs on goods or a service. Section 5 limits reminder and collection fees against that compensation. The amount does not apply against a consumer and it can change.",
  },
  "q-rk-ink-3": {
    prompt: "In the example the interest invoice is 360 kr of interest and a 60 kr reminder fee. What is true?",
    choices: [
      { id: "a", text: "The interest is credited to 8313 and the fee to 3590. The example has no VAT line. Interest is calculated on the invoice including VAT, not on the fee." },
      { id: "b", text: "Both amounts are output VAT." },
      { id: "c", text: "The 60 kr is booked on 6351 as a customer loss." },
      { id: "d", text: "Interest is calculated on the reminder fee." },
    ],
    explanation:
      "360 + 60 = 420 kr on 1510. Late-payment interest is normally not a VATable supply. If the fee is instead payment for a service, the VAT treatment can differ, so that point is checked against the Swedish Tax Agency. The Swedish Consumer Agency (Konsumentverket) describes that interest is not charged on the reminder fee itself.",
  },
  "q-rk-forlust-1": {
    prompt: "A receivable is judged doubtful, but the loss is not confirmed. What is booked?",
    choices: [
      { id: "a", text: "Debit 6352 and credit 1519, for the amount excluding VAT. 1510 and 2611 are not touched." },
      { id: "b", text: "Debit 2611 and credit 1510 for the whole gross amount." },
      { id: "c", text: "Credit 3001 for the gross amount." },
      { id: "d", text: "Nothing until the customer has paid." },
    ],
    explanation:
      "The write-down sits on 1519 so the customer ledger can still agree with 1510. VAT must not be reduced on a receivable that is only doubtful. The net receivable in the balance sheet is 1510 minus 1519.",
  },
  "q-rk-forlust-2": {
    prompt: "When may output VAT be reduced for a customer loss?",
    choices: [
      { id: "a", text: "When the loss is confirmed and the VAT has already been reported. The same VAT rate as on the original invoice. The rule should be checked." },
      { id: "b", text: "As soon as the invoice is one day overdue." },
      { id: "c", text: "Already at the anticipated write-down." },
      { id: "d", text: "Never. The VAT remains even after a bankruptcy with no dividend." },
    ],
    explanation:
      "The Swedish Tax Agency requires a confirmed loss, for example that the customer cannot pay. The reduction debits 2611, not 2641. The 1,000 kr threshold and the eight-month period in the agency's example of a debt that is practically impossible to collect can change.",
  },
  "q-rk-forlust-3": {
    prompt: "The customer and the company disagree about the price. How is the receivable corrected?",
    choices: [
      { id: "a", text: "With a credit note or another adjustment invoice. That is not, by itself, a confirmed customer loss." },
      { id: "b", text: "With a debit to 6351 and a debit to 2611, and no credit note." },
      { id: "c", text: "By deleting the invoice from the subsidiary ledger with no voucher." },
      { id: "d", text: "With a credit to 3950 before anything has been written off." },
    ],
    explanation:
      "A price reduction is a change to the sale. The Swedish Tax Agency distinguishes that from a customer loss. 3950 is used when a receivable that was previously written off is paid.",
  },
  "q-rk-av-1": {
    prompt: "The customer ledger shows 26,250 kr and 1510 shows 31,250 kr. What is the next step?",
    choices: [
      { id: "a", text: "Find the difference of 5,000 kr. It should not be left, or posted to a suspense account, without an explanation." },
      { id: "b", text: "Accept both figures. The subsidiary ledger does not need to agree with the general ledger." },
      { id: "c", text: "Credit 3001 with 31,250 kr." },
      { id: "d", text: "Write off 26,250 kr as a customer loss." },
    ],
    explanation:
      "The reconciliation is finished only when the list and 1510 show the same amount and the difference is explained. The 5,000 kr may be a payment that never reached 1510, or an item that exists on only one side.",
  },
  "q-rk-av-2": {
    prompt: "An invoice is more than 90 days overdue. What follows from that alone?",
    choices: [
      { id: "a", text: "It should be reviewed. Age by itself does not confirm the loss and does not reduce the VAT." },
      { id: "b", text: "It is booked straight away as a debit to 6351 and a debit to 2611." },
      { id: "c", text: "It is removed from the subsidiary ledger with no voucher." },
      { id: "d", text: "It is moved to 2440." },
    ],
    explanation:
      "The aging shows where the follow-up should start. A doubtful receivable can be written down through 1519. A confirmed loss and a VAT reduction need support, and the conditions are checked against the Swedish Tax Agency.",
  },
  "q-rk-av-3": {
    prompt: "What is a reconciliation of the subsidiary ledger?",
    choices: [
      { id: "a", text: "That the open-item list and the control account in the general ledger show the same thing, and that you have seen both." },
      { id: "b", text: "That a green tick is checked, even if the list is missing." },
      { id: "c", text: "That the year's sales equal 1510." },
      { id: "d", text: "That the bank equals 2440." },
    ],
    explanation:
      "Two independent summaries are compared: the open-item list (reskontralistan) and the balance of 1510 or 2440. A tick without both documents is not a reconciliation. Sales are not the same figure as the open receivable.",
  },
  "q-rk-bok-1": {
    prompt: "December's electricity has been used but the invoice has not arrived. Where is the liability credited?",
    choices: [
      { id: "a", text: "2995 Supplier invoices not yet received, so that 2440 can still agree with the supplier ledger." },
      { id: "b", text: "2440, even though the invoice is not in the subsidiary ledger." },
      { id: "c", text: "1510." },
      { id: "d", text: "3001." },
    ],
    explanation:
      "2440 should correspond to invoices in the supplier ledger. An estimate with no invoice is an accrual. BAS 2026 has 2995 for supplier invoices not yet received. Follow the company's chart of accounts if it uses another accrual account.",
  },
  "q-rk-bok-2": {
    prompt: "Why does the accrual of 3,000 kr have no VAT line?",
    choices: [
      { id: "a", text: "There is no invoice. Under this track's invoice method, input VAT is booked when the invoice is booked." },
      { id: "b", text: "Electricity is always exempt from VAT." },
      { id: "c", text: "VAT is booked only on customer invoices." },
      { id: "d", text: "3,000 kr is already a gross amount including 25 percent VAT." },
    ],
    explanation:
      "The estimate is excluding VAT. When the invoice arrives, 2641 is debited with the VAT on the invoice. The year-end method reports VAT at a different time and is not the method in the exercise. Check which method the company uses.",
  },
  "q-rk-bok-3": {
    prompt: "The electricity invoice arrives with 4,000 kr to pay, and the accrual was 3,000 kr excluding VAT. What is 2440 credited with?",
    choices: [
      { id: "a", text: "4,000 kr, the whole invoice amount that sits in the subsidiary ledger." },
      { id: "b", text: "3,000 kr." },
      { id: "c", text: "200 kr." },
      { id: "d", text: "Nothing. The invoice stays on 2995." },
    ],
    explanation:
      "The accrual is reversed with 3,000 kr, the difference of 200 kr debits 5020 and the VAT of 800 kr debits 2641. The liability in the subsidiary ledger is 4,000 kr, so 2440 is credited with 4,000 kr.",
  },
  "q-rk-manad-1": {
    prompt: "K-1100 was 25,000 kr. The customer has paid 10,000 kr and a credit note has reduced the receivable by 5,000 kr. What is still open on K-1100?",
    choices: [
      { id: "a", text: "10,000 kr." },
      { id: "b", text: "15,000 kr." },
      { id: "c", text: "25,000 kr." },
      { id: "d", text: "5,000 kr." },
    ],
    explanation:
      "25,000 − 10,000 − 5,000 = 10,000. The part payment and the credit note reduce the same open item. Revenue decreases only because of the credit note.",
  },
  "q-rk-manad-2": {
    prompt: "On 1 March the only open item was K-1048 at 6,250 kr. After the March events, what should 1510 show?",
    choices: [
      { id: "a", text: "16,250 kr." },
      { id: "b", text: "25,000 kr." },
      { id: "c", text: "10,000 kr." },
      { id: "d", text: "31,250 kr." },
    ],
    explanation:
      "K-1048 is unchanged at 6,250 kr. K-1100 is open at 10,000 kr. The total is 16,250 kr. If there are no other customer items, 1510 should show 16,250 kr.",
  },
  "q-rk-manad-3": {
    prompt: "Which March item reduces sales revenue?",
    choices: [
      { id: "a", text: "The credit note of 4,000 kr excluding VAT." },
      { id: "b", text: "The part payment of 10,000 kr." },
      { id: "c", text: "Supplier invoice L-310." },
      { id: "d", text: "The reconciliation itself on 31 March." },
    ],
    explanation:
      "The credit note debits 3001 with the net amount. The part payment only moves 1930 and 1510. L-310 is a cost. A reconciliation that agrees does not book new revenue.",
  },
};

export const reskontraLessonsEn: Record<string, LessonText> = {
  "rk-vad": {
    title: "What is a subsidiary ledger?",
    lede: "The general ledger has the total. The subsidiary ledger (reskontra) has the invoices behind the total.",
    blocks: [
      {
        t: "p",
        text: "A subsidiary ledger (reskontra) is a specification beside the general ledger (huvudboken). The customer ledger (kundreskontra) lists every open customer invoice: customer, invoice number, due date and amount. The supplier ledger (leverantörsreskontra) does the same for what the company has to pay. The general ledger has only the control account. This track follows Swedish practice and the BAS chart of accounts. The company in the examples, Solbacken Handel AB, is fictional, and so are the customers and the suppliers.",
      },
      {
        t: "ul",
        items: [
          "The customer ledger is reconciled to 1510 Accounts receivable.",
          "The supplier ledger is reconciled to 2440 Accounts payable.",
          "A payment on the wrong invoice can leave the balance right and still send the wrong demand to the customer.",
          "A posting made directly in the general ledger, without updating the subsidiary ledger, shows up as a difference.",
        ],
      },
      {
        t: "p",
        text: "On 31 March Solbacken has three open customer invoices. The total is 12,500 + 6,250 + 25,000 = 43,750 kr. Account 1510 should show 43,750 kr. Two supplier invoices are open, 10,000 + 4,000 = 14,000 kr, and 2440 should show 14,000 kr.",
      },
      {
        t: "table",
        caption: "Open customer invoices on 31 March. Every party is fictional.",
        headers: ["Invoice", "Customer", "Amount, kr"],
        rows: [
          ["K-1042", "Björkströms Café AB (fictional)", "12 500"],
          ["K-1048", "Måne Studio AB (fictional)", "6 250"],
          ["K-1051", "Hedvig & Holm AB (fictional)", "25 000"],
          ["Total", "", "43 750"],
        ],
      },
      {
        t: "table",
        caption: "Open supplier invoices on the same day.",
        headers: ["Invoice", "Supplier", "Amount, kr"],
        rows: [
          ["L-220", "Kontor & Papper AB (fictional)", "10 000"],
          ["L-228", "Nordlampa AB (fictional)", "4 000"],
          ["Total", "", "14 000"],
        ],
      },
      {
        t: "p",
        text: "In BAS 2026, 1510 and 2440 are group accounts. Detail account 1511 is also called Accounts receivable, and 2441 is called Accounts payable. The exercises post to 1510 and 2440, in the same way as the other Swedish lessons. Follow the company's chart of accounts if it uses the detail accounts.",
      },
      {
        t: "note",
        text: "If the list does not agree with the control account, the difference has to be found. It should not be parked on a suspense account before you know which invoice or which payment it belongs to.",
      },
    ],
  },
  "rk-kund": {
    title: "From customer invoice to payment",
    lede: "The invoice creates the receivable, the revenue and the VAT. The payment moves only the receivable and the bank.",
    blocks: [
      {
        t: "p",
        text: "Solbacken sells goods at 25 percent VAT and uses the invoice method (fakturametoden). On 2 April invoice K-1060 is issued to the fictional company Kajsa Lind Design AB: 16,000 kr plus VAT. The VAT is 16,000 × 0.25 = 4,000 kr. The amount to pay is 20,000 kr. The due date is 30 days later. The OCR reference on the invoice is a fictional number the bank file can use to point out K-1060. The reference is not an account, and it does not prove the amount is right if it differs from the invoice.",
      },
      {
        t: "table",
        caption: "The voucher when K-1060 is issued. The customer has not paid.",
        headers: ["Account", "Debit", "Credit"],
        rows: [
          ["1510 Accounts receivable", "20 000", ""],
          ["3001 Domestic sales, 25% VAT", "", "16 000"],
          ["2611 Output VAT, 25%", "", "4 000"],
        ],
      },
      {
        t: "p",
        text: "The same 20,000 kr is added as an open item in the customer ledger, with the customer, the due date and the OCR reference. When Kajsa Lind Design AB pays 20,000 kr and the reference points to K-1060, the item is matched and the invoice is closed. The entry is a debit to 1930 and a credit to 1510 of 20,000 kr. The revenue and the VAT are already there. A new credit to 3001 would count the sale twice.",
      },
      {
        t: "p",
        text: "If the reference is missing, the money may still have reached the bank. Someone then has to match the amount and the sender to the open invoices. If the invoice is closed in the subsidiary ledger but 1510 is never credited, or the other way around, the list and the general ledger diverge. That difference is taken up in the reconciliation later. The year-end method (bokslutsmetoden), where VAT can be reported on payment, is a different rule and is not used here. Check which method the company has chosen.",
      },
      {
        t: "note",
        text: "Do not take 25 percent of the gross amount. On 20,000 kr including VAT, the VAT is 20,000 × 0.20 = 4,000 kr. Adding VAT to the net amount and lifting VAT out of the gross amount are different calculations.",
      },
    ],
  },
  "rk-lev": {
    title: "The supplier invoice",
    lede: "Record it, code it, approve it, pay it. The cost is booked once.",
    blocks: [
      {
        t: "p",
        text: "A supplier invoice arrives, is recorded in the supplier ledger and is coded (konteras). Approval (attest) means that a person who is allowed to approve the invoice has done so. Without approval it should normally not be paid. The due date (förfallodatum) decides when the payment is put in the payment proposal. The approval itself is not a line in the voucher.",
      },
      {
        t: "p",
        text: "Bryggan IT AB, a fictional company, invoices an IT service: 12,000 kr plus 25 percent VAT, 3,000 kr. The amount to pay is 15,000 kr, due on 20 April. In the example the purchase belongs to the VATable business, so the input VAT is deductible. That assessment is not automatic for every invoice.",
      },
      {
        t: "table",
        caption: "The invoice is recorded. It is not paid.",
        headers: ["Account", "Debit", "Credit"],
        rows: [
          ["6540 IT services", "12 000", ""],
          ["2641 Deductible input VAT", "3 000", ""],
          ["2440 Accounts payable", "", "15 000"],
        ],
      },
      {
        t: "p",
        text: "The subsidiary ledger gets an open item of 15,000 kr. When the invoice is paid, 2440 is debited and 1930 is credited with 15,000 kr. The cost and the VAT are not touched. Paying the invoice before approval is a control failure, even if the accounts are otherwise right.",
      },
      {
        t: "note",
        text: "Goods for resale are booked on 4010 Purchases of goods for resale in Sweden, not on an account for external services. Office supplies are booked on 6110. VAT is still 25 percent in these examples, and the liability is still the gross amount on 2440.",
      },
    ],
  },
  "rk-kredit": {
    title: "Credit notes and part payments",
    lede: "A credit note reduces the original item. A part payment leaves the rest open.",
    blocks: [
      {
        t: "p",
        text: "K-1060 to Kajsa Lind Design AB was 20,000 kr, of which 16,000 kr was the net amount and 4,000 kr was VAT. The customer returns goods of 4,000 kr net. The credit note is 4,000 × 0.25 = 1,000 kr of VAT, so 5,000 kr gross. The open item falls from 20,000 kr to 15,000 kr. That is a reduction of the sale, not a customer loss.",
      },
      {
        t: "table",
        caption: "A credit note on the customer side.",
        headers: ["Account", "Debit", "Credit"],
        rows: [
          ["3001 Domestic sales, 25% VAT", "4 000", ""],
          ["2611 Output VAT, 25%", "1 000", ""],
          ["1510 Accounts receivable", "", "5 000"],
        ],
      },
      {
        t: "p",
        text: "The customer then pays 9,000 kr of the remaining 15,000 kr. Debit 1930 and credit 1510 with 9,000 kr. The invoice is not closed. What remains is 6,000 kr, both in the subsidiary ledger and in the general ledger. The part payment does not change revenue.",
      },
      {
        t: "p",
        text: "The same pattern applies on the supplier side. A credit note for an IT service reduces the liability by the gross amount, the cost by the net amount and the input VAT by the VAT amount: debit 2440, credit 6540, credit 2641. A part payment debits 2440 and credits 1930 with what was paid. The rest stays an open item until the due date or the next payment.",
      },
      {
        t: "note",
        text: "Do not close an invoice just because part of it has come in, and do not book the rest as a loss. A loss needs its own assessment, in a later lesson. A price reduction you have agreed is a credit note.",
      },
    ],
  },
  "rk-match": {
    title: "One payment, several invoices",
    lede: "The general ledger takes the total. The subsidiary ledger points out each invoice, and a surplus becomes a credit balance.",
    blocks: [
      {
        t: "p",
        text: "Björkströms Café AB has two open invoices, K-1042 of 12,500 kr and a later one of 7,500 kr. One payment of 20,000 kr covers both. In the general ledger one line is enough: debit 1930 20,000 kr and credit 1510 20,000 kr. In the customer ledger both invoices are closed. The exercise asks for exactly one credit line, so the difference between the total and the specification is clear. Two credit lines on 1510, 12,500 kr and 7,500 kr, would also balance, but that is not the answer key here.",
      },
      {
        t: "p",
        text: "Måne Studio AB has an open invoice of 6,250 kr and pays 7,000 kr. The whole 7,000 kr is credited to 1510. The invoice is closed and the customer gets a credit balance of 750 kr, a credit balance in the subsidiary ledger. The surplus is not revenue and not VAT. If 750 kr is refunded, 1510 is debited and 1930 is credited. The customer's balance is then zero, and the bank has, net, received the 6,250 kr the invoice was for.",
      },
      {
        t: "p",
        text: "A difference of a few kronor, for example the customer paying 12,499 kr on an invoice of 12,500 kr, can be posted to 3740 Rounding (Öres- och kronutjämning) if that is the company's routine. Do not leave one krona as an open invoice without knowing why it is there. Larger differences should not be hidden on 3740.",
      },
      {
        t: "note",
        text: "An advance before any invoice exists is not an open item on 1510, because the customer ledger has no invoice to reconcile. Advances from customers sit in group 2420, with 2429 for other advances. VAT can become chargeable already when the advance is received. Check that timing against the Swedish Tax Agency. The exercises do not book advances, precisely so that the VAT timing is not simplified away.",
      },
    ],
  },
  "rk-inkasso": {
    title: "Reminders, interest and debt collection",
    lede: "First a reminder. Interest and fees have caps and rates that have to be checked.",
    blocks: [
      {
        t: "p",
        text: "When the due date has passed, Solbacken sends a reminder (påminnelse). The reminder itself is not a voucher if no new amount is added. Late-payment interest (dröjsmålsränta) and a reminder fee are new amounts and must be booked, with support.",
      },
      {
        t: "p",
        text: "If no interest was agreed, section 6 of the Swedish Interest Act (räntelagen, 1975:635) says the interest is the reference rate plus 8 percentage points. The Riksbank sets the reference rate every calendar half-year, under section 9. For 1 July–31 December 2026 the reference rate is 2.00 percent, so the statutory rate in the example is 10 percent. Check the reference rate for the half-year you are calculating. A contract can say something else. Against a consumer the rate must not be unreasonable.",
      },
      {
        t: "p",
        text: "The example calculates an invoice of 36,500 kr including VAT, 10 percent interest and 36 days: 36,500 × 0.10 × 36 / 365 = 360 kr. Dividing by 365 is the example's day count. The contract or the company's routine can use another one. Check it. Interest is calculated on the invoice amount including VAT, not on the reminder fee. The Swedish Consumer Agency describes that. Check whether your case is different.",
      },
      {
        t: "ul",
        items: [
          "A reminder fee of at most 60 kr, and only if it was agreed no later than when the debt arose. Sections 2 and 4 of the 1981:739 Act on compensation for debt-collection costs.",
          "A collection demand of at most 180 kr, and an amortisation plan of at most 170 kr, unless there are special reasons. The same Act, section 4.",
          "Between traders, late-payment compensation (förseningsersättning) is 450 kr when late-payment interest runs on goods or a service. Reminder and collection fees may then be charged only to the extent they exceed 450 kr. Sections 4 a and 5. The compensation does not apply when the debtor is a consumer.",
          "The amounts are in the statute and can change. Check the section before you charge the fee.",
        ],
      },
      {
        t: "p",
        text: "The exercise's interest invoice to Björkströms Café AB is only 360 kr of interest and a 60 kr reminder fee. The late-payment compensation of 450 kr is left out on purpose, so that the accounts can be seen separately. In a real case between businesses you check whether 450 kr replaces the lower fees. In the example the interest and the fee have no VAT. Late-payment interest is normally not a VATable supply. If the fee is instead payment for a service, the assessment can be different. Check the Swedish Tax Agency.",
      },
      {
        t: "table",
        caption: "The interest invoice. 360 + 60 = 420 kr in the customer ledger.",
        headers: ["Account", "Debit", "Credit"],
        rows: [
          ["1510 Accounts receivable", "420", ""],
          ["8313 Interest income on current receivables", "", "360"],
          ["3590 Other recharged costs", "", "60"],
        ],
      },
      {
        t: "p",
        text: "When the customer pays 420 kr, the entry is a debit to 1930 and a credit to 1510. On the supplier side, late-payment interest is debited to 8422 and credited to 2440, so the interest stays in the supplier ledger until it is paid. A collection demand (inkassokrav) is a formal demand under the Debt Collection Act (inkassolagen), not just a friendly reminder. The demand itself is not booked. The fee is booked if it is charged and the support exists.",
      },
      {
        t: "note",
        text: "60, 180, 170 and 450 kronor, and the reference rate of 2.00 percent in the second half of 2026, are facts to check. Do not learn the amounts as if they applied every year. The calculation of 360 kr shows the method for those particular figures.",
      },
    ],
  },
  "rk-forlust": {
    title: "Doubtful receivables and customer losses",
    lede: "A doubtful receivable is written down without VAT. A confirmed loss removes the invoice and can reduce the VAT.",
    blocks: [
      {
        t: "p",
        text: "An old invoice is not automatically lost. Solbacken assesses each receivable. If it is uncertain whether the customer will pay, but the claim still exists, the loss is anticipated (befarad). If it is shown that the customer probably cannot pay, or that the debt is practically impossible to collect, the loss can be confirmed (konstaterad). A dispute about the price is not a customer loss. A credit note is issued instead.",
      },
      {
        t: "p",
        text: "Hedvig & Holm AB has an unpaid invoice of 12,500 kr, of which 10,000 kr is the net amount and 2,500 kr is VAT. The VAT has already been reported. At the close the receivable is judged doubtful, not confirmed. The write-down is made excluding VAT, because the VAT must not be reduced yet. The customer ledger keeps the invoice at 12,500 kr, and 1510 is not touched. The list then still agrees with the general ledger. The net amount in the balance sheet is 1510 minus 1519.",
      },
      {
        t: "table",
        caption: "An anticipated loss. 1510 is still 12,500 kr.",
        headers: ["Account", "Debit", "Credit"],
        rows: [
          ["6352 Anticipated losses on accounts receivable", "10 000", ""],
          ["1519 Write-down of accounts receivable", "", "10 000"],
        ],
      },
      {
        t: "p",
        text: "If the loss is later confirmed, the write-down is reversed first, so the same loss does not sit twice: debit 1519 10,000 kr and credit 6352 10,000 kr. The invoice is then removed. Debit 6351 with 10,000 kr, debit 2611 with 2,500 kr and credit 1510 with 12,500 kr. The item leaves the customer ledger. The VAT is reduced on the output-VAT account, at the same rate as on the original invoice, not as input VAT on 2641.",
      },
      {
        t: "p",
        text: "The Swedish Tax Agency describes a confirmed loss as the customer probably not going to pay, for example after a bankruptcy with no expected dividend, or a report from the Enforcement Authority (Kronofogden) showing that the assets are not enough. The agency also describes a case where the debt is practically impossible to collect: the invoice is below 1,000 kr, at least eight months have passed since the due date, and both a reminder and a collection demand have been sent. Each invoice is assessed on its own. A reminder alone is not enough. The amount threshold, the time threshold and the rest of the assessment can change. Check the Swedish Tax Agency before you reduce the VAT. This track uses the invoice method. If the VAT was never reported, for example under the year-end method, the VAT correction is a different question.",
      },
      {
        t: "p",
        text: "If the customer pays after the write-off, the VAT is reported again. The payment debits 1930. The net amount is credited to 3950 Recovered receivables previously written off, and the VAT credits 2611. If the loss was booked in the same year, the company's routine may be to reverse 6351 instead of using 3950. The exercise uses 3950. Follow the chart of accounts, and check that the VAT is included.",
      },
      {
        t: "note",
        text: "Do not write down a doubtful receivable by crediting 1510. The customer ledger would then stop agreeing, and the VAT can be reduced too early. 1519 is the valuation account. 1510 is still the list's control account.",
      },
    ],
  },
  "rk-avstam": {
    title: "Reconciling to the general ledger",
    lede: "The open-item list and the control account should show the same kronor. Age shows where to look, not that the money is lost.",
    blocks: [
      {
        t: "p",
        text: "The reconciliation compares the open-item list (reskontralistan) with the balance of the control account. The customer list against 1510, the supplier list against 2440. Both documents have to be there. A tick without the list is not a reconciliation. If the amounts agree, you are still not finished until you also understand that no items sit on the wrong customer or the wrong invoice. The balance can be right even then, but the reminder goes to the wrong recipient.",
      },
      {
        t: "p",
        text: "A fictional case: the customer ledger shows 12,500 + 7,500 + 6,250 = 26,250 kr. Account 1510 shows 31,250 kr. The difference is 5,000 kr. In the example a payment of 5,000 kr closed the invoice in the subsidiary ledger, but in the general ledger 3001 was credited instead of 1510. The bank agrees. The correction debits 3001 with 5,000 kr and credits 1510 with 5,000 kr. After that both show 26,250 kr. The revenue was already booked when the invoice was issued, so the second credit to 3001 was a duplicate.",
      },
      {
        t: "p",
        text: "On the supplier side, a payment may have debited the cost account again instead of 2440. The correction debits 2440 and credits the cost account. A credit note that sits only in the subsidiary ledger is posted in the general ledger for the same amount the list has already decreased by. Start with that kind of known error before you hunt öre.",
      },
      {
        t: "table",
        caption: "Aging as at 1 April 2026. The days are counted from the due date. The amounts are fictional.",
        headers: ["Invoice", "Customer", "Due", "Amount, kr", "Days"],
        rows: [
          ["K-1042", "Björkströms Café AB (fictional)", "15 March 2026", "12 500", "17"],
          ["K-1048", "Måne Studio AB (fictional)", "1 February 2026", "6 250", "59"],
          ["K-0990", "Hedvig & Holm AB (fictional)", "1 December 2025", "25 000", "121"],
        ],
      },
      {
        t: "p",
        text: "The buckets are 1–30 days 12,500 kr, 31–60 days 6,250 kr, 61–90 days 0 kr and over 90 days 25,000 kr. The analysis says where the follow-up should start. It does not confirm the loss and it does not reduce the VAT. The item over 90 days may need a write-down through 1519 if the assessment is that it is doubtful. The support for a confirmed loss is a separate step.",
      },
      {
        t: "note",
        text: "Reconcile the list to the general ledger before you use the balance in a report or a reminder run. A difference is an error to explain, not a rounding to leave behind.",
      },
    ],
  },
  "rk-bokslut": {
    title: "Cut-off at the close",
    lede: "2440 should contain only invoices that are in the supplier ledger. If the invoice is missing, the liability is accrued.",
    blocks: [
      {
        t: "p",
        text: "At the close on 31 December, costs that belong to the year have to be included, even if the invoice arrives in January. At the same time, 2440 still has to be reconcilable to the supplier ledger. The two requirements point to different accounts. If the invoice exists and is recorded in the subsidiary ledger, it belongs on 2440. If it does not exist, the liability is accrued. BAS 2026 has 2995 Supplier invoices not yet received. The company's chart may use another account in group 2990. Follow the chart, but do not mix the item into 2440 if it is not on the list.",
      },
      {
        t: "p",
        text: "Electricity for December is estimated at 3,000 kr excluding VAT. No invoice has arrived. Debit 5020 Electricity 3,000 kr, credit 2995 3,000 kr. No VAT line: there is no invoice, and this track uses the invoice method, where input VAT is booked when the invoice is booked. The year-end method has a different timing. Check which method the company uses.",
      },
      {
        t: "p",
        text: "In January the invoice arrives for 3,200 kr plus 25 percent VAT, 800 kr. The amount to pay is 4,000 kr, and the invoice is recorded in the subsidiary ledger. The accrual is reversed with 3,000 kr, the extra 200 kr debits 5020, the VAT debits 2641 and the whole 4,000 kr credits 2440. Debit and credit are both 4,000 kr. The list and 2440 show the same liability.",
      },
      {
        t: "table",
        caption: "January, when the electricity invoice exists. The accrual was 3,000 kr.",
        headers: ["Account", "Debit", "Credit"],
        rows: [
          ["2995 Supplier invoices not yet received", "3 000", ""],
          ["5020 Electricity", "200", ""],
          ["2641 Deductible input VAT", "800", ""],
          ["2440 Accounts payable", "", "4 000"],
        ],
      },
      {
        t: "p",
        text: "A goods invoice that has already been received and entered in the subsidiary ledger is booked on 2440 even if the goods were delivered in December. It should not also be put on 2995. The customer side is the mirror image: a December delivery that has not been invoiced is not an item on 1510. Accrued income can sit on 1790 Other prepaid expenses and accrued income until the invoice is issued and the customer ledger gets an item. The exercises in this lesson stay with the supplier liability.",
      },
      {
        t: "note",
        text: "The cut-off entry has to be explainable: what it relates to, how the amount was calculated and which account it is reversed against. It is not a way to choose a result. When the invoice arrives, the accrual has to go, so the cost does not sit both as an accrual and as an invoice.",
      },
    ],
  },
  "rk-manad": {
    title: "A month in the subsidiary ledger",
    lede: "Four vouchers in March, and a reconciliation that should come out even.",
    blocks: [
      {
        t: "p",
        text: "On 1 March Solbacken has a single open customer invoice: K-1048 to Måne Studio AB for 6,250 kr. It sits on 1510. The supplier ledger is empty and 2440 is 0 kr. Four things happen during the month. Each exercise is its own voucher. Every counterparty is fictional.",
      },
      {
        t: "ul",
        items: [
          "3 March: K-1100 to Björkströms Café AB, goods of 20,000 kr plus 25 percent VAT, 5,000 kr. Amount to pay 25,000 kr. Due date 2 April.",
          "10 March: L-310 from Kontor & Papper AB, office supplies of 1,600 kr plus VAT of 400 kr. Amount to pay 2,000 kr. The invoice is approved and unpaid.",
          "18 March: Björkströms Café AB pays 10,000 kr on K-1100. The rest stays open.",
          "25 March: a credit note for returned goods, 4,000 kr plus VAT of 1,000 kr, against K-1100.",
        ],
      },
      {
        t: "p",
        text: "After the credit note, K-1100 is open at 25,000 − 10,000 − 5,000 = 10,000 kr. K-1048 is unchanged. The customer ledger on 31 March is 10,000 + 6,250 = 16,250 kr, and 1510 should show 16,250 kr. L-310 is unpaid, so the supplier ledger and 2440 should show 2,000 kr. If both lists agree, there is no difference to book. The reconciliation has still been done, because both documents have been read.",
      },
      {
        t: "table",
        caption: "Open on 31 March, if the four vouchers are right.",
        headers: ["List", "Items", "Amount, kr"],
        rows: [
          ["Customer ledger", "K-1100 10,000 and K-1048 6,250", "16 250"],
          ["Account 1510", "The same items", "16 250"],
          ["Supplier ledger", "L-310", "2 000"],
          ["Account 2440", "The same invoice", "2 000"],
        ],
      },
      {
        t: "p",
        text: "March revenue from these items is 20,000 − 4,000 = 16,000 kr on 3001. Output VAT is 5,000 − 1,000 = 4,000 kr. The part payment does not affect those figures. The cost is 1,600 kr on 6110 and input VAT is 400 kr on 2641. Use those figures when you check the exercises, not as a new voucher.",
      },
      {
        t: "note",
        text: "The month is a closed example. If something else is open in a real company, it belongs on the list. A reconciliation that forgets an old invoice looks even and is still wrong.",
      },
    ],
  },
};
