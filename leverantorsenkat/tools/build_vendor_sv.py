from openpyxl import Workbook
from openpyxl.styles import Font, PatternFill, Alignment, Border, Side
from openpyxl.worksheet.datavalidation import DataValidation
from openpyxl.formatting.rule import FormulaRule, CellIsRule
from openpyxl.comments import Comment

F = "Arial"
BLUE = "1F3A6E"
INPUT = PatternFill("solid", fgColor="FFF2CC")
BUYER = PatternFill("solid", fgColor="E7E6E6")
HEAD = PatternFill("solid", fgColor=BLUE)
SUB = PatternFill("solid", fgColor="D9E2F3")
thin = Side(style="thin", color="BFBFBF")
BOX = Border(left=thin, right=thin, top=thin, bottom=thin)

def f(bold=False, color="000000", size=10, italic=False):
    return Font(name=F, bold=bold, color=color, size=size, italic=italic)

WRAP = Alignment(wrap_text=True, vertical="top")
BUYER_ORG = "[Upphandlande organisation]"

YES, PART, NO, NA = "Ja", "Delvis", "Nej", "Ej tillämpligt"

C = {
 1: "1 – Inventering och kontroll av verksamhetens tillgångar",
 2: "2 – Inventering och kontroll av programvara",
 3: "3 – Dataskydd",
 4: "4 – Säker konfiguration av tillgångar och programvara",
 5: "5 – Kontohantering",
 6: "6 – Hantering av åtkomstkontroll",
 7: "7 – Kontinuerlig sårbarhetshantering",
 8: "8 – Hantering av granskningsloggar",
 9: "9 – Skydd för e-post och webbläsare",
 10: "10 – Skydd mot skadlig kod",
 11: "11 – Dataåterställning",
 13: "13 – Nätverksövervakning och nätverksskydd",
 14: "14 – Säkerhetsmedvetenhet och kompetensutbildning",
 15: "15 – Hantering av tjänsteleverantörer",
 16: "16 – Applikationssäkerhet",
 17: "17 – Incidenthantering",
 18: "18 – Penetrationstester",
}
SA = "A – Grundläggande cyberhygien"
SB = "B – Tillägg för IT-tjänster"

