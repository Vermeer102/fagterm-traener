/* Fagterm-træner – data.
   Termerne er valgt ud fra målskiverne (Pr37 programmering, Su16 systemudvikling).
   Alle eksempler, kodestumper og diagrammer bruger et opfundet domæne: en klatrehal
   (medlemmer, klippekort, besøg, ruter, hold). Diagrammerne tegnes af uml/lav_diagrammer.py.

   T(fag, ring, emne, term, definition, eksempel, nøglepunkter, antal-der-skal-med, ekstra)
     ring: 1 = inderste cirkel, 2 = næste ring, 3 = yderste ring
     nøglepunkter: [['Læsbar tekst til tjeklisten', 'ord', 'ord', …], …]
       Ordene bruges kun til at foreslå flueben. Man bedømmer selv sit svar.
     ekstra: { x: "husk"-tekst, code: { p: opgave, m: [[regex, label, min?]], s: løsning } }
   Q(fag, ring, emne, spørgsmål, [rigtigt svar, forkert, forkert, forkert], forklaring, { img, code })
*/
const CARDS = [];
const T = (f, r, c, t, d, e, k, n, o = {}) => CARDS.push({ type: 't', f, r, c, t, d, e, k, n, ...o });
const Q = (f, r, c, q, o, x, more = {}) => CARDS.push({ type: 'q', f, r, c, q, o, x, ...more });

/* ============ PROGRAMMERING ============ */

/* --- Klasser og OOP --- */
T('P',1,'Klasser og OOP','Klasse','Skabelon for objekter: data (felter) + adfærd (metoder).','`public class Member { … }`',
  [['Skabelon for objekter','skabelon','opskrift','template','blueprint','tegning','model'],['Har data (felter/properties)','felt','data','attribut','egenskab','propert'],['Har adfærd (metoder)','metode','adfærd','funktion','operation']],2,
  {code:{p:'Skriv en tom public klasse, der hedder Route.',m:[['public\\s+class\\s+Route\\b','public class Route'],['\\{[\\s\\S]*\\}','{ }']],s:'public class Route\n{\n}'}});
T('P',1,'Klasser og OOP','Objekt / instans','Konkret ting lavet ud fra klassen med `new`.','`Member sara = new Member("Sara Holm", "M102");`',
  [['En konkret ting','konkret','eksemplar','instans','ting'],['Lavet ud fra en klasse','klasse','skabelon'],['Oprettes med new','new','oprette','lavet','skabt','instansier']],2,
  {code:{p:'Lav et nyt Member-objekt med new og gem det i en variabel, der hedder member. Argumenterne må du selv vælge.',m:[['member\\s*=\\s*new\\s+Member\\s*\\(','member = new Member('],['(Member|var)\\s+member','Member member']],s:'Member member = new Member("Sara Holm", "M102");'}});
T('P',1,'Klasser og OOP','Instantiere','At lave et objekt med `new`.','`Route route = new Route();`',[['Laver et objekt','objekt','instans'],['Med new','new','lave','oprette']],2);
T('P',1,'Klasser og OOP','OOP','Objektorienteret programmering: programmet bygges af klasser og objekter.','',[['Klasser','klasse'],['Objekter','objekt']],2,
  {x:'De fire OOP-principper: indkapsling, nedarvning, polymorfi og abstraktion.'});
T('P',1,'Klasser og OOP','Indkapsling','Data og funktioner samlet i én klasse, med det indre skjult udefra. Adgang kun gennem kontrollerede døre (properties og metoder).','`private int clipsLeft;` + en public property, der ikke tillader negative klip',
  [['Det indre er skjult (private)','skjul','private','privat','beskyt','ikke adgang','udefra'],['Data og metoder samlet i klassen','samlet','samle','i én klasse','i en klasse'],['Adgang kun via properties/metoder','property','get','set','kontrolleret','metode']],2,
  {code:{p:'Skriv et privat felt clipsLeft (int) og en public property ClipsLeft med get og set, der bruger feltet.',m:[['private\\s+int\\s+clipsLeft','private int clipsLeft'],['public\\s+int\\s+ClipsLeft','public int ClipsLeft'],['get','get'],['set','set'],['clipsLeft\\s*=\\s*value|return\\s+clipsLeft|=>\\s*clipsLeft','bruger feltet clipsLeft']],s:'private int clipsLeft;\npublic int ClipsLeft\n{\n    get { return clipsLeft; }\n    set { clipsLeft = value; }\n}'}});
T('P',1,'Klasser og OOP','Nedarvning','En klasse får alle properties og metoder fra en anden klasse og bygger videre på dem. Constructors arves ikke.','`class PunchCard : Membership`',
  [['Får alt fra en anden klasse','arv','nedarv','overtager','får alt','genbrug'],['Properties og metoder','propert','metode','felt','egenskab','medlem'],['Fra en baseklasse/forælder','baseklasse','base class','forælder','superklasse','anden klasse','basisklasse','parent']],2,
  {x:'Constructors arves ikke. Barnet kalder forælderens constructor med `: base(…)`.',code:{p:'Lad klassen PunchCard arve fra Membership.',m:[['class\\s+PunchCard\\s*:\\s*Membership\\b','class PunchCard : Membership']],s:'public class PunchCard : Membership\n{\n}'}});
T('P',1,'Klasser og OOP','Base class / derived class','Base class er klassen, der bliver arvet FRA. Derived class er klassen, der arver og kan tilføje nyt og override.','`Membership` er base class, og `PunchCard` er derived class',
  [['Base = den, der arves fra','arvet fra','forælder','base'],['Derived = den, der arver','arver','barn','derived','afledt']],2);
T('P',1,'Klasser og OOP','Polymorfi','"Mange former": samme navn, forskellig opførsel. Et af de fire OOP-principper.','`GetPrice()` giver én pris på et PunchCard og en anden på et MonthlyPass',
  [['Mange former / forskellig opførsel','mange former','flere former','forskellig opførsel','forskellig adfærd','opfører sig forskelligt'],['Samme navn','samme navn','samme metode','samme kald'],['Fx override eller overloading','override','overload','virtual']],2);
T('P',1,'Klasser og OOP','Abstraktion (OOP)','Se bort fra det uvæsentlige. Konteksten bestemmer, hvad der er væsentligt.','Member har navn og medlemsnummer, men ikke skostørrelse',
  [['Se bort fra det uvæsentlige','uvæsentlig','se bort','udelad','fravælg'],['Konteksten afgør, hvad der er vigtigt','kontekst','væsentlig','relevant']],2);
T('P',1,'Klasser og OOP','Abstrakt klasse','Skabelon-klasse man ikke kan lave objekter af, kun arve fra.','`public abstract class Membership`',
  [['Kan ikke laves objekter af','ikke','kan ikke','umulig'],['Ingen new / ingen instans','objekt','instans','new','instansier'],['Kun til at arve fra','arv','nedarv','skabelon','base']],2,
  {code:{p:'Skriv en abstrakt public klasse Membership.',m:[['public\\s+abstract\\s+class\\s+Membership','public abstract class Membership']],s:'public abstract class Membership\n{\n}'}});
T('P',1,'Klasser og OOP','Abstrakt metode','Metode uden krop, kun signatur. Alle ikke-abstrakte børn SKAL override den.','`public abstract decimal GetPrice();`',
  [['Ingen krop, kun signatur','uden krop','ingen krop','kun signatur','ingen kode','ikke implementeret'],['Børn skal override den','override','børn skal','skal laves','arver']],2);
T('P',1,'Klasser og OOP','virtual','Metoden har en udgave, men børn MÅ override den.','`public virtual string Describe()`',
  [['Kan overrides','override','overskrive','skifte ud'],['Det er frivilligt for børnene','må','kan','valgfri','børn','arver']],2);
T('P',1,'Klasser og OOP','override','Skift en nedarvet metode ud med sin egen udgave. Metoden skal være `virtual` (eller abstract) i forvejen.','`public override decimal GetPrice()`',
  [['Gælder en nedarvet metode','nedarv','arv','base','forælder'],['Laver sin egen udgave','udskift','ny udgave','skift','overskriv','egen'],['Kræver virtual/abstract','virtual','abstract']],2,
  {code:{p:'Skriv en ToString-metode, der overrider den nedarvede og returnerer Name.',m:[['public\\s+override\\s+string\\s+ToString\\s*\\(\\s*\\)','public override string ToString()'],['return\\s+Name|=>\\s*Name','return Name']],s:'public override string ToString()\n{\n    return Name;\n}'}});
T('P',1,'Klasser og OOP','base','Nøgleord for forælderen: kald dens metode eller vælg dens constructor.','`public PunchCard(DateTime start) : base(start)`',[['Peger på forælderen','forælder','base class','baseklasse','arvet fra'],['Kalder dens constructor/metode','constructor','metode','kalde']],2);
T('P',1,'Klasser og OOP','this','Henvisning til det objekt, metoden kører på nu. Bruges til at skelne felt fra parameter med samme navn.','`this.memberRepo = memberRepo;`',
  [['Det objekt, koden kører i','objekt','sig selv','det her objekt','nuværende','aktuelle'],['Skelner felt fra parameter','felt','parameter','samme navn','skelne']],2,
  {code:{p:'I en constructor med parameteren wall: sæt feltet wall til parameteren. Brug this.',m:[['this\\.wall\\s*=\\s*wall\\s*;','this.wall = wall;']],s:'this.wall = wall;'}});
T('P',1,'Klasser og OOP','Constructor','Speciel metode med klassens navn, der kører ved `new`. Giver felterne startværdier. Ingen returtype.','`public Member(string name, string memberNumber)`',
  [['Kører ved new','new','oprette','instansier','når objektet'],['Giver startværdier','startværdi','initialis','sætter felt','værdier','sætter propert'],['Har klassens navn, ingen returtype','klassens navn','samme navn','ingen returtype']],2,
  {code:{p:'Skriv en public constructor til klassen Route, der tager en string wall og sætter propertyen Wall.',m:[['public\\s+Route\\s*\\(\\s*string\\s+wall\\s*\\)','public Route(string wall)'],['Wall\\s*=\\s*wall\\s*;','Wall = wall;']],s:'public Route(string wall)\n{\n    Wall = wall;\n}'}});
T('P',1,'Klasser og OOP','Constructor overloading','Flere constructors i samme klasse med forskellige parametre. `new` vælger den, der passer.','Visit har én constructor til nye besøg (dagens dato) og én med dato til indlæsning fra fil',
  [['Flere constructors i samme klasse','flere constructor','flere konstruktør','to constructor','mere end én constructor','flere end en'],['Forskellige parametre','forskellige parametre','parametre','argumenter','forskellig']],2,
  {code:{p:'Skriv to constructors til klassen Route: én uden parametre og én, der tager en string wall.',m:[['public\\s+Route\\s*\\(','public Route( … to gange',2],['Route\\s*\\(\\s*\\)','Route()'],['Route\\s*\\(\\s*string\\s+wall\\s*\\)','Route(string wall)']],s:'public Route()\n{\n}\n\npublic Route(string wall)\n{\n    Wall = wall;\n}'}});
T('P',1,'Klasser og OOP','Constructor chaining','En constructor kalder en anden i samme klasse med `: this(...)`.','`public Route() : this("Væg A") { }`',[['En constructor kalder en anden','constructor','konstruktør','kalder','anden'],['Med : this(…)','this']],2);
T('P',1,'Klasser og OOP','Property','Offentlig "dør" til et privat felt med get og set.','`public string Name { get; set; }`',
  [['Har get og/eller set','get','set','læse','skrive','hente'],['Hører til et privat felt','felt','privat','private','backing','attribut'],['Giver kontrolleret adgang udefra','adgang','dør','offentlig','public','regler','kontrol']],2,
  {code:{p:'Skriv en public property Wall af typen string med get og set.',m:[['public\\s+string\\s+Wall','public string Wall'],['get','get'],['set','set']],s:'public string Wall { get; set; }'}});
T('P',1,'Klasser og OOP','Backing field','Det private felt, en property gemmer sin værdi i. Propertyen kontrollerer, feltet gemmer.','`private int clipsLeft;` bag `ClipsLeft`',[['Et privat felt','privat','private','felt'],['Gemmer propertyens værdi','property','gemmer','bag']],2);
T('P',1,'Klasser og OOP','Auto-implemented property','Property uden eget felt og uden regler. C# laver feltet usynligt.','`public string MemberNumber { get; }`',[['Intet felt skrevet selv','uden felt','intet felt','ikke selv','usynlig','automatisk'],['Er stadig en property','property','get','set']],2);
T('P',1,'Klasser og OOP','Felt','Variabel inde i en klasse, altså klassens data. Svarer til attribut i DCD.','`private List<Member> members = new List<Member>();`',
  [['En variabel','variab'],['Inde i en klasse','klasse','inde i'],['Klassens data','data','attribut','tilstand','værdi']],2,
  {code:{p:'Skriv et privat felt routes, som er en liste af Route, og initialisér det med en tom liste.',m:[['private\\s+List<\\s*Route\\s*>\\s+routes','private List<Route> routes'],['=\\s*new\\s+(List<\\s*Route\\s*>)?\\s*\\(\\s*\\)','= new List<Route>()']],s:'private List<Route> routes = new List<Route>();'}});
T('P',1,'Klasser og OOP','Access modifier','Hvem må bruge det: `public` (alle) eller `private` (kun klassen selv).','`private`, `public`',
  [['public = alle','public','offentlig','alle'],['private = kun klassen selv','private','privat','kun klassen'],['Styrer hvem der har adgang','hvem','adgang','synlig','må bruge','tilgængelig']],2);
T('P',1,'Klasser og OOP','Medlem','Alt det en klasse indeholder: felter, metoder, constructors …','',[['Det en klasse indeholder','klasse','indeholder'],['Felter, metoder, constructors','felt','metode','constructor','propert']],2);
T('P',1,'Klasser og OOP','Static medlem','Hører til klassen, ikke til et objekt. Én kopi uanset antal objekter.','`Membership.MaxClips`',
  [['Hører til klassen','klassen','klasse'],['Ikke til et objekt, én fælles kopi','ikke objekt','uden objekt','ikke til et objekt','alle objekter','én kopi','en kopi','fælles']],2,
  {code:{p:'Skriv et public static felt MaxClips af typen int med værdien 10.',m:[['public\\s+static\\s+int\\s+MaxClips','public static int MaxClips'],['=\\s*10','= 10']],s:'public static int MaxClips = 10;'}});
T('P',1,'Klasser og OOP','Static klasse','Klasse, der ikke kan `new`es, kun har static medlemmer og er sealed.','`public static class PriceCalculator`',[['Kan ikke laves objekter af','ikke','kan ikke'],['Ingen new','new','objekt','instans'],['Kun static medlemmer','static']],2);
T('P',1,'Klasser og OOP','Namespace','Efternavn til klasser. Grupperer kode og undgår navnesammenfald.','`namespace ClimbingGym.Models`',
  [['Grupperer klasser','grupper','samle','mappe','organiser'],['Undgår navnesammenfald','navnesammenfald','efternavn','samme navn','navn']],2,
  {code:{p:'Skriv namespace-linjen for mappen Models i projektet ClimbingGym.',m:[['namespace\\s+ClimbingGym\\.Models','namespace ClimbingGym.Models']],s:'namespace ClimbingGym.Models'}});
