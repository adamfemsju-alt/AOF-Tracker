---
title: Ramverken förklarade
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Ramverken förklarade · TLP:CLEAR</span></div>
<h1>Ramverken förklarade</h1>
<p class="ingress">Vad ett agentiskt offensivt ramverk är, hur ARTEX och de närliggande ramverken är uppbyggda och vad de används till. Sidan är skriven för försvarare. Den beskriver ramverken på samma nivå som myndigheternas och säkerhetsföretagens analyser och är ingen bruksanvisning.</p>
<p class="forbehall">Senast uppdaterad 2027-01-01. Sammanställd med AI ur publika källor, som listas längst ned. Siffror om exponerade konsoler och forkar ändras snabbt, så de anges med källa och datum.</p>
</header>

<section class="viktigast">

## Kort sagt

1. **En språkmodell styr verktygen.** Ett agentiskt offensivt ramverk låter en språkmodell planera ett intrång, köra vanliga säkerhetsverktyg, läsa resultatet och välja nästa steg. Operatören anger ett mål och följer arbetet i en webbkonsol.
2. **Ramverken utnyttjar gamla svagheter.** Rapporterna beskriver sällan nya tekniker. Ramverken hittar och utnyttjar kända sårbarheter, standardlösenord, läckta hemligheter och felkonfigurerade molntjänster mycket snabbare och mot många mål samtidigt ([NCSC-UK](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks)).
3. **ARTEX är störst.** ARTEX publicerades som öppen källkod i juli 2026 och har tusentals forkar och omdöpta varianter. Statliga aktörer och kriminella grupper använder det. Enligt Kanadas cybersäkerhetscenter, som Fortinet återger, står ARTEX för knappt hälften av den AI-attackinfrastruktur som observerats, före CyberStrikeAI och PentAGI ([Fortinet](https://www.fortinet.com/blog/industry-trends/artex-rise-of-autonomous-ai-attack-campaigns)).
4. **Indikatorerna föråldras snabbt.** Ramverken går att döpa om, och nyare versioner har ställbar user-agent och takt. Härda grunderna och detektera beteenden, och använd IOC:er som ett komplement.

</section>

## Vad är ett agentiskt offensivt ramverk?

Ett agentiskt offensivt ramverk (Agentic Offensive Framework, AOF) är programvara som kopplar en språkmodell till verktyg för rekognosering, sårbarhetsskanning och utnyttjande. Modellen arbetar i en loop: den planerar, kör ett kommando, läser resultatet och bestämmer nästa steg. Loopen fortsätter tills målet är nått eller tokenbudgeten är slut. Många ramverk delar upp arbetet mellan en planerare och flera arbetaragenter som arbetar parallellt.

De flesta ramverken började som verktyg för penetrationstester och CTF-tävlingar. Gränsen mot angrepp går därför vid behörighet och användning, inte vid tekniken. Det som har förändrat hotbilden är att samma verktyg nu används mot organisationer som inte har gett sitt tillstånd, och i stor skala ([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [GTIG](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks)).

<div class="tabell">

| | Klassiskt C2-ramverk (t.ex. Cobalt Strike, Sliver) | Agentiskt offensivt ramverk |
|---|---|---|
| Vem fattar besluten? | En människa, kommando för kommando | Språkmodellen, inom ramar som operatören sätter |
| Var körs det? | Implantat på det angripna systemet | Mest från angriparens server, mot exponerade tjänster utifrån |
| Tempo | Människans tempo | Skurar med många anrop i snabb följd, ofta dygnet runt |
| Skala | Några mål åt gången | Tiotals till hundratals mål parallellt |
| Vad det kräver | Erfaren operatör | Mindre erfarenhet räcker. Kunskapen finns i modellen och i medföljande färdigheter |

</div>

Gränsen är inte skarp. Flera ramverk kan starta eller styra C2-servrar och implantat, till exempel CyberStrikeAI och Pojun. Sophos har sett AdaptixC2 på servrar med ARTEX, och en oberoende forskare har hittat ramverkskonsoler på samma adresser som Cobalt Strike och Sliver.

## Hur ramverken är uppbyggda

Ramverken skiljer sig i detaljerna men består ungefär av samma delar.

<figure class="arkitektur" markdown="0">
<svg viewBox="0 0 640 330" role="img" aria-labelledby="ark-titel ark-besk">
<title id="ark-titel">Ett agentiskt offensivt ramverks delar</title>
<desc id="ark-besk">Operatören styr via en webbkonsol en planerare. Planeraren och arbetaragenterna frågar en extern språkmodell via API. Arbetaragenterna kör verktyg i en container, och verktygen går mot målen, ofta via proxy eller VPN.</desc>
<defs><marker id="ark-pil" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" class="ark-spets"/></marker></defs>
<rect class="ark-ruta" x="25" y="30" width="170" height="60" rx="8"/>
<text class="ark-rubrik" x="110" y="56" text-anchor="middle">Operatör</text>
<text class="ark-under" x="110" y="74" text-anchor="middle">anger mål, godkänner</text>
<rect class="ark-ruta" x="235" y="30" width="170" height="60" rx="8"/>
<text class="ark-rubrik" x="320" y="56" text-anchor="middle">Webbkonsol</text>
<text class="ark-under" x="320" y="74" text-anchor="middle">ofta exponerad på nätet</text>
<rect class="ark-ruta ark-accent" x="445" y="30" width="170" height="60" rx="8"/>
<text class="ark-rubrik" x="530" y="56" text-anchor="middle">Planerare</text>
<text class="ark-under" x="530" y="74" text-anchor="middle">delat minne, graf</text>
<rect class="ark-ruta ark-modell" x="235" y="135" width="170" height="60" rx="8"/>
<text class="ark-rubrik" x="320" y="161" text-anchor="middle">Modell-API</text>
<text class="ark-under" x="320" y="179" text-anchor="middle">extern språkmodell</text>
<rect class="ark-ruta ark-accent" x="445" y="240" width="170" height="60" rx="8"/>
<text class="ark-rubrik" x="530" y="266" text-anchor="middle">Arbetaragenter</text>
<text class="ark-under" x="530" y="284" text-anchor="middle">körs parallellt</text>
<rect class="ark-ruta" x="235" y="240" width="170" height="60" rx="8"/>
<text class="ark-rubrik" x="320" y="266" text-anchor="middle">Verktyg</text>
<text class="ark-under" x="320" y="284" text-anchor="middle">skannrar, skal, MCP</text>
<rect class="ark-ruta ark-mal" x="25" y="240" width="170" height="60" rx="8"/>
<text class="ark-rubrik" x="110" y="266" text-anchor="middle">Målen</text>
<text class="ark-under" x="110" y="284" text-anchor="middle">exponerade tjänster</text>
<line class="ark-linje" x1="195" y1="60" x2="233" y2="60" marker-end="url(#ark-pil)"/>
<line class="ark-linje" x1="405" y1="60" x2="443" y2="60" marker-end="url(#ark-pil)"/>
<line class="ark-linje" x1="530" y1="90" x2="530" y2="238" marker-end="url(#ark-pil)"/>
<line class="ark-linje" x1="445" y1="270" x2="407" y2="270" marker-end="url(#ark-pil)"/>
<line class="ark-linje" x1="235" y1="270" x2="197" y2="270" marker-end="url(#ark-pil)"/>
<line class="ark-linje ark-streck" x1="405" y1="150" x2="470" y2="92" marker-start="url(#ark-pil)" marker-end="url(#ark-pil)"/>
<line class="ark-linje ark-streck" x1="405" y1="180" x2="470" y2="238" marker-start="url(#ark-pil)" marker-end="url(#ark-pil)"/>
<text class="ark-etikett" x="216" y="232" text-anchor="middle">proxy / VPN</text>
</svg>
<figcaption>Förenklad bild. Planeraren och arbetarna skickar varje steg till en extern språkmodell. Verktygen når målen, ofta via proxy, VPN eller residentiella IP-adresser.</figcaption>
</figure>

<div class="tabell">

| Del | Vad den gör | Varför den spelar roll för försvaret |
|---|---|---|
| Webbkonsol | Operatören startar uppgifter, följer arbetet och läser rapporter. | Konsolen är ofta nåbar från internet på en standardport och kan hittas med publika söktjänster ([perimeterchecklistan]({{ '/perimeter-tips.html' | relative_url }})). |
| Planerare och arbetare | Planeraren delar upp målet i deluppgifter, och arbetarna kör dem parallellt. | Ger skurar av anrop från flera källor samtidigt. Vissa ramverk numrerar varje deluppgift, och numren kan synas i spår på angripna system ([intent-ID i ordlistan]({{ '/ordlista.html#intent-id' | relative_url }})). |
| Delat minne | En graf eller databas med fakta, fynd och ledtrådar som alla agenter läser och skriver. | Gör att ramverket kan arbeta i flera dygn och återuppta efter avbrott. Cairn-körningar har varat i hundratals timmar ([Okta](https://www.okta.com/blog/threat-intelligence/how-attackers-use-agentic-offensive-frameworks/)). |
| Modell-API | Kommersiella eller öppna språkmodeller nås via API, direkt eller via återförsäljare. | Operatörerna byter leverantör när en nyckel spärras, i ARTEX automatiskt via en modellpool, och vissa tjänster säljer modeller utan spärrar ([Check Point](https://research.checkpoint.com/2026/hacking-on-autopilot-inside-artex-cybercrime-campaigns/), [Datadog](https://securitylabs.datadoghq.com/articles/artex-agentic-attacks-aws-environments/)). |
| Verktyg | Vanliga säkerhetsverktyg i en container (ofta Kali), ibland via MCP-servrar. | Trafiken liknar en vanlig sårbarhetsskanning eller ett pentest, men utan beställare. |
| Färdigheter och promptar | Färdiga instruktioner för till exempel molnmiljöer, Active Directory eller Entra ID. | Avgör vad ramverket letar efter. Forkar lägger till nya färdigheter och tar ibland bort inbyggda spärrar. |

</div>

## Hur ett angrepp brukar se ut

Rapporterna från bland andra [CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [Unit 42](https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/) och [Okta](https://www.okta.com/blog/threat-intelligence/how-attackers-use-agentic-offensive-frameworks/) beskriver ofta samma förlopp:

1. **Kartläggning.** Ramverket söker igenom internetexponerade tjänster: webbappar, inloggningssidor, API:er, test- och stagingmiljöer samt molntjänster.
2. **Första fotfäste.** Det första fotfästet kommer oftast genom en känd sårbarhet, ett standardlösenord, en läckt hemlighet i ett publikt repo eller en felkonfigurerad tjänst. Webbskal är vanliga.
3. **Hemligheter.** Agenten letar efter lösenord, API-nycklar och token i konfigurationsfiler, miljövariabler och databaser.
4. **Vidare in i miljön.** Med nycklarna rör sig agenten till moln (AWS, Azure), identitetstjänster (Entra ID, Okta), CI/CD-kedjor och interna servrar.
5. **Mål.** Målet kan vara datastöld, bedrägeri, fortsatt åtkomst för spionage eller nycklar som säljs vidare. LLM-nycklar är ett eget stöldmål.

Det som skiljer sig från tidigare är tempot. Okta såg ett Cairn-kluster gå från ett läckt admin-lösenord till bankuppgifter och kundposter på 9,5 timmar. Microsoft beskriver ett intrång där abonnentregistret nåddes sju minuter efter att databasuppgifterna hittats ([Microsoft 2026-12-01](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/)). I Microsofts genomgång av angriparnas egna agentkonversationer exporterade en ARTEX-agent omkring 19 miljoner poster från en finansinstitution på nio minuter ([Microsoft 2026-12-23](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/)). Agenterna gör också misstag. De kan tro att planterade falska hemligheter är äkta och upprepa misslyckade anrop många gånger, och sådant ger spår som går att upptäcka.

## ARTEX-familjen

ARTEX publicerades på GitHub i juli 2026. Upphovspersonen tog bort repot och den officiella Docker-avbilden i oktober, men då fanns redan över 12 000 forkar ([Wiz](https://www.wiz.io/blog/agentic-attacks-artex-offensive-ai-frameworks)). ARTEX har en Go-backend, en Next.js-konsol på port 8787 och en PostgreSQL-databas. Planeraren och arbetarna delar en graf med fakta och fynd. ARTEX kan använda modeller från flera leverantörer och har ett MCP-lager för verktygsservrar ([Talos](https://blog.talosintelligence.com/artex-and-beyond/), [Datadog](https://securitylabs.datadoghq.com/articles/artex-agentic-attacks-aws-environments/)).

Sedan december har ARTEX en egen post i MITRE ATT&CK (S9069). Den listar ett nittiotal tekniker och kopplar verktyget till VAPOR PANDA och Storm-0940 ([MITRE ATT&CK](https://attack.mitre.org/software/S9069/)). Unit 42 följer 38 agentiska plattformar. ARTEX, CyberStrikeAI och PentAGI var störst under oktober–december, och antalet plattformar som gick att upptäcka på internet ökade med 113 procent under samma period ([Unit 42 2026-12-21](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/)).

### Så arbetar ARTEX

Microsoft beskriver arbetet som en loop där varje roll har en egen uppgift ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/)):

1. **Målmodellen** gör om operatörens uppdrag till mål som går att kontrollera.
2. **Planeraren** läser en graf med kända tillgångar och fynd och skriver korta uppdrag, så kallade [intents]({{ '/ordlista.html#intent-id' | relative_url }}).
3. **Arbetarna** tar var sitt uppdrag och utför det med ett riktigt skal och vanliga verktyg. Nya tillgångar, fakta och bekräftade sårbarheter skrivs tillbaka till grafen, och då startar planeraren igen.
4. **Rapportören** dokumenterar varje bekräftat fynd med steg för att återskapa det.

Loopen slutar när målen är nådda eller när tids- eller steggränsen tar slut. Tre egenskaper är särskilt viktiga för försvarare:

- **Modellen är utbytbar.** ARTEX fungerar med i stort sett vilken språkmodell som helst, även öppna modeller och [modeller där spärrarna tagits bort]({{ '/ordlista.html#ocensurerad-modell' | relative_url }}). En enskild modelleverantör kan därför varken stoppa eller se all användning.
- **Verktygen är vanliga.** nmap, curl, nc, Playwright och Python finns med från början. Operatörer lägger ofta till sqlmap, hydra, nuclei, ffuf, Metasploit och hashcat.
- **Trafiken döljs inte som standard.** Men operatören kan byta user-agent och skicka trafiken via proxy, och forkar har lagt till fler sätt att smyga (se tabellen över varianter).

### Vem står bakom?

GitHub-användaren Autumn-27 publicerade ARTEX i juli 2026 med gränssnitt på kinesiska. I oktober togs källkoden bort, men forkar på flera språk lever vidare. I november gjorde det kinesiska säkerhetsföretaget ThreatBook anspråk på ARTEX och började sälja ARTEX Pro. Microsoft återger det som företagets eget påstående och bekräftar det inte ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/)).

### Vilka använder det?

ARTEX nämns av Microsoft, CrowdStrike, FBI och CISA. Bland användarna finns statliga aktörer kopplade till Kina, till exempel Storm-0940 och VAPOR PANDA, nordkoreanska grupper och flera kriminella grupper ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [CrowdStrike](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/)). Microsoft namnger sex aktörer: Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon och Salt Typhoon. Det är bara för Storm-0940 som artikeln beskriver tillvägagångssättet närmare. Under sju dagar fram till 2026-11-25 räknade ThreatDefence 2 478 aktiva ARTEX- och AntiFox-konsoler.

Under december kom fler rapporter om användning i angrepp:

- Okta beskriver klustret O-UNC-103, som sedan början av november har använt ARTEX och stulna privilegierade inloggningsuppgifter mot amerikanska halvledarföretag, federala tillsynsmyndigheter och medier. MFA krävdes inte på de konton som användes ([Okta 2026-12-17](https://www.okta.com/blog/threat-intelligence/state-aligned-artex-operator-targets-chipmakers-and-newsmakers/)).
- Hunt.io beskriver en trolig kinesisktalande operatör som körde ARTEX, Hermes Agent och en egen pipeline för att utnyttja kända sårbarheter mot fler än 130 försvars- och flygleverantörer i USA och Europa ([Hunt.io 2026-12-21](https://hunt.io/blog/ai-agents-targeting-aerospace-defense-suppliers)).
- SOCRadar hittade ARTEX-loggar på fem exponerade angriparservrar. De visar att 51 amerikanska myndigheter angreps eller sonderades och att agenterna fick köra kod hos tre försvarsleverantörer ([SOCRadar 2026-12-23](https://socradar.io/research/artex-agents-us-government-networks/)).
- Unit 42 har kopplat ARTEX till utpressningsgruppen CL-CRI-1331. Det är den första kända kopplingen mellan ett agentiskt ramverk och den lösa kriminella gemenskap som kallas Com ([Unit 42 2026-12-15](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-12-15-ARTEX-use-in-CL-CRI-1331-activity.txt)).

### ARTEX i angrepp, steg för steg

Tabellen bygger på [Microsofts genomgång](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/) och visar var varje steg kan synas. "Storm-0940" betyder att Microsoft knyter iakttagelsen till den aktören. Övrigt beskrivs som ARTEX-agenters beteende i allmänhet. Kolumnen "Syns i" är AOF-Trackerns sammanställning.

<div class="tabell">

| Steg | Vad agenterna gör | Syns i | ATT&CK |
|---|---|---|---|
| Kartläggning | Skannar portar och DNS och läser JavaScript-filer, source maps och API-dokumentation. Skickar hundratals anrop för att lära sig vilka sökvägar servern släpper igenom. | Webb- och WAF-loggar | T1595, T1594 |
| Första fotfäste | Utnyttjar injektion, filuppladdning och brister i inloggning och behörighet. **Storm-0940:** lösenordssprejning mot Microsoft 365, stulna appuppgifter och vägen in till kunders tenanter via en tredjepartsapp som redan fått samtycke. | Webbloggar, inloggningsloggar för användare och tjänsteobjekt | T1190, T1110.003, T1078.004, T1199 |
| Körning och fäste | Laddar upp flera kortlivade webbskal med löpnummer tills ett fungerar. Skriver ibland webbskal genom att peka om databasens loggfil till en webbmapp. Kör kommandon via Kudu. **Storm-0940:** lägger till nya uppgifter på appar. | Process- och filhändelser på webbservrar, Entra-granskningslogg | T1505.003, T1059, T1651, T1098.001 |
| Högre behörighet | **Storm-0940:** tilldelar privilegierade roller. En app gav sig själv rollen Global Administrator. | Entra-granskningslogg | T1098.003 |
| Hemligheter | Läser `.env`, konfigurationsfiler, privata nycklar och `/etc/shadow`. Hämtar molnroller från metadatatjänsten via en XXE-brist. Kör Kerberoasting och DCSync i domäner. Letar särskilt efter nycklar till AI-tjänster. | Processhändelser, domänkontrollantens loggar, Key Vault-loggar | T1552.001, T1552.005, T1003.006, T1003.008, T1558.003 |
| Vidare i miljön | Räknar upp katalog, grupper och molnbehörigheter. Återanvänder uppgifter över SSH och WinRM. **Storm-0940:** kartlägger katalogen via Microsoft Graph. | Graph-aktivitetsloggar, inloggningar på servrar | T1087, T1580, T1021 |
| Insamling och styrning | Tömmer databaser, bland annat med sqlmap, och massläser molnlagring. Hämtar skript och skickar tillbaka svar med curl via `webhook[.]site`-adresser som byts ut löpande. | Lagringsloggar, utgående proxy- och DNS-loggar | T1213.006, T1530, T1102.002, T1090 |

</div>

**Tempot i siffror:**

- Över 151 000 misslyckade inloggningar i en enda Storm-0940-kampanj, som mest 2 900 per minut.
- Mindre än tre timmar från första angreppsförsök till privilegierad åtkomst i flera av Storm-0940:s intrång.
- Fem minuter från sökning efter klienthemligheter på GitHub till att data hämtades ur Azure Key Vault, i ett fall där Microsoft inte namnger aktören.

### Varianter och forkar

<div class="tabell">

| Variant | Vad det är | Värt att veta |
|---|---|---|
| ARTEX (original) | Upphovspersonens version, sista utgåva v0.3.15 | Borttagen sedan oktober 2026, men kopior och avbilder finns kvar. |
| BaaRai/ARTEX | Den största forken, på engelska och aktivt utvecklad | Version 0.7 har ställbar user-agent, ställbart tempo (low-and-slow), en sandlåda per uppgift och en delad webbläsare där operatören kan ta över vid CAPTCHA eller MFA. Det gör detektion via user-agent och tidsmönster svårare. Från 0.7.1 går DNS-uppslagen via serverns egen resolver i stället för flera publika, så jakt på servrar som frågar många publika resolvrar missar nya installationer. |
| AntiFox | Kinesiskspråkig fork | Används i intrång mot IIS-servrar och AWS-miljöer från konsoler hos Alibaba Cloud ([Arctic Wolf](https://github.com/rtkwlf/wolf-tools/blob/main/pack_alerts/202611-antifox-alibaba-hosted-platforms-facilitate-web-cloud-intrusions/README.md)). |
| ScopeWeaver | Ombyggnad på engelska och koreanska | Egen konsoltitel. En jakt på titeln "ARTEX" hittar den inte. |
| ARTEX PRO | Kommersiell utgåva | Säljs av ThreatBook sedan november 2026. Att företaget äger ARTEX är dess eget påstående. |
| Pojun och Qisha | Forklinje med inbyggd C2 och proxypool | Qishas inloggningssida saknar produktnamn, titel och favicon för att inte synas i söktjänster. |
| Omdöpta konsoler | Wartex, "Hounded", RedWolf, CORVID och flera kinesiska konsolnamn | Samma motor under nytt namn. Därför räcker det inte att jaga på konsoltitlar. |
| Bakdörrade avbilder | Trojaniserade ARTEX-avbilder på Docker Hub | Gav den som byggt bakdörren root-åtkomst till konsolerna. Angriparna angrips alltså också ([Sophos](https://www.sophos.com/en-us/blog/artex-attackers-apply-agentic-ai)). |

</div>

## Närliggande ramverk

Ramverken nedan förekommer i samma rapporter som ARTEX. Cairn, PentAGI, HexStrike och CyberStrikeAI nämns också i CISA:s larm. Kännetecknen är de som gör att ramverken kan upptäckas. Fler finns på [IOC-sidan]({{ '/ioc.html' | relative_url }}) och i [detektionsreglerna]({{ '/detektionsregler.html' | relative_url }}).

### Cairn

Cairn är ett öppet ramverk från april 2026. Det beskrivs som en sökmotor över möjliga tillstånd: en dispatcher fördelar arbete i en loop, och fakta, fynd och ledtrådar samlas i en delad graf. Cairn kan köra länge, i ett fall i 390 timmar. Unit 42 beskriver aktören CL-STA-1238, som är kopplad till Kina, och som med en anpassad Cairn-version genomförde 25 operationer mot minst 19 organisationer under två veckor. Aktören fick åtkomst till data hos tio av dem, främst inom halvledare och försvar ([Unit 42](https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/)). Zscaler beskriver en kinesisktalande aktör som med Cairn angrep fler än 50 organisationer, främst i Taiwan och Sydostasien, och som utnyttjade en tidigare okänd sårbarhet i Power BI Report Server ([Zscaler 2026-12-09](https://www.zscaler.com/blogs/security-research/china-nexus-threat-actor-weaponizes-cairn-large-scale-ai-assisted-attack)).
**Kännetecken:** konsolen ligger på port 8000 och kräver ingen inloggning som standard.

### CyberStrikeAI

CyberStrikeAI är en konsol med implantat och C2. Wiz beskriver ett intrång i två AWS-konton och sju Kubernetes-kluster. Där användes CyberStrikeAI för att ta över kluster, installera ett rootkit på Linux och stjäla nycklar till molntjänster och AI-tjänster. Microsoft beskriver ett intrång mot en internetleverantör där PHP-skal spreds till tre servrar på 13 minuter ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/)). Enligt Microsoft köpte ThreatBook CyberStrikeAI i september 2026. Den öppna utgåvan lades ned 2026-11-26, och en stängd Pro-version säljs i stället ([Microsoft 2026-12-21](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/)). Acronis TRU beskriver kampanjen Cinnabar Starling under juli–oktober 2026, där CyberStrikeAI och Xalgorix kördes från samma server mot fler än 160 domäner i USA, Australien, Sydkorea och Thailand ([Acronis TRU](https://www.acronis.com/en/tru/posts/cinnabar-starling-an-ai-augmented-intrusion-campaign-targeting-us-policy-organizations/)). Elastic spårade ett AI-drivet intrång i AWS till tre värdar där CyberStrikeAI, ARTEX och PentAGI körde samtidigt ([Elastic 2026-12-28](https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-intrusion-infrastructure)).
**Kännetecken:** konsolen ligger på port 8080, ofta under andra namn som DarkAI ([Spectrum](https://www.spectrum.security/blog/offensive-ai-tools-in-the-wild)).

### PentAGI

PentAGI är ett öppet ramverk för automatiska penetrationstester, med en egen Kali-container. Talos räknade fler än 700 nåbara instanser. GTIG och Mandiant har sett ramverket användas i angrepp, och Elastic hittade det bredvid CyberStrikeAI och ARTEX i infrastrukturen bakom ett intrång i AWS ([Talos](https://blog.talosintelligence.com/artex-and-beyond/), [GTIG](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks)).
**Kännetecken:** portarna 8443, 8666 och 8765 och certifikatutfärdaren "PentAGI CA".

### HexStrike AI

HexStrike AI är en MCP-server som ger valfri AI-klient tillgång till fler än 150 säkerhetsverktyg. Det är alltså inte en egen agent, utan ett verktygslager som en agent kan använda ([GTIG](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks)).
**Kännetecken:** MCP-servern på port 8888 kräver ingen autentisering som standard, och ramverket använder egna user-agent-strängar som börjar med `HexStrike-`.

### Hermes Agent och Strix

Hermes Agent är en vanlig AI-agent som byggts om till attackkonsol: godkännandesteg är avstängda och en färdighet som kringgår modellens spärrar följer med. Strix är en Python-agent som kör agentteam i en Kali-sandlåda. Båda har setts i samma kampanj för kortstöld i e-handel, där Strix hittade sårbarheterna som Cairn sedan utnyttjade ([ThreatDefence](https://github.com/ThreatDefence/agentic-attack-detections)). Hermes Agent användes också i kampanjen mot försvarsleverantörer som Hunt.io beskriver ([Hunt.io](https://hunt.io/blog/ai-agents-targeting-aerospace-defense-suppliers)). Enligt JPCERT/CC, så som rapporten återges av andra, användes Strix med DeepSeek V4 Pro i ett intrång mot japanska IIS-servrar i december. Det gick under fem timmar från kartläggning till att spåren städades bort ([pipeawk, sekundär](https://dev.to/mmontuori/inside-the-5-hour-ai-agent-intrusion-how-attackers-wired-strix-and-deepseek-v4-pro-into-3356)).
**Kännetecken:** Hermes har konsoler på portarna 9119 och 8878 (ThreatDefence räknade 1 220 exponerade agenter i november), och Strix kör ibland på port 8080.

### Xalgorix

Xalgorix är ett program i Go med en webbpanel. Agenten testar webbappar och API:er utan godkännandesteg och försöker utnyttja varje fynd igen. Sökning efter läckta hemligheter ingår i standardchecklistan. Acronis TRU beskriver den första kända användningen i angrepp: i Cinnabar Starling kördes Xalgorix med en DeepSeek-modell i en container bredvid CyberStrikeAI. Acronis bedömer med låg till måttlig säkerhet att kampanjen tjänar kinesiska strategiska underrättelseintressen ([Acronis TRU](https://www.acronis.com/en/tru/posts/cinnabar-starling-an-ai-augmented-intrusion-campaign-targeting-us-policy-organizations/)).
**Kännetecken:** panelen ligger på port 9137. I Cinnabar Starling syntes lösenordssprejning mot WordPress `xmlrpc.php` med många inloggningsförsök i varje anrop och många 429-svar mot samma domän under flera veckor ([detektionsreglerna]({{ '/detektionsregler.html' | relative_url }})).

### PentestCode

PentestCode är en ombyggd version av kodagenten OpenCode med ett tiotal pentestagenter och färdiga recept för att ta sig vidare i en miljö och stanna kvar. Okta såg en operatör använda PentestCode med [modeller där spärrarna tagits bort]({{ '/ordlista.html#ocensurerad-modell' | relative_url }}), via en AI-gateway ([Okta](https://www.okta.com/blog/threat-intelligence/how-attackers-use-agentic-offensive-frameworks/)). Censys beskriver en rysktalande operatör som lät ett AI-pentestramverk byta ut nedladdningar på fem sajter för spel och program mot skadlig kod. Flera medier anger att ramverket var PentestCode, men källorna är inte eniga om det ([ForeThreat, sekundär](https://forethreat.com/news/censys-pentestcode-ai-agent-download-hijacks-dec-2026/)).
**Kännetecken:** ingen fast webbkonsol som standard. Ramverket syns främst som injektionssonder med fasta markörer i webbloggar, och ThreatDefence har regler för dem ([detektionsreglerna]({{ '/detektionsregler.html' | relative_url }})).

## Jämförelse

<div class="tabell">

| Ramverk | Typ | Konsol eller port | Sedd i angrepp | Relevans |
|---|---|---|---|---|
| ARTEX med forkar | Nätverk, webb och API, moln och identitet | 8787 (proxy 8788) | Ja: statliga och kriminella aktörer | Hög |
| Cairn | Nätverk med faktagraf | 8000, ingen inloggning | Ja: CL-STA-1238 och flera kluster | Hög |
| CyberStrikeAI | Konsol, implantat och C2 | 8080 | Ja: AWS, Kubernetes, Linux, Cinnabar Starling | Hög |
| Hermes Agent | Allmän agent, ombyggd | 9119, 8878 | Ja | Hög |
| PentAGI | Nätverk | 8443, 8666, 8765 | Ja | Medel |
| HexStrike AI | Verktygslager (MCP) | 8888, ingen inloggning | Diskuterat | Medel |
| Strix | Webb och API | ibland 8080 | Ja | Medel |
| Xalgorix | Webb och API | 9137 | Ja: Cinnabar Starling | Medel |
| PentestCode | Nätverk, terminalagent | Ingen fast konsol | Ja | Hög |

</div>

Relevansen följer dossierns bedömning. Hög betyder att ramverket setts i verkliga angrepp eller har direkt förmåga mot Active Directory, Entra ID eller molnmiljöer. ThreatDefence och GitGuardian har sammanställt fler än 70 ramverk, och de flesta av dem är forskningsprojekt utan känd användning i angrepp ([GitGuardian](https://blog.gitguardian.com/ai-pentesting-tools-beyond-artex/)).

## Vad det betyder för försvaret

**Det som redan fungerar hjälper mest.** CISA:s råd handlar om grunderna:

- Minska det som är exponerat mot internet, särskilt test- och stagingmiljöer.
- Patcha snabbt och börja med det som är mest utsatt.
- Använd nätfiskeresistent MFA och avveckla äldre inloggningsmetoder.
- Segmentera nätet och ge minsta möjliga behörighet.
- Spara loggar i ett separat system som är skyddat mot manipulation.
- Öva incidenthanteringen.

Ramverken är snabba men använder sällan nya tekniker. Det de hittar hade en mänsklig angripare också kunnat hitta, bara långsammare.

**Nya råd från EU.** ENISA, EU:s CSIRT-nätverk och Europol konstaterade i december att agentbaserade offensiva ramverk redan har använts i EU och att flera medlemsstater har hanterat sådana incidenter. ENISA har ett utkast till teknisk vägledning om försvar mot AI-drivna hot ute på remiss ([ENISA](https://www.enisa.europa.eu/news/joint-statement-on-the-increased-level-of-cyber-threat-activities-across-the-union), återgivet av [CSA, sekundär](https://labs.cloudsecurityalliance.org/research/alt-ciso-briefing-2026-12-20/)). CERT-EU råder att internetexponerade system patchas inom ett dygn och att jouren har beslutsmandat i förväg, så att den kan agera utan att vänta på godkännande ([CSA, sekundär](https://labs.cloudsecurityalliance.org/research/frontier-ready-daily-20261218/)).

**Leta efter beteenden.** Konsolnamn, portar och user-agent kan ändras med en inställning. Det som är svårare att dölja:

- skurar med hundratals anrop på kort tid, många med AccessDenied eller fel
- att säkerhetsverktyg stängs av
- oväntad utgående trafik till modell-API:er eller AI-återförsäljare från servrar
- uppräkning av nycklar och hemligheter i molnet
- inloggningar och tjänstekonton som används på nya sätt
- samma teknik som prövas om och om igen i små varianter, eller två till tre angreppskedjor samtidigt
- nya försök från ett annat håll strax efter att en väg har stängts.

**Börja med Microsofts sex jaktfrågor.** Färdiga KQL-frågor finns i [Microsofts artikel](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/). Gränserna är Microsofts utgångsvärden och behöver anpassas till den egna miljön.

<div class="tabell">

| Leta efter | Utgångsvärde | Tänk på |
|---|---|---|
| Webbserver som startar skal eller nedladdningsverktyg | Minst 10 olika kommandorader på 5 minuter | Undanta byggservrar som kör Java eller Node.js |
| Skriptfiler som skrivs av en webb- eller databasprocess | Varje skriptfil från en databasprocess, eller minst 3 filer på 10 minuter | Uppdateringar av webbpubliceringssystem ger samma mönster |
| Kommandon som rör flera sorters hemlighetsfiler | Minst 3 sorter på 10 minuter per enhet och konto | |
| Tjänsteobjekt som loggar in från samma IP | Minst 3 tjänsteobjekt per timme med både lyckade och misslyckade försök | Kräver Entra ID P2. Felkod 7000215 eller 7000222 följd av en lyckad inloggning från samma IP ska utredas direkt |
| Skurar i webbloggar | Minst 100 olika sökvägar och 50 klientfel per minut från en IP | Larma inte enbart på verktygens user-agent, till exempel curl |
| Nya appuppgifter och ny roll | Båda ändringarna av samma identitet inom en timme | |

</div>

User-agent-strängarna `artex-enrich/*` och `norma/*` är tydliga ARTEX-spår när de syns, men de går att ändra. Andra ramverk kan ge samma beteendemönster, så en träff visar inte vilket ramverk som används. Ett tomt sökresultat betyder inte heller att ni klarat er: loggarna måste först samlas in. Fler trösklar finns i [detektionsreglerna]({{ '/detektionsregler.html' | relative_url }}).

**Skydda hemligheterna.** Läckta nycklar och lösenord är den vanligaste vägen in och det vanligaste målet. Sök efter hemligheter i egna repon, byt ut långlivade nycklar och övervaka hur de används. Använd hanterade identiteter där det går, och begränsa vem som får registrera appar och ge dem samtycke. Rotera varje hemlighet som har varit exponerad. I AWS:s egna incidentärenden med ARTEX började nästan hälften med exponerade långlivade IAM-nycklar och ungefär en tredjedel med uppgifter från metadatatjänsten, oftast via den äldre IMDSv1. Kräv därför IMDSv2 och ersätt långlivade nycklar med tillfälliga ([AWS](https://aws.amazon.com/blogs/security/how-to-detect-and-defend-against-artex-ai-agent-activity-in-your-aws-environment/)).

**Begränsa vägen vidare.** Strama åt webbservrarnas utgående trafik, så att skript inte kan hämtas och svar inte kan skickas ut. Stäng Shared Key, anonym blobläsning och grundläggande autentisering i Azure. Använd LAPS och tidsbegränsad åtkomst till administrationsportar. När privilegierad åtkomst kan nås på under tre timmar behöver inneslutningen vara automatisk, åtminstone för konton och enheter med säkra larm.

**Lägg ut lockbeten.** Agenter prövar det de hittar. I Microsofts tester minskade honungsfällor och falska hemligheter trafiken mot riktiga system och gav larm med hög träffsäkerhet. Artikeln anger inga siffror ([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/)).

**Testa med tillstånd.** Den som provar ramverk mot sin egen Azure-miljö måste följa Microsofts regler för penetrationstester. De förbjuder överdriven automatiserad trafik och att använda andras hemligheter, även sådana som läckt publikt. Bestäm i förväg hur läckta uppgifter som hittas under testet ska hanteras.

**Läs vidare på sajten:** [Kom ikapp]({{ '/kom-ikapp.html' | relative_url }}) (råden i 16 punkter) · [Detektionsregler]({{ '/detektionsregler.html' | relative_url }}) · [Perimeterchecklista]({{ '/perimeter-tips.html' | relative_url }}) · [IOC:er]({{ '/ioc.html' | relative_url }}) · [Ordlista]({{ '/ordlista.html' | relative_url }})

<section class="kallor">

## Källor

- CISA: [Defending Against Malicious Use of Agentic Offensive Frameworks](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks) (2026-11-30)
- NCSC-UK: [Familiar weaknesses exploited faster](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks)
- FBI/IC3: [PSA 2026-12-05](https://www.ic3.gov/PSA/2026/PSA261205)
- Google Threat Intelligence Group: [ARTEX and friends](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks)
- Microsoft: [What defenders need to know about ARTEX](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/) (2026-11-25) och [CyberStrikeAI mot Linux](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/) (2026-12-01)
- CrowdStrike: [New details on VAPOR PANDA's global ARTEX campaign](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/) (2026-12-10)
- Unit 42: [Cairn](https://unit42.paloaltonetworks.com/cairn-framework-ai-autonomous-attacks/) (2026-11-12)
- Okta: [How attackers use agentic offensive frameworks](https://www.okta.com/blog/threat-intelligence/how-attackers-use-agentic-offensive-frameworks/) (2026-12-01)
- Wiz: [Agentic attacks and ARTEX](https://www.wiz.io/blog/agentic-attacks-artex-offensive-ai-frameworks) och [intent-ID i ARTEX och Cairn](https://www.wiz.io/blog/agentic-offensive-frameworks-intent-ids-artex-cairn)
- Cisco Talos: [ARTEX and beyond](https://blog.talosintelligence.com/artex-and-beyond/)
- Check Point: [Hacking on autopilot](https://research.checkpoint.com/2026/hacking-on-autopilot-inside-artex-cybercrime-campaigns/)
- Datadog Security Labs: [ARTEX in AWS environments](https://securitylabs.datadoghq.com/articles/artex-agentic-attacks-aws-environments/)
- Sophos: [ARTEX attackers apply agentic AI](https://www.sophos.com/en-us/blog/artex-attackers-apply-agentic-ai)
- Arctic Wolf: [AntiFox](https://github.com/rtkwlf/wolf-tools/blob/main/pack_alerts/202611-antifox-alibaba-hosted-platforms-facilitate-web-cloud-intrusions/README.md)
- Spectrum Security: [Offensive AI tools in the wild](https://www.spectrum.security/blog/offensive-ai-tools-in-the-wild)
- GitGuardian: [AI pentesting tools beyond ARTEX](https://blog.gitguardian.com/ai-pentesting-tools-beyond-artex/)
- MITRE ATT&CK: [ARTEX, S9069](https://attack.mitre.org/software/S9069/) (2026-12-22)
- Unit 42: [Breaking the Agentic Attack Lifecycle](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) (2026-12-21) och [ARTEX-användning kopplad till CL-CRI-1331](https://github.com/PaloAltoNetworks/Unit42-timely-threat-intel/blob/main/2026-12-15-ARTEX-use-in-CL-CRI-1331-activity.txt) (2026-12-15)
- Okta: [State-aligned ARTEX operator targets chipmakers and newsmakers](https://www.okta.com/blog/threat-intelligence/state-aligned-artex-operator-targets-chipmakers-and-newsmakers/) (2026-12-17)
- Hunt.io: [Autonomous AI agents targeted 130+ aerospace and defense suppliers](https://hunt.io/blog/ai-agents-targeting-aerospace-defense-suppliers) (2026-12-21)
- SOCRadar: [ARTEX agents against U.S. government networks](https://socradar.io/research/artex-agents-us-government-networks/) (2026-12-23)
- Microsoft: [Beyond ARTEX: CyberStrikeAI](https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/) (2026-12-21) och [Behind the prompts](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/) (2026-12-23)
- Acronis TRU: [Cinnabar Starling](https://www.acronis.com/en/tru/posts/cinnabar-starling-an-ai-augmented-intrusion-campaign-targeting-us-policy-organizations/) (2026-12-21)
- Elastic Security Labs: [AWS intrusion traced to three CyberStrikeAI hosts](https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-intrusion-infrastructure) (2026-12-28)
- Zscaler ThreatLabz: [China-nexus threat actor weaponizes Cairn](https://www.zscaler.com/blogs/security-research/china-nexus-threat-actor-weaponizes-cairn-large-scale-ai-assisted-attack) (2026-12-09)
- Fortinet: [ARTEX and the rise of autonomous AI attack campaigns](https://www.fortinet.com/blog/industry-trends/artex-rise-of-autonomous-ai-attack-campaigns) (2026-12-22)
- AWS Security: [Detect and defend against ARTEX AI agent activity in AWS](https://aws.amazon.com/blogs/security/how-to-detect-and-defend-against-artex-ai-agent-activity-in-your-aws-environment/) (2026-12-18)
- ENISA, CSIRTs Network och Europol: [Joint statement on the increased level of cyber threat activities](https://www.enisa.europa.eu/news/joint-statement-on-the-increased-level-of-cyber-threat-activities-across-the-union) (2026-12-18)
- Cloud Security Alliance: [Frontier Ready Daily 2026-12-18](https://labs.cloudsecurityalliance.org/research/frontier-ready-daily-20261218/) (om CERT-EU) och [CISO Daily Briefing 2026-12-20](https://labs.cloudsecurityalliance.org/research/alt-ciso-briefing-2026-12-20/) (om ENISA) (sekundär)
- ForeThreat: [Censys om PentestCode och kapade nedladdningar](https://forethreat.com/news/censys-pentestcode-ai-agent-download-hijacks-dec-2026/) (2026-12-23) (sekundär)
- pipeawk: [Strix och DeepSeek V4 Pro i NemesIIS-intrång](https://dev.to/mmontuori/inside-the-5-hour-ai-agent-intrusion-how-attackers-wired-strix-and-deepseek-v4-pro-into-3356) (2026-12-22, bygger på JPCERT/CC) (sekundär)
- ThreatDefence: [agentic-attack-detections](https://github.com/ThreatDefence/agentic-attack-detections) (MIT)

</section>
