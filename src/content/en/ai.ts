import type { ChoiceText, LessonText, QuestionText } from "./shape";

export const aiLessonsEn: Record<string, LessonText> = {
  "ai-modell": {
    title: "What a language model does",
    lede: "It writes likely text. It does not look up your ledger.",
    blocks: [
      {
        t: "p",
        text: "Generative AI creates new content: text, images or code. A large language model is the kind that works with text. It has been trained by seeing enormous amounts of text and adjusting itself to get better at continuing it. After that basic training, models are often steered further with examples of helpful answers and human feedback, so that they follow an instruction instead of just continuing a sentence.",
      },
      { t: "h", text: "Tokens" },
      {
        t: "p",
        text: "The text is split into tokens, pieces that can be a word or part of a word. The model guesses the next token, adds it and guesses again. That is why the answer can appear bit by bit. You do not need to know how many tokens a sentence costs to use the tool with good judgement. Prices and model names change and are not covered here.",
      },
      { t: "h", text: "Why the answer can be made up" },
      {
        t: "p",
        text: "The model picks a continuation that resembles what it has seen, not an answer it has looked up in a fact database. When the text is fluent and wrong, it is called a hallucination. An account number, a statutory section or a date can look genuine. The model does not have Brf Exempellunden's invoices, and that cooperative is fictional anyway. If the product has a tool, such as search or a database, it can fetch source material. You should still read the source. The tool can hit the wrong page, and the model can repeat it wrongly.",
      },
      {
        t: "note",
        text: "A confident tone is a style, not proof. Ask for a source when the question is about rules, and open the source. In these lessons the sources are the Swedish Tax Agency (Skatteverket), BAS, the Bookkeeping Act (bokföringslagen), the Swedish Accounting Standards Board (Bokföringsnämnden) and the European Commission, not the chat's memory.",
      },
    ],
  },
  "ai-prompt": {
    title: "Write a prompt you can check",
    lede: "Role, source material, an example and a check. Then you have something to compare the answer against.",
    blocks: [
      {
        t: "p",
        text: "A prompt is the instruction. A short sentence leaves the model free to guess the purpose, the reader and the facts. Four additions go a long way.",
      },
      {
        t: "ul",
        items: [
          "Role: who it is helping, for example a housing administrator (förvaltningsadministratör) writing to a board.",
          "Source material: the text, the table or the fictional rows it must stick to. Tell it not to add rows.",
          "Example: a small answer key. Two rows where you already know the total.",
          "Steps and check: ask it to show its assumptions and point to what you should read in the source.",
        ],
      },
      { t: "h", text: "Worse and better" },
      {
        t: "code",
        text: "Worse: Make a report.\n\nBetter: You are helping a housing administrator (förvaltningsadministratör). Here are four fictional invoice lines for Brf Exempellunden. The unpaid total should come to 26,000 kr if you only include status obetald (unpaid). Show the total and say which lines you left out. Do not invent any more invoices.",
      },
      {
        t: "p",
        text: "26,000 kr is the fictional unpaid invoice amount for cooperative 1 in the SQL track: 12,500 + 4,500 + 9,000. If the chat's total does not match, it has dropped a line or invented one. Then you do not use the text.",
      },
      {
        t: "note",
        text: "Write in Swedish if the answer is going to be used in Swedish. Say what form you want: three bullet points, a table, a formula. Do not ask it to promise that the answer is correct. It cannot give that promise.",
      },
    ],
  },
  "ai-ekonomi": {
    title: "AI in finance work",
    lede: "Drafts, formulas and queries are useful. Bookkeeping and amounts need the source documents.",
    blocks: [
      {
        t: "p",
        text: "In property management and accounting, the sensible tasks are small and checkable. Summarise minutes you paste in, and ask for only the decisions and who is to do what. Strike anything that is not in the text. Write a first email draft with placeholders, not with real members.",
      },
      { t: "h", text: "Excel, SQL and invoices" },
      {
        t: "p",
        text: "Describe the columns and ask for the formula, not for it to \"fix the file\". Test the formula on two rows with a known answer. For SQL: ask for a SELECT, run it in the practice editor and compare. The query in the JOIN lesson that gives the unpaid amount per cooperative name is a good answer key to hold a suggestion up against. Never ask a first draft to change or delete data.",
      },
      {
        t: "p",
        text: "An invoice image can be misread by one digit. Compare the counterparty, date, net amount, VAT and gross amount with the PDF before you book anything. A suggested account coding is a suggestion. 6540 for an IT service can be right in BAS, and wrong if the invoice is actually electricity on 5020. The source document decides.",
      },
      {
        t: "code",
        text: "Fictional prompt: Here are three made-up rows for Brf Provhamnen, April 2026.\nApartment 401, fee 4,200 kr, status betald.\nApartment 402, fee 5,100 kr, status betald.\nApartment 403, fee 2,800 kr, status obetald.\nWrite a SUMIF formula (SUMMA.OM in my Swedish Excel) for the unpaid amount. Expected answer: 2,800. Do not use any other numbers.",
      },
      {
        t: "note",
        text: "The rows above are not the avgift table in the SQL track. They are a separate small example so that the prompt carries its own answer key. Do not mix the examples up when you check.",
      },
    ],
  },
  "ai-ansvar": {
    title: "Responsibility, data and rules",
    lede: "You answer for what gets booked and sent. The tool is not a party in the cooperative.",
    blocks: [
      {
        t: "p",
        text: "Check figures against the invoice or the subsidiary ledger, accounts against BAS and the cooperative's chart of accounts, and rules against the Swedish Tax Agency or the legal text. A chat can state a rule wrongly, or state a rule that has since changed. That is exactly why the VAT rates in the accounting track are taken from the Swedish Tax Agency for 2026.",
      },
      { t: "h", text: "Personal data" },
      {
        t: "p",
        text: "Personal data is information about a living person. A name, a personal identity number (personnummer) and a debt tied to an apartment are personal data. A personal identity number is not automatically sensitive data in the specific sense used by the GDPR (dataskyddsförordningen). That list covers things such as health. Personal identity numbers should still be handled restrictively. Do not paste member registers, debt-collection lists or personal identity numbers into a chat service the cooperative has no agreement with. Practise with placeholders or with the fictional database.",
      },
      {
        t: "p",
        text: "If a supplier processes personal data on the cooperative's behalf, a data processing agreement is normally needed, and the cooperative must have a legal basis. Which tool may be used is a decision for the board or the employer, not for whoever happens to have an account. Even information that is not personal data can be confidential: loan terms, quotes, ongoing disputes.",
      },
      { t: "h", text: "The AI Act, in outline" },
      {
        t: "p",
        text: "The EU AI Act entered into force on 1 August 2024 and applies in stages. Since 2 February 2025, bans on certain uses apply, along with an obligation for those who provide or use AI systems to help their staff become AI literate. The law does not require each person to reach a particular measured level. Since 2 August 2025, rules for general-purpose AI models apply. Since 2 August 2026, the transparency rules apply, among others: in certain cases a person must be told that they are interacting with an AI system. Supervision is under way.",
      },
      {
        t: "p",
        text: "The rules for high-risk systems in sensitive areas, including certain uses in biometrics, education and employment, are to apply from 2 December 2027. High-risk systems built into regulated products have a transition period until 2 August 2028. The dates were adjusted in a simplification that entered into force in summer 2026. Asking a chat to summarise fictional minutes is normally not a high-risk system. You are still responsible for facts, personal data and your employer's rules. This is an orientation, not legal advice.",
      },
    ],
  },
  "ai-agenter": {
    title: "Agents and automation",
    lede: "An agent can take several steps with tools. A mistake can then become an action, not just a sentence.",
    blocks: [
      {
        t: "p",
        text: "An ordinary chat answers with text. An agent is a setup where the model is given a goal and can use tools over several steps: read a file, run a query, write a draft, create an email. It is still a model choosing the next step. Having tools does not make it understand the cooperative's responsibilities any better.",
      },
      {
        t: "ul",
        items: [
          "Narrow task: list unpaid apartments and amounts. Broad and dangerous task: handle the reminders.",
          "Test data first. The practice database is built for that. There are no real members in it.",
          "A human approves before anything is sent, paid or booked.",
          "A function you can read, as in the programming track, is often easier to test than an agent that invents its own steps.",
        ],
      },
      {
        t: "p",
        text: "Permissions should be as narrow as possible. An agent allowed to read an export does not need to be allowed to pay invoices. Log what it did so that you can explain a line afterwards. If you cannot explain the line, it is not ready for the general ledger.",
      },
      {
        t: "note",
        text: "Automation without an answer key is just a faster way to get things wrong. Compare with the subsidiary ledger, as in the reconciliation lesson. If the list does not match, it is not sent.",
      },
    ],
  },
  "ai-token": {
    title: "Tokens and the context window",
    lede: "The model reads a limited amount of text. Whatever does not fit is not part of the answer.",
    blocks: [
      {
        t: "p",
        text: "A token is a piece of text, often part of a word. The context window is how many of those pieces can be included at once: your instruction, the source material and the answer. The window is not the cooperative's archive and not the finance system. It is that one pass.",
      },
      {
        t: "p",
        text: "A long subsidiary ledger can be cut off, summarised by the tool before the model sees it, or push the instruction out. The answer then mentions the first pages and sounds as if the rest did not matter. Ask the model to say if the material seems cut off. Check the last row yourself, not just the first.",
      },
      {
        t: "ul",
        items: [
          "Send the columns the question needs. Not the whole register if the question is about three amounts.",
          "Split long minutes into parts and ask for a list per part, which you then put together.",
          "Repeat the rule close to the source material. A rule at the very top can drop out when the answer gets long.",
          "Do not expect two runs to give the same wording. The total must come from the rows.",
        ],
      },
      {
        t: "note",
        text: "More tokens do not make the answer true. They let more text fit. It becomes true when the source material is included and you compare.",
      },
    ],
  },
  "ai-hallu": {
    title: "Made-up answers and checking",
    lede: "An answer can be grammatical and still have the wrong account. The check happens outside the chat.",
    blocks: [
      {
        t: "p",
        text: "The model continues text that looks likely. It does not look up BAS unless you have given it the chart of accounts, and even then it can mix up a line. The mistake is often called a hallucination: a claim without support, stated with the same confidence as a correct one.",
      },
      {
        t: "p",
        text: "An example: output VAT at 6 percent is 2631 in BAS 2026, not 2611. 2611 is 25 percent. Someone who only hears four digits and the word VAT can book it wrongly. The check is the chart of accounts and the invoice, not a second answer from the same chat. Two identical mistakes are still mistakes.",
      },
      {
        t: "ul",
        items: [
          "Ask it to flag where the source material is not enough. Read that flag. Do not assume that no flag means everything was right.",
          "Work out a known case yourself. 12,500 kr including 25 percent VAT contains 2,500 kr of VAT, not 3,125.",
          "Compare account numbers with the cooperative's chart, not with whether the number looks familiar.",
          "Do not book from the chat. The chat is a draft.",
        ],
      },
      {
        t: "note",
        text: "Uncertainty in the answer is useful. It is not a legal ruling and not a reason to stop reading. A dead-certain answer needs the same check.",
      },
    ],
  },
  "ai-rag": {
    title: "Retrieve passages and measure whether they hit",
    lede: "Searching your own documents gives the model source material. It does not make that material true.",
    blocks: [
      {
        t: "p",
        text: "RAG is a name for a workflow where a search retrieves passages from material you have added yourselves, and the model answers from them. The difference from a longer prompt is that the passages are chosen per question, and that the answer can point to the passage it came from. The model does not get the cooperative's whole history just because the workflow has a name.",
      },
      {
        t: "p",
        text: "The search can hit the wrong passage, old minutes or a sentence that only resembles the question. The answer then becomes a quote from the wrong text, which looks more reliable than a free invention. Require the passage to be shown. If no passage matches, the tool should say so, not invent a rule that bylaws usually contain.",
      },
      {
        t: "p",
        text: "Evaluate with questions where you already know the answer. Ten fictional questions are enough to see the pattern: did the right passage come back, did the answer stick to it, and did the tool say so when the passage was missing. A single answer that sounds good is not a measurement. Do not swap the voucher for an accurate quote. The quote can explain a rule. The booking still needs a source document.",
      },
      {
        t: "note",
        text: "Do not index member registers to test the search. Fictional bylaws and this course's own texts are enough. A real register is processing of personal data, not a test.",
      },
    ],
  },
  "ai-monster": {
    title: "Prompt patterns you can read",
    lede: "An example, a format and an answer key make the answer comparable. They do not make it true on their own.",
    blocks: [
      {
        t: "p",
        text: "A few patterns keep coming back because they can be checked. An example shows the form: subsidiary ledger 100 and general ledger 100 give a difference of 0. A table with number, difference and comment lets you read row by row. A role, for example that the text is a draft for a property manager, sets the tone. None of it fetches figures you did not paste in.",
      },
      {
        t: "p",
        text: "Asking the model to think step by step can make its reasoning easier to follow. Without source material, the reasoning is still just reasoning. Ask for the calculation on the rows in the prompt, and include one row where you already know the answer. If that row does not match, do not read the rest as a set of closing figures.",
      },
      {
        t: "ul",
        items: [
          "Say which expression applies: the difference is subsidiary ledger minus general ledger, not the other way round.",
          "Forbid rows that are not in the source material.",
          "Ask for uncertainty as a column of its own, not as a clause that is easy to miss.",
          "An example is a test, not permission to skip the rest of the file.",
        ],
      },
      {
        t: "note",
        text: "Do not switch patterns mid-month without saving the old prompt. Otherwise you cannot tell why April and May are not comparable.",
      },
    ],
  },
  "ai-skydd": {
    title: "Agents with guardrails",
    lede: "A guardrail is a limit in the tool: what the agent may touch, and where a human has to say yes.",
    blocks: [
      {
        t: "p",
        text: "The lesson on agents separated text from action. Here the limit becomes concrete. The agent gets a narrow tool, for example reading the practice database and writing a list. It may not pay, may not book and may not send email. Amounts above a limit you have set, 10,000 kr in the example, are flagged. A human approves the row. The list is logged: what was read, what was proposed and who passed it on.",
      },
      {
        t: "p",
        text: "A sentence in the prompt saying \"make no mistakes\" is not a guardrail. The guardrail sits in the permissions. If the tool can already pay, it does not help that the text asks the agent to be careful. Splitting an invoice into three items to get under the limit is a way of getting around it. Log that kind of thing, and do not let the agent raise the limit itself.",
      },
      {
        t: "ul",
        items: [
          "Test data first. The practice database has no real members.",
          "One tool per task. Reading and paying are not the same permission.",
          "Approval before anything is sent or booked.",
          "A log that can be read afterwards. It does not replace the voucher once a business transaction is actually booked.",
        ],
      },
      {
        t: "note",
        text: "Start with a list you send yourself. Add a tool only once the list has matched the subsidiary ledger several times.",
      },
    ],
  },
  "ai-gdpr": {
    title: "Data, GDPR and the AI Act",
    lede: "A sentence in the prompt is not an agreement. Data protection still applies while the AI rules are phased in.",
    blocks: [
      {
        t: "p",
        text: "A debt-collection list with name, apartment and debt is personal data. A personal identity number (personnummer) is also personal data. It is not automatically sensitive data under the specific list in the GDPR (dataskyddsförordningen), but it still should not go into an open chat. Writing \"confidential\" in the prompt does not change that. It creates no agreement with the supplier.",
      },
      {
        t: "p",
        text: "The cooperative's bookkeeping can rest on a legal obligation. Sending the same data to an AI tool is a separate step. If there is a legal basis, and the supplier is a processor handling the data on the cooperative's behalf, an agreement and instructions are needed. Without them, the tool is not approved for member data. Use placeholders, or a tool the cooperative has already assessed.",
      },
      {
        t: "p",
        text: "The Bookkeeping Act (bokföringslagen) says accounting records are kept for seven years. That applies to the voucher and what belongs with it, not to an extra copy in a chat log. The copy should not stay there without a reason of its own. The voucher lives in the bookkeeping.",
      },
      {
        t: "p",
        text: "The AI Act applies in stages. AI literacy and certain bans have applied since 2 February 2025. Transparency rules have applied since 2 August 2026. Several high-risk rules in Annex III start on 2 December 2027. The dates do not remove the GDPR. Anyone using a tool in finance work still needs to know what is sent, to whom and on what basis. Nor does the AI Act replace the responsibility for making sure a booking has a source document.",
      },
      {
        t: "note",
        text: "The timetable can be clarified in guidance. Read a current source before you state an obligation in a real decision. The exercise uses the reference points listed on the About page in the app.",
      },
    ],
  },
  "ai-flode": {
    title: "A workflow you can repeat",
    lede: "Extract, draft, reconcile. The chat is not the voucher, and the month must be repeatable.",
    blocks: [
      {
        t: "p",
        text: "A useful workflow in finance work has the same steps every month. Fetch the rows with a query you can run again, for example unpaid invoices in the practice database. Save the date of the extract. Ask the model for a bullet list from exactly those rows, with a ban on rows that are not there. Compare at least three amounts with the extract. If they do not match, the extract wins.",
      },
      {
        t: "table",
        caption: "Fictional workflow. No step is skipped because the draft sounds finished.",
        headers: ["Step", "Who", "What is saved"],
        rows: [
          ["SELECT against the practice database", "You", "The query and the date of the extract"],
          ["Draft list", "The model", "The prompt"],
          ["Three amounts compared", "You", "That they matched, or which row failed"],
          ["Booking or reminder", "A human", "The voucher, not the chat"],
        ],
      },
      {
        t: "p",
        text: "Save the query, the prompt and who read the list. Without that, April cannot be explained in May. Do not save members' personal identity numbers in that trail if apartment and amount are enough. Do not book anything from the chat. When the draft and the extract differ, the extract is the source.",
      },
      {
        t: "p",
        text: "Add an agent only once the list has matched for several months and the guardrails from the previous lesson are in place: read access, an amount limit, approval, a log. Until then, the workflow is a human running a query and reading a draft. That is slower and easier to stand behind.",
      },
      {
        t: "note",
        text: "All cooperatives, names and amounts in the examples are fictional. A real workflow uses the cooperative's own system and the tools the board has approved.",
      },
    ],
  },
};

