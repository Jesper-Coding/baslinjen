import type { JournalExercise, Lesson, Question } from "./types";

const inv = { id: "1220", label: "1220 Inventarier, verktyg och installationer" };
const ackInv = { id: "1229", label: "1229 Ackumulerade avskrivningar på inventarier, verktyg och installationer" };
const avskrInv = { id: "7832", label: "7832 Avskrivningar på inventarier, verktyg och installationer" };
const inMoms = { id: "2641", label: "2641 Debiterad ingående moms" };
const lev = { id: "2440", label: "2440 Leverantörsskulder" };
const lager = { id: "1460", label: "1460 Lager av handelsvaror" };
const lagerfor = { id: "4960", label: "4960 Förändring av lager av handelsvaror" };
const ut25 = { id: "2611", label: "2611 Utgående moms, 25 %" };
const momsred = { id: "2650", label: "2650 Redovisningskonto för moms" };
const skatt = { id: "8910", label: "8910 Skatt som belastar årets resultat" };
const skuld = { id: "2512", label: "2512 Beräknad inkomstskatt" };
const balans = { id: "2091", label: "2091 Balanserad vinst eller förlust" };
const fond = { id: "2088", label: "2088 Fond för yttre underhåll" };
const byggAv = { id: "7821", label: "7821 Avskrivningar på byggnader" };
const byggAck = { id: "1119", label: "1119 Ackumulerade avskrivningar på byggnader" };

export const moreJournals: JournalExercise[] = [
  {
    id: "j-kop-inv",
    title: "Köp av inventarier",
    prompt:
      "Exempelboden AB, ett påhittat bolag som tillämpar K2, köper hyllor. Fakturan är 75 000 kr inklusive 25 % moms. Netto 60 000 kr är anskaffningsvärdet. Bokför skulden till leverantören, inte betalningen.",
    accounts: [inv, inMoms, lev],
    lines: [
      { side: "debet", account: "1220", amount: 60000 },
      { side: "debet", account: "2641", amount: 15000 },
      { side: "kredit", account: "2440", amount: 75000 },
    ],
    explanation:
      "Anskaffningsvärdet exklusive moms ligger på 1220. Momsen, 15 000 kr, är ingående moms på 2641 om bolaget har avdragsrätt. Hela fakturan, 75 000 kr, är en skuld på 2440 tills den betalas.",
  },
  {
    id: "j-avskriv",
    title: "Årets avskrivning på inventarierna",
    prompt:
      "Samma hyllor skrivs av linjärt. Bolaget har bestämt nyttjandeperioden till fem år, vilket K2 tillåter för inventarier. Bokför år 1: 12 000 kr. Rör inte anskaffningsvärdet.",
    accounts: [avskrInv, ackInv],
    lines: [
      { side: "debet", account: "7832", amount: 12000 },
      { side: "kredit", account: "1229", amount: 12000 },
    ],
    explanation:
      "Kostnaden är 7832. Motkontot är 1229, ackumulerade avskrivningar. 1220 står kvar med 60 000 kr. Bokfört värde är skillnaden, 48 000 kr efter första året.",
  },
  {
    id: "j-lager",
    title: "Lagret har räknats",
    prompt:
      "Ingående lager av handelsvaror var 40 000 kr. Inventeringen visar 55 000 kr. Inköpen under året ligger redan på 4010. Bokför bara lagerförändringen.",
    accounts: [lager, lagerfor],
    lines: [
      { side: "debet", account: "1460", amount: 15000 },
      { side: "kredit", account: "4960", amount: 15000 },
    ],
    explanation:
      "Lagret har ökat med 15 000 kr. 1460 debiteras. 4960 krediteras och minskar årets kostnad, eftersom en del av inköpen ligger kvar i lagret. Hade lagret minskat hade sidorna varit de omvända.",
  },
  {
    id: "j-moms-omfor",
    title: "Omför momsen till redovisningskontot",
    prompt:
      "Utgående moms på 2611 är 25 000 kr (kredit). Ingående moms på 2641 är 10 000 kr (debet). Bokför omföringen till 2650. Bokför inte betalningen till Skatteverket.",
    accounts: [ut25, inMoms, momsred],
    lines: [
      { side: "debet", account: "2611", amount: 25000 },
      { side: "kredit", account: "2641", amount: 10000 },
      { side: "kredit", account: "2650", amount: 15000 },
    ],
    explanation:
      "2611 och 2641 nollställs mot 2650. Kvar att betala är 15 000 kr i kredit på 2650. Själva inbetalningen går ofta via 1630, skattekontot, och är en senare verifikation.",
  },
  {
    id: "j-skatt",
    title: "Beräknad bolagsskatt",
    prompt:
      "Exempelboden AB, ett påhittat handelsföretag, har en beskattningsbar inkomst på 100 000 kr. Bolagsskatten är 20,6 procent. Bokför skatten. Det här är ett aktiebolag. En enskild firma och en bostadsrättsförening som är privatbostadsföretag bokför inte skatten på det här sättet.",
    accounts: [skatt, skuld],
    lines: [
      { side: "debet", account: "8910", amount: 20600 },
      { side: "kredit", account: "2512", amount: 20600 },
    ],
    explanation:
      "20,6 procent av 100 000 kr är 20 600 kr. Kostnaden är 8910. Skulden är 2512 tills den betalas. En förening som är privatbostadsföretag bokför inte skatt på medlemsavgifterna på det här sättet. En enskild firma betalar inte bolagsskatt. Ägaren beskattas för överskottet.",
  },
  {
    id: "j-fond",
    title: "Reservering till yttre fond",
    prompt:
      "Föreningsstämman i en påhittad bostadsrättsförening har beslutat att reservera 40 000 kr till fond för yttre underhåll, ur balanserad vinst. Bokför omföringen. Den är inte en kostnad.",
    accounts: [balans, fond],
    lines: [
      { side: "debet", account: "2091", amount: 40000 },
      { side: "kredit", account: "2088", amount: 40000 },
    ],
    explanation:
      "K3 säger att reserveringen är en omföring från fritt till bundet eget kapital när behörigt organ har beslutat. 2091 minskar. 2088 ökar. Själva underhållet bokförs för sig, som kostnad eller som komponent, inte som den här raden.",
  },
  {
    id: "j-komponent",
    title: "Avskrivning på byggnad",
    prompt:
      "Ett påhittat fastighetsbolag, ett aktiebolag som tillämpar K3, skriver av en komponent med 80 000 kr för året. Samma verifikation används i en bostadsrättsförening. Bokför avskrivningen på byggnaden. Anskaffningsvärdet på 1110 ska stå kvar.",
    accounts: [byggAv, byggAck],
    lines: [
      { side: "debet", account: "7821", amount: 80000 },
      { side: "kredit", account: "1119", amount: 80000 },
    ],
    explanation:
      "Kostnaden är 7821. Ackumulerade avskrivningar på byggnader är 1119. I ett anläggningsregister fördelas beloppet på komponenterna. BAS-kontot 1119 kan vara det gemensamma motkontot även när komponenterna följs var för sig.",
  },
];

