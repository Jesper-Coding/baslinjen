import type { ChoiceExercise, Lesson, Question } from "./types";

export const moreChoiceExercises: ChoiceExercise[] = [
  {
    id: "ai-val-token",
    title: "Vad ryms i en genomgång?",
    mode: "prompt",
    intro: "Du vill att modellen ska peka ut de tre största obetalda fakturorna. Underlaget är långt. Vilken prompt håller uppgiften inom det den faktiskt får se?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Läs hela ekonomisystemet och säg vilka fakturor som är störst. Du har tillgång till allt.",
      },
      {
        id: "b",
        label: "B",
        text: "Här är nio påhittade obetalda rader: leverantör och belopp. Peka ut de tre största. Hitta inte på rader som inte står här. Säg till om listan verkar avklippt.",
      },
    ],
    correctId: "b",
    explanation:
      "Modellen ser texten du skickar, inte ekonomisystemet. B ger ett avgränsat underlag och förbjuder påhitt. A låtsas att allt redan finns i fönstret.",
  },
  {
    id: "ai-fel-hallu",
    title: "Ett momskonto som låter riktigt",
    mode: "fel",
    intro: "Chatten fick frågan vilket BAS-konto som används för utgående moms 6 procent.",
    artifact: {
      label: "Svar från chatten",
      text: "Utgående moms 6 procent bokförs på 2611, samma konto som 25 procent. Satsen syns bara i rutan i deklarationen, aldrig på kontot.",
    },
    options: [
      {
        id: "a",
        label: "Felet",
        text: "2611 är 25 procent. 6 procent är 2631 i BAS 2026. Påståendet låter bestämt och blandar ihop kontona.",
      },
      {
        id: "b",
        label: "Inget fel",
        text: "Alla momssatser delar 2611. Kontonumret styr inte satsen.",
      },
      {
        id: "c",
        label: "Annat fel",
        text: "Felet är att 6 procent inte finns. Livsmedel är 25 procent.",
      },
    ],
    correctId: "a",
    explanation:
      "BAS 2026 har 2611 för 25 procent, 2621 för 12 procent och 2631 för 6 procent. Ett säkert tonfall gör inte kontot rätt. Jämför med kontoplanen.",
  },
  {
    id: "ai-val-rag",
    title: "Hämtning eller en längre prompt?",
    mode: "prompt",
    intro:
      "Du vill att ett verktyg ska svara ur föreningens egna, påhittade styrdokument. Vilket upplägg är hämtning mot ett underlag, inte bara en längre instruktion?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Skriv i prompten att du är expert på föreningens stadgar och hitta på en rimlig regel om underhållsfonden om texten inte finns till hands.",
      },
      {
        id: "b",
        label: "B",
        text: "Indexera de påhittade dokument föreningen har lagt in. Hämta de stycken som liknar frågan. Svara bara ur dem och visa vilket stycke svaret kommer från. Säg till om inget stycke träffar.",
      },
    ],
    correctId: "b",
    explanation:
      "B hämtar stycken och kräver en källa. Det är grundformen för sökning mot eget material. A ber modellen spela expert och fylla i det som saknas.",
  },
  {
    id: "ai-val-monster",
    title: "Vilket mönster går att granska?",
    mode: "prompt",
    intro: "Du vill ha en avstämningslista för en påhittad reskontra. Vilken prompt ger ett svar du kan kontrollera rad för rad?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Tänk steg för steg och säg om reskontran är bra.",
      },
      {
        id: "b",
        label: "B",
        text: "Här är tre påhittade rader med fakturanummer, reskontra och huvudbok. Svara i en tabell med kolumnerna nummer, differens och kommentar. Differensen ska vara reskontra minus huvudbok. Räkna inte på rader som inte står här. Exempel: reskontra 100 och huvudbok 100 ger differens 0.",
      },
    ],
    correctId: "b",
    explanation:
      "B har ett format, ett räkneuttryck och ett exempel med känt svar. A ber om ett omdöme utan underlag. Ett exempel gör inte modellen ofelbar, men du ser om den följer regeln.",
  },
  {
    id: "ai-val-skydd",
    title: "Vilken agent får röra betalningar?",
    mode: "prompt",
    intro: "Ni testar en agent mot den påhittade föreningen. Vilket upplägg har en gräns som går att stå för?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Agenten får betala alla fakturor den själv bedömer som rimliga, utan beloppsgräns och utan att någon läser listan.",
      },
      {
        id: "b",
        label: "B",
        text: "Agenten får bara läsa övningsdatabasen och föreslå en lista. Belopp över 10 000 kr flaggas. Ingenting betalas eller bokförs förrän en människa godkänt raden. Listan loggas.",
      },
    ],
    correctId: "b",
    explanation:
      "B har ett smalt verktyg, en beloppsgräns, ett mänskligt godkännande och en logg. A ger agenten rätt att betala. Ett fel blir då en utbetalning, inte ett utkast.",
  },
  {
    id: "ai-fel-gdpr",
    title: "Ett löfte om att uppgifterna är säkra",
    mode: "fel",
    intro: "Någon vill klistra in medlemmarnas kravlista i en öppen chatt som föreningen inte har avtal med.",
    artifact: {
      label: "Svar från chatten",
      text: "Skriv att uppgifterna är konfidentiella i prompten. Då är behandlingen tillåten, och personnummer är inte personuppgifter om du bara använder dem för att identifiera lägenheten.",
    },
    options: [
      {
        id: "a",
        label: "Felet",
        text: "Ett ord i prompten är inte en rättslig grund eller ett biträdesavtal. Personnummer är en personuppgift. Kravlistan hör inte hemma i ett verktyg föreningen inte har godkänt.",
      },
      {
        id: "b",
        label: "Inget fel",
        text: "Om prompten säger konfidentiellt räknas det som ett avtal med leverantören.",
      },
      {
        id: "c",
        label: "Annat fel",
        text: "Felet är att personnummer alltid är känsliga uppgifter enligt den särskilda listan i dataskyddsförordningen, och därför aldrig får finnas i ett medlemsregister.",
      },
    ],
    correctId: "a",
    explanation:
      "Personnummer är en personuppgift. Det är inte automatiskt en känslig uppgift enligt den särskilda listan, men det ska ändå inte klistras in i en öppen chatt. Skyddet kommer från avtal, behörighet och att uppgiften inte lämnar systemet, inte från en mening i prompten.",
  },
  {
    id: "ai-val-flode",
    title: "Vilket flöde kan du ta över i morgon?",
    mode: "prompt",
    intro: "Du vill ha hjälp varje månad med obetalda fakturor i den påhittade databasen. Vilket flöde går att granska och upprepa?",
    options: [
      {
        id: "a",
        label: "A",
        text: "Be chatten skriva en sammanfattning ur minnet. Bokför det den säger om det låter rimligt.",
      },
      {
        id: "b",
        label: "B",
        text: "Hämta raderna med en SELECT du kan köra igen. Låt modellen göra ett utkast till punktlista ur just de raderna. Jämför tre belopp med utdraget. Spara frågan, utdragets datum och vem som läste listan. Bokför inget från chatten.",
      },
    ],
    correctId: "b",
    explanation:
      "B har en källa som går att köra om, ett utkast, en avstämning och ett spår. A har inget underlag och låter chatten bli verifikationen. Chatten är inte en verifikation.",
  },
];

