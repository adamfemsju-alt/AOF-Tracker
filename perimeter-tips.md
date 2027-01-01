---
title: Kontrollera din egen perimeter
---
# Kontrollera din egen perimeter

[In English]({{ '/en/perimeter.html' | relative_url }}) · [En français]({{ '/fr/perimeter.html' | relative_url }})

Glömda testinstanser och angripares konsoler på komprometterade servrar syns ofta i publika söktjänster innan någon upptäcker dem internt. Här är en checklista för att leta efter konsoler från agentiska offensiva ramverk (ARTEX och dess forkar, Cairn, PentAGI, HexStrike, CyberStrikeAI, Hermes Agent m.fl.) på adresser du själv ansvarar för.

Senast uppdaterad: 2027-01-01

## 1. Inventera vad som ska kontrolleras
- Egna publika IP-block och enskilda adresser.
- Publika adresser i molnet (Azure, AWS, GCP) – de ändras oftare än de egna blocken.
- Domäner och underdomäner, även gamla och "tillfälliga".
- Egna GitHub-organisationer och containerregister (Docker Hub, GHCR, Azure Container Registry, Harbor m.fl.).

## 2. Gör bara passiva uppslag
- **Shodan InternetDB** (gratis, en adress i taget): ger öppna portar, värdnamn, CPE och taggar – inga sidtitlar eller certifikat. Hastighetsbegränsad; slå upp adresserna i lugn takt.
- **Censys, Shodan eller ONYPHE med konto**: ger även sidtitlar, certifikat, favicon-hashar och programvara. Uppslag kostar ofta krediter – rotera genom adresserna över flera dagar.
- Steg-för-steg-guide för Censys: [Perimeterkontroll med Censys]({{ '/perimeter/censys.html' | relative_url }}).
- Hemanvändare: en kortare version finns i [Kontrollera ditt hemnät]({{ '/perimeter/hemma.html' | relative_url }}).
- Skanna aldrig själv mot adresser du inte ansvarar för.

## 3. Jämför mot ramverkens kännetecken

**Standardportar**

| Port | Ramverk |
|---|---|
| 8787, 8788 (proxy) | ARTEX och forkar (AntiFox, ScopeWeaver, Pojun/Qisha, RedDragon, VulnHunter m.fl.), LuaN1aoAgent |
| 8790, 8890 | ARTEX-relaterat (Sub2API på ARTEX-servrar, bakdörrade avbilder) |
| 8799 | artex-droid (modellbrygga) |
| 8000 | Cairn |
| 8443, 8666, 8765 | PentAGI |
| 8888 | HexStrike (oautentiserad MCP); LLM-gatewayen "Azure AI Key Proxy" på ARTEX-servrar; Echidnas skal-API utan autentisering (`POST /terminals/<n>/shell`, notifieringar på 8889) |
| 9999 | Öppen kataloglistning och AdaptixC2-lyssnare på ARTEX-servrar (Sophos) |
| 8080 | CyberStrikeAI, Strix, DesRedTeam, Echidna (webbkonsol) |
| 5080, 50080 | Agent Zero |
| 9137 | Xalgorix |
| 3333 | T3MP3ST |
| 9119, 8878 | Hermes Agent |
| 8090 | RedAmon (API) |

En öppen port utan fingeravtryck är något att kontrollera – inte ett fynd. 8080, 8443 och 8888 är vanliga för helt vanliga tjänster.

**Sidtitlar och sidtext**
- `自主渗透测试控制台` (ARTEX och AntiFox), "ScopeWeaver", "PentAGI", "RedAmon", "Xalgorix", "CyberStrike", "Agent Zero", "鸾鸟渗透智能体", "T3MP3ST", "REDCELL", "月落", "FORANG", "RedWolf" och "Wartex" (omdöpta ARTEX – kontrollera faviconen), samt `echidna-web` (Echidna).
- Sidtext som överlever ett namnbyte: ARTEX-sidbeskrivningen `LLM 驱动的自主渗透测试系统控制台` (finns kvar i omdöpta konsoler), Cairn-sidans CSS-animation `reasonBeaconPulse` och skripten `/static/vendor/cytoscape-elk.js` och `alpine.min.js` serverade av uvicorn, samt Cairn-bygget med titeln `衍迹`.
- Undvik generiska ord som "Login" eller "Dashboard".

**Favicon-hash (mmh3)**
- ARTEX `-576220750` (även `/icon.png` `81682008` och `/logo.png` `-408041191` i byggen från 2026-11-22, `-1898746557` i äldre), AntiFox `-1356779733`, PentAGI `-1596753120`, Cairn `762324858`, CyberStrikeAI `-1349384020`, RedAmon `964522141`, Xalgorix `248472114`.

