import type { LessonText, QuestionText, SqlText } from "./shape";

export const sqlLessonsEn: Record<string, LessonText> = {
  "sql-select": {
    title: "Fetch rows with SELECT",
    lede: "SELECT reads data. It changes nothing.",
    blocks: [
      {
        t: "p",
        text: "This track uses a fictional database with four housing cooperatives (bostadsrättsföreningar), their apartments, members, fees and supplier invoices. No real people, addresses or amounts. The column names have no å, ä or ö, for example forening and manad, so they are easy to type.",
      },
      { t: "h", text: "The two parts of a query" },
      {
        t: "p",
        text: "SELECT says which columns you want to see. FROM says which table they are in. A table is a grid: each row is one item, each column is a field.",
      },
      { t: "code", text: "SELECT namn, ort\nFROM forening" },
      {
        t: "table",
        caption: "The result is four rows, one per cooperative.",
        headers: ["namn", "ort"],
        rows: [
          ["Brf Exempellunden", "Exempelstad"],
          ["Brf Demogården", "Testköping"],
          ["Brf Fiktivhöjden", "Sagby"],
          ["Brf Provhamnen", "Exempelstad"],
        ],
      },
      { t: "h", text: "The asterisk and the semicolon" },
      {
        t: "p",
        text: "SELECT * means all columns. Use it when you want to see what a table looks like. In the exercises the columns must be named exactly as the task says, otherwise the answer counts as wrong even if the rows match. A semicolon at the end is fine but not needed here.",
      },
      {
        t: "note",
        text: "The exercises accept only a SELECT. Queries that change or delete data are blocked, and the database is reloaded on every run.",
      },
    ],
  },
  "sql-where": {
    title: "Filter with WHERE",
    lede: "WHERE keeps only the rows that meet the condition.",
    blocks: [
      {
        t: "p",
        text: "Without a filter you get the whole table. At work the question is almost always narrower: unpaid invoices, a particular town, a particular year.",
      },
      { t: "code", text: "SELECT namn\nFROM forening\nWHERE byggar > 2010" },
      {
        t: "p",
        text: "That condition matches only Brf Provhamnen, built in 2016. Brf Demogården is from 2004 and is not included. Text goes inside single quotes. Numbers are written without quotes.",
      },
      { t: "code", text: "WHERE ort = 'Exempelstad'\nWHERE status = 'obetald'\nWHERE forening_id = 1" },
      {
        t: "ul",
        items: [
          "= means equal to.",
          "< and > compare numbers, for example years and amounts.",
          "In this database the comparison treats capital and lowercase letters as different. Write obetald, not Obetald.",
        ],
      },
      {
        t: "note",
        text: "Several conditions can be combined with AND: status = 'obetald' AND forening_id = 1. Both must be true.",
      },
    ],
  },
  "sql-order": {
    title: "Sort with ORDER BY",
    lede: "ORDER BY changes the order, not which rows are included.",
    blocks: [
      {
        t: "p",
        text: "Without ORDER BY the database does not give you an order you can rely on. If you want to see the oldest building or the largest debt, say so explicitly.",
      },
      { t: "code", text: "SELECT namn, byggar\nFROM forening\nORDER BY byggar DESC" },
      {
        t: "table",
        caption: "DESC reverses the order: the latest year built comes first.",
        headers: ["namn", "byggar"],
        rows: [
          ["Brf Provhamnen", "2016"],
          ["Brf Demogården", "2004"],
          ["Brf Exempellunden", "1978"],
          ["Brf Fiktivhöjden", "1962"],
        ],
      },
      {
        t: "p",
        text: "Without DESC, numbers are sorted ascending, lowest first. WHERE and ORDER BY can be combined: filter first, then sort. In exercises where the order matters, the task says so.",
      },
    ],
  },
  "sql-agg": {
    title: "Calculate with COUNT, SUM and AVG",
    lede: "Three functions go a long way: count, total and average.",
    blocks: [
      {
        t: "p",
        text: "A report rarely asks for every row. It asks how many, how much and what the average is. These are the same questions a pivot table answers.",
      },
      { t: "code", text: "SELECT COUNT(*) AS antal\nFROM forening\nWHERE ort = 'Exempelstad'" },
      {
        t: "p",
        text: "It returns one row with the value 2. AS antal names the column. Without an alias the column gets a technical name, and the exercise check requires the name given in the task.",
      },
      {
        t: "ul",
        items: [
          "COUNT(*) counts rows.",
          "SUM(belopp) adds up kronor.",
          "AVG(yta_kvm) calculates the mean.",
        ],
      },
      {
        t: "p",
        text: "WHERE applies before the calculation. The SUM of all invoices is not the same as the SUM of the unpaid ones. The average for cooperative 4, apartments 401–403, is 58 square metres: (58 + 76 + 40) / 3.",
      },
      {
        t: "note",
        text: "The functions return a single row unless you group. Groups come in the next lesson.",
      },
    ],
  },
  "sql-group": {
    title: "One row per group with GROUP BY",
    lede: "GROUP BY splits the total: one row per cooperative, status or month.",
    blocks: [
      {
        t: "p",
        text: "SUM without GROUP BY gives a single total. GROUP BY forening_id gives one total per cooperative. That is what a follow-up per cooperative usually looks like.",
      },
      { t: "code", text: "SELECT status, COUNT(*) AS antal\nFROM faktura\nGROUP BY status" },
      {
        t: "table",
        caption: "Nine invoices are paid and nine are unpaid.",
        headers: ["status", "antal"],
        rows: [
          ["betald", "9"],
          ["obetald", "9"],
        ],
      },
      {
        t: "p",
        text: "Every column in SELECT must either be in GROUP BY or be wrapped in a function such as COUNT or SUM. Otherwise it is unclear which value should be shown for the group.",
      },
      {
        t: "p",
        text: "WHERE status = 'obetald' before GROUP BY means only unpaid rows are added up. A cooperative with no such rows does not appear at all. Brf Provhamnen's fees for January to April 2026 are all paid, so that cooperative is missing from a query like that.",
      },
    ],
  },
  "sql-having": {
    title: "Filter groups with HAVING",
    lede: "WHERE filters rows. HAVING filters finished groups.",
    blocks: [
      {
        t: "p",
        text: "You cannot write WHERE SUM(belopp) > 20000. The total does not exist yet when the rows are filtered. HAVING comes after GROUP BY and can test the total.",
      },
      { t: "code", text: "SELECT forening_id, COUNT(*) AS antal\nFROM faktura\nGROUP BY forening_id\nHAVING COUNT(*) > 4" },
      {
        t: "p",
        text: "Brf Exempellunden has 6 invoices and Brf Fiktivhöjden has 5. The other two cooperatives have 4 and 3, so they drop out. The condition applies to the count in the group, not to a single invoice.",
      },
      {
        t: "p",
        text: "In the exercise you combine both filters: WHERE keeps unpaid invoices, GROUP BY adds up per cooperative, HAVING keeps groups over 20,000 kr.",
      },
      {
        t: "note",
        text: "The order to remember: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY. You write SELECT first, but think of the filter on rows before the filter on groups.",
      },
    ],
  },
  "sql-join": {
    title: "Link tables with JOIN",
    lede: "The name is in one table and the amount in another. JOIN brings them together.",
    blocks: [
      {
        t: "p",
        text: "The invoice has forening_id, not the cooperative's name. The member has lagenhet_id, not the apartment number. The id is the key between the tables. It is the same idea as a relationship in a data model.",
      },
      { t: "code", text: "SELECT forening.namn, lagenhet.nummer\nFROM forening\nJOIN lagenhet ON lagenhet.forening_id = forening.id\nWHERE forening.ort = 'Testköping'" },
      {
        t: "p",
        text: "That gives apartments 201, 202 and 203, all in Brf Demogården. ON describes how the rows belong together. Put the table name in front of the column when the same kind of name exists in both tables.",
      },
      { t: "h", text: "Inner JOIN and LEFT JOIN" },
      {
        t: "p",
        text: "JOIN without LEFT is an inner join: only rows that find a match are included. Apartment 403 in Brf Provhamnen has no member. It disappears in an inner JOIN.",
      },
      {
        t: "p",
        text: "LEFT JOIN from lagenhet keeps every apartment. If there is no member, namn is NULL. NULL means the value is missing. It is not the same as empty text or the number zero.",
      },
      {
        t: "note",
        text: "When you group after a JOIN, GROUP BY should contain the columns you show unchanged, for example forening.id and forening.namn. SQLite is lenient; other databases are stricter. Get used to the stricter form.",
      },
    ],
  },
  "sql-case": {
    title: "CASE and NULL",
    lede: "CASE relabels values. NULL is a missing value, and it does not follow ordinary comparisons.",
    blocks: [
      {
        t: "p",
        text: "So far the filters have been yes or no: obetald or not. Often you want to keep the row and add a label. Unpaid invoices of at least 10,000 kr can be called stor and the rest liten, without splitting the query in two.",
      },
      {
        t: "code",
        text: "SELECT leverantor, belopp,\n  CASE WHEN belopp >= 10000 THEN 'stor' ELSE 'liten' END AS klass\nFROM faktura\nWHERE status = 'obetald'",
      },
      {
        t: "p",
        text: "CASE is read from the top. The first true WHEN wins. ELSE takes the rest. Without ELSE the result is NULL when no condition matches. That is easy to miss in a report: empty cells that look like zero.",
      },
      { t: "h", text: "NULL is not zero" },
      {
        t: "p",
        text: "The projekt table has a column utfall that may be empty. Empty means the actual has not been entered, not that the project cost 0 kr. The comparison utfall = NULL is never true. Write utfall IS NULL. The opposite is IS NOT NULL.",
      },
      {
        t: "table",
        caption: "Three ways to count projects. The difference is how NULL is treated.",
        headers: ["Expression", "What it does", "In the exercise data"],
        rows: [
          ["COUNT(*)", "Counts rows", "6"],
          ["COUNT(utfall)", "Skips NULL", "3"],
          ["SUM(utfall)", "Skips NULL, as if those rows were not there", "Only the actuals that are filled in"],
        ],
      },
      {
        t: "p",
        text: "COALESCE(utfall, 0) replaces NULL with 0 in the result. Do that only when 0 is what you mean, for example a total that should show as zero kronor. Do not do it if you still need to see that the information is missing.",
      },
      {
        t: "note",
        text: "AVG also skips NULL. A project without an actual does not pull the average down. That may be right, and it may hide that half of the rows are not finished. Count the missing rows separately.",
      },
    ],
  },
  "sql-sub": {
    title: "Subqueries and JOIN traps",
    lede: "One query can use the answer from another. A JOIN can also multiply rows so that the total gets too large.",
    blocks: [
      {
        t: "p",
        text: "A subquery is a SELECT inside parentheses. It can return a single number, for example the average floor area in the same cooperative, or a list. The correlated kind runs again for each outer row: andra.forening_id = lagenhet.forening_id means the cooperative the row itself belongs to.",
      },
      {
        t: "code",
        text: "SELECT nummer, yta_kvm\nFROM lagenhet\nWHERE yta_kvm > (\n  SELECT AVG(yta_kvm)\n  FROM lagenhet AS andra\n  WHERE andra.forening_id = lagenhet.forening_id\n)",
      },
      {
        t: "p",
        text: "The average in Brf Exempellunden is 69 square metres. Apartment 101, at 62, is not included. Apartment 102, at 78, is included. A fixed condition yta_kvm > 60 would have included 101 and missed that the cooperatives have different housing stock.",
      },
      { t: "h", text: "A LEFT JOIN that becomes an inner join" },
      {
        t: "p",
        text: "LEFT JOIN from lagenhet keeps the vacant 403 with namn NULL. If you then write WHERE medlem.namn IS NOT NULL, or filter on medlem.inflytt, 403 disappears again. The condition on the right-hand table belongs in ON if the vacant rows should stay.",
      },
      { t: "h", text: "The total that is counted twice" },
      {
        t: "p",
        text: "Brf Exempellunden has three unpaid invoices, 26,000 kr together, and two unpaid fee months. If you join both faktura and avgift to the cooperative before adding up, every invoice is paired with every fee. Six rows give 52,000 kr as the invoice total. No amount in the tables is wrong. The join has multiplied them.",
      },
      {
        t: "table",
        caption: "The right way: add up each table on its own, then join the totals.",
        headers: ["Cooperative", "Unpaid invoices", "Unpaid fees"],
        rows: [
          ["Brf Demogården", "5 500", "22 000"],
          ["Brf Exempellunden", "26 000", "96 500"],
          ["Brf Fiktivhöjden", "52 800", "183 000"],
          ["Brf Provhamnen", "11 200", "0"],
        ],
      },
      {
        t: "note",
        text: "Provhamnen has no unpaid fees. An inner JOIN against avgift would lose the cooperative. COALESCE(..., 0) shows zero, which is an amount. NULL would mean that the total could not be calculated.",
      },
    ],
  },
  "sql-cte": {
    title: "CTE: name an intermediate result",
    lede: "WITH gives a step a name, so that the next part of the query can read it without nested parentheses.",
    blocks: [
      {
        t: "p",
        text: "A CTE, common table expression, is a subquery that comes first and has a name. It exists only while the query runs. Nothing is saved in the exercise editor. The next run reads the tables again from scratch.",
      },
      {
        t: "code",
        text: "WITH resultat AS (\n  SELECT forening_id, intakt - kostnad AS resultat\n  FROM manad\n)\nSELECT DISTINCT forening_id\nFROM resultat\nWHERE resultat < 0",
      },
      {
        t: "p",
        text: "The manad table has income and cost for January to April, fictional and in whole kronor. Brf Exempellunden has one month in the red: March, 48,000 minus 52,000. Brf Fiktivhöjden also has one, March, 61,000 minus 70,000. The other two cooperatives are in the black every month. DISTINCT means a cooperative does not appear once per bad month.",
      },
      {
        t: "p",
        text: "The same CTE can be read twice. First one row per cooperative with the unpaid invoice amount, then an average of those rows. The average of 26,000, 5,500, 52,800 and 11,200 is 23,875. Exempellunden and Fiktivhöjden are above it. Without a CTE the average would have needed a subquery that repeated the same grouping.",
      },
      {
        t: "ul",
        items: [
          "Name the CTE after what a row means: per, resultat, obetalt. Not t1.",
          "Filter raw rows inside the CTE with WHERE. Filter the named result in the outer query.",
          "A CTE does not change SUM. It only makes the step visible.",
        ],
      },
      {
        t: "note",
        text: "Several CTEs are separated by commas: WITH a AS (...), b AS (...). b may read a. The order is top to bottom.",
      },
    ],
  },
  "sql-fonster": {
    title: "Window functions",
    lede: "A window calculates across several rows and still keeps the month's own row.",
    blocks: [
      {
        t: "p",
        text: "GROUP BY answers with one row per cooperative. The board often asks something else: show each month, and next to it how the year has gone so far. Then the rows must stay. The window function does the calculation in an extra column.",
      },
      {
        t: "code",
        text: "SELECT manad,\n  intakt - kostnad AS resultat,\n  SUM(intakt - kostnad) OVER (ORDER BY manad) AS ackumulerat\nFROM manad\nWHERE forening_id = 1",
      },
      {
        t: "table",
        caption: "Brf Exempellunden, fictional kronor.",
        headers: ["Month", "Result", "Running total"],
        rows: [
          ["1", "7 000", "7 000"],
          ["2", "9 000", "16 000"],
          ["3", "−4 000", "12 000"],
          ["4", "4 500", "16 500"],
        ],
      },
      {
        t: "p",
        text: "OVER (ORDER BY manad) says that the total grows in month order. PARTITION BY forening_id would start over for each cooperative if the query covered all four. Without a partition, and with all cooperatives in the same result, April in one cooperative would be added on top of another. This exercise filters with WHERE forening_id = 1, so the partition is not needed.",
      },
      { t: "h", text: "LAG and row numbers" },
      {
        t: "p",
        text: "LAG(intakt) OVER (ORDER BY manad) fetches the previous row. January has no previous row, so the change is NULL. April minus March is 48,500 minus 48,000, which is 500. ROW_NUMBER() OVER (ORDER BY kostnad DESC) numbers the rows. It does not change the order of what you see unless you also have ORDER BY in the outer query. The window's ORDER BY and the query's ORDER BY are two different things.",
      },
      {
        t: "note",
        text: "The window reads the rows after WHERE. It does not filter out months. If you only want to see rows where the running total is negative, you have to put the window in a CTE and filter in the outer query. WHERE cannot see the alias ackumulerat.",
      },
    ],
  },
  "sql-kvalitet": {
    title: "Indexes, plans, views and data quality",
    lede: "The right answer depends on the rows. Indexes and views do not fix an error in the underlying data.",
    blocks: [
      {
        t: "p",
        text: "When the table grows from eighteen invoices to eighteen thousand, the same SELECT takes longer. An index is a sorted lookup path on a column, for example faktura.status or faktura.forening_id. The database can then jump to the unpaid rows instead of reading the whole table. The result should be the same with or without an index. If the figure changes, the query is wrong, not the index.",
      },
      {
        t: "code",
        text: "CREATE INDEX idx_faktura_status ON faktura(status);\n\nEXPLAIN QUERY PLAN\nSELECT SUM(belopp) FROM faktura WHERE status = 'obetald';",
      },
      {
        t: "p",
        text: "EXPLAIN QUERY PLAN shows how SQLite intends to read, not the answer. The exercise editor accepts only a SELECT or WITH, so the two statements above are for reading only. CREATE and EXPLAIN are blocked on purpose. You should be able to read a plan and know that it is not a reconciliation.",
      },
      { t: "h", text: "Views" },
      {
        t: "p",
        text: "A view is a named SELECT. CREATE VIEW obetalt AS SELECT ... lets the next query say FROM obetalt. Ordinary views do not store the rows. They run the query again, so new invoices are included. A materialized view is a copy and can go out of date. In this app you write SELECT every time. The benefit of a view in a live system is that everyone uses the same definition of obetalt, instead of each person having their own.",
      },
      { t: "h", text: "Quality before reporting" },
      {
        t: "p",
        text: "The avstamning table is built with two errors that are common in extracts. One bank row has no amount. Brf Provhamnen has the same bank row twice, 50,000 kr. If you add up without seeing them, cooperative 2 goes unseen in the total and cooperative 4 comes out too large. The check is two queries: belopp IS NULL, and groups with COUNT(*) > 1.",
      },
      {
        t: "ul",
        items: [
          "NULL is missing information. 0 is an amount. Do not mix them in a reconciliation.",
          "Duplicates show up with GROUP BY and HAVING COUNT(*) > 1.",
          "An index makes the lookup faster. It does not remove the duplicate.",
          "Reconcile a total against the source, for example the subsidiary ledger (reskontra), before you build the next view on top of it.",
        ],
      },
      {
        t: "note",
        text: "The project named Fasadprov appears twice for cooperative 3, once with a budget of 0 and no actual. The same name is not the same row. An id tells them apart. A report that groups only by name merges them.",
      },
    ],
  },
};