export const moreAiQuestions: Question[] = [
  {
    id: "q-ai-tok-1",
    prompt: "Vad begränsar ett kontextfönster?",
    choices: [
      { id: "a", text: "Hur mycket text modellen kan ha med i en genomgång: instruktion, underlag och svar tillsammans." },
      { id: "b", text: "Hur många användare föreningen får ha." },
      { id: "c", text: "Hur länge verifikationer ska sparas." },
      { id: "d", text: "Vilken momssats som gäller." },
    ],
    correctId: "a",
    explanation:
      "Fönstret är inte föreningens arkiv. Det som inte ryms, eller som klippts bort, finns inte med i svaret. Dela upp långa underlag och säg till om slutet saknas.",
  },
  {
    id: "q-ai-tok-2",
    prompt: "Du klistrar in en reskontra och svaret nämner bara de första sidorna. Vad är en rimlig tolkning?",
    choices: [
      { id: "a", text: "Resten kan ha fallit utanför det modellen faktiskt använde. Kontrollera slutet av underlaget, inte bara inledningen." },
      { id: "b", text: "Modellen har läst allt och bedömt att slutet var oviktigt." },
      { id: "c", text: "Token är ett BAS-konto, så raderna bokfördes." },
      { id: "d", text: "Ett långt underlag blir alltid mer träffsäkert." },
    ],
    correctId: "a",
    explanation: "Mer text är inte mer kontroll. Be om en markering om underlaget verkar avklippt, och stäm de sista raderna själv.",
  },
  {
    id: "q-ai-tok-3",
    prompt: "Varför kan samma prompt ge olika längd på svaret vid två körningar?",
    choices: [
      { id: "a", text: "Modellen väljer en trolig fortsättning, inte ett facit. Den är inte bunden att träffa samma mening varje gång." },
      { id: "b", text: "Den hämtar alltid dagens kurs från Skatteverket mellan körningarna." },
      { id: "c", text: "Token tar slut efter exakt tjugo ord." },
      { id: "d", text: "Svenska ryms inte i fönstret." },
    ],
    correctId: "a",
    explanation: "Räkna med att formuleringen kan ändras. Det som ska vara stabilt, till exempel en summa, måste komma från underlaget och kontrolleras, inte från att svaret lät likadant.",
  },
  {
    id: "q-ai-hal-1",
    prompt: "Vad är en hallucination i den här kursen?",
    choices: [
      { id: "a", text: "Ett påstående som låter färdigt men inte har stöd i underlaget eller i källan du kan slå upp." },
      { id: "b", text: "Ett räknefel som bara kan inträffa på engelska." },
      { id: "c", text: "Ett svar som är kort." },
      { id: "d", text: "Ett citat som modellen markerar som osäkert." },
    ],
    correctId: "a",
    explanation: "Tonfallet kan vara säkert ändå. 2611 i stället för 2631 är ett sådant fel. Kontrollen är kontoplanen, inte att meningen var välformulerad.",
  },
  {
    id: "q-ai-hal-2",
    prompt: "Vilken kontroll fångar ett påhittat kontonummer innan det bokförs?",
    choices: [
      { id: "a", text: "Jämför kontot med BAS 2026 eller med föreningens egen kontoplan, och beloppet med fakturan." },
      { id: "b", text: "Lita på svaret om det innehåller fyra siffror." },
      { id: "c", text: "Bokför det på 1930 i både debet och kredit så att det tar ut sig." },
      { id: "d", text: "Fråga samma chatt en gång till. Två likadana svar är ett facit." },
    ],
    correctId: "a",
    explanation: "Ett andra svar från samma modell är inte en oberoende källa. Kontoplanen och fakturan är det.",
  },
  {
    id: "q-ai-hal-3",
    prompt: "Modellen säger att den är osäker. Vad gör du med utkastet?",
    choices: [
      { id: "a", text: "Behandlar det som ett utkast. Osäkerheten är en signal att läsa källan, inte ett fel i sig." },
      { id: "b", text: "Bokför direkt, eftersom osäkerhet betyder att beloppet är litet." },
      { id: "c", text: "Tar bort meningen och behåller resten utan att läsa." },
      { id: "d", text: "Ser det som ett juridiskt besked." },
    ],
    correctId: "a",
    explanation: "En markering av osäkerhet är användbar. Den ersätter inte kontrollen. Ett svar utan någon reservation kan vara fel ändå.",
  },
  {
    id: "q-ai-rag-1",
    prompt: "Vad tillför hämtning av stycken, ofta kallat RAG, jämfört med en prompt utan underlag?",
    choices: [
      { id: "a", text: "Modellen får läsa utdrag ur material ni har lagt in, och kan visa vilket stycke den använde." },
      { id: "b", text: "Den får tillgång till alla föreningars aktuella saldon." },
      { id: "c", text: "Den kan inte längre ha fel." },
      { id: "d", text: "Den ersätter verifikationen." },
    ],
    correctId: "a",
    explanation: "Hämtningen begränsar underlaget till det som söks fram. Fel stycke, gammalt dokument eller en träff som bara liknar frågan ger fortfarande ett fel svar. Därför ska källstycket visas.",
  },
  {
    id: "q-ai-rag-2",
    prompt: "Hur testar du ett sådant flöde innan det används på riktigt?",
    choices: [
      { id: "a", text: "Med frågor där du redan vet stycket och svaret. Mät om rätt stycke kom med och om svaret höll sig till det." },
      { id: "b", text: "Med en enda fråga, och om svaret låter bra är flödet klart." },
      { id: "c", text: "Genom att stänga av källhänvisningen, annars blir svaret för långt." },
      { id: "d", text: "Genom att lägga in medlemmarnas personnummer så att testet blir verkligt." },
    ],
    correctId: "a",
    explanation: "Ett känt facit visar om sökningen träffar. Utan det belönar du ett svar som låter stadgeenligt. Testa på påhittat eller särskilt godkänt material.",
  },
  {
    id: "q-ai-rag-3",
    prompt: "Inget stycke träffar frågan. Vad ska verktyget göra?",
    choices: [
      { id: "a", text: "Säga att underlaget inte innehåller svaret, inte fylla i en trolig regel." },
      { id: "b", text: "Hitta på en regel som brukar finnas i stadgar." },
      { id: "c", text: "Citera ett stycke från en annan förening." },
      { id: "d", text: "Bokföra en avsättning så att frågan försvinner." },
    ],
    correctId: "a",
    explanation: "Tom träff är ett resultat. En påhittad stadgeregel är farligare än ett jag hittar inte, eftersom den ser ut som ett citat.",
  },
  {
    id: "q-ai-mon-1",
    prompt: "Vad ger ett exempel i prompten?",
    choices: [
      { id: "a", text: "En bild av formen och av regeln, så att du kan se om modellen följer den på nästa rad." },
      { id: "b", text: "En garanti för att alla senare rader blir rätt." },
      { id: "c", text: "Ett skäl att hoppa över facit." },
      { id: "d", text: "Samma sak som att klistra in personnummer." },
    ],
    correctId: "a",
    explanation: "Exemplet är ett test i miniatyr. Det ersätter inte kontrollen av hela filen. Välj ett exempel där du redan kan svaret.",
  },
  {
    id: "q-ai-mon-2",
    prompt: "Du ber modellen tänka steg för steg utan att ge underlag. Vad saknas?",
    choices: [
      { id: "a", text: "Siffrorna. Ett resonemang utan reskontra kan inte stämmas av." },
      { id: "b", text: "Inget. Fler steg gör svaret sant." },
      { id: "c", text: "Ett högre pris på verktyget." },
      { id: "d", text: "En instruktion om att hoppa över uträkningen." },
    ],
    correctId: "a",
    explanation: "Steg för steg visar ett resonemang. Det skapar inte fakturan. Be om uträkning på de rader du klistrat in, och jämför med en rad du räknat själv.",
  },
  {
    id: "q-ai-mon-3",
    prompt: "Varför be om en tabell med kolumnerna nummer, differens och kommentar?",
    choices: [
      { id: "a", text: "Då kan du läsa en rad i taget och se om differensen är den skillnad du bad om." },
      { id: "b", text: "En tabell gör att modellen inte kan räkna fel." },
      { id: "c", text: "Kommentarer ersätter verifikationen." },
      { id: "d", text: "Tabellen bokförs automatiskt." },
    ],
    correctId: "a",
    explanation: "Formatet är till för granskning. En fri text kan blanda rätt och fel belopp i samma mening så att felet är svårt att se.",
  },
  {
    id: "q-ai-sky-1",
    prompt: "Vad är en skyddsräcke för en agent i ekonomiarbetet?",
    choices: [
      { id: "a", text: "En gräns för vad den får göra: vilka verktyg, vilket belopp, och att en människa godkänner innan något lämnar huset." },
      { id: "b", text: "En längre prompt som säger att agenten inte får ha fel." },
      { id: "c", text: "Att stänga av loggen så att körningen går fortare." },
      { id: "d", text: "Att ge den rätt att betala, eftersom ett godkännande tar tid." },
    ],
    correctId: "a",
    explanation: "Räcket är tekniskt och organisatoriskt: verktyg, belopp, godkännande, logg. En mening i prompten stoppar inte ett verktyg som redan har betalningsrätt.",
  },
  {
    id: "q-ai-sky-2",
    prompt: "Agenten föreslår en betalning på 24 000 kr och gränsen är 10 000 kr. Vad ska hända?",
    choices: [
      { id: "a", text: "Raden flaggas och betalas inte av agenten. En människa tar ställning." },
      { id: "b", text: "Gränsen höjs automatiskt så att raden går igenom." },
      { id: "c", text: "Beloppet delas i tre betalningar under gränsen utan att någon ser det." },
      { id: "d", text: "Fakturan raderas så att listan blir kortare." },
    ],
    correctId: "a",
    explanation: "En gräns som flyttar sig själv är ingen gräns. Att dela beloppet för att komma under den är ett sätt att gå runt kontrollen. Logga försöket.",
  },
  {
    id: "q-ai-sky-3",
    prompt: "Varför logga vad agenten läste och vad en människa godkände?",
    choices: [
      { id: "a", text: "Då går det att se i efterhand vilken lista som gällde och vem som släppte vidare den." },
      { id: "b", text: "Loggen ersätter verifikationen enligt bokföringslagen." },
      { id: "c", text: "Loggen gör att personnummer blir tillåtna i en öppen chatt." },
      { id: "d", text: "Utan logg får agenten inte använda svenska." },
    ],
    correctId: "a",
    explanation: "Loggen är spåret i verktyget. Bokföringslagen kräver fortfarande verifikation för själva affärshändelsen. De två är inte samma papper, och båda behövs om en betalning görs.",
  },
  {
    id: "q-ai-gdpr-1",
    prompt: "Föreningen vill skicka en kravlista till ett AI-verktyg. Vad krävs utöver att syftet känns rimligt?",
    choices: [
      { id: "a", text: "En rättslig grund för behandlingen och, om verktyget behandlar uppgifterna för föreningens räkning, ett avtal med leverantören. Ett ord i prompten räcker inte." },
      { id: "b", text: "Bara att chatten lovar att inte spara något." },
      { id: "c", text: "Inget, om listan är på svenska." },
      { id: "d", text: "Att beloppen avrundas till tusental." },
    ],
    correctId: "a",
    explanation: "Bokföring kan ha stöd i en rättslig förpliktelse. Att lämna samma uppgifter till ett externt verktyg är ett eget steg. Biträdesavtal och instruktion hör hemma där, om leverantören är personuppgiftsbiträde.",
  },
  {
    id: "q-ai-gdpr-2",
    prompt: "Hur förhåller sig AI-förordningens tidplan till dataskyddet, så som den beskrivs i december 2026?",
    choices: [
      { id: "a", text: "Förordningen införs stegvis. AI-kunnighet gäller sedan den 2 februari 2025, öppenhetsregler sedan den 2 augusti 2026, och flera högriskregler i bilaga III från den 2 december 2027. Dataskyddsförordningen gäller ändå." },
      { id: "b", text: "AI-förordningen ersätter dataskyddsförordningen, så personuppgifter i en chatt är oreglerade." },
      { id: "c", text: "Inga regler gäller förrän 2035." },
      { id: "d", text: "Öppenhetsreglerna börjar först 2027." },
    ],
    correctId: "a",
    explanation: "Datumen följer den stegvisa tillämpning som källan i appen beskriver. De tar inte bort skyldigheten att ha stöd för behandlingen av personuppgifter.",
  },
  {
    id: "q-ai-gdpr-3",
    prompt: "Bokföringsmaterial ska sparas i sju år. Gäller det chattloggen där en medlem listas?",
    choices: [
      { id: "a", text: "Arkiveringsplikten gäller räkenskapsinformationen, inte en extra kopia i ett chattverktyg. Kopian ska inte leva kvar utan eget skäl." },
      { id: "b", text: "Ja. Allt som nämner ett belopp ska sparas i sju år i chatten." },
      { id: "c", text: "Chattloggen ersätter verifikationen om den är komplett." },
      { id: "d", text: "Sjuårsregeln gäller bara pappersfakturor." },
    ],
    correctId: "a",
    explanation: "Sju år kommer från bokföringslagen och gäller räkenskapsinformationen. En klistrad lista i en chatt är en extra behandling. Minimera den, och låt verifikationen ligga i bokföringen.",
  },
  {
    id: "q-ai-flo-1",
    prompt: "Var i ett månadsflöde hör modellen hemma?",
    choices: [
      { id: "a", text: "Efter att utdraget är hämtat och före att en människa stämmer av. Den skriver ett utkast, inte verifikationen." },
      { id: "b", text: "Som första och enda steg. Utdraget behövs inte om prompten är tydlig." },
      { id: "c", text: "Efter att betalningen redan gått, som enda dokumentation." },
      { id: "d", text: "I stället för avstämning av 1930." },
    ],
    correctId: "a",
    explanation: "Flödet är utdrag, utkast, avstämning, och först därefter det en människa bokför eller skickar. Hoppar du över utdraget har modellen inget att vara sann mot.",
  },
  {
    id: "q-ai-flo-2",
    prompt: "Vad ska sparas så att du kan göra om månaden?",
    choices: [
      { id: "a", text: "Frågan som hämtade raderna, datum för utdraget, prompten och vem som läste utkastet." },
      { id: "b", text: "Bara modellens sista mening." },
      { id: "c", text: "Medlemmarnas personnummer, så att nästa körning blir personlig." },
      { id: "d", text: "Inget. Ett flöde som inte går att upprepa är lättare att granska." },
    ],
    correctId: "a",
    explanation: "Utan frågan och datumet går det inte att se varför listan såg ut som den gjorde. Personnummer hör inte hemma i det spåret om beloppen räcker.",
  },
  {
    id: "q-ai-flo-3",
    prompt: "Utkastet och SELECT-resultatet skiljer sig åt på en rad. Vad gäller?",
    choices: [
      { id: "a", text: "Utdraget. Utkastet rättas eller kastas. Du bokför inte chattens siffra." },
      { id: "b", text: "Chatten, om meningen är längre än frågan." },
      { id: "c", text: "Medelvärdet av de två talen." },
      { id: "d", text: "Det högre beloppet, för säkerhets skull." },
    ],
    correctId: "a",
    explanation: "Källan är frågan du kan köra igen. Modellen är en läsning av den. När de skiljer sig åt vinner källan, och du tar reda på varför läsningen föll.",
  },
];