export const moreAccountingQuestions: Question[] = [
  {
    id: "q-avsk-1",
    prompt: "Var bokförs årets avskrivning på inventarier i BAS 2026, och var ligger motkontot?",
    choices: [
      { id: "a", text: "Debet 7832 och kredit 1229. Anskaffningsvärdet på 1220 rörs inte." },
      { id: "b", text: "Debet 1220 och kredit 1930, så att hyllorna försvinner ur balansräkningen direkt." },
      { id: "c", text: "Debet 7832 och kredit 1220, så att anskaffningsvärdet minskar." },
      { id: "d", text: "Bara i en not, aldrig i huvudboken." },
    ],
    correctId: "a",
    explanation:
      "7832 är avskrivningar på inventarier, verktyg och installationer. 1229 är de ackumulerade avskrivningarna. Bokfört värde är 1220 minus 1229.",
  },
  {
    id: "q-avsk-2",
    prompt: "Exempelboden tillämpar K2 och sätter nyttjandeperioden för hyllorna till fem år. Vad gäller för en bostadsrättsförening 2026?",
    choices: [
      { id: "a", text: "Föreningen tillämpar K3 för räkenskapsår som börjar efter den 31 december 2025. Femårsregeln i K2 är inte föreningens regel. Nyttjandeperioden bedöms per tillgång eller komponent." },
      { id: "b", text: "Alla föreningar ska använda exakt fem år, eftersom BAS kräver det." },
      { id: "c", text: "Föreningar skriver inte av byggnader." },
      { id: "d", text: "K2 och K3 har samma regler för komponenter." },
    ],
    correctId: "a",
    explanation:
      "K2 får inte användas av en bostadsrättsförening för ett sådant år. K3 kräver komponentindelning av byggnaden. Fem år kan vara en bedömning för ett inventarium, men det är inte en automatisk schablon för föreningen.",
  },
  {
    id: "q-avsk-3",
    prompt: "Lagret ökar från 40 000 kr till 55 000 kr. Inköpen är redan kostnadsförda. Vilken verifikation stämmer?",
    choices: [
      { id: "a", text: "Debet 1460 och kredit 4960 med 15 000 kr." },
      { id: "b", text: "Debet 4960 och kredit 1460 med 15 000 kr." },
      { id: "c", text: "Debet 4010 och kredit 1930 med 55 000 kr." },
      { id: "d", text: "Ingen verifikation. Lager räknas bara i deklarationen." },
    ],
    correctId: "a",
    explanation:
      "Ökningen är en tillgång. 4960 i kredit minskar årets kostnad. En minskning av lagret hade debiterat 4960 och krediterat 1460.",
  },
  {
    id: "q-avsk-4",
    prompt: "Vad betyder lägsta värdets princip för lagret, i korthet?",
    choices: [
      { id: "a", text: "Lagret tas upp till det lägsta av anskaffningsvärde och nettoförsäljningsvärde. Övningen bokför bara mängdförändringen." },
      { id: "b", text: "Lagret tas alltid upp till försäljningspriset." },
      { id: "c", text: "Lagret får inte finnas i balansräkningen om det är handelsvaror." },
      { id: "d", text: "En bostadsrättsförening måste ha lager av handelsvaror." },
    ],
    correctId: "a",
    explanation:
      "Årsredovisningslagen har lägsta värdets princip för omsättningstillgångar. Exemplet med Exempelboden är ett påhittat aktiebolag. En vanlig bostadsrättsförening har sällan ett varulager.",
  },
  {
    id: "q-momdek-1",
    prompt: "Utgående moms 25 000 kr och ingående 10 000 kr förs till 2650. Vad visar 2650 efter verifikationen?",
    choices: [
      { id: "a", text: "En kredit på 15 000 kr, alltså moms att betala." },
      { id: "b", text: "En debet på 35 000 kr." },
      { id: "c", text: "Noll, eftersom momsen redan är betald när den bokförs på 2611." },
      { id: "d", text: "Hela omsättningen." },
    ],
    correctId: "a",
    explanation: "2650 är redovisningskontot. Skillnaden mellan utgående och ingående moms samlas där. Betalningen är ett senare steg.",
  },
  {
    id: "q-momdek-2",
    prompt: "Vilka konton hör ihop med 12 % respektive 6 % utgående moms i BAS 2026?",
    choices: [
      { id: "a", text: "12 % på 2621, ofta med intäkt 3002. 6 % på 2631, ofta med intäkt 3003." },
      { id: "b", text: "Båda på 2611. Satsen syns bara i deklarationen." },
      { id: "c", text: "6 % på 2621 och 12 % på 1930." },
      { id: "d", text: "Utgående moms bokförs på 2641 oavsett sats." },
    ],
    correctId: "a",
    explanation:
      "2611 är 25 %, 2621 är 12 % och 2631 är 6 %. Intäktskontona 3001, 3002 och 3003 följer samma satser. 2641 är ingående moms.",
  },
  {
    id: "q-momdek-3",
    prompt: "Hur ska moms på livsmedel och på restaurangtjänst hanteras från den 1 april 2026?",
    choices: [
      { id: "a", text: "Livsmedel är 6 %. Restaurang- och cateringtjänst är 12 %. Hämtmat utan tillräckliga stödtjänster är livsmedel." },
      { id: "b", text: "All mat är 12 %, även hämtmat." },
      { id: "c", text: "All mat är 6 %, även när den serveras vid bord." },
      { id: "d", text: "Livsmedel blev momsfria den 1 april 2026." },
    ],
    correctId: "a",
    explanation:
      "Skatteverket: från den 1 april 2026 är momsen på livsmedel 6 procent. Restaurangtjänster är kvar på 12 procent. Bedömningen görs utifrån vad kunden faktiskt får.",
  },
  {
    id: "q-rr-1",
    prompt: "Var hamnar avskrivningen i en kostnadsslagsindelad resultaträkning?",
    choices: [
      { id: "a", text: "Bland rörelsekostnaderna. Den minskar rörelseresultatet. Den är inte en bokslutsdisposition." },
      { id: "b", text: "Bland intäkterna, med minustecken i texten men plus i kontot." },
      { id: "c", text: "Bara i balansräkningen, aldrig i resultatet." },
      { id: "d", text: "Som en minskning av aktiekapitalet." },
    ],
    correctId: "a",
    explanation:
      "7832 och 7821 är kostnader i klass 7. Bokslutsdispositioner, till exempel periodiseringsfond i ett aktiebolag, ligger i klass 88 och är något annat.",
  },
  {
    id: "q-rr-2",
    prompt: "Exempelboden har resultat före skatt 100 000 kr och skatt 20 600 kr. Vad är årets resultat?",
    choices: [
      { id: "a", text: "79 400 kr." },
      { id: "b", text: "100 000 kr. Skatten bokförs bara i balansräkningen." },
      { id: "c", text: "120 600 kr." },
      { id: "d", text: "20 600 kr." },
    ],
    correctId: "a",
    explanation: "Årets resultat är efter skatt. 100 000 minus 20 600 är 79 400. Skulden 20 600 kr ligger kvar på 2512 tills den betalas.",
  },
  {
    id: "q-rr-3",
    prompt: "En balansräkning stämmer när vilket villkor är uppfyllt?",
    choices: [
      { id: "a", text: "Tillgångarna är lika med eget kapital plus skulder." },
      { id: "b", text: "Intäkterna är lika med kostnaderna." },
      { id: "c", text: "1930 är lika med 2099." },
      { id: "d", text: "Momsen är noll." },
    ],
    correctId: "a",
    explanation:
      "Det är balansräkningens ekvation. Resultaträkningen kan visa vinst utan att tillgångarna är lika med intäkterna. Årets resultat ingår i eget kapital.",
  },
  {
    id: "q-rr-4",
    prompt: "Varför bokför övningen bolagsskatt i ett aktiebolag och inte i bostadsrättsföreningen?",
    choices: [
      { id: "a", text: "Aktiebolagets skatt är 20,6 procent av den beskattningsbara inkomsten. En förening som är privatbostadsföretag är inskränkt skattskyldig, och den bedömningen är en egen fråga." },
      { id: "b", text: "Bostadsrättsföreningar betalar alltid 20,6 procent på årsavgifterna." },
      { id: "c", text: "Aktiebolag betalar ingen skatt." },
      { id: "d", text: "2512 får bara användas av föreningar." },
    ],
    correctId: "a",
    explanation:
      "Skatteverket anger 20,6 procent för juridiska personer. Privatbostadsföretag, i dagligt tal ofta en äkta förening, beskattas inte på samma sätt. K3 kräver att förvaltningsberättelsen anger om föreningen är privatbostadsföretag.",
  },
  {
    id: "q-kassa-1",
    prompt: "Vilka delar har en kassaflödesanalys i grova drag?",
    choices: [
      { id: "a", text: "Löpande verksamhet, investeringar och finansiering. Summan är förändringen av likvida medel." },
      { id: "b", text: "Bara resultaträkningen, kopierad rad för rad." },
      { id: "c", text: "Bara årets resultat." },
      { id: "d", text: "Momsdeklarationens rutor." },
    ],
    correctId: "a",
    explanation:
      "De tre delarna skiljer drift från köp av tillgångar och från lån och amortering. Ett större företag och en bostadsrättsförening ska ha analysen i årsredovisningen, enligt 2 kap. 1 § årsredovisningslagen. Ett litet bolag på K2 har inte alltid det kravet.",
  },
  {
    id: "q-kassa-2",
    prompt: "Årets resultat är 50 000 kr, avskrivningar 12 000 kr, kundfordringar ökar med 8 000 kr och leverantörsskulder ökar med 3 000 kr. Skatten är redan betald. Vad blir kassaflödet från den löpande verksamheten i exemplet?",
    choices: [
      { id: "a", text: "57 000 kr. 50 000 + 12 000 − 8 000 + 3 000." },
      { id: "b", text: "50 000 kr. Avskrivningen är redan betald." },
      { id: "c", text: "73 000 kr. Alla poster läggs till." },
      { id: "d", text: "27 000 kr. Avskrivningen dras av en gång till." },
    ],
    correctId: "a",
    explanation:
      "Avskrivningen har minskat resultatet men inte kassan, så den läggs till. Ökade fordringar har inte kommit in. Ökade skulder är kostnader som inte betalats ännu.",
  },
  {
    id: "q-kassa-3",
    prompt: "Kassalikviditet i analysmåttet här är (omsättningstillgångar minus lager) delat med kortfristiga skulder. Omsättningstillgångar 80 000, lager 20 000, kortfristiga skulder 30 000. Vad blir talet?",
    choices: [
      { id: "a", text: "2,0." },
      { id: "b", text: "0,5." },
      { id: "c", text: "4,0." },
      { id: "d", text: "60 000 kr, alltså ett belopp och inte en kvot." },
    ],
    correctId: "a",
    explanation:
      "(80 000 − 20 000) / 30 000 = 2. Tar du med lagret i täljaren räknar du en annan kvot, ofta kallad balanslikviditet. Säg vilket mått du använder.",
  },
  {
    id: "q-kassa-4",
    prompt: "Soliditet i det här analysmåttet är eget kapital delat med totalt kapital. Eget kapital 120 000 kr och totalt kapital 200 000 kr. Vad blir soliditeten?",
    choices: [
      { id: "a", text: "60 procent." },
      { id: "b", text: "120 procent." },
      { id: "c", text: "40 procent." },
      { id: "d", text: "200 000 kr." },
    ],
    correctId: "a",
    explanation: "120 000 / 200 000 = 0,60. Det är ett analysmått för vilket bolag som helst. Det ersätter inte de nyckeltal årsredovisningslagen räknar upp för en bostadsrättsförening.",
  },
  {
    id: "q-brf-1",
    prompt: "Hur redovisas reservering till fond för yttre underhåll enligt K3 kapitel 38?",
    choices: [
      { id: "a", text: "Som en omföring från fritt till bundet eget kapital, när behörigt organ har beslutat. Inte som en kostnad som ersätter avskrivning." },
      { id: "b", text: "Alltid som debet 5170 och kredit 2440." },
      { id: "c", text: "Som en skuld på 2892, samma konto som den inre fonden." },
      { id: "d", text: "På 2087, bunden överkursfond." },
    ],
    correctId: "a",
    explanation:
      "2088 Fond för yttre underhåll är bundet eget kapital. 2892 är den inre fonden och är en skuld till medlemmen. 2087 är inte underhållsfonden. Storleken styrs av stadgarna, inte av ett tal i BAS.",
  },
  {
    id: "q-brf-2",
    prompt: "Årsavgifter 800 000 kr, yta upplåten med bostadsrätt 1 000 kvm, räntebärande skulder 8 000 000 kr. Vad är räntekänsligheten enligt K3?",
    choices: [
      { id: "a", text: "8. Skulderna delade med årsavgifterna. Talet beskriver hur många procent avgifterna kan behöva höjas om räntan stiger med en procentenhet." },
      { id: "b", text: "800 kr per kvm. Det är årsavgiften per kvm, inte räntekänsligheten." },
      { id: "c", text: "10 procent, eftersom skulden delas med ytan." },
      { id: "d", text: "Räntekänslighet finns inte för bostadsrättsföreningar." },
    ],
    correctId: "a",
    explanation:
      "K3: räntebärande skulder på balansdagen divideras med intäkter från årsavgifter. 8 000 000 / 800 000 = 8. Årsavgift per kvm är 800 kr och är ett annat nyckeltal.",
  },
  {
    id: "q-brf-3",
    prompt: "Vad ska läggas till årets resultat när sparande per kvadratmeter räknas, enligt K3?",
    choices: [
      { id: "a", text: "Årets avskrivningar, årets utrangeringar och årets kostnad för planerat underhåll. Väsentliga poster utanför den normala verksamheten justeras också." },
      { id: "b", text: "Bara kassan på 1930." },
      { id: "c", text: "Medlemmarnas insatser." },
      { id: "d", text: "Hela omsättningen, utan avdrag." },
    ],
    correctId: "a",
    explanation:
      "Justerat resultat delas sedan med ytan för bostadsrätt och hyresrätt tillsammans. Årsavgift per kvadratmeter använder däremot bara yta upplåten med bostadsrätt.",
  },
  {
    id: "q-brf-4",
    prompt: "Vilken kontroll är en vanlig attest, och vad är den inte?",
    choices: [
      { id: "a", text: "Att två personer godkänner en betalning enligt bolagets eller föreningens instruktion. Det är inte ett krav med ett visst belopp i bokföringslagen. Lagen kräver att händelsen går att följa och att verifikationen har sina uppgifter." },
      { id: "b", text: "Att revisorn bokför fakturan." },
      { id: "c", text: "Att 3740 öres- och kronutjämning används för en differens på 10 000 kr." },
      { id: "d", text: "Att samma person både lägger in fakturan och betalar den ensam, för att det går fortare." },
    ],
    correctId: "a",
    explanation:
      "Attestinstruktionen är bolagets eller föreningens egen kontroll. 3740 är till för öresavrundning, inte för att dölja en avstämningsdifferens. Den som kan både registrera och betala utan motkontroll är en svag kedja.",
  },
];