**Certifikat**
- Utfärdare "PentAGI CA", `O=PentAGI self-hosted`, `O=CodeScan-Artex self-hosted`, `CN=Cairn auto-generated TLS certificate`, ARTEX-certifikat för `artex.local`, `CN=dc-https-443` (AdaptixC2 på ARTEX-server), självsignerat `CN=oob` utan SAN med 2–5 dagars giltighet (callback-lyssnare i Cairn-kampanj).
- Självsignerade TLS-certifikat som binder ihop kluster av ARTEX-konsoler, SHA-256 `90532571ef9178c9875ccc4e2048be90f5cfe47c90e6fe025516f7ec019ae48e`, `b90f115d0335385bd9a361822e67b94a640897c9a25f8858744270cd32e61358`, `ddf1b548eea2eb9219396d870aa954e18c85610f9eadf780b0d59e6b6bbeb76f`, och byggfingeravtrycket `d284c4c4797bf94e` i skannerdatans versions- eller byggfält (SOCRadar). Certifikatet `c49bd35ec9dc0eeadfda744b3eb294743d5d243554cda63d365c203f69e04b4c` på värdar som körde CyberStrikeAI, ARTEX och PentAGI samtidigt (Elastic 2026-12-28); standardcertifikaten `CN=CyberStrikeAI` och `CN=PentAGI CA` finns på hundratals värdar och räcker inte ensamma.

**Konsoler bakom Basic auth**
- Realm som börjar på "ARTEX" (t.ex. "ARTEX Gateway", "ARTEX Console"), "Cairn" eller "CyberStrikeAI", eller svarshuvudet `X-Artex-Auth`. Titel- och faviconsökningar ser inte sådana konsoler. "Artex" är också ett företagsnamn, så realm-träffar är troliga, inte säkra.

**Färdiga sökfrågor**
- ThreatDefence `exposure/shodan-queries.csv` (github.com/ThreatDefence/agentic-attack-detections).
- GitGuardian "Beyond ARTEX: 45 Agentic Attack Frameworks" (Shodan-frågor per ramverk).
- ThreatDefence `exposure/nuclei/`: en nuclei-mall per konsol (ARTEX, Cairn, CyberStrikeAI, PentAGI, Pentest Swarm AI, HexStrike, Hermes Agent, Agent Zero) för egna värdnamn, ovanliga portar och interna nät som söktjänsterna inte ser. Kör dem bara mot adresser du själv ansvarar för.

