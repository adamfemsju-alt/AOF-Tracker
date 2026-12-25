---
title: "Guide: tio larm som täcker det mesta"
---
# Guide: tio larm som täcker det mesta

[In English]({{ '/en/guides/ten-alerts.html' | relative_url }}) · [En français]({{ '/fr/guides/dix-alertes.html' | relative_url }})

[← Guider för åtgärder]({{ '/guider/' | relative_url }}) · Senast uppdaterad: 2026-12-26

<img src="{{ '/assets/guider/tio-larm.png' | relative_url }}" alt="Angreppets tre steg med larmen: komma in och ta konton (larm 1, 5, 8, 9), röra sig och få fäste (larm 2, 3, 4, 6, 7) och föra ut data (larm 10)." width="1200" height="630" style="width:100%;height:auto;border-radius:10px;border:1px solid var(--ram);margin:8px 0 4px">

## Syfte och förutsättningar

Tio larm på kedjor och beteenden fångar de flesta angreppen i [riskregistret]({{ '/riskregister.html' | relative_url }}) med loggar som de flesta organisationer redan har. Övervakning och larm (ISO 27002 A.8.16) berör 70 % av registrets samlade riskvärde, mer än någon annan kontroll. Guiden prioriterar få larm med hög träffsäkerhet framför att samla in allt.

Larmen bygger på det angreppen i registret faktiskt gör: lösenordssprejning, Kerberoasting och uppräkning av Active Directory, webbservrar som börjar köra kommandon, skyddsprogram som stängs av, nya inloggningsuppgifter på appar och stora uttag av data. Agentiska ramverk (R19) gör samma saker, men snabbare och ibland under volymgränserna. Därför larmar flera regler på kombinationer i stället för på antal.

**Det här behövs:**

- Microsoft Sentinel eller avancerad jakt i Microsoft Defender XDR. Frågorna är skrivna i KQL; principerna går att föra över till andra SIEM.
- Säkerhetsloggar från domänkontrollanter och servrar, inloggnings- och granskningsloggar från Entra ID och EDR på klienter och servrar, enligt del 1.
- En jourfunktion som kan agera på larm med hög allvarlighet inom en timme, även utanför kontorstid.

Trösklarna i larm 1–4 kommer från Unit 42. Övriga trösklar är förslag att börja med och justera efter två veckor.

## Del 1: Grundkrav på loggning

Larmen fungerar bara om rätt händelser loggas och sparas tillräckligt länge. Ett agentiskt angrepp kan ta en domän på under tre timmar, men skurarna kan också ligga dagar isär. Kontrollera tabellen innan du skapar larmen.

| Loggkälla | Vad som måste vara påslaget | Lagring | Larm |
| --- | --- | --- | --- |
| Domänkontrollanter | Avancerad granskning: Inloggning (4624, 4625), Specialinloggning (4672), Kerberos-tjänstebiljetter (4769), kontohantering (4720) | Minst 90 dagar | 1, 2, 3, 6 |
| Filservrar och servrar | Filresurs och detaljerad filresurs (5140, 5145), schemalagda uppgifter (4698), installerade tjänster (4697) | Minst 90 dagar | 4, 6 |
| PowerShell | Skriptblockloggning (4104) och modulloggning (4103) | Minst 90 dagar | 5, 6 |
| Entra ID | Inloggningsloggar och granskningsloggar till SIEM eller lagring; utan export sparas de bara 30 dagar | Minst 90 dagar | 8, 9 |
| Microsoft 365 | Granskningsloggen i Purview påslagen | Minst 90 dagar | 10 |
| EDR | Klienter och alla servrar, även Linux-servrar och domänkontrollanter, med manipulationsskydd på | Minst 30 dagar i EDR, längre i SIEM | 5, 6, 7 |
| Nätverksutrustning och kantenheter | Loggar till central lagring | Minst 12 månader | Stöd vid utredning |

Säkerhetsloggar som behövs för att upptäcka spionage bör sparas i minst 12 månader. Statliga aktörer upptäcks i median efter omkring fyra månader (R07).

**Snabbkontroll:** kör frågan nedan. En händelsetyp som saknas eller bara kommer från några få servrar betyder att loggningen behöver rättas innan larmen kan lita på den.