export const accountingMellanLessons: Lesson[] = [
  {
    id: "red-avskriv",
    trackId: "redovisning",
    level: "mellan",
    title: "Avskrivning och lager",
    minutes: 11,
    lede: "En tillgång förbrukas över tid. Ett lager räknas och jämförs med det som redan är kostnadsfört.",
    blocks: [
      {
        t: "p",
        text: "Exempelboden AB är ett påhittat aktiebolag som säljer varor. Det köper hyllor för 75 000 kr inklusive 25 procent moms. Netto 60 000 kr är anskaffningsvärdet och hamnar på 1220 Inventarier, verktyg och installationer. Momsen 15 000 kr hamnar på 2641 om bolaget har avdragsrätt. Hela 75 000 kr är en skuld på 2440 tills fakturan betalas. Ett tjänstebolag skriver av datorer och inredning på samma sätt. Ett tillverkande bolag gör det med maskiner. En bostadsrättsförening är inte mallen här.",
      },
      { t: "h", text: "Planenlig avskrivning" },
      {
        t: "p",
        text: "Linjär avskrivning fördelar anskaffningsvärdet med lika belopp per år under nyttjandeperioden. Fem år ger 12 000 kr om året. Debet 7832 Avskrivningar på inventarier, verktyg och installationer. Kredit 1229 Ackumulerade avskrivningar på inventarier, verktyg och installationer. 1220 står kvar. Efter år ett är det bokförda värdet 48 000 kr.",
      },
      {
        t: "p",
        text: "Bolaget i exemplet tillämpar K2. K2 tillåter att nyttjandeperioden för maskiner, inventarier och immateriella anläggningstillgångar bestäms till fem år. Det är en förenkling i det regelverket, inte en naturlag. Ett tillverkande bolag som tillämpar K3 bedömer nyttjandeperioden per tillgång. En bostadsrättsförening tillämpar K3 för räkenskapsår som börjar efter den 31 december 2025 och använder inte den schablonen som sin regel. Byggnaden delas i komponenter. Det kommer i den avancerade lektionen.",
      },
      { t: "h", text: "Lager" },
      {
        t: "p",
        text: "Handelsvaror bokförs ofta som inköp på 4010 under året. Vid bokslutet räknas lagret. Exempelboden hade 40 000 kr vid årets början och 55 000 kr vid inventeringen. Ökningen är 15 000 kr. Debet 1460 Lager av handelsvaror. Kredit 4960 Förändring av lager av handelsvaror. Krediten minskar årets kostnad, eftersom varorna finns kvar.",
      },
      {
        t: "table",
        caption: "Så läser du kostnaderna för varorna. Beloppen är påhittade.",
        headers: ["Post", "Belopp", "Effekt på resultatet"],
        rows: [
          ["Inköp på 4010, redan bokförda", "90 000", "Kostnad"],
          ["Lagerökning via 4960", "15 000", "Minskar kostnaden"],
          ["Varukostnad i exemplet", "75 000", "Inköp minus lagerökning"],
        ],
      },
      {
        t: "p",
        text: "Lägsta värdets princip säger att lagret tas upp till det lägsta av anskaffningsvärdet och nettoförsäljningsvärdet. Övningen bokför bara att antalet kronor i lagret har ändrats. Den sätter inget försäljningspris. Exempelboden är ett handelsföretag och har handelsvaror på 1460. Ett tillverkande bolag delar lagret i råvaror, produkter i arbete och färdiga varor, med förändringskonton i klass 49. Ett tjänstebolag har ofta inget lager alls. En vanlig bostadsrättsförening har sällan ett varulager. LIFO, som US GAAP tillåter, används inte i K2 eller K3.",
      },
      {
        t: "note",
        text: "Minskar lagret blir verifikationen den omvända: debet 4960 och kredit 1460. Skriv inte lagerförändringen mot banken. Inköpet är redan bokfört.",
      },
    ],
    journalIds: ["j-kop-inv", "j-avskriv", "j-lager"],
    questionIds: ["q-avsk-1", "q-avsk-2", "q-avsk-3", "q-avsk-4"],
  },
  {
    id: "red-momsdekl",
    trackId: "redovisning",
    level: "mellan",
    title: "Momsdeklarationen",
    minutes: 8,
    lede: "Deklarationen är en avstämning mellan momskontona och det som ska betalas eller fås tillbaka.",
    blocks: [
      {
        t: "p",
        text: "Under perioden har utgående moms bokförts i kredit och ingående moms i debet. Vid deklarationen samlas skillnaden på 2650 Redovisningskonto för moms. I exemplet är 2611 kredit 25 000 kr och 2641 debet 10 000 kr. Omföringen debiterar 2611 med 25 000, krediterar 2641 med 10 000 och krediterar 2650 med 15 000. Kvar på 2650 är 15 000 kr att betala.",
      },
      {
        t: "table",
        caption: "BAS 2026, utgående moms och en vanlig intäktsrad. Ingående moms är 2641 oavsett vilken sats försäljningen hade.",
        headers: ["Sats", "Utgående moms", "Intäkt i BAS"],
        rows: [
          ["25 %", "2611", "3001 Försäljning inom Sverige, 25 % moms"],
          ["12 %", "2621", "3002 Försäljning inom Sverige, 12 % moms"],
          ["6 %", "2631", "3003 Försäljning inom Sverige, 6 % moms"],
          ["Undantagen eller momsfri", "ingen utgående moms", "3004 är momsfri försäljning. Undantagen verksamhet ger normalt inte avdrag för ingående moms."],
        ],
      },
      {
        t: "p",
        text: "Från den 1 april 2026 är momsen på livsmedel 6 procent. Restaurang- och cateringtjänster är kvar på 12 procent. Hämtmat utan tillräckliga stödtjänster, till exempel servering och dukning, är livsmedel. Mat som äts på plats med de tjänsterna är en restaurangtjänst. Skatteverket beskriver gränsen. Läs den igen om du bokför ett senare år. Satsen har varit föremål för beslut som kan vara tidsbegränsade.",
      },
      {
        t: "p",
        text: "Hur ofta momsen deklareras, månad, kvartal eller år, beror på den skattepliktiga omsättningen och på vad Skatteverket har beslutat för den som är registrerad. Trösklarna ändras. Övningen lär ut omföringen, inte vilken ruta i blanketten som gäller just i år. Betalningen bokförs ofta via 1630 Avräkning för skatter och avgifter, skattekontot: först 2650 mot 1630, sedan 1630 mot 1930 när pengarna lämnar företagskontot. Blanda inte ihop de stegen med omföringen.",
      },
      {
        t: "note",
        text: "Stäm 2611, 2621, 2631 och 2641 mot deklarationen innan du nollställer dem. En differens som du lägger på 3740 Öres- och kronutjämning är inte en avstämning.",
      },
    ],
    journalIds: ["j-moms-omfor"],
    questionIds: ["q-momdek-1", "q-momdek-2", "q-momdek-3"],
  },
];