T('P',1,'Klasser og OOP','Solution / projekt','En solution kan indeholde flere projekter. Et projekt er ét program.','Solutionen ClimbingGym har projektet ClimbingGym og testprojektet ClimbingGymTests',[['Solution = samling','solution','løsning'],['Projekt = ét program','projekt','program'],['En solution har flere projekter','flere','indeholder']],2);
T('P',1,'Klasser og OOP','Kodeblok','Kode mellem `{ }`, der hører sammen.','Kroppen i en if, en løkke eller en metode',[['Mellem krøllede parenteser','{','krølle','tuborg','parentes'],['Kode der hører sammen','hører sammen','samlet','krop']],1);

/* --- Data og typer --- */
T('P',1,'Data og typer','Variabel','Et navngivet sted med en type og en værdi.','`int clipsLeft = 10;`',
  [['Har et navn','navn','navngiv'],['Har en type','type','datatype'],['Gemmer en værdi','værdi','gemme','sted','plads']],2,
  {code:{p:'Erklær en int-variabel visits og giv den værdien 0.',m:[['int\\s+visits\\s*=\\s*0\\s*;','int visits = 0;']],s:'int visits = 0;'}});
T('P',1,'Data og typer','Erklæring','At oprette en variabel med type og navn.','`int visits;`',[['Opretter en variabel','variab','oprette'],['Med type','type'],['Med navn','navn']],2);
T('P',1,'Data og typer','Tildeling','`=` gemmer værdien til højre i variablen til venstre. Betyder "tildel", ikke "er lig med".','`visits = 5;`',[['Lighedstegnet =','=','lighedstegn'],['Værdien til højre','højre','værdi'],['Gemmes i variablen til venstre','venstre','variab','gemme']],2,
  {x:'`=` er tildeling. `==` er sammenligning.'});
T('P',1,'Data og typer','Initialisering','Erklæring + første tildeling.','`int visits = 0;`',[['Erklæring','erklær','oprette'],['Første værdi','første','start','tildel','værdi']],2);
T('P',1,'Data og typer','const','Fast værdi med navn, der ikke kan ændres. PascalCase.','`const int MaxRopeLength = 70;`',[['Kan ikke ændres','fast','konstant','kan ikke ændres','ændres ikke'],['Har et navn','navn','værdi']],1);
T('P',1,'Data og typer','Scope','Hvor en variabel "lever": den blok `{ }` den er erklæret i.','En variabel erklæret i en løkke findes ikke efter løkken',[['Hvor variablen findes','lever','gælder','findes','synlig'],['Blokken den er erklæret i','blok','{','krølle','erklæret']],2);
T('P',1,'Data og typer','Value type','Type hvor variablen selv holder værdien. Ved tildeling kopieres værdien.','`int a = b;`',
  [['Holder selve værdien','værdi','selve værdien','holder værdien'],['Kopieres ved tildeling','kopi','kopier'],['Fx int, bool, double, enum','int','bool','double','struct','enum']],2);
T('P',1,'Data og typer','Reference type','Type hvor variablen holder en adresse til objektet. Ved tildeling kopieres adressen, så begge peger på det samme.','`Member b = a;` og så er b og a det samme medlem',
  [['Holder en adresse/reference','adresse','reference','peger','henvis'],['Begge peger på samme objekt','samme objekt','begge','kopier adressen'],['Fx klasser, string, List','class','klasse','string','list','objekt']],2);
T('P',1,'Data og typer','Heap','Område i hukommelsen hvor objekter (reference types) ligger.','`new Member(…)` havner på heap',[['Et område i hukommelsen','hukommelse','ram','område'],['Hvor objekterne ligger','objekt','reference']],2);
T('P',1,'Data og typer','Cast','Tving en værdi over i en anden type.','`(RouteColor)int.Parse(parts[2])`',
  [['Til en anden type','type','datatype'],['Tvinger værdien om','tving','konverter','lave om','omdan','ændre']],2,
  {code:{p:'Lav int-variablen number om til enum-typen RouteColor med en cast, og gem den i variablen color.',m:[['RouteColor\\s+color\\s*=','RouteColor color ='],['\\(\\s*RouteColor\\s*\\)\\s*number','(RouteColor)number']],s:'RouteColor color = (RouteColor)number;'}});
T('P',1,'Data og typer','Konvertering / Parse','Lav tekst om til tal.','`int.Parse(parts[3])`',[['Fra tekst','tekst','string'],['Til tal','tal','int','konverter','lave om']],2,
  {code:{p:'Lav teksten i parts[3] om til en int med Parse og gem den i clips.',m:[['int\\s+clips\\s*=','int clips ='],['int\\.Parse\\s*\\(\\s*parts\\s*\\[\\s*3\\s*\\]\\s*\\)','int.Parse(parts[3])']],s:'int clips = int.Parse(parts[3]);'}});
T('P',1,'Data og typer','Array','Én variabel med en række pladser af samme type.','`int[] grades = new int[5];`',[['En række pladser','række','flere','pladser','liste'],['Samme type','samme type'],['Fast størrelse, index','variab','fast','størrelse','index']],2,
  {code:{p:'Lav et int-array grades med plads til 5 tal.',m:[['int\\s*\\[\\s*\\]\\s+grades\\s*=\\s*new\\s+int\\s*\\[\\s*5\\s*\\]','int[] grades = new int[5]']],s:'int[] grades = new int[5];'}});
T('P',1,'Data og typer','Index','Position i en string eller et array. Starter ved 0.','I `"M102;Sara Holm;22415507;8"` delt ved `;` er `parts[0]` medlemsnummeret',[['En position','position','plads','nummer'],['Starter ved 0','0','nul']],2);
T('P',1,'Data og typer','List<T>','Generisk liste, der kun tager typen T. Add, Remove, Count, index. Kan vokse, modsat et array.','`List<Route> routes = new List<Route>();`',[['En liste/samling','liste','samling','collection'],['Kun én type (T)','type','generisk'],['Kan vokse (Add/Remove)','vokse','add','remove','count']],2,
  {code:{p:'Lav en tom liste af Route, der hedder routes, og tilføj objektet route til den.',m:[['List<\\s*Route\\s*>\\s+routes\\s*=\\s*new','List<Route> routes = new …'],['routes\\.Add\\s*\\(\\s*route\\s*\\)','routes.Add(route)']],s:'List<Route> routes = new List<Route>();\nroutes.Add(route);'}});
T('P',1,'Data og typer','DateTime','Ét tidspunkt: dato + klokkeslæt.','`Date = DateTime.Now;` i Visit',[['Et tidspunkt','tidspunkt','tid'],['Dato','dato'],['Klokkeslæt','klokkeslæt','tid']],2);
T('P',1,'Data og typer','Enum','Egen type med en fast liste af navngivne værdier. Variablen kan kun have én af dem.','`enum RouteColor { Green, Blue, Red, Black }`',
  [['En fast liste','fast','bestemt','liste','navngivne'],['Af navngivne værdier','værdi','konstant'],['Er sin egen type','type']],2,
  {code:{p:'Skriv en enum RouteColor med værdierne Green, Blue, Red og Black.',m:[['enum\\s+RouteColor','enum RouteColor'],['Green\\s*,\\s*Blue\\s*,\\s*Red\\s*,\\s*Black','Green, Blue, Red, Black']],s:'public enum RouteColor\n{\n    Green,\n    Blue,\n    Red,\n    Black\n}'}});

/* --- Programflow --- */
T('P',1,'Programflow','Statement / sætning','En instruktion: "gør det her". Slutter med `;`.','`visits++;`',[['En instruktion','instruktion','kommando','gør'],['Slutter med semikolon',';','semikolon']],2);
T('P',1,'Programflow','Sekvens','Sætninger udføres i rækkefølge, én efter én.','',[['Én efter én i rækkefølge','rækkefølge','efter hinanden','én efter én','en efter en','oppefra']],1);
T('P',1,'Programflow','Forgrening','Vælg en vej ud fra en betingelse: if-else eller switch.','`if (member.ClipsLeft > 0)`',
  [['Ud fra en betingelse','betingelse','hvis','bool','sand','falsk'],['if/else eller switch','if','else','switch'],['Vælger en vej','vælg','vej','gren']],2,
  {code:{p:'Skriv en if, der kun kører koden, hvis filen "members.txt" findes.',m:[['if\\s*\\(\\s*File\\.Exists\\s*\\(\\s*"members\\.txt"\\s*\\)\\s*\\)','if (File.Exists("members.txt"))'],['\\{','{ }']],s:'if (File.Exists("members.txt"))\n{\n}'}});
T('P',1,'Programflow','switch','Tjek én værdi mod mange faste muligheder.','`switch (route.Color) { case RouteColor.Green: … break; }`',[['Tjekker én værdi','én værdi','en værdi','variab'],['Mod mange muligheder (case)','muligheder','case','tilfælde'],['Vælger hvad der skal ske','tjek','sammenlign','vælg']],2);
T('P',1,'Programflow','Løkke','Gentag en kodeblok.','`while (line != null) { … }`',
  [['Gentager kode','gentag','igen','flere gange','gentagelse','kører indtil','så længe'],['for, while eller foreach','for','while','foreach','do']],1);
T('P',1,'Programflow','while','Gentag SÅ LÆNGE betingelsen er sand. Tjekkes før hver runde, så den kan køre 0 gange.','`while (line != null)`',[['Så længe noget er sandt','så længe','indtil'],['Har en betingelse','betingelse','sand','true'],['Tjekkes før, kan køre 0 gange','før','0 gange','nul gange']],2,
  {code:{p:'Skriv en while-løkke, der kører, så længe line ikke er null.',m:[['while\\s*\\(\\s*line\\s*!=\\s*null\\s*\\)','while (line != null)']],s:'while (line != null)\n{\n    line = reader.ReadLine();\n}'}});
T('P',1,'Programflow','foreach','Løkke, der tager hvert element i et array eller en collection ét ad gangen. Intet index.','`foreach (Member m in members)`',[['Hvert element ét ad gangen','hvert','hver','alle','element'],['I en liste/array','liste','collection','array','samling'],['Er en løkke','løkke','gentag','gennemløb']],2,
  {code:{p:'Skriv en foreach, der går igennem listen routes. Kald løkkevariablen r.',m:[['foreach\\s*\\(\\s*(Route|var)\\s+r\\s+in\\s+routes\\s*\\)','foreach (Route r in routes)']],s:'foreach (Route r in routes)\n{\n}'}});
T('P',1,'Programflow','Uendelig løkke','En løkke, hvor betingelsen aldrig bliver falsk, så den aldrig stopper.','Glemmer man `line = reader.ReadLine();` sidst i while-løkken, bliver line aldrig null',[['Stopper aldrig','aldrig','stopper ikke','evig','uendelig'],['Betingelsen bliver aldrig falsk','betingelse','falsk','stop']],1);

/* --- Metoder --- */
T('P',1,'Metoder','Metode','Navngivet stykke kode, man kan kalde.','`UseClip()`',[['Et stykke kode','kode','stykke','blok','handling'],['Har et navn','navn','navngiv'],['Kan kaldes','kald']],2,
  {code:{p:'Skriv en public metode GetCount uden parametre, der returnerer en int (count).',m:[['public\\s+int\\s+GetCount\\s*\\(\\s*\\)','public int GetCount()'],['return\\s+count\\s*;','return count;']],s:'public int GetCount()\n{\n    return count;\n}'}});
T('P',1,'Metoder','Metodekald','At køre metoden.','`memberRepo.GetMember("M102")`',[['Kører metoden','køre','kalde','udføre','bruge'],['En metode','metode']],2);
T('P',1,'Metoder','Parameter','Variablen i metodens hoved.','`string memberNumber` i `GetMember(string memberNumber)`',
  [['En variabel','variab'],['I metodens hoved','metode','hoved','signatur','definition']],2,{x:'Parameter = variablen i metodens hoved. Argument = værdien, man sender med ved kaldet.'});
T('P',1,'Metoder','Argument','Værdien man sender ind ved kaldet.','`GetMember("M102")`: "M102" er argumentet',[['En konkret værdi','værdi','konkret'],['Sendes med ved kaldet','kald','sender','send','giver med']],2,
  {x:'Argument = værdien ved kaldet. Parameter = variablen i metodens hoved.'});
T('P',1,'Metoder','Returtype','Typen metoden giver tilbage.','`Member` i `Member GetMember(string memberNumber)`',[['En type','type'],['Det metoden giver tilbage','tilbage','returner','giver','return']],2);
T('P',1,'Metoder','return','Sender værdien tilbage og stopper metoden.','`return found;`',[['Sender en værdi tilbage','tilbage','returner','sender'],['Stopper metoden','stop','afslut','slut']],2);
T('P',1,'Metoder','void','Returtype for "giver ikke noget tilbage".','`public void UseClip()`',[['Intet','ikke','intet','ingenting'],['Tilbage','tilbage','returner']],2);
T('P',1,'Metoder','Signatur','Metodens navn + parametre.','`GetMember(string)`',[['Navnet','navn'],['Parametrene','parametre']],2);
T('P',2,'Metoder','Method overloading','Flere metoder med samme navn, men forskellige parametre (antal eller type). Compileren vælger ud fra argumenterne.','`FindRoute(string wall)` og `FindRoute(RouteColor color)`',
  [['Samme navn','samme navn'],['Forskellige parametre','parametre','forskellig','antal','type']],2);

/* --- Exceptions --- */
T('P',1,'Exceptions','Exception','Objekt, der beskriver en fejl under kørsel. Kastes (throw) og fanges (catch).','`MemberNotFoundException`',
  [['Beskriver en fejl','fejl'],['Under kørsel','kørsel','runtime','under'],['Kastes og fanges','throw','kast','catch','fang']],2,
  {code:{p:'Kast en ny MemberNotFoundException med memberNumber som argument.',m:[['throw\\s+new\\s+MemberNotFoundException\\s*\\(\\s*memberNumber\\s*\\)','throw new MemberNotFoundException(memberNumber)']],s:'throw new MemberNotFoundException(memberNumber);'}});
T('P',1,'Exceptions','throw','Kast en exception selv.','`throw new NoClipsLeftException();`',[['Kaster/smider','kast','smid'],['En exception','exception','fejl']],2);
T('P',1,'Exceptions','try / catch / finally','Prøv koden / håndter fejlen / kør altid bagefter.','Receptionen fanger `MemberNotFoundException` og viser "Ukendt medlemsnummer"',
  [['try: prøv koden','try','prøv','forsøg'],['catch: håndter fejlen','catch','fang','håndter'],['finally: kører altid','finally','altid']],2,
  {code:{p:'Skriv en try/catch, der fanger en MemberNotFoundException.',m:[['try\\s*\\{','try { }'],['catch\\s*\\(\\s*MemberNotFoundException','catch (MemberNotFoundException …)']],s:'try\n{\n    visitController.RegisterVisit(memberNumber);\n}\ncatch (MemberNotFoundException ex)\n{\n}'}});
T('P',1,'Exceptions','Brugerdefineret exception','Egen exception-klasse, der arver fra `Exception`. Navnet ender på `Exception`.','`NoClipsLeftException`',[['Egen klasse','egen','selv','brugerdefiner','custom'],['Arver fra Exception','arver','exception']],2,
  {code:{p:'Skriv klasse-linjen til en brugerdefineret exception, der hedder MemberNotFoundException.',m:[['class\\s+MemberNotFoundException\\s*:\\s*Exception','class MemberNotFoundException : Exception']],s:'public class MemberNotFoundException : Exception\n{\n}'}});
T('P',1,'Exceptions','Compilerfejl / runtime-fejl / logisk fejl','Bygger ikke / crasher under kørsel / kører, men regner forkert.','',[['Compilerfejl: bygger ikke','bygger ikke','compiler','kompiler'],['Runtime-fejl: crasher','crash','kørsel','runtime'],['Logisk fejl: forkert resultat','forkert','logisk']],3);