export const sqlQuestionsEn: Record<string, QuestionText> = {
  "q-sql-select-1": {
    prompt: "What does FROM do in a SELECT query?",
    choices: [
      { id: "a", text: "It says which table the rows are fetched from." },
      { id: "b", text: "It sorts the result in descending order." },
      { id: "c", text: "It removes rows that do not match." },
      { id: "d", text: "It saves the query as a new table." },
    ],
    explanation: "FROM names the table. SELECT chooses columns, WHERE filters and ORDER BY sorts.",
  },
  "q-sql-select-2": {
    prompt: "What does SELECT * mean?",
    choices: [
      { id: "a", text: "Only columns that contain numbers." },
      { id: "b", text: "All columns in the table." },
      { id: "c", text: "Only the first row." },
      { id: "d", text: "That the query also changes data." },
    ],
    explanation: "The asterisk means all columns. It is good when you are looking around, and less good when a report needs a fixed shape.",
  },
  "q-sql-select-3": {
    prompt: "Why are the column names here written without å, ä and ö?",
    choices: [
      { id: "a", text: "SQL cannot handle Swedish letters." },
      { id: "b", text: "So that they are easy to type. It is a choice made for the exercise database, not a requirement in SQL." },
      { id: "c", text: "The BAS chart of accounts forbids å, ä and ö in databases." },
      { id: "d", text: "Because SQLite only has three columns." },
    ],
    explanation: "SQL handles å, ä and ö. In this exercise the names are simplified, for example forening and manad, so that they are quick to type on a phone.",
  },
  "q-sql-where-1": {
    prompt: "Which clause limits which rows are included?",
    choices: [
      { id: "a", text: "WHERE" },
      { id: "b", text: "FROM" },
      { id: "c", text: "ORDER BY" },
      { id: "d", text: "AS" },
    ],
    explanation: "WHERE tests every row. Rows that do not meet the condition are removed before the result is shown.",
  },
  "q-sql-where-2": {
    prompt: "How is the text value obetald written in this database?",
    choices: [
      { id: "a", text: "status = obetald" },
      { id: "b", text: "status = 'obetald'" },
      { id: "c", text: "status == \"Obetald\"" },
      { id: "d", text: "WHERE obetald" },
    ],
    explanation: "Text is surrounded by single quotes. The value in the table is obetald with a lowercase o. Obetald with a capital O would not match.",
  },
  "q-sql-where-3": {
    prompt: "You want to see cooperatives in Exempelstad. Where does the condition belong?",
    choices: [
      { id: "a", text: "In SELECT, after the list of columns." },
      { id: "b", text: "In WHERE, after the table name." },
      { id: "c", text: "Instead of FROM." },
      { id: "d", text: "You cannot filter on town." },
    ],
    explanation: "The pattern is SELECT columns FROM table WHERE condition. The town filter is a condition, not a list of columns.",
  },
  "q-sql-order-1": {
    prompt: "How do you sort with the highest amount first?",
    choices: [
      { id: "a", text: "ORDER BY belopp DESC" },
      { id: "b", text: "ORDER BY belopp ASC" },
      { id: "c", text: "WHERE belopp DESC" },
      { id: "d", text: "GROUP BY belopp" },
    ],
    explanation: "DESC is descending order. Without DESC, or with ASC, the lowest value comes first.",
  },
  "q-sql-order-2": {
    prompt: "What does ORDER BY change?",
    choices: [
      { id: "a", text: "Which rows are included." },
      { id: "b", text: "The order in which the rows are shown." },
      { id: "c", text: "The total of the amounts." },
      { id: "d", text: "The name of the table." },
    ],
    explanation: "ORDER BY sorts. It does not remove rows. WHERE does that.",
  },
  "q-sql-order-3": {
    prompt: "You need to find the oldest buildings. Which order is right if the earliest year built should come first?",
    choices: [
      { id: "a", text: "ORDER BY byggar" },
      { id: "b", text: "ORDER BY byggar DESC" },
      { id: "c", text: "ORDER BY namn DESC" },
      { id: "d", text: "WHERE byggar DESC" },
    ],
    explanation: "An earlier year is a smaller number. ORDER BY byggar without DESC puts the smallest year first.",
  },
  "q-sql-agg-1": {
    prompt: "Which function counts the number of rows?",
    choices: [
      { id: "a", text: "COUNT" },
      { id: "b", text: "SUM" },
      { id: "c", text: "AVG" },
      { id: "d", text: "ORDER BY" },
    ],
    explanation: "COUNT counts rows. SUM adds up numbers and AVG calculates the mean.",
  },
  "q-sql-agg-2": {
    prompt: "Why use an alias, for example AS summa?",
    choices: [
      { id: "a", text: "So that the result column gets a name you have chosen." },
      { id: "b", text: "So that the database deletes zeros." },
      { id: "c", text: "AS means the query may only return one row." },
      { id: "d", text: "An alias replaces WHERE." },
    ],
    explanation: "AS gives the column a readable name. In the exercises the name must be exactly what the task asks for, otherwise the comparison does not match.",
  },
  "q-sql-agg-3": {
    prompt: "You want to know the average size of the apartments in a cooperative. Which function fits?",
    choices: [
      { id: "a", text: "AVG" },
      { id: "b", text: "COUNT on namn" },
      { id: "c", text: "ORDER BY yta_kvm" },
      { id: "d", text: "JOIN" },
    ],
    explanation: "AVG(yta_kvm) is the mean of the floor areas. Filter with WHERE if you only want one cooperative.",
  },
  "q-sql-group-1": {
    prompt: "What does GROUP BY forening_id do together with SUM(belopp)?",
    choices: [
      { id: "a", text: "It gives one total per cooperative." },
      { id: "b", text: "It sorts the cooperatives alphabetically." },
      { id: "c", text: "It links two tables." },
      { id: "d", text: "It shows only the first invoice." },
    ],
    explanation: "GROUP BY collects rows with the same forening_id. SUM is then calculated once per group, not once for the whole table.",
  },
  "q-sql-group-2": {
    prompt: "Where do you filter out paid rows before they are added up?",
    choices: [
      { id: "a", text: "In WHERE" },
      { id: "b", text: "In the SELECT list" },
      { id: "c", text: "With a colon after the table name" },
      { id: "d", text: "You cannot. SUM always includes every status." },
    ],
    explanation: "WHERE runs before the grouping. If you only want to add up unpaid amounts, you write WHERE status = 'obetald' and then GROUP BY.",
  },
  "q-sql-group-3": {
    prompt: "A cooperative has no unpaid fees. You filter on obetald and group per cooperative. What happens to that cooperative?",
    choices: [
      { id: "a", text: "It gets the total 0." },
      { id: "b", text: "It is not included, because no rows are left to group." },
      { id: "c", text: "The query gives an error." },
      { id: "d", text: "It is shown twice." },
    ],
    explanation: "WHERE removes the paid rows first. A cooperative with no unpaid rows has no group to show. That is why Brf Provhamnen is missing in that exercise.",
  },
  "q-sql-having-1": {
    prompt: "When do you use HAVING instead of WHERE?",
    choices: [
      { id: "a", text: "When the condition applies to a group, for example a SUM." },
      { id: "b", text: "When you want to rename a column." },
      { id: "c", text: "When you fetch all columns." },
      { id: "d", text: "HAVING and WHERE are the same thing." },
    ],
    explanation: "WHERE filters rows. HAVING filters finished groups. A condition on SUM belongs in HAVING.",
  },
  "q-sql-having-2": {
    prompt: "Which order is correct?",
    choices: [
      { id: "a", text: "WHERE, then GROUP BY, then HAVING." },
      { id: "b", text: "HAVING, then WHERE, then SELECT." },
      { id: "c", text: "GROUP BY must come before FROM." },
      { id: "d", text: "ORDER BY must come before WHERE." },
    ],
    explanation: "First rows are chosen with WHERE, then groups are built, then HAVING can remove groups. ORDER BY comes last if you sort.",
  },
  "q-sql-having-3": {
    prompt: "You already have WHERE status = 'obetald'. What does HAVING SUM(belopp) > 20000 add?",
    choices: [
      { id: "a", text: "Only groups whose unpaid total is over 20,000 kr remain." },
      { id: "b", text: "Every invoice under 20,000 kr is removed, and the total is not calculated." },
      { id: "c", text: "All amounts are increased by 20,000 kr." },
      { id: "d", text: "The query shows only the cooperative's name." },
    ],
    explanation: "WHERE has already kept the unpaid invoices. HAVING looks at the total per cooperative and removes groups that do not exceed 20,000 kr.",
  },
  "q-sql-join-1": {
    prompt: "What does JOIN do in these exercises?",
    choices: [
      { id: "a", text: "It links rows in two tables through a condition, for example an id." },
      { id: "b", text: "It adds up a column." },
      { id: "c", text: "It renames the database." },
      { id: "d", text: "It sorts by the Swedish alphabet." },
    ],
    explanation: "JOIN pairs rows. Here, for example, medlem.lagenhet_id is linked to lagenhet.id, or faktura.forening_id to forening.id.",
  },
  "q-sql-join-2": {
    prompt: "Apartment 403 has no member. What does an ordinary JOIN between lagenhet and medlem do?",
    choices: [
      { id: "a", text: "403 is not included." },
      { id: "b", text: "403 is included and the name automatically becomes empty text." },
      { id: "c", text: "The query includes 403 twice." },
      { id: "d", text: "JOIN requires every apartment to be vacant." },
    ],
    explanation: "An inner JOIN keeps only pairs that match. With no member there is no pair, so the vacant apartment disappears.",
  },
  "q-sql-join-3": {
    prompt: "How do you include vacant apartments, with NULL where there is no member?",
    choices: [
      { id: "a", text: "LEFT JOIN from lagenhet to medlem." },
      { id: "b", text: "WHERE namn = NULL" },
      { id: "c", text: "GROUP BY nummer" },
      { id: "d", text: "SELECT DISTINCT status" },
    ],
    explanation: "LEFT JOIN keeps every row from the left-hand table. If a member is missing, namn is NULL, meaning a missing value, not empty text.",
  },
  "q-sql-case-1": {
    prompt: "What does CASE do in a SELECT?",
    choices: [
      { id: "a", text: "It swaps one value for another depending on a condition, row by row." },
      { id: "b", text: "It creates a new table that is saved in the database." },
      { id: "c", text: "It filters out groups, like HAVING." },
      { id: "d", text: "It sorts in descending order without ORDER BY." },
    ],
    explanation: "CASE is an expression. It does not change the rows in the table. It calculates a value that you can name with AS.",
  },
  "q-sql-case-2": {
    prompt: "Why does WHERE utfall = NULL return no rows, even when utfall is missing?",
    choices: [
      { id: "a", text: "A comparison with = against NULL is never true. A missing value is tested with IS NULL." },
      { id: "b", text: "NULL is always equal to 0, so the condition looks for zero." },
      { id: "c", text: "SQLite has no NULL. The column is empty text." },
      { id: "d", text: "WHERE cannot be used on the projekt table." },
    ],
    explanation: "NULL means the value is missing. It is not equal to anything, not even another NULL. IS NULL is the test.",
  },
  "q-sql-case-3": {
    prompt: "COUNT(utfall) and COUNT(*) on projekt. What is the difference?",
    choices: [
      { id: "a", text: "COUNT(*) counts rows. COUNT(utfall) skips rows where utfall is NULL." },
      { id: "b", text: "They are always the same number." },
      { id: "c", text: "COUNT(*) skips NULL and COUNT(utfall) counts them as 1." },
      { id: "d", text: "COUNT(utfall) adds up the amounts." },
    ],
    explanation: "In the exercise data, three projects have an actual and three do not. COUNT(*) is 6. COUNT(utfall) is 3.",
  },
  "q-sql-sub-1": {
    prompt: "What is a subquery?",
    choices: [
      { id: "a", text: "A SELECT inside another query, for example to compare against an average." },
      { id: "b", text: "Another name for ORDER BY." },
      { id: "c", text: "A query that deletes the rows it reads." },
      { id: "d", text: "Only allowed in HAVING, never in WHERE." },
    ],
    explanation: "The subquery runs as a result of its own. The outer query uses it, for example as a number to compare with.",
  },
  "q-sql-sub-2": {
    prompt: "You have a LEFT JOIN from lagenhet to medlem and then add WHERE medlem.namn IS NOT NULL. What happens to apartment 403?",
    choices: [
      { id: "a", text: "It disappears. The condition on the right-hand table removes the row where namn is NULL, and the LEFT JOIN behaves like an inner JOIN." },
      { id: "b", text: "It stays, with namn NULL, because LEFT JOIN always wins over WHERE." },
      { id: "c", text: "All apartments disappear." },
      { id: "d", text: "403 is duplicated once for every member in the whole database." },
    ],
    explanation: "WHERE runs after the join. A requirement that the right-hand column is not NULL throws away the rows that the LEFT JOIN had just kept.",
  },
  "q-sql-sub-3": {
    prompt: "Brf Exempellunden has three unpaid invoices and two unpaid fee months. You join both tables to the cooperative and add up the invoice amount. What is the risk?",
    choices: [
      { id: "a", text: "Every invoice is paired with every fee. The invoice total is counted several times." },
      { id: "b", text: "SUM can only be calculated once per table, so the result is always right." },
      { id: "c", text: "LEFT JOIN removes duplicates automatically." },
      { id: "d", text: "GROUP BY namn turns the product into a single unchanged total." },
    ],
    explanation: "Three invoices times two fees gives six rows. Unpaid invoices of 26,000 kr become 52,000 kr if you add up after that join. Add up each table on its own first.",
  },
  "q-sql-cte-1": {
    prompt: "What is a CTE?",
    choices: [
      { id: "a", text: "A named intermediate result, written with WITH, that the query after it can read." },
      { id: "b", text: "A table that remains after the query has finished in this exercise database." },
      { id: "c", text: "An index." },
      { id: "d", text: "Another word for NULL." },
    ],
    explanation: "WITH name AS (SELECT ...) makes the result readable further down in the same query. It is not saved as a table.",
  },
  "q-sql-cte-2": {
    prompt: "When is a CTE clearer than a nested subquery?",
    choices: [
      { id: "a", text: "When the same intermediate result is used more than once, or when the steps become hard to read from the inside out." },
      { id: "b", text: "Only when the query changes data." },
      { id: "c", text: "Never. A CTE always gives a different result from the same SELECT nested." },
      { id: "d", text: "Only in ORDER BY." },
    ],
    explanation: "The CTE does not change the rules for SUM or WHERE. It gives the step a name so that the next person can read the query from top to bottom.",
  },
  "q-sql-cte-3": {
    prompt: "You write WITH per AS (...) and then SELECT AVG(obetalt) FROM per. What is per?",
    choices: [
      { id: "a", text: "The name of the intermediate result in that particular query." },
      { id: "b", text: "A column in the faktura table." },
      { id: "c", text: "A reserved word meaning percent." },
      { id: "d", text: "The cooperative's id." },
    ],
    explanation: "You choose the name after WITH yourself. per is not a table in the exercise database until the query defines it.",
  },
  "q-sql-win-1": {
    prompt: "What separates SUM(belopp) OVER (PARTITION BY forening_id) from SUM(belopp) with GROUP BY forening_id?",
    choices: [
      { id: "a", text: "The window keeps the detail rows and puts the total on every row. GROUP BY turns the group into one row." },
      { id: "b", text: "They always give exactly the same number of rows." },
      { id: "c", text: "OVER deletes the rows that are not in the partition." },
      { id: "d", text: "GROUP BY cannot be used together with WHERE." },
    ],
    explanation: "The window function calculates over a frame but leaves the rows in place. That is how a running balance can sit next to the month's own result.",
  },
  "q-sql-win-2": {
    prompt: "What does LAG(intakt) return on the January row if the window is sorted by month and there is no earlier month?",
    choices: [
      { id: "a", text: "It returns NULL." },
      { id: "b", text: "0." },
      { id: "c", text: "The same income as January." },
      { id: "d", text: "The total for the year." },
    ],
    explanation: "LAG looks one row back. If there is no row, the value is NULL. Do not turn it into 0 unless you mean that the change is zero.",
  },
  "q-sql-win-3": {
    prompt: "You want a running result per cooperative, not a single running figure for all cooperatives together. What is missing?",
    choices: [
      { id: "a", text: "PARTITION BY forening_id, so that each cooperative starts over." },
      { id: "b", text: "An extra WHERE that removes January." },
      { id: "c", text: "GROUP BY manad, otherwise OVER does not work." },
      { id: "d", text: "ORDER BY instead of WHERE, and nothing else." },
    ],
    explanation: "ORDER BY in OVER sets the order inside the window. PARTITION BY divides the window. Without a partition the total carries on across the boundary between cooperatives if all the rows are in the same query.",
  },
  "q-sql-kval-1": {
    prompt: "What does an index change in the result of a SELECT?",
    choices: [
      { id: "a", text: "Nothing, if the query is the same. The index can change how the database searches, not which rows meet the condition." },
      { id: "b", text: "It adds rows that have no index." },
      { id: "c", text: "It removes duplicates even without DISTINCT or GROUP BY." },
      { id: "d", text: "It turns NULL into 0." },
    ],
    explanation: "The right answer is a question of which rows match. An index is a lookup structure. Wrong rows do not become right because a column is indexed.",
  },
  "q-sql-kval-2": {
    prompt: "What is a view?",
    choices: [
      { id: "a", text: "A saved SELECT with a name. Whoever reads the view runs the query again, unless it is a materialized copy." },
      { id: "b", text: "A copy of the table that never changes when the invoices change." },
      { id: "c", text: "A password for the database." },
      { id: "d", text: "The same thing as an index." },
    ],
    explanation: "CREATE VIEW name AS SELECT ... saves the query. In this exercise editor CREATE is turned off, so you write the SELECT directly. The idea is the same.",
  },
  "q-sql-kval-3": {
    prompt: "A reconciliation has two bank rows with the same cooperative and the same amount, and one row where belopp is NULL. What is a reasonable first check?",
    choices: [
      { id: "a", text: "Look for rows where belopp IS NULL, and groups where COUNT is greater than 1, before you trust the total." },
      { id: "b", text: "Replace NULL with the cooperative's entire turnover so that the report is complete." },
      { id: "c", text: "Remove GROUP BY so that the duplicates disappear." },
      { id: "d", text: "An index means the duplicates are no longer counted." },
    ],
    explanation: "NULL and duplicates change the total in different ways. The check is a query that shows the exceptions, not an adjustment that hides them.",
  },
};