Q = [
("A01",SA,1,"1.1","IG1","Inventering av hårdvara",
 "Har ni en aktuell förteckning över all hårdvara (användarenheter, servrar, nätverksutrustning och molnresurser) som används för att leverera tjänsterna till oss?",
 "Beskrivning av verktyg eller process för inventering; datum för senaste genomgång.",NO,4),
("A02",SA,2,"2.1, 2.3","IG1","Inventering av programvara",
 "Har ni en förteckning över godkänd programvara på de tillgångar som används för att leverera tjänsterna, och tar ni bort eller blockerar ej godkänd programvara?",
 "Policy eller tillåtlista för programvara; verktyg som används (t.ex. MDM, EDR).",NO,3),
("A03",SA,3,"3.2 (3.7 IG2)","IG1","Datainventering och klassning",
 "Har ni identifierat var våra data (inklusive personuppgifter) kommer att lagras och behandlas, och klassar ni information efter känslighet?",
 "Datainventering eller beskrivning av dataflöden; policy för informationsklassning; lagrings- och behandlingsplatser (länder).",NO,4),
("A04",SA,4,"4.1","IG1","Säker konfiguration",
 "Tillämpar ni dokumenterade säkerhetskonfigurationer (härdning) på alla system som används för att leverera tjänsterna, inklusive byte av standardlösenord och avstängning av onödiga tjänster och portar?",
 "Härdningsstandard (t.ex. CIS Benchmarks); rapport över efterlevnad av konfigurationer.",NO,5),
("A05",SA,10,"10.3","IG1","Flyttbara lagringsmedia",
 "Är autorun/autoplay avstängt och användningen av flyttbara lagringsmedia (USB-minnen, externa diskar) begränsad på system som hanterar våra data?",
 "Policy för enhetskontroll; konfiguration i GPO eller MDM.",NO,3),
("A06",SA,5,"5.1, 5.3","IG1","Kontoförteckning och avslut",
 "Har ni en förteckning över alla användar-, administratörs- och tjänstekonton, granskar ni den minst kvartalsvis, och inaktiverar ni konton för avslutad personal och inaktiva konton skyndsamt?",
 "Rutin för nyanställning, förflyttning och avslut; protokoll från senaste behörighetsgranskning; tidsgräns för att stänga konton vid avslut.",NO,5),
("A07",SA,6,"6.5","IG1","MFA för administrativ åtkomst",
 "Krävs flerfaktorsautentisering (MFA) för all administrativ och privilegierad åtkomst till system som används för att leverera tjänsterna?",
 "Policy för MFA / villkorad åtkomst i identitetstjänsten (skärmbild eller konfigurationsexport).",YES,5),
("A08",SA,6,"6.3, 6.4","IG1","MFA för användare och fjärråtkomst",
 "Krävs MFA för alla användare av internetexponerade applikationer och för all fjärråtkomst till nätverk (VPN, fjärrskrivbord, molnkonsoler)?",
 "MFA-policy och omfattning; förteckning över eventuella undantag med kompenserande åtgärder.",YES,5),
("A09",SA,6,"6.1, 6.2","IG1","Minsta möjliga behörighet",
 "Tilldelas behörigheter enligt principen om minsta möjliga behörighet och utifrån roll, genom en dokumenterad godkännandeprocess, och tas de bort skyndsamt när de inte längre behövs?",
 "Policy för behörighetshantering; rollmodell; exempel på beslut om tilldelning och borttagning av behörigheter.",NO,4),
("A10",SA,5,"5.4","IG1","Separata administratörskonton",
 "Utförs administrativa uppgifter enbart med särskilda administratörskonton, åtskilda från konton som används för e-post, webbsurf och dagligt arbete?",
 "Policy för privilegierad åtkomst; eventuellt verktyg för hantering av privilegierad åtkomst (PAM).",NO,4),
("A11",SA,7,"7.1, 7.2 (7.5, 7.6 IG2)","IG1","Sårbarhetshantering",
 "Har ni en dokumenterad process för sårbarhetshantering, inklusive regelbunden intern och extern sårbarhetsskanning och riskbaserade tidsgränser för åtgärd?",
 "Policy för sårbarhetshantering med tidsgränser för åtgärd; sammanfattning av senaste skanning (antal kritiska och höga sårbarheter).",YES,5),
("A12",SA,7,"7.3, 7.4","IG1","Uppdateringshantering",
 "Installeras säkerhetsuppdateringar för operativsystem och applikationer i rätt tid och konsekvent, med en fastställd maximal tid för kritiska uppdateringar?",
 "Policy för uppdateringar med tidsgränser; aktuell statistik över uppdateringsgrad.",YES,5),
("A13",SA,8,"8.1, 8.2, 8.3 (8.10 IG2)","IG1","Insamling av granskningsloggar",
 "Samlar ni in granskningsloggar från system som används för att leverera tjänsterna (inloggningar, administrativa åtgärder, nätverks- och säkerhetsutrustning) och sparar dem i minst 90 dagar?",
 "Loggningsstandard; inställningar för lagringstid; loggplattform eller SIEM som används.",NO,4),
("A14",SA,8,"8.11","IG2","Logggranskning och övervakning",
 "Granskas eller övervakas loggarna aktivt (t.ex. larm i SIEM, SOC- eller MDR-tjänst) för att upptäcka misstänkt aktivitet?",
 "Rutin för övervakning; SOC/MDR-avtal och bevakningstider; centrala larmscenarier.",NO,4),
("A15",SA,9,"9.5 (IG2), 9.7 (IG3)","IG2","Skydd för e-post",
 "Har ni skydd för e-post, till exempel filtrering mot nätfiske och skadlig kod samt SPF, DKIM och DMARC på era e-postdomäner?",
 "E-postsäkerhetsprodukt som används; DMARC-policy (p=quarantine eller p=reject).",NO,5),
("A16",SA,9,"9.2","IG1","DNS-filtrering",
 "Använder ni DNS-filtrering för att blockera åtkomst till kända skadliga domäner från system som används för att leverera tjänsterna?",
 "DNS-filtreringstjänst som används och dess omfattning.",NO,3),
("A17",SA,13,"13.1","IG2","Nätverksövervakning",
 "Övervakar ni centralt nätverkstrafik och säkerhetshändelser för tecken på intrång (t.ex. ovanliga utgående anslutningar, lateral förflyttning)?",
 "Verktyg för nätverksövervakning, IDS eller NDR; process för larm och eskalering.",NO,3),
("A18",SA,14,"14.1, 14.2","IG1","Utbildning i säkerhetsmedvetenhet",
 "Genomgår all personal med åtkomst till våra data eller system utbildning i säkerhetsmedvetenhet minst årligen, inklusive nätfiske och social manipulation?",
 "Beskrivning av utbildningsprogrammet; genomförandegrad senaste 12 månaderna; resultat från nätfiskeövningar.",NO,4),
("A19",SA,14,"14.9","IG2","Rollanpassad utbildning",
 "Får personal i privilegierade roller, IT-drift och utveckling ytterligare rollanpassad säkerhetsutbildning?",
 "Utbildningsmatris per roll; exempel på genomförda kurser.",NO,3),
("A20",SA,17,"17.1, 17.2, 17.3 (17.4 IG2)","IG1","Incidenthantering och rapportering",
 "Har ni en dokumenterad och testad process för incidenthantering med utsedda roller, och kommer ni att underrätta oss om säkerhetsincidenter som påverkar våra data eller tjänster inom en överenskommen tid?",
 "Incidenthanteringsplan (sammanfattning); datum för senaste övning; utlovad tid för underrättelse till kund (timmar).",YES,5),
("B01",SB,11,"11.1, 11.2, 11.4","IG1","Säkerhetskopiering",
 "Tar ni automatiska säkerhetskopior av system och data som används för tjänsterna, med minst en kopia isolerad från produktionsmiljön (offline eller oföränderlig)?",
 "Policy för säkerhetskopiering; frekvens; hur den isolerade kopian skyddas.",YES,5),
("B02",SB,11,"11.5","IG2","Test av återställning",
 "Testar ni återställning från säkerhetskopia minst årligen, och uppfyller de testade återställningstiderna överenskommen RTO och RPO för tjänsterna?",
 "Datum och resultat för senaste återställningstest; angiven RTO och RPO.",NO,4),
("B03",SB,15,"15.1 (15.2 IG2)","IG1","Underleverantörer och underbiträden",
 "Har ni en förteckning över underleverantörer och underbiträden som deltar i leveransen av tjänsterna, och bedömer ni deras säkerhet före och under uppdraget?",
 "Förteckning över underbiträden med lokalisering; process för säkerhetsbedömning av leverantörer.",NO,4),
("B04",SB,3,"3.10, 3.11","IG2","Kryptering",
 "Krypteras våra data vid överföring och lagring, med aktuella branschstandardalgoritmer och hanterade nycklar?",
 "Krypteringsstandarder (t.ex. TLS 1.2+, AES-256); hantering av krypteringsnycklar.",NO,4),
("B05",SB,16,"16.1","IG2","Säker utveckling",
 "Om programvara utvecklas inom tjänsterna, följer ni en process för säker utveckling (t.ex. kodgranskning, skanning av beroenden, säkerhetstester)? Svara Ej tillämpligt om ingen utveckling ingår.",
 "Policy för säker utveckling; verktyg för kod- och beroendeskanning.",NO,4),
("B06",SB,18,"18.1, 18.2","IG2","Penetrationstester",
 "Genomgår de system som används för att leverera tjänsterna oberoende penetrationstester minst årligen, med uppföljning av att brister åtgärdas?",
 "Sammanfattning av senaste penetrationstest eller intyg; status för åtgärder.",NO,3),
]

