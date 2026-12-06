import type { LessonText, QuestionText } from "./shape";

export const analysisLessonsEn: Record<string, LessonText> = {
  "an-pivot": {
    title: "From a list to a pivot table",
    lede: "A pivot table answers how much, per group, without rewriting the source rows.",
    blocks: [
      {
        t: "p",
        text: "Start with a list where each row is one event. In the practice database each invoice is a row: cooperative, supplier, date, amount, status. Do not paste in a pdf that is already summarised and try to pivot it.",
      },
      {
        t: "ul",
        items: [
          "Rows: what you want one row per, for example cooperative.",
          "Columns: what you want to compare across, for example month or status.",
          "Values: what should be counted, usually the sum of amount or the number of rows.",
          "Filters: what you want to hide for now, for example everything except 2026.",
        ],
      },
      {
        t: "p",
        text: "Unpaid amount per cooperative is values = sum of amount, rows = cooperative, filter = status obetald. It is the same split as the SQL query with WHERE, GROUP BY and SUM. The pivot table does not change the invoices. Refresh it when the source list changes.",
      },
      {
        t: "note",
        text: "Format the source as a table before you create the pivot, so that next month's new rows are included when you refresh. Check that the grand total agrees with the subsidiary ledger (reskontra) before you show the report.",
      },
    ],
  },
  "an-modell": {
    title: "Data model: facts and dimensions",
    lede: "A model separates what happens from what describes it.",
    blocks: [
      {
        t: "p",
        text: "The fact table holds events and amounts: the invoice amount, the month of the fee, the status. The dimensions describe the context: which cooperative, which apartment, which month. In the practice database, faktura and avgift are facts. forening, lagenhet and medlem are dimensions.",
      },
      {
        t: "p",
        text: "The relationship is one to many. One cooperative has many invoices. The key is forening.id on one side and faktura.forening_id on the other. It is a JOIN, drawn as a line instead of written in SQL.",
      },
      {
        t: "p",
        text: "Do not copy the cooperative's town into every invoice row if you can look it up. When the town needs correcting, you do it once. Copied names drift apart: Exempellunden in one row and Exempel-lunden in another become two cooperatives in the report.",
      },
      {
        t: "note",
        text: "A star, with the fact table in the middle and dimensions around it, is the usual simple model. You do not need more tables than your questions require. Vacant apartment 403 must be in the dimension even though it has no member, otherwise its floor area disappears from the housing stock.",
      },
    ],
  },
  "an-matt": {
    title: "Measures that follow the filter",
    lede: "A measure is a formula that recalculates when you filter, not a number pasted into a cell.",
    blocks: [
      {
        t: "p",
        text: "In Power BI a measure is a DAX calculation that gets its answer from the filter context of the visual. A calculated column, by contrast, is calculated once per row and stays there. The total of amount should be a measure if you want it to come out differently for Brf Exempellunden and for the whole housing stock.",
      },
      { t: "code", text: "Summa belopp = SUM ( faktura[belopp] )\n\nObetalt = CALCULATE ( [Summa belopp], faktura[status] = \"obetald\" )" },
      {
        t: "p",
        text: "SUM adds up the column. CALCULATE computes the same measure with an extra filter. These formulas are the usual DAX form. They are not a full course. Test them against the practice database: unpaid on invoices should come to 95,500 kr when all four cooperatives are included and no other filter is applied.",
      },
      {
        t: "p",
        text: "Share unpaid is unpaid divided by the total of everything. The denominator must not be zero. And if the page is already filtered on obetald, the share becomes 100 percent, which does not mean the whole housing stock is unpaid. Write what the measure should mean in one sentence before you name it.",
      },
      {
        t: "note",
        text: "A measure with a vague name, such as Amount2, cannot be reviewed. Name it after the question: Unpaid invoice amount.",
      },
    ],
  },
  "an-uppfoljning": {
    title: "From an export to monthly follow-up",
    lede: "The systems accountant (systemekonom) owns the chain: export, check, model, and a figure someone else can refresh.",
    blocks: [
      {
        t: "p",
        text: "An ordinary month in property management starts in the finance system, not in the chart. Export the subsidiary ledger or the general ledger. Check that the columns are the ones you expect: date, account, amount, cooperative, status. Reconcile a total against the system before you build further. Keep the original file.",
      },
      {
        t: "ul",
        items: [
          "Excel and a pivot table are enough when the question is a one-off: what is unpaid right now?",
          "A data model pays off when the same questions come every month and several people need to see the same filters.",
          "Do not paste values over formulas if someone else will refresh the file. That breaks the trail back to the source.",
          "Write down the source, the date of the export and which filters apply. A figure without that cannot be defended at the board meeting.",
        ],
      },
      {
        t: "p",
        text: "A deviation is only interesting once the baseline is right. Unpaid of 95,500 kr in the practice data is an invented answer key. In a real cooperative the answer key is the subsidiary ledger, not whatever figure the model happened to show.",
      },
      {
        t: "note",
        text: "Passwords, personal identity numbers (personnummer) and complete member registers do not belong in a workbook that gets emailed around. There is more on that in the AI track, in the part on responsibility. The analysis should be shareable without giving out more than the question requires.",
      },
    ],
  },
  "an-xlookup": {
    title: "XLOOKUP instead of a column number",
    lede: "Look up the name from the id. Say what should happen when the id is missing.",
    blocks: [
      {
        t: "p",
        text: "An invoice list has forening_id. The name is in another table. XLOOKUP takes the lookup value, the lookup range and the return range separately. You do not need to count that the name is three columns to the right. If someone inserts a column in the cooperative table, the formula still points at the name column.",
      },
      {
        t: "code",
        text: "=XLOOKUP(A2; Forening[id]; Forening[namn]; \"saknas\")",
      },
      {
        t: "p",
        text: "The fourth argument is what is shown when the id does not exist. Write saknas (missing), not 0. A zero looks like an amount. The default is an exact match. That is what you want when the id is a whole number. An approximate match belongs in a rate table, not in a cooperative id.",
      },
      {
        t: "p",
        text: "XLOOKUP returns the first match. If Brf Exempellunden appears twice with the same id, you get one of the names and no warning. Check that the id is unique before you trust the lookup. It is the same requirement as for a dimension in the model.",
      },
      {
        t: "note",
        text: "VLOOKUP (LETARAD in Swedish Excel) still works. Its weaknesses are the column index and that, in its classic form, it only looks to the right. New sheets start with XLOOKUP. The formulas here are written with semicolons, as in Swedish Excel.",
      },
    ],
  },
  "an-dynamisk": {
    title: "Dynamic arrays",
    lede: "FILTER, UNIQUE and SORT fill several cells from one formula. The range must be empty.",
    blocks: [
      {
        t: "p",
        text: "A dynamic array spills. The formula sits in one cell and the result fills downwards. FILTER can show unpaid invoices. UNIQUE can show each supplier once. SORT can put the largest amount first. You do not write the formula on every row.",
      },
      {
        t: "code",
        text: "=SORT(UNIQUE(FILTER(Faktura[leverantor]; Faktura[status]=\"obetald\")))",
      },
      {
        t: "p",
        text: "If something is in the way of the spill, you get #SPILL!. That is not an error in the cooperative's figures. Move the obstacle. Point at an Excel table, not at A2:A18. Next month the table grows. The fixed range does not, and the list still looks complete.",
      },
      {
        t: "p",
        text: "The spill is a result, not a source. Do not copy it as values if someone will refresh the file. That cuts the link, in the same way as when a pivot table is pasted over as plain numbers.",
      },
      {
        t: "note",
        text: "Older versions of Excel do not have these functions. There, the pivot table is still the way to get a unique list. Do not switch in the middle of a file that others open in a version that does not spill.",
      },
    ],
  },
  "an-pq": {
    title: "Power Query: the steps are the recipe",
    lede: "Fix the flow, not the cell. The next refresh runs the same steps against a new file.",
    blocks: [
      {
        t: "p",
        text: "Power Query reads a source and saves the steps: remove empty rows, give columns a type, filter to one year, merge with the cooperative table. The source file stays as it is. When May's file arrives, you change the source, or let the folder be read, and refresh. You do not redo the clean-up by hand.",
      },
      {
        t: "ul",
        items: [
          "Set the type. Dates stored as text sort and join incorrectly. Amounts stored as text do not add up.",
          "Filter in a step you can point to. A hidden filter in the source will not be visible next month.",
          "Merge on id. Count the rows before and after. More rows than invoices means the key was not unique.",
          "Name the steps. FilteredYear is readable. Changed Type1 is not, the third time you see it.",
        ],
      },
      {
        t: "p",
        text: "Close and load to the data model when the answer should become a measure, and to a sheet when someone needs to see the rows. Both can be right. Do not mix them up by pivoting an already pivoted table again without knowing what grain a row has.",
      },
      {
        t: "note",
        text: "A step that replaces a missing amount with 0 makes the gap invisible. Keep null until you have decided that zero is what the source meant. It is the same distinction as in SQL.",
      },
    ],
  },
  "an-matt-kolumn": {
    title: "Measures and calculated columns",
    lede: "The column is calculated per row and stored. The measure is calculated when someone filters.",
    blocks: [
      {
        t: "p",
        text: "A calculated column is a value on every row. It takes up space in the model and does not change just because you click on a cooperative. A measure is a formula that gets its answer from the filter context of the page. Unpaid amount should be a measure if it is to show 26,000 kr for Brf Exempellunden and 95,500 kr with no filter.",
      },
      {
        t: "code",
        text: "Summa belopp = SUM ( faktura[belopp] )\n\nObetalt = CALCULATE ( [Summa belopp], faktura[status] = \"obetald\" )",
      },
      {
        t: "p",
        text: "A column that always takes 25 percent VAT (moms) is wrong on the rows where moms_procent is 0, for example Demoförsäkring in the practice data. Read the rate if the VAT is to sit on the row. And do not add a column for something that is only needed as a total. The measure is enough.",
      },
      {
        t: "p",
        text: "Share unpaid divides two measures. If the page is already filtered on obetald, both see the same filter and the share becomes 100 percent. That is true for the filtered selection and false as a picture of the whole housing stock. If the denominator should ignore the status filter, the formula has to say so, and so does the name of the measure.",
      },
      {
        t: "note",
        text: "Name the measure after the question: Unpaid invoice amount. Amount2 cannot be reviewed when the next person takes over the file.",
      },
    ],
  },
  "an-stjarna": {
    title: "The star and the grain",
    lede: "A row in the fact table means one thing. The dimensions describe it. The filter flows from them inwards.",
    blocks: [
      {
        t: "p",
        text: "The grain is what a row is. In faktura the grain is one invoice. In manad, the table from the SQL track, the grain is one cooperative and one month. If you put both grains in the same table without saying which is which, it cannot be summed. Budget per month and a single invoice are two facts, not two columns on the same row.",
      },
      {
        t: "p",
        text: "The star has the fact table in the middle and dimensions around it. Cooperative, supplier and date are dimensions. The relationship is one to many, from the dimension's unique id to the many rows of the fact table. The filter flows that way. A bidirectional filter lets a selection in one fact table seep back and filter another fact table through the dimension. Use it only when you can explain the leak.",
      },
      {
        t: "ul",
        items: [
          "One id in the dimension, one row. Two rows with the same cooperative id double the amounts when tables are merged.",
          "Do not copy the town into every invoice. Correct it once in the dimension.",
          "A vacant apartment must be in the dimension even without a member, otherwise its floor area disappears.",
          "A date table has one row per day, including days without invoices. Mark it as a date table.",
        ],
      },
      {
        t: "note",
        text: "Many-to-many, for example an invoice shared by two cooperatives, needs a bridge table. If you solve it with a bidirectional filter and no bridge, the total becomes hard to explain. The practice database does not have that case. Every invoice has one cooperative.",
      },
    ],
  },
  "an-dax": {
    title: "CALCULATE, filters and time",
    lede: "A measure is calculated in a context. CALCULATE changes the context. Time needs a calendar.",
    blocks: [
      {
        t: "p",
        text: "Filter context is the set of filters that apply right now: the visual, slicers, row and column. SUM sees that context. CALCULATE computes a measure in a context you change. Obetalt (unpaid) adds status obetald. The denominator of the share can remove that filter again.",
      },
      {
        t: "code",
        text: "Andel obetalt =\nDIVIDE ( [Obetalt], CALCULATE ( [Summa belopp], ALL ( faktura[status] ) ) )",
      },
      {
        t: "p",
        text: "DIVIDE protects against a zero denominator. ALL(faktura[status]) removes the filter on that one column in that calculation. Other filters, such as cooperative, stay in place. Without ALL, and with the page filtered on obetald, the share becomes 100 percent. The formula is not wrong then. The question it answers is a different one from what the heading may promise.",
      },
      { t: "h", text: "Time" },
      {
        t: "p",
        text: "DATESYTD and SAMEPERIODLASTYEAR belong to time intelligence. They need a continuous date table, one row per day, marked as a date table and related to the fact table. If the previous year is missing, there is nothing to compare with. The function does not invent history. The practice database only has 2026, for the months that are included. A comparison with 2025 comes out empty, and that is a genuine result of the model, not proof that the cooperative had no activity.",
      },
      {
        t: "p",
        text: "Test the measure against a known figure before you trust the chart. With no filter, unpaid invoices in the practice data should be 95,500 kr. With only Brf Exempellunden, 26,000 kr. If that does not match, the relationship, the filter or the formula is wrong. The colour of the bar is not the check.",
      },
      {
        t: "note",
        text: "This is the form, not a full DAX course. Write the measure so that a colleague can read what the filter does. A nested CALCULATE with no name is hard to defend at a meeting.",
      },
    ],
  },
  "an-rapport": {
    title: "A report someone else can read",
    lede: "One page, one question. Source, filter and figure should be things you can say out loud.",
    blocks: [
      {
        t: "p",
        text: "The heading should say what the figure is and which filter applies. Unpaid per cooperative, April 2026, exported 5 May is a heading. Finances is not. Name the source: the subsidiary ledger or the practice database. Without it, the next person cannot refresh the page.",
      },
      {
        t: "ul",
        items: [
          "Sort the bars. An unsorted pile cannot be read.",
          "A pie chart when there are few parts and the share is the question. Not twelve suppliers.",
          "The difference should be visible without colour. Colour alone disappears in print and for anyone who cannot see it.",
          "Show a total that can be reconciled against the source. 95,500 kr is the answer key for all unpaid invoices in the practice data.",
          "52,800 kr is Brf Fiktivhöjden. Write the cooperative's name if the filter is on.",
        ],
      },
      {
        t: "p",
        text: "A table beats a chart when the reader needs to compare amounts and perhaps copy them. A chart beats a table when the shape, such as one month that stands out, is the message. Choose by the question, not by what looks advanced.",
      },
      {
        t: "note",
        text: "Personal identity numbers, passwords and the full member register do not belong on the page. The report should be shareable with whoever needs the figure, without more information than the question requires.",
      },
    ],
  },
  "an-rls": {
    title: "Row-level security",
    lede: "A role can filter which cooperatives a reader sees. It does not encrypt the file.",
    blocks: [
      {
        t: "p",
        text: "Row-level security is a rule in the model: this role sees only rows where the cooperative's id is 1. The filter is set on the dimension. Along the one-to-many relationship, the invoices are restricted too. A reader of the report in the service sees Brf Exempellunden and not the other three, if the role is active.",
      },
      {
        t: "p",
        text: "The role is a filter, not a lock on the file. Whoever opens the model in Power BI Desktop as its owner sees all rows. An export to Excel can include what the role would otherwise hide, depending on how the report is published. Test as the role. If you see 95,500 kr when you should see 26,000 kr, the role is not on.",
      },
      {
        t: "ul",
        items: [
          "Write the rule on the dimension with a unique id, not as a hidden visual filter that can be clicked away.",
          "Bidirectional relationships can let a filter seep into another fact table. Keep the direction towards the fact table unless you have a reason.",
          "The role does not replace the decision about which personal data may be in the model.",
          "Document which roles exist. A role nobody can explain is not a control.",
        ],
      },
      {
        t: "note",
        text: "The practice data has no real members. Use it when you test a role. Do not put a live member register in a file that gets emailed, and do not believe that a role in a copy protects the original.",
      },
    ],
  },
};