export const sqlExercisesEn: Record<string, SqlText> = {
  "sql-namn-ort": {
    title: "Name and town",
    prompt: "Get namn and ort (name and town) for every cooperative. No other columns.",
    hint: "Write the columns after SELECT, separated by commas.",
  },
  "sql-yta": {
    title: "Apartment floor area",
    prompt: "Get nummer and yta_kvm for every apartment.",
    hint: "The table is called lagenhet. The columns are called nummer and yta_kvm.",
  },
  "sql-exempelstad": {
    title: "Cooperatives in Exempelstad",
    prompt: "Which cooperatives are in Exempelstad? Show only the namn column.",
    hint: "Text goes inside single quotes: 'Exempelstad'.",
  },
  "sql-obetalda-filter": {
    title: "Unpaid invoices",
    prompt: "Show leverantor and belopp for invoices where status is obetald.",
    hint: "The status value in the database is the lowercase word obetald.",
  },
  "sql-gamla": {
    title: "Oldest first",
    prompt: "Cooperatives built before 2000. Show namn and byggar, oldest first.",
    hint: "ORDER BY byggar without DESC sorts from the earliest year.",
  },
  "sql-obetalda-sort": {
    title: "Largest unpaid amount first",
    prompt: "Unpaid invoices. Show leverantor and belopp, highest amount first.",
    hint: "DESC means descending, so largest first.",
  },
  "sql-antal": {
    title: "Number of unpaid invoices",
    prompt: "How many invoices are unpaid? Name the column antal.",
    hint: "COUNT(*) counts rows. Filter with WHERE before you count.",
  },
  "sql-summa": {
    title: "Total of unpaid invoices",
    prompt: "How many kronor are unpaid on the invoices in total? The column should be called summa.",
    hint: "SUM adds up belopp. Do not forget the obetald filter.",
  },
  "sql-snitt": {
    title: "Average area in Exempellunden",
    prompt: "Average floor area of the apartments in cooperative 1. The column should be called snitt.",
    hint: "AVG calculates the mean. forening_id 1 is Brf Exempellunden.",
  },
  "sql-avgift-sum": {
    title: "Fees per cooperative",
    prompt: "Add up all fees per cooperative. Show forening_id and summa.",
    hint: "GROUP BY forening_id gives one row per cooperative. SUM applies to each group.",
  },
  "sql-avgift-obetald": {
    title: "Unpaid fees per cooperative",
    prompt: "Add up only the unpaid fees per cooperative. The column should be called obetalt.",
    hint: "WHERE filters the rows before they are grouped. Cooperatives with no unpaid fees disappear.",
  },
  "sql-having": {
    title: "Unpaid over 20,000",
    prompt: "Which cooperatives have unpaid invoices totalling more than 20,000 kr? Show forening_id and obetalt.",
    hint: "HAVING filters groups. WHERE cannot test a SUM.",
  },
  "sql-join-medlem": {
    title: "Member and apartment",
    prompt: "List each member's name and apartment number. Vacant apartments should not be included.",
    hint: "Link medlem.lagenhet_id to lagenhet.id.",
  },
  "sql-join-obetalt": {
    title: "Unpaid per cooperative name",
    prompt: "Unpaid invoice amount per cooperative name, highest total first. The column should be called obetalt.",
    hint: "JOIN gives you the name. GROUP BY and SUM calculate per cooperative. ORDER BY obetalt DESC sorts.",
  },
  "sql-left": {
    title: "Vacant apartments too",
    prompt: "Show every apartment number, and the member's name if there is a member. Vacant apartments must be included. Sort by nummer.",
    hint: "LEFT JOIN keeps every row from lagenhet. If there is no member, namn is NULL.",
  },
  "sql-klass": {
    title: "Large or small invoice",
    prompt:
      "Unpaid invoices. Show leverantor, belopp and klass. klass should be stor when the amount is at least 10,000, otherwise liten. Highest amount first.",
    hint: "CASE WHEN condition THEN value ELSE other value END AS klass. The obetald filter stays in WHERE.",
  },
  "sql-null-utfall": {
    title: "Projects without an actual",
    prompt: "Which projects have no utfall (actual)? Show id and namn, lowest id first.",
    hint: "NULL is compared with IS NULL. The equals sign is never true against NULL.",
  },
  "sql-storre-an-snitt": {
    title: "Larger than its own cooperative",
    prompt:
      "Show nummer and yta_kvm for apartments that are larger than the average floor area in their own cooperative. Lowest nummer first.",
    hint: "The subquery calculates AVG for the cooperative the row itself belongs to. Compare with >, not with a fixed number.",
  },
  "sql-utan-dubbel": {
    title: "Two totals without doubling",
    prompt:
      "One row per cooperative name. The columns should be called namn, obetalda_fakturor and obetalda_avgifter. If there is nothing unpaid on one side, show 0. Sort by namn.",
    hint: "Add up faktura on its own and avgift on its own. Then link the finished totals to forening. COALESCE turns NULL into 0.",
  },
  "sql-cte-minus": {
    title: "A month in the red",
    prompt:
      "Which cooperatives have at least one month where the cost is higher than the income in the manad table? Show forening_id, lowest id first.",
    hint: "Name the intermediate step with WITH. Filter where resultat is negative and use DISTINCT so that each cooperative appears only once.",
  },
  "sql-cte-over": {
    title: "Above the average unpaid",
    prompt:
      "Which cooperatives have unpaid invoices totalling more than the average of the cooperatives' unpaid invoice totals? Show forening_id and obetalt.",
    hint: "The CTE per has one row per cooperative. Compare each obetalt with the AVG of the same CTE.",
  },
  "sql-lopande": {
    title: "Running result",
    prompt:
      "For forening_id 1: show manad, resultat and ackumulerat. resultat is intakt minus kostnad. ackumulerat is the sum of resultat from January up to and including that row. Month order.",
    hint: "OVER (ORDER BY manad) turns SUM into a running total. WHERE stays outside the window.",
  },
  "sql-lag": {
    title: "Change from the previous month",
    prompt:
      "For forening_id 1: show manad, intakt and forandring. forandring is the month's income minus the previous month's income. January has no previous value. Month order.",
    hint: "LAG(intakt) OVER (ORDER BY manad) fetches the row before. January becomes NULL, not 0.",
  },
  "sql-saknas-belopp": {
    title: "Reconciliation rows without an amount",
    prompt: "Which rows in avstamning have no belopp? Show id and kalla, lowest id first.",
    hint: "A missing amount is NULL, not 0. Write IS NULL.",
  },
  "sql-dubblett": {
    title: "The same row twice",
    prompt:
      "Find duplicates in avstamning: the same forening_id, the same kalla and the same belopp on more than one row. Skip rows with no belopp. Show forening_id, kalla, belopp and antal.",
    hint: "WHERE removes NULL before the grouping. HAVING COUNT(*) > 1 keeps only groups with more than one row.",
  },
};