/* --- Test og debugging --- */
T('P',1,'Test og debugging','Unit test','Kode, der kalder én metode og tjekker svaret automatisk.','`UseClip_RemovesOneClip`',
  [['Tjekker et resultat','test','tjek','assert','kontroller'],['Af én lille del/metode','metode','lille del','enhed','unit'],['Automatisk, med kode','automatisk','kode']],2,
  {code:{p:'Skriv en testmetode (med attribut), der tjekker at member.ClipsLeft er 9.',m:[['\\[\\s*TestMethod\\s*\\]','[TestMethod]'],['public\\s+void\\s+\\w+\\s*\\(\\s*\\)','public void Navn()'],['Assert\\.AreEqual\\s*\\(\\s*9\\s*,\\s*member\\.ClipsLeft\\s*\\)','Assert.AreEqual(9, member.ClipsLeft)']],s:'[TestMethod]\npublic void UseClip_RemovesOneClip()\n{\n    member.UseClip();\n    Assert.AreEqual(9, member.ClipsLeft);\n}'}});
T('P',1,'Test og debugging','Arrange / Act / Assert','De tre trin i en unit test: gør klar, kald, tjek.','Lav et medlem med 10 klip / kald UseClip() / tjek at der er 9',
  [['Arrange: gør klar','arrange','klar','forbered','opsæt'],['Act: kald det der testes','act','kald','udfør','handling'],['Assert: tjek resultatet','assert','tjek','kontroller','sammenlign']],3);
T('P',1,'Test og debugging','MSTest','Microsofts test-framework: `[TestClass]`, `[TestMethod]`, `Assert`.','',[['Et test-framework','test'],['Fra Microsoft, med TestClass/TestMethod','microsoft','framework','testclass','testmethod']],2);
T('P',1,'Test og debugging','[TestInitialize]','Metode, der kører FØR hver test. Fælles Arrange, frisk objekt hver gang.','`[TestInitialize] public void Init()` laver et nyt medlem med 10 klip',[['Kører før','før','inden'],['Hver eneste test','hver test','alle test','hver'],['Fælles Arrange / friske objekter','arrange','opsæt','klar','frisk']],2);
T('P',1,'Test og debugging','Debugging','Kør programmet linje for linje for at finde fejl eller forstå koden.','',[['Linje for linje','linje for linje','trin','skridt'],['Find fejl / forstå koden','fejl','forstå']],2);
T('P',1,'Test og debugging','Breakpoint','Rød prik (F9), hvor debuggeren stopper.','Sæt et breakpoint i LoadFromFile og se `parts` i Autos',[['Programmet stopper der','stop','pause'],['Når man debugger','debug'],['En rød prik på en linje','linje','sted','rød prik','prik']],2);
T('P',1,'Test og debugging','Step Over (F10)','Næste linje. Springer over metodekald (går ikke ind i dem).','',[['Næste linje','næste linje'],['Går ikke ind i metodekald','over','ikke ind','springer']],2);
T('P',1,'Test og debugging','Step Into (F11)','Næste linje, men går IND i metodekald.','',[['Næste linje','næste linje','linje'],['Går ind i metodekald','ind i','into','går ind']],2);
T('P',1,'Test og debugging','Locals / Autos','Locals viser variablernes værdier lige nu. Autos viser kun variabler omkring den aktuelle linje.','',[['Viser variabler','variab'],['Og deres værdier','værdi'],['Lige nu, mens man debugger','nu','aktuel','debug']],2);

/* --- Interfaces --- */
T('P',2,'Interfaces','Interface','Kontrakt med metodesignaturer, som en klasse implementerer. Navnet starter med I.','`IMemberRepository`',
  [['En kontrakt','kontrakt','aftale'],['Med metodesignaturer','metode','signatur','property'],['Som en klasse implementerer','implementer','skal have','skal indeholde']],2,
  {code:{p:'Skriv et public interface IRouteRepository med metoden SaveToFile, der ikke returnerer noget.',m:[['public\\s+interface\\s+IRouteRepository','public interface IRouteRepository'],['void\\s+SaveToFile\\s*\\(\\s*\\)\\s*;','void SaveToFile();']],s:'public interface IRouteRepository\n{\n    void SaveToFile();\n}'}});
T('P',2,'Interfaces','Implementere et interface','Klassen lover at lave alle interfacets metoder. Bedre ord end "arve fra".','`public class MemberRepository : IMemberRepository`',[['Lover at lave dem alle','alle','lave','lover','skal'],['Interfacets metoder','metode'],['Et interface','interface','kontrakt']],2,
  {code:{p:'Skriv klasse-linjen, hvor RouteRepository implementerer IRouteRepository.',m:[['class\\s+RouteRepository\\s*:\\s*IRouteRepository','class RouteRepository : IRouteRepository']],s:'public class RouteRepository : IRouteRepository'}});
T('P',2,'Interfaces','Interface vs. abstrakt klasse','Interface: ingen implementering, flere pr. klasse, alt public. Abstrakt klasse: delvis implementering, kun én, alle adgangsniveauer.','`MemberRepository : IMemberRepository` / `PunchCard : Membership`',
  [['Interface: ingen implementering','ingen implementering','ingen kode','kun signatur'],['En klasse kan have flere interfaces','flere','mange'],['Abstrakt klasse: delvis kode, kun én','delvis','kun én','kun en','arve fra én']],2);
T('P',2,'Interfaces','Constructor injection','Objektet får det, det skal bruge (fx et repository) ind gennem constructoren i stedet for selv at lave det.','`public VisitController(IMemberRepository memberRepo)`',[['Gennem constructoren','constructor','konstruktør'],['Gives udefra','ind','parameter','giver','udefra','sendes'],['Det objektet skal bruge','repository','afhængighed','objekt']],2);

/* --- Persistens --- */
T('P',2,'Persistens','Persistens','At gemme data, så de findes igen næste gang programmet kører.','`SaveToFile()` / `LoadFromFile()` med members.txt',
  [['At gemme data','gem','gemme','lagre'],['Så de findes næste gang','næste gang','lukke','genstart','fil','database']],2);
T('P',2,'Persistens','Stream','Forbindelse mellem program og fil (eller konsol). Data kan løbe begge veje.','`StreamWriter`, `StreamReader`',[['En forbindelse','forbindelse','strøm','kanal'],['Mellem program og fil','fil','konsol','program']],2);
T('P',2,'Persistens','StreamReader','Læser tekst fra en fil linje for linje.','`string? line = reader.ReadLine();`',[['Læser','læs'],['Tekst fra en fil','fil','tekst'],['Linje for linje','linje','readline']],2,
  {code:{p:'Åbn filen "members.txt" med en StreamReader i en using, og læs den første linje ind i line.',m:[['using\\s*\\(\\s*(StreamReader|var)\\s+reader\\s*=\\s*new\\s+StreamReader\\s*\\(\\s*"members\\.txt"\\s*\\)\\s*\\)','using (StreamReader reader = new StreamReader("members.txt"))'],['line\\s*=\\s*reader\\.ReadLine\\s*\\(\\s*\\)','line = reader.ReadLine()']],s:'using (StreamReader reader = new StreamReader("members.txt"))\n{\n    string? line = reader.ReadLine();\n}'}});
T('P',2,'Persistens','StreamWriter','Skriver tekst til en fil. Overskriver filen, medmindre append = `true`.','`writer.WriteLine(line)` i SaveToFile',[['Skriver','skriv'],['Tekst til en fil','fil','tekst'],['Overskriver (uden append)','overskriv','append']],2,
  {code:{p:'Skriv en using med en StreamWriter til "members.txt", der skriver m.MemberNumber som én linje.',m:[['using\\s*\\(\\s*(StreamWriter|var)\\s+writer\\s*=\\s*new\\s+StreamWriter\\s*\\(\\s*"members\\.txt"\\s*\\)\\s*\\)','using (StreamWriter writer = new StreamWriter("members.txt"))'],['writer\\.WriteLine\\s*\\(','writer.WriteLine(…)']],s:'using (StreamWriter writer = new StreamWriter("members.txt"))\n{\n    writer.WriteLine(m.MemberNumber);\n}'}});
T('P',2,'Persistens','using-statement','`using (...) { }` kalder `Dispose()` automatisk, når blokken forlades. Svarer til try-finally.','`using (StreamReader reader = new StreamReader("members.txt")) { }`',[['Kalder Dispose / lukker filen','dispose','lukker','frigiver','rydder op'],['Automatisk','automatisk','selv'],['Når blokken er færdig','blok','forlades','slut','idisposable']],2,
  {x:'using virker med klasser, der implementerer IDisposable, fx StreamReader og StreamWriter.'});
T('P',2,'Persistens','IDisposable','Interface med `Dispose()`. Implementeres af typer, der holder ressourcer (filer, forbindelser).','`StreamReader`',[['Et interface','interface'],['Med Dispose()','dispose'],['Til ressourcer som filer','ressource','fil','forbindelse','frigive']],2);
T('P',2,'Persistens','Split','Hugger en string i stykker ved en separator og giver et `string[]`.','`string[] parts = line.Split(\';\');`',[['Deler en string op','stykker','dele','opdel','hugger'],['Ved en separator','separator','tegn',';','semikolon'],['Giver et array','array','string[]']],2,
  {code:{p:'Del line op ved semikolon og gem resultatet i et string-array parts.',m:[['string\\s*\\[\\s*\\]\\s+parts\\s*=','string[] parts ='],['line\\.Split\\s*\\(\\s*\'\\s*;\\s*\'\\s*\\)|line\\.Split\\s*\\(\\s*"\\s*;\\s*"\\s*\\)','line.Split(\';\')']],s:'string[] parts = line.Split(\';\');'}});
T('P',2,'Persistens','Separator / delimiter','Tegnet, der adskiller felterne i en linje.','`;` i `M102;Sara Holm;22415507;8`',[['Et tegn','tegn'],['Adskiller felterne','adskil','mellem','skiller','felt','linje']],1);

/* --- Arkitektur og mønstre --- */
T('P',2,'Arkitektur og mønstre','Repository-mønstret','Et abstraktionslag mellem forretningslogik og datalager, så logikken ikke ved, hvordan data gemmes.','`IMemberRepository` + `MemberRepository`',
  [['Et lag imellem','lag','mellem','abstraktion'],['Står for data/lagring','data','gem','fil','lager','database'],['Logikken ved ikke hvordan','logik','ved ikke','skjul','controller']],2);
T('P',2,'Arkitektur og mønstre','Persistence ignorant','Logikken ved ikke, om data ligger i fil, SQL eller liste.','Skift tekstfilen ud med en database uden at røre VisitController',[['Ved ikke','ved ikke','kender ikke','ligegyldig'],['Hvor data ligger','fil','database','sql','hvor data']],2);
T('P',2,'Arkitektur og mønstre','Lag','Grov gruppe af klasser med samhørende ansvar. Højere lag kalder lavere.','View, ViewModel og Model i klatrehal-appen',
  [['En gruppe klasser','gruppe','samling','opdel'],['Med samme slags ansvar','ansvar','samhør'],['Højere lag kalder lavere','højere','lavere','kalder','bruger']],2);
T('P',2,'Arkitektur og mønstre','UML-pakkediagram','Diagram, der viser lag/pakker og afhængigheder (stiplet pil).','View ⇢ ViewModel ⇢ Model',[['Viser lag/pakker','lag','pakke'],['Og afhængigheder (stiplede pile)','afhængighed','pil','bruger']],2);
T('P',2,'Arkitektur og mønstre','Afhængighed (pakkediagram)','Stiplet pil, der peger mod den pakke, der afhænges af.','`View` ⇢ `ViewModel`',[['Stiplet','stiplet'],['Pil der peger','pil','peger'],['Mod det, der bruges','afhæng','bruger']],2);
T('P',2,'Arkitektur og mønstre','Low coupling','Få og svage afhængigheder mellem klasser, så ændringer ikke breder sig.','VisitController kender kun `IMemberRepository`',
  [['Afhængigheder','afhængig'],['Få og svage','få','lav','svag','mindre'],['Så ændringer ikke breder sig','ændring','skifte','udskift','breder']],2);
T('P',2,'Arkitektur og mønstre','High cohesion','En klasses ansvar hænger tæt sammen og er snævert.','MemberRepository gemmer og finder kun medlemmer',
  [['Klassens ansvar','ansvar','opgave'],['Hænger tæt sammen / snævert','hænger sammen','samme','fokus','én ting','snæver','kun']],2);
T('P',2,'Arkitektur og mønstre','Controller (GRASP)','Første objekt efter UI-laget, der modtager en systemoperation og delegerer den videre.','`VisitController.RegisterVisit(memberNumber)`',
  [['Modtager systemoperationen','systemoperation','modtager','koordiner','styrer'],['Første objekt efter UI','ui','brugerflade','vindue'],['Delegerer videre','delegere','videre','sender videre']],2);
T('P',2,'Arkitektur og mønstre','Information Expert','Giv ansvaret til den klasse, der har informationen.','Member har klippene, så Member har `UseClip()`',[['Ansvaret','ansvar'],['Til den der har informationen','information','ved','har data','viden']],2);
T('P',2,'Arkitektur og mønstre','Creator','Klasse B opretter A, hvis B indeholder, samler, optager eller bruger A tæt.','Et Hold opretter sine Tilmeldinger',[['Hvem der opretter','opret','laver','new'],['Den der indeholder/bruger tæt','indeholder','samler','bruger','optager']],2);
T('P',2,'Arkitektur og mønstre','Single Responsibility Principle','En klasse skal kun have ét ansvar, dvs. én grund til at ændre sig.','MemberRepository gemmer, VisitController styrer forløbet',
  [['Kun ét ansvar','ét ansvar','et ansvar','kun ét','enkelt ansvar','én opgave','en opgave','kun en ting'],['Én grund til at ændre sig','grund','ændre']],1);
T('P',2,'Arkitektur og mønstre','Observer-mønstret','Et subject holder en liste af observers og giver dem besked (Notify), når det ændrer sig. Lavere lag kan melde opad uden at kende de konkrete vinduer.','Når et hold bliver fuldt, får alle åbne vinduer besked',[['Giver besked','besked','notify','melde','informer'],['Når noget ændrer sig','ændr'],['Til en liste af observers','observer','abonn','liste','subject']],2);
T('P',3,'Arkitektur og mønstre','Designmønster','Navngiven, gennemprøvet løsning på et problem, der går igen.','Observer, Repository',[['En løsning','løsning'],['På et problem der går igen','problem','går igen','gentag','genbrug'],['Navngiven og gennemprøvet','navngiv','gennemprøvet','kendt']],2);

