import type { CodeText, LessonText, QuestionText } from "./shape";

export const programmingLessonsEn: Record<string, LessonText> = {
  "prog-variabler": {
    title: "Variables and simple numbers",
    lede: "A variable is a name for a value, so you can calculate in steps.",
    blocks: [
      {
        t: "p",
        text: "The exercises are in JavaScript, because it can run directly on your phone. The ideas are the same in Python. You don't need to become a developer. You need to be able to read a small rule and see where it belongs in finance work.",
      },
      { t: "h", text: "Same idea, two languages" },
      {
        t: "table",
        headers: ["Idea", "JavaScript", "Python"],
        rows: [
          ["Variable", "const manad = 10000", "manad = 10000"],
          ["Condition", "if (dagar > 10) { }", "if dagar > 10:"],
          ["Loop", "for (const n of tal)", "for n in tal:"],
          ["Function", "function s(a) { return a }", "def s(a):"],
        ],
      },
      {
        t: "p",
        text: "const manad = arsavgift / 12 stores the result of the division. return manad hands the value back. Without return, whoever calls the function gets no result to test.",
      },
      {
        t: "note",
        text: "In a finance system, this is a calculation that would otherwise live in a spreadsheet or be done by hand: the annual fee divided by twelve, VAT (moms) on a net amount. The script does the same thing over and over. You still reconcile.",
      },
    ],
  },
  "prog-villkor": {
    title: "Choose a path with if",
    lede: "if is a rule: if this is true, do this.",
    blocks: [
      {
        t: "p",
        text: "Much of what gets called automation is conditions. If the invoice is unpaid and more than ten days overdue, it goes on a reminder list. Otherwise it doesn't.",
      },
      { t: "code", text: "if (dagar > 10) {\n  return \"Påminnelse\"\n}\nreturn \"Vänta\"" },
      {
        t: "ul",
        items: [
          "> means greater than. >= means greater than or equal to.",
          "=== means exactly equal to, for example status === \"obetald\".",
          "return stops the function. If you return there, the first true condition wins.",
        ],
      },
      {
        t: "p",
        text: "So test the narrower limit first. An amount of 61 000 kr is both at least 20 000 and at least 50 000. The \"Hög\" limit has to be checked before the \"Mellan\" limit.",
      },
      {
        t: "note",
        text: "When you ask a colleague or a consultant for an automation, the if statement is the requirement: exactly which limit, and what should happen right at the limit.",
      },
    ],
  },
  "prog-loopar": {
    title: "Loops: once per row",
    lede: "A loop goes through a list so you don't have to write the same line a hundred times.",
    blocks: [
      {
        t: "p",
        text: "An export from the subsidiary ledger (reskontra) is a list of rows. A loop reads a row, does something, and moves on. That is how a script totals a file or counts how many rows are unpaid.",
      },
      { t: "code", text: "let total = 0\nfor (const n of tal) {\n  total = total + n\n}\nreturn total" },
      {
        t: "p",
        text: "let means the value is allowed to change. With const you couldn't count upwards. Start at 0, otherwise there is nothing to add to. An empty list then gives 0, which is the correct total.",
      },
      {
        t: "p",
        text: "Inside the loop, an if can choose which rows count. The same two building blocks, loop and condition, cover many monthly routines: count, total, flag.",
      },
      {
        t: "note",
        text: "A loop that never ends freezes the tab. The exercises run with a time limit. If your code is stopped, look for a condition that is always true.",
      },
    ],
  },
  "prog-listor": {
    title: "Lists and fields",
    lede: "A list holds several values. An object holds the fields of one row.",
    blocks: [
      {
        t: "p",
        text: "The number list [100, 250, 50] is the simplest. An invoice row is an object: { id: 2, status: \"obetald\" }. An export is a list of such objects.",
      },
      {
        t: "p",
        text: "rad.status reads the field status. resultat.push(rad) puts the row last in a new list. That is how you build a list of matches instead of just counting them.",
      },
      { t: "code", text: "const resultat = []\nfor (const rad of rader) {\n  if (rad.status === \"obetald\") {\n    resultat.push(rad)\n  }\n}" },
      {
        t: "p",
        text: "If you only want the names, push medlem.namn, not the whole medlem. The order follows the list you go through, unless you sort it.",
      },
      {
        t: "note",
        text: "In Excel, a filter is the same idea: keep the rows where the Status column is Obetald. In SQL it is WHERE. The list is just another way of holding the rows.",
      },
    ],
  },
  "prog-funktioner": {
    title: "Functions you can test",
    lede: "A function has a name, takes values in and hands back an answer.",
    blocks: [
      {
        t: "p",
        text: "Every exercise so far has already been a function. Now that is the point. The name describes what it does. The arguments are what varies. return is the contract: this is what the caller gets back.",
      },
      { t: "code", text: "function kostnadPerKvm(belopp, yta) {\n  if (yta === 0) {\n    return 0\n  }\n  return belopp / yta\n}" },
      {
        t: "p",
        text: "The guard against zero is part of the contract. Without it, the run stops when the input data is broken. With it, you get 0 and can see that the area was missing. In a real report, the next step is to flag the row, not to make up an area.",
      },
      {
        t: "p",
        text: "When you ask someone to automate a routine, describe it as a function. What goes in? What should come out? What exceptions are there? How do we test it with three rows where you already know the answer? If you can't test it, you can't rely on it in the year-end close.",
      },
    ],
  },
  "prog-objekt": {
    title: "Objects: a row with fields",
    lede: "An invoice is not three loose variables. It is a record whose fields belong together.",
    blocks: [
      {
        t: "p",
        text: "A list of numbers is enough when everything is kronor of the same kind. An invoice has a supplier, an amount and a status at the same time. If you split them into three lists, row two in one list can end up belonging to row three in another. An object keeps the fields together.",
      },
      {
        t: "code",
        text: "const faktura = {\n  leverantor: \"Exempel El AB\",\n  belopp: 12500,\n  status: \"obetald\",\n}\n\nfaktura.belopp",
      },
      {
        t: "p",
        text: "The dot looks up the field. faktura.belopp is the number 12500. faktura.status is the text obetald. If you put just faktura in a sum, you don't get the number. You get the whole record, and the sum is useless.",
      },
      {
        t: "p",
        text: "The balance on an account is debit (debet) minus credit (kredit), but only for that account. A row with account 2440 must not affect 1930. In the function you test rad.konto before you touch the sum. Credit is subtracted. Debit is added. That is the same direction as in accounting for an asset account: debit increases it.",
      },
      {
        t: "note",
        text: "Return a new object when you add a field. Don't change the invoice that came in, if it is the source document you need to be able to show again.",
      },
    ],
  },
  "prog-metoder": {
    title: "map, filter and reduce",
    lede: "Three methods go a long way: pick rows, reshape them, fold them into one number.",
    blocks: [
      {
        t: "p",
        text: "A loop is still a valid choice. map, filter and reduce do the same thing, written as a pipeline. They don't change the list you passed in. They give back a new list or a single value.",
      },
      {
        t: "code",
        text: "const obetalt = rader\n  .filter((rad) => rad.status === \"obetald\")\n  .reduce((summa, rad) => summa + rad.belopp, 0)",
      },
      {
        t: "ul",
        items: [
          "filter keeps the rows where the function returns true.",
          "map replaces each row with something else, for example just the supplier's name.",
          "reduce folds the list into one value. The starting value 0 makes an empty list give 0 instead of crashing.",
        ],
      },
      {
        t: "p",
        text: "Order matters. map first and filter afterwards can work, but then you filter on what map left behind, not on the original row. For the unpaid amount, filter before reduce is the direct route.",
      },
      {
        t: "p",
        text: "In Python, the selection often looks like a list comprehension: nytt = [rad.belopp for rad in rader if rad.status == \"obetald\"]. The order and spelling are different. The idea is the same: a new sequence built from an old one. The exercises here are JavaScript, because that is what runs in the browser. You don't need to install Python to follow the track.",
      },
      {
        t: "note",
        text: "reduce without a starting value uses the first element as the start. In an empty subsidiary ledger there is no first element, and the call throws. Write 0.",
      },
    ],
  },
  "prog-text": {
    title: "Text and dates",
    lede: "Extracts arrive as text. Spaces, dates and numbers have to be interpreted before they are totalled.",
    blocks: [
      {
        t: "p",
        text: "An account name from a file often has spaces at the edges: \"  Företagskonto  \". trim removes them. It doesn't touch spaces in the middle of the text. The account line you want to show is the number, a space and the cleaned-up name.",
      },
      {
        t: "p",
        text: "The amount \"12 500\" is text. Number on that text does not give 12500, because the space is not part of the number. Remove the spaces and check that every character left is a digit. Otherwise the answer is null, not a silent NaN that ruins a total.",
      },
      { t: "h", text: "Dates without a time zone" },
      {
        t: "p",
        text: "Due dates in the exercise data are text, 2026-03-05. new Date on such a text is interpreted as a moment in time, and which calendar day you get depends on the time zone. For the number of days between two dates: split the text on the hyphens, build a UTC day and divide the difference by 86 400 000 milliseconds. Round to a whole number. If the result is negative, the invoice is not yet overdue. Then the answer is 0, not a negative number of reminder days.",
      },
      {
        t: "code",
        text: "const [ar, manad, dag] = iso.split(\"-\").map(Number)\nconst dygn = Date.UTC(ar, manad - 1, dag)",
      },
      {
        t: "note",
        text: "In Date.UTC, the month is 0 for January. That is why you subtract 1. In the text, the month is 1 for January. Don't mix the two.",
      },
    ],
  },
  "prog-fel": {
    title: "Errors you can see",
    lede: "A division by zero doesn't always crash. It can leave Infinity behind, and that is worse.",
    blocks: [
      {
        t: "p",
        text: "kr per square metre is the amount divided by the area. An area of 0 gives Infinity in JavaScript. The function doesn't stop. The next sum can become Infinity, and the report looks as if it has a number. It doesn't. Check that the area is a number greater than 0. Otherwise return null.",
      },
      {
        t: "p",
        text: "null means that this particular row has no answer and that the other rows can still be calculated. That is right when one apartment in a list is missing its area. throw is right when the whole step is invalid, for example when an account number is empty and the voucher must not be written. Then the caller should stop.",
      },
      {
        t: "code",
        text: "function krPerKvm(belopp, yta) {\n  if (typeof yta !== \"number\" || yta <= 0) return null\n  return belopp / yta\n}",
      },
      {
        t: "p",
        text: "try and catch catch an error you expect, for example a text that can't be read as a number. Catch it and say which row was dropped. An empty catch that leaves no trace makes the entry look finished.",
      },
      {
        t: "note",
        text: "Number(\"abc\") gives NaN. NaN is not null, and NaN === NaN is false. Test the text before you convert it, so that bad rows become null, which you can count.",
      },
    ],
  },
  "prog-async": {
    title: "Async: wait for the answer",
    lede: "A fetch is not finished by the next line. The promise is the place where the number will end up.",
    blocks: [
      {
        t: "p",
        text: "Everything you have written so far was fully calculated before the function returned. A request to a system, a file or another program is different. The function can return straight away with a promise, a Promise, and the number arrives when the work is done. In these exercises the promise is already resolved, via Promise.resolve, so you can see the shape without a network.",
      },
      {
        t: "code",
        text: "async function summeraSenare(tal) {\n  const summa = tal.reduce((ack, n) => ack + n, 0)\n  return summa\n}\n\nconst svar = await summeraSenare([100, 250, 50])",
      },
      {
        t: "p",
        text: "async wraps the return value in a promise. await unwraps it. If you forget await and add the promise to something, you don't get 400. You get an object that so far only stands in for an answer. The grader in this app waits for the promise for you. In your own code you have to wait yourself, inside a function that is allowed to be async.",
      },
      {
        t: "ul",
        items: [
          "Tell zero apart from a failed fetch. Zero unpaid is a result. A network error is not a result.",
          "Don't wait forever. A time limit is better than a function that hangs.",
          "Don't repeat a payment or a voucher just because the answer was slow. Find out whether the first one was written.",
        ],
      },
      {
        t: "note",
        text: "then is the same waiting without async: löfte.then((summa) => ...). Choose one of the two forms and don't mix them in a way that counts the same answer twice.",
      },
    ],
  },
  "prog-test": {
    title: "Test against a known answer",
    lede: "A test is a case where you already know the answer. The code must not say everything matched when it didn't.",
    blocks: [
      {
        t: "p",
        text: "Every exercise in this track is already a test. The function runs on a few rows, and the answer is compared with an answer key. You can write the same kind of check yourself. A case has what you pass in and what you expect. antalFel counts how many miss.",
      },
      {
        t: "code",
        text: "const fall = [\n  { faktiskt: 2500, vantat: 2500 },\n  { faktiskt: 3125, vantat: 2500 },\n]\n\nfall.filter((rad) => rad.faktiskt !== rad.vantat).length",
      },
      {
        t: "p",
        text: "The second case is VAT calculated on the gross amount instead of the net amount: 12 500 times 0.25 is 3 125, but the VAT included in the price is 2 500. The test should say 1, not 0. A function that always returns 0 is green and still meaningless. It is sometimes called a test that cannot fail.",
      },
      {
        t: "ul",
        items: [
          "Include the empty list. The total should be 0, not a crash.",
          "Include a row that should be filtered out, for example status betald.",
          "Include a known wrong amount, so you can see that the test can turn red.",
          "Compare with an answer key you worked out by hand on three rows, not with the previous run of the same function.",
        ],
      },
      {
        t: "note",
        text: "The grader here compares with deepEqual. Numbers that are very close to each other are accepted. Text and null must match exactly. Infinity is not null.",
      },
    ],
  },
  "prog-data": {
    title: "Calculating on financial rows",
    lede: "A list with type and amount is enough to work out a simple result. The key is not to mix the types.",
    blocks: [
      {
        t: "p",
        text: "An extract can be a list of objects: type and amount. Income 200 000, cost 108 000, depreciation 12 000, which is also a cost. The result is 80 000. If you add up all the amounts you get 320 000, which is not a result. The function splits the rows by type, totals each type separately and takes the difference.",
      },
      {
        t: "table",
        caption: "Fictional extract, whole kronor.",
        headers: ["typ", "belopp", "Counts toward"],
        rows: [
          ["intakt", "200 000", "income (intakter)"],
          ["kostnad", "108 000", "costs (kostnader)"],
          ["kostnad", "12 000", "costs (kostnader)"],
        ],
      },
      {
        t: "p",
        text: "The same pattern gives the fee per square metre. map builds a new row with namn and perKvm. Math.round gives a whole number, so 620 000 divided by 1 000 is 620. An area of 0 must not become Infinity. That row gets perKvm null, and the name stays so you can see which cooperative is missing its area.",
      },
      {
        t: "p",
        text: "This is not a year-end close. It is processing of rows you already trust. If the source has duplicates or missing amounts, the function counts them as they stand. Checking the source data belongs before the function, in the same way that an SQL query doesn't fix a duplicated invoice.",
      },
      {
        t: "note",
        text: "Return the object. If you only print it with console.log, the next step has no list to work with. The log is for you. The return value is for the program and for the test.",
      },
    ],
  },
};