```kusto
SecurityEvent
| where TimeGenerated > ago(1d)
| where EventID in (4624, 4625, 4672, 4769, 5140, 5145, 4698, 4697)
| summarize Handelser = count(), Datorer = dcount(Computer) by EventID
| order by EventID asc
```

## Del 2: De tio larmen

Larmen täcker de tre stegen som nästan alla angrepp i registret går igenom: komma in och ta konton (1, 5, 8, 9), röra sig och få fäste (2, 3, 4, 6, 7) och föra ut data (10). Ett angrepp som tar sig förbi ett larm ska fastna i nästa.

| Nr | Larm | Villkor (startvärde) | Allvarlighet | Risker |
| --- | --- | --- | --- | --- |
| 1 | Lösenordssprejning | Misslyckade nätverksinloggningar mot fler än 10 konton från samma adress på en timme, eller fler än 100 på ett dygn | Medel | R02, R19, R01 |
| 2 | Kerberoasting | Kerberos-biljetter med RC4 för minst 4 tjänstekonton från samma källa inom 12 timmar | Hög | R19, R01 |
| 3 | Pass-the-hash | NTLM-nätverksinloggning med privilegier (4624 följt av 4672 inom en minut) från en dator som inte är en adminarbetsstation | Hög | R19, R01 |
| 4 | SMB-svep och AD-uppräkning | En källa ansluter till fler än 30 servrars filresurser på 5 minuter, eller frågar srvsvc, lsarpc och samr på under en minut | Hög | R19, R01, R07 |
| 5 | Webbserver kör kommandon | En webbserver- eller databasprocess startar kommandotolk, PowerShell, skal eller kompilator | Hög | R04, R19, R01 |
| 6 | Flera nya persistensvägar | Minst två olika sätt att starta om sig på samma värd inom 10 minuter | Hög | R19, R01, R04 |
| 7 | Skyddsprogram manipuleras | Undantag läggs in i skyddsprogrammet, realtidsskyddet stängs av eller en känd sårbar drivrutin laddas | Hög | R01, R04, R10 |
| 8 | Ny hemlighet på app | En ny hemlighet eller ett nytt certifikat läggs till på en app eller ett tjänsteobjekt, hög allvarlighet om samma utförare gör det på flera appar inom en timme | Medel/Hög | R09, R19, R14 |
| 9 | Privilegierad roll eller ny inloggningsmetod | Ny adminroll, eller ny MFA-metod eller tillfälligt åtkomstpass på ett konto med adminroll | Hög | R02, R09, R19, R12 |
| 10 | Stort datauttag | En användare laddar ner eller synkar fler än 500 filer på en timme, eller en app eller ett konto läser ovanligt många poster ur en produktionsdatabas | Medel | R01, R19, R12, R13 |

Larm 9 överlappar med larmen i [guiden om partnerbehörigheter och tillfälliga åtkomstpass]({{ '/guider/partnerbehorigheter-och-tap.html' | relative_url }}). Har ni redan infört dem räcker det att kontrollera att rolltilldelningar ingår.

## Del 3: Frågor för larm 1–5

Frågorna är skrivna för Microsoft Sentinel (tabellerna SecurityEvent och SigninLogs) och avancerad jakt i Defender XDR (DeviceProcessEvents). Prova varje fråga mot de senaste 14 dagarna innan du gör en larmregel av den. Ger den många träffar, lägg kända källor i en undantagslista i stället för att höja tröskeln.

### Larm 1: Lösenordssprejning

```kusto
// Active Directory: snabb sprejning (byt 1h mot 1d och 10 mot 100 för långsam)
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 4625 and LogonType == 3
| summarize Konton = dcount(TargetAccount), Forsok = count() by IpAddress
| where Konton > 10
```

```kusto
// Entra ID: fel lösenord mot många konton från samma adress
SigninLogs
| where TimeGenerated > ago(1h)
| where ResultType == "50126"
| summarize Konton = dcount(UserPrincipalName), Forsok = count() by IPAddress
| where Konton > 10
```

### Larm 2: Kerberoasting