SC = "C – Hotbaserade tillägg"
Q += [
("C01",SC,10,"10.1, 10.2 (10.7 IG2)","IG1","Endpoint detection and response (EDR)",
 "Används EDR eller beteendebaserat skydd mot skadlig kod på alla servrar och användarenheter som används för att leverera tjänsterna, med manipulationsskydd aktiverat och larm som hanteras dygnet runt?",
 "EDR-produkt och täckning (% av servrar och klienter); inställning för manipulationsskydd; vem som hanterar larm och när (egen SOC eller MDR, dygnet runt?).",YES,5),
("C02",SC,6,"6.5 (nätfiskeresistent MFA går utöver CIS grundnivå)","IG1","Nätfiskeresistent MFA och verifiering vid återställning",
 "Krävs nätfiskeresistent MFA (t.ex. FIDO2-säkerhetsnycklar eller passkeys) för administrativ åtkomst och fjärråtkomst, och verifierar er servicedesk identiteten på ett tillförlitligt sätt innan lösenord eller MFA återställs?",
 "Tillåtna MFA-metoder per kontotyp; servicedeskens rutin för identitetskontroll vid återställning av lösenord och MFA.",NO,5),
("C03",SC,7,"7.2, 7.7 (7.7 IG2)","IG1","Uppdatering styrd av aktivt utnyttjande",
 "Prioriterar ni åtgärder utifrån känt utnyttjande (t.ex. CISA KEV, EPSS), med fasta tidsgränser för internetexponerade system, och skannar ni regelbundet er externa attackyta efter exponerade tjänster?",
 "Tidsgränser för åtgärd av kända utnyttjade sårbarheter i internetexponerade system; metod och frekvens för skanning av extern attackyta.",NO,5),
("C04",SC,8,"8.2, 8.11 (8.11 IG2)","IG1","Säkerhet i moln- och Microsoft 365-miljöer",
 "Är granskningsloggar aktiverade och övervakade i de moln- och SaaS-miljöer som används för tjänsterna (t.ex. Microsoft 365, Google Workspace, AWS, Azure), blockeras eller larmar ni på automatisk vidarebefordran av e-post externt och misstänkta inkorgsregler, och är åtkomst till molnlagring begränsad och loggad?",
 "Inställningar och lagringstid för granskningsloggar; policy för automatisk vidarebefordran; larm för inkorgsregler och massnedladdning från molnlagring.",NO,4),
("C05",SC,13,"13.1 (IG2), 3.13 (IG3)","IG2","Upptäckt av dataexfiltrering",
 "Upptäcker och begränsar ni stora eller ovanliga utgående dataöverföringar från system som innehåller våra data (t.ex. filtrering av utgående trafik, DLP, larm vid uppladdning till ej godkända molntjänster)?",
 "Metod för filtrering av utgående trafik; DLP eller larm för exfiltrering; exempel på larmscenarier.",NO,4),
("C06",SC,13,"Ingen direkt CIS v8.1-skyddsåtgärd","–","Motståndskraft mot DDoS",
 "Är de internetexponerade delarna av tjänsterna skyddade mot överbelastningsattacker (DDoS), och finns dokumenterade åtaganden om tillgänglighet vid sådana händelser?",
 "DDoS-skyddstjänst och omfattning; tillgänglighetsmål och åtaganden om åtgärder under en attack.",NO,3),
("C07",SC,16,"16.4, 16.5 (IG2)","IG2","Leveranskedja för programvara",
 "Om programvara utvecklas eller driftsätts inom tjänsterna, har ni en förteckning (t.ex. SBOM) över tredjepartskomponenter och kontrollerar ni deras integritet och ursprung före användning? Svara Ej tillämpligt om det inte är aktuellt.",
 "Arbetssätt för SBOM; skanning av beroenden och integritetskontroller (t.ex. signerade paket, låsta versioner, privata paketregister).",NO,4),
]

