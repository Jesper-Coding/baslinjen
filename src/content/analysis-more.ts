import type { Lesson, Question } from "./types";

export const moreAnalysisQuestions: Question[] = [
  {
    id: "q-xl-1",
    prompt: "Vad är fördelen med XLOOKUP jämfört med en LETARAD som pekar på kolumnindex 4?",
    choices: [
      { id: "a", text: "Du anger returkolumnen som ett område. Infogar någon en kolumn mitt i området behöver du inte räkna om ett index." },
      { id: "b", text: "XLOOKUP kan bara leta åt vänster och LETARADN bara åt höger." },
      { id: "c", text: "XLOOKUP ändrar källraderna så att dubbletter försvinner." },
      { id: "d", text: "XLOOKUP behöver inget sökvärde." },
    ],
    correctId: "a",
    explanation: "LETARADN med ett fast kolumnnummer går sönder när någon infogar en kolumn. XLOOKUP tar sökområdet och returområdet var för sig.",
  },
  {
    id: "q-xl-2",
    prompt: "XLOOKUP hittar inte leverantören. Vad bör formeln göra?",
    choices: [
      { id: "a", text: "Returnera ett tydligt saknat värde, till exempel texten saknas, så att raden inte blir 0 kronor av misstag." },
      { id: "b", text: "Returnera 0, eftersom en saknad leverantör inte har någon skuld." },
      { id: "c", text: "Returnera hela omsättningen." },
      { id: "d", text: "Dölja raden utan att någon ser att nyckeln saknades." },
    ],
    correctId: "a",
    explanation: "Argumentet om värdet inte hittas finns för att du ska se hålet. 0 går inte att skilja från en leverantör som faktiskt har beloppet 0.",
  },
  {
    id: "q-xl-3",
    prompt: "Du slår upp föreningens namn från id i en tabell där samma id ligger två gånger med olika namn. Vad händer?",
    choices: [
      { id: "a", text: "XLOOKUP träffar den första träffen. Den säger inte att nyckeln är dubblerad." },
      { id: "b", text: "XLOOKUP summerar båda namnen." },
      { id: "c", text: "Formeln vägrar att räkna om nyckeln inte är unik." },
      { id: "d", text: "Båda raderna skrivs över med samma namn." },
    ],
    correctId: "a",
    explanation: "Uppslaget är inte en kvalitetskontroll. Dubbletter i nyckeln måste du leta efter för sig, till exempel med en pivottabell på antal.",
  },
  {
    id: "q-dyn-1",
    prompt: "Vad betyder det att en dynamisk matris spiller?",
    choices: [
      { id: "a", text: "Resultatet fyller flera celler från formelns cell och nedåt eller åt sidan. De cellerna får inte vara upptagna." },
      { id: "b", text: "Formeln skriver över källfilen." },
      { id: "c", text: "Varje cell måste innehålla en egen kopia av formeln." },
      { id: "d", text: "Spillet är ett fel som betyder att datan är felaktig." },
    ],
    correctId: "a",
    explanation: "FILTER, UNIQUE och SORT kan lämna fler än ett värde. #SPILL! betyder att något redan ligger i vägen, inte att föreningen saknar fakturor.",
  },
  {
    id: "q-dyn-2",
    prompt: "Du vill ha en unik lista över leverantörer som har status obetald. Vilken idé stämmer?",
    choices: [
      { id: "a", text: "FILTER på status, och UNIQUE på det resultatet." },
      { id: "b", text: "UNIQUE på alla leverantörer, utan filter. Obetalda och betalda blir samma lista." },
      { id: "c", text: "SUMMA på leverantörens namn." },
      { id: "d", text: "Sortera källan fallande så försvinner dubbletterna." },
    ],
    correctId: "a",
    explanation: "UNIQUE tar bort dubbletter i det område du ger den. Utan FILTER först är även betalda leverantörer med.",
  },
  {
    id: "q-dyn-3",
    prompt: "Varför ska den dynamiska formeln peka på en tabell och inte på ett fast område A2:A18?",
    choices: [
      { id: "a", text: "En tabell växer när nästa månads rader klistras in. Ett fast område stannar på de rader du skrev." },
      { id: "b", text: "Tabeller kan inte filtreras." },
      { id: "c", text: "Ett fast område uppdateras alltid till sista raden i bladet." },
      { id: "d", text: "FILTER fungerar bara på tal, inte på tabeller." },
    ],
    correctId: "a",
    explanation: "Samma vana som i pivottabellen: gör källan till en tabell. Annars ser april rätt ut och maj saknas utan felmeddelande.",
  },
  {
    id: "q-pq-1",
    prompt: "Vad är ett steg i Power Query?",
    choices: [
      { id: "a", text: "Ett sparat moment i receptet: filtrera, byt typ, slå ihop. Källfilen ändras inte av steget." },
      { id: "b", text: "En formel som skrivs i varje cell i källan." },
      { id: "c", text: "En pivottabell." },
      { id: "d", text: "Ett lösenord till ekonomisystemet." },
    ],
    correctId: "a",
    explanation: "Frågan kan uppdateras. Stegen körs igen mot källan. Därför ska du inte rätta belopp genom att skriva över celler i källfilen om frågan är vägen vidare.",
  },
  {
    id: "q-pq-2",
    prompt: "Datum har importerats som text. Varför spelar det roll?",
    choices: [
      { id: "a", text: "Sortering, filter på månad och relationer till en datumtabell kräver datum, inte text som ser ut som datum." },
      { id: "b", text: "Text tar mindre plats och är alltid rätt typ för en faktura." },
      { id: "c", text: "Power Query kan inte ändra typ." },
      { id: "d", text: "Text sorteras alltid i kalenderordning." },
    ],
    correctId: "a",
    explanation: "2026-03-05 som text kan sortera rätt av en slump om formatet är ÅÅÅÅ-MM-DD. 05/03/2026 som text gör det inte. Sätt typen datum i steget.",
  },
  {
    id: "q-pq-3",
    prompt: "En sammanslagning i Power Query mellan faktura och förening ger fler rader än det finns fakturor. Vad ska du misstänka?",
    choices: [
      { id: "a", text: "Nyckeln i föreningstabellen är inte unik, så varje faktura träffar flera föreningsrader." },
      { id: "b", text: "Sammanslagning tar alltid bort rader." },
      { id: "c", text: "Fakturor utan förening dubbleras automatiskt." },
      { id: "d", text: "Det är så SUM ska se ut." },
    ],
    correctId: "a",
    explanation: "Samma fälla som en JOIN i SQL. Räkna raderna före och efter. En förening ska ha ett id. Två rader med samma id fördubblar beloppen.",
  },
  {
    id: "q-mk-1",
    prompt: "När ska obetalt belopp vara ett mått och inte en beräknad kolumn?",
    choices: [
      { id: "a", text: "När talet ska ändras med rapportens filter, till exempel en förening eller en månad." },
      { id: "b", text: "När talet ska lagras en gång per fakturarad och aldrig påverkas av filter." },
      { id: "c", text: "Alltid. Beräknade kolumner kan inte summeras." },
      { id: "d", text: "Aldrig. Mått skrivs bara i Excel-celler." },
    ],
    correctId: "a",
    explanation: "Ett mått räknas i den filterkontext visualiseringen har. En beräknad kolumn räknas per rad och ligger kvar. Summan av en sådan kolumn kan sedan filtreras, men villkoret obetald inuti formeln hör hemma i måttet om det ska gå att växla.",
  },
  {
    id: "q-mk-2",
    prompt: "En beräknad kolumn för moms tar 25 procent av beloppet på varje rad. Fakturan har moms_procent 0. Vad är fel med kolumnen?",
    choices: [
      { id: "a", text: "Den antar en sats. Raden med 0 procent får ändå en fjärdedel i moms om formeln inte läser satsen." },
      { id: "b", text: "Beräknade kolumner kan inte multiplicera." },
      { id: "c", text: "0 procent betyder alltid 25 procent i Power BI." },
      { id: "d", text: "Kolumnen uppdateras inte när modellen uppdateras." },
    ],
    correctId: "a",
    explanation: "I övningsdatabasen har vissa fakturor moms_procent 0. En fast 25-procentskolumn ljuger på de raderna. Läs satsen, eller räkna moms bara där den finns.",
  },
  {
    id: "q-mk-3",
    prompt: "Sidan är filtrerad på status obetald. Ett mått delar obetalt med summan av belopp utan att lyfta filtret. Vad visar andelen?",
    choices: [
      { id: "a", text: "100 procent av det som redan är filtrerat, inte andelen obetalt av hela beståndet." },
      { id: "b", text: "Alltid andelen av alla fakturor, oavsett filter." },
      { id: "c", text: "Antalet föreningar." },
      { id: "d", text: "0, eftersom filtret tar bort nämnaren." },
    ],
    correctId: "a",
    explanation: "Både täljare och nämnare ser filtret. Ska nämnaren vara alla fakturor måste måttet ta bort statusfiltret där, med flit, och namnet måste säga det.",
  },
  {
    id: "q-star-1",
    prompt: "Vad är kornet, grain, i en faktatabell?",
    choices: [
      { id: "a", text: "Vad en rad betyder. En rad per faktura är ett annat korn än en rad per förening och månad." },
      { id: "b", text: "Antalet kolumner i dimensionen." },
      { id: "c", text: "Filtret användaren har satt." },
      { id: "d", text: "Namnet på måttet." },
    ],
    correctId: "a",
    explanation: "Blandar du kornen, till exempel månadens budget på samma rad som en enstaka faktura, går summorna inte att läsa. Håll ett korn per faktatabell.",
  },
  {
    id: "q-star-2",
    prompt: "Vilken relation stämmer mellan förening och faktura?",
    choices: [
      { id: "a", text: "En förening har många fakturor. Filtret går från förening till faktura. Föreningens id ska vara unikt." },
      { id: "b", text: "Många föreningar per faktura, och filtret går åt båda håll utan att du har bestämt det." },
      { id: "c", text: "Ingen relation. Namnet kopieras in på varje fakturarad i stället." },
      { id: "d", text: "Faktura är dimension och förening är fakta, eftersom föreningen är viktigare." },
    ],
    correctId: "a",
    explanation: "Det är samma en-till-många som JOIN. Dubbla föreningsrader med samma id fördubblar fakturorna. Kopiera inte orten in på varje faktura om den kan slås upp.",
  },
  {
    id: "q-star-3",
    prompt: "Varför en egen datumtabell i stället för att använda fakturans datumkolumn som enda kalender?",
    choices: [
      { id: "a", text: "En sammanhängande kalender täcker dagar utan fakturor. Tidsfunktioner och jämförelser mellan fakta behöver den." },
      { id: "b", text: "Fakturadatum får inte finnas i modellen." },
      { id: "c", text: "En datumtabell ersätter behovet att filtrera år." },
      { id: "d", text: "Kalendern gör att dubbletter i faktura försvinner." },
    ],
    correctId: "a",
    explanation: "Mars utan fakturor finns inte i fakturatabellen. En datumtabell har dagen ändå. Märk den som datumtabell om verktyget ber om det, och håll en rad per dag.",
  },
  {
    id: "q-dax-1",
    prompt: "Vad ändrar CALCULATE?",
    choices: [
      { id: "a", text: "Filterkontexten för måttet du räknar. Du kan lägga till ett filter, till exempel status obetald." },
      { id: "b", text: "Källfilen på disk." },
      { id: "c", text: "Datatyperna i Power Query." },
      { id: "d", text: "Ingenting. Det är ett annat namn på SUM." },
    ],
    correctId: "a",
    explanation: "SUM lägger ihop kolumnen i den kontext som redan finns. CALCULATE räknar om måttet med en annan kontext. Obetalt är ett sådant mått.",
  },
  {
    id: "q-dax-2",
    prompt: "SAMEPERIODLASTYEAR ger fel eller tomt. Vad ska du kontrollera först?",
    choices: [
      { id: "a", text: "Att det finns en sammanhängande datumtabell, märkt som datum, och att föregående år faktiskt finns i den." },
      { id: "b", text: "Att måttet är en beräknad kolumn." },
      { id: "c", text: "Att alla belopp är text." },
      { id: "d", text: "Att rapporten inte har någon rubrik." },
    ],
    correctId: "a",
    explanation: "Tidsintelligens förutsätter en kalender utan hål, med en rad per dag, kopplad till faktat. Saknas förra året finns inget att jämföra med. Funktionen hittar inte på historik.",
  },
  {
    id: "q-dax-3",
    prompt: "ALL(faktura[status]) i ett mått. Vad gör det med statusfiltret?",
    choices: [
      { id: "a", text: "Tar bort filtret på den kolumnen i just den beräkningen, så att nämnaren kan vara alla statusar." },
      { id: "b", text: "Tar bort alla rader ur tabellen permanent." },
      { id: "c", text: "Gör om måttet till en kolumn." },
      { id: "d", text: "Lägger till filtret obetald." },
    ],
    correctId: "a",
    explanation: "ALL är ett sätt att se bortom ett filter, med flit. Använd det när andelen ska ha en annan nämnare än sidan. Döp måttet så att det syns.",
  },
  {
    id: "q-rap-1",
    prompt: "Vad ska en sida i rapporten kunna besvaras med?",
    choices: [
      { id: "a", text: "En fråga, till exempel hur mycket som är obetalt per förening just nu, med källa och datum för utdraget." },
      { id: "b", text: "Så många diagram som får plats, utan rubrik." },
      { id: "c", text: "Bara färger, inga tal." },
      { id: "d", text: "Lösenord till banken i samma visuella objekt som beloppet." },
    ],
    correctId: "a",
    explanation: "Den som öppnar sidan ska veta vad talet är och var det kommer ifrån. Fler diagram gör inte en oklar fråga tydlig.",
  },
  {
    id: "q-rap-2",
    prompt: "Ett cirkeldiagram med tolv leverantörer. Vad är problemet?",
    choices: [
      { id: "a", text: "Andelarna blir svåra att jämföra. En sorterad stapel visar samma sak tydligare." },
      { id: "b", text: "Cirkeldiagram kan inte visa andelar." },
      { id: "c", text: "Staplar fungerar bara för ett värde." },
      { id: "d", text: "Tolv är för få kategorier för en tabell." },
    ],
    correctId: "a",
    explanation: "Använd cirkel när det är få delar och andelen är själva frågan. Annars en tabell eller en sorterad stapel. Lita inte på färg ensam. Skillnaden ska synas även utan färg.",
  },
  {
    id: "q-rap-3",
    prompt: "Obetalt i övningsdatan är 95 500 kr när inget annat filter ligger på. Rapporten visar 52 800 kr. Vad är första kontrollen?",
    choices: [
      { id: "a", text: "Vilket filter som är aktivt. 52 800 kr är de obetalda fakturorna i Brf Fiktivhöjden, inte hela beståndet." },
      { id: "b", text: "Att byta färg på diagrammet tills talet blir 95 500." },
      { id: "c", text: "Att radera fakturorna som saknas så att talen möts." },
      { id: "d", text: "Att 95 500 kr inte kan stämma eftersom det är ett ojämnt tal." },
    ],
    correctId: "a",
    explanation: "Ett filter är en del av svaret. Skriv det i rubriken. 52 800 kr är rätt för en förening och fel om rubriken säger alla föreningar.",
  },
  {
    id: "q-rls-1",
    prompt: "Vad gör radnivåsäkerhet, row-level security, i en modell?",
    choices: [
      { id: "a", text: "Begränsar vilka rader en roll ser, till exempel en förening. Det är en filterregel i modellen, inte en kryptering av filen." },
      { id: "b", text: "Gömmer kolumner genom att göra texten vit." },
      { id: "c", text: "Hindrar att någon exporterar data, oavsett roll." },
      { id: "d", text: "Ersätter föreningens beslut om vilka personuppgifter som får finnas i modellen." },
    ],
    correctId: "a",
    explanation: "Rollen filtrerar rader när rapporten läses i tjänsten med den rollen. Den som har filen, eller en export, kan ha en annan väg. Säkerheten är regeln plus var filen bor.",
  },
  {
    id: "q-rls-2",
    prompt: "Rollen är satt på föreningstabellen. Varför räcker det ofta för fakturorna?",
    choices: [
      { id: "a", text: "Filtret går från dimensionen till faktat längs relationen, om riktningen är den vanliga en-till-många." },
      { id: "b", text: "Fakturor filtreras aldrig av en relation." },
      { id: "c", text: "Rollen måste skrivas en gång per fakturarad." },
      { id: "d", text: "Dimensioner kan inte ha roller." },
    ],
    correctId: "a",
    explanation: "Samma riktning som i stjärnan. Ett filter på förening begränsar fakturorna. En dubbelriktad relation kan läcka filter åt andra hållet. Sätt den bara när du vet varför.",
  },
  {
    id: "q-rls-3",
    prompt: "Du testar rollen och ser fortfarande alla fyra föreningar. Vad är en trolig orsak?",
    choices: [
      { id: "a", text: "Du läser rapporten som den som äger modellen, eller utan att rollen är aktiverad i testet." },
      { id: "b", text: "Roller fungerar bara på text, och föreningens id är ett tal." },
      { id: "c", text: "95 500 kr är för litet för att filtreras." },
      { id: "d", text: "En roll kan inte dölja rader, bara kolumner." },
    ],
    correctId: "a",
    explanation: "Testa som rollen, inte som utvecklare. Ser du alla föreningar är regeln inte aktiv. Det är ett test, på samma sätt som ett mått testas mot 95 500 kr utan filter.",
  },
];