export const aiQuestionsEn: Record<string, QuestionText> = {
  "q-ai-mod-1": {
    prompt: "What is a token in a language model?",
    choices: [
      { id: "a", text: "A piece of the text that the model reads and continues, often part of a word." },
      { id: "b", text: "A BAS account." },
      { id: "c", text: "A password for the finance system." },
      { id: "d", text: "A voucher." },
    ],
    explanation:
      "The text is split into tokens. The model guesses the next token, adds it and guesses again. A Swedish word can become several tokens. You do not need to count them to use the tool.",
  },
  "q-ai-mod-2": {
    prompt: "Why can an answer sound confident and still be wrong?",
    choices: [
      { id: "a", text: "The model continues text that looks likely. It does not look up an answer key and has no check of its own against the law or your ledger." },
      { id: "b", text: "It only lies when the question is in English." },
      { id: "c", text: "Wrong answers are always because the user lacks a particular subscription." },
      { id: "d", text: "Language models cannot write digits, so all numbers are placeholders." },
    ],
    explanation:
      "This is often called a hallucination: fluent text with nothing behind it. A made-up account number or a made-up statutory section can look genuine. A confident tone is not proof.",
  },
  "q-ai-mod-3": {
    prompt: "Are Brf Exempellunden's invoices in the model from the start?",
    choices: [
      { id: "a", text: "No. They are only there if you paste them in or a tool fetches them. The practice data is also fictional." },
      { id: "b", text: "Yes. Every Swedish cooperative is part of the training, with current balances." },
      { id: "c", text: "Yes, but only the unpaid ones." },
      { id: "d", text: "Yes, because the BAS chart of accounts contains invoice lines." },
    ],
    explanation:
      "Training gives the model language and general patterns, not your ledger. Without a source it can only guess. With a source it can still misread.",
  },
  "q-ai-prompt-1": {
    prompt: "Which ingredient is missing from the prompt \"Summarise this\" if you do not paste in any text?",
    choices: [
      { id: "a", text: "The source material. The model cannot summarise a text it has not been given." },
      { id: "b", text: "An account number." },
      { id: "c", text: "A VAT rate." },
      { id: "d", text: "Nothing. It fetches the minutes itself from the Swedish Companies Registration Office (Bolagsverket)." },
    ],
    explanation:
      "The context is the text it is supposed to work with. Also ask for the form: a bullet list, decisions only, nothing invented, and a flag wherever the material is unclear.",
  },
  "q-ai-prompt-2": {
    prompt: "Why give a small example with a known answer?",
    choices: [
      { id: "a", text: "Then you can see whether the model has understood the rule before you trust it with the whole file." },
      { id: "b", text: "Examples mean the model can no longer be wrong." },
      { id: "c", text: "Examples are only needed for images, not for text." },
      { id: "d", text: "An example replaces the voucher." },
    ],
    explanation:
      "An example with an answer key is a test. If the formula or query does not hit 100 kr in the example, it should not be used on the month's file.",
  },
  "q-ai-prompt-3": {
    prompt: "Besides the answer itself, what should you ask the model to show?",
    choices: [
      { id: "a", text: "Which assumptions it made and what you should check against the source yourself." },
      { id: "b", text: "A promise that the answer is legally binding." },
      { id: "c", text: "The members' personal identity numbers, so the text feels personal." },
      { id: "d", text: "Nothing. A short answer is always checked enough." },
    ],
    explanation:
      "The assumptions make the guesses visible. You do the checking outside the chat: against the invoice, against BAS, and against the Swedish Tax Agency when it comes to rules.",
  },
  "q-ai-eko-1": {
    prompt: "What is the safest way to use a chat when you write SQL against the practice database?",
    choices: [
      { id: "a", text: "Ask for a SELECT, run it in the editor and compare the rows with what you expected." },
      { id: "b", text: "Paste the answer into the live finance system and run it unread." },
      { id: "c", text: "Ask it to delete unpaid invoices so the report gets shorter." },
      { id: "d", text: "Trust the query if it has indentation and capital letters." },
    ],
    explanation:
      "The editor in this track compares the result with an answer key. At work, the answer key is the subsidiary ledger. A tidy query can point at the wrong table. Queries that change data do not belong in a first draft.",
  },
  "q-ai-eko-2": {
    prompt: "A chat reads an invoice image and says the amount is 18,200 kr. What do you do before booking?",
    choices: [
      { id: "a", text: "Compare amount, date, counterparty and VAT with the invoice itself." },
      { id: "b", text: "Book 18,200 kr straight away. Image reading never gets a digit wrong." },
      { id: "c", text: "Change the invoice so it matches the chat." },
      { id: "d", text: "Put the amount on 1930 as both debit and credit." },
    ],
    explanation:
      "A digit can be misread, for example 18200 instead of 12800. The voucher is the invoice, not the summary. VAT and account are checked the same way.",
  },
  "q-ai-eko-3": {
    prompt: "Which task suits a chat better than the others?",
    choices: [
      { id: "a", text: "A first draft summary of a text you paste in yourself and then read against the source." },
      { id: "b", text: "Deciding on its own whether a discrepancy in the year-end accounts is approved." },
      { id: "c", text: "Making up a VAT rate when you are unsure." },
      { id: "d", text: "Replacing seven years of record keeping." },
    ],
    explanation:
      "Drafts and rewording are reasonable, as long as the source exists and you review the result. Decisions, rates and record keeping are governed by source documents and rules, not by how convincing a paragraph sounds.",
  },
  "q-ai-ans-1": {
    prompt: "What is personal data in this context?",
    choices: [
      { id: "a", text: "Information that can be linked to a living person, for example a name, a personal identity number or a debt tied to an apartment." },
      { id: "b", text: "Only photographs." },
      { id: "c", text: "Every figure in an income statement, even without names." },
      { id: "d", text: "A BAS account number, for example 1930." },
    ],
    explanation:
      "The GDPR (dataskyddsförordningen) applies to personal data. A debt with a name and an apartment identifies a person. Account 1930 on its own does not. Practise with fictional data, as in this app.",
  },
  "q-ai-ans-2": {
    prompt: "May you paste the member register into a chat service the cooperative has no agreement with?",
    choices: [
      { id: "a", text: "No. Ask for a template with placeholders, or only use tools the cooperative has approved." },
      { id: "b", text: "Yes, if you write in the prompt that the data is confidential." },
      { id: "c", text: "Yes, personal identity numbers are never personal data." },
      { id: "d", text: "Yes, if the chat promises the answer is correct." },
    ],
    explanation:
      "A sentence in the prompt does not govern how the supplier may process the data. A personal identity number (personnummer) is personal data and should be handled restrictively. It is not automatically sensitive data under the regulation's specific list, which covers things such as health, but it still does not belong in an open chat.",
  },
  "q-ai-ans-3": {
    prompt: "Which statement about the EU AI Act is correct in December 2026?",
    choices: [
      { id: "a", text: "The Act is being phased in. AI literacy and certain bans have applied since 2 February 2025. Transparency rules have applied since 2 August 2026. Several high-risk rules start later." },
      { id: "b", text: "The whole Act only applies from 2035, so there are no obligations now." },
      { id: "c", text: "The Act bans all use of chat in bookkeeping." },
      { id: "d", text: "The Act replaces the GDPR, so personal data no longer needs protecting." },
    ],
    explanation:
      "The AI Act entered into force on 1 August 2024 and applies in stages. The high-risk rules in Annex III are to apply from 2 December 2027, and high-risk systems in regulated products from 2 August 2028. The GDPR (dataskyddsförordningen) still applies alongside it. Source: the European Commission, read in December 2026.",
  },
  "q-ai-ag-1": {
    prompt: "What separates an agent from an ordinary chat?",
    choices: [
      { id: "a", text: "The agent can take several steps and use tools, for example reading a file or writing a draft in a system. The chat mainly answers with text." },
      { id: "b", text: "The agent cannot be wrong." },
      { id: "c", text: "A chat uses tokens, an agent does not." },
      { id: "d", text: "Agent is another word for voucher." },
    ],
    explanation:
      "Tools let the model do something, not just say something. It still guesses the next step and can pick the wrong tool or the wrong task.",
  },
  "q-ai-ag-2": {
    prompt: "Why should a human approve outgoing messages and bookings?",
    choices: [
      { id: "a", text: "Then you have time to stop a wrong amount, a wrong recipient or a booking without a source document." },
      { id: "b", text: "Approval is only needed if the amount is under 100 kr." },
      { id: "c", text: "The AI Act says agents may not be shown to humans." },
      { id: "d", text: "An approval removes responsibility for the content." },
    ],
    explanation:
      "Once the text is sent out or posted to the general ledger, it is a real document. Whoever books or sends it answers for it. An approval is the check, not a way to avoid it.",
  },
  "q-ai-ag-3": {
    prompt: "Where do you start if you want to try an agent on finance work?",
    choices: [
      { id: "a", text: "With fictional or dedicated test data, a narrow task and a list you read yourself." },
      { id: "b", text: "Straight in the production bookkeeping, with permission to pay invoices." },
      { id: "c", text: "With the members' personal identity numbers in the prompt, so the test is realistic." },
      { id: "d", text: "By switching off the reconciliations, otherwise the agent contradicts them." },
    ],
    explanation:
      "The practice database in the SQL track is a good first place. Compare the list with the answer key. Do not connect payments, outgoing messages or bookings until the accuracy is known and the cooperative has said yes to the tool.",
  },
  "q-ai-tok-1": {
    prompt: "What does a context window limit?",
    choices: [
      { id: "a", text: "How much text the model can include in one pass: instruction, source material and answer together." },
      { id: "b", text: "How many users the cooperative may have." },
      { id: "c", text: "How long vouchers must be kept." },
      { id: "d", text: "Which VAT rate applies." },
    ],
    explanation:
      "The window is not the cooperative's archive. Whatever does not fit, or has been cut off, is not part of the answer. Split long material and say so if the end is missing.",
  },
  "q-ai-tok-2": {
    prompt: "You paste in a subsidiary ledger and the answer only mentions the first pages. What is a reasonable interpretation?",
    choices: [
      { id: "a", text: "The rest may have fallen outside what the model actually used. Check the end of the material, not just the beginning." },
      { id: "b", text: "The model has read everything and judged that the end was unimportant." },
      { id: "c", text: "Token is a BAS account, so the rows were booked." },
      { id: "d", text: "Longer material always gives a more accurate answer." },
    ],
    explanation:
      "More text is not more control. Ask for a flag if the material seems cut off, and reconcile the last rows yourself.",
  },
  "q-ai-tok-3": {
    prompt: "Why can the same prompt give answers of different length on two runs?",
    choices: [
      { id: "a", text: "The model picks a likely continuation, not an answer key. It is not bound to land on the same sentence every time." },
      { id: "b", text: "It always fetches the day's rate from the Swedish Tax Agency between runs." },
      { id: "c", text: "Tokens run out after exactly twenty words." },
      { id: "d", text: "Swedish does not fit in the window." },
    ],
    explanation:
      "Expect the wording to change. Anything that should be stable, such as a total, must come from the source material and be checked, not from the answer sounding the same.",
  },
  "q-ai-hal-1": {
    prompt: "What is a hallucination in this course?",
    choices: [
      { id: "a", text: "A claim that sounds finished but has no support in the source material or in a source you can look up." },
      { id: "b", text: "A calculation error that can only happen in English." },
      { id: "c", text: "An answer that is short." },
      { id: "d", text: "A quote the model marks as uncertain." },
    ],
    explanation:
      "The tone can still be confident. 2611 instead of 2631 is that kind of mistake. The check is the chart of accounts, not whether the sentence was well written.",
  },
  "q-ai-hal-2": {
    prompt: "Which check catches a made-up account number before it is booked?",
    choices: [
      { id: "a", text: "Compare the account with BAS 2026 or the cooperative's own chart of accounts, and the amount with the invoice." },
      { id: "b", text: "Trust the answer if it contains four digits." },
      { id: "c", text: "Book it on 1930 as both debit and credit so it cancels out." },
      { id: "d", text: "Ask the same chat again. Two identical answers are an answer key." },
    ],
    explanation:
      "A second answer from the same model is not an independent source. The chart of accounts and the invoice are.",
  },
  "q-ai-hal-3": {
    prompt: "The model says it is unsure. What do you do with the draft?",
    choices: [
      { id: "a", text: "Treat it as a draft. The uncertainty is a signal to read the source, not a mistake in itself." },
      { id: "b", text: "Book it straight away, since uncertainty means the amount is small." },
      { id: "c", text: "Delete that sentence and keep the rest without reading it." },
      { id: "d", text: "Treat it as a legal ruling." },
    ],
    explanation:
      "Flagging uncertainty is useful. It does not replace the check. An answer without any reservation can still be wrong.",
  },
  "q-ai-rag-1": {
    prompt: "What does retrieving passages, often called RAG, add compared with a prompt without source material?",
    choices: [
      { id: "a", text: "The model gets to read excerpts from material you have added, and can show which passage it used." },
      { id: "b", text: "It gets access to every cooperative's current balances." },
      { id: "c", text: "It can no longer be wrong." },
      { id: "d", text: "It replaces the voucher." },
    ],
    explanation:
      "Retrieval limits the source material to what the search finds. The wrong passage, an old document or a hit that only resembles the question still gives a wrong answer. That is why the source passage should be shown.",
  },
  "q-ai-rag-2": {
    prompt: "How do you test a workflow like that before it is used for real?",
    choices: [
      { id: "a", text: "With questions where you already know the passage and the answer. Measure whether the right passage came back and whether the answer stuck to it." },
      { id: "b", text: "With a single question, and if the answer sounds good the workflow is done." },
      { id: "c", text: "By switching off the source references, otherwise the answer gets too long." },
      { id: "d", text: "By loading the members' personal identity numbers so the test is realistic." },
    ],
    explanation:
      "A known answer key shows whether the search hits. Without one, you reward an answer that merely sounds like the bylaws. Test on fictional or specifically approved material.",
  },
  "q-ai-rag-3": {
    prompt: "No passage matches the question. What should the tool do?",
    choices: [
      { id: "a", text: "Say that the material does not contain the answer, not fill in a likely rule." },
      { id: "b", text: "Invent a rule that bylaws usually contain." },
      { id: "c", text: "Quote a passage from another cooperative." },
      { id: "d", text: "Book a provision so the question goes away." },
    ],
    explanation:
      "No match is a result. A made-up bylaw rule is more dangerous than \"I can't find it\", because it looks like a quote.",
  },
  "q-ai-mon-1": {
    prompt: "What does an example in the prompt give you?",
    choices: [
      { id: "a", text: "A picture of the form and the rule, so you can see whether the model follows it on the next row." },
      { id: "b", text: "A guarantee that all later rows will be right." },
      { id: "c", text: "A reason to skip the answer key." },
      { id: "d", text: "The same thing as pasting in personal identity numbers." },
    ],
    explanation:
      "The example is a test in miniature. It does not replace checking the whole file. Pick an example where you already know the answer.",
  },
  "q-ai-mon-2": {
    prompt: "You ask the model to think step by step without giving it any source material. What is missing?",
    choices: [
      { id: "a", text: "The figures. Reasoning without a subsidiary ledger cannot be reconciled." },
      { id: "b", text: "Nothing. More steps make the answer true." },
      { id: "c", text: "A higher price for the tool." },
      { id: "d", text: "An instruction to skip the calculation." },
    ],
    explanation:
      "Step by step shows a line of reasoning. It does not create the invoice. Ask for the calculation on the rows you pasted in, and compare with a row you worked out yourself.",
  },
  "q-ai-mon-3": {
    prompt: "Why ask for a table with the columns number, difference and comment?",
    choices: [
      { id: "a", text: "Then you can read one row at a time and see whether the difference is the one you asked for." },
      { id: "b", text: "A table means the model cannot miscalculate." },
      { id: "c", text: "Comments replace the voucher." },
      { id: "d", text: "The table is booked automatically." },
    ],
    explanation:
      "The format is there for review. Free text can mix right and wrong amounts in the same sentence, making the mistake hard to spot.",
  },
  "q-ai-sky-1": {
    prompt: "What is a guardrail for an agent in finance work?",
    choices: [
      { id: "a", text: "A limit on what it may do: which tools, what amount, and that a human approves before anything is sent out." },
      { id: "b", text: "A longer prompt saying the agent must not be wrong." },
      { id: "c", text: "Switching off the log so the run goes faster." },
      { id: "d", text: "Giving it permission to pay, since approval takes time." },
    ],
    explanation:
      "The guardrail is technical and organisational: tools, amounts, approval, log. A sentence in the prompt does not stop a tool that already has payment rights.",
  },
  "q-ai-sky-2": {
    prompt: "The agent proposes a payment of 24,000 kr and the limit is 10,000 kr. What should happen?",
    choices: [
      { id: "a", text: "The row is flagged and the agent does not pay it. A human decides." },
      { id: "b", text: "The limit is raised automatically so the row goes through." },
      { id: "c", text: "The amount is split into three payments under the limit without anyone seeing." },
      { id: "d", text: "The invoice is deleted so the list gets shorter." },
    ],
    explanation:
      "A limit that moves itself is no limit. Splitting the amount to get under it is a way of getting around the control. Log the attempt.",
  },
  "q-ai-sky-3": {
    prompt: "Why log what the agent read and what a human approved?",
    choices: [
      { id: "a", text: "Then you can see afterwards which list applied and who passed it on." },
      { id: "b", text: "The log replaces the voucher under the Bookkeeping Act." },
      { id: "c", text: "The log makes personal identity numbers allowed in an open chat." },
      { id: "d", text: "Without a log the agent may not use Swedish." },
    ],
    explanation:
      "The log is the trail in the tool. The Bookkeeping Act (bokföringslagen) still requires a voucher for the business transaction itself. The two are not the same document, and both are needed if a payment is made.",
  },
  "q-ai-gdpr-1": {
    prompt: "The cooperative wants to send a debt-collection list to an AI tool. What is needed beyond the purpose feeling reasonable?",
    choices: [
      { id: "a", text: "A legal basis for the processing and, if the tool processes the data on the cooperative's behalf, an agreement with the supplier. A word in the prompt is not enough." },
      { id: "b", text: "Only that the chat promises not to save anything." },
      { id: "c", text: "Nothing, if the list is in Swedish." },
      { id: "d", text: "That the amounts are rounded to the nearest thousand." },
    ],
    explanation:
      "Bookkeeping can rest on a legal obligation. Handing the same data to an external tool is a separate step. A data processing agreement and instructions belong there, if the supplier is a processor.",
  },
  "q-ai-gdpr-2": {
    prompt: "How does the AI Act's timetable relate to data protection, as described in December 2026?",
    choices: [
      { id: "a", text: "The Act is being phased in. AI literacy has applied since 2 February 2025, transparency rules since 2 August 2026, and several high-risk rules in Annex III from 2 December 2027. The GDPR applies regardless." },
      { id: "b", text: "The AI Act replaces the GDPR, so personal data in a chat is unregulated." },
      { id: "c", text: "No rules apply until 2035." },
      { id: "d", text: "The transparency rules only start in 2027." },
    ],
    explanation:
      "The dates follow the phased application described by the source in the app. They do not remove the obligation to have a basis for processing personal data.",
  },
  "q-ai-gdpr-3": {
    prompt: "Accounting records must be kept for seven years. Does that apply to the chat log where a member is listed?",
    choices: [
      { id: "a", text: "The retention duty applies to the accounting records, not to an extra copy in a chat tool. The copy should not live on without a reason of its own." },
      { id: "b", text: "Yes. Anything that mentions an amount must be kept for seven years in the chat." },
      { id: "c", text: "The chat log replaces the voucher if it is complete." },
      { id: "d", text: "The seven-year rule only applies to paper invoices." },
    ],
    explanation:
      "Seven years comes from the Bookkeeping Act (bokföringslagen) and applies to the accounting records. A list pasted into a chat is an extra processing step. Keep it to a minimum, and let the voucher stay in the bookkeeping.",
  },
  "q-ai-flo-1": {
    prompt: "Where in a monthly workflow does the model belong?",
    choices: [
      { id: "a", text: "After the extract has been fetched and before a human reconciles. It writes a draft, not the voucher." },
      { id: "b", text: "As the first and only step. The extract is not needed if the prompt is clear." },
      { id: "c", text: "After the payment has already gone out, as the only documentation." },
      { id: "d", text: "Instead of reconciling 1930." },
    ],
    explanation:
      "The workflow is extract, draft, reconciliation, and only then what a human books or sends. If you skip the extract, the model has nothing to be true to.",
  },
  "q-ai-flo-2": {
    prompt: "What should be saved so you can redo the month?",
    choices: [
      { id: "a", text: "The query that fetched the rows, the date of the extract, the prompt and who read the draft." },
      { id: "b", text: "Only the model's last sentence." },
      { id: "c", text: "The members' personal identity numbers, so the next run feels personal." },
      { id: "d", text: "Nothing. A workflow that cannot be repeated is easier to review." },
    ],
    explanation:
      "Without the query and the date, you cannot see why the list looked the way it did. Personal identity numbers do not belong in that trail if the amounts are enough.",
  },
  "q-ai-flo-3": {
    prompt: "The draft and the SELECT result differ on one row. Which one counts?",
    choices: [
      { id: "a", text: "The extract. The draft is corrected or thrown away. You do not book the chat's figure." },
      { id: "b", text: "The chat, if its sentence is longer than the query." },
      { id: "c", text: "The average of the two figures." },
      { id: "d", text: "The higher amount, to be on the safe side." },
    ],
    explanation:
      "The source is the query you can run again. The model is a reading of it. When they differ, the source wins, and you find out why the reading went wrong.",
  },
};