THREAT = {
"A01":"Okända tillgångar uppdateras inte – ENISA ETL 2026: utnyttjande av sårbarheter ~60 % av kända intrångsvägar",
"A02":"T1219 Remote Access Tools (Picus 2026 topp 10); T1105 Ingress Tool Transfer",
"A03":"T1530 Data from Cloud Storage; ENISA ETL 2026: dataexfiltrering i ~73 % av ransomware-fallen",
"A04":"ENISA ETL 2026: felkonfiguration/oavsiktlig exponering ~21 % av kända intrångsvägar",
"A05":"T1091 Replication Through Removable Media; T1052 Exfiltration Over Physical Medium",
"A06":"T1078 Valid Accounts",
"A07":"T1078.004 Cloud Accounts (Red Canary 2026 nr 1)",
"A08":"T1078.004 Cloud Accounts; T1133 External Remote Services",
"A09":"T1078 Valid Accounts – begränsar konsekvensen av ett komprometterat konto",
"A10":"T1078 Valid Accounts; T1555 Credentials from Password Stores (Picus 2026 nr 3)",
"A11":"T1190 Exploit Public-Facing Application; M-Trends 2026: exploits 32 % av initiala intrångsvägar",
"A12":"T1190 Exploit Public-Facing Application; ENISA ETL 2026: utnyttjande ~60 % av kända intrångsvägar",
"A13":"Upptäckt av T1078, T1059; M-Trends 2026: mediantid för oupptäckt intrång 14 dagar",
"A14":"Upptäckt av T1114.003 Email Forwarding Rule och T1564.008 Email Hiding Rules (Red Canary 2026 topp 10)",
"A15":"T1566 Phishing; ENISA ETL 2026: nätfiske ~78 % av fall med social manipulation",
"A16":"T1071 Application Layer Protocol (Picus 2026 nr 5); T1566.002 Spearphishing Link",
"A17":"T1071 Application Layer Protocol; T1041 Exfiltration Over C2 Channel",
"A18":"T1566 Phishing; T1204.004 Malicious Copy and Paste / ClickFix (Red Canary 2026 topp 10)",
"A19":"T1195 Supply Chain Compromise; T1078 Valid Accounts",
"A20":"M-Trends 2026: åtkomst lämnas vidare till en annan hotaktör på i median 22 sekunder",
"B01":"T1486 Data Encrypted for Impact (Picus 2026 nr 10); T1490 Inhibit System Recovery",
"B02":"T1486 Data Encrypted for Impact; T1490 Inhibit System Recovery",
"B03":"T1199 Trusted Relationship; ENISA ETL 2026: incidenter via tredje part och leveranskedja",
"B04":"T1530 Data from Cloud Storage; T1040 Network Sniffing",
"B05":"T1195.001 Compromise Software Dependencies and Development Tools",
"B06":"T1190 Exploit Public-Facing Application – verifierar faktisk exponering",
"C01":"T1055 Process Injection (Picus nr 1), T1059 Command and Scripting Interpreter, T1562 Impair Defenses, T1036 Masquerading, T1547 Autostart, T1047 WMI, T1027 Obfuscation",
"C02":"T1078.004 Cloud Accounts; T1621 MFA Request Generation; T1566.004 Spearphishing Voice",
"C03":"T1190 Exploit Public-Facing Application; T1133 External Remote Services; ENISA ETL 2026 rekommenderar prioritering enligt KEV/EPSS",
"C04":"T1078.004 Cloud Accounts; T1114.003 Email Forwarding Rule; T1564.008 Email Hiding Rules; T1530 Data from Cloud Storage",
"C05":"T1041 Exfiltration Over C2 Channel; T1567 Exfiltration Over Web Service; ENISA ETL 2026: exfiltrering i ~73 % av ransomware-fallen",
"C06":"T1498 Network Denial of Service; ENISA ETL 2026: DDoS ~51 % av registrerad aktivitet",
"C07":"T1195.001 Compromise Software Dependencies and Development Tools; ENISA ETL 2026: manipulerade npm-paket och bibliotek",
}
SUBC = PatternFill("solid", fgColor="E2EFDA")

from soc_sv import SD, Q_D, THREAT_D
Q += Q_D
THREAT.update(THREAT_D)
SUBD = PatternFill("solid", fgColor="FCE4D6")
INC = "'Sammanställning'!$C$8"   # Del D ingår (Ja/Nej)

wb = Workbook()

# ---------------- Instruktioner ----------------
ins = wb.active
ins.title = "Instruktioner"
ins.sheet_view.showGridLines = False
ins.column_dimensions["A"].width = 3
ins.column_dimensions["B"].width = 30
ins.column_dimensions["C"].width = 95
r = 2
ins.cell(r,2,"Självskattning av cyberhygien för verksamhetsutövare och leverantörer").font = f(True, BLUE, 16); r += 1
ins.cell(r,2,"Egen verksamhet eller leverantör · baserad på CIS Critical Security Controls v8.1").font = f(False,"595959",11); r += 2