/* --- WPF og MVVM --- */
T('P',2,'WPF og MVVM','MVVM','Arkitekturmønster, der skiller GUI (View) fra logik (Model) med en ViewModel imellem. WPF\'s databinding binder dem. Mål: mindst mulig code-behind.','Mapperne Views, ViewModels og Models',[['View','view'],['ViewModel imellem','viewmodel','mellem'],['Model med logik/data','model','logik']],2);
T('P',2,'WPF og MVVM','View','Det, brugeren ser: struktur, layout og udseende. I WPF skrevet i XAML.','`ReceptionWindow.xaml`',[['Det brugeren ser','ser','brugeren','udseende','layout','gui'],['Skrevet i XAML','xaml']],1);
T('P',2,'WPF og MVVM','ViewModel','Mellemled mellem View og Model. Tilpasser modellens data til viewet og har interaktionslogikken. Kender ikke viewet.','`MemberViewModel` med `ClipsText = $"{ClipsLeft} klip tilbage"`',[['Mellemled','mellem','mellemled'],['Mellem View','view'],['Og Model/data','model','data']],2);
T('P',2,'WPF og MVVM','Model (MVVM)','Data og forretningslogik. Kender intet til GUI\'en.','`Member`, `MemberRepository`',[['Data og forretningslogik','data','forretningslogik','logik'],['Kender ikke GUI\'en','kender ikke','intet','ikke gui','ved ikke']],2);
T('P',2,'WPF og MVVM','XAML','Microsofts XML-variant til at beskrive brugerfladen. Case-sensitive.','`<Button Content="Registrer besøg" />`',[['Et XML-sprog','xml','sprog','markup'],['Beskriver brugerfladen','brugerflade','gui','vindue','ui']],2);
T('P',2,'WPF og MVVM','Code-behind','C#-filen (`.xaml.cs`), der hører til en XAML-fil og har logik og event handlers.','`ReceptionWindow.xaml.cs`',[['En C#-fil (.xaml.cs)','c#','xaml.cs','fil'],['Hører til en XAML-fil','xaml','vindue'],['Har event handlers/logik','event','logik','handler']],2);
T('P',2,'WPF og MVVM','Databinding','Binder to datakilder sammen og holder dem synkroniseret, så man slipper for event handlers i code-behind.','`Text="{Binding Name}"`',[['Binder sammen','bind','forbind'],['Holder dem synkroniseret','synkron','opdater','samme'],['GUI og data/property','kilde','property','gui','data']],2,
  {code:{p:'Skriv en TextBox i XAML, hvis Text er bundet til propertyen Name.',m:[['<\\s*TextBox','<TextBox'],['Text\\s*=\\s*"\\s*\\{\\s*Binding\\s+(Path\\s*=\\s*)?Name\\s*\\}\\s*"','Text="{Binding Name}"']],s:'<TextBox Text="{Binding Name}" />'}});
T('P',2,'WPF og MVVM','DataContext','Standardkilden for bindings i en kontrol. Nedarves til børn.','`DataContext = new MemberViewModel();`',[['Kilden for bindings','kilde','source','binding'],['Standard, nedarves til børn','standard','børn','nedarv']],2);
T('P',2,'WPF og MVVM','INotifyPropertyChanged','Interface med eventen `PropertyChanged`. Objektet bruger det til at fortælle UI\'et, at en property er ændret.','`public class MemberViewModel : INotifyPropertyChanged`',[['Et interface','interface'],['Med eventen PropertyChanged','propertychanged','event','besked','fortæl'],['Fortæller UI\'et om ændringer','ændret','opdater','ui']],2);
T('P',2,'WPF og MVVM','ObservableCollection<T>','Liste, der giver WPF besked, når elementer tilføjes eller fjernes. Melder IKKE om ændrede properties på elementerne.','`ObservableCollection<MemberViewModel> Members`',[['En liste','liste','collection'],['Giver WPF besked','besked','opdater','melder'],['Når elementer tilføjes/fjernes','tilføj','fjern']],2);
T('P',2,'WPF og MVVM','Command binding','At binde en knaps handling til en kommando i ViewModel\'en i XAML, i stedet for en Click-handler i code-behind.','`Command="{Binding RegisterVisitCommand}"`',[['En knaps handling','knap','handling','button'],['Bindes til en command','command','kommando','icommand'],['I ViewModel\'en, ikke Click','viewmodel','binding','i stedet for click']],2,
  {code:{p:'Skriv en Button i XAML, hvis Command er bundet til RegisterVisitCommand.',m:[['<\\s*Button','<Button'],['Command\\s*=\\s*"\\s*\\{\\s*Binding\\s+RegisterVisitCommand\\s*\\}\\s*"','Command="{Binding RegisterVisitCommand}"']],s:'<Button Content="Registrer besøg" Command="{Binding RegisterVisitCommand}" />'}});
T('P',2,'WPF og MVVM','ICommand','Interface, som en kommando-klasse implementerer: `Execute`, `CanExecute` og eventen `CanExecuteChanged`.','`public class RegisterVisitCommand : ICommand`',[['Et interface','interface'],['Execute','execute'],['CanExecute','canexecute']],2);
T('P',2,'WPF og MVVM','Class Library','Projekt med klasser til genbrug. Har ingen Main og kan ikke køres alene.','',[['Et projekt med klasser','projekt','klasser'],['Til genbrug','genbrug'],['Ingen Main, kan ikke køres alene','ingen main','kan ikke køres','ikke køre']],2);

/* --- DCD --- */
T('P',1,'DCD','Designklassediagram (DCD)','Klassediagram i software-perspektiv: rigtige klasser med typer, felter og metoder. Modsat domænemodellen (konceptuelt perspektiv).','Member, Visit, VisitController og IMemberRepository',
  [['Software-perspektiv / rigtige klasser','software','rigtige klasser','design','kode'],['Med typer, felter og metoder','felt','metode','attribut','operation','type'],['Et klassediagram','klassediagram','diagram']],2);
T('P',1,'DCD','Softwaredesignklasse','Klasse på designniveau: engelsk navn, attributter med type + operationer.','`Member` med `ClipsLeft : int`',[['På designniveau','design','software'],['Attributter med type','type'],['Operationer, engelske navne','operation','metode','engelsk']],2);
T('P',1,'DCD','Attribut (DCD)','Felt skrevet inde i kassen: `synlighed navn : type multiplicitet = startværdi {property}`.','`- _clipsLeft : int`',[['Et felt','felt'],['Med type','type'],['Synlighed og navn','kasse','synlighed','navn']],2);
T('P',1,'DCD','Operation (DCD)','Signaturen i kassen: `synlighed navn(parametre) : returtype`. Ikke en implementation.','`+ GetMember(memberNumber : string) : Member`',[['En signatur/metode','signatur','metode'],['Parametre og returtype','parametre','returtype'],['Ikke selve koden','ikke implementation','ikke kode','kun']],2);
T('P',1,'DCD','Synlighed','`+` public, `-` private, `#` protected, `~` package. Felt uden tegn = private, operation uden tegn = public.','`- _clipsLeft : int`, `+ UseClip()`',[['+ = public','+','plus','public'],['- = private','-','minus','private']],2);
T('P',1,'DCD','Navigerbarhed','Pilespidsen på en association: kilden har et felt af målets type. Kilden kender målet, ikke omvendt.','Visit → Member',[['Pilespidsen','pil','pilespids','retning'],['Kilden har et felt/reference','felt','kender','reference'],['Af målets type','type','mål']],2);
T('P',1,'DCD','Rollenavn','Teksten ved pilespidsen på en association = feltets navn.','`+ Visitor` på pilen fra Visit til Member',
  [['Ved pilens ende','pil','ende','pilespids','association'],['Bliver feltets navn','felt','property','navn']],2);
T('P',1,'DCD','Multiplicitet (DCD)','Hvor mange objekter der kan være i den anden ende: 1, *, 0..1, 1..*. I koden bliver * typisk til en liste.','`1` ved Member på pilen fra Visit',[['Hvor mange','hvor mange','antal'],['1, *, 0..1 …','1','*','0..1','stjerne','liste']],2);
T('P',1,'DCD','{readOnly}','Property string i DCD: attributten kan kun læses, ikke ændres.','`MemberNumber : string {readOnly}` svarer til `{ get; }`',[['Kan læses','læses','læse','read'],['Kan ikke ændres','ikke ændres','ikke sættes','kun get','ikke skrive']],2);
T('P',1,'DCD','Generalisering / realisering','Fuld streg med hul trekant = arver. Stiplet streg med hul trekant = implementerer et interface.','`PunchCard → Membership` / `MemberRepository ⇢ IMemberRepository`',[['Fuld streg: arv','arv','nedarv','generaliser'],['Stiplet streg: interface','implementer','interface','realiser'],['Hul trekant','trekant','stiplet','fuld']],2);
T('P',1,'DCD','Dependency (DCD)','Stiplet pil med åben spids: klassen bruger den anden uden at have et felt af den.','',[['Stiplet pil','stiplet'],['Bruger den anden klasse','bruger'],['Uden at have et felt af den','uden felt','ikke felt','intet felt']],2);
T('P',1,'DCD','Statisk model','Viser definitionen: klasser, felter, metodesignaturer. Ikke metodeindhold.','Designklassediagram',[['Klasser og struktur','klasser','definition','struktur'],['Ikke hvad der sker indeni','ikke indhold','ikke metodeindhold','ikke hvad der sker','signatur']],2);

/* --- SD --- */
T('P',1,'SD','Sekvensdiagram (SD)','Interaktionsdiagram, der viser hvilke beskeder (metodekald) objekterne sender til hinanden i tidsrækkefølge, inde i systemet.','SD for RegisterVisit',[['Beskeder/metodekald','besked','kald','metodekald'],['Mellem objekter','objekt'],['I tidsrækkefølge','tid','rækkefølge','oppefra']],2,
  {x:'SD er whitebox: man ser objekterne inde i systemet. SSD er blackbox: hele systemet er én kasse.'});
T('P',1,'SD','Dynamisk model','Viser logikken og metodernes indhold, dvs. hvad der sker. Interaktionsdiagrammer.','Sekvensdiagram',[['Viser hvad der sker','hvad der sker','logik','adfærd','indhold'],['Fx sekvensdiagram','sekvens','interaktion','sd']],1);
T('P',1,'SD','Livslinje','Den lodrette stiplede streg under kassen i et sekvensdiagram: objektets levetid.','Livslinjen under `:VisitController`',
  [['Lodret streg','lodret','streg','linje'],['Objektets levetid','levetid','lever','eksisterer']],2);
T('P',1,'SD','Besked (SD)','En pil mellem to livslinjer = et metodekald. Modtageren skal have metoden, afsenderen en reference til modtageren.','`UseClip()` fra `:VisitController` til `member:Member`',[['En pil','pil'],['= et metodekald','metodekald','kald','metode']],2);
T('P',1,'SD','Returbesked','Stiplet pil i modsat retning af kaldet = svaret/returværdien.','`count` tilbage fra `:MemberRepository`',[['Stiplet','stiplet'],['Svaret/returværdien','svar','retur','tilbage'],['Modsat retning af kaldet','modsat','retning']],2);
T('P',1,'SD','Aktiveringsboks','Den smalle bjælke på livslinjen: metoden er i gang. Valgfri.','',[['Smal bjælke på livslinjen','bjælke','boks','kasse','søjle'],['Metoden er i gang','i gang','kører','aktiv']],2);
T('P',1,'SD','create (SD)','Stiplet pil til en ny kasse = `new` + constructor. Kassen tegnes, hvor objektet oprettes.','`create(member)` til `:Visit`',[['Stiplet pil','stiplet','pil'],['= new + constructor','new','constructor','opret'],['Til en ny kasse','ny','kasse','objekt']],2);
T('P',1,'SD','loop / opt / alt','Rammer i et SD: loop = løkke, opt = if, alt = if-else (kun én af grenene).','`alt [ClipsLeft > 0] … [else]`',[['loop = løkke','loop','løkke','gentag'],['opt = if','opt','if','valgfri'],['alt = if-else','alt','else','gren']],2);

/* --- Git --- */
T('P',3,'Git','Git','Versionsstyring: gemmer historikken af koden som commits.','',[['Versionsstyring','version'],['Gemmer historik som commits','historik','commit','gemme']],2);
T('P',3,'Git','Commit','Ét gemt snapshot i Git med en besked.','',[['Et gemt snapshot','snapshot','gemt','øjebliksbillede','version'],['Med en besked','besked']],1);
T('P',3,'Git','Branch','Let pegepind til én commit, der flytter med ved ny commit. Bruges til at arbejde ved siden af main.','`git branch route-view`',[['En pegepind/gren','pege','gren','pointer'],['Til en commit','commit']],2);
T('P',3,'Git','Push / pull','Push sender lokale commits til GitHub. Pull henter ændringer fra remote ned lokalt.','`git pull`',[['Push sender op','push','send','op'],['Pull henter ned','pull','hent','ned']],2);
T('P',3,'Git','Merge conflict','Samme sted er ændret i begge branches. Rettes i hånden, så `git add` + `git commit`.','`<<<<<<< HEAD`',[['Samme sted ændret to steder','samme sted','samme linje','begge'],['I to branches','branch','ændret'],['Rettes i hånden','hånd','manuelt','rette']],2);

/* --- Delegates og events --- */
T('P',3,'Delegates og events','Delegate','En type, der beskriver en metodes signatur. En variabel af typen kan pege på en metode med den signatur og kalde den.','`public delegate decimal PriceRule(int clips);`',[['En type','type'],['Beskriver en metodesignatur','metode','signatur'],['Kan pege på og kalde en metode','pege','reference','kalde']],2);
T('P',3,'Delegates og events','Event','Et delegate-felt med `event` foran. Udefra må man kun `+=` og `-=`. Kun klassen selv udløser det.','`public event EventHandler? CourseFull;`',[['Bygger på en delegate','delegate'],['Udefra kun += og -=','+=','-=','abonn','tilmeld'],['Kun klassen selv udløser det','udløs','kun klassen','selv']],2,
  {code:{p:'Skriv et public event af typen EventHandler, der hedder CourseFull.',m:[['public\\s+event\\s+EventHandler\\??\\s+CourseFull','public event EventHandler CourseFull']],s:'public event EventHandler? CourseFull;'}});
T('P',3,'Delegates og events','Lambda-udtryk','En anonym delegate skrevet meget kortere: parametre `=>` krop.','`m => m.ClipsLeft == 0`',[['Anonym, kort metode','anonym','uden navn','kort','metode','delegate'],['Skrives med =>','=>','pil']],1,
  {code:{p:'Skriv et lambda-udtryk, der tager x og giver x * 2.',m:[['x\\s*=>\\s*x\\s*\\*\\s*2','x => x * 2']],s:'x => x * 2'}});

/* --- Computational Thinking (programmering) --- */
T('P',3,'Computational Thinking','Algoritme','Fremgangsmåde skrevet trin for trin (trin, valg, gentagelse, betingelser).','',[['Trin for trin','trin','fremgangsmåde','skridt'],['Med valg og gentagelser','valg','gentag','betingelse','rækkefølge']],1);

/* --- Kodelæsning (klatrehal) --- */
Q('P',1,'Kodelæsning','Hvorfor står der `this` foran memberRepo?',
  ['For at skelne feltet fra parameteren, der har samme navn','For at kalde forælderens constructor med parameteren','Fordi et felt altid skal have this foran sig i C#-kode','For at gøre feltet readonly, så det ikke kan ændres'],
  '`this.memberRepo` er feltet i objektet. `memberRepo` alene er parameteren. Uden `this` ville parameteren bare blive sat til sig selv.',
  {code:'private readonly IMemberRepository memberRepo;\npublic VisitController(IMemberRepository memberRepo)\n{\n    this.memberRepo = memberRepo;\n}'});
Q('P',2,'Kodelæsning','Controlleren får repositoriet ind gennem constructoren. Hvad hedder det?',
  ['Constructor injection','Constructor chaining','Constructor overloading','Creator'],
  'Constructor injection: objektet får sin afhængighed udefra. Controlleren kender kun interfacet, så man kan skifte repositoriet ud (low coupling).',
  {code:'public VisitController(IMemberRepository memberRepo)\n{\n    this.memberRepo = memberRepo;\n}'});