```kusto
SecurityEvent
| where TimeGenerated > ago(12h)
| where EventID == 4769 and TicketEncryptionType == "0x17"
| where ServiceName !endswith "$" and ServiceName != "krbtgt"
| summarize Tjanstekonton = dcount(ServiceName), Konton = make_set(ServiceName, 20) by IpAddress, TargetAccount
| where Tjanstekonton >= 4
```

### Larm 3: Pass-the-hash

```kusto
let adminDatorer = dynamic(["PAW01", "PAW02"]); // era adminarbetsstationer
let ntlm = SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 4624 and LogonType == 3 and AuthenticationPackageName == "NTLM"
| project T1 = TimeGenerated, Computer, TargetLogonId, TargetAccount, IpAddress, WorkstationName;
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 4672
| project T2 = TimeGenerated, Computer, SubjectLogonId
| join kind=inner ntlm on Computer, $left.SubjectLogonId == $right.TargetLogonId
| where T2 between (T1 .. T1 + 1m)
| where WorkstationName !in~ (adminDatorer)
| project T1, Computer, TargetAccount, IpAddress, WorkstationName
```

### Larm 4: SMB-svep och AD-uppräkning

```kusto
// Svep: en källa mot många servrars filresurser
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 5140
| summarize Servrar = dcount(Computer) by IpAddress, bin(TimeGenerated, 5m)
| where Servrar > 30
```

```kusto
// Uppräkning: srvsvc, lsarpc och samr på under en minut (typiskt för BloodHound)
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 5145 and RelativeTargetName in ("srvsvc", "lsarpc", "samr")
| summarize Ror = dcount(RelativeTargetName), Start = min(TimeGenerated), Slut = max(TimeGenerated)
    by IpAddress, Computer
| where Ror == 3 and Slut - Start < 1m
```

### Larm 5: Webbserver kör kommandon

```kusto
DeviceProcessEvents
| where Timestamp > ago(1h)
| where InitiatingProcessFileName in~ ("w3wp.exe", "httpd", "nginx", "php-fpm", "tomcat9.exe",
    "sqlservr.exe", "postgres", "mysqld")
| where FileName in~ ("cmd.exe", "powershell.exe", "pwsh.exe", "sh", "bash", "dash",
    "csc.exe", "certutil.exe", "curl", "wget")
| project Timestamp, DeviceName, InitiatingProcessFileName, FileName, ProcessCommandLine, AccountName
```

Lägg till fler webbserverprocesser om ni kör t.ex. Java- eller Node-applikationer, men börja med en väl avgränsad lista. Varje träff ska utredas: en webbserver ska nästan aldrig starta en kommandotolk.

## Del 4: Frågor för larm 6–10

Larm 6 och 7 kombinerar Windows-loggar och EDR-data och kräver att Defender XDR-data skickas till Sentinel. Datornamn kan skilja sig mellan källorna (kort namn eller fullständigt domännamn); normalisera dem om träffarna inte slås ihop.

### Larm 6: Flera nya persistensvägar

```kusto
let start = ago(1h);
union
  (SecurityEvent | where TimeGenerated > start and EventID == 4698
     | project TimeGenerated, Dator = tolower(Computer), Typ = "Schemalagd uppgift"),
  (SecurityEvent | where TimeGenerated > start and EventID == 4697
     | project TimeGenerated, Dator = tolower(Computer), Typ = "Ny tjänst"),
  (SecurityEvent | where TimeGenerated > start and EventID == 4720
     | project TimeGenerated, Dator = tolower(Computer), Typ = "Nytt konto"),
  (DeviceRegistryEvents | where TimeGenerated > start and ActionType == "RegistryValueSet"
     and RegistryKey has @"\CurrentVersion\Run"
     | project TimeGenerated, Dator = tolower(DeviceName), Typ = "Autostart i registret"),
  (DeviceFileEvents | where TimeGenerated > start
     and (FolderPath endswith "authorized_keys" or FolderPath has_any ("/etc/cron", "/var/spool/cron"))
     | project TimeGenerated, Dator = tolower(DeviceName), Typ = "SSH-nyckel eller cron")
| summarize Typer = dcount(Typ), Lista = make_set(Typ) by Dator, bin(TimeGenerated, 10m)
| where Typer >= 2
```

Larmet förutsätter att granskning av kontohantering (4720) också är påslagen. Installationer och uppdateringar kan ge träffar; undanta kända distributionsverktyg per process, inte per dator.