def para(label, text):
    global r
    a = ins.cell(r,2,label); a.font = f(True); a.alignment = WRAP
    c = ins.cell(r,3,text); c.font = f(); c.alignment = WRAP
    r += 1

para("Syfte", f"{BUYER_ORG} använder detta frågeformulär för att bedöma grundläggande cyberhygien, i den egna verksamheten eller hos en leverantör av IT-tjänster. Vid upphandling ingår svaren i utvärderingen av anbudet och kan bli en del av avtalet. Vid uppföljning av en leverantör eller självskattning av den egna verksamheten är svaren underlag för förbättringar. Svaren kan komma att verifieras.")
para("Omfattning", "Besvara frågorna för de system, personer och platser som bedömningen omfattar: i den egna verksamheten de som stödjer verksamheten, och hos en leverantör de som används för att leverera tjänsterna, inklusive eventuella underleverantörer.")
para("Vem ska fylla i", "En person med ansvar för informationssäkerhet hos er. En behörig firmatecknare ska underteckna försäkran på fliken Leverantörsuppgifter.")
r += 1
ins.cell(r,2,"Så fyller ni i").font = f(True, BLUE, 12); r += 1
for s in [
 "1. Fyll i fliken Leverantörsuppgifter.",
 "2. På fliken Frågeformulär väljer ni ett svar för varje fråga i rullistan i kolumnen Svar.",
 "3. Beskriv nuvarande arbetssätt under Leverantörens kommentarer. Vid svaret Delvis eller Nej, beskriv bristen och eventuella planerade åtgärder med datum.",
 "4. Under Hänvisning till underlag anger ni vilka dokument ni bifogar (filnamn och avsnitt). Klistra inte in konfidentiella dokument i arbetsboken.",
 "5. Ändra inte de grå kolumnerna eller fliken Sammanställning; de används för beställarens utvärdering.",
]:
    c = ins.cell(r,3,s); c.font = f(); c.alignment = WRAP; r += 1
r += 1
ins.cell(r,2,"Svarsalternativ").font = f(True, BLUE, 12); r += 1
for k,v in [(YES,"Fullt infört för alla system som omfattas, och underlag kan lämnas."),
            (PART,"Infört för vissa system eller endast delvis; beskriv bristen och åtgärdsplanen."),
            (NO,"Inte infört."),
            (NA,"Gäller inte de tjänster som omfattas; förklara varför i kommentaren.")]:
    para(k, v)
r += 1
ins.cell(r,2,"Färgförklaring").font = f(True, BLUE, 12); r += 1
for fill, lab, txt in [(INPUT,"Gul","Leverantören fyller i."),
                       (BUYER,"Grå","Endast för beställaren – ändra inte."),
                       (None,"Vit","Fast text eller beräknat värde – ändra inte.")]:
    c = ins.cell(r,2,lab); c.font = f(True); c.border = BOX
    if fill: c.fill = fill
    ins.cell(r,3,txt).font = f(); r += 1
r += 1
ins.cell(r,2,"Exempel på ifylld rad").font = f(True, BLUE, 12); r += 1
for k,v,inp in [("Fråga","A07 – Krävs flerfaktorsautentisering (MFA) för all administrativ och privilegierad åtkomst …?",False),
            ("Svar",PART,True),
            ("Leverantörens kommentarer","MFA krävs via villkorad åtkomst i Entra ID för alla administratörsroller i molnet. Två äldre servrar i egen drift använder lokala administratörskonton utan MFA; övergång till PAM med MFA planeras till 2026-12-31.",True),
            ("Hänvisning till underlag","Bilaga 3 – Policy för åtkomstkontroll v2.1, avsnitt 4.2; Bilaga 4 – export av villkorad åtkomst.",True)]:
    ins.cell(r,2,k).font = f(True)
    c = ins.cell(r,3,v); c.font = f(italic=True); c.alignment = WRAP
    if inp: c.fill = INPUT
    r += 1
r += 1
ins.cell(r,2,"Utvärdering (beställare)").font = f(True, BLUE, 12); r += 1
para("Poängsättning", f"{YES} = 1, {PART} = 0,5, {NO} = 0; {NA} räknas inte. Varje fråga har en vikt 1–5. Totalpoängen är uppnådda viktade poäng i förhållande till maximal poäng för besvarade frågor.")
para("Kritiska frågor", f"Frågor markerade Kritisk = {YES} är minimikrav. Svaret {NO} på någon av dem innebär att anbudet bedöms som ej godtagbart, oavsett totalpoäng.")
para("Om ramverket", "Hänvisningarna följer CIS Controls v8.1. IG = Implementation Group (IG1 är den grundläggande nivån, IG2/IG3 är mer avancerade). Del A omfattar grundläggande cyberhygien; del B lägger till områden som är särskilt viktiga vid leverans av IT-tjänster; del C lägger till skydd mot de hot som rapporteras mest i ENISA Threat Landscape 2026 och aktuella rapporter om MITRE ATT&CK-tekniker (Red Canary, Picus, Mandiant M-Trends 2026). Kolumnen Hotkoppling på fliken Frågeformulär visar vilket hot varje fråga adresserar.")
para("Del D – SOC och MDR", "Del D besvaras bara när upphandlingen avser en SOC- eller MDR-tjänst. Den mäter förmågan att upptäcka och hantera angrepp i beställarens miljö och bygger på SOC-CMM, MITRE:s 11 Strategies of a World-Class Cybersecurity Operations Center och kraven i cybersäkerhetslagen. Välj på fliken Sammanställning om del D ingår i utvärderingen.")