Q('P',1,'Kodelæsning','Hvad gør `(RouteColor)` på linjen?',
  ['Den laver tallet om til enum-typen RouteColor','Den kalder RouteColors constructor med tallet','Den tjekker, at tallet findes i RouteColor','Den laver tallet om til farvens navn som tekst'],
  'Det er en cast: værdien tvinges over i en anden type. Filen gemmer farven som et tal, så ved indlæsning skal tallet tilbage til enum.',
  {code:'route.Color = (RouteColor)int.Parse(parts[2]);'});
Q('P',1,'Kodelæsning','Hvad sker der, hvis den sidste linje i løkken mangler?',
  ['Løkken bliver uendelig, fordi line aldrig bliver null','Løkken stopper efter første runde, fordi line ikke opdateres','Programmet kaster en exception, når filen er læst til ende','Løkken kører 0 gange, fordi line er null fra starten'],
  'Betingelsen `line != null` ændrer sig kun, når der læses en ny linje. Uden `line = reader.ReadLine();` er line den samme hele tiden, og løkken stopper aldrig.',
  {code:'string? line = reader.ReadLine();\nwhile (line != null)\n{\n    string[] parts = line.Split(\';\');\n    members.Add(new Member(parts[1], parts[0]));\n    line = reader.ReadLine();\n}'});
Q('P',2,'Kodelæsning','Hvad gør `using` her?',
  ['Kalder Dispose, så filen lukkes, når blokken er færdig','Importerer System.IO, så StreamWriter kan bruges','Fanger fejl, hvis filen ikke findes, så intet crasher','Gør writer til et felt, der kan bruges i hele klassen'],
  'using-statement kalder `Dispose()` når blokken forlades, også ved fejl (svarer til try-finally). Det virker, fordi StreamWriter implementerer IDisposable.',
  {code:'using (StreamWriter writer = new StreamWriter("members.txt"))\n{\n    foreach (Member m in members)\n    {\n        writer.WriteLine($"{m.MemberNumber};{m.Name};{m.Phone};{m.ClipsLeft}");\n    }\n}'});
Q('P',1,'Kodelæsning','Hvad sker der, når medlemmet har 0 klip tilbage?',
  ['Exceptionen kastes, og clipsLeft bliver ikke talt ned','Exceptionen kastes, men clipsLeft bliver stadig -1','clipsLeft bliver talt ned først, så kastes exceptionen','Exceptionen fanges i metoden, som så kører videre'],
  '`throw` stopper metoden, så `clipsLeft--` når aldrig at køre. Fejlen fanges længere oppe med catch, fx i receptionens vindue.',
  {code:'public void UseClip()\n{\n    if (clipsLeft == 0)\n    {\n        throw new NoClipsLeftException();\n    }\n    clipsLeft--;\n}'});
Q('P',1,'Kodelæsning','Hvad betyder det, at MemberNumber kun har `get`?',
  ['Den kan læses udefra, men kun sættes i constructoren','Den kan sættes udefra, men kun læses inde i klassen','Den kan læses og sættes i klassen, men ikke udefra','Den kan aldrig få en værdi, så den er altid null'],
  'En auto-implemented property med kun `get` er read-only: værdien sættes én gang i constructoren. I DCD svarer det til `{readOnly}`.',
  {code:'public string MemberNumber { get; }'});
Q('P',2,'Kodelæsning','Hvorfor returnerer metoden en kopi af listen?',
  ['Indkapsling: udefra kan man ikke ændre repositoryets liste','Fordi en List skal kopieres, før den kan returneres','Så ændringer i kopien også rammer repositoryets egen liste','Så kopien automatisk bliver gemt i members.txt'],
  'Hvis man gav selve listen ud, kunne andre klasser tilføje eller slette medlemmer uden om repositoriet. Kopien beskytter den interne liste.',
  {code:'public List<Member> GetAllMembers()\n{\n    List<Member> copy = new List<Member>(members);\n    return copy;\n}'});
Q('P',2,'Kodelæsning','Hvad betyder `: IMemberRepository`?',
  ['MemberRepository lover at have alle interfacets metoder','MemberRepository arver felter og kode fra IMemberRepository','MemberRepository har et felt af typen IMemberRepository','MemberRepository må override metoder i IMemberRepository'],
  'Kolon efter klassenavnet bruges både til nedarvning og interfaces. Står der et I-navn, er det et interface, og klassen lover at lave alle metoderne.',
  {code:'public class MemberRepository : IMemberRepository'});
Q('P',1,'Kodelæsning','Hvornår kører Init()?',
  ['Før hver eneste test','Én gang, før alle testene','Efter hver eneste test','Én gang, når testklassen oprettes'],
  '`[TestInitialize]` kører før hver test, så hver test får et nyt medlem med 10 klip (fælles Arrange).',
  {code:'[TestInitialize]\npublic void Init()\n{\n    member = new Member("Sara Holm", "M102");\n    member.ClipsLeft = 10;\n}'});
Q('P',1,'Kodelæsning','Hvad gør linjen?',
  ['Tjekker, at ClipsLeft er 9. Ellers fejler testen','Sætter ClipsLeft til 9, så testen kan køre videre','Trækker 9 klip fra member.ClipsLeft','Returnerer true eller false til testen'],
  'Assert-trinnet i AAA: den tjekker resultatet og ændrer ingenting. Forventet værdi står først (9), den faktiske bagefter (member.ClipsLeft).',
  {code:'Assert.AreEqual(9, member.ClipsLeft);'});
Q('P',1,'Kodelæsning','Hvad indeholder `parts[1]`?',
  ['Sara Holm','M102','22415507','8'],
  'Index starter ved 0: parts[0] = M102, parts[1] = Sara Holm, parts[2] = 22415507, parts[3] = 8.',
  {code:'string line = "M102;Sara Holm;22415507;8";\nstring[] parts = line.Split(\';\');'});
Q('P',2,'Kodelæsning','Hvilken GRASP-rolle har klassen?',
  ['Controller','Information Expert','Creator','Repository'],
  'VisitController er første objekt efter UI\'et. Den modtager systemoperationen RegisterVisit og delegerer arbejdet til repositoriet og medlemmet.',
  {code:'public void RegisterVisit(string memberNumber)\n{\n    Member member = memberRepo.GetMember(memberNumber);\n    member.UseClip();\n    visits.Add(new Visit(member));\n}'});
Q('P',1,'Kodelæsning','Hvad hedder det, at Visit har to constructors?',
  ['Constructor overloading','Constructor chaining','Override','Polymorfi via nedarvning'],
  'Samme navn, forskellige parametre. Den første bruges til nye besøg (dagens dato). Den anden bruges ved indlæsning fra fil, så den gamle dato bevares.',
  {code:'public Visit(Member visitor)\npublic Visit(Member visitor, DateTime date)'});
Q('P',1,'Kodelæsning','Hvilken slags programflow er det?',
  ['Forgrening','Løkke','Sekvens','Exception handling'],
  'switch tjekker én værdi (Color) mod faste muligheder (case). Det er forgrening, ligesom if-else.',
  {code:'switch (route.Color)\n{\n    case RouteColor.Green:\n        text = "Let";\n        break;\n    case RouteColor.Black:\n        text = "Meget svær";\n        break;\n}'});
Q('P',2,'Kodelæsning','Hvorfor er GetPrice skrevet med `override`?',
  ['GetPrice er abstrakt i Membership, så PunchCard skal lave sin egen','PunchCard laver en GetPrice med andre parametre end Membership','PunchCard implementerer GetPrice fra interfacet Membership','GetPrice er static i Membership og skal kopieres til PunchCard'],
  'En abstrakt metode har ingen krop. Alle ikke-abstrakte børn skal override den. Det er polymorfi: samme kald, forskellig pris.',
  {code:'public class PunchCard : Membership\n{\n    public override decimal GetPrice()\n    {\n        return 900;\n    }\n}'});

/* --- Diagrammer (programmering) --- */
const DIAG = ['Systemsekvensdiagram (SSD)','Sekvensdiagram (SD)','Designklassediagram (DCD)','Domænemodel','Use case-diagram','Objektmodel','Pakkediagram'];
const diag = (right) => [right, ...DIAG.filter(d => d !== right)].slice(0, 4);
Q('P',1,'SD','Hvilket diagram er det?',diag('Sekvensdiagram (SD)'),'Flere objekter med livslinjer og metodekald imellem. Det er inde i systemet (whitebox), så det er et SD, ikke et SSD.',{img:'img/sd-create.png'});
Q('P',1,'SD','Hvad betyder den stiplede pil `create(member)`?',['Et nyt Visit-objekt oprettes (new + constructor)','VisitController kalder metoden create på Visit','Visit sender member tilbage som returværdi','VisitController afhænger af Visit uden at kalde den'],'create-pilen er stiplet og peger på selve kassen, som tegnes der, hvor objektet oprettes. I koden: `new Visit(member)`.',{img:'img/sd-create.png'});
Q('P',1,'SD','Hvad kaldes den smalle bjælke på `:VisitController`s livslinje?',['Aktiveringsboks','Livslinje','Interaktionsramme','Systemgrænse'],'Aktiveringsboksen viser, at metoden (RegisterVisit) er i gang. Livslinjen er den stiplede streg.',{img:'img/sd-create.png'});
Q('P',1,'SD','Hvad står `member =` foran GetMember for?',['Returværdien fra GetMember gemmes i variablen member','Der oprettes et nyt Member-objekt, der hedder member','member sendes med som argument til GetMember','member er et felt i MemberRepository, der sættes'],'Man kan skrive returværdien på selve kaldet i stedet for at tegne en stiplet returpil.',{img:'img/sd-create.png'});
Q('P',1,'SD','Hvad betyder rammen `loop [for hvert medlem i members]`?',['WriteLine kaldes én gang for hvert medlem','WriteLine kaldes kun, hvis der er medlemmer','Kun det første medlem i members bliver skrevet','Alle medlemmer skrives i én WriteLine'],'loop = løkke med en betingelse i [ ]. opt = måske (if). alt = enten-eller (if-else).',{img:'img/sd-loop.png'});
Q('P',1,'SD','Hvad viser den stiplede pil `count` nederst?',['Returværdien fra GetCount','Et kald til metoden count','Et nyt count-objekt oprettes','En systemhændelse fra aktøren'],'Returbeskeder er stiplede og går modsat kaldet.',{img:'img/sd-loop.png'});
Q('P',1,'SD','Hvad betyder `alt`-rammen?',['UseClip hvis ClipsLeft > 0, ellers MarkForRenewal','Først UseClip og bagefter MarkForRenewal','UseClip gentages, så længe ClipsLeft > 0','UseClip sker måske, og der er ingen anden gren'],'alt = if-else. Den stiplede linje deler grenene, og kun én af dem kører.',{img:'img/sd-alt.png'});
Q('P',1,'SD','Hvad viser pilen `CheckCard()` fra :VisitController tilbage til sig selv?',['VisitController kalder sin egen metode CheckCard','En returbesked fra CheckCard til VisitController','VisitController opretter et nyt CheckCard-objekt','En løkke, hvor CheckCard gentages'],'Pilen starter og slutter på samme livslinje. Objektet kalder en af sine egne metoder.',{img:'img/sd-alt.png'});
Q('P',1,'DCD','Hvilket diagram er det?',diag('Designklassediagram (DCD)'),'Attributterne har typer, der er metoder med parametre, og associationerne har pilespidser og rollenavne. Det er software-perspektiv, altså DCD.',{img:'img/dcd.png'});
Q('P',1,'DCD','Hvad betyder `+ Visitor` ved pilen fra Visit til Member?',['Visit får en property Visitor af typen Member','Member får en property Visitor af typen Visit','Member får en metode, der hedder Visitor()','Associationen mellem dem hedder Visitor'],'Rollenavnet ved pilespidsen bliver feltets/propertyens navn i kildeklassen. I koden: `public Member Visitor { get; }` i Visit.',{img:'img/dcd.png'});
Q('P',1,'DCD','Pilen peger fra Visit til Member. Hvad betyder det?',['Visit kender sit Member, men Member kender ikke sine besøg','Member kender sine besøg, men Visit kender ikke sit Member','Visit og Member kender begge hinanden','Visit arver fra Member'],'Navigerbarhed: kun kilden har en reference til målet.',{img:'img/dcd.png'});
Q('P',1,'DCD','Hvorfor står `- _clipsLeft : int` lige over `+ ClipsLeft : int`?',['_clipsLeft er backing field for propertyen ClipsLeft','_clipsLeft er en parameter til propertyen ClipsLeft','_clipsLeft er static og deles af alle medlemmer','Det samme felt står to gange, og det er en fejl'],'Det private felt gemmer værdien, og den offentlige property styrer adgangen. Backing field skrives lige over sin property.',{img:'img/dcd.png'});
Q('P',1,'DCD','Hvad betyder den stiplede streg med hul trekant fra MemberRepository?',['MemberRepository implementerer IMemberRepository','MemberRepository arver fra IMemberRepository','MemberRepository bruger IMemberRepository uden et felt','IMemberRepository er en del af MemberRepository'],'Stiplet + hul trekant = realisering (implementerer interface). Fuld + hul trekant = generalisering (arv).',{img:'img/dcd.png'});
Q('P',1,'DCD','Hvad betyder det, at `MaxClips` er understreget?',['Den er static','Den er private','Den er abstrakt','Den er read-only'],'Understreget = static (hører til klassen). Kursiv = abstrakt. `-` = private. `{readOnly}` = kan kun læses.',{img:'img/dcd-notation.png'});
Q('P',1,'DCD','Hvad betyder kursiv skrift på `GetPrice()` i Membership?',['Metoden er abstrakt: ingen krop, børn skal override den','Metoden er virtual: børn må override den, hvis de vil','Metoden er static: den hører til klassen, ikke objektet','Metoden er protected: kun klassen og børnene må bruge den'],'Kursiv i UML = abstrakt. Klassen er også markeret «abstract», og både PunchCard og MonthlyPass har deres egen GetPrice().',{img:'img/dcd-notation.png'});
Q('P',1,'DCD','Hvad betyder `#` foran CalculateDiscount()?',['protected: klassen selv og dens børn må bruge den','private: kun klassen selv må bruge den','public: alle klasser må bruge den','package: kun klasser i samme pakke må bruge den'],'`+` public, `-` private, `#` protected, `~` package.',{img:'img/dcd-notation.png'});
Q('P',1,'DCD','Hvordan bliver pilen fra Route til RouteColor til kode?',['En property `public RouteColor Color` i Route','En property `public Route Color` i RouteColor','En liste `List<RouteColor> Color` i Route','Route arver fra enum-typen RouteColor'],'Navigerbar association med rollenavn `+ Color` og multiplicitet 1 = én property af typen RouteColor.',{img:'img/dcd-notation.png'});
Q('P',2,'Arkitektur og mønstre','Hvilket diagram er det?',diag('Pakkediagram'),'Pakker (lagene View, ViewModel og Model) med klasser i og stiplede pile imellem.',{img:'img/pakke.png'});
Q('P',2,'Arkitektur og mønstre','Hvad betyder de stiplede pile?',['Afhængighed: View bruger ViewModel, ViewModel bruger Model','Afhængighed: Model bruger ViewModel, ViewModel bruger View','Arv: ViewModel arver fra View, og Model fra ViewModel','Rækkefølge: View oprettes først, så ViewModel, så Model'],'Afhængigheden peger mod den pakke, der bliver brugt. Højere lag kalder lavere, ikke omvendt.',{img:'img/pakke.png'});
const ARROWS = ['Association (domænemodel)','Navigerbar association (DCD)','Generalisering / nedarvning','Realisering: implementerer interface','Afhængighed (dependency)','Komposition','Associationsklasse'];
const arrow = (right) => [right, ...ARROWS.filter(a => a !== right).sort(() => Math.random() - .5)].slice(0, 4);
Q('P',1,'DCD','Hvad betyder stregen?',arrow('Navigerbar association (DCD)'),'Fuld streg med åben pilespids: Visit har en property (Visitor) af typen Member.',{img:'img/pil-navigerbar.png'});
Q('P',1,'DCD','Hvad betyder stregen?',arrow('Generalisering / nedarvning'),'Fuld streg med hul trekant mod forælderen: PunchCard arver fra Membership.',{img:'img/pil-generalisering.png'});
Q('P',1,'DCD','Hvad betyder stregen?',arrow('Realisering: implementerer interface'),'Stiplet streg med hul trekant mod interfacet: MemberRepository implementerer IMemberRepository.',{img:'img/pil-realisering.png'});
Q('P',1,'DCD','Hvad betyder stregen?',arrow('Afhængighed (dependency)'),'Stiplet streg med åben pilespids: RouteWindow bruger RouteController uden at have et felt af den.',{img:'img/pil-afhaengighed.png'});