### Larm 7: Skyddsprogram manipuleras

```kusto
let start = ago(1h);
union
  (DeviceRegistryEvents | where Timestamp > start and ActionType == "RegistryValueSet"
     and RegistryKey has @"\Windows Defender\Exclusions"
     | project Timestamp, DeviceName, Typ = "Undantag i registret", Detalj = RegistryValueName),
  (DeviceProcessEvents | where Timestamp > start
     and ProcessCommandLine has_any ("Add-MpPreference", "Set-MpPreference")
     and ProcessCommandLine has_any ("ExclusionPath", "ExclusionProcess", "DisableRealtimeMonitoring")
     | project Timestamp, DeviceName, Typ = "Undantag via PowerShell", Detalj = ProcessCommandLine),
  (DeviceEvents | where Timestamp > start and ActionType startswith "AsrVulnerableSignedDriver"
     | project Timestamp, DeviceName, Typ = "Sårbar drivrutin", Detalj = FileName)
```

Slå på ASR-regeln som blockerar sårbara signerade drivrutiner, och manipulationsskyddet i Defender. Då kommer de flesta försök att stänga av skyddet att stoppas och samtidigt synas.

### Larm 8: Ny hemlighet på app

```kusto
AuditLogs
| where TimeGenerated > ago(1h)
| where OperationName == "Add service principal credentials"
    or OperationName has "Certificates and secrets"
| extend Utforare = coalesce(tostring(InitiatedBy.user.userPrincipalName),
                             tostring(InitiatedBy.app.displayName)),
         App = tostring(TargetResources[0].displayName)
| summarize Appar = dcount(App), Lista = make_set(App, 20) by Utforare
| extend Allvarlighet = iff(Appar > 1, "Hög", "Medel")
```

### Larm 9: Privilegierad roll eller ny inloggningsmetod

Lägg era administratörskonton i en bevakningslista i Sentinel med namnet Adminkonton och kolumnen UPN.

```kusto
let admins = _GetWatchlist("Adminkonton") | project UPN = tolower(tostring(UPN));
AuditLogs
| where TimeGenerated > ago(1h)
| where OperationName in ("Add member to role", "Add eligible member to role",
    "Add member to role completed (PIM activation)", "Admin registered security info",
    "User registered security info")
| extend Utforare = coalesce(tostring(InitiatedBy.user.userPrincipalName),
                             tostring(InitiatedBy.app.displayName)),
         Mal = tolower(tostring(TargetResources[0].userPrincipalName))
| where OperationName has "role" or Mal in (admins)
| project TimeGenerated, OperationName, Utforare, Mal, ResultReason
```

### Larm 10: Stort datauttag

```kusto
OfficeActivity
| where TimeGenerated > ago(1h)
| where Operation in ("FileDownloaded", "FileSyncDownloadedFull")
| summarize Filer = count(), Platser = make_set(Site_Url, 10) by UserId
| where Filer > 500
```

För produktionsdatabaser finns ingen gemensam fråga. Slå på databasens egen granskning och larma när ett konto eller en applikation läser betydligt fler poster än normalt eller startar en export. I ett fall som Microsoft beskrivit fördes omkring 19 miljoner poster ut på nio minuter, så larmet måste komma inom minuter, inte vid en daglig genomgång.

## Del 5: Hantera larmen

Ett larm hjälper bara om någon agerar på det i tid. Besluta om svaret innan larmen slås på, så att jouren inte behöver fråga om lov mitt i natten.

### Vem äger förmågan?

Larm är inte en teknisk inställning utan en förmåga som någon måste äga. Ett larm kl. 03.00 hjälper bara om någon ser det, får agera och vet vad som gäller. När ansvaret är delat mellan IT, säkerhet och en extern leverantör är risken stor att ingen äger helheten. Enligt cybersäkerhetslagen är det ledningen som ansvarar för att riskerna hanteras.

Fem frågor ledningen bör ställa:

1. Vem ansvarar för att larmen fungerar och för att någon agerar på dem, dygnet runt, även under helger och semestrar?
2. Har vi i förväg beslutat vad jouren får göra utan att fråga, t.ex. spärra ett konto, isolera en server eller stänga en tjänst?
3. Hur snabbt agerar vi i dag på ett allvarligt larm, och när testade vi det senast?
4. Om en leverantör bevakar åt oss: vad står i avtalet om svarstider, vad leverantören får göra och vad som eskaleras till oss?
5. Sparar vi loggar tillräckligt länge för att kunna utreda ett intrång som upptäcks först efter månader?

### Rutinen

1. **Eskalera larmskurar direkt.** Tre eller fler olika larm på samma konto eller värd inom en timme ska behandlas som ett möjligt agentangrepp, med högsta allvarlighet. Agenter prövar många vägar parallellt och ger därför många larm på kort tid.
2. **Förhandsgodkänn inneslutning.** Besluta i förväg att jouren får spärra ett konto, isolera en värd i EDR och blockera en adress utan att fråga. När ett konto spärras ska sessioner och token återkallas samtidigt, och kontinuerlig åtkomstutvärdering vara på. Annars kan molntoken fortsätta gälla i 60–90 minuter.
3. **Svara inom en timme.** Larm med hög allvarlighet ska ha en första åtgärd inom en timme, även på natten och under helger.
4. **Börja i testläge.** Låt varje regel köra i två veckor utan att skapa incidenter. Notera falsklarmen, lägg undantag per källa eller process och slå sedan på incidenter.
5. **Testa att larmen fungerar.** Utlös varje larm på en testdator eller ett testkonto: ett undantag i skyddsprogrammet, en schemalagd uppgift och en autostart samtidigt, en testhemlighet på en testapp, några misslyckade inloggningar mot flera testkonton. Upprepa efter större ändringar i loggningen.
6. **Gå igenom kvartalsvis.** Kontrollera att loggkällorna fortfarande levererar (snabbkontrollen i del 1), vilka larm som utlösts och om något angrepp i omvärlden kräver ett nytt larm.

**Larmskurar i Sentinel:**

```kusto
SecurityAlert
| where TimeGenerated > ago(1h)
| where isnotempty(CompromisedEntity)
| summarize Larm = dcount(AlertName), Lista = make_set(AlertName, 20) by CompromisedEntity
| where Larm >= 3
```

Använder ni AI-tjänster i molnet: lägg till ett elfte larm på kraftiga kostnadstoppar. Stulna AI-nycklar och angripare som kör egna agenter på er bekostnad syns ofta först på fakturan.

## Checklista

- [ ] Loggkällorna i del 1 levererar från alla domänkontrollanter och servrar (snabbkontrollen visar alla händelsetyper)
- [ ] Identitets- och kataloglogg sparas minst 90 dagar, säkerhetsloggar minst 12 månader
- [ ] EDR med manipulationsskydd på alla servrar, även Linux-servrar och domänkontrollanter
- [ ] Larm 1–4 (identitet och Active Directory) i drift
- [ ] Larm 5–7 (servrar och klienter) i drift
- [ ] Larm 8–10 (moln och data) i drift
- [ ] Granskning påslagen i produktionsdatabaser med kunduppgifter
- [ ] Regel för larmskurar i drift
- [ ] Inneslutning förhandsgodkänd och dokumenterad, med återkallade token vid kontospärr
- [ ] Jour som svarar inom en timme på larm med hög allvarlighet
- [ ] Varje larm testat på testdator eller testkonto
- [ ] Kvartalsvis genomgång inlagd

## Källor

- [Riskregister – Cyberhotlandskapet 2026/2027]({{ '/riskregister.html' | relative_url }}), version 6.13 – topp 10 åtgärder och riskerna R01, R04, R07, R09, R10, R12, R13, R14, R19
- [Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) – Unit 42, 2026-12-21: trösklarna i larm 1–4, 90 dagars logg och token som gäller efter kontospärr
- [Behind the prompts: What agentic attackers' own conversations reveal](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/) – Microsoft, 2026-12-23: massexport ur produktionsdatabas (larm 10)

Uppgifterna från Unit 42 och Microsoft är hämtade ur AOF-Trackers sammanställning 2026-12-25. KQL-frågornas tabell-, fält- och operationsnamn bygger på Sentinels och Defender XDR:s loggscheman och har inte provkörts mot en arbetsyta.