# ---------------- Leverantörsuppgifter ----------------
sd = wb.create_sheet("Leverantörsuppgifter")
sd.sheet_view.showGridLines = False
sd.column_dimensions["A"].width = 3
sd.column_dimensions["B"].width = 44
sd.column_dimensions["C"].width = 60
sd.column_dimensions["D"].width = 40
r = 2
sd.cell(r,2,"Leverantörsuppgifter").font = f(True, BLUE, 14); r += 2
def field(label, note=None):
    global r
    c = sd.cell(r,2,label); c.font = f(True); c.alignment = WRAP; c.border = BOX
    v = sd.cell(r,3); v.fill = INPUT; v.border = BOX; v.font = f(); v.alignment = WRAP
    if note: sd.cell(r,4,note).font = f(color="7F7F7F", italic=True)
    r += 1
for lab, note in [("Företagets juridiska namn",None),("Organisationsnummer",None),
                  ("Tjänst(er) som svaret avser",None),("Kontaktperson",None),("Befattning",None),
                  ("E-post",None),("Telefon",None),("Datum för ifyllande","ÅÅÅÅ-MM-DD"),
                  ("Länder där våra data kommer att lagras eller behandlas",None)]:
    field(lab, note)
r += 1
sd.cell(r,2,"Certifieringar och intyg").font = f(True, BLUE, 12); r += 1
for i,h in enumerate(["Certifiering","Innehas? (Ja / Nej)","Omfattning, certifieringsorgan och giltighetstid"]):
    c = sd.cell(r,2+i,h); c.font = f(True,"FFFFFF"); c.fill = HEAD; c.border = BOX
r += 1
cert_start = r
for cert in ["ISO/IEC 27001","SOC 2 Type II","Cyber Essentials / Cyber Essentials Plus","Annan (ange vilken)"]:
    c = sd.cell(r,2,cert); c.font = f(); c.border = BOX
    for col in (3,4):
        x = sd.cell(r,col); x.fill = INPUT; x.border = BOX; x.font = f(); x.alignment = WRAP
    r += 1
dv_yn = DataValidation(type="list", formula1=f'"{YES},{NO}"', allow_blank=True)
sd.add_data_validation(dv_yn); dv_yn.add(f"C{cert_start}:C{r-1}")
r += 1
sd.cell(r,2,"Försäkran").font = f(True, BLUE, 12); r += 1
c = sd.cell(r,2,f"Jag intygar att uppgifterna i detta frågeformulär är korrekta och fullständiga enligt min bästa kännedom, och att leverantören kommer att underrätta {BUYER_ORG} om väsentliga förändringar under upphandlingen och avtalsperioden.")
c.font = f(); c.alignment = WRAP
sd.merge_cells(start_row=r,start_column=2,end_row=r,end_column=4)
sd.row_dimensions[r].height = 42; r += 1
for lab in ["Behörig firmatecknare (namn)","Befattning","Underskrift","Datum"]:
    field(lab)

# ---------------- Frågeformulär ----------------
QN = "Frågeformulär"
qs = wb.create_sheet(QN)
headers = ["Ref","Del","CIS-kontroll","CIS v8.1-skyddsåtgärd(er)","IG","Område","Fråga","Efterfrågat underlag",
           "Kritisk","Vikt","Svar","Leverantörens kommentarer","Hänvisning till underlag",
           "Poäng","Viktad poäng","Max viktad","Utvärderarens bedömning","Utvärderarens anteckningar","Hotkoppling (ENISA ETL 2026 / MITRE ATT&CK / SOC-CMM)","Ingår i utvärderingen"]
widths = [6,16,28,16,6,20,55,40,9,8,14,45,30,8,10,10,20,35,50,11]
for i,(h,w) in enumerate(zip(headers,widths),1):
    c = qs.cell(1,i,h); c.font = f(True,"FFFFFF"); c.alignment = Alignment(wrap_text=True, vertical="center")
    c.border = BOX; c.fill = HEAD
    qs.column_dimensions[c.column_letter].width = w
for col in (11,12,13): qs.cell(1,col).fill = PatternFill("solid", fgColor="BF8F00")
for col in (17,18): qs.cell(1,col).fill = PatternFill("solid", fgColor="595959")
qs.cell(1,19).fill = PatternFill("solid", fgColor="375623")
qs.cell(1,20).fill = PatternFill("solid", fgColor="595959")
qs.row_dimensions[1].height = 32

