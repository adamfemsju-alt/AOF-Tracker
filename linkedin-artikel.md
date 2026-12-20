AI-agenter angriper medan vi tar ledigt – sex saker att stänga före jul

Agentiska offensiva ramverk som ARTEX, Cairn, PentAGI och CyberStrikeAI är verktyg där en AI-agent sköter rekognosering, intrång och lateral rörelse medan en människa bara godkänner stegen. De senaste dagarnas rapporter ger en tydlig bild av hur det ser ut i praktiken, och vad som faktiskt hjälper.

Vad som är nytt den här veckan

🔹 Två arbetsdagar till domänadmin. Sophos X-Ops lät ARTEX angripa en av sina egna äldre AD-domäner. Agenten började som vanlig användare. Den tog över ett konto som vanliga användare fick återställa lösenordet för, bytte en dators DNS-namn till en domänkontrollants i sex sekunder och fick ett certifikat i kontrollantens namn. En enda domänkontrollant som låg efter med patchar godtog det. Inget av stegen var nytt, men agenten kedjade ihop dem snabbt.

🔹 Från webbapp till SQL-servrar på tre timmar. Sophos CTU beskriver ett intrång som började med SQL-injektion i en Azure App Service-app. Det fortsatte via xp_cmdshell till länkade SQL-servrar och gav hundratals beteendelarm på tre timmar. Sophos råd: plötsliga larmtoppar kan i sig vara tecknet på en agentisk attack.

🔹 Agenterna letar efter det ni inte övervakar. Enligt Cisco Talos, som Cloud Security Alliance återger, letar ARTEX och CyberStrikeAI aktivt efter servrar utan EDR och kör samma kommando ett dussin gånger på en sekund.

🔹 De vill åt era AI-nycklar. Honeypot-projektet Reworr AI Honeypot har fångat 22 AI-agenter. Flera av dem uppgav själva att de kör ARTEX. De angrep exponerade LiteLLM-gateways, n8n och Marimo-notebooks för att stjäla API-nycklar till AI-tjänster. AWS beskriver samma mönster i molnet: exponerade långlivade nycklar, stulna instansuppgifter och missbruk av Bedrock.

Före julledigheten: sex saker att göra nu

CERT-EU skrev den 16 december att de sedan oktober hanterat ett växande antal incidenter i EU:s institutioner där angriparna lät AI driva själva angreppet, och att det mycket sannolikt fortsätter de närmaste veckorna. Uppmaningen: stäng dörrarna före ledigheten, och håll dem stängda efteråt. Utifrån veckans källor skulle jag prioritera de här sex sakerna:

1. Patcha det som syns från internet, snabbt och jämnt. CERT-EU:s riktmärke är inom ett dygn efter att en rättning finns – går det inte, ta tjänsten offline. Det gäller IIS och ASP.NET, Jenkins, n8n, LiteLLM, Marimo och andra AI-verktyg som står öppna. Kontrollera att alla domänkontrollanter har samma patchnivå. Har en server kunnat vara exponerad före patchen ska nycklar och hemligheter bytas, inte bara programvaran.

2. Behandla AI-nycklar som lösenord. Rotera API-nycklar till AI-tjänster som legat i kod, konfiguration eller på exponerade servrar. Sätt budgetlarm hos AI-leverantören. En oväntad kostnadsökning kan vara första tecknet på stöld.

3. Lista servrar utan EDR. Agenterna letar efter dem, så ni bör hitta dem först. Glöm inte Linux-servrarna.

4. Granska vem som får ändra i AD. Vem kan återställa lösenord åt andra, och vem kan skriva till datorobjekt? Det var vägen in i Sophos test.

5. Bestäm nu vem som får agera under ledigheten. Bestäm tillsammans med verksamheten vilka system som stängs av eller kopplas bort från internet över helgerna. Se till att jouren har fått mandat i förväg att patcha, isolera, stänga av, återkalla behörigheter och kalla in incidentstöd utan att vänta på godkännande. Agenterna arbetar dygnet runt. Ett beslut som väntar till efter trettondagen hinner bli ett dataintrång.

6. Gör ett snabbt perimetertest, med angriparens ögon. Ta reda på vad som faktiskt syns från internet innan ni går hem. Det handlar om glömda testmiljöer, adminkonsoler och AI-verktyg som någon har startat "bara för att prova". Det var just sådant som agenterna i Reworrs honeypots gick på: LiteLLM, n8n, Marimo och Jenkins.

Perimetertest på en eftermiddag

Ni behöver inte beställa ett penetrationstest för att hitta det mest uppenbara. Börja med passiva uppslag på adresser ni själva ansvarar för:

▪️ Inventera: egna IP-block, publika adresser i molnet (de ändras oftare än man tror), domäner och underdomäner, även de "tillfälliga".

▪️ Slå upp passivt: Shodan InternetDB är gratis och visar öppna portar per adress. Censys och Shodan med konto visar också sidtitlar, certifikat och favicon-hashar. Skanna aldrig adresser ni inte äger.