export const analysisQuestionsEn: Record<string, QuestionText> = {
  "q-piv-1": {
    prompt: "What does a pivot table do?",
    choices: [
      { id: "a", text: "It summarises rows: count, sum or average per the groups you choose." },
      { id: "b", text: "It records the vouchers in BAS order." },
      { id: "c", text: "It changes the source data so that duplicates disappear for good." },
      { id: "d", text: "It removes the need to know which columns the file has." },
    ],
    explanation: "The pivot table groups and counts. It is the same idea as GROUP BY and SUM in SQL. The source rows should stay untouched.",
  },
  "q-piv-2": {
    prompt: "You have one row per invoice, with the columns cooperative, month and amount. Where do you put amount?",
    choices: [
      { id: "a", text: "In values, as a sum." },
      { id: "b", text: "Only as a filter, never as a value." },
      { id: "c", text: "In place of the source file." },
      { id: "d", text: "As a heading above the whole workbook, outside the table." },
    ],
    explanation: "Cooperative and month are groups, rows or columns. Amount is what should be summed, and it belongs in values.",
  },
  "q-piv-3": {
    prompt: "Why should the source be a table with one row per event, not a report that is already summarised?",
    choices: [
      { id: "a", text: "Then you can change the grouping without asking for a new export." },
      { id: "b", text: "Excel cannot sum figures under 1,000 kr." },
      { id: "c", text: "A summarised report always contains VAT twice." },
      { id: "d", text: "Pivot tables only work on text." },
    ],
    explanation: "One row per invoice or fee can be grouped by cooperative, month or status. A file that is already summarised cannot be split up again.",
  },
  "q-mod-1": {
    prompt: "What is a fact table in a simple data model?",
    choices: [
      { id: "a", text: "The table with events and amounts, for example invoices or fees." },
      { id: "b", text: "The list of approved accounts in BAS." },
      { id: "c", text: "The administration report (förvaltningsberättelse)." },
      { id: "d", text: "A chart with no underlying figures." },
    ],
    explanation: "The fact table is what is measured: amount, date, status. The dimensions describe who and what, for example cooperative and month.",
  },
  "q-mod-2": {
    prompt: "Why do you link the cooperative's name through an id instead of pasting the name into every formula?",
    choices: [
      { id: "a", text: "The name is maintained in one place. If the cooperative changes its spelling, the reports follow." },
      { id: "b", text: "Ids are not allowed in a data model." },
      { id: "c", text: "Excel requires every cell to contain the whole annual report." },
      { id: "d", text: "A relationship replaces the reconciliation against the general ledger." },
    ],
    explanation: "It is the same reason as a JOIN in SQL. The invoice's forening_id points to the cooperative. The name appears once, in the dimension.",
  },
  "q-mod-3": {
    prompt: "Which relationship is correct for the practice database?",
    choices: [
      { id: "a", text: "One cooperative has many invoices. Each invoice belongs to one cooperative." },
      { id: "b", text: "Each invoice has many cooperatives." },
      { id: "c", text: "Cooperative and invoice must not be linked." },
      { id: "d", text: "A relationship requires all amounts to be equal." },
    ],
    explanation: "It is one to many. The cooperative's id is on every invoice. The same pattern applies to apartments and members.",
  },
  "q-mat-1": {
    prompt: "What is a measure in Power BI, as opposed to a calculated column?",
    choices: [
      { id: "a", text: "A measure is calculated when it is used in a visual and takes the current filters into account. A calculated column is calculated per row and stored." },
      { id: "b", text: "A measure is always an account number." },
      { id: "c", text: "A calculated column changes with slicers, a measure never does." },
      { id: "d", text: "They are the same thing and both are stored as text." },
    ],
    explanation: "A measure that is the SUM of amount gives different answers if you filter on one cooperative or one month. The column stays on the row regardless of filters.",
  },
  "q-mat-2": {
    prompt: "Which description of SUM in a measure is correct?",
    choices: [
      { id: "a", text: "SUM adds up the amounts in the column you point to, within the filters that apply right now." },
      { id: "b", text: "SUM always picks the highest value." },
      { id: "c", text: "SUM only works if the table has exactly twelve rows." },
      { id: "d", text: "SUM books the difference against 1930." },
    ],
    explanation: "In DAX, SUM is an aggregation. CALCULATE can change the filter, for example so that a measure only sees rows with status obetald. Test the formula against figures you already know.",
  },
  "q-mat-3": {
    prompt: "A measure for share unpaid divides the unpaid amount by the total amount. What do you need to watch out for?",
    choices: [
      { id: "a", text: "The denominator can be zero, and the filter must be the one you think you are looking at." },
      { id: "b", text: "Shares must not be shown as percentages." },
      { id: "c", text: "Unpaid rows should be counted twice under BAS." },
      { id: "d", text: "The measure automatically becomes a voucher." },
    ],
    explanation: "Dividing by zero gives no usable figure. And if the filter is already unpaid, the share becomes 100 % without you meaning it to. Write down what the measure should answer and test it with a cooperative you know.",
  },
  "q-upp-1": {
    prompt: "What is the first step when you receive an export from the finance system?",
    choices: [
      { id: "a", text: "See which columns are there: date, account, amount, cooperative, status. Check that a known total agrees." },
      { id: "b", text: "Paste values over all the formulas so that nobody can change the file." },
      { id: "c", text: "Delete columns you do not recognise, without saving the original." },
      { id: "d", text: "Publish the file before you have seen its contents." },
    ],
    explanation: "Keep the original. A control total against the subsidiary ledger or the general ledger shows whether the export is complete before you build a pivot.",
  },
  "q-upp-2": {
    prompt: "When is Power BI a reasonable next step after Excel?",
    choices: [
      { id: "a", text: "When the same model is to be refreshed every month and several people need to see the same filters." },
      { id: "b", text: "When you have three rows and only need to divide by twelve once." },
      { id: "c", text: "When it must not be possible to reconcile the figures." },
      { id: "d", text: "When the cooperative has no vouchers." },
    ],
    explanation: "Excel is enough for a one-off analysis. A recurring model with relationships and measures is what Power BI is built for. Both require a source you can understand.",
  },
  "q-upp-3": {
    prompt: "What should accompany a report that someone else is going to refresh?",
    choices: [
      { id: "a", text: "Where the figures come from, which filters apply and how a deviation should be interpreted." },
      { id: "b", text: "Just a chart, with no figures." },
      { id: "c", text: "Bank passwords on the same sheet as the pivot table." },
      { id: "d", text: "An instruction never to reconcile." },
    ],
    explanation: "Whoever takes over the file must be able to trust it and refresh it. Source, filters and reconciliation are the documentation. Access credentials do not belong in plain text in the workbook.",
  },
  "q-xl-1": {
    prompt: "What is the advantage of XLOOKUP over a VLOOKUP (LETARAD) that points to column index 4?",
    choices: [
      { id: "a", text: "You give the return column as a range. If someone inserts a column in the middle of the range, you do not need to recount an index." },
      { id: "b", text: "XLOOKUP can only look to the left and VLOOKUP only to the right." },
      { id: "c", text: "XLOOKUP changes the source rows so that duplicates disappear." },
      { id: "d", text: "XLOOKUP does not need a lookup value." },
    ],
    explanation: "VLOOKUP with a fixed column number breaks when someone inserts a column. XLOOKUP takes the lookup range and the return range separately.",
  },
  "q-xl-2": {
    prompt: "XLOOKUP cannot find the supplier. What should the formula do?",
    choices: [
      { id: "a", text: "Return a clear missing value, for example the text saknas (missing), so that the row does not become 0 kronor by mistake." },
      { id: "b", text: "Return 0, because a missing supplier has no debt." },
      { id: "c", text: "Return the entire turnover." },
      { id: "d", text: "Hide the row without anyone seeing that the key was missing." },
    ],
    explanation: "The if-not-found argument is there so that you see the gap. A 0 cannot be told apart from a supplier that really has the amount 0.",
  },
  "q-xl-3": {
    prompt: "You look up the cooperative's name from its id in a table where the same id appears twice with different names. What happens?",
    choices: [
      { id: "a", text: "XLOOKUP returns the first match. It does not tell you that the key is duplicated." },
      { id: "b", text: "XLOOKUP adds both names together." },
      { id: "c", text: "The formula refuses to calculate if the key is not unique." },
      { id: "d", text: "Both rows are overwritten with the same name." },
    ],
    explanation: "The lookup is not a quality check. You have to look for duplicates in the key separately, for example with a pivot table on count.",
  },
  "q-dyn-1": {
    prompt: "What does it mean that a dynamic array spills?",
    choices: [
      { id: "a", text: "The result fills several cells from the formula's cell downwards or sideways. Those cells must not be occupied." },
      { id: "b", text: "The formula overwrites the source file." },
      { id: "c", text: "Every cell must contain its own copy of the formula." },
      { id: "d", text: "The spill is an error that means the data is wrong." },
    ],
    explanation: "FILTER, UNIQUE and SORT can return more than one value. #SPILL! means something is already in the way, not that the cooperative has no invoices.",
  },
  "q-dyn-2": {
    prompt: "You want a unique list of suppliers with status obetald. Which idea is right?",
    choices: [
      { id: "a", text: "FILTER on status, and UNIQUE on that result." },
      { id: "b", text: "UNIQUE on all suppliers, with no filter. Unpaid and paid become the same list." },
      { id: "c", text: "SUM on the supplier's name." },
      { id: "d", text: "Sort the source in descending order and the duplicates disappear." },
    ],
    explanation: "UNIQUE removes duplicates in the range you give it. Without FILTER first, paid suppliers are included too.",
  },
  "q-dyn-3": {
    prompt: "Why should the dynamic formula point to a table and not to a fixed range A2:A18?",
    choices: [
      { id: "a", text: "A table grows when next month's rows are pasted in. A fixed range stays on the rows you typed." },
      { id: "b", text: "Tables cannot be filtered." },
      { id: "c", text: "A fixed range always extends to the last row of the sheet." },
      { id: "d", text: "FILTER only works on numbers, not on tables." },
    ],
    explanation: "The same habit as with the pivot table: make the source a table. Otherwise April looks right and May is missing with no error message.",
  },
  "q-pq-1": {
    prompt: "What is a step in Power Query?",
    choices: [
      { id: "a", text: "A saved stage in the recipe: filter, change type, merge. The step does not change the source file." },
      { id: "b", text: "A formula written in every cell of the source." },
      { id: "c", text: "A pivot table." },
      { id: "d", text: "A password to the finance system." },
    ],
    explanation: "The query can be refreshed. The steps run again against the source. That is why you should not correct amounts by overwriting cells in the source file if the query is the way forward.",
  },
  "q-pq-2": {
    prompt: "Dates have been imported as text. Why does that matter?",
    choices: [
      { id: "a", text: "Sorting, filtering by month and relationships to a date table need dates, not text that looks like dates." },
      { id: "b", text: "Text takes up less space and is always the right type for an invoice." },
      { id: "c", text: "Power Query cannot change types." },
      { id: "d", text: "Text always sorts in calendar order." },
    ],
    explanation: "2026-03-05 as text may happen to sort correctly if the format is YYYY-MM-DD. 05/03/2026 as text does not. Set the type to date in the step.",
  },
  "q-pq-3": {
    prompt: "A merge in Power Query between invoice and cooperative gives more rows than there are invoices. What should you suspect?",
    choices: [
      { id: "a", text: "The key in the cooperative table is not unique, so each invoice matches several cooperative rows." },
      { id: "b", text: "A merge always removes rows." },
      { id: "c", text: "Invoices without a cooperative are duplicated automatically." },
      { id: "d", text: "That is how SUM is supposed to look." },
    ],
    explanation: "The same trap as a JOIN in SQL. Count the rows before and after. A cooperative should have one id. Two rows with the same id double the amounts.",
  },
  "q-mk-1": {
    prompt: "When should the unpaid amount be a measure and not a calculated column?",
    choices: [
      { id: "a", text: "When the figure should change with the report's filters, for example a cooperative or a month." },
      { id: "b", text: "When the figure should be stored once per invoice row and never be affected by filters." },
      { id: "c", text: "Always. Calculated columns cannot be summed." },
      { id: "d", text: "Never. Measures are only written in Excel cells." },
    ],
    explanation: "A measure is calculated in the filter context of the visual. A calculated column is calculated per row and stays there. The sum of such a column can then be filtered, but the obetald condition inside the formula belongs in the measure if it is to be switchable.",
  },
  "q-mk-2": {
    prompt: "A calculated column for VAT takes 25 percent of the amount on every row. The invoice has moms_procent 0. What is wrong with the column?",
    choices: [
      { id: "a", text: "It assumes one rate. The row with 0 percent still gets a quarter in VAT if the formula does not read the rate." },
      { id: "b", text: "Calculated columns cannot multiply." },
      { id: "c", text: "0 percent always means 25 percent in Power BI." },
      { id: "d", text: "The column is not updated when the model is refreshed." },
    ],
    explanation: "In the practice database some invoices have moms_procent 0. A fixed 25 percent column is wrong on those rows. Read the rate, or calculate VAT only where it applies.",
  },
  "q-mk-3": {
    prompt: "The page is filtered on status obetald. A measure divides unpaid by the total amount without lifting the filter. What does the share show?",
    choices: [
      { id: "a", text: "100 percent of what is already filtered, not the unpaid share of the whole housing stock." },
      { id: "b", text: "Always the share of all invoices, regardless of filters." },
      { id: "c", text: "The number of cooperatives." },
      { id: "d", text: "0, because the filter removes the denominator." },
    ],
    explanation: "Both numerator and denominator see the filter. If the denominator should be all invoices, the measure must remove the status filter there, deliberately, and the name must say so.",
  },
  "q-star-1": {
    prompt: "What is the grain of a fact table?",
    choices: [
      { id: "a", text: "What a row means. One row per invoice is a different grain from one row per cooperative and month." },
      { id: "b", text: "The number of columns in the dimension." },
      { id: "c", text: "The filter the user has set." },
      { id: "d", text: "The name of the measure." },
    ],
    explanation: "If you mix grains, for example the month's budget on the same row as a single invoice, the totals cannot be read. Keep one grain per fact table.",
  },
  "q-star-2": {
    prompt: "Which relationship between cooperative and invoice is correct?",
    choices: [
      { id: "a", text: "One cooperative has many invoices. The filter flows from cooperative to invoice. The cooperative's id must be unique." },
      { id: "b", text: "Many cooperatives per invoice, and the filter flows both ways without you having decided it." },
      { id: "c", text: "No relationship. The name is copied into every invoice row instead." },
      { id: "d", text: "Invoice is the dimension and cooperative is the fact, because the cooperative is more important." },
    ],
    explanation: "It is the same one-to-many as a JOIN. Duplicate cooperative rows with the same id double the invoices. Do not copy the town into every invoice if it can be looked up.",
  },
  "q-star-3": {
    prompt: "Why use a separate date table instead of the invoice's date column as the only calendar?",
    choices: [
      { id: "a", text: "A continuous calendar covers days without invoices. Time functions and comparisons between fact tables need it." },
      { id: "b", text: "Invoice dates are not allowed in the model." },
      { id: "c", text: "A date table removes the need to filter by year." },
      { id: "d", text: "The calendar makes duplicates in faktura disappear." },
    ],
    explanation: "A March without invoices does not exist in the invoice table. A date table has the day anyway. Mark it as a date table if the tool asks for it, and keep one row per day.",
  },
  "q-dax-1": {
    prompt: "What does CALCULATE change?",
    choices: [
      { id: "a", text: "The filter context for the measure you are calculating. You can add a filter, for example status obetald." },
      { id: "b", text: "The source file on disk." },
      { id: "c", text: "The data types in Power Query." },
      { id: "d", text: "Nothing. It is another name for SUM." },
    ],
    explanation: "SUM adds up the column in the context that already exists. CALCULATE recalculates the measure with a different context. Obetalt (unpaid) is such a measure.",
  },
  "q-dax-2": {
    prompt: "SAMEPERIODLASTYEAR returns an error or a blank. What should you check first?",
    choices: [
      { id: "a", text: "That there is a continuous date table, marked as a date table, and that the previous year actually exists in it." },
      { id: "b", text: "That the measure is a calculated column." },
      { id: "c", text: "That all amounts are text." },
      { id: "d", text: "That the report has no heading." },
    ],
    explanation: "Time intelligence assumes a calendar with no gaps, one row per day, related to the fact table. If last year is missing, there is nothing to compare with. The function does not invent history.",
  },
  "q-dax-3": {
    prompt: "ALL(faktura[status]) in a measure. What does it do to the status filter?",
    choices: [
      { id: "a", text: "Removes the filter on that column in that particular calculation, so that the denominator can be all statuses." },
      { id: "b", text: "Permanently removes all rows from the table." },
      { id: "c", text: "Turns the measure into a column." },
      { id: "d", text: "Adds the filter obetald." },
    ],
    explanation: "ALL is a way of looking past a filter, deliberately. Use it when the share needs a different denominator from the page. Name the measure so that this is visible.",
  },
  "q-rap-1": {
    prompt: "What should a page in the report be able to answer?",
    choices: [
      { id: "a", text: "One question, for example how much is unpaid per cooperative right now, with the source and the date of the export." },
      { id: "b", text: "As many charts as will fit, with no heading." },
      { id: "c", text: "Only colours, no figures." },
      { id: "d", text: "Bank passwords in the same visual as the amount." },
    ],
    explanation: "Whoever opens the page should know what the figure is and where it comes from. More charts do not make an unclear question clear.",
  },
  "q-rap-2": {
    prompt: "A pie chart with twelve suppliers. What is the problem?",
    choices: [
      { id: "a", text: "The shares become hard to compare. A sorted bar chart shows the same thing more clearly." },
      { id: "b", text: "Pie charts cannot show shares." },
      { id: "c", text: "Bar charts only work for one value." },
      { id: "d", text: "Twelve is too few categories for a table." },
    ],
    explanation: "Use a pie chart when there are few parts and the share is the question itself. Otherwise a table or a sorted bar chart. Do not rely on colour alone. The difference should be visible without colour too.",
  },
  "q-rap-3": {
    prompt: "Unpaid in the practice data is 95,500 kr when no other filter is applied. The report shows 52,800 kr. What is the first check?",
    choices: [
      { id: "a", text: "Which filter is active. 52,800 kr is the unpaid invoices of Brf Fiktivhöjden, not the whole housing stock." },
      { id: "b", text: "Change the colour of the chart until the figure becomes 95,500." },
      { id: "c", text: "Delete the missing invoices so that the figures meet." },
      { id: "d", text: "That 95,500 kr cannot be right because it is not a round number." },
    ],
    explanation: "A filter is part of the answer. Put it in the heading. 52,800 kr is right for one cooperative and wrong if the heading says all cooperatives.",
  },
  "q-rls-1": {
    prompt: "What does row-level security do in a model?",
    choices: [
      { id: "a", text: "Restricts which rows a role sees, for example one cooperative. It is a filter rule in the model, not an encryption of the file." },
      { id: "b", text: "Hides columns by making the text white." },
      { id: "c", text: "Prevents anyone from exporting data, regardless of role." },
      { id: "d", text: "Replaces the cooperative's decision about which personal data may be in the model." },
    ],
    explanation: "The role filters rows when the report is read in the service under that role. Whoever has the file, or an export, may have another way in. Security is the rule plus where the file lives.",
  },
  "q-rls-2": {
    prompt: "The role is set on the cooperative table. Why is that often enough for the invoices?",
    choices: [
      { id: "a", text: "The filter flows from the dimension to the fact table along the relationship, if the direction is the usual one-to-many." },
      { id: "b", text: "Invoices are never filtered by a relationship." },
      { id: "c", text: "The role has to be written once per invoice row." },
      { id: "d", text: "Dimensions cannot have roles." },
    ],
    explanation: "The same direction as in the star. A filter on cooperative restricts the invoices. A bidirectional relationship can leak a filter the other way. Set it only when you know why.",
  },
  "q-rls-3": {
    prompt: "You test the role and still see all four cooperatives. What is a likely cause?",
    choices: [
      { id: "a", text: "You are viewing the report as the owner of the model, or without the role activated in the test." },
      { id: "b", text: "Roles only work on text, and the cooperative's id is a number." },
      { id: "c", text: "95,500 kr is too small to be filtered." },
      { id: "d", text: "A role cannot hide rows, only columns." },
    ],
    explanation: "Test as the role, not as the developer. If you see all cooperatives, the rule is not active. It is a test, in the same way that a measure is tested against 95,500 kr with no filter.",
  },
};