first = 2
for i,q in enumerate(Q):
    rr = first + i
    ref,sec,ctl,sg,ig,topic,question,ev,crit,w = q
    for j,v in enumerate([ref,sec,C[ctl],sg,ig,topic,question,ev,crit,w],1):
        c = qs.cell(rr,j,v); c.font = f(); c.alignment = WRAP; c.border = BOX
    qs.cell(rr,10).font = f(color="0000FF")
    qs.cell(rr,9).font = f(color="0000FF", bold=(crit==YES))
    for col in (11,12,13):
        c = qs.cell(rr,col); c.fill = INPUT; c.border = BOX; c.font = f(); c.alignment = WRAP
    qs.cell(rr,14,f'=IF(K{rr}="{YES}",1,IF(K{rr}="{PART}",0.5,IF(K{rr}="{NO}",0,"")))')
    qs.cell(rr,20,f'=IF(OR(LEFT($A{rr},1)<>"D",{INC}="{YES}"),1,0)')
    qs.cell(rr,15,f'=IF(OR(N{rr}="",T{rr}=0),"",N{rr}*J{rr})')
    qs.cell(rr,16,f'=IF(OR(N{rr}="",T{rr}=0),"",J{rr})')
    for col in (14,15,16):
        c = qs.cell(rr,col); c.font = f(); c.border = BOX; c.alignment = Alignment(vertical="top", horizontal="center")
        c.number_format = "0.0"
    for col in (17,18):
        c = qs.cell(rr,col); c.fill = BUYER; c.border = BOX; c.font = f(); c.alignment = WRAP
    if sec == SB: qs.cell(rr,1).fill = SUB
    if sec == SC: qs.cell(rr,1).fill = SUBC
    if sec == SD: qs.cell(rr,1).fill = SUBD
    c = qs.cell(rr,19,THREAT[ref]); c.font = f(size=9, color="404040"); c.alignment = WRAP; c.border = BOX
    c = qs.cell(rr,20); c.font = f(); c.border = BOX; c.alignment = Alignment(vertical="top", horizontal="center")
last = first + len(Q) - 1

dv_resp = DataValidation(type="list", formula1=f'"{YES},{PART},{NO},{NA}"', allow_blank=True,
                         showErrorMessage=True, errorTitle="Ogiltigt svar",
                         error=f"Välj {YES}, {PART}, {NO} eller {NA}.")
dv_ver = DataValidation(type="list", formula1='"Godkänd,Förtydligande krävs,Ej godkänd"', allow_blank=True)
dv_crit = DataValidation(type="list", formula1=f'"{YES},{NO}"', allow_blank=False)
dv_w = DataValidation(type="whole", operator="between", formula1="1", formula2="5")
for dv in (dv_resp, dv_ver, dv_crit, dv_w): qs.add_data_validation(dv)
dv_resp.add(f"K{first}:K{last}"); dv_ver.add(f"Q{first}:Q{last}")
dv_crit.add(f"I{first}:I{last}"); dv_w.add(f"J{first}:J{last}")

rng = f"K{first}:K{last}"
for val,col in [(YES,"C6EFCE"),(PART,"FFEB9C"),(NO,"FFC7CE"),(NA,"EDEDED")]:
    qs.conditional_formatting.add(rng, CellIsRule(operator="equal", formula=[f'"{val}"'], fill=PatternFill("solid", fgColor=col)))
qs.conditional_formatting.add(f"A{first}:A{last}", FormulaRule(formula=[f'AND($I{first}="{YES}",$K{first}="{NO}")'],
                              fill=PatternFill("solid", fgColor="FF0000"), font=Font(name=F, color="FFFFFF", bold=True)))
qs.cell(1,9).comment = Comment(f"Beställarens inställning: {YES} = minimikrav. Svaret {NO} gör anbudet ej godtagbart.", "Beställare")
qs.cell(1,20).comment = Comment("Beräknas: 1 om frågan ingår i utvärderingen. Del D ingår bara om du väljer Ja på fliken Sammanställning.", "Beställare")
qs.cell(1,10).comment = Comment("Beställarens inställning: betydelse 1 (låg) till 5 (hög). Justera vid behov innan utskick.", "Beställare")
qs.freeze_panes = "H2"
qs.auto_filter.ref = f"A1:T{last}"
qs.sheet_view.zoomScale = 90

# ---------------- Sammanställning ----------------
sm = wb.create_sheet("Sammanställning")
sm.sheet_view.showGridLines = False
sm.column_dimensions["A"].width = 3
sm.column_dimensions["B"].width = 56
for col,w in zip("CDEF",[18,14,14,14]): sm.column_dimensions[col].width = w
ref = lambda col: f"'{QN}'!${col}${first}:${col}${last}"
K, I, O, P, Cc, Ss, T = ref("K"), ref("I"), ref("O"), ref("P"), ref("C"), ref("B"), ref("T")
r = 2
sm.cell(r,2,"Sammanställning av utvärdering (beställare)").font = f(True, BLUE, 14); r += 1
sm.cell(r,2,"Beräknas från fliken Frågeformulär. Gränsvärdena nedan kan justeras.").font = f(color="7F7F7F", italic=True); r += 2

def kv(label, val, fmt=None, bold=False, inp=False):
    global r
    a = sm.cell(r,2,label); a.font = f(bold); a.border = BOX
    b = sm.cell(r,3,val); b.font = f(bold, color="0000FF" if inp else "000000"); b.border = BOX
    b.alignment = Alignment(horizontal="right")
    if fmt: b.number_format = fmt
    if inp: b.fill = INPUT
    row = r; r += 1; return row