/* ============ SYSTEMUDVIKLING ============ */

/* --- Analyse og krav --- */
T('S',1,'Analyse og krav','Analyse','Fasen, hvor man sammen med virksomheden observerer, afstemmer og dokumenterer forretningens adfærd og information, før design og implementering.','',[['Observer, afstem, dokumentér','observer','afstem','dokumenter','forstå'],['Forretningen/virksomheden','forretning','virksomhed','domæne'],['Før design og kode','før design','før kode','hvad']],2);
T('S',1,'Analyse og krav','Design','Fasen, hvor systemets indre opbygning fastlægges (whitebox).','',[['Systemets indre opbygning','indre','opbygning','hvordan','bygget'],['Whitebox','whitebox','system']],1);
T('S',1,'Analyse og krav','Artefakt','Et dokument, en model eller et produkt, der dokumenterer viden og beslutninger, alle kan være enige om. Findes som analyse-, design- og implementeringsartefakter.','Domænemodel, SSD, DCD, koden',[['Dokument, model eller produkt','dokument','model','produkt','diagram'],['Dokumenterer viden og beslutninger','viden','beslutning','dokumenter']],2);
T('S',1,'Analyse og krav','Blackbox-perspektiv','Man ser kun systemets ydre adfærd (input → output), ikke hvordan det virker indeni. Analysens perspektiv.','SSD: hele systemet er én kasse',[['Kun ydre adfærd (input/output)','ydre','udefra','input','output'],['Ikke hvordan det virker indeni','ikke indeni','ikke hvordan','skjult','kun']],2);
T('S',1,'Analyse og krav','Whitebox-perspektiv','Man ser hele maskineriet: hvordan systemet er bygget op indeni. Design og implementering.','SD: objekterne inde i systemet',[['Ser hvordan det er bygget indeni','indeni','indre','maskineri','bygget'],['Design og implementering','design','implementering','hvordan']],2);
T('S',1,'Analyse og krav','Systemets grænse','Skellet mellem det, der er inde i systemet, og det, der er udenfor (aktørerne).','Kassen "Klatrehal-system" i UCD\'et',[['Et skel','skel','grænse','mellem'],['Inde vs. ude (aktørerne)','inde','udenfor','aktør']],2);
T('S',2,'Analyse og krav','Krav','En beskrivelse af, hvad kunden ønsker, systemet skal kunne eller opfylde. Samles i en kravspecifikation.','',[['Hvad kunden ønsker','kunde','ønsker','ønske'],['Hvad systemet skal kunne','kunne','opfylde','skal']],2);
T('S',2,'Analyse og krav','Funktionelle krav','Hvad systemet skal gøre (features). Beskrives i use cases.','Registrer besøg',[['Hvad systemet skal gøre','gøre','kunne','funktion','feature'],['Beskrives i use cases','use case']],1);
T('S',2,'Analyse og krav','Ikke-funktionelle krav','Kvaliteter og begrænsninger: brugervenlighed, ydelse, pålidelighed osv.','Et besøg skal kunne registreres på under 5 sekunder',[['Kvaliteter og begrænsninger','kvalitet','begrænsning','hvor godt'],['Fx brugervenlighed, ydelse','brugervenlig','ydelse','pålidelig','performance','sikkerhed']],1);
T('S',2,'Analyse og krav','FURPS+','Kategorisering af krav: Functional, Usability, Reliability, Performance, Supportability + (implementation, interface, operations, packaging, legal).','',
  [['Functional','functional','funktionel'],['Usability','usability','brugervenlig'],['Reliability','reliability','pålidelig'],['Performance','performance','ydelse'],['Supportability','supportability','vedligehold']],3);
T('S',1,'Analyse og krav','Iterativ tilgang','Krav og modeller forfines løbende i korte iterationer gennem tidlig programmering og test.','Sprint 1: Registrer besøg. Sprint 2: Sælg klippekort',[['Løbende i iterationer','løbende','gentag','iteration','runder'],['Korte, med tidlig kode og test','kort','små','tidlig'],['Krav og modeller forfines','forfin','forbedr','tilpas']],2,
  {x:'Modsat vandfaldstilgangen, hvor alle krav fastlægges før udviklingen starter.'});
T('S',1,'Analyse og krav','Vandfaldstilgang','Alle krav fastlægges før udviklingen starter. Fører til ubrugte features.','',[['Alle krav først','alle krav','før','først'],['Før udviklingen starter','starter','udvikling','fastlæg']],2);
T('S',1,'Analyse og krav','Domæneekspert','Person i virksomheden med viden om domænet. Dem du afstemmer med.','Klatrehallens daglige leder',[['En person i virksomheden','person','medarbejder'],['Med viden om domænet','viden','ekspert','domæne','virksomhed','forretning']],2);
T('S',1,'Analyse og krav','Oversættelsestabel','Tabel dansk → engelsk for domænets termer, når virksomhedens sprog er dansk, men design og kode er på engelsk.','Klippekort → PunchCard',[['Dansk til engelsk','dansk','engelsk','oversæt'],['En tabel over termerne','tabel','termer','ord']],2);

/* --- Use case --- */
T('S',1,'Use case','Aktør','En rolle (person, organisation, software, maskine), der har adfærd i forhold til systemet.','Receptionisten',
  [['En rolle','rolle'],['Person, system, maskine …','person','organisation','system','maskine','bruger'],['Har adfærd ift. systemet','adfærd','bruger systemet','interager']],2);
T('S',1,'Use case','Primær aktør','Aktør, der bruger systemet direkte for at få sine mål opfyldt.','Receptionisten',[['Bruger systemet direkte','direkte','bruger'],['For at nå sit mål','mål']],2);
T('S',1,'Use case','Understøttende aktør','Leverer en ydelse til systemet, ofte et andet computersystem.','Betalingsservicen',[['Leverer en ydelse','leverer','ydelse','service','hjælper'],['Ofte et andet system','system','computer']],2);
T('S',1,'Use case','Offstage-aktør','Har interesse i use casen, men er hverken primær eller understøttende.','Klatrehallens forsikringsselskab',[['Har en interesse','interesse'],['Hverken primær eller understøttende','hverken','ikke primær','ikke direkte','udenfor']],2);
T('S',1,'Use case','Use case','Et tekstdokument, der beskriver, hvordan en aktør bruger systemet for at nå et mål, som ét eller flere scenarier.','Registrer besøg',
  [['En aktør bruger systemet','aktør','bruger'],['For at nå et mål','mål'],['Beskrevet som tekst/scenarier','tekst','beskriv','scenarie']],2);
T('S',1,'Use case','Use case-diagram (UCD)','UML-diagram med aktører (tændstikmænd), use cases (ovaler), systemgrænse (kasse) og streger imellem.','Receptionist ↔ Registrer besøg',
  [['Aktører','aktør','tændstik'],['Use cases som ovaler','use case','oval'],['Systemgrænsen som kasse','systemgrænse','kasse','grænse']],2);
T('S',1,'Use case','Use Case Model (UCM)','Paraplybetegnelse for analyse-artefakterne, der beskriver adfærd: aktører, use cases, use case-diagram, SSD, SOC. Fanger de funktionelle krav.','',[['Aktører, use cases, SSD, SOC','aktør','use case','ssd','soc'],['Beskriver adfærd/funktionelle krav','adfærd','funktionelle krav','analyse']],2);
T('S',1,'Use case','Scenarie','En bestemt sekvens af trin mellem aktør og system for at nå et mål. Også kaldet use case-instans.','',[['En sekvens af trin','trin','sekvens','forløb'],['Mellem aktør og system','aktør','system'],['For at nå et mål','mål']],2);
T('S',1,'Use case','Hovedscenarie','Det scenarie, hvor alt går godt, og aktøren når sit mål. Uden forgreninger, 3-10 nummererede trin.','Receptionisten skriver medlemsnummeret, systemet trækker et klip og viser klip tilbage',
  [['Alt går godt','alt går godt','succes','happy','uden fejl','går som det skal'],['Nummererede trin','trin','nummer'],['Aktøren når sit mål','mål']],2);
T('S',1,'Use case','Udvidelser','Alternative succes- og fejlscenarier som forgreninger fra hovedscenariet. Noteres 3a, 3b, *a. Har en betingelse og en håndtering.','2a: Medlemsnummeret findes ikke',[['Alternative/fejlscenarier','alternativ','fejl','forgren'],['Forgrener fra hovedscenariet','hovedscenari'],['Fx 3a med betingelse og håndtering','3a','betingelse','håndtering']],2);
T('S',1,'Use case','Trin','Ét punkt i et scenarie: en handling fra aktøren, en respons fra systemet eller en ydre hændelse.','',[['Ét punkt i et scenarie','punkt','skridt'],['Handling, respons eller hændelse','handling','respons','hændelse']],2);
T('S',1,'Use case','Fully-dressed','Use case-format med alle trin og variationer i detaljer og felter som før- og efter-tilstand. Det format, vi bruger.','',[['Alle detaljer','alle','detaljer','detaljeret'],['Med felter og udvidelser','trin','felter','før','efter','udvidelser']],2,
  {x:'Brief = kort resumé på ét afsnit. Casual = uformelt, flere afsnit. Fully-dressed = alt i detaljer.'});
T('S',1,'Use case','Brief','Kort resumé på ét afsnit, typisk af hovedscenariet. Tidlig kravanalyse.','',[['Kort resumé, ét afsnit','kort','resumé','ét afsnit','et afsnit'],['Af hovedscenariet, tidligt','hovedscenari','tidlig']],2);
T('S',1,'Use case','Interessenter (i use case)','Dem, use casen betyder noget for, og hvad de vil have. Afgrænser, hvad systemet skal gøre.','',[['Dem use casen betyder noget for','betyder noget','interesse','vil have'],['Afgrænser systemet','afgræns','hvad systemet']],1);
T('S',1,'Use case','Mål (use case)','Det forretningsmæssige formål med handlingen.','Medlemmet skal ind og klatre',[['Formålet','formål','hvorfor'],['Forretningsmæssigt','forretning']],1);
Q('S',1,'Use case','Hvilket diagram er det?',diag('Use case-diagram'),'Aktører som tændstikmænd, use cases som ovaler og systemgrænsen som en kasse.',{img:'img/ucd.png'});
Q('S',1,'Use case','Hvad er den store kasse, der hedder Klatrehal-system?',['Systemgrænsen','En aktør','En pakke','En use case'],'Alt inde i kassen er systemets use cases. Aktørerne står udenfor.',{img:'img/ucd.png'});
Q('S',1,'Use case','Hvad er Betalingsservice til højre?',['Understøttende aktør','Primær aktør','Offstage-aktør','Use case'],'Det er et andet system, som klatrehallens system bruger (til betaling). Den primære aktør (Receptionist) er den, der vil nå et mål.',{img:'img/ucd.png'});
Q('S',1,'Use case','Hvor mange use cases har Receptionisten?',['3','1','2','4'],'Registrer besøg, Sælg klippekort og Opret hold. Opret rute hører til Rutebyggeren.',{img:'img/ucd.png'});

/* --- SSD --- */
T('S',1,'SSD','Systemsekvensdiagram (SSD)','Tegning af systemhændelser og returværdier mellem aktør og system (blackbox) for ét scenarie i en use case.','SSD for Registrer besøg',
  [['Aktør og system','aktør'],['Systemhændelser','hændelse','besked','input','kald'],['Systemet som én kasse (blackbox)','blackbox','black box','udefra','én kasse','en kasse'],['For ét scenarie','scenarie','use case']],2,
  {x:'SSD er blackbox: hele systemet er én kasse. SD er whitebox: man ser objekterne indeni.'});
T('S',1,'SSD','Systemhændelse','Input fra en aktør, der krydser systemgrænsen. En besked i SSD\'et, navngivet med verbum og hensigt.','`registrerBesøg()`',
  [['Input/besked','input','besked'],['Fra en aktør','aktør'],['Krydser systemgrænsen','grænse','systemgrænse','ind i systemet','krydser']],2);
T('S',1,'SSD','Systemoperation','Den operation i systemet, der håndterer en systemhændelse. Alle tilsammen = systemets offentlige interface.','',[['En operation i systemet','operation','håndter'],['Håndterer en systemhændelse','systemhændelse','hændelse']],2);
T('S',1,'SSD','Returværdi (SSD)','Stiplet pil fra system til aktør med det, systemet svarer. Udelades, hvis intet kommer tilbage. Kaldes også systemrespons.','klip tilbage',[['Stiplet pil','stiplet','pil'],['Systemets svar','svar','tilbage','respons'],['Fra system til aktør','system','aktør']],2);
T('S',1,'SSD','Loop-ramme (SSD)','Kasse i et SSD rundt om trin, der gentages, med betingelsen i [ ].','`loop [flere deltagere]`',[['Gentagelse','gentag','loop','løkke'],['En ramme rundt om','kasse','ramme','rundt om'],['Betingelse i [ ]','betingelse','[']],2);
Q('S',1,'SSD','Hvilket diagram er det?',diag('Systemsekvensdiagram (SSD)'),'Én aktør og hele systemet som én kasse (:System). Systemhændelser går ind, returværdier kommer stiplet tilbage.',{img:'img/ssd.png'});
Q('S',1,'SSD','Hvad kaldes den stiplede pil `navn, antal klip tilbage`?',['Returværdi','Systemhændelse','Systemoperation','create-besked'],'Systemhændelser er fuld streg fra aktøren. Det, systemet svarer, er en stiplet pil tilbage.',{img:'img/ssd.png'});
Q('S',1,'SSD','Hvorfor er hele systemet tegnet som én kasse `:System`?',['Blackbox: vi ser kun, hvad der går ind og ud, ikke indeni','Whitebox: alle systemets objekter er samlet i én kasse','Fordi systemet kun har én klasse, der hedder System','Fordi systemet selv er en aktør, der svarer aktøren'],'SSD laves i analysen. Hvordan systemet løser det indeni, kommer først i design (SD).',{img:'img/ssd.png'});
Q('S',1,'SSD','Hvor mange systemhændelser er der i diagrammet?',['3','2','5','6'],'opretHold, tilmeld og afslutTilmelding. De stiplede pile er returværdier og tæller ikke med.',{img:'img/ssd-loop.png'});
Q('S',1,'SSD','Hvad betyder rammen `loop [flere deltagere]`?',['tilmeld gentages for hver deltager','tilmeld sker kun, hvis der er flere deltagere','Systemet tilmelder selv alle deltagere på én gang','Aktøren vælger én af flere deltagere'],'Loop-rammen omkranser de trin, der gentages, med betingelsen i [ ].',{img:'img/ssd-loop.png'});
Q('S',1,'SOC','Hvilken systemoperation ville man skrive en SOC til for at beskrive, at en deltager kommer på holdet?',['tilmeld(medlemsnummer)','pladser tilbage','deltagerliste','opretHold(navn, dato, pladser)'],'En SOC skrives til en systemoperation, altså en systemhændelse fra SSD\'et, ikke til en returværdi.',{img:'img/ssd-loop.png'});