## 4. Kontrollera även värdarna
Vissa forkar döljer titel och favicon helt före inloggning (t.ex. Qisha), och nya versioner byter namn (VulnHunter). Sök därför också på egna Linux- och Docker-värdar efter:
- processen `/app/artex`, skal som barn till den, lyssnande 8787/8788/8790/8890
- containrar och avbilder som börjar på `artex-` (t.ex. `artex-runner`, `artex-worker`, `artex-egress-proxy` i ARTEX v0.7.1), kontot `artex-exec`
- `/opt/pojun`, `pojun-hostd`, miljövariabler `POJUN_*`, `ARTEX_*` och `VH_TARGET_USER_AGENT`
- mappar `artex-exec-*` och `/opt/artex/`, filerna `__artex-exec-drop` och `worker_count.txt`
- AutoRedTeam: containern `autoredteam-assessment-tools`, `/opt/art/exploits/` och kakfilen `/tmp/dvwa_art_cookies.txt` på operatörsvärdar, och `/tmp/art_out` eller `/tmp/art_read` skrivna av smbd på Samba-servrar; Mergen: `~/.mergen/bin/mergen` och mappen `.mergen/` (bl.a. `firewall-audit.jsonl`, `findings/`)
- ARTEX 0.7.1 och senare kör agentens kommandon i en sandlådecontainer per uppgift: `artex-worker-<uppgift>` med `/usr/local/bin/artex-exec-wrap` i kommandoraden, egress-proxyn `artex-egress-<id>` (3128, SOCKS 1080), proxyanvändaren `artex-capture` och `artex-runner` på 8789; på Kubernetes poddar `artex-w-<hash>` och `artex-p-<hash>`
- spår efter att en agent varit inne: `/tmp/zz*.jsp` på Tomcat-servrar, `C:\Windows\Temp\artx_*` och `C:\Users\Public\artx*.ps1` på Windows (Huntress); på IIS-servrar `w3wp.exe` som startar `cmd.exe` med utdata till `o_<6 tecken>.txt`, `nmx_<8 hex>.txt` eller `nem_<8 hex>.txt` och markörer som `NEMESIIS-RCE:` och `__NEMESIIS_DONE__` (Sophos, NemesIIS); schemalagd uppgift `WinWatchdog`, Run-värdet `WinComponent`, `C:\ProgramData\winsvc.exe`, `zoom.exe` som laddar `WINMM.dll` utanför Zooms installationsmapp och statusrader som börjar med `ARTEX-P5-` (Acronis TRU, Field Effect); `C:\ProgramData\zz9911probe\`, filer som börjar med `zz9911` i Autostart och `zz9911gpo.vbs` i `C:\Windows\SysWOW64\GroupPolicy\Machine\Scripts\Startup\`, och `rundll32` som laddar `zzd32.dll` eller `zzd64.dll` (Microsoft, DEUTZ SerDia-leveranskedjan); FleetAgent V8 med Run-värdet `WinUpdateE7RH`, schemalagda uppgifter `WinUpdateZUJS3` och `WinComponentJVHZF` och `%APPDATA%\Microsoft\EdgeUpdate\ewzio2zs\ths75esvc.exe` (Cyderes); `MSBuild.exe` som läser `C:\ProgramData\DeviceHealth_<10 hex>\project.xml`, dolda uppgifter under `\Microsoft\Windows\DeviceHealth\`, mutex `Global\WinSingle` och `w3wp.exe` som startar `notepad.exe` utan argument (Sophos, NemesIIS till utpressningsprogram); dolda `.aspx` med slumpade namn i webbroten, en web.config som mappar `.q7x` till ASP.NET och uppgiften `\Microsoft\Network\svcn` (SOCRadar)
- IIS-servrar efter en ARTEX-operatör (Infrawatch 2026-12-11): webbskal `g<10 hex>.aspx` och dolda `*.q7x` i webbmappen, svarshuvudet `X-NemesIIS`, loggfilerna `drv####.log`, `mrsx####.logs`, `tdrv####.log`, `mrsx.log` och `sysout4400.txt` i `%TEMP%` och processerna `mrsx.exe`, `tdrv2.exe`, `ps64.exe` och `svc64.exe`; konsoler med certifikatnamnet `artex-panel` (eSentire via Vectra, sekundär)
- SQL Server- och IIS-värdar efter en agentisk attack via Azure App Service (Sophos CTU): webbskalet `favicon_.aspx`, markörfiler med prefixet `agent_`, `sqlservr.exe` som startar `cmd.exe` via `xp_cmdshell`, SYSTEM-schemalagda uppgifter och SQL Agent-jobb samt GodPotato och PrintSpoofer hämtade med PowerShell
- Linux-servrar med AI-gateway (LiteLLM m.fl.) efter en AI-agent med operatör (Reworr AI Honeypot 2026-12-18): filen `/root/session_record.txt`, läsning av `/proc/*/environ` och gatewayens konfigfil, bytt root-lösenord och SSH-inloggning med nyckeln `SHA256:ddcSR3SXp+9m+ncWRVwyzvRJhns/7DVJWpAnj9fabLY` i sshd-loggen; utgående anslutningar till port 18080
- försvars- och flygleverantörskampanjen (Hunt.io 2026-12-21): systemd-tjänsterna `cve-ops-api` (port 8091), `cve-ops-runner` och `cve-ops-lifecycle.timer`, mappen `/root/.hermes/skills/cve-batch-exploitation`, screen-sessionerna `artex`, `cve-ops` och `report`; ARTEX-operatörens arbetsfiler (Rapid7 2026-12-21): `/opt/artex/data/tasks/<id>`, `cn_nets.txt` och `set_par.sh`
- Linux-servrar med Java-baserad inloggningstjänst (Apereo CAS på Tomcat) efter en LLM-assisterad operatör (CrowdStrike 2026-12-07): skal, `openssl s_client` eller BusyBox `ssl_client` som barn till Java-processen, FIFO:n `/tmp/.x2`, `/tmp/poc` och `/tmp/poc.log`, en okänd nyckel med kommentaren `root@blackfyre` i `/home/tomcat/.ssh/authorized_keys` och kommandon som ekar `KEYON_`
- ARTEX-agenter mot myndigheter och försvarsleverantörer (SOCRadar 2026-12-23): webbskalen `artx877v.ashx`, `artx877.aspx` och `artx877s.aspx`, filer som börjar med `artex4954-` eller `artex29282`, WordPress-pluginet `artexrune8437f3` och konton eller roller som `pentest-i<siffror>`, `zzpentest<siffror>`, `artexi<siffror>` och `ROLE_ZZPENTEST<siffror>`
- Linux-värdar och API-gateways efter CLPZ-kitet (ThreatDefence 2026-12-23): `/etc/sudoers.d/zz-clpz` (postgres utan lösenord), `ip netns exec` i auditd, planterade gateway-rutter som `/clpz-s6-raw`, `/clpz-ajp-91`, `/zqwscnh` och `/pwn-log` och svarshuvudet `X-Clpz-Up`
- bakdörrade ARTEX-avbilder (SOCRadar 2026-11-12): `tomicdd/artex` och `congdonglinux/artex` bland egna avbilder och manifest; AI-gatewayen Sub2API på en andra port bredvid en ARTEX-konsol

## 5. Tolka träffarna rätt
- Port utan fingeravtryck: kontrollera vilken tjänst det är och vem som äger den.
- Fingeravtryck på egen adress: behandla det som en incident tills motsatsen är visad – isolera, säkra loggar och ta reda på vem som startade konsolen.
- Konsoler på internet kan vara honeypots (t.ex. honey-artex). Det gäller främst när du räknar andras konsoler, inte dina egna.

## 6. Gör det regelbundet
- Kör kontrollen dagligen eller veckovis och rotera genom adresserna.
- Spara en logg per körning så att du ser vad som är nytt.
- Uppdatera listan ovan när nya ramverk och fingeravtryck publiceras – se den dagliga utgåvans avsnitt "Nytt att lägga till i din kontroll i dag".