sm.cell(r,2,"Gränsvärden för bedömning").font = f(True, BLUE, 12); r += 1
hi = kv("Godtagbar – lägsta totalpoäng", 0.80, "0%", inp=True)
lo = kv("Villkorad – lägsta totalpoäng (åtgärdsplan krävs)", 0.55, "0%", inp=True)
inc = kv("Del D (SOC och MDR) ingår i utvärderingen", NO, inp=True)
assert inc == 8, inc
dv_inc = DataValidation(type="list", formula1=f'"{YES},{NO}"', allow_blank=False)
sm.add_data_validation(dv_inc); dv_inc.add(f"C{inc}")
sm.cell(inc,4,"Välj Ja när upphandlingen avser en SOC- eller MDR-tjänst.").font = f(color="7F7F7F", italic=True)
r += 1
sm.cell(r,2,"Resultat").font = f(True, BLUE, 12); r += 1
tot = kv("Antal frågor som ingår", f"=SUM({T})")
ny = kv(YES, f'=COUNTIFS({K},"{YES}",{T},1)')
npar = kv(PART, f'=COUNTIFS({K},"{PART}",{T},1)')
nno = kv(NO, f'=COUNTIFS({K},"{NO}",{T},1)')
nna = kv(NA, f'=COUNTIFS({K},"{NA}",{T},1)')
nun = kv("Obesvarade", f"=C{tot}-C{ny}-C{npar}-C{nno}-C{nna}")
cno = kv(f"Kritiska frågor besvarade {NO}", f'=COUNTIFS({I},"{YES}",{K},"{NO}",{T},1)')
cpa = kv(f"Kritiska frågor besvarade {PART}", f'=COUNTIFS({I},"{YES}",{K},"{PART}",{T},1)')
sc = kv("Total viktad poäng", f'=IFERROR(SUM({O})/SUM({P}),0)', "0%", bold=True)
kv("Poäng del A – grundläggande cyberhygien", f'=IFERROR(SUMIFS({O},{Ss},"{SA}")/SUMIFS({P},{Ss},"{SA}"),0)', "0%")
kv("Poäng del B – tillägg för IT-tjänster", f'=IFERROR(SUMIFS({O},{Ss},"{SB}")/SUMIFS({P},{Ss},"{SB}"),0)', "0%")
kv("Poäng del C – hotbaserade tillägg", f'=IFERROR(SUMIFS({O},{Ss},"{SC}")/SUMIFS({P},{Ss},"{SC}"),0)', "0%")
kv("Poäng del D – SOC och MDR", f'=IF(C{inc}="{YES}",IFERROR(SUMIFS({O},{Ss},"{SD}")/SUMIFS({P},{Ss},"{SD}"),0),"Ingår ej")', "0%")
rt = kv("Bedömning", f'=IF(C{nun}>0,"Ofullständig – obesvarade frågor",IF(C{cno}>0,"Ej godtagbar – kritiskt krav ej uppfyllt",IF(C{sc}>=C{hi},"Godtagbar",IF(C{sc}>=C{lo},"Villkorad – åtgärdsplan krävs","Ej godtagbar"))))', bold=True)
sm.cell(rt,3).alignment = Alignment(horizontal="left", wrap_text=True)
sm.merge_cells(start_row=rt,start_column=3,end_row=rt,end_column=6)
sm.row_dimensions[rt].height = 28
for prefix,col in [("Godtagbar","C6EFCE"),("Villkorad","FFEB9C"),("Ej godtagbar","FFC7CE")]:
    sm.conditional_formatting.add(f"C{rt}", FormulaRule(formula=[f'LEFT($C${rt},{len(prefix)})="{prefix}"'], fill=PatternFill("solid", fgColor=col)))
r += 1
sm.cell(r,2,"Poäng per CIS-kontroll").font = f(True, BLUE, 12); r += 1
for i,h in enumerate(["CIS-kontroll","Frågor","Uppnått","Max","Poäng"]):
    c = sm.cell(r,2+i,h); c.font = f(True,"FFFFFF"); c.fill = HEAD; c.border = BOX
r += 1
for k in sorted(C):
    sm.cell(r,2,C[k])
    sm.cell(r,3,f'=COUNTIFS({Cc},B{r},{T},1)')
    sm.cell(r,4,f'=SUMIFS({O},{Cc},B{r})')
    sm.cell(r,5,f'=SUMIFS({P},{Cc},B{r})')
    sm.cell(r,6,f'=IF(E{r}=0,"–",D{r}/E{r})')
    for col in range(2,7):
        c = sm.cell(r,col); c.font = f(); c.border = BOX
    sm.cell(r,4).number_format = "0.0"; sm.cell(r,5).number_format = "0.0"
    sm.cell(r,6).number_format = "0%"; sm.cell(r,6).alignment = Alignment(horizontal="right")
    r += 1

for ws in wb.worksheets:
    ws.sheet_properties.pageSetUpPr.fitToPage = True
    ws.page_setup.orientation = "landscape"
    ws.page_setup.fitToWidth = 1
    ws.page_setup.fitToHeight = 0
qs.print_title_rows = "1:1"

wb.save("Leverantorsenkat_informationssakerhet_CIS_v8.1.xlsx")
print("rows", first, last)
