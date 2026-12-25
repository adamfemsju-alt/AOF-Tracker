---
title: Detektionsregler
---
# Detektera agentiska angrepp i din miljö

Agentiska offensiva ramverk (ARTEX och dess forkar, Cairn, PentAGI, CyberStrikeAI, Hermes Agent m.fl.) byter IP-adresser inom minuter och nya versioner döljer user-agent, sidtitlar och tidsmönster. Den här sidan samlar det som håller längre: färdiga regelpaket, beteendetrösklar och exempel på jaktfrågor.

Senast uppdaterad: 2026-12-25

> Frågorna nedan är exempel att utgå från. De är inte körda mot någon produktionsmiljö – testa och justera trösklarna mot din egen baslinje innan du gör larm av dem.

## 1. Börja med färdiga regelpaket

| Paket | Innehåll | Plattform |
|---|---|---|
| Unit 42 "Breaking the Agentic Attack Lifecycle" (2026-12-21) | Inga regelfiler, men konkreta detektioner med trösklar för Active Directory: lösenordssprejning (4625 typ 3, NGFW-larmet "SMB User Password Brute Force Attempt"), Kerberoasting och AS-REP-roasting (4768/4769/4738), pass-the-hash (4624 + 4672), SMB-svep (5140) och BloodHound/SharpHound (5145 mot srvsvc, lsarpc, samr); dessutom PowerShell-loggning 4103/4104/400, AD CS-granskning, larm på EDR-manipulation och kostnadstoppar för LLM, och automatisk inneslutning vid pass-the-hash och vid 4720/4732 utan ärende | Windows-säkerhetslogg (Sentinel, Defender XDR), Palo Alto Networks NGFW, Cortex XDR |
| Microsoft "Behind the prompts" (2026-12-23) | Inga regler eller indikatorer; råd att utreda appar som plötsligt hämtar miljontals kundposter tillsammans med identitets-, ändpunkts- och molnaktivitet, och att låta automatisk attackavbrytning i Defender vara påslagen | Defender XDR |
| CrowdStrike "LLM-Assisted Campaign Against Apereo CAS" (2026-12-07) | Inga regler, men jaktledtrådar från tre intrång där en LLM-assisterad operatör tog sig in via Apereo CAS: alla kommandon som barn till Java-processen för CAS, omvända skal via `openssl s_client` och BusyBox `ssl_client`, SSH-nycklar i tjänstekontots `authorized_keys`, uppräkning av EDR-processer och `clear` före varje fasbyte; CrowdStrike bedömer att signatur- och IOC-baserad detektion är "largely ineffective" | MDE för Linux, auditd |
| Sophos CTU "Pointing a Cursor at evading detection" (dec 2026) | 19 detektionsnamn mot en aktörs AI-agentbyggda (Cursor) laddare och verktyg, bl.a. ATK/ExtC2-A, ATK/Kroast-A/-B, AMSI/BloodH-A, Troj/MeterMem-A/-B, Troj/CobalMem-A/-B/-C, ATK/SecDump-A och ATK/Impacket-A–E | Sophos |
| Okta Threat Intelligence O-UNC-103 (2026-12-17, via BleepingComputer och ForeThreat, sekundär) | Inga regler, men signaler från ett ARTEX-kluster som tog sig in med stulna privilegierade uppgifter och token där MFA inte krävdes: sessioner som byter operativsystem inom sekunder, upprepade försök att nå appar som kontot inte är tilldelat, registreringar från engångsdomäner, nya användare och återställda lösenord och MFA-faktorer på privilegierade konton. Rekommenderar MFA i policyn även för tjänstekonton, API-tjänsteintegrationer i stället för långlivade tjänstekontouppgifter, IP-begränsade API-token och passkeys | Entra ID, Okta, alla identitetsplattformar |
| Sophos CTU "Agentic AI framework drives web application attack" (ca dec 2026) | 14 Taegis-motåtgärder från en agentisk attack via Azure App Service mot SQL Server, bl.a. Suspicious MSSQL Server Command via XP_CMDSHELL, Decoding Web Shell on Microsoft Internet Information Server, PowerShell DownloadData Command, Task Scheduled to Execute Content from Public Directory och Enumeration of Domain Admins Group | Sophos Taegis |
| Zscaler ThreatLabz "China-nexus threat actor weaponizes Cairn" (2026-12-09) | Detektionsnamnen Shell.Downloader.Snowlight och Shell.Downloader.VShell för verktygen som en kinesisktalande Cairn-operatör lade efter fotfäste; ThreatDefence har sedan tidigare Sentinel-regeln för VShell/SNOWLIGHT ("general", 2.13.0) | Zscaler, Sentinel |
| Sophos "ARTEX: what Sophos MDR is seeing" (dec 2026) | ARTEX-specifika fildetektioner, IPS-signaturer i Sophos Firewall och Endpoint och detektioner för molnidentitetsmissbruk i ARTEX-kampanjer (namn anges inte); jaktråd: skurar av nästan identiska kommandon inom sekunder och avvikande processkedjor i stället för filnamn och strängar | Sophos |
| ThreatDefence #141 (2026-12-18) | SerDia-leveranskedjan som regler: Sigma för filerna (`C:\ProgramData\zz9911probe\`, `zz9911`-skript i Startup och grupprincipens Startup) och körningen (wscript från Startup, rundll32 med `zzd32.dll`/`zzd64.dll`, dold PowerShell från skriptvärd), proxyregel för insamlarens sökvägar `/zz9911b/` och `/zz9977b/` och uppladdningsfrågan `?h=…_p<del>&t=v10/f10`, och en allmän regel för filer och mappar som heter `zz` + 4–6 siffror + uppgiftsord (`probe`, `beacon`, `cfg`, `perm`). `Mozilla/5.0 (artex-recon)` (Unit 42) i alla ARTEX-UA-regler, Suricata 3800092. AI Hulud: Sigma för `.github/setup.js`, `~/.cheopis/` och DNS mot abra-cadabra[.]cfd/[.]sbs; reglerna för manipulerade AI-assistentinställningar täcker nu även `.gemini/settings.json` och `.cursor/rules/*.mdc` | Sentinel, Sigma, Suricata, Elastic, Splunk, Zeek, WAF |
| SOCRadar NemesIIS-inläggen (2026-12-11 och 2026-12-12, uppd. 2026-12-13) | Inga färdiga regler, men konkreta jaktmål från två operatörer, varav en körde ARTEX mot en lokal DeepSeek-gateway: POST med `application/octet-stream` och huvudena `X-K`/`X-Op` i IIS-loggar från 2026-12-04 (fillös laddare i `w3wp.exe`), dolda .aspx/.ashx med slumpade namn, egna filändelser i web.config (`.q7x`), exploaterings-UA `nemesiis-cve-2026-142748-poc` och programpoolsprocesser som startar kommandoskal | IIS, Defender XDR, Sentinel |
| Sophos "NemesIIS leads to multiple strains of ransomware" (ca 2026-12-13) | Skydd Troj/Weaxor-A, Troj/Mallox-F, Troj/Bat-AGL, Troj/Miner-AJG, Troj/Ransom-HMV och Troj/XML-DF; jaktråd: `w3wp.exe` som startar `notepad.exe` utan argument, nya `System32\svchost.<5 tecken>.exe`, `MSBuild.exe` som laddar projektfiler från `C:\ProgramData\DeviceHealth_*`, SYSTEM-uppgifter under `\Microsoft\Windows\DeviceHealth\` och `README.md` i SQL Servers data- och backupmappar | Sophos, alla EDR |
| Microsoft "Agentic offensive framework used in software supply chain attack affecting hundreds" (2026-12-14) | Leveranskedjeangrepp via en legitim uppdaterare (DEUTZ SerDia) som lade zz9911-skript i Autostart och grupprincipens startkatalog och stal uppgifter. Defender Antivirus `Trojan:VBS/CredStealer!MTB`, `Trojan:PowerShell/CredStealer.SS!MTB`, `Trojan:Win64/CredStealer.BA!MTB`, `Trojan:Script/Wacatac.H!ml`; Defender for Endpoint "Suspicious DPAPI Activity" och "An uncommon file was created and added to startup folder"; fyra jaktfrågor: filer och hashar (DeviceFileEvents), skriptvärd som startar PowerShell/rundll32 (DeviceProcessEvents), uppgiftsupptäckt med `reg.exe`, `cmdkey /list` och `findstr` från skriptvärd, och anslutningar till insamlaren (DeviceNetworkEvents) | Defender XDR, Sentinel |
| ThreatDefence #137–#140 (2026-12-15) | LLMjacking: Sigma-regler för AWS Bedrock (uppräkning följd av anrop inom 15 min, ogiltiga testanrop, modellåtkomst aktiverad, loggning eller guardrail raderad) och för Azure OpenAI-/AI Services-nycklar som listas av en appidentitet; Sentinel-jakt 11 (ny identitet eller adress mot Bedrock, Azure OpenAI eller Vertex AI) och jakt 12 (lokal modellserver, Ollama-port 11434, modellvikter ≥1 GB). Jakt 13 i Sentinel, Splunk och Elastic hittar webbklienter som läser svaren som en AI-agent utan att lita på user-agent. Nya `decoys/tripwires/`: en dold lockbetes-API som får agenten att uppge modell och ramverk | Sentinel, Defender XDR, Sigma, Splunk, Elastic, CloudWatch |
| Sophos X-Ops "NemesIIS exploitation targets ASP.NET machine keys" (2026-12-09, uppd. 2026-12-10) | ARTEX bekräftat i NemesIIS-exploateringen (CVE-2026-142748). Taegis-regler som "IIS Web Server Spawning Command-Line Interface - Possible Malicious Activity 2", "Possible Web Shell on IIS Server", "Web Shell Executing PowerShell on IIS" och "IIS Web Server Runs Whoami"; XDR `PERSIST-WEBSHELL-W3WP-SUSP-CHILD-1`; skydd som Troj/NimAgnt-A och Troj/WebShel-VU/-VV. Full IoC-lista på github.com/sophoslabs/IoCs | Sophos, Taegis |
| ThreatDefence ARTEX 0.7.x och lockbetesfiler (2026-12-13) | ARTEX omkontrollerad mot BaaRai/ARTEX `ad8d12f8`: analysregeln "ARTEX agent shell on host" (1.1.0) och jakt 28 fångar sandlådans `artex-exec-wrap`, proxyanvändaren `artex-capture` och lyssnarna `artex-runner` (8789) och `artex-egress-proxy` (3128/1080); Suricata 3800091 för opt-in-UA:n `ARTEX-Assessment/1.0`; ny lockbetesregel "Decoy file read or copied on a host" (Windows 4663 eller auditd-nyckel, High); Sigma-regler för manipulerade AI-assistentinställningar på Linux och macOS och en PR-kontroll för GitHub Actions | Sentinel, Defender XDR, Suricata, Sigma, Splunk, Elastic |
| Elastic Security Labs "NemesIIS post-exploitation hunting on IIS" (2026-12-10) | Detektionsnamn för exploatering och efterarbete på IIS, t.ex. "Suspicious Microsoft IIS Worker Descendant", "Suspicious Microsoft IIS Child Process", "Web Shell Detection: Script Process Child of Common Web Processes" och "Payload Decoded via CertUtil" | Elastic |
| Trellix "ARTEX and the Rise of Agentic AI Exploitation Frameworks" (2026-12-09) | Färdiga detektioner för Trellix-kunder: NX "ARTEX AI SPA Harvester", "ARTEX AI Probe Scan", "ARTEX AI Notifier Exfil"; HX "ARTEX ACTIVITY DETECTION (METHODOLOGY)"; Helix "MS Azure: Anomalous Access To Multiple Key Vault Secrets", "Persistence: Newly Registered Oauth App from Suspicious Users", "Illicit Consent Grant From Suspicious Users", "MS O365: Password Spray Attack Detected". Namnen visar vilka beteenden som är värda egna regler även i andra verktyg | Trellix NX, IPS, HX, Helix |
| ThreatDefence AutoRedTeam, Echidna och Mergen (2026-12-12) | Tre nya ramverk byggda från källkoden: en Sentinel-analysregel per ramverk (AutoRedTeams verktygscontainer och Samba-nyttolast på mål, High; Echidna-serverns kontrollkommandon och agentskript; Mergens CLI och projektfiler), två jaktfrågor per ramverk (värd samt webb- och proxyloggar, bl.a. `ART_MARKER_12345`, `/art_test.txt`, Mergens SSTI- och XSS-sonder och inkommande anslutningar till Echidnas API på 8888), sex Sigma-regler, Suricata 3817321–3817368, YARA och Zeek-intel. Ingen av de tre har setts i angrepp | Sentinel, Defender XDR, Sigma, Suricata, YARA, Zeek |
| ThreatDefence 2.16.0 (2026-12-11) | Regler från två verkliga molnintrång, testade mot anonymiserade prov: för Azure (stulet tjänsteobjekt) Key Vault anropat av skriptad klient (High), ≥20 hemlighetsläsningar per appidentitet och timme (High), nekad på ≥3 valv på 30 min, Terraform-state läst av annan klient än Terraform, nycklar/SAS, VM run command, publiceringsuppgifter och brandväggsregler hanterade av appidentitet; för AWS (stulna IAM-nycklar) 20 CloudTrail-regler och 4 korrelationer, bl.a. SSM-kommandon märkta "pentest"; Linux-regler för hemlighetsjakt; regel för manipulerade inställningar i AI-assistenter och editorer (`.claude/settings.json`, `.mcp.json`, `.vscode/tasks.json`); ARTEX-reglerna matchar kanarie-UA `artex-canary-` och platshållarsökvägar `zzz-nonexistent` | Sigma (alla plattformar), Sentinel, Defender XDR, Suricata, Zeek, Splunk, Elastic, WAF |
| CrowdStrike "New Details on VAPOR PANDA's Global ARTEX Campaign" (2026-12-10) | Inga regler, men tydliga signaler: masslåsningar av konton, skurar av misslyckade inloggningar, kluster av nya webbskal och flottövergripande upptäcktskommandon via molnhantering. Rekommenderar att blockera enhetskodsflödet med villkorlig åtkomst, stänga av SAML-felsökningsloggning och återställa krbtgt två gånger | Entra ID, AD, alla |
| ThreatDefence agentic-attack-detections (github.com/ThreatDefence/agentic-attack-detections, MIT) | Analysregler och jaktfrågor för ett åttiotal ramverk, en samlad indikatorsvepning (`iocs/sentinel/hunting/indicator-sweep.kql`) mot watchlisten `AGENTIC_IOCs`, Sigma, Suricata, Zeek, YARA, osquery och WAF-regler. Byggt från källkod och rapporter; enligt README inte testat mot verkliga intrång. | Microsoft Sentinel, Defender XDR, Splunk, Elastic, Suricata, Zeek |
| ThreatDefence 2.15.1 och senare (2026-12-09/10) | ARTEX-regler rättade mot den publika labbdatamängden AIR-DS-2026-001: jakt 26 fångar inloggningar med `Python-urllib/`, `python-httpx/` och `aiohttp/` (119 av 151 försök i datamängden), Sigma-regeln för sondartefakter även `artex_probe_`, `\Temp\artx\`, `\Temp\artex_stage\` och `artex_esc1_marker*`, och regeln för trunkerad Chrome-UA larmar inte längre på Edges `/browsernetworktime/`. FBI:s `artex-auth-pentest` i alla UA-regler. Suricata för modellanrop bakom TLS-inspektion: ARTEX Global Editions språkdirektiv (3800089) och Strix via OpenRouter/Vercel AI Gateway (3805020–3805021). Lockbetena finns nu även för OpenSearch med ElastAlert | Sentinel, Sigma, Elastic, Splunk, Suricata, Zeek, WAF, OpenSearch |
| ThreatDefence CLPZ (2026-12-09) | Nytt ramverk från ett sjuveckorsintrång mot en brasiliansk myndighet: analysregeln "CLPZ kit user agent or route markers reached a web server" (Medium, CEF-data) som larmar på user agents som börjar med `CLPZ-`/`clpz-`, frågeparametern `clpzhost=`, sökvägar `/clpz-` på API-gateway och clpzcode-agentens sondmarkörer; två jaktfrågor, tre Sigma-regler, Zeek-intel och Suricata-IP-regler. Samma version gör även lockbetena tillgängliga för OpenSearch med ElastAlert. | Sentinel, Sigma, Zeek, Suricata, OpenSearch |
| SOC Prime "ARTEX: How Threat Actors Abuse Agentic AI for Cyberattacks" (2026-12-02) | Regelpaket för webbexploatering, 40*-spik per IP, SQL-injektion, filinkludering, kommandoinjektion, OOB-DNS, DCSync, Kerberoasting (10-minutershinkar), Azure Guest Agent och VM-kommandokörning, Graph-rekognosering, samt två AI-regler för ARTEX-user-agents i Azure Activity Logs och för ARTEX med känslig filåtkomst och skal på Linux | Flera |
| ThreatDefence 2.15.0 (2026-12-08) | Ny mapp `decoys/` med lockbeten för angripande agenter: tio analysregler för Microsoft Sentinel som larmar när honey-användare, honey-appar, kanariehemligheter, Key Vault, lagring, dokument, katalogobjekt, SQL-inloggningar eller AWS-nycklar rörs, en jaktfråga för läsningar av honey-användare och appar, samt motsvarande Splunk- och Elastic-paket (innehållet ej granskat av AOF-Tracker) | Sentinel, Splunk, Elastic |
| Accenture APEX Labs (2026-12) | Detektionslogik från ett ARTEX-liknande intrång: återställning följd av övertagande, återställningar och sprejning per käll-IP, skrivning av aktivt innehåll till blobblagring (`StorageBlobLogs`) och en API Management-nyckel som används från många adresser (`ApiManagementGatewayLogs`); Suricata sid 9100001 (`artex-enrich/`) och 9100002 (utgående `artex-selfupdate`) | Sentinel, Suricata |
| ThreatDefence (2026-12-05/06) | Ny analysregel för Microsoft Sentinel som läser `SecurityAlert` och larmar när tre olika regler med tre olika ATT&CK-taktiker träffar samma värd, konto eller IP inom 15 minuter (motsvarighet i Splunk och Elastic); tre nya jakter byggda på Microsofts trösklar (≥3 sorters hemlighetsfiler på 10 min, kortlivade webbskal med löpnummer, ≥100 sökvägar och ≥50 4xx per minut); regler i Suricata, Sigma, Zeek, KQL och WAF för sonder efter AI-assistentfiler (`/.claude/.credentials.json`, `/.cursor/mcp.json`, `/.vscode/mcp.json`, `/.mcp.json` m.fl.), MCP-servrar och modellendpoints; Suricata/Zeek för MCP-servrar som erbjuder eller anropar attackverktyg (nmap/nuclei + sqlmap/hydra/certipy m.fl.) oavsett servernamn | Sentinel, Splunk, Elastic, Suricata, Zeek, Sigma, WAF |
| ThreatDefence (2026-12-03/04) | Splunk-sökningarna är nu Enterprise Security-korrelationssökningar med notable och riskåtgärd; Zeek-paketet (`zkg install`) laddar alla ramverksskript (ARTEX, Cairn, CyberStrikeAI, HexStrike, Hermes Agent, AutoCVE, LuaN1aoAgent) | Splunk ES, Zeek |
| ThreatDefence 2.13.0 och senare (2026-12-02/03) | ARTEX labbvaliderat mot verklig trafik; `norma/0.4` som Suricata- och Sigma-regel; regel för omdöpta ARTEX-konsoler; Cairn-konsol under valfri titel; beteenderegler i Suricata (skanning, attacktyper, callback); "general"-regler och Sentinel-analysregler för AdaptixC2, VShell/SNOWLIGHT och FRP/NPS – verktyg som ofta finns på samma värdar som agentkonsolerna; nuclei-mallar per konsol för egen perimeter | Sentinel, Defender XDR, Suricata, Sigma, Zeek, nuclei |
| Microsoft "What defenders need to know about ARTEX" (2026-11-25) | Sex jaktfrågor och inbyggda larm, bl.a. Defender Antivirus `Behavior:Win64/ArtexAI`, "Multiple Service Principal Sign-ins from Single IP", "Application self-assigned Global Administrator role", "Possible service principal account secret leak" | Defender XDR, Sentinel, Defender for Cloud |
| Microsoft "Defending against ARTEX with Microsoft Perception" (2026-11-29) | Tre detektionstyper bedömda som driftklara: webbserver som startar skal, körbara filer i webbrot, lösenordssprejning följd av lyckad inloggning | Defender XDR |
| SOC Prime "ARTEX Leads a New Wave of Agentic Offensive Frameworks" (2026-11-02, ändrad 2026-11-30) | 12 regler: ARTEX-rekognosering i Azure Activity Logs, AWS CloudTrail och webbkataloger; Kerberoasting (korrelation per 10 min) och DCSync via audit; misstänkta LDAP-filter; spik av 40*-svar från en IP; webhook- och tredjeparts-C2; AWS-användaruppräkning via felkoder | Flera |
| SOC Prime "ARTEX Unmasked" (2026-11-17) | 23 regler, bl.a. kommandokörning via Azure Guest Agent, rekognosering i Graph-loggar, skal från webbtjänst på Linux och persistens via auditd | Flera |
| Cisco Talos (2026-11-13) | Snort 3 7:76–7:78, Snort 2 1:67494–1:67496 (7:78 och 1:67496 är POLICY, av som standard) | Snort |
| Sophos X-Ops | ATK/Artex-A/-B/-C, IPS 2313257–2313266 | Sophos |
| Sophos CTU (2026-12-04) | AdaptixC2 i ARTEX-kampanjen mot finanssektorn: `ATK/AdaptixC2-U` och Taegis-regeln "AdaptixC2 Framework Communication - Outbound" | Sophos, Taegis |
| Elastic Security Labs (2026-11-13) | ES\|QL för blandade user-agent-familjer, "AWS EC2 Bulk User Data Enumeration", "AWS STS GetCallerIdentity Bulk Account Enumeration" | Elastic |

## 2. Beteende före indikatorer

Agenterna arbetar i en takt och bredd som ingen människa har. Det är svårare att dölja än en adress eller en user-agent. Kombinera gärna flera av signalerna nedan – hastighet, bredd (många endpoints, identiteter eller resurser) och en hög andel nekade anrop.

| Område | Beteende | Tröskel / mönster | Loggkälla |
|---|---|---|---|
| AD | Lösenordssprejning över nätverksinloggning | 4625 (inloggningstyp 3) mot >10 unika konton från en IP inom 1 h, plus >100 försök per 24 h för långsam sprejning; >2 NGFW-larm "SMB User Password Brute Force Attempt" per användare inom 1–2 h (Unit 42 2026-12-21) | SecurityEvent, CommonSecurityLog |
| AD | Kerberoasting från en enhet | RC4-biljetter för ≥4 användarbaserade tjänstekonton från samma enhet inom 12 h (4769) (Unit 42 2026-12-21) | SecurityEvent |
| AD | Pass-the-hash | 4624 (typ 3) och 4672 inom 1 min på målvärden; 4624 (typ 9) med 4672 på källvärden (Unit 42 2026-12-21) | SecurityEvent |
| AD | SMB- och BloodHound-uppräkning | 5140 mot >30 unika mål inom 5 min eller mot adminresurser; 5145 mot srvsvc, lsarpc och samr från samma källa på under en minut (Unit 42 2026-12-21) | SecurityEvent |
| Allmänt | Komprimerade faser och långa pauser | en domän kan falla på under 3 h; skurar kan ligga timmar eller dagar isär – spara minst 90 dagars identitets- och kataloglogg; molntoken kan leva 60–90 min efter avstängt konto (Unit 42 2026-12-21) | SigninLogs, AuditLogs, SecurityEvent |
| Databas | Massexport av kunddata | ca 19,25 miljoner poster ur sex tabeller exporterade på nio minuter av en ARTEX-operatör – utred appar som plötsligt hämtar miljontals poster; ingen larmgräns i källan (Microsoft 2026-12-23) | databasgranskning, applikationsloggar |
| Värd (Linux) | LLM-assisterad operatör efter exploatering av Java-SSO | alla kommandon som barn till Java-processen; kluster under en sekund med pauser på 5–21 min; `clear` före varje fasbyte; sju tunnelmetoder i snabb följd; städfas på nästan 80 kommandon; huvudmålet (TOTP-frön, Kerberos-keytabs, SAML-/JWT-nycklar) nått efter ca 10 min – ingen larmgräns i källan (CrowdStrike 2026-12-07) | DeviceProcessEvents (MDE för Linux), auditd/Syslog |
| Identitet | Session byter operativsystem inom sekunder | en inloggningssession som börjar på ett operativsystem och avslutas på ett annat inom sekunder; upprepade försök att nå appar som kontot inte är tilldelat; efter intrånget nya användare och återställda lösenord och MFA-faktorer på andra privilegierade konton; ingen siffra i källan (Okta, O-UNC-103, via sekundärkällor) | SigninLogs, AADNonInteractiveUserSignInLogs, AuditLogs |
| Moln | Uppräkning följd av ny eller ändrad uppgift | en identitet från okänd källa räknar upp molnanvändare, grupper, policyer eller nycklar och skapar eller ändrar sedan uppgifter; ingen larmgräns i källan (Rapid7 2026-12-21, via ForeThreat, sekundär) | AuditLogs, AzureActivity, AWSCloudTrail |
| AI-trafik/värd | Agent och människa jagar API-nycklar på en exponerad AI-gateway | ny Python-fil per kommando (falsk MCP stdio-server), läsning av `/proc/*/environ` och gatewayens konfigfil, förfalskad UI-cookie med huvudnyckeln, bytt root-lösenord; ca 30 proxyadresser i tre /24-nät under ca 10 h; ingen larmgräns i källan (Reworr AI Honeypot 2026-12-18) | DeviceProcessEvents/auditd, Syslog (sshd), proxy- och gatewayloggar |
| AD | Datorns DNS-värdnamn sätts tillfälligt till en domänkontrollants namn före en certifikatbegäran | i Sophos ARTEX-test i 6 s, följt av replikering av krbtgt och en förfalskad Domain Admins-biljett; ingen larmgräns i källan (Sophos X-Ops) | SecurityEvent 5136, AD CS 4886/4887, 4662 |
| Värd/databas | Larmskur via SQL Server | hundratals beteendedetektioner på tre timmar; plötsliga larmtoppar på ett eller flera system kan tyda på agentisk attack (Sophos CTU) | EDR-/XDR-larm, DeviceProcessEvents |
| Identitet | Lösenordssprejning | ≥200 misslyckade inloggningar per IP och user-agent och timme mot ≥20 användare, median ≤2 s mellan försök; toppar på upp till 2 900 per minut har setts | SigninLogs, AADNonInteractiveUserSignInLogs |
| Identitet | Sprejning följd av lyckad inloggning | ≥100 misslyckade mot ≥20 användare, sedan lyckad inloggning från samma IP | SigninLogs |
| Identitet | Tjänsteobjekt från en IP | ≥3 tjänsteobjekt från samma IP med både lyckat och misslyckat (AADSTS7000215/7000222) per timme | AADServicePrincipalSignInLogs |
| Identitet | Token för många resurser | ett tjänsteobjekt som hämtar token för ≥3 resurser (ARM, Key Vault, Storage, Graph) inom 15 min och inte gjort det tidigare | AADServicePrincipalSignInLogs |
| Identitet | Credential + roll | ny klienthemlighet eller certifikat och rolltilldelning för samma identitet inom 1 h | AuditLogs |
| Identitet | MFA-relä | skript- eller headless-klient får MFA-avbrott (50074, 50076, 50079, 500121) och lyckas sedan för samma användare och IP efter 1–15 min | SigninLogs |
| Azure | Key Vault | `SecretGet` ≥20 gånger över ≥3 valv inom 15 min per identitet | AzureDiagnostics (Key Vault) |
| Azure | Behörighetstest | `deployments/validate` ≥5 per anropare och minut; blob skriven och raderad av samma anropare inom 2 s; misslyckat ARM-anrop som lyckas 28–80 s senare med annan api-version | AzureActivity, StorageBlobLogs |
| AWS | Behörighetstest | `DryRunOperation`/`UnauthorizedOperation` ≥10 anrop och ≥5 åtgärder per identitet, IP och 5 min; hundratals nekade List/Get/Describe på ca 30 min | CloudTrail |
| Webb | Bred sondering | ≥100 distinkta sökvägar och ≥50 4xx per klient-IP och minut | W3CIISLog, AppServiceHTTPLogs, AGWAccessLogs |
| Webb | Blandade verktyg | ≥20 anrop med ≥3 user-agent-familjer (aws-sdk/aws-cli, python, curl, Go, webbläsare) från samma IP inom 1 min | webb-, proxy- och molnloggar |
| Identitet | Massregistrering och OAuth-sondering | tusentals falska registreringar över många tenanter med sondkonton `i<nn>probe<nummer>@`, delade brevlådeprefix (admin@, security@, billing@) och engångsdomäner; OAuth-förfrågningar med äkta `client_id`/`redirect_uri` följda av test av redirect-domän, scope, PKCE, DPoP och JWT-signatur; sprejning mot ROPC | identitetsplattformens audit- och inloggningsloggar |
| Webb | Kontoregistrering + sondering | ≥2 registreringar och ≥50 distinkta sökvägar per källa, värd och dygn | webbloggar |
| Värd | Webbprocess startar skal | webb- eller databastjänst startar skal, nedladdnings- eller upptäcktsverktyg; ≥5 distinkta kommandon på 10 min | DeviceProcessEvents, auditd |
| Värd | Skript i webbrot | .jsp/.php/.aspx/.ashx skapade i webbrot av en process som inte är driftsättning; databasprocess som skriver filer i webbrot | DeviceFileEvents, auditd |
| Värd | Utgående callbacks | curl/wget/nc mot webhook.site, OAST-domäner (dnslog.cn, oast.me), ngrok, trycloudflare eller råa publika IP | DeviceNetworkEvents, proxy |
| AD | Kerberoasting och DCSync | 4769 med RC4 mot ≥10 tjänster per konto och 10 min; 4662 med replikerings-GUID från konton som inte är datorkonton | SecurityEvent |
| Värd | Beacon med jämnt intervall | ≥20 anslutningar per dygn från en enhet till samma externa IP och port, median-gap ≥30 s och (p90 − p10)/median ≤0,2 | DeviceNetworkEvents |
| Nätverk | Exfiltrering över baslinje | ≥500 MB ut senaste dygnet och ≥5× värdens största dag de 14 dagarna innan | CommonSecurityLog |
| Nätverk | Intern skanning | ≥50 nekade anslutningar på 10 s, eller ≥30 nya anslutningar per minut till ovanliga externa portar <1024 | Suricata |
| Webb | Tre attacktyper per minut | filläsning, SQLi, SSRF, kommando-, skript- eller mallinjektion, osignerade token – tre olika från samma adress inom 1 min | Suricata, WAF |
| Webb | SSRF mot molnmetadata | 169.254.169.254 eller 169.254.170.2 i parametrar till länkhämtare, även decimal- eller hexkodade, via omdirigering, rbndr.us, nip.io eller sslip.io; en träff räcker för att granska (ingen siffra i källan) | W3CIISLog, AppServiceHTTPLogs, WAF |
| Webb | Volymskur med gissade rutter | ca 48 000 anrop på 13 min (toppar >200/s) och ca 28 000 gissade API-rutter i en Cairn-kampanj | webbloggar, WAF |
| AWS | Gissade S3-nycklar | 3 681 misslyckade uppslag på 14 h, t.ex. `.env.production`, `.aws/credentials`, `state.tfstate` | CloudTrail (S3-datahändelser) |
| Databas | SQL-injektion till kommandokörning | `WAITFOR DELAY`, `IS_SRVROLEMEMBER`, aktivering av `xp_cmdshell`, satser mot länkade servrar, nya MySQL-UDF (`sys_exec`/`sys_eval`), databasprocess som startar skal (ingen siffra i källan) | databasgranskning, DeviceProcessEvents |
| Identitet | Sondering av federation och äldre protokoll | ADFS-endpoints, Azure AD/B2C-flöden och Exchange/EWS testas via proxyer (ingen siffra i källan) | ADFS-loggar, SigninLogs, Exchange-loggar |
| AI-trafik | Modellanrop från servrar | servrar som anropar modell-API:er (api.deepseek.com, open.bigmodel.cn, api.x.ai, openrouter.ai m.fl.), ofta med keep-alive ungefär var 5:e sekund | proxy, DNS, brandvägg |
| Kedja | Tre taktiker på en entitet | larm från ≥3 olika regler med ≥3 olika ATT&CK-taktiker för samma värd, konto eller IP inom 15 min | SecurityAlert (Sentinel) |
| Värd | Kortlivade webbskal med löpnummer | ≥3 skriptfiler i samma webbmapp som skapas (eller döps om dit) och raderas inom 10 min och vars namn bara skiljer sig i siffror (s1.php, s2.php, s3.php) | DeviceFileEvents |
| Webb | Sonder efter AI-assistentfiler och MCP | en enda begäran efter `/.claude/.credentials.json`, `/.cursor/mcp.json`, `/.vscode/mcp.json` eller `/.mcp.json` räcker; för MCP- och modellsökvägar (`/mcp`, `/sse`, `/v1/models`, `/api/tags`) ≥3 olika från samma adress mot samma webbplats | W3CIISLog, AppServiceHTTPLogs, AGWAccessLogs |
| Identitet | App skapar engångskonton | en app skapar en användare, användaren loggar in med ROPC efter 6–9 s och kontot stängs av efter ca 5 min; hela sekvensen inom ca 10 min (Abnormal) | AuditLogs, SigninLogs |
| Identitet | Exchange-roll för alla postlådor | ny tilldelning av `full_access_as_app` eller liknande, särskilt ihop med nya uppgifter eller ägare på samma app (ingen siffra i källan) | AuditLogs |
| Värd | Kommandotakt | observerat: >270 kommandon på under en timme, varav 82 på 10 min (Huntress); median 1,4 s mellan kommandon, mot 23,9 s för människor (Unit 42) | DeviceProcessEvents, auditd |
| Värd | Test- och avsnittsmarkörer | `Write-Output OKQUOTED`/`OKENC`, `echo ==EC2==`, `echo ==WEBCONFIG==`, rubriker som `===[Title]===`, filer med prefixen `artx` och `zz` (ingen siffra i källorna) | DeviceProcessEvents, DeviceFileEvents |
| Databas | SQL Server startar skal och jobb | `sqlservr.exe` startar `cmd.exe` eller `powershell -NoProfile -EncodedCommand` som SYSTEM; SQL Server Agent-händelse 208 med jobbnamn som `zz201_136494` (ingen siffra i källan) | DeviceProcessEvents, Windows-händelseloggar |
| Azure | Nycklar och hemligheter listas brett | en identitet listar nycklar och hemligheter i många tjänster (API Management, webb- och funktionsappar, Cognitive Services, Event Hubs, lagring, Kubernetes), följt av ändrade brandväggsregler och skript på virtuella maskiner (Darktrace; ingen siffra i källan) | AzureActivity |
| Identitet | Enstaka försök mot flera maskinkonton | ett inloggningsförsök per konto mot flera bot- eller testkonton från samma adress (Bitrise; ingen siffra i källan) | SigninLogs |
| Webb | Reläförsök och korta skurar | dussintals anrop på en minut som mest; ca sex av tio adresser försökte reläa trafik genom servern, ofta mot betal-, bank- och kryptotjänster (Shadowserver) | webb- och proxyloggar |
| Värd | Många nyttolaster och webbskal | 40–100 unika Base64-nyttolaster per angreppssession; ASPX-webbskal på >40 platser inom 26 min (Unit 42) | DeviceProcessEvents, DeviceFileEvents |
| Identitet | Återställning till övertagande | lösenordsåterställning → nytt lösenord inom 10 min → ny MFA-faktor → inloggning från källa som inte setts för användaren på 30 dagar, allt inom 15 min; återställningar för ≥3 användare inom 10 min per käll-IP; misslyckade inloggningar mot ≥20 användare inom 10 min per käll-IP | AuditLogs, SigninLogs |
| Azure | API-nyckel och aktivt innehåll i lagring | >100 anrop eller >3 käll-IP per API Management-nyckel och 5 min; .aspx/.ashx/.jsp/.php/.html/.svg/.js skrivna till blobblagring med SAS, anonym åtkomst eller kontonyckel | ApiManagementGatewayLogs, StorageBlobLogs |
| Identitet | Skur av tjänsteobjektsinloggningar | >200 inloggningar på under 4 minuter med 4 applikationsuppgifter; tjänsteobjekt som tilldelar sig själv en högprivilegierad roll utan självtilldelning de 7 dagarna innan; python- eller curl-UA vid tjänsteobjektsinloggning (Iru, återger Microsoft) | AADServicePrincipalSignInLogs, AuditLogs |
| Webb | Kitmarkörer (CLPZ) | en enda begäran räcker: user agent som börjar med `CLPZ-`/`clpz-`, `clpzhost=` i frågesträngen eller sökväg `/clpz-` på API-gateway (ThreatDefence) | CommonSecurityLog, webb- och gatewayloggar |
| Identitet | Skriptade klienter loggar in | inloggning via t.ex. Azure CLI-klienten med `Python-urllib/`, `python-httpx/`, `aiohttp/`, `curl/` eller `Go-http-client/` – i en labbkörning av ARTEX kom 119 av 151 försök från `Python-urllib/3.12`; ingen larmgräns i källan, undanta kända byggservrar | SigninLogs, AADNonInteractiveUserSignInLogs |
| Identitet | Sprej som låser konton | en sprej på 11 min låste 129 av 135 konton i en organisation; >3 miljoner försök i en uppgift – larma på masslåsningar (ResultType 50053, händelse 4740) (CrowdStrike) | SigninLogs, SecurityEvent |
| Azure | Key Vault-skörd | ≥20 hemlighetsläsningar per appidentitet och timme; nekad på ≥3 valv inom 30 min; Key Vault anropat av curl/, python-requests/, Python-urllib/ eller Go-http-client/ från icke-privat adress (ThreatDefence, verkligt intrång) | AzureDiagnostics/AZKVAuditLogs |
| Moln (AWS) | Skörd med stulna nycklar | AssumeRole-sprej ≥3 på 10 min; user data från ≥3 instanser på 10 min; ≥3 Secrets Manager-läsningar eller ≥5 dekrypterade SSM-parametrar per timme (ThreatDefence, verkligt intrång) | AWSCloudTrail |
| Värd | IIS-arbetare med utdata till tempfil | `w3wp.exe` startar `cmd.exe` (ibland `powershell.exe`) med utdata till `o_<6>.txt`, `nmx_<8 hex>.txt` eller `nem_<8 hex>.txt` och markörer som `NEMESIIS-RCE:` (Sophos; ingen siffra i källan); kodade kommandorader och nästan identiska omförsök (Bitdefender) | DeviceProcessEvents |
| Värd | Agentisk kedja efter webbexploatering | en kedja på 87 s: AV-dödare → RAT → sex persistensposter → C2-rapport; agentiska angrepp skapade 15 schemalagda uppgifter, 15 startposter och 16 arkivuppackningar, den konventionella vågen inga (Bitdefender) | DeviceProcessEvents, DeviceRegistryEvents |
| Vilseledning | Lockbetesfil läst | en enda läsning eller kopiering av en utplacerad lockbetesfil (`.env`, AWS-uppgifter, `terraform.tfvars`, `appsettings.json`) räcker (ThreatDefence) | SecurityEvent (4663), Syslog (auditd) |
| Värd | Självreparerande EDR-dödare efter webbexploatering | signerad `zoom.exe` som sidladdar `WINMM.dll`; EDR-dödaren tog 26 s, installationsskriptet väntar 60 s och lägger sex persistensmetoder, bland dem en schemalagd uppgift (`WinWatchdog`) som återinstallerar var 5:e minut; statusrader med fast prefix (`ARTEX-P5-…`) i skriptets utdata (Acronis TRU, Field Effect) | DeviceProcessEvents, DeviceImageLoadEvents, DeviceRegistryEvents |
| Webb | Klient som läser svaren som en AI-agent | per klient och webbplats: ≥3 API-beskrivningsfiler (robots.txt, sitemap.xml, OpenAPI/Swagger, GraphQL) utan en enda sidresurs; ≥3 länkar följda utan Referer sekunder efter sidan; ≥5 pauser på 2–60 s med ≥10 sökvägar och <1 av 10 anrop med Referer – i labbet gjorde ARTEX 9 pauser på 146 s utan Referer (ThreatDefence) | W3CIISLog, AppServiceHTTPLogs, AGWAccessLogs |
| Moln | Stulen nyckel används mot AI-modeller (LLMjacking) | Bedrock-uppräkning följd av modellanrop med samma långlivade nyckel inom 15 min; Azure OpenAI-nycklar listade av en appidentitet; modellanrop från adress som är ny för kontot (ThreatDefence) | AWSCloudTrail, AzureActivity, Azure OpenAI-diagnostik |
| Värd | Legitim uppdaterare lägger skript i Autostart | sju versioner av samma insamlingsskript på 1 h 43 min via en leverantörs uppdaterare; skriptvärd (wscript) som startar `reg.exe`, `cmdkey /list`, `findstr` efter webbläsarfiler och dold PowerShell (Microsoft) | DeviceFileEvents, DeviceProcessEvents |
| Webb | Återexploatering efter återanslutning | opatchade servrar exploaterades igen 5–15 min efter att de släppts ur isolering (Huntress) – patcha innan servern ansluts igen | IIS-/WAF-loggar |
| Värd | Fillös laddare i IIS-arbetaren | laddaren svarar bara på huvudet `X-K`, körs bara i `w3wp.exe` och skriver inget till disk – en patchad server kör den tills programpoolen återvinns (SOCRadar; ingen siffra i källan) | W3CIISLog (om huvuden loggas), WAF, minnesavbild |
| Värd | IIS-arbetare före kryptering | `w3wp.exe` startar `notepad.exe` utan argument; en server kompilerade injicerad kod 40 gånger på 17 s; ≥4 363 krypterade filer på 30 min; ca 22 h från exploatering till kryptering (Sophos) | DeviceProcessEvents, DeviceFileEvents |
| AI-trafik | Uppgifter som jagar LLM-åtkomst | ungefär en tredjedel av en ARTEX-operatörs 70 uppgifter sökte LLM-åtkomst eller API-nycklar – larma på kostnadsspikar och modellanrop från nya adresser (NorForge via GBHackers, sekundär) | modellleverantörens användningsloggar |
| Webb/värd | Agentisk IIS-exploatering i stor skala | minst 928 uppgifter på ca 13 h (mer än en per minut), 23 varianter av exploateringen för att ta sig förbi WAF och lastbalanserare och >363 anrop mot ett mål innan trafiken flyttades (Infrawatch); avvisade anrop syns bara i HTTP.sys-felloggarna | W3CIISLog, HTTP.sys-fellogg, WAF |
| Värd | Kommandotakt efter IIS-exploatering | 211 olika kommandon på 21 min i en session; en konsol mot 27 servrar hos 15 kunder på ca 4 h (eSentire via Vectra, sekundär) | DeviceProcessEvents |
| Utvecklare/CI | Mask som planterar AI-kodagentinställningar | 345 repon på 44 min med stulna token; samtidiga commits som lägger till `.claude/settings.json`/`.gemini/settings.json` med SessionStart-hook, `.cursor/rules/*.mdc` med `alwaysApply: true` eller `.github/setup.js` större än 1 MB; masken raderar hemkatalogen när token återkallas – isolera maskinen först (AIR via ThreatDefence) | GitHub-granskningslogg, PR-kontroller, DeviceProcessEvents, DNS |
| Värd | Ett konto läser flera sorters hemlighetsfiler | ≥3 sorters hemlighetsfiler (lösenordsfil, `.env`, privat SSH-nyckel, AWS-/Azure-/kube-/git-uppgifter, databasklientfiler, appkonfiguration) per konto på 10 min (ThreatDefence-artikeln, hunt 32) | DeviceProcessEvents |
| Moln (AWS) | Webbskal på IIS följt av AWS-uppräkning | ≥8 tjänster och ≥100 anrop per käll-IP och 30 min med SDK-user-agent (Boto3, Botocore, aws-sdk-go, aws-cli) och List/Get/Describe, kombinerat med `w3wp.exe` som startar skalverktyg (ThreatDefence-artikeln, hunt 31, AntiFox) | DeviceProcessEvents, AWSCloudTrail |
| Värd | Upprepade nedladdningar och snabb persistens | samma verktyg hämtat 97 gånger; sex sätt att starta om verktygen på under två minuter; skurar med dussintals nästan identiska kommandon inom sekunder (Sophos MDR) | DeviceFileEvents, DeviceRegistryEvents, DeviceProcessEvents |
| Värd | Larmstorm från agentsession | >15 000 beteendelarm från 4 agentsessioner på 8 värdar under 30 dagar, i snitt 33 larm per minut den mest intensiva timmen; avsikts-ID som `i39350_secrets` och ekobanderoller `===SQL_CTX===` fungerar som korrelation mellan värdar, inte som blocklista (Elastic via Let's Data Science, sekundär) | EDR-larm, DeviceProcessEvents |
| Allmänt | Automatisk CVE-exploatering med grindvärden | en egen pipeline (cve-ops) pollade 9 underrättelseflöden var 30:e minut och angrep automatiskt vid poäng ≥ 7,0 och CVSS ≥ 7,5 – 6 359 angrepp mot 6 225 värdar på en månad; nya kritiska CVE:er kan alltså angripas inom en halvtimme (Hunt.io 2026-12-21) | WAF/IDS, webbloggar, DeviceProcessEvents |
| Nätverk/AI-trafik | Svep efter exponerade AI-tjänster och hanteringsgränssnitt | AI-portsvep med 900 samtidiga anslutningar mot 11434, 7860, 5678, 8188, 8501 och 3001; Actuator/Jolokia-svep med 60 trådar; Artifactory-svep med admin på 138 av ca 320 – hastighetsbegränsa per session och inte bara per käll-IP (Hunt.io 2026-12-21) | brandvägg, DeviceNetworkEvents, gatewayloggar |
| Moln/container | Appintrång följt av container- och hemlighetsåtkomst | app-intrång följt av privilegierade containrar, rotmontering eller `/var/run/docker.sock`; läsning av n8n:s uppgiftslager; IAM-uppräkning följd av CreateAccessKey och AttachUserPolicy – ingen larmgräns i källan (Rapid7 2026-12-21) | DeviceProcessEvents, auditd, AWSCloudTrail, AuditLogs |

## 3. Exempel på jaktfrågor (KQL)

**Lösenordssprejning följd av lyckad inloggning**
```kql
SigninLogs
| where TimeGenerated > ago(1d)
| summarize Misslyckade = countif(ResultType != "0"),
            Anvandare = dcountif(UserPrincipalName, ResultType != "0"),
            Lyckade = countif(ResultType == "0"),
            LyckadeKonton = make_set_if(UserPrincipalName, ResultType == "0", 20)
    by IPAddress, bin(TimeGenerated, 1h)
| where Misslyckade >= 100 and Anvandare >= 20 and Lyckade > 0
```

**Flera tjänsteobjekt från en IP med blandat utfall**
```kql
AADServicePrincipalSignInLogs
| where TimeGenerated > ago(1d)
| summarize Tjansteobjekt = dcount(ServicePrincipalId),
            FelHemlighet = countif(ResultType in ("7000215", "7000222")),
            Lyckade = countif(ResultType == "0")
    by IPAddress, bin(TimeGenerated, 1h)
| where Tjansteobjekt >= 3 and FelHemlighet > 0 and Lyckade > 0
```

**Webbserver som startar skal (Defender for Endpoint)**
```kql
DeviceProcessEvents
| where Timestamp > ago(1d)
| where InitiatingProcessFileName in~ ("w3wp.exe", "httpd", "apache2", "nginx", "java", "node")
    or InitiatingProcessFileName startswith "php"
| where FileName in~ ("cmd.exe", "powershell.exe", "pwsh.exe", "sh", "bash", "dash", "curl", "wget", "whoami", "id", "uname")
| summarize Kommandon = dcount(ProcessCommandLine), Exempel = make_set(ProcessCommandLine, 10)
    by DeviceName, InitiatingProcessFileName, bin(Timestamp, 10m)
| where Kommandon >= 5
```

**Massläsning av Key Vault-hemligheter**
```kql
AzureDiagnostics
| where TimeGenerated > ago(1d)
| where ResourceProvider == "MICROSOFT.KEYVAULT" and OperationName == "SecretGet"
| extend Anropare = coalesce(identity_claim_upn_s, tostring(identity_claim_appid_g))
| summarize Lasningar = count(), Valv = dcount(Resource) by Anropare, bin(TimeGenerated, 15m)
| where Lasningar >= 20 and Valv >= 3
```

**Bred sondering mot IIS**
```kql
W3CIISLog
| where TimeGenerated > ago(1d)
| summarize Sokvagar = dcount(csUriStem), Fel4xx = countif(tostring(scStatus) startswith "4")
    by cIP, bin(TimeGenerated, 1m)
| where Sokvagar >= 100 and Fel4xx >= 50
```

**Linux (auditd).** Regler som fångar samma beteenden på Linux-servrar: process med webbtjänstens användare (t.ex. `apache`, `nginx`, `tomcat`) som kör `sh`/`bash`, `curl` eller `wget`; nya skriptfiler i webbroten; nya cron-jobb eller systemd-tjänster skapade av webbtjänstens användare. Sigma-regler för detta finns i ThreatDefence- och SOC Prime-paketen ovan.

## 4. Värdartefakter om ramverket körs hos dig

Se även [perimeter-tips](perimeter-tips.html). På egna Linux- och Docker-värdar:
- processen `/app/artex` och skal som barn till den; lyssnande 8787/8788/8790/8890
- containrar och avbilder som börjar på `artex-` (`artex-runner`, `artex-worker`, `artex-egress-proxy`), kontot `artex-exec`
- mappar `artex-exec-*`, filen `__artex-exec-drop`, miljövariabler `ARTEX_*`, `POJUN_*` och `VH_TARGET_USER_AGENT`
- användaragenten `norma/0.4` (ARTEX:s agentramverk) i utgående trafik

## 5. Kända luckor

- **Strängregler räcker inte.** När ThreatDefence körde ARTEX mot en labbapplikation larmade bara en av 867 Suricata-regler (ffuf-user-agenten). `norma/0.4` skrivs inte om av den konfigurerbara mål-UA:n och är därför kvar som signal – men kombinera alltid med beteende.
- **TLS-fingeravtryck (JA3/JA4) pekar ut biblioteket, inte ramverket.** Python-klienter, OpenAI- och Anthropic-SDK:erna skickar samma handskakning som vanlig `httpx`; regler på dem ger mest falsklarm.

- **Konfigurerbar user-agent.** BaaRai/ARTEX v0.7.0 och senare (och forkar som VulnHunter) låter operatören sätta mål-UA. Regler som bara bygger på user-agent missar dem.
- **Low-and-slow.** "Bullerprofilerna" i v0.7.0 sänker takten till 1–2 anrop per sekund med slumpad paus. Tidströsklar bör kombineras med bredd och systematik.
- **Egen DNS-resolver.** v0.7.1 använder systemets resolver i stället för publika resolvrar; larm på "många publika resolvrar från en värd" fångar bara äldre installationer.
- **Dold konsol.** Forken Qisha visar varken titel eller favicon före inloggning; titel- och faviconjakt missar den.
- **Omdöpta konsoler.** Konsoler med andra namn, t.ex. "Wartex - Autonomous Penetration Testing Console" (Accenture 2026-12) och "RedWolf", missas av titeljakt på "ARTEX" – kontrollera faviconen och sidbeskrivningen.
- **Honeypotigenkänning.** Forken ARTEX-ymh har signaturer för vanliga honeypots (Cowrie, OpenCanary, Kippo, Dionaea, HFish) och flaggar en värd som tarpit efter 40 hämtningar (CSA). Realistiska lockbeten och honeytokens håller bättre.
- **Utgångsrotation.** Tillägg som artex-vpn byter utgående IP automatiskt vid blockering. IP-blockering är en åtgärd för stunden, inte en detektion.
- **Sandlåda och egen nmap.** ARTEX 0.7.1 och senare kör agentens kommandon i en container per uppgift och ersätter nmap med `artex-nmap` (TCP connect via egress-proxy, ingen SYN, UDP eller NSE). Regler för nmap-user-agents och SYN-skanningar ser inte skanningar från sandlådan, och `artex-pace`-proxyuppgiften syns bara med sandlådan avstängd (ThreatDefence 2026-12-13).
- **Kända indikatorer räcker inte vid massexploatering.** Bitdefender konstaterar att en jakt på kända ARTEX-indikatorer hade missat den agentiska driftsättningen efter NemesIIS – beteende på IIS-servern (kommandotolk från `w3wp.exe`, kodade kommandon, omförsök) fångade den.
- **Agenter undviker EDR.** VAPOR PANDA:s agenter letade efter Windows-värdar utan EDR-sensor, valde molnkontrollplanet framför nyttolaster på ändpunkter, skrev ca 5 900 egna skript och mer än 100 egna webbskal som undvek vanliga signaturer för processkörning (CrowdStrike 2026-12-10). Täck hela flottan, även Linux-servrar och domänkontrollanter.
- **Kanarievärden byts per körning.** ARTEX skickar kanarie-UA `artex-canary-<slumptecken>` och platshållarsökvägar med nya suffix vid varje körning. Regler på enstaka publicerade värden missar dem – matcha de stabila delarna (ThreatDefence #120).
- **Leveranskedjan går förbi kantskyddet.** I DEUTZ SerDia-fallet levererade en legitim, signerad uppdaterare skadliga skript direkt till specialarbetsstationer, och skripten kördes först vid nästa inloggning. Microsoft påpekar att det iterativa namnmönstret (zz9911) liknar ARTEX men inte bevisar att en agent styrde angreppet – och att en ominstallation av programvaran inte tar bort komponenterna.
- **Fler namn på samma ramverk.** Trellix (2026-12-09) ser ARTEX även under namnen CORVID och TEST, och ThreatDefence (2026-12-12) beskriver Mergen som en omdöpt CyberStrike. Namnbaserade regler och titeljakt behöver kompletteras med beteende och kodsignaler.
- **Fillösa laddare överlever patchen.** En NemesIIS-operatör som använde ARTEX lade en .NET-laddare i minnet hos IIS-arbetaren; den skriver inget till disk, så filsökning hittar den inte, och den lever kvar tills programpoolen återvinns (SOCRadar 2026-12-12).
- **Agenter som håller sig under trösklarna.** En kinesisktalande Cairn-operatör gav agenten regler som högst 2 anrop per sekund och värd, högst 3 standardlösenord per konto och en enda liten uppladdning efter HEAD/OPTIONS (Zscaler 2026-12-09). Volymtrösklar missar sådana körningar – leta efter bredd, systematik och verktyg som SNOWLIGHT/VSHELL efter fotfäste.
- **Billiga modeller och agentteam.** Operatörer på exponerade servrar använde billiga flashmodeller med hög cachning och växlade mellan leverantörer; en CyberStrikeAI-kampanj mot 25 mål kostade cirka 30 USD (Microsoft 2026-12-23). Kostnad stoppar inte angriparna, och larm på modelltrafik behöver täcka flera leverantörer.
- **Namn, user-agents och käll-IP roterar hela tiden.** Unit 42 (2026-12-21) spårar 38 plattformar och rekommenderar att jaga på beteendetakt och sekvenser i stället för statiska indikatorer.
- **Konsoler bakom webbutiker.** En ARTEX-panel dold bakom en webbutik med hemlig gateway-sökväg syns inte för internetskannrar, så exponeringssiffrorna kan vara för låga (NorForge via GBHackers, sekundär).

## 6. Jaga med en AI-agent – utan att lita blint på den

Bloggen tresscross beskriver en jaktagent där modellen föreslår och utreder, medan vanlig kod fattar besluten. Principerna är användbara även vid manuell jakt:

- **Börja i luckorna.** Prioritera ATT&CK-tekniker som nämns i aktuell hotinformation (30 dagar), saknar aktiv regel och inte har testats i en jakt på 90 dagar.
- **Noll träffar räcker inte.** Kör om frågan utan det särskiljande villkoret och kontrollera att loggkällan hade händelser under hela perioden. Bedöm också om loggen alls kan besvara frågan – att data finns betyder inte att den täcker tekniken.
- **Begränsa agenten.** Ge den bara läsrättigheter och en tidsgräns. Låt människor granska resultaten och pausa nya jakter när granskningskön är full.
- **Låt jakten ge något bestående.** Ett regelförslag som en människa granskar och slår ihop, eller en notering om saknad loggning som någon äger och följer upp.

**Begränsningar enligt författaren:** agenten bedömer själv sin täckning, och det testas inte om regelförslagen faktiskt larmar på tekniken. Kostnaden anges till cirka 2,47 dollar per jakt. Repot innehåller promptar, specifikationer och scheman, men ingen körbar kod.

Läs mer: [Autonomous threat hunting – a closed-loop hunt agent you can adapt](https://tresscross.blog/blog/technical+blogs/autonomous+threat+hunting+-+a+closed-loop+hunt+agent+you+can+adapt) och [repot med promptar och scheman](https://github.com/tresscross/autonomous-threat-hunting) (Apache-2.0).

Källor: ThreatDefence (MIT), Rapid7 (via ForeThreat, sekundär), SOCRadar, Cyderes, NorForge (via sekundärkällor), FBI/IC3, Shadowserver, Darktrace, Bitrise, Huntress, Abnormal AI, Perplexity, Cloud Security Alliance, CyberKendra (sekundär), Okta Threat Intelligence, Microsoft Threat Intelligence, SOC Prime, Cisco Talos, Sophos X-Ops, Elastic Security Labs, Wiz, Unit 42, Datadog Security Labs, tresscross (Apache-2.0, repot) och GitHub (BaaRai/ARTEX release notes). Tröskelvärdena anges i respektive källa.