export const programmingQuestionsEn: Record<string, QuestionText> = {
  "q-prog-var-1": {
    prompt: "What is a variable?",
    choices: [
      { id: "a", text: "A name for a value you want to use again." },
      { id: "b", text: "A table in the database." },
      { id: "c", text: "An account in the BAS chart of accounts." },
      { id: "d", text: "An invoice that has already been paid." },
    ],
    explanation: "const manad = arsavgift / 12 stores the result under the name manad. You can return it or use it on the next line.",
  },
  "q-prog-var-2": {
    prompt: "Which line matches the JavaScript used in these exercises?",
    choices: [
      { id: "a", text: "const moms = 2500" },
      { id: "b", text: "moms := 2500" },
      { id: "c", text: "SET moms TO 2500" },
      { id: "d", text: "konto 2611 = 2500" },
    ],
    explanation: "const name = value creates a variable. The same idea in Python is written without const: moms = 2500.",
  },
  "q-prog-var-3": {
    prompt: "Why is this similar to work in the finance system?",
    choices: [
      { id: "a", text: "A script can recalculate the same rule, for example the annual fee divided by twelve, without you doing it by hand every time." },
      { id: "b", text: "A variable posts itself to the general ledger." },
      { id: "c", text: "JavaScript replaces the voucher." },
      { id: "d", text: "Numbers in code don't need checking." },
    ],
    explanation: "The rule is small and repeated. That makes it worth writing down. The result still has to be reconciled, just like a formula in Excel.",
  },
  "q-prog-if-1": {
    prompt: "When do the lines inside if run?",
    choices: [
      { id: "a", text: "Only if the condition is true." },
      { id: "b", text: "Always, and the condition is a comment." },
      { id: "c", text: "Only if the condition is an account number." },
      { id: "d", text: "Once per column in the database." },
    ],
    explanation: "if (dagar > 10) chooses a path. If the condition is false, the program skips that block.",
  },
  "q-prog-if-2": {
    prompt: "What does dagar > 10 mean when dagar is 10?",
    choices: [
      { id: "a", text: "The condition is false. 10 is not more than 10." },
      { id: "b", text: "The condition is true, because 10 is included." },
      { id: "c", text: "The program stops with an error." },
      { id: "d", text: "> means equal to." },
    ],
    explanation: "> is strictly greater than. If you want 10 to be included as well, write >=.",
  },
  "q-prog-if-3": {
    prompt: "You test belopp >= 20000 before belopp >= 50000. What happens to 61 000 kr?",
    choices: [
      { id: "a", text: "It is caught by the first condition and never tested against 50 000." },
      { id: "b", text: "Both conditions return an answer each." },
      { id: "c", text: "JavaScript always picks the highest limit by itself." },
      { id: "d", text: "The function returns 61000." },
    ],
    explanation: "return stops the function. That is why the narrower, higher limit is tested first. Otherwise high amounts are also classed as Mellan.",
  },
  "q-prog-loop-1": {
    prompt: "What does a loop do?",
    choices: [
      { id: "a", text: "It repeats a piece of code, for example once per row in a list." },
      { id: "b", text: "It creates a new database." },
      { id: "c", text: "It sorts accounts in BAS order." },
      { id: "d", text: "It can only run once." },
    ],
    explanation: "for (const n of tal) goes through each number. The same pattern is used when a script reads an export of invoices row by row.",
  },
  "q-prog-loop-2": {
    prompt: "Why does the total start at 0?",
    choices: [
      { id: "a", text: "That gives you a starting value to add each number to. An empty list stays at 0." },
      { id: "b", text: "0 means the list is wrong." },
      { id: "c", text: "JavaScript requires all numbers to be 0." },
      { id: "d", text: "0 removes negative numbers." },
    ],
    explanation: "let total = 0 is the starting point. Each pass adds the next number. Without a starting value there is nothing to add to.",
  },
  "q-prog-loop-3": {
    prompt: "Which connection to finance work is correct?",
    choices: [
      { id: "a", text: "A loop can total or count the entries in a file the same way every month." },
      { id: "b", text: "A loop replaces reconciliation against the general ledger." },
      { id: "c", text: "Loops only work on salaries, not on invoices." },
      { id: "d", text: "A loop posts VAT automatically and correctly." },
    ],
    explanation: "The repetition is the point. You describe the rule once. Making sure the total then agrees with the subsidiary ledger is still your responsibility.",
  },
  "q-prog-list-1": {
    prompt: "What is a list in these exercises?",
    choices: [
      { id: "a", text: "Several values in order, for example three invoice rows." },
      { id: "b", text: "A single number." },
      { id: "c", text: "A BAS account." },
      { id: "d", text: "A voucher that is already locked." },
    ],
    explanation: "A list is written with square brackets: [100, 250, 50]. It can also contain objects, meaning rows with fields such as status and namn.",
  },
  "q-prog-list-2": {
    prompt: "What does push do?",
    choices: [
      { id: "a", text: "It adds a value at the end of the list." },
      { id: "b", text: "It sorts the list." },
      { id: "c", text: "It removes all unpaid rows." },
      { id: "d", text: "It divides the list by 12." },
    ],
    explanation: "resultat.push(rad) builds a new list. That is how a filter collects the matches instead of just counting them.",
  },
  "q-prog-list-3": {
    prompt: "You want the names, not the whole member row. What should you put in the new list?",
    choices: [
      { id: "a", text: "medlem.namn" },
      { id: "b", text: "medlem" },
      { id: "c", text: "medlemmar.length" },
      { id: "d", text: "\"namn\"" },
    ],
    explanation: "The dot reads a field. medlem is the whole row. medlem.namn is the text. \"namn\" in quotation marks is just the word namn, not the value.",
  },
  "q-prog-fn-1": {
    prompt: "What is a function?",
    choices: [
      { id: "a", text: "A named piece of code that takes in values and hands back a result." },
      { id: "b", text: "A line in the income statement." },
      { id: "c", text: "Another word for JOIN." },
      { id: "d", text: "A list that can't be changed." },
    ],
    explanation: "manadsavgift(120000) calls the function with one argument. return sends the result back to the caller.",
  },
  "q-prog-fn-2": {
    prompt: "Why return 0 when the area is 0?",
    choices: [
      { id: "a", text: "Dividing by zero doesn't give a useful answer. A clear zero is easier to spot." },
      { id: "b", text: "An area of 0 means the amount should be doubled." },
      { id: "c", text: "JavaScript doesn't allow if statements after return." },
      { id: "d", text: "0 sq m is the standard area in BAS." },
    ],
    explanation: "A vacant field or a faulty export can have an area of 0. The function should not crash. In a real report you also want to see that the source data was wrong, not hide it.",
  },
  "q-prog-fn-3": {
    prompt: "What is the most important connection between a function and a finance system?",
    choices: [
      { id: "a", text: "The rule gets a name and can be reused, but the outcome has to be checkable." },
      { id: "b", text: "The function automatically becomes a voucher." },
      { id: "c", text: "A function name has to be an account number." },
      { id: "d", text: "Functions can only be written by a system vendor." },
    ],
    explanation: "When you ask for an automation, you are describing exactly that: a function. Which data goes in and what should come out. You should be able to test it with figures you already know.",
  },
  "q-prog-obj-1": {
    prompt: "What is an object in this course?",
    choices: [
      { id: "a", text: "A record with named fields, for example leverantor, belopp and status on the same invoice." },
      { id: "b", text: "A list where position 0 is always the name and position 1 is always the amount, without field names." },
      { id: "c", text: "A BAS account." },
      { id: "d", text: "A function that returns nothing." },
    ],
    explanation: "The field name makes the row readable. rad.belopp is clearer than rad[1] when the next person has to review the code.",
  },
  "q-prog-obj-2": {
    prompt: "You write saldo = saldo + rad for each row. What goes wrong if rad is an object?",
    choices: [
      { id: "a", text: "You are adding the object, not the number in rad.belopp. The balance is no longer an amount." },
      { id: "b", text: "The object is always converted to its amount." },
      { id: "c", text: "JavaScript refuses to create objects, so the row doesn't exist." },
      { id: "d", text: "Only the status field is counted." },
    ],
    explanation: "Pick the field you mean. The whole invoice is not a number, even if one of its fields is.",
  },
  "q-prog-obj-3": {
    prompt: "Why return a new object instead of changing the row that came in?",
    choices: [
      { id: "a", text: "Whoever called the function still has their source data and can compare before and after." },
      { id: "b", text: "Objects can't be read, only overwritten." },
      { id: "c", text: "A new object can't contain numbers." },
      { id: "d", text: "It means the function doesn't need testing." },
    ],
    explanation: "The source data is the original. A function that changes it in place makes it hard to see what was extracted and what was calculated.",
  },
  "q-prog-arr-1": {
    prompt: "What does filter do?",
    choices: [
      { id: "a", text: "It builds a new list with the elements where the condition is true. The old list is left as it was." },
      { id: "b", text: "It removes the elements from the original list." },
      { id: "c", text: "It totals amounts." },
      { id: "d", text: "It sorts in descending order." },
    ],
    explanation: "filter is a selection. reduce folds the list into one value. map transforms each element.",
  },
  "q-prog-arr-2": {
    prompt: "Why should reduce be given a starting value, for example 0?",
    choices: [
      { id: "a", text: "An empty list has no first element to start from. Without a starting value, reduce then throws." },
      { id: "b", text: "The starting value makes paid rows get totalled too." },
      { id: "c", text: "0 means the function is finished and doesn't need to read the list." },
      { id: "d", text: "It replaces all amounts with zero." },
    ],
    explanation: "The starting value is the total before the first row. For an empty subsidiary ledger it is also the only answer: 0.",
  },
  "q-prog-arr-3": {
    prompt: "In Python you often write a list comprehension instead of filter and map. What do they have in common?",
    choices: [
      { id: "a", text: "Both build a new sequence from an old one, and this course doesn't require you to run Python." },
      { id: "b", text: "Python and JavaScript are spelled the same, so the code can be pasted straight across." },
      { id: "c", text: "The list comprehension changes the source list in place." },
      { id: "d", text: "Python can't filter numbers." },
    ],
    explanation: "The idea is the same: describe the selection and what each row should become. The exercises run in JavaScript because that is what the browser runs here.",
  },
  "q-prog-txt-1": {
    prompt: "What does trim do to a text?",
    choices: [
      { id: "a", text: "It removes spaces at the start and end, not in the middle of the text." },
      { id: "b", text: "It removes all spaces, including those between words." },
      { id: "c", text: "It turns the text into a number." },
      { id: "d", text: "It throws an error if the text contains å, ä or ö." },
    ],
    explanation: "\"  Företagskonto  \" becomes \"Företagskonto\". The space in an amount like \"12 500\" is not at the edge, and trim doesn't affect it.",
  },
  "q-prog-txt-2": {
    prompt: "Why is new Date(\"2026-03-05\") a poor way to count days past due in this course?",
    choices: [
      { id: "a", text: "The interpretation depends on the time zone. A date without a time can land on the wrong day." },
      { id: "b", text: "JavaScript can't read years after 2020." },
      { id: "c", text: "Dates must always be the number 20260305." },
      { id: "d", text: "It only works in Excel." },
    ],
    explanation: "Split the text on the hyphens and count days with Date.UTC, or compare the parts. Then the time zone doesn't shift the day.",
  },
  "q-prog-txt-3": {
    prompt: "Number(\"12 500\") in JavaScript. What does it give?",
    choices: [
      { id: "a", text: "NaN, meaning not a number, because the space isn't part of the normal number format." },
      { id: "b", text: "12500." },
      { id: "c", text: "12." },
      { id: "d", text: "The text \"12 500\" unchanged." },
    ],
    explanation: "Remove the spaces first, and check that what is left is digits. Otherwise a failed read looks like an amount that can't be totalled.",
  },
  "q-prog-fel-1": {
    prompt: "What happens in JavaScript if you divide 80 000 by an area of 0 without checking first?",
    choices: [
      { id: "a", text: "You get Infinity, not an error that stops the function." },
      { id: "b", text: "You always get null." },
      { id: "c", text: "You get 0." },
      { id: "d", text: "The function waits until the area is greater than zero." },
    ],
    explanation: "Infinity can slip into a total and ruin the report without the program crashing. Return null, or throw an error that you catch, when the area is missing.",
  },
  "q-prog-fel-2": {
    prompt: "When does it make sense to throw an error instead of returning null?",
    choices: [
      { id: "a", text: "When the caller has to stop, for example if the account number is empty and the entry must not be written." },
      { id: "b", text: "Never. null is always clearer for someone reading a long list." },
      { id: "c", text: "Only when the amount is greater than 100 kr." },
      { id: "d", text: "When you want the error to count as 0 in the total." },
    ],
    explanation: "null in a list means that this particular row is missing a value and the others can be totalled. A throw means the whole step is invalid and must not carry on silently.",
  },
  "q-prog-fel-3": {
    prompt: "try and catch. What does catch catch?",
    choices: [
      { id: "a", text: "An error thrown in the try block, so that you can show it or deliberately carry on." },
      { id: "b", text: "Only misspelled account names in the BAS chart of accounts." },
      { id: "c", text: "All future errors in other files." },
      { id: "d", text: "Nothing. catch hides the error so that it no longer exists." },
    ],
    explanation: "catch receives the error you expected. Swallowing it without showing the row makes the bug invisible. Log what couldn't be read.",
  },
  "q-prog-asy-1": {
    prompt: "What is a promise, a Promise, in this course?",
    choices: [
      { id: "a", text: "A value that may arrive later. You wait for it with await, or receive it with then." },
      { id: "b", text: "Another word for a list." },
      { id: "c", text: "An accounting order that has already been approved." },
      { id: "d", text: "A number that is always ready the moment the line runs." },
    ],
    explanation: "The function can return the promise straight away. The caller has to wait before reading the total. Otherwise it totals the promise itself, not the number.",
  },
  "q-prog-asy-2": {
    prompt: "You forget await and put the promise into a total. What is the typical error?",
    choices: [
      { id: "a", text: "The total isn't the number. You have added an object that isn't ready yet." },
      { id: "b", text: "JavaScript waits automatically in every function." },
      { id: "c", text: "The promise always becomes 0." },
      { id: "d", text: "await is only needed in Python." },
    ],
    explanation: "async and await go together. Without await, the code carries on with the promise as the value. It rarely shows until the report displays something that isn't kronor.",
  },
  "q-prog-asy-3": {
    prompt: "A fetch from a finance system can fail. What should the function do then?",
    choices: [
      { id: "a", text: "Let the error show, so that the next step doesn't post an empty answer as if it were zero." },
      { id: "b", text: "Return 0, because a failed fetch means nothing is unpaid." },
      { id: "c", text: "Wait without limit until the server answers." },
      { id: "d", text: "Run the same entry once more to be safe, without knowing whether the first one went through." },
    ],
    explanation: "A network error and a real zero are different things. Show the error. Repeat a payment or a voucher only when you know the first one was not written.",
  },
  "q-prog-test-1": {
    prompt: "What is a test case in these exercises?",
    choices: [
      { id: "a", text: "A known input and the answer you have already worked out, which the code has to match." },
      { id: "b", text: "A comment saying the function is probably right." },
      { id: "c", text: "The same as running the function once on the whole year's file." },
      { id: "d", text: "A test that may only contain empty lists." },
    ],
    explanation: "A small case with a known answer catches mistakes before the function touches a real subsidiary ledger. An empty list and zero are cases too, not just the usual numbers.",
  },
  "q-prog-test-2": {
    prompt: "The starter code in an exercise returns 0 for antalFel, and one case has the wrong amount. Why isn't that good enough?",
    choices: [
      { id: "a", text: "0 says that no case failed, even when an actual value differs from the expected one." },
      { id: "b", text: "0 is always the right answer when the list has entries." },
      { id: "c", text: "The test only compares the length of the function's name." },
      { id: "d", text: "A wrong case shouldn't be part of a test." },
    ],
    explanation: "The test is there to disagree with you. A function that always says everything matched is green and still useless.",
  },
  "q-prog-test-3": {
    prompt: "Which extra case is most worth including when you total amounts?",
    choices: [
      { id: "a", text: "An empty list, and a list where one row should not be counted, for example a paid invoice." },
      { id: "b", text: "Only the largest amount you can think of." },
      { id: "c", text: "A case without an expected answer, so the test can't fail." },
      { id: "d", text: "The same case ten times." },
    ],
    explanation: "The edges are where totals tend to break: no rows, zero, and rows the filter should skip.",
  },
  "q-prog-data-1": {
    prompt: "You get rows with typ intakt or kostnad. How do you get the result?",
    choices: [
      { id: "a", text: "Total the income, total the costs, and take the difference." },
      { id: "b", text: "Add up all amounts regardless of type." },
      { id: "c", text: "Take the amount on the first row." },
      { id: "d", text: "Divide the number of rows by two." },
    ],
    explanation: "The type decides the sign. A cost is not income just because it sits in the same list.",
  },
  "q-prog-data-2": {
    prompt: "Fee 620 000 kr and area 0. What should the per sq m figure be in the exercise?",
    choices: [
      { id: "a", text: "null. Division by zero should not turn into a number in the report." },
      { id: "b", text: "0, because the cooperative then has no fee." },
      { id: "c", text: "620 000, the whole fee." },
      { id: "d", text: "1." },
    ],
    explanation: "The area is missing or zero. null is visible in the next step. 0 would look like a cooperative with no fee.",
  },
  "q-prog-data-3": {
    prompt: "Why build a new list with map instead of printing the numbers with console.log and returning nothing?",
    choices: [
      { id: "a", text: "The return value can be tested and passed on. A printout is just text in the log." },
      { id: "b", text: "console.log saves the rows in the database." },
      { id: "c", text: "map can only return text, not objects." },
      { id: "d", text: "A function without return is easier to reconcile against the subsidiary ledger." },
    ],
    explanation: "The next function can take the list and keep calculating. You can read a log, but you can't total it without interpreting the text again.",
  },
};