export const moreAnalysisLessons: Lesson[] = [
  {
    id: "an-xlookup",
    trackId: "analys",
    level: "mellan",
    title: "XLOOKUP i stället för ett kolumnnummer",
    minutes: 7,
    lede: "Slå upp namnet från id. Säg vad som ska hända när id saknas.",
    blocks: [
      {
        t: "p",
        text: "En fakturalista har forening_id. Namnet ligger i en annan tabell. XLOOKUP tar sökvärdet, sökområdet och returområdet var för sig. Du behöver inte räkna att namnet ligger tre kolumner till höger. Infogar någon en kolumn i föreningstabellen pekar formeln fortfarande på namnkolumnen.",
      },
      {
        t: "code",
        text: "=XLOOKUP(A2; Forening[id]; Forening[namn]; \"saknas\")",
      },
      {
        t: "p",
        text: "Fjärde argumentet är vad som visas när id inte finns. Skriv saknas, inte 0. En nolla ser ut som ett belopp. Standard är exakt träff. Det är vad du vill när id är ett heltal. En ungefärlig träff hör hemma i en tariff, inte i ett förenings-id.",
      },
      {
        t: "p",
        text: "XLOOKUP hittar första träffen. Ligger Brf Exempellunden två gånger med samma id får du ett av namnen och ingen varning. Kontrollera att id är unikt innan du litar på uppslaget. Det är samma krav som en dimension i modellen.",
      },
      {
        t: "note",
        text: "LETARADN fungerar fortfarande. Svagheten är kolumnindexet och att den i den gamla formen bara letar åt höger. Nya ark börjar med XLOOKUP. Formlerna här är skrivna med semikolon, som i svensk Excel.",
      },
    ],
    questionIds: ["q-xl-1", "q-xl-2", "q-xl-3"],
  },
  {
    id: "an-dynamisk",
    trackId: "analys",
    level: "mellan",
    title: "Dynamiska matriser",
    minutes: 7,
    lede: "FILTER, UNIQUE och SORT lämnar flera celler från en formel. Området måste vara ledigt.",
    blocks: [
      {
        t: "p",
        text: "En dynamisk matris spiller. Formeln står i en cell och resultatet fyller nedåt. FILTER kan visa obetalda fakturor. UNIQUE kan visa leverantörerna en gång. SORT kan lägga störst belopp först. Du skriver inte formeln på varje rad.",
      },
      {
        t: "code",
        text: "=SORT(UNIQUE(FILTER(Faktura[leverantor]; Faktura[status]=\"obetald\")))",
      },
      {
        t: "p",
        text: "Ligger något i spillets väg får du #SPILL!. Det är inte ett fel i föreningens siffror. Flytta hindret. Peka på en Excel-tabell, inte på A2:A18. Nästa månad växer tabellen. Det fasta området gör det inte, och listan ser komplett ut.",
      },
      {
        t: "p",
        text: "Spillet är ett resultat, inte en källa. Kopiera det inte som värden om någon ska uppdatera filen. Då dör kopplingen, på samma sätt som när en pivottabell klistras om till tal.",
      },
      {
        t: "note",
        text: "I äldre Excel finns inte de här funktionerna. Då är pivottabellen fortfarande vägen till en unik lista. Byt inte mitt i en fil som andra öppnar i en version som inte spiller.",
      },
    ],
    questionIds: ["q-dyn-1", "q-dyn-2", "q-dyn-3"],
  },
  {
    id: "an-pq",
    trackId: "analys",
    level: "mellan",
    title: "Power Query: stegen är receptet",
    minutes: 8,
    lede: "Rätta flödet, inte cellen. Nästa uppdatering kör samma steg mot en ny fil.",
    blocks: [
      {
        t: "p",
        text: "Power Query läser en källa och sparar stegen: ta bort tomma rader, ge kolumner typ, filtrera ett år, slå ihop med föreningstabellen. Källfilen ligger kvar. När majs fil kommer byter du källa, eller låter mappen läsas, och uppdaterar. Du gör inte om rensningen med handen.",
      },
      {
        t: "ul",
        items: [
          "Sätt typ. Datum som text sorterar och kopplar fel. Belopp som text summerar inte.",
          "Filtrera i ett steg du kan peka på. Ett dolt filter i källan syns inte nästa månad.",
          "Slå ihop på id. Räkna raderna före och efter. Fler rader än fakturor betyder att nyckeln inte var unik.",
          "Döp stegen. FiltreratAr är läsbart. Ändrad typ1 är det inte, tredje gången.",
        ],
      },
      {
        t: "p",
        text: "Stäng och läs in till datamodellen när svaret ska bli ett mått, och till ett blad när någon ska se raderna. Båda kan vara rätt. Blanda inte ihop dem genom att också pivota den redan pivoterade tabellen utan att veta vilket korn raden har.",
      },
      {
        t: "note",
        text: "Ett steg som ersätter ett saknat belopp med 0 gör hålet osynligt. Behåll null tills du har bestämt att noll är vad källan menade. Det är samma skillnad som i SQL.",
      },
    ],
    questionIds: ["q-pq-1", "q-pq-2", "q-pq-3"],
  },
  {
    id: "an-matt-kolumn",
    trackId: "analys",
    level: "mellan",
    title: "Mått och beräknad kolumn",
    minutes: 8,
    lede: "Kolumnen räknas per rad och lagras. Måttet räknas när någon filtrerar.",
    blocks: [
      {
        t: "p",
        text: "En beräknad kolumn är ett värde på varje rad. Den tar plats i modellen och ändras inte bara för att du klickar på en förening. Ett mått är en formel som får sitt svar i den filterkontext sidan har. Obetalt belopp ska vara ett mått om det ska bli 26 000 kr för Brf Exempellunden och 95 500 kr utan filter.",
      },
      {
        t: "code",
        text: "Summa belopp = SUM ( faktura[belopp] )\n\nObetalt = CALCULATE ( [Summa belopp], faktura[status] = \"obetald\" )",
      },
      {
        t: "p",
        text: "En kolumn som alltid tar 25 procent i moms har fel på raderna där moms_procent är 0, till exempel Demoförsäkring i övningsdatan. Läs satsen om momsen ska ligga på raden. Och lägg inte en kolumn för något som bara behövs som en summa. Måttet räcker.",
      },
      {
        t: "p",
        text: "Andel obetalt delar två mått. Om sidan redan är filtrerad på obetald ser båda samma filter och andelen blir 100 procent. Det är sant för det filtrerade urvalet och falskt som bild av hela beståndet. Ska nämnaren ignorera statusfiltret måste formeln säga det, och namnet på måttet också.",
      },
      {
        t: "note",
        text: "Döp måttet efter frågan: Obetalt fakturabelopp. Belopp2 går inte att granska när nästa person tar över filen.",
      },
    ],
    questionIds: ["q-mk-1", "q-mk-2", "q-mk-3"],
  },
  {
    id: "an-stjarna",
    trackId: "analys",
    level: "avancerad",
    title: "Stjärnan och kornet",
    minutes: 8,
    lede: "En rad i faktat betyder en sak. Dimensionerna beskriver den. Filtret går från dem och in.",
    blocks: [
      {
        t: "p",
        text: "Kornet är vad en rad är. I faktura är kornet en faktura. I manad, tabellen i SQL-spåret, är kornet en förening och en månad. Lägger du båda kornen i samma tabell utan att säga vilket, går det inte att summera. Budget per månad och en enstaka faktura är två fakta, inte två kolumner på samma rad.",
      },
      {
        t: "p",
        text: "Stjärnan har faktat i mitten och dimensioner runt. Förening, leverantör och datum är dimensioner. Relationen är en till många, från dimensionens unika id till faktats många rader. Filtret går den vägen. Dubbelriktat filter gör att ett val i ett fakta kan sippra tillbaka och filtrera ett annat fakta via dimensionen. Använd det bara när du kan förklara läckan.",
      },
      {
        t: "ul",
        items: [
          "Ett id i dimensionen, en rad. Två rader med samma förenings-id fördubblar beloppen vid sammanslagning.",
          "Kopiera inte orten in på varje faktura. Rätta den en gång i dimensionen.",
          "Vakant lägenhet ska finnas i dimensionen även utan medlem, annars försvinner ytan.",
          "En datumtabell har en rad per dag, även dagar utan faktura. Märk den som datumtabell.",
        ],
      },
      {
        t: "note",
        text: "Många-till-många, till exempel en faktura som delas av två föreningar, behöver en bryggtabell. Löser du det med dubbelriktat filter utan brygga blir summan svår att förklara. Övningsdatabasen har inte det fallet. Varje faktura har en förening.",
      },
    ],
    questionIds: ["q-star-1", "q-star-2", "q-star-3"],
  },
  {
    id: "an-dax",
    trackId: "analys",
    level: "avancerad",
    title: "CALCULATE, filter och tid",
    minutes: 9,
    lede: "Måttet räknas i en kontext. CALCULATE byter kontexten. Tiden kräver en kalender.",
    blocks: [
      {
        t: "p",
        text: "Filterkontext är de filter som gäller just nu: visuellt objekt, utsnitt, rad och kolumn. SUM ser den kontexten. CALCULATE räknar ett mått i en kontext du ändrar. Obetalt lägger till status obetald. Andelens nämnare kan ta bort det filtret igen.",
      },
      {
        t: "code",
        text: "Andel obetalt =\nDIVIDE ( [Obetalt], CALCULATE ( [Summa belopp], ALL ( faktura[status] ) ) )",
      },
      {
        t: "p",
        text: "DIVIDE skyddar mot nämnaren noll. ALL(faktura[status]) tar bort filtret på just den kolumnen i den beräkningen. Andra filter, till exempel förening, ligger kvar. Utan ALL, och med sidan filtrerad på obetald, blir andelen 100 procent. Formeln är inte fel då. Frågan den svarar på är en annan än den rubriken kanske utlovar.",
      },
      { t: "h", text: "Tid" },
      {
        t: "p",
        text: "DATESYTD och SAMEPERIODLASTYEAR hör till tidsintelligens. De behöver en sammanhängande datumtabell, en rad per dag, märkt som datum och kopplad till faktat. Saknas föregående år finns inget att jämföra med. Funktionen hittar inte på historik. I övningsdatabasen finns bara 2026 i de månader som är med. En jämförelse mot 2025 blir tom, och det är ett riktigt utfall av modellen, inte ett bevis på att föreningen saknade verksamhet.",
      },
      {
        t: "p",
        text: "Testa måttet mot ett känt tal innan du litar på diagrammet. Utan filter ska obetalda fakturor i övningsdatan vara 95 500 kr. Med bara Brf Exempellunden 26 000 kr. Stämmer inte det är relationen, filtret eller formeln fel. Färgen på stapeln är inte kontrollen.",
      },
      {
        t: "note",
        text: "Det här är formen, inte en hel DAX-kurs. Skriv måttet så att en kollega kan läsa vad filtret gör. En nästlad CALCULATE utan namn är svår att försvara på ett möte.",
      },
    ],
    questionIds: ["q-dax-1", "q-dax-2", "q-dax-3"],
  },
  {
    id: "an-rapport",
    trackId: "analys",
    level: "avancerad",
    title: "Rapporten någon annan kan läsa",
    minutes: 7,
    lede: "En sida, en fråga. Källa, filter och tal ska gå att säga högt.",
    blocks: [
      {
        t: "p",
        text: "Rubriken ska säga vad talet är och vilket filter som gäller. Obetalt per förening, april 2026, utdrag den 5 maj är en rubrik. Ekonomi är det inte. Skriv källan: reskontra eller övningsdatabasen. Utan det kan nästa person inte uppdatera sidan.",
      },
      {
        t: "ul",
        items: [
          "Sortera staplar. En osorterad hög går inte att läsa.",
          "Cirkel när det är få delar och andelen är frågan. Inte tolv leverantörer.",
          "Skillnaden ska synas utan färg. Färg ensam försvinner i utskrift och för den som inte ser den.",
          "Visa en totalsumma som går att stämma mot källan. 95 500 kr är facit för alla obetalda fakturor i övningsdatan.",
          "52 800 kr är Brf Fiktivhöjden. Skriv föreningens namn om filtret är på.",
        ],
      },
      {
        t: "p",
        text: "En tabell slår ett diagram när läsaren ska jämföra belopp och kanske kopiera dem. Diagrammet slår tabellen när formen, till exempel en månad som sticker ut, är budskapet. Välj efter frågan, inte efter vad som ser avancerat ut.",
      },
      {
        t: "note",
        text: "Personnummer, lösenord och hela medlemsregistret hör inte hemma på sidan. Rapporten ska gå att dela med den som behöver talet, inte med fler uppgifter än frågan kräver.",
      },
    ],
    questionIds: ["q-rap-1", "q-rap-2", "q-rap-3"],
  },
  {
    id: "an-rls",
    trackId: "analys",
    level: "avancerad",
    title: "Radnivåsäkerhet",
    minutes: 7,
    lede: "En roll kan filtrera vilka föreningar en läsare ser. Den krypterar inte filen.",
    blocks: [
      {
        t: "p",
        text: "Row-level security är en regel i modellen: den här rollen ser bara rader där föreningens id är 1. Filtret sätts på dimensionen. Längs relationen en-till-många begränsas fakturorna också. Läsaren av rapporten i tjänsten ser Brf Exempellunden och inte de andra tre, om rollen är aktiv.",
      },
      {
        t: "p",
        text: "Rollen är ett filter, inte ett lås på filen. Den som öppnar modellen i skrivbordet som ägare ser alla rader. En export till Excel kan ta med det rollen annars döljer, beroende på hur rapporten är publicerad. Testa som rollen. Ser du 95 500 kr när du skulle se 26 000 kr är rollen inte på.",
      },
      {
        t: "ul",
        items: [
          "Skriv regeln på dimensionen med unikt id, inte som en dold visuell filter som går att klicka bort.",
          "Dubbelriktade relationer kan låta ett filter sippra till ett annat fakta. Håll riktningen mot faktat om du inte har ett skäl.",
          "Rollen ersätter inte beslutet om vilka personuppgifter som får ligga i modellen.",
          "Dokumentera vilka roller som finns. En roll ingen kan förklara är inte en kontroll.",
        ],
      },
      {
        t: "note",
        text: "Övningsdatan har inga riktiga medlemmar. Använd den när du testar en roll. Lägg inte ett skarpt medlemsregister i en fil som mejlas, och tro inte att en roll i en kopia skyddar originalet.",
      },
    ],
    questionIds: ["q-rls-1", "q-rls-2", "q-rls-3"],
  },
];