export const accountingAdvancedLessons: Lesson[] = [
  {
    id: "red-rapport",
    trackId: "redovisning",
    level: "avancerad",
    title: "Resultaträkning och balansräkning",
    minutes: 10,
    lede: "Resultatet är årets förändring. Balansräkningen är läget den sista dagen. De ska hänga ihop.",
    blocks: [
      {
        t: "p",
        text: "En kostnadsslagsindelad resultaträkning, den form mindre företag och de flesta föreningar använder, börjar med rörelsens intäkter. Sedan kommer kostnader av olika slag, inklusive avskrivningar. Skillnaden är rörelseresultat. Finansiella poster, till exempel ränta, kommer under. I ett aktiebolag kan bokslutsdispositioner komma därefter, till exempel förändring av periodiseringsfond på 8810. Skatt kommer sist bland resultatraderna. Årets resultat förs till 2099.",
      },
      {
        t: "p",
        text: "Exempelboden AB, fortfarande påhittat, har 100 000 kr i resultat före skatt. Statlig inkomstskatt för juridiska personer är 20,6 procent. Den beskattningsbara inkomsten avrundas nedåt till helt tiotal kronor innan skatten räknas. 100 000 är redan ett sådant belopp. Skatten är 20 600 kr. Debet 8910 Skatt som belastar årets resultat. Kredit 2512 Beräknad inkomstskatt. Årets resultat blir 79 400 kr.",
      },
      {
        t: "table",
        caption: "Förenklad balansräkning för samma påhittade bolag, så att sidorna går ihop. Inte ett fullständigt bokslut.",
        headers: ["Tillgångar", "Kr", "Eget kapital och skulder", "Kr"],
        rows: [
          ["1220 Inventarier", "60 000", "2081 Aktiekapital", "50 000"],
          ["1229 Ackumulerade avskrivningar", "−12 000", "2091 Balanserad vinst", "20 000"],
          ["1460 Lager", "30 000", "2099 Årets resultat", "79 400"],
          ["1510 Kundfordringar", "25 000", "2440 Leverantörsskulder", "15 000"],
          ["1930 Företagskonto", "86 000", "2512 Beräknad inkomstskatt", "20 600"],
          ["", "", "2650 Moms", "4 000"],
          ["Summa tillgångar", "189 000", "Summa eget kapital och skulder", "189 000"],
        ],
      },
      {
        t: "p",
        text: "Tillgångarna är 189 000 kr. Eget kapital och skulder är också 189 000 kr. Årets resultat i balansräkningen är samma tal som sista raden i resultaträkningen. Stämmer det inte har någon post hamnat på fel sida, eller så saknas en rad. Kontrollen är ekvationen, inte att summan ser jämn ut.",
      },
      {
        t: "p",
        text: "En bostadsrättsförening har samma två rapporter, men eget kapital ser annorlunda ut. Medlemsinsatser ligger på 2083. Fond för yttre underhåll ligger på 2088. Föreningen har inte aktiekapital på 2081. Och skatten i tabellen hör till aktiebolaget. En förening som är privatbostadsföretag enligt inkomstskattelagen är inskränkt skattskyldig. K3 kapitel 38 kräver att förvaltningsberättelsen säger om föreningen är det eller inte. Övningen avgör inte det.",
      },
      {
        t: "note",
        text: "Bokslutsdispositioner är inte föreningens sätt att bygga underhållsfond. Fonden är en omföring inom eget kapital. Den tas i nästa lektion om föreningen, efter kassaflödet.",
      },
    ],
    journalIds: ["j-skatt"],
    questionIds: ["q-rr-1", "q-rr-2", "q-rr-3", "q-rr-4"],
  },
  {
    id: "red-kassa",
    trackId: "redovisning",
    level: "avancerad",
    title: "Kassaflöde och nyckeltal",
    minutes: 9,
    lede: "Resultatet kan vara plus medan kassan minskar. Nyckeltalet säger vilket tal du delar med vilket.",
    blocks: [
      {
        t: "p",
        text: "En kassaflödesanalys visar in- och utbetalningar. Den delas i löpande verksamhet, investeringar och finansiering. Förändringen av de tre ska stämma med förändringen av likvida medel. Årsredovisningslagen 2 kap. 1 § säger att årsredovisningen för ett större företag eller en bostadsrättsförening ska innehålla en kassaflödesanalys. En förening kommer alltså inte undan den bara för att den är liten. Hur raderna ställs upp styrs av K3. Indirekt metod utgår från resultatet och justerar poster som inte är kassa.",
      },
      {
        t: "table",
        caption: "Påhittat räkneexempel. Skatten antas redan betald, så den har ingen egen rad.",
        headers: ["Post", "Kr", "Varför"],
        rows: [
          ["Årets resultat", "50 000", "Start"],
          ["Avskrivningar", "+12 000", "Har minskat resultatet, inte kassan"],
          ["Ökning av kundfordringar", "−8 000", "Intäkten har inte kommit in"],
          ["Ökning av leverantörsskulder", "+3 000", "Kostnaden är inte betald"],
          ["Kassaflöde från löpande verksamhet", "57 000", "50 000 + 12 000 − 8 000 + 3 000"],
          ["Köp av inventarier", "−60 000", "Investering"],
          ["Amortering", "−20 000", "Finansiering"],
          ["Förändring av likvida medel", "−23 000", "57 000 − 60 000 − 20 000"],
        ],
      },
      {
        t: "p",
        text: "Föreningen kan redovisa sin andel av medel på ett klientmedelskonto hos den ekonomiska förvaltaren som likvida medel. Det står i K3. Det betyder inte att förvaltarens hela konto är föreningens kassa. Bara andelen.",
      },
      { t: "h", text: "Två analysmått, och sedan föreningens egna" },
      {
        t: "p",
        text: "Kassalikviditet i den här lektionen är omsättningstillgångar minus lager, delat med kortfristiga skulder. 80 000 minus 20 000, delat med 30 000, är 2,0. Tar du med lagret i täljaren är det ett annat mått. Soliditet är eget kapital delat med totalt kapital. 120 000 delat med 200 000 är 60 procent. Båda är analysmått. De ersätter inte nyckeltalen som årsredovisningslagen räknar upp för en bostadsrättsförening. De talen, årsavgift per kvadratmeter, skuldsättning, sparande, räntekänslighet och energikostnad, räknas i nästa lektion enligt K3 kapitel 38.",
      },
      {
        t: "note",
        text: "Skriv namnet på måttet bredvid talet. En kvot utan täljare och nämnare går inte att försvara när någon frågar vad som ingick.",
      },
    ],
    questionIds: ["q-kassa-1", "q-kassa-2", "q-kassa-3", "q-kassa-4"],
  },
  {
    id: "red-brf",
    trackId: "redovisning",
    level: "avancerad",
    title: "Bolag, K2/K3 och kontroll",
    minutes: 12,
    lede: "Ett onoterat aktiebolag väljer ofta K2 eller K3. Föreningens fond och nyckeltal är ett särskilt fall, inte mallen.",
    blocks: [
      {
        t: "p",
        text: "Ett mindre onoterat aktiebolag får ofta välja K2, BFNAR 2016:10, eller K3, BFNAR 2012:1. Ett större företag ska använda K3. Gränserna står i årsredovisningslagen och har höjts. En enskild firma under gränsen för förenklat årsbokslut använder K1, inte K2. För räkenskapsår som börjar efter den 31 december 2025 upprättar alla bostadsrättsföreningar årsredovisning enligt K3. K2 är inte ett val det året. Särskilda regler finns i kapitel 38. Vid första året enligt K3 upprättas en ingångsbalansräkning. Huvudregeln räknar om jämförelsetalen, och övergången ligger då vid det föregående årets början. En mindre förening kan välja att inte räkna om jämförelsetalen. Då är övergången i stället den första dagen på det år K3 börjar tillämpas. Bokföringsnämnden beskriver valet. Lär dig inte ett enda datum utantill utan att veta vilket val föreningen gjort.",
      },
      { t: "h", text: "Komponenter och fond" },
      {
        t: "p",
        text: "Byggnaden delas i betydande komponenter med väsentligt olika förbrukning, till exempel stomme, stammar, fasad, tak och hiss. Varje komponent skrivs av över sin nyttjandeperiod. Delar som föreningen inte har underhållsansvar för hör till stommen, om de inte redovisas som egna komponenter. Byter föreningen en komponent tas den nya utgiften upp som tillgång. Det som finns kvar av den gamla komponentens redovisade värde tas bort.",
      },
      {
        t: "p",
        text: "Fond för yttre underhåll är inte den avskrivningen. Stadgarna ska ange grunderna för avsättning till underhåll av huset. K3 säger att reserveringen redovisas som en omföring från fritt till bundet eget kapital när behörigt organ har beslutat och beslutet verkställs. I BAS 2026 är kontot 2088 Fond för yttre underhåll. Motkontot i övningen är 2091 Balanserad vinst eller förlust, alltså efter att året är avslutat. Ett år som ännu inte är stängt kan ligga på 2099. Följ föreningens kapitalposter. 2087 är bunden överkursfond, inte underhållsfonden.",
      },
      {
        t: "p",
        text: "Den inre fonden är något annat. 2892 Inre reparationsfond/underhållsfond är en skuld, eftersom medlemmen har en rätt mot föreningen. Blanda inte 2892 och 2088. Själva arbetet bokförs för sig: löpande reparation kan vara kostnad på 5170, medan utbyte av en komponent aktiveras. Fondomföringen varken skapar eller förbrukar de pengarna. Den talar om att en del av det fria kapitalet är bundet.",
      },
      { t: "h", text: "Nyckeltalen i förvaltningsberättelsen" },
      {
        t: "table",
        caption: "Förenklat ur ÅRL 6 kap. 3 a § och K3 kapitel 38. Yta och vad som ingår i årsavgiften har gränsfall. Följ vägledningen i det skarpa bokslutet.",
        headers: ["Nyckeltal", "Så räknas det", "Nämnare"],
        rows: [
          ["Årsavgift per kvm", "Årsavgifter enligt bostadsrättslagen", "Kvm upplåtna med bostadsrätt"],
          ["Skuldsättning per kvm", "Räntebärande skulder på balansdagen", "Kvm bostadsrätt och hyresrätt"],
          ["Sparande per kvm", "Justerat resultat", "Kvm bostadsrätt och hyresrätt"],
          ["Räntekänslighet", "Räntebärande skulder / årsavgifter", "Ingen yta. Talet är en kvot"],
          ["Energikostnad per kvm", "Värme, el och vatten", "Kvm bostadsrätt och hyresrätt"],
        ],
      },
      {
        t: "p",
        text: "Justerat resultat är årets resultat plus årets avskrivningar, utrangeringar och kostnadsfört planerat underhåll. Väsentliga intäkter och kostnader som inte hör till den normala verksamheten justeras bort respektive läggs till. Räntekänsligheten visar hur många procent årsavgifterna kan behöva höjas om räntan stiger med en procentenhet. Årsavgift kan inkludera individuell mätning av värme, el och vatten. Valbara tillval, till exempel ett abonnemang medlemmen kan välja bort, ingår inte. K3 kräver också skuldsättning per kvadratmeter upplåten med bostadsrätt, årsavgifternas andel av rörelseintäkterna, och att talen lämnas för året och de tre föregående åren.",
      },
      {
        t: "p",
        text: "Ett påhittat exempel: årsavgifter 800 000 kr, 1 000 kvadratmeter bostadsrätt, räntebärande skulder 8 000 000 kr. Årsavgift per kvadratmeter är 800 kr. Räntekänsligheten är 8. Lägg till hyresrättens yta innan du räknar skuldsättning per kvadratmeter. Använd inte 1 000 i nämnaren om föreningen också hyr ut lokaler.",
      },
      { t: "h", text: "Intern kontroll" },
      {
        t: "ul",
        items: [
          "Stäm 1930 mot kontoutdraget, 2440 mot leverantörsreskontran och 1510 mot kundreskontran.",
          "Stäm momskontona mot deklarationen innan de nollställs.",
          "Attest: bolagets eller föreningens instruktion säger vem som får godkänna en betalning och vid vilket belopp en andra person krävs. Bokföringslagen sätter inte det beloppet. Den kräver att affärshändelsen går att följa.",
          "Den som ensam både lägger in fakturor och betalar dem saknar motkontroll. Det är en svag rutin även om lagen inte använder ordet två attester.",
          "3740 Öres- och kronutjämning är till för små avrundningar, inte för en differens på tusentals kronor.",
        ],
      },
      {
        t: "note",
        text: "Texterna är en övning. Föreningens stadgar, K3 kapitel 35 och 38, och den som skriver under årsredovisningen avgör de poster som inte är entydiga. Kopiera inte Exempelbodens aktiebolagsbokslut in i föreningen.",
      },
    ],
    journalIds: ["j-fond", "j-komponent"],
    questionIds: ["q-brf-1", "q-brf-2", "q-brf-3", "q-brf-4"],
  },
];