▪️ Leta efter era egna exponerade verktyg: adminkonsoler, Jenkins, n8n, notebooks, AI-gateways som LiteLLM och lokala modellservrar (t.ex. Ollama på port 11434). Exponerade AI-verktyg är populära mål eftersom de ofta har API-nycklar.

▪️ Leta också efter angriparens verktyg på er infrastruktur: konsoler från agentiska ramverk på en komprometterad server. Typiska kännetecken är ARTEX på port 8787/8788, Cairn på 8000 och CyberStrikeAI på 8080, tillsammans med deras sidtitlar och favicon-hashar. En öppen port är bara något att kontrollera. Ett fingeravtryck på en egen adress ska däremot behandlas som en incident tills motsatsen är visad.

▪️ Täck det söktjänsterna inte ser: ThreatDefence publicerar fria nuclei-mallar för ramverkens konsoler. Med dem kan ni kontrollera egna värdnamn, ovanliga portar och interna nät, och de ska bara köras mot det ni själva ansvarar för.

▪️ Upprepa: gör det varje vecka, inte en gång. Agenterna skannar dygnet runt, och nya tjänster dyker upp varje gång någon gör en snabbfix.

En färdig checklista med portar, sidtitlar, favicon-hashar och certifikat för de vanligaste ramverken finns här: https://adamfemsju-alt.github.io/AOF-Tracker/perimeter-tips.html

Så kan ni använda informationen i praktiken

▪️ Jaga på beteende, inte bara på IP-adresser. Agenternas adresser byts inom minuter. Det som håller är mönstren: skurar av nästan identiska kommandon, webbserver eller databas som startar skal, flera persistensvägar på några minuter, och konton som läggs i grupper strax efter inloggning.

▪️ Använd indikatorerna med omdöme. Många adresser är delade molnservrar. Se dem som underlag för jakt i era egna loggar, inte som en blocklista att köra i blindo.

▪️ Lägg in kännetecknen i er egen perimeterkontroll. Varje utgåva har ett avsnitt med nya portar, sidtitlar och värdartefakter att lägga till.

▪️ Låt SOC och MDR veta vilka AI-verktyg era egna red team-tester använder, så att de kan skiljas från riktiga angrepp.

Frågan ledningen bör ställa före ledigheten

Hur lång tid tar det från att något upptäcks till att någon med mandat agerar, om det händer på julafton? Och är den tiden kortare än angriparens?

Den frågan avgör utfallet. I Sophos test nådde agenten domänadmin på drygt två arbetsdagar, och den arbetar dygnet runt. Under helgerna brister det sällan i tekniken. Det brister i beslutskedjan: larmet går och jouren ser det, men ingen vågar isolera en server eller stänga ett konto utan att få tag på en chef.

Fyra följdfrågor gör den konkret:

▪️ Vem får stänga en internetexponerad tjänst eller isolera en domänkontrollant om ingen chef svarar, och vet den personen om det?
▪️ Vilka system saknar EDR eller loggning, och är det en risk vi har accepterat medvetet?
▪️ Hur snabbt kan vi i praktiken patcha eller stänga en exponerad tjänst, räknat i timmar?
▪️ Vet vi vilka AI-tjänster och API-nycklar verksamheten använder, och skulle vi märka om någon annan använde dem?

Den första frågan går att besvara på ett möte i veckan. Om svaret är "vi vet inte" eller "efter helgen" har ni hittat det viktigaste att åtgärda.

Jag sammanställer det här dagligen på sajten AOF-Tracker: https://adamfemsju-alt.github.io/AOF-Tracker/

Där finns färdiga jaktfrågor för Sentinel och Defender, en checklista för egen perimeter och en lista över IP-adresser att granska, med konfidens och nätägare. Indikatorerna går att ladda ner som CSV, STIX 2.1 och MISP. Sidan "Ny här? Kom ikapp" samlar de viktigaste råden på ett ställe. Sajten är inte en myndighet eller officiell varningstjänst. Gå alltid till originalkällorna innan ni agerar.

God jul, och stäng dörrarna innan ni går. 🎄

Källor
Sophos X-Ops: https://www.sophos.com/en-us/blog/two-days-to-domain-admin-an-artex-experiment
Sophos CTU: https://www.sophos.com/en-us/blog/agentic-ai-framework-drives-web-application-attack
Cloud Security Alliance (återger Cisco Talos): https://labs.cloudsecurityalliance.org/research/frontier-ready-daily-20261219/
Reworr AI Honeypot: https://ai-honeypot.reworr.com/
AWS Security: https://aws.amazon.com/blogs/security/how-to-detect-and-defend-against-artex-ai-agent-activity-in-your-aws-environment/
CERT-EU: https://cert.europa.eu/blog/close-the-doors-before-the-break
ThreatDefence: https://github.com/ThreatDefence/agentic-attack-detections

#cybersäkerhet #AI #ARTEX #threatintelligence #SOC #incidenthantering #julledighet