/* --- SOC --- */
T('S',1,'SOC','Systemoperationskontrakt (SOC)','Beskriver, hvad én systemoperation fra SSD\'et ændrer i domænemodellens objekter. Felter: operation, krydsreference, før- og efter-betingelse.','SOC for registrerBesøg()',
  [['Til én systemoperation','systemoperation','operation'],['Før-betingelser','før','precondition'],['Efter-betingelser / ændringer','efter','postcondition','ændre','domænemodel']],2);
T('S',1,'SOC','Før-betingelse','Hvad der skal være sandt før operationen. Kun det ikke-oplagte.','Medlemmet er fundet med findMedlem',[['Før operationen','før'],['Skal være sandt','sandt','gælde','skal være','opfyldt']],2);
T('S',1,'SOC','Efter-betingelse','Hvad der er ændret i domænemodellens objekter efter operationen: objekt oprettet/slettet, attribut ændret, association dannet/brudt. Skrives i datid.','Et Besøg b blev oprettet. b blev associeret med klippekortet. antalKlip blev talt én ned.',
  [['Efter operationen','efter'],['Oprettet / ændret / associeret','oprettet','slettet','ændret','associer','dannet','brudt']],2);
T('S',1,'SOC','Krydsreference','Feltet i en SOC, der siger, hvilken use case operationen hører til.','Use case: Registrer besøg',[['Henviser til use casen','use case','hører til','felt','henvis']],1);
T('S',1,'SOC','Systemets tilstand','Alle systemets objekter, forbindelserne mellem dem og værdierne på deres attributter = objektmodellen. Før/efter en systemoperation viser efter-betingelserne.','',[['Alle objekter','objekt'],['Forbindelser og værdier','forbindelse','association','værdi','attribut'],['= objektmodellen, før/efter','objektmodel','før','efter']],2);

/* --- Domænemodel --- */
T('S',1,'Domænemodel','Domænemodel','Visuel "ordbog" over domænets begreber: konceptuelle klasser, attributter og associationer. Statisk. Ikke softwareklasser.','Medlem, Klippekort, Besøg, Rute',
  [['Domænets begreber (konceptuelt)','begreb','konceptuel','forretning','domæne','virkelighed'],['Klasser','klasse'],['Attributter og associationer','attribut','association','relation']],2);
T('S',1,'Domænemodel','Konceptuel klasse','En klasse i en domænemodel, der repræsenterer et forretningsbegreb. Navneord i ental, kun attributnavne.','Klippekort',
  [['Et forretningsbegreb','forretningsbegreb','begreb','forretning','domæne','virkelighed'],['Kun attributnavne, ingen typer/metoder','ingen type','kun attribut','ingen operation','ingen metode','navneord']],1,
  {x:'Konceptuel klasse (domænemodel): forretningsbegreb, kun attributnavne. Softwareklasse (DCD): typer og metoder, engelske navne.'});
T('S',1,'Domænemodel','Softwareklasse','Klasse, der repræsenterer information i systemet. Hører til designklassediagrammet (DCD), ikke domænemodellen.','`PunchCard`',[['Information i systemet/koden','system','software','kode'],['Hører til DCD\'et','dcd','design']],2);
T('S',1,'Domænemodel','Attribut (domænemodel)','En egenskab angivet i en klasse, kun med navn i domænemodellen.','antalKlip',[['En egenskab','egenskab','værdi'],['Kun navnet, ingen type','navn','ingen type','kun navn']],1);
T('S',1,'Domænemodel','Association','En meningsfuld relation mellem to klasser (mellem deres objekter), tegnet som en streg.','Medlem "køber" Klippekort',
  [['En meningsfuld relation','relation','forbindelse','sammenhæng'],['Mellem klasser/objekter','klasse','objekt'],['Tegnet som en streg','streg','linje']],2);
T('S',1,'Domænemodel','Multiplicitet','Hvor mange objekter af klasse A der kan være forbundet til ét objekt af klasse B på et givet tidspunkt.','Et medlem køber 0..* klippekort',
  [['Hvor mange','hvor mange','antal'],['Objekter forbundet','objekt','forbundet'],['På et givet tidspunkt','tidspunkt','given tid']],1);
T('S',1,'Domænemodel','Need-to-remember','Larmans regel for, hvornår en association vises: når vi har brug for at huske relationen i et stykke tid.','Vi skal huske, hvilket klippekort et besøg brugte',[['Brug for at huske','huske','gemme'],['Gælder associationer','association','relation']],2);
T('S',1,'Domænemodel','Navneordsanalyse','Find navneord i use case-tekst som kandidater til klasser og attributter. Brug forsigtigt, for naturligt sprog er flertydigt.','"medlem", "klippekort", "besøg"',[['Find navneordene','navneord'],['I use case-teksten','use case','tekst'],['Som kandidater til klasser','klasse','kandidat','attribut']],2);
T('S',1,'Domænemodel','Kategoriliste','Larmans tabel over kategorier at lede efter klasser i (transaktioner, transaktionslinjer, produkter, roller, steder, hændelser …). Start med transaktionerne.','Besøg (transaktion), Rute (produkt), Receptionist (rolle)',[['En liste/tabel af kategorier','kategori','liste','tabel'],['Transaktioner, roller, steder …','transaktion','produkt','rolle','sted']],2);
T('S',1,'Domænemodel','Kortmager-reglen','Brug virksomhedens egne ord, udelad det irrelevante, og tilføj ikke ting, der ikke er der.','Hallen siger "klippekort", så klassen hedder Klippekort',[['Virksomhedens egne ord','egne ord','virksomhedens','deres ord'],['Udelad det irrelevante, tilføj intet','udelad','irrelevant','tilføj ikke']],2);
T('S',1,'Domænemodel','Lav repræsentationsafstand','Softwareklasserne får navne fra domænemodellen, så afstanden mellem vores mentale model og koden er lille.','Klippekort → PunchCard',[['Samme navne','navne','samme'],['Fra domænemodel til kode','domænemodel','kode'],['Lille afstand','afstand','lille','tæt']],2);
T('S',2,'Domænemodel','Generalisering','At samle det fælles fra flere begreber i en superklasse med subklasser. UML: hul trekant mod superklassen.','Medlemskab → Klippekort, Månedskort, Prøvetime',[['Samler det fælles','fælles','samle'],['I en superklasse','superklasse','overklasse','forælder'],['Med subklasser (er-en)','subklasse','trekant','er-en']],2);
T('S',2,'Domænemodel','Komposition','Stærk helhed-del-relation (fyldt diamant ved helheden): delen hører til én helhed, kan ikke leve uden den og slettes med den.','Hold ◆ Tilmelding',[['Helhed og del','helhed','del'],['Fyldt diamant','diamant','fyldt'],['Delen slettes med helheden','slettes','leve uden','hører til']],2);
T('S',2,'Domænemodel','Associationsklasse','Klasse, der hænger på en association med en stiplet streg, fordi dens attributter hører til forbindelsen. Tænk på den ved mange-til-mange.','Tilmelding (tilmeldingsdato) mellem Medlem og Hold',[['Hører til en association','association','forbindelse'],['Stiplet streg','stiplet','hænger'],['Attributter om forbindelsen, mange-til-mange','attribut','mange-til-mange','mange til mange']],2);
T('S',2,'Domænemodel','Beskrivelsesklasse','Klasse, der beskriver noget andet, så informationen overlever, når tingene slettes, og kun står ét sted.','Klippekorttype (pris, antal klip) vs. det enkelte klippekort',[['Beskriver noget andet','beskriv'],['Info overlever og står ét sted','overlever','slettes','ét sted','et sted','gentag']],2);
T('S',1,'Domænemodel','CRUD','De fire grundhandlinger på information: opret, hent, ret, slet. Bruges som tjekliste mellem use cases og domænemodel.','',[['Create: opret','opret','create'],['Read: hent','hent','læs','read'],['Update: ret','ret','opdater','update'],['Delete: slet','slet','delete']],3);
T('S',1,'Domænemodel','Objektmodel','Supplerer domænemodellen med konkrete objekter, værdier og forbindelser. Indeholder aldrig klasser. Bruges til at teste multipliciteterne.','Sara Holm med to klippekort og tre besøg',
  [['Konkrete objekter','objekt','instans'],['Med værdier','værdi','konkret','eksempel'],['Tester domænemodellen/multipliciteter','domænemodel','multiplicitet','test']],2);
Q('S',1,'Domænemodel','Hvilket diagram er det?',diag('Domænemodel'),'Konceptuelle klasser på dansk med kun attributnavne, og associationer med navn og multiplicitet. Ingen typer, ingen metoder.',{img:'img/dm.png'});
Q('S',1,'Domænemodel','Hvordan læses `1` og `0..*` mellem Medlem og Klippekort?',['Et medlem køber 0..* klippekort, et klippekort købes af ét medlem','Et medlem køber ét klippekort, et klippekort købes af 0..* medlemmer','Et medlem køber mindst ét klippekort, et klippekort har ét medlem','Der er 1 medlem i alt, og det køber 0..* klippekort'],'Læs fra den ene klasse til tallet ved den anden: "et Medlem køber 0..* Klippekort". Og omvendt: "et Klippekort købes af 1 Medlem".',{img:'img/dm.png'});
Q('S',1,'Domænemodel','Hvorfor står der ingen typer på attributterne, fx `antalKlip`?',['Domænemodellen er konceptuel. Typer kommer først i DCD\'et','Alle attributter er strings, så typen kan godt udelades her','Typerne står i SSD\'et, ikke i domænemodellen','Attributterne er private, så typen vises ikke'],'Domænemodellen beskriver forretningen, ikke koden. Typer, metoder og engelske navne hører til designet.',{img:'img/dm.png'});
Q('S',1,'Domænemodel','Hvordan læses `0..*` og `0..*` mellem Besøg og Rute?',['Et besøg kan have mange ruter, og en rute kan være på mange besøg','Et besøg har én rute, men en rute kan være på mange besøg','En rute hører til ét besøg, men et besøg kan have mange ruter','Et besøg skal have mindst én rute og en rute mindst ét besøg'],'Mange-til-mange. Her kunne en associationsklasse give mening, hvis man ville gemme noget om selve forbindelsen (fx om ruten blev toppet).',{img:'img/dm.png'});
Q('S',2,'Domænemodel','Hvad betyder de hule trekanter mod Medlemskab?',['Generalisering: Klippekort, Månedskort og Prøvetime er hver et Medlemskab','Komposition: Klippekort, Månedskort og Prøvetime er dele af Medlemskab','Realisering: Medlemskab er et interface, som de tre implementerer','Afhængighed: de tre bruger Medlemskab uden at have et felt af det'],'Hul trekant mod superklassen = generalisering. Test med er-en-reglen: "et Klippekort er et Medlemskab". Medlemskab er abstrakt (kursiv, {abstract}).',{img:'img/dm-gen.png'});
Q('S',1,'Domænemodel','Hvilket diagram er det?',diag('Objektmodel'),'Konkrete objekter med værdier (navn, datoer, antal klip) og forbindelser. Ingen klasser. Bruges til at teste domænemodellens multipliciteter.',{img:'img/om.png'});
Q('S',1,'Domænemodel','Passer objektmodellen med "et klippekort købes af præcis ét medlem"?',['Ja: begge klippekort hænger på det samme ene medlem','Nej: medlemmet har to klippekort, så det bryder reglen','Nej: et af klippekortene hænger på to medlemmer','Det kan man ikke se, for en objektmodel viser kun klasser'],'Objektmodellen tester multipliciteterne med konkrete eksempler. Sara Holm har to klippekort, og hvert klippekort har ét medlem.',{img:'img/om.png'});
Q('S',1,'Domænemodel','Hvad betyder stregen?',arrow('Association (domænemodel)'),'Fuld streg uden pil, med navn og multipliciteter: en meningsfuld relation mellem Medlem og Besøg.',{img:'img/pil-association.png'});
Q('S',2,'Domænemodel','Hvad betyder stregen?',arrow('Komposition'),'Fyldt diamant ved helheden: Tilmelding er en del af Hold og slettes med det.',{img:'img/pil-komposition.png'});
Q('S',2,'Domænemodel','Hvad viser Tilmelding med den stiplede streg?',arrow('Associationsklasse'),'Tilmelding hænger på associationen, fordi tilmeldingsdatoen hører til forbindelsen mellem Medlem og Hold (mange-til-mange).',{img:'img/pil-associationsklasse.png'});

/* --- Kvalitet og sporbarhed --- */
T('S',1,'Kvalitet og sporbarhed','Sporbarhed','At man kan følge et element fra ét artefakt til et andet, fx navneord i use case til klasse i domænemodel.','"klippekort" i use casen → Klippekort i domænemodellen → PunchCard i koden',
  [['Kan følges','følge','spore','genfinde','røde tråd','rød tråd'],['Mellem artefakter','artefakt','model','diagram'],['Fx use case → model → kode','kode','use case','domænemodel']],2);
T('S',2,'Kvalitet og sporbarhed','De tre K\'er','Korrekthed, konsistens og komplethed: de tre bunker, kvalitetskriterier sorteres i.','',[['Korrekthed','korrekt'],['Konsistens','konsisten'],['Komplethed','komplet']],3);
T('S',2,'Kvalitet og sporbarhed','Korrekthed','Passer artefaktet med opgaven/virkeligheden, og er notationen teknisk rigtig?','',[['Passer med opgaven/virkeligheden','passer','rigtig','korrekt','opgave','virkelighed'],['Rigtig notation','notation','teknisk','uml']],2);
T('S',2,'Kvalitet og sporbarhed','Konsistens','Passer artefakterne sammen indbyrdes (fx objektmodel og domænemodel)?','',[['Passer sammen indbyrdes','passer sammen','indbyrdes','stemmer overens','hænger sammen'],['Mellem artefakterne','artefakt','model','diagram']],2);
T('S',2,'Kvalitet og sporbarhed','Komplethed','Er alt med: alle artefakter og al forventet funktionalitet?','',[['Er alt med','alt','mangler','med'],['Artefakter og funktionalitet','artefakt','funktionalitet','crud']],1);
T('S',2,'Kvalitet og sporbarhed','Kvalitetskriterie','Et krav til en artefakt-type (fx alle domænemodeller), som et konkret artefakt vurderes mod. Teamet laver dem selv.','',[['Et krav','krav','regel'],['Til en type artefakt','artefakt','type','model'],['Man vurderer mod det','vurder','måle']],2);
T('S',2,'Kvalitet og sporbarhed','Kvalitetsplan','Plan for kvalitetssikringen: HVAD vurderes, HVORDAN, af HVEM og HVORNÅR.','',[['En plan','plan'],['Hvad, hvordan, hvem, hvornår','hvad','hvordan','hvem','hvornår']],2);
T('S',2,'Kvalitet og sporbarhed','Peer review','En fagfælle vurderer ens artefakter mod ens kvalitetskriterier. Revieweren siger, hvor det ikke passer, men retter ikke selv.','',[['En fagfælle','fagfælle','kammerat','anden','kollega'],['Vurderer/giver feedback','vurder','feedback','gennemgå'],['Mod kriterierne, retter ikke selv','kriterie','retter ikke']],2);