export const moreAiLessons: Lesson[] = [
  {
    id: "ai-token",
    trackId: "ai",
    level: "mellan",
    title: "Token och kontextfönster",
    minutes: 7,
    lede: "Modellen läser en begränsad textmängd. Det som inte ryms finns inte med i svaret.",
    blocks: [
      {
        t: "p",
        text: "En token är en bit av texten, ofta en del av ett ord. Kontextfönstret är hur många sådana bitar som får vara med på en gång: din instruktion, underlaget och svaret. Fönstret är inte föreningens arkiv och inte ekonomisystemet. Det är den genomgången.",
      },
      {
        t: "p",
        text: "En lång reskontra kan klippas, sammanfattas av verktyget innan modellen ser den, eller tränga ut instruktionen. Då nämner svaret de första sidorna och låter som om resten var oviktigt. Be modellen säga till om underlaget verkar avklippt. Kontrollera själv den sista raden, inte bara den första.",
      },
      {
        t: "ul",
        items: [
          "Skicka de kolumner frågan behöver. Inte hela registret om frågan gäller tre belopp.",
          "Dela ett långt protokoll i delar och be om en lista per del, som du sedan lägger ihop.",
          "Upprepa regeln nära underlaget. En regel längst upp kan falla ur när svaret blir långt.",
          "Räkna inte med att två körningar ger samma formulering. Summan ska komma från raderna.",
        ],
      },
      {
        t: "note",
        text: "Fler token gör inte svaret sant. De gör att mer text får plats. Sant blir det när underlaget är med och du jämför.",
      },
    ],
    choiceIds: ["ai-val-token"],
    questionIds: ["q-ai-tok-1", "q-ai-tok-2", "q-ai-tok-3"],
  },
  {
    id: "ai-hallu",
    trackId: "ai",
    level: "mellan",
    title: "Hittepå och kontroll",
    minutes: 7,
    lede: "Ett svar kan vara grammatiskt och ändå ha fel konto. Kontrollen ligger utanför chatten.",
    blocks: [
      {
        t: "p",
        text: "Modellen fortsätter text som ser trolig ut. Den slår inte upp BAS om du inte har gett den kontoplanen, och även då kan den blanda ihop en rad. Felet kallas ofta hallucination: ett påstående utan stöd, sagt med samma säkerhet som ett rätt påstående.",
      },
      {
        t: "p",
        text: "Ett exempel: utgående moms 6 procent är 2631 i BAS 2026, inte 2611. 2611 är 25 procent. Den som bara hör fyra siffror och ordet moms kan bokföra fel. Kontrollen är kontoplanen och fakturan, inte ett andra svar från samma chatt. Två likadana fel är fortfarande fel.",
      },
      {
        t: "ul",
        items: [
          "Be om en markering där underlaget inte räcker. Läs den markeringen. Lita inte på att avsaknaden av markering betyder att allt stämde.",
          "Räkna ett känt fall själv. 12 500 kr inklusive 25 procent moms är 2 500 kr moms, inte 3 125.",
          "Jämför kontonummer med föreningens plan, inte med att numret ser bekant ut.",
          "Bokför inte från chatten. Chatten är ett utkast.",
        ],
      },
      {
        t: "note",
        text: "Osäkerhet i svaret är användbar. Den är inte ett juridiskt besked och inte ett skäl att sluta läsa. Ett tvärsäkert svar behöver samma kontroll.",
      },
    ],
    choiceIds: ["ai-fel-hallu"],
    questionIds: ["q-ai-hal-1", "q-ai-hal-2", "q-ai-hal-3"],
  },
  {
    id: "ai-rag",
    trackId: "ai",
    level: "avancerad",
    title: "Hämta stycken och mät om det träffar",
    minutes: 8,
    lede: "Sökning mot egna dokument ger modellen ett underlag. Den gör inte underlaget sant.",
    blocks: [
      {
        t: "p",
        text: "RAG är ett namn på ett flöde där en sökning hämtar stycken ur material ni själva har lagt in, och modellen får svara ur dem. Skillnaden mot en längre prompt är att styckena väljs per fråga, och att svaret kan peka på vilket stycke det kom från. Modellen får inte föreningens hela historia bara för att flödet har ett namn.",
      },
      {
        t: "p",
        text: "Sökningen kan träffa fel stycke, ett gammalt protokoll eller en mening som bara liknar frågan. Då blir svaret ett citat ur fel text, vilket ser mer pålitligt ut än ett fritt påhitt. Kräv att stycket visas. Om inget stycke träffar ska verktyget säga det, inte hitta på en regel som brukar finnas i stadgar.",
      },
      {
        t: "p",
        text: "Utvärdera med frågor där du redan vet svaret. Tio påhittade frågor räcker för att se mönstret: kom rätt stycke med, höll sig svaret till det, och sa verktyget ifrån när stycket saknades. Ett enda svar som låter bra är inte ett mått. Byt inte ut verifikationen mot ett träffsäkert citat. Citatet kan förklara en regel. Bokningen behöver fortfarande underlag.",
      },
      {
        t: "note",
        text: "Indexera inte medlemsregister för att testa sökningen. Påhittade stadgor och den här kursens egna texter räcker. Ett riktigt register är en personuppgiftsbehandling, inte ett prov.",
      },
    ],
    choiceIds: ["ai-val-rag"],
    questionIds: ["q-ai-rag-1", "q-ai-rag-2", "q-ai-rag-3"],
  },
  {
    id: "ai-monster",
    trackId: "ai",
    level: "avancerad",
    title: "Promptmönster som går att läsa",
    minutes: 7,
    lede: "Ett exempel, ett format och ett facit gör svaret jämförbart. De gör det inte sant av sig själva.",
    blocks: [
      {
        t: "p",
        text: "Några mönster återkommer för att de går att granska. Ett exempel visar formen: reskontra 100 och huvudbok 100 ger differens 0. En tabell med nummer, differens och kommentar gör att du kan läsa rad för rad. En roll, till exempel att texten ska vara ett utkast till en förvaltare, styr tonen. Inget av det hämtar siffror som du inte klistrade in.",
      },
      {
        t: "p",
        text: "Att be modellen tänka steg för steg kan göra ett resonemang lättare att följa. Utan underlag är resonemanget fortfarande ett resonemang. Be om uträkningen på de rader som står i prompten, och ta med en rad där du redan vet svaret. Stämmer inte den raden, läs inte resten som ett bokslut.",
      },
      {
        t: "ul",
        items: [
          "Säg vilket uttryck som gäller: differens är reskontra minus huvudbok, inte tvärtom.",
          "Förbjud rader som inte står i underlaget.",
          "Be om osäkerhet som en egen kolumn, inte som en bisats som går att missa.",
          "Ett exempel är ett test, inte ett tillstånd att hoppa över resten av filen.",
        ],
      },
      {
        t: "note",
        text: "Byt inte mönster mitt i månaden utan att spara den gamla prompten. Annars går det inte att se varför april och maj inte går att jämföra.",
      },
    ],
    choiceIds: ["ai-val-monster"],
    questionIds: ["q-ai-mon-1", "q-ai-mon-2", "q-ai-mon-3"],
  },
  {
    id: "ai-skydd",
    trackId: "ai",
    level: "avancerad",
    title: "Agenter med skyddsräcken",
    minutes: 8,
    lede: "Ett räcke är en gräns i verktyget: vad agenten får röra, och var en människa måste säga ja.",
    blocks: [
      {
        t: "p",
        text: "Lektionen om agenter skilde på text och handling. Här är gränsen konkret. Agenten får ett smalt verktyg, till exempel att läsa övningsdatabasen och skriva en lista. Den får inte betala, inte bokföra och inte mejla. Belopp över en gräns ni har satt, i exemplet 10 000 kr, flaggas. En människa godkänner raden. Listan loggas: vad som lästes, vad som föreslogs och vem som släppte vidare det.",
      },
      {
        t: "p",
        text: "En mening i prompten som säger gör inga fel är inte ett räcke. Räcket sitter i behörigheten. Om verktyget redan kan betala hjälper det inte att texten ber agenten vara försiktig. Att dela en faktura i tre poster för att komma under gränsen är ett sätt att gå runt den. Logga sådant, och låt inte agenten höja gränsen själv.",
      },
      {
        t: "ul",
        items: [
          "Testdata först. Övningsdatabasen har inga riktiga medlemmar.",
          "Ett verktyg per uppgift. Läsning och betalning är inte samma rättighet.",
          "Godkännande innan något skickas eller bokförs.",
          "Logg som går att läsa i efterhand. Den ersätter inte verifikationen om en affärshändelse väl bokförs.",
        ],
      },
      {
        t: "note",
        text: "Börja med en lista du själv skickar. Lägg till ett verktyg först när listan har stämt flera gånger mot reskontran.",
      },
    ],
    choiceIds: ["ai-val-skydd"],
    questionIds: ["q-ai-sky-1", "q-ai-sky-2", "q-ai-sky-3"],
  },
  {
    id: "ai-gdpr",
    trackId: "ai",
    level: "avancerad",
    title: "Uppgifter, GDPR och AI-förordningen",
    minutes: 9,
    lede: "En mening i prompten är inte ett avtal. Dataskyddet gäller även när AI-reglerna införs stegvis.",
    blocks: [
      {
        t: "p",
        text: "En kravlista med namn, lägenhet och skuld är personuppgifter. Personnummer är också en personuppgift. Det är inte automatiskt en känslig uppgift enligt dataskyddsförordningens särskilda lista, men det ska ändå inte in i en öppen chatt. Att skriva konfidentiellt i prompten ändrar inte det. Det skapar inget avtal med leverantören.",
      },
      {
        t: "p",
        text: "Föreningens bokföring kan stödjas på en rättslig förpliktelse. Att skicka samma uppgifter till ett AI-verktyg är ett eget steg. Finns en rättslig grund, och är leverantören ett biträde som behandlar uppgifterna för föreningen, behövs ett avtal och en instruktion. Saknas det är verktyget inte godkänt för medlemsuppgifter. Använd platshållare, eller ett verktyg föreningen redan har bedömt.",
      },
      {
        t: "p",
        text: "Bokföringslagen säger att räkenskapsinformationen sparas i sju år. Det gäller verifikationen och det som hör till den, inte en extra kopia i en chattlogg. Kopian ska inte ligga kvar utan ett eget skäl. Verifikationen bor i bokföringen.",
      },
      {
        t: "p",
        text: "AI-förordningen införs stegvis. AI-kunnighet och vissa förbud gäller sedan den 2 februari 2025. Öppenhetsregler gäller sedan den 2 augusti 2026. Flera högriskregler i bilaga III börjar den 2 december 2027. Datumen tar inte bort dataskyddsförordningen. Den som använder ett verktyg i ekonomiarbetet behöver fortfarande veta vad som skickas, till vem och med vilket stöd. Förordningen ersätter inte heller ansvaret för att en bokning har underlag.",
      },
      {
        t: "note",
        text: "Tidplanen kan preciseras i vägledning. Läs en aktuell källa innan du anger en skyldighet i ett skarpt beslut. Övningen använder de hållpunkter som står under Om i appen.",
      },
    ],
    choiceIds: ["ai-fel-gdpr"],
    questionIds: ["q-ai-gdpr-1", "q-ai-gdpr-2", "q-ai-gdpr-3"],
  },
  {
    id: "ai-flode",
    trackId: "ai",
    level: "avancerad",
    title: "Ett flöde du kan göra om",
    minutes: 8,
    lede: "Utdrag, utkast, avstämning. Chatten är inte verifikationen, och månaden ska gå att upprepa.",
    blocks: [
      {
        t: "p",
        text: "Ett användbart flöde i ekonomiarbetet har samma steg varje månad. Hämta raderna med en fråga du kan köra igen, till exempel obetalda fakturor i övningsdatabasen. Spara datumet för utdraget. Be modellen om en punktlista ur just de raderna, med förbud mot rader som inte står där. Jämför minst tre belopp med utdraget. Stämmer de inte vinner utdraget.",
      },
      {
        t: "table",
        caption: "Påhittat flöde. Inget steg hoppas över för att utkastet låter färdigt.",
        headers: ["Steg", "Vem", "Vad som sparas"],
        rows: [
          ["SELECT mot övningsdatabasen", "Du", "Frågan och utdragets datum"],
          ["Utkast till lista", "Modellen", "Prompten"],
          ["Tre belopp jämförs", "Du", "Att det stämde, eller vilken rad som föll"],
          ["Bokning eller påminnelse", "En människa", "Verifikationen, inte chatten"],
        ],
      },
      {
        t: "p",
        text: "Spara frågan, prompten och vem som läste listan. Utan det går april inte att förklara i maj. Spara inte medlemmarnas personnummer i det spåret om lägenhet och belopp räcker. Bokför inget från chatten. När utkast och utdrag skiljer sig åt är utdraget källan.",
      },
      {
        t: "p",
        text: "Lägg till en agent först när listan har stämt flera månader och räckena från förra lektionen finns: läsrätt, beloppsgräns, godkännande, logg. Fram till dess är flödet en människa som kör en fråga och läser ett utkast. Det är långsammare och lättare att stå för.",
      },
      {
        t: "note",
        text: "Alla föreningar, namn och belopp i exemplen är påhittade. Ett skarpt flöde använder föreningens system och de verktyg styrelsen har godkänt.",
      },
    ],
    choiceIds: ["ai-val-flode"],
    questionIds: ["q-ai-flo-1", "q-ai-flo-2", "q-ai-flo-3"],
  },
];