export const codeExercisesEn: Record<string, CodeText> = {
  "code-manadsavgift": {
    title: "Annual fee per month",
    prompt: "Write the function manadsavgift. It receives the annual fee in kronor and should return the amount per month.",
    hint: "Divide by 12 and return the result. You can store the intermediate step in a variable.",
    caseLabels: ["120 000 kr in a year", "18 600 kr in a year"],
  },
  "code-momsbelopp": {
    title: "Calculate the VAT",
    prompt: "Write momsbelopp(netto, procent). It should return the VAT (moms) in kronor, not the price including VAT.",
    hint: "The VAT is the net amount times the percentage, divided by 100.",
    caseLabels: ["10 000 kr at 25%", "8 000 kr at 6%"],
  },
  "code-paminnelse": {
    title: "When should the reminder go out?",
    prompt: "Write paminnelse(dagar). Return \"Påminnelse\" if the number of days is more than 10, otherwise \"Vänta\".",
    hint: "Day 10 should still wait. The condition is strictly greater than 10.",
    caseLabels: ["0 days", "10 days", "11 days"],
  },
  "code-avgiftstyp": {
    title: "High, middle or low",
    prompt: "Write avgiftstyp(belopp). 50 000 kr or more is \"Hög\". 20 000 kr or more is \"Mellan\". The rest is \"Låg\".",
    hint: "Test the highest limit first. Otherwise the middle limit also catches the high amounts.",
    caseLabels: ["61 000 kr", "22 000 kr", "19 999 kr"],
  },
  "code-summa": {
    title: "Total a list",
    prompt: "Write summa(tal). It receives a list of numbers and should return the total. An empty list should give 0.",
    hint: "Start at 0. Go through the list with for...of and add each number.",
    caseLabels: ["100, 250 and 50", "empty list"],
  },
  "code-rakna": {
    title: "Count the unpaid",
    prompt: "Write raknaObetalda(rader). Each row has a field status. Count how many are \"obetald\".",
    hint: "Increase a counter only when rad.status is exactly obetald.",
    caseLabels: ["two unpaid out of three", "no rows"],
  },
  "code-filter": {
    title: "Pick out the unpaid",
    prompt: "Write baraObetalda(rader). Return a new list with only the rows whose status is \"obetald\".",
    hint: "Create an empty list. push adds a row to it.",
    caseLabels: ["one paid and one unpaid", "all paid"],
  },
  "code-namn": {
    title: "A list of just the names",
    prompt: "Write namnLista(medlemmar). Each member has a field namn. Return a list of the names, in the same order.",
    hint: "Push medlem.namn, not the whole member object.",
    caseLabels: ["Nora and Amir"],
  },
  "code-snitt": {
    title: "Average with a guard for an empty list",
    prompt: "Write snitt(tal). Return the average. If the list is empty, return 0 rather than dividing by zero.",
    hint: "Stop with return 0 before the loop if the length is 0. Otherwise you get division by zero.",
    caseLabels: ["62, 78, 45 and 91", "empty list"],
  },
  "code-kvm": {
    title: "Cost per square metre",
    prompt: "Write kostnadPerKvm(belopp, yta). Return the amount divided by the area. If the area is 0, return 0.",
    hint: "Check the area first. The unfinished code crashes when the area is 0.",
    caseLabels: ["88 000 kr on 80 sq m", "area 0"],
  },
  "code-faktura": {
    title: "An object for the invoice",
    prompt: "Write obetaldFaktura(leverantor, belopp). Return an object with the fields leverantor, belopp and status. status should be \"obetald\".",
    hint: "Put status: \"obetald\" in the same object. Return the object, not just the amount.",
    caseLabels: ["Exempel El, 12 500 kr"],
  },
  "code-saldo": {
    title: "Balance on an account",
    prompt: "Write saldoPaKonto(rader, konto). Each row has konto, sida (\"debet\" or \"kredit\") and belopp. Debit increases the balance, credit decreases it. Count only the rows for the account that is passed in.",
    hint: "Skip any row where rad.konto isn't the account asked for. Credit should be subtracted, not ignored.",
    caseLabels: ["1930 after money in and out", "nothing on the account"],
  },
  "code-obetalt-belopp": {
    title: "Unpaid with filter and reduce",
    prompt: "Write obetaltBelopp(rader). Each row has status and belopp. Return the total of belopp where status is \"obetald\". An empty list should give 0.",
    hint: "filter first, then reduce. Give reduce a starting value of 0 so that an empty list doesn't crash.",
    caseLabels: ["100 unpaid and 40 paid", "empty list"],
  },
  "code-stora": {
    title: "Names of the large ones",
    prompt: "Write storaLeverantorer(rader, grans). Return a list of leverantor for the rows whose belopp is at least grans, in the order they came in.",
    hint: "filter keeps the rows. map picks leverantor out of the ones that are left.",
    caseLabels: ["at least 10 000"],
  },
  "code-kontorad": {
    title: "Account and name on one line",
    prompt: "Write kontorad(konto, namn). Return the account number, a space and the name without spaces at the start or end. \"  Företagskonto  \" should become \"Företagskonto\".",
    hint: "trim removes spaces at the ends. Plus joins texts together.",
    caseLabels: ["1930 with spaces", "already trimmed"],
  },
  "code-dagar": {
    title: "Days past the due date",
    prompt: "Write dagarForsenade(forfallo, idag). Both are text in the form YYYY-MM-DD. Return how many whole days idag is after the due date. The same day, and due dates in the future, should give 0.",
    hint: "Split the date on the hyphens. Date.UTC counts days without the time zone shifting the day. A negative difference should become 0.",
    caseLabels: ["1 March to 11 March", "same day", "not yet due"],
  },
  "code-kvm-saker": {
    title: "Kr per sq m, or null",
    prompt: "Write krPerKvm(belopp, yta). Return the amount divided by the area. If the area is not a number greater than 0, return null, not Infinity and not a made-up number.",
    hint: "Check the type, and that the area is greater than 0, before you divide. null is a deliberately missing answer.",
    caseLabels: ["80 000 kr on 80 sq m", "area 0", "area missing"],
  },
  "code-las-belopp": {
    title: "Read an amount from text",
    prompt: "Write lasBelopp(text). The text may contain spaces, for example \"12 500\". Remove the spaces and return the number if everything that is left is digits. Otherwise return null. Empty text should give null.",
    hint: "replaceAll removes spaces. Check that only digits are left before calling Number. Number(\"abc\") does not become null.",
    caseLabels: ["12 500", "abc", "blank"],
  },
  "code-senare": {
    title: "Total via a promise",
    prompt: "Write summeraSenare(tal). It should return a promise that resolves to the total of the numbers. An empty list should give 0. The function may be async.",
    hint: "Promise.resolve(summa) is a promise that is already resolved. reduce needs the starting value 0.",
    caseLabels: ["100, 250 and 50", "empty list"],
  },
  "code-antal-fel": {
    title: "Count the cases that didn't match",
    prompt: "Write antalFel(fall). Each case has faktiskt and vantat. Return how many cases are not strictly equal. An empty list should give 0.",
    hint: "filter keeps the mismatches. length is the count. Compare with !==.",
    caseLabels: ["one mismatch out of two", "no cases"],
  },
  "code-resultat": {
    title: "Income, costs, result",
    prompt: "Write resultatPerTyp(rader). Each row has typ, \"intakt\" or \"kostnad\", and belopp. Return an object with intakter, kostnader and resultat. resultat is income minus costs.",
    hint: "Total each type separately. The result is the difference, not the total of everything.",
    caseLabels: ["200 000 minus 120 000", "no rows"],
  },
  "code-per-kvm": {
    title: "Fee per sq m in a list",
    prompt: "Write avgiftPerKvm(rader). Each row has namn, avgift and yta. Return a new list with namn and perKvm. perKvm is the fee divided by the area, rounded to a whole number. If the area is 0, perKvm should be null.",
    hint: "map builds a new list. Math.round rounds. Don't divide when the area is 0.",
    caseLabels: ["two cooperatives"],
  },
};