/* --- Scrum --- */
T('S',2,'Scrum','Scrum','Agil ramme til produktudvikling i faste iterationer (sprints). Roller, events, artefakter og regler.','',[['Agil ramme','agil'],['I sprints','sprint','iteration'],['Roller, events, artefakter','rolle','event','artefakt','product owner','scrum master']],2);
T('S',2,'Scrum','Empirisk','Man planlægger ud fra det, man faktisk observerer undervejs, ikke ud fra én stor plan fra start.','',[['Ud fra det man observerer','observer','erfaring','undervejs'],['Ikke én stor plan','ikke','plan']],2);
T('S',2,'Scrum','Gennemsigtighed, inspektion og tilpasning','Scrums tre grundstøtter: gør det vigtige synligt, kig ofte efter afvigelser, og justér hurtigt.','',[['Gennemsigtighed','gennemsigt','synlig'],['Inspektion','inspektion','kig','tjek'],['Tilpasning','tilpas','justér','juster']],3);
T('S',2,'Scrum','Sprint','Fast tidsboks på max 1 måned (helst 1-2 uger), der ender med et brugbart increment.','Sprint 1 = Registrer besøg',
  [['Fast tidsboks','tid','tidsboks','uge','måned','timebox','periode'],['Ender med et increment','increment','færdig','brugbar','resultat']],2);
T('S',2,'Scrum','Product Owner','Rolle: prioriterer Product Backlog og bestemmer, hvad der laves. Kun én pr. produkt.','',[['Prioriterer backloggen','prioriter','backlog'],['Bestemmer hvad der laves','hvad','bestemmer','værdi']],2);
T('S',2,'Scrum','Scrum Master','Rolle: sørger for at Scrum virker, fjerner forhindringer og skærmer teamet. Ingen chefmagt.','',[['Sørger for at Scrum virker','scrum virker','proces','coach','hjælper','facilit'],['Fjerner forhindringer','forhindring','impediment','skærm']],1);
T('S',2,'Scrum','Developers / team','Rolle: ca. 6 tværfaglige personer, selvorganiserende. Bestemmer HVORDAN.','',[['Teamet af udviklere','team','udvikler','personer'],['Selvorganiserende','selvorganis','tværfaglig'],['Bestemmer hvordan','hvordan']],2);
T('S',2,'Scrum','Product Backlog','Prioriteret liste over alt ønsket funktionalitet. Ejes af Product Owner.','',[['En liste','liste'],['Prioriteret','prioriter'],['Ejes af PO','product owner','po','funktionalitet','ønsk']],2);
T('S',2,'Scrum','Product Backlog Item (PBI)','Én ting i Product Backlog. Beskriver HVAD kunden skal kunne. Har acceptkriterier og evt. et estimat.','',[['Én ting i backloggen','én ting','en ting','punkt','element','backlog'],['Hvad kunden skal kunne','hvad','acceptkriterier','kunde']],2);
T('S',2,'Scrum','User story','Typisk måde at skrive en PBI på: "Som [rolle] vil jeg [noget], så [derfor]".','Som receptionist vil jeg kunne slå et medlem op på nummer, så køen går hurtigere',[['"Som [rolle]"','som','rolle'],['"vil jeg"','vil jeg','ønske'],['"så [derfor]"','pbi','så']],2);
T('S',2,'Scrum','Sprint Backlog','De valgte PBI\'er + teamets plan (tasks) for sprinten. Ejes af teamet.','',[['De valgte PBI\'er','valgt','udvalgt','pbi'],['Plus plan/tasks','task','opgaver','plan'],['For sprinten, ejes af teamet','sprint','team']],2);
T('S',2,'Scrum','Increment','Det færdige, testede, leverbare produkt efter sprinten.','',[['Færdigt og testet','færdig','testet','leverbar','brugbar'],['Efter sprinten','sprint','produkt']],2);
T('S',2,'Scrum','Sprint Planning','Event i starten af sprinten: PO prioriterer, teamet vælger PBI\'er og laver tasks.','',[['I starten af sprinten','start','begyndelse','først'],['Vælg PBI\'er og planlæg','vælg','plan','pbi','task']],2);
T('S',2,'Scrum','Daily Scrum','Event: 15 min hver dag samme tid og sted. Teamet planlægger dagen.','',[['15 min hver dag','15','kvarter','dag'],['Teamet planlægger','plan','status','team']],2);
T('S',2,'Scrum','Sprint Review','Event i slutningen af sprinten: increment vises frem, og feedback bliver til nye PBI\'er.','',[['I slutningen','slut','afslut'],['Increment vises frem','vis','demo','increment','produkt'],['Feedback','feedback']],2);
T('S',2,'Scrum','Sprint Retrospective','Event allersidst: teamet kigger på sit samarbejde og beslutter forbedringer.','',[['Kigger på samarbejdet','samarbejde','måden','proces'],['Beslutter forbedringer','forbedr','bedre','lære']],2);
T('S',2,'Scrum','Definition of Done','Teamets fælles, nedskrevne standard for, hvornår arbejdet er færdigt. Gælder alle PBI\'er.','',[['Hvornår noget er færdigt','færdig','done'],['Fælles standard for alle PBI\'er','fælles','team','standard','alle']],2,
  {x:'DoD gælder ALLE PBI\'er. Acceptkriterier gælder for ÉN bestemt PBI.'});
T('S',2,'Scrum','Acceptkriterier','Hvornår er denne PBI ok? Specifikt for én PBI (modsat DoD, der gælder alle).','Et ukendt medlemsnummer giver en fejlbesked',[['For én bestemt PBI','én pbi','en pbi','specifik','denne','user story','opgave'],['Hvornår den er godkendt','ok','godkend','accept','krav']],2,
  {x:'Acceptkriterier gælder ÉN PBI. DoD gælder alle.'});
T('S',2,'Scrum','Timebox','Fast maksimal tid for et event, fx 15 min til Daily Scrum.','',[['Fast maks tid','fast','maks','max','grænse','tid'],['For et event','event','møde']],1);
T('S',2,'Scrum','Story points','Relativ enhed til at estimere PBI\'er. Laves af teamet.','',[['Relativ enhed','relativ','enhed','point'],['Til at estimere','estimer','størrelse','vurder']],2);
T('S',2,'Scrum','Velocity','Hvor meget (i story points) teamet får færdigt pr. sprint.','',[['Hvor meget (story points)','story points','point','hvor meget'],['Pr. sprint','sprint','færdig']],2);

/* --- Business case og FML --- */
T('S',2,'Business case og FML','Business case','Dokument til beslutningstagere, der viser værdien af en it-investering for at få grønt lys.','Skal klatrehallen investere i et nyt bookingsystem?',
  [['Til beslutningstagere','beslutning','grønt lys','investering','ledelse'],['Viser værdien','værdi','gevinst','effekt'],['Et dokument','dokument']],2);
T('S',2,'Business case og FML','Interessent','Person, organisation eller institution, der har en interesse i projektet eller bliver påvirket af det i markant grad.','Hallens ejer, receptionisterne, medlemmerne',
  [['Har interesse / påvirkes','interesse','påvirk'],['Person eller organisation','person','organisation','gruppe','institution']],2);
T('S',2,'Business case og FML','Interessentanalyse','Identificér interessenterne og deres indstilling, bidrag og belønninger for at forudse og forebygge konflikter.','',[['Find interessenterne','interessent'],['Indstilling, bidrag, belønning → forebyg konflikter','konflikt','indstilling','bidrag','belønning','forudse']],2);
T('S',2,'Business case og FML','Kerneinteressent','De tættest på projektet: medarbejdere, ledelse, styregruppe, projektejere/sponsor.','',[['Tættest på projektet','tættest','tæt','nær'],['Medarbejdere, ledelse, ejere','medarbejder','ledelse','ejer','sponsor']],2);
T('S',2,'Business case og FML','0-scenarie','Løsningsforslaget, hvor it-projektet IKKE gennemføres: virksomheden fortsætter som nu.','Hallen fortsætter med papirklippekort',[['Projektet gennemføres ikke','ikke','intet','ingen'],['Fortsætter som nu','som nu','fortsætter','uændret']],2);
T('S',2,'Business case og FML','1-scenarie','Det anbefalede scenarie, hvor projektet gennemføres.','',[['Det anbefalede','anbefal','foretrukne','bedste'],['Projektet gennemføres','gennemføres','projektet']],2);
T('S',2,'Business case og FML','Gevinst','Positiv effekt for virksomheden, kvantitativ eller kvalitativ.','Kortere kø i receptionen',[['Positiv','positiv','fordel'],['Effekt for virksomheden','effekt','virksomhed']],2);
T('S',2,'Business case og FML','KPI','Udvalgt, målbar indikator på, om en ønsket gevinst opnås.','Gennemsnitlig ventetid i receptionen',[['Målbar','måle','målbar'],['Indikator for gevinst','gevinst','indikator','succes']],2);
T('S',2,'Business case og FML','Baseline','Målinger fra FØR systemet sættes i drift, som man kan sammenligne med.','Ventetiden i receptionen i dag',[['Målinger','måling','tal'],['Fra før','før'],['Til sammenligning','sammenlign']],2);
T('S',2,'Business case og FML','Forretningsmodellærred (FML)','Ét ark med 9 byggeklodser, der viser hele forretningsmodellen. Bruges til overblik og diskussion.','',
  [['9 byggeklodser','9','ni','byggeklods'],['Viser forretningsmodellen','forretningsmodel','forretning'],['Ét ark, overblik','ark','overblik']],2);
T('S',2,'Business case og FML','Værditilbud','Buket af produkt- og serviceelementer, der skaber værdi for ét kundesegment. Er ikke produktet.','',[['Skaber værdi','værdi'],['For ét kundesegment','segment','kunde'],['Buket af produkt og service','produkt','service','buket']],2);
T('S',2,'Business case og FML','Kundesegment','Gruppe kunder med fælles behov, relationer, kanaler, rentabilitet eller betalingsvilje.','Børnefamilier, konkurrenceklatrere',[['En gruppe kunder','gruppe','kunder'],['Med noget fælles','fælles','samme','behov','betaling','kanal']],2);

/* --- Computational Thinking --- */
T('S',1,'Computational Thinking','Computational Thinking','En problemhåndteringsmetode: bryd problemet ned, løs delene, sæt sammen.','Nedbrydning, mønstergenkendelse, abstraktion, algoritmisk design',
  [['Bryd problemet ned','nedbryd','dekomposition','bryd'],['Mønstre, abstraktion, algoritmer','mønster','abstraktion','algoritm'],['En metode til problemløsning','problem','løs']],2);
T('S',1,'Computational Thinking','Dekomposition','At bryde et problem eller et objekt ned i mindre dele.','"Driv en klatrehal" → medlemmer, betaling, ruter, hold',[['Bryd ned','bryd','nedbryd','dele op','opdel','skær'],['I mindre dele','mindre','dele','stykker']],2);
T('S',1,'Computational Thinking','Mønstergenkendelse','At se ligheder mellem problemer eller objekter. Grundlaget for klassificering.','Klippekort og månedskort har begge en startdato og en pris',[['Se ligheder','ligheder','ens','går igen','gentager'],['Mellem problemer/objekter','problem','objekt','klassificer','klasse']],1);
T('S',1,'Computational Thinking','Abstraktion','At fravælge det uvæsentlige og kun beholde det relevante for konteksten.','Hallen skal kende medlemmets telefonnummer, ikke øjenfarve',
  [['Fravælg det uvæsentlige','fravælg','udelad','se bort','uvæsentlig','fjern'],['Behold det relevante','relevant','vigtig','behov','kontekst']],2);
T('S',1,'Computational Thinking','Algoritmisk tænkning','At beskrive løsningen som trin, der kan gentages med andre input.','',[['Løsningen som trin','trin','skridt'],['Kan gentages med andre input','gentag','andre input','genbrug']],2);

/* --- Brugervenlighed --- */
T('S',3,'Brugervenlighed','Wireframe','Overordnet skitse af hvilke informationer og knapper en side viser. Designartefakt. Viser ikke funktionaliteten bagved.','',[['En skitse','skitse','tegning'],['Af informationer og knapper','side','skærm','knap','information'],['Ikke funktionaliteten','ikke funktionalitet','layout','design']],2);
T('S',3,'Brugervenlighed','Prototype','Hurtig, billig version, der kun skal vise idéen og testes på brugere.','',[['Hurtig og billig','hurtig','billig','simpel'],['Viser idéen','idé','vise'],['Testes på brugere','test','bruger']],2);
T('S',3,'Brugervenlighed','Low fidelity-prototype','Simpel, hurtig prototype, fx en håndtegnet wireframe på papir. Nem at ændre.','',[['Simpel, fx på papir','simpel','hurtig','papir','håndtegn'],['Nem at ændre','ændre','prototype']],1);
T('S',3,'Brugervenlighed','Usability test','Rigtige brugere løser opgaver i systemet, og man observerer problemerne.','',[['Rigtige brugere','bruger'],['Løser opgaver','opgave','løser'],['Man observerer problemerne','observer','problem','se']],2);
T('S',3,'Brugervenlighed','Heuristik','Tommelfingerregel, ikke en præcis regel. Nielsens 10 bruges til at vurdere brugervenlighed.','',[['En tommelfingerregel','tommelfinger','regel','retningslinje'],['Fx Nielsens 10 om brugervenlighed','nielsen','brugervenlig','vurder']],1);

/* --- Diagrammer på termkortene: termen vist i et af klatrehal-diagrammerne --- */
const TERM_IMG = {
  'Systemsekvensdiagram (SSD)':'ssd','Systemhændelse':'ssd','Systemoperation':'ssd','Returværdi (SSD)':'ssd','Loop-ramme (SSD)':'ssd-loop',
  'Sekvensdiagram (SD)':'sd-create','Livslinje':'sd-create','Besked (SD)':'sd-create','create (SD)':'sd-create','Aktiveringsboks':'sd-loop','Returbesked':'sd-loop','loop / opt / alt':'sd-alt','Dynamisk model':'sd-create',
  'Designklassediagram (DCD)':'dcd','Softwaredesignklasse':'dcd','Attribut (DCD)':'dcd','Operation (DCD)':'dcd','{readOnly}':'dcd','Backing field':'dcd','Statisk model':'dcd','Generalisering / realisering':'dcd',
  'Synlighed':'dcd-notation','Abstrakt klasse':'dcd-notation','Abstrakt metode':'dcd-notation','Static medlem':'dcd-notation','Enum':'dcd-notation',
  'Navigerbarhed':'pil-navigerbar','Rollenavn':'pil-navigerbar','Multiplicitet (DCD)':'pil-navigerbar','Dependency (DCD)':'pil-afhaengighed',
  'Nedarvning':'pil-generalisering','Interface':'pil-realisering','Implementere et interface':'pil-realisering',
  'UML-pakkediagram':'pakke','Lag':'pakke','Afhængighed (pakkediagram)':'pakke',
  'Use case-diagram (UCD)':'ucd','Aktør':'ucd','Systemets grænse':'ucd','Understøttende aktør':'ucd',
  'Domænemodel':'dm','Konceptuel klasse':'dm','Attribut (domænemodel)':'dm','Multiplicitet':'dm','Association':'pil-association',
  'Generalisering':'dm-gen','Komposition':'pil-komposition','Associationsklasse':'pil-associationsklasse','Objektmodel':'om','Systemets tilstand':'om'
};
CARDS.forEach(c => { if (c.type === 't' && TERM_IMG[c.t]) c.img = 'img/' + TERM_IMG[c.t] + '.png'; });