export const choiceExercisesEn: Record<string, ChoiceText> = {
  "ai-val-rapport": {
    title: "Choose the better prompt",
    intro:
      "You want a bullet list of the decisions in some fictional minutes. Which instruction gives the model enough of a framework?",
    options: [
      { id: "a", label: "A", text: "Make a report." },
      {
        id: "b",
        label: "B",
        text: "You are helping a housing administrator (förvaltningsadministratör). Here are fictional minutes from Brf Exempellunden. List only decisions that appear in the text, as a bullet list. Do not invent decisions. At the end, write which sentences you are unsure about.",
      },
    ],
    explanation:
      "B states a role, pastes in the source material, says what form the answer should take and forbids invention. A does not say what a report means in this case, so the model fills that in itself.",
  },
  "ai-val-excel": {
    title: "Ask for a formula you can test",
    intro: "You want an Excel formula for the unpaid amount. Which prompt can be checked against known figures?",
    options: [
      { id: "a", label: "A", text: "Fix excel for me, it looks wrong." },
      {
        id: "b",
        label: "B",
        text: "Column A is the status and contains the text obetald (unpaid) or betald (paid). Column B is the amount in kronor. Write a SUMIF formula (SUMMA.OM in Swedish Excel) that sums B when A is obetald. Test with two rows: obetald 100 and betald 40. The expected answer is 100. Explain the cells.",
      },
    ],
    explanation:
      "B describes the columns, gives an answer key and asks for the explanation. Then you can see whether the formula hits 100 before you use it on the whole file. A contains no source material.",
  },
  "ai-fel-moms": {
    title: "What is wrong with the VAT answer?",
    intro: "A chat was asked how much VAT is included in 12,500 kr when the rate is 25%. This is what it answered.",
    artifact: {
      label: "Answer from the chat",
      text: "The VAT is 12,500 × 0.25 = 3,125 kr. The net amount is then 9,375 kr. Book 3,125 kr as a credit on 2611.",
    },
    options: [
      {
        id: "a",
        label: "The mistake",
        text: "25% is calculated on the net amount. In a VAT-inclusive price, the VAT is 20% of the price, so 2,500 kr, and the net amount is 10,000 kr.",
      },
      {
        id: "b",
        label: "No mistake",
        text: "The calculation is correct. VAT on a gross amount is always the rate times the gross.",
      },
      {
        id: "c",
        label: "A different mistake",
        text: "The mistake is using 2611. Output VAT on Swedish sales at 25% should be booked on 1930.",
      },
    ],
    explanation:
      "The Swedish Tax Agency (Skatteverket) describes 25% VAT as 20% of the VAT-inclusive price. 12,500 × 0.20 = 2,500, and 10,000 × 0.25 = 2,500. Account 2611, on the other hand, is the right type of account for output VAT. The model calculated wrongly and sounded confident.",
  },
  "ai-fel-sql": {
    title: "What is wrong with the SQL suggestion?",
    intro:
      "You asked for the unpaid invoice amount per cooperative name in the practice database. The chat answered with this query. Do not run it against a live system.",
    artifact: {
      label: "Suggestion from the chat",
      text: "SELECT namn, SUM(belopp) AS obetalt\nFROM forening\nWHERE status = 'obetald'\nGROUP BY namn",
    },
    options: [
      {
        id: "a",
        label: "The mistake",
        text: "forening has neither status nor belopp. Unpaid amounts are in faktura and have to be linked with a JOIN.",
      },
      {
        id: "b",
        label: "No mistake",
        text: "Every table has the columns status and belopp, so the query works.",
      },
      {
        id: "c",
        label: "A different mistake",
        text: "SELECT is not allowed. Unpaid amounts must be fetched with DELETE.",
      },
    ],
    explanation:
      "The forening table has id, namn, ort and byggar. status and belopp are on faktura and avgift. A correct query joins forening with faktura, filters on obetald and sums. The check is to run the query in the practice editor and read the error message or the rows, not to trust that the code looks neat.",
  },
  "ai-fel-lag": {
    title: "A confident claim that is not true",
    intro: "The chat was asked how a housing cooperative books the annual fee (årsavgift). Assess the answer.",
    artifact: {
      label: "Answer from the chat",
      text: "Under the Bookkeeping Act (bokföringslagen), every housing cooperative must book the annual fee on account 3004. Any other account makes the bookkeeping illegal.",
    },
    options: [
      {
        id: "a",
        label: "The mistake",
        text: "The Act requires bookkeeping and a voucher, but not account 3004. BAS is a chart of accounts. The cooperative's chart can use a different revenue account, for example in group 3910.",
      },
      {
        id: "b",
        label: "No mistake",
        text: "3004 is required by law for annual fees in every cooperative.",
      },
      {
        id: "c",
        label: "A different mistake",
        text: "The mistake is the VAT rate. The annual fee for a dwelling should normally carry 25% VAT.",
      },
    ],
    explanation:
      "The Bookkeeping Act does not say which BAS account to use. In BAS 2026, 3004 means domestic VAT-exempt sales, and it can be right in a particular chart of accounts, but it is not a legal requirement. The annual fee for a dwelling is normally exempt from VAT, so option C is wrong too.",
  },
  "ai-val-data": {
    title: "Which text may be pasted into an open chat?",
    intro:
      "The cooperative has no agreement with the chat service and has not approved the tool for member data. Which prompt sticks to made-up information?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Write a payment demand letter. Paste in the personal identity number, apartment number, name and debt from the member register.",
      },
      {
        id: "b",
        label: "B",
        text: "Write a short draft reminder about an unpaid fee. Use the placeholders [name], [apartment] and [amount]. Do not mention personal identity numbers. The text should be polite and ask for payment within ten days.",
      },
    ],
    explanation:
      "B asks for a template. A is written like a real case: identity number, apartment, debt and name. Even though the figures in the exercise are made up, the pattern is wrong for a tool the cooperative has no agreement with. Personal identity numbers and debt-collection lists belong in the system, not in an open chat.",
  },
  "ai-val-agent": {
    title: "Which automation is easier to stand behind?",
    intro:
      "You want to follow up unpaid fees in the fictional cooperative Brf Exempellunden. An agent can use tools over several steps. Which setup is the safest start?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Let the agent email every member it thinks has not paid, without you reading the messages.",
      },
      {
        id: "b",
        label: "B",
        text: "Let the agent write a list of apartment numbers and amounts from the practice database. You read the list and send whatever is correct yourself.",
      },
    ],
    explanation:
      "An agent allowed to send mail can spread a wrong amount or reach the wrong person. You can compare the list in B with the subsidiary ledger before anything is sent out. The same caution applies to a live system: approve outgoing messages and bookings, do not run them unsupervised from the start.",
  },
  "ai-val-token": {
    title: "What fits in one pass?",
    intro:
      "You want the model to point out the three largest unpaid invoices. The material is long. Which prompt keeps the task within what the model actually gets to see?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Read the whole finance system and tell me which invoices are largest. You have access to everything.",
      },
      {
        id: "b",
        label: "B",
        text: "Here are nine fictional unpaid rows: supplier and amount. Point out the three largest. Do not invent rows that are not here. Tell me if the list seems cut off.",
      },
    ],
    explanation:
      "The model sees the text you send, not the finance system. B gives a bounded set of material and forbids invention. A pretends everything is already in the window.",
  },
  "ai-fel-hallu": {
    title: "A VAT account that sounds right",
    intro: "The chat was asked which BAS account is used for output VAT at 6 percent.",
    artifact: {
      label: "Answer from the chat",
      text: "Output VAT at 6 percent is booked on 2611, the same account as 25 percent. The rate only shows in the box on the VAT return, never on the account.",
    },
    options: [
      {
        id: "a",
        label: "The mistake",
        text: "2611 is 25 percent. 6 percent is 2631 in BAS 2026. The claim sounds firm and mixes up the accounts.",
      },
      {
        id: "b",
        label: "No mistake",
        text: "All VAT rates share 2611. The account number does not determine the rate.",
      },
      {
        id: "c",
        label: "A different mistake",
        text: "The mistake is that 6 percent does not exist. Food is 25 percent.",
      },
    ],
    explanation:
      "BAS 2026 has 2611 for 25 percent, 2621 for 12 percent and 2631 for 6 percent. A confident tone does not make the account right. Compare with the chart of accounts.",
  },
  "ai-val-rag": {
    title: "Retrieval or a longer prompt?",
    intro:
      "You want a tool to answer from the cooperative's own fictional governing documents. Which setup is retrieval against source material, not just a longer instruction?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Write in the prompt that you are an expert on the cooperative's bylaws, and make up a reasonable rule about the maintenance fund if the text is not to hand.",
      },
      {
        id: "b",
        label: "B",
        text: "Index the fictional documents the cooperative has added. Retrieve the passages that resemble the question. Answer only from them and show which passage the answer comes from. Say so if no passage matches.",
      },
    ],
    explanation:
      "B retrieves passages and requires a source. That is the basic form of searching your own material. A asks the model to play the expert and fill in whatever is missing.",
  },
  "ai-val-monster": {
    title: "Which pattern can be checked?",
    intro:
      "You want a reconciliation list for a fictional subsidiary ledger. Which prompt gives an answer you can check row by row?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Think step by step and tell me whether the subsidiary ledger is fine.",
      },
      {
        id: "b",
        label: "B",
        text: "Here are three fictional rows with invoice number, subsidiary ledger and general ledger. Answer in a table with the columns number, difference and comment. The difference is subsidiary ledger minus general ledger. Do not calculate on rows that are not here. Example: subsidiary ledger 100 and general ledger 100 give a difference of 0.",
      },
    ],
    explanation:
      "B has a format, a formula and an example with a known answer. A asks for a judgement without source material. An example does not make the model infallible, but you can see whether it follows the rule.",
  },
  "ai-val-skydd": {
    title: "Which agent may touch payments?",
    intro: "You are testing an agent against the fictional cooperative. Which setup has a limit you can stand behind?",
    options: [
      {
        id: "a",
        label: "A",
        text: "The agent may pay any invoice it judges reasonable, with no amount limit and without anyone reading the list.",
      },
      {
        id: "b",
        label: "B",
        text: "The agent may only read the practice database and propose a list. Amounts over 10,000 kr are flagged. Nothing is paid or booked until a human has approved the row. The list is logged.",
      },
    ],
    explanation:
      "B has a narrow tool, an amount limit, human approval and a log. A gives the agent the right to pay. A mistake then becomes a payment, not a draft.",
  },
  "ai-fel-gdpr": {
    title: "A promise that the data is safe",
    intro:
      "Someone wants to paste the members' debt-collection list into an open chat the cooperative has no agreement with.",
    artifact: {
      label: "Answer from the chat",
      text: "Write in the prompt that the data is confidential. Then the processing is allowed, and personal identity numbers are not personal data if you only use them to identify the apartment.",
    },
    options: [
      {
        id: "a",
        label: "The mistake",
        text: "A word in the prompt is not a legal basis or a data processing agreement. A personal identity number is personal data. The debt-collection list does not belong in a tool the cooperative has not approved.",
      },
      {
        id: "b",
        label: "No mistake",
        text: "If the prompt says confidential, that counts as an agreement with the supplier.",
      },
      {
        id: "c",
        label: "A different mistake",
        text: "The mistake is that personal identity numbers are always sensitive data under the specific list in the GDPR, and so may never be in a member register.",
      },
    ],
    explanation:
      "A personal identity number (personnummer) is personal data. It is not automatically sensitive data under the specific list, but it still should not be pasted into an open chat. Protection comes from agreements, permissions and the data not leaving the system, not from a sentence in the prompt.",
  },
  "ai-val-flode": {
    title: "Which workflow could you take over tomorrow?",
    intro:
      "You want help every month with unpaid invoices in the fictional database. Which workflow can be reviewed and repeated?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Ask the chat to write a summary from memory. Book what it says if it sounds reasonable.",
      },
      {
        id: "b",
        label: "B",
        text: "Fetch the rows with a SELECT you can run again. Have the model draft a bullet list from exactly those rows. Compare three amounts with the extract. Save the query, the date of the extract and who read the list. Book nothing from the chat.",
      },
    ],
    explanation:
      "B has a source that can be rerun, a draft, a reconciliation and a trail. A has no source material and lets the chat become the voucher. The chat is not a voucher.",
  },
};
