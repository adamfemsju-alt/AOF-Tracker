---
title: Check your own perimeter
layout: intl
lang: en
original: perimeter-tips.md
---
# Check your own perimeter

Forgotten test instances and attackers' consoles on compromised servers often show up in public search engines before anyone notices them internally. This is a checklist for finding consoles from agentic offensive frameworks (ARTEX and its forks, Cairn, PentAGI, HexStrike, CyberStrikeAI, Hermes Agent and others) on addresses you are responsible for.

Last updated: 2027-01-01 (translated from the Swedish checklist, which is authoritative)

## 1. Inventory what to check
- Your own public IP ranges and individual addresses.
- Public addresses in the cloud (Azure, AWS, GCP) – they change more often than your own ranges.
- Domains and subdomains, including old and "temporary" ones.
- Your own GitHub organisations and container registries (Docker Hub, GHCR, Azure Container Registry, Harbor and others).

## 2. Use passive lookups only
- **Shodan InternetDB** (free, one address at a time): gives open ports, host names, CPE and tags – no page titles or certificates. Rate-limited; look up addresses at a calm pace.
- **Censys, Shodan or ONYPHE with an account**: also give page titles, certificates, favicon hashes and software. Lookups often cost credits – rotate through the addresses over several days.
- Step-by-step guide for Censys: [Perimeter check with Censys]({{ '/en/perimeter/censys.html' | relative_url }}).
- Home users: a shorter version is available in [Check your home network]({{ '/en/perimeter/home.html' | relative_url }}).
- Never scan addresses you are not responsible for yourself.

## 3. Compare against the frameworks' fingerprints

**Default ports**

| Port | Framework |
|---|---|
| 8787, 8788 (proxy) | ARTEX and forks (AntiFox, ScopeWeaver, Pojun/Qisha, RedDragon, VulnHunter and others), LuaN1aoAgent |
| 8790, 8890 | ARTEX-related (Sub2API on ARTEX servers, backdoored images) |
| 8799 | artex-droid (model bridge) |
| 8000 | Cairn |
| 8443, 8666, 8765 | PentAGI |
| 8888 | HexStrike (unauthenticated MCP); the LLM gateway "Azure AI Key Proxy" on ARTEX servers; Echidna's shell API without authentication (`POST /terminals/<n>/shell`, notifications on 8889) |
| 9999 | Open directory listing and AdaptixC2 listeners on ARTEX servers (Sophos) |
| 8080 | CyberStrikeAI, Strix, DesRedTeam, Echidna (web console) |
| 5080, 50080 | Agent Zero |
| 9137 | Xalgorix |
| 3333 | T3MP3ST |
| 9119, 8878 | Hermes Agent |
| 8090 | RedAmon (API) |

An open port without a fingerprint is something to check – not a finding. 8080, 8443 and 8888 are common for perfectly ordinary services.

**Page titles and page text**
- `自主渗透测试控制台` (ARTEX and AntiFox), "ScopeWeaver", "PentAGI", "RedAmon", "Xalgorix", "CyberStrike", "Agent Zero", "鸾鸟渗透智能体", "T3MP3ST", "REDCELL", "月落", "FORANG", "RedWolf" and "Wartex" (renamed ARTEX – check the favicon), and `echidna-web` (Echidna).
- Page text that survives a rename: the ARTEX page description `LLM 驱动的自主渗透测试系统控制台` (remains in renamed consoles), the Cairn page's CSS animation `reasonBeaconPulse` and the scripts `/static/vendor/cytoscape-elk.js` and `alpine.min.js` served by uvicorn, and the Cairn build titled `衍迹`.
- Avoid generic words such as "Login" or "Dashboard".

**Favicon hash (mmh3)**
- ARTEX `-576220750` (also `/icon.png` `81682008` and `/logo.png` `-408041191` in builds from 2026-11-22, `-1898746557` in older ones), AntiFox `-1356779733`, PentAGI `-1596753120`, Cairn `762324858`, CyberStrikeAI `-1349384020`, RedAmon `964522141`, Xalgorix `248472114`.

**Certificates**
- Issuer "PentAGI CA", `O=PentAGI self-hosted`, `O=CodeScan-Artex self-hosted`, `CN=Cairn auto-generated TLS certificate`, ARTEX certificates for `artex.local`, `CN=dc-https-443` (AdaptixC2 on an ARTEX server), self-signed `CN=oob` with no SAN and 2–5 days' validity (callback listeners in a Cairn campaign).
- Self-signed TLS certificates that link clusters of ARTEX consoles, SHA-256 `90532571ef9178c9875ccc4e2048be90f5cfe47c90e6fe025516f7ec019ae48e`, `b90f115d0335385bd9a361822e67b94a640897c9a25f8858744270cd32e61358`, `ddf1b548eea2eb9219396d870aa954e18c85610f9eadf780b0d59e6b6bbeb76f`, and the build fingerprint `d284c4c4797bf94e` in the scanner data's version or build field (SOCRadar). The certificate `c49bd35ec9dc0eeadfda744b3eb294743d5d243554cda63d365c203f69e04b4c` on hosts that ran CyberStrikeAI, ARTEX and PentAGI side by side (Elastic 2026-12-28); the default certificates `CN=CyberStrikeAI` and `CN=PentAGI CA` are on hundreds of hosts and are not enough on their own.

**Consoles behind Basic auth**
- A realm starting with "ARTEX" (e.g. "ARTEX Gateway", "ARTEX Console"), "Cairn" or "CyberStrikeAI", or the response header `X-Artex-Auth`. Title and favicon searches do not see such consoles. "Artex" is also a company name, so realm hits are probable, not certain.

**Ready-made search queries**
- ThreatDefence `exposure/shodan-queries.csv` (github.com/ThreatDefence/agentic-attack-detections).
- GitGuardian "Beyond ARTEX: 45 Agentic Attack Frameworks" (Shodan queries per framework).
- ThreatDefence `exposure/nuclei/`: one nuclei template per console (ARTEX, Cairn, CyberStrikeAI, PentAGI, Pentest Swarm AI, HexStrike, Hermes Agent, Agent Zero) for your own host names, unusual ports and internal networks that search engines do not see. Run them only against addresses you are responsible for.

## 4. Check the hosts as well
Some forks hide the title and favicon entirely before sign-in (e.g. Qisha), and new versions change their name (VulnHunter). So also search your own Linux and Docker hosts for:
- the process `/app/artex`, shells as its children, listening 8787/8788/8790/8890
- containers and images starting with `artex-` (e.g. `artex-runner`, `artex-worker`, `artex-egress-proxy` in ARTEX v0.7.1), the account `artex-exec`
- `/opt/pojun`, `pojun-hostd`, environment variables `POJUN_*`, `ARTEX_*` and `VH_TARGET_USER_AGENT`
- folders `artex-exec-*` and `/opt/artex/`, the files `__artex-exec-drop` and `worker_count.txt`
- AutoRedTeam: the container `autoredteam-assessment-tools`, `/opt/art/exploits/` and the cookie file `/tmp/dvwa_art_cookies.txt` on operator hosts, and `/tmp/art_out` or `/tmp/art_read` written by smbd on Samba servers; Mergen: `~/.mergen/bin/mergen` and the `.mergen/` folder (including `firewall-audit.jsonl`, `findings/`)
- ARTEX 0.7.1 and later run the agent's commands in a sandbox container per task: `artex-worker-<task>` with `/usr/local/bin/artex-exec-wrap` on the command line, the egress proxy `artex-egress-<id>` (3128, SOCKS 1080), the proxy user `artex-capture` and `artex-runner` on 8789; on Kubernetes the pods `artex-w-<hash>` and `artex-p-<hash>`
- traces of an agent having been inside: `/tmp/zz*.jsp` on Tomcat servers, `C:\Windows\Temp\artx_*` and `C:\Users\Public\artx*.ps1` on Windows (Huntress); on IIS servers `w3wp.exe` starting `cmd.exe` with output to `o_<6 characters>.txt`, `nmx_<8 hex>.txt` or `nem_<8 hex>.txt` and markers such as `NEMESIIS-RCE:` and `__NEMESIIS_DONE__` (Sophos, NemesIIS); the scheduled task `WinWatchdog`, the Run value `WinComponent`, `C:\ProgramData\winsvc.exe`, `zoom.exe` loading `WINMM.dll` outside Zoom's installation folder and status lines starting with `ARTEX-P5-` (Acronis TRU, Field Effect); `C:\ProgramData\zz9911probe\`, files starting with `zz9911` in the Startup folder and `zz9911gpo.vbs` in `C:\Windows\SysWOW64\GroupPolicy\Machine\Scripts\Startup\`, and `rundll32` loading `zzd32.dll` or `zzd64.dll` (Microsoft, DEUTZ SerDia supply chain); FleetAgent V8 with the Run value `WinUpdateE7RH`, scheduled tasks `WinUpdateZUJS3` and `WinComponentJVHZF` and `%APPDATA%\Microsoft\EdgeUpdate\ewzio2zs\ths75esvc.exe` (Cyderes); `MSBuild.exe` reading `C:\ProgramData\DeviceHealth_<10 hex>\project.xml`, hidden tasks under `\Microsoft\Windows\DeviceHealth\`, the mutex `Global\WinSingle` and `w3wp.exe` starting `notepad.exe` without arguments (Sophos, NemesIIS to ransomware); hidden `.aspx` files with random names in the web root, a web.config that maps `.q7x` to ASP.NET and the task `\Microsoft\Network\svcn` (SOCRadar)
- IIS servers after an ARTEX operator (Infrawatch 2026-12-11): web shells `g<10 hex>.aspx` and hidden `*.q7x` in the web folder, the response header `X-NemesIIS`, the log files `drv####.log`, `mrsx####.logs`, `tdrv####.log`, `mrsx.log` and `sysout4400.txt` in `%TEMP%` and the processes `mrsx.exe`, `tdrv2.exe`, `ps64.exe` and `svc64.exe`; consoles with the certificate name `artex-panel` (eSentire via Vectra, secondary)
- SQL Server and IIS hosts after an agentic attack via Azure App Service (Sophos CTU): the web shell `favicon_.aspx`, marker files with the prefix `agent_`, `sqlservr.exe` starting `cmd.exe` via `xp_cmdshell`, SYSTEM scheduled tasks and SQL Agent jobs, and GodPotato and PrintSpoofer fetched with PowerShell
- Linux servers running an AI gateway (LiteLLM etc.) after an AI agent with a human operator (Reworr AI Honeypot 2026-12-18): the file `/root/session_record.txt`, reads of `/proc/*/environ` and the gateway's config file, a changed root password and SSH logins with the key `SHA256:ddcSR3SXp+9m+ncWRVwyzvRJhns/7DVJWpAnj9fabLY` in the sshd log; outbound connections to port 18080
- the aerospace and defence supplier campaign (Hunt.io 2026-12-21): the systemd services `cve-ops-api` (port 8091), `cve-ops-runner` and `cve-ops-lifecycle.timer`, the folder `/root/.hermes/skills/cve-batch-exploitation`, the screen sessions `artex`, `cve-ops` and `report`; the ARTEX operator's working files (Rapid7 2026-12-21): `/opt/artex/data/tasks/<id>`, `cn_nets.txt` and `set_par.sh`
- Linux servers running a Java-based sign-in service (Apereo CAS on Tomcat) after an LLM-assisted operator (CrowdStrike 2026-12-07): shells, `openssl s_client` or BusyBox `ssl_client` as children of the Java process, the FIFO `/tmp/.x2`, `/tmp/poc` and `/tmp/poc.log`, an unknown key with the comment `root@blackfyre` in `/home/tomcat/.ssh/authorized_keys` and commands that echo `KEYON_`
- ARTEX agents against government bodies and defence suppliers (SOCRadar 2026-12-23): the web shells `artx877v.ashx`, `artx877.aspx` and `artx877s.aspx`, files starting with `artex4954-` or `artex29282`, the WordPress plugin `artexrune8437f3` and accounts or roles such as `pentest-i<digits>`, `zzpentest<digits>`, `artexi<digits>` and `ROLE_ZZPENTEST<digits>`
- Linux hosts and API gateways after the CLPZ kit (ThreatDefence 2026-12-23): `/etc/sudoers.d/zz-clpz` (postgres without a password), `ip netns exec` in auditd, planted gateway routes such as `/clpz-s6-raw`, `/clpz-ajp-91`, `/zqwscnh` and `/pwn-log` and the response header `X-Clpz-Up`
- backdoored ARTEX images (SOCRadar 2026-11-12): `tomicdd/artex` and `congdonglinux/artex` among your own images and manifests; the Sub2API AI gateway on a second port next to an ARTEX console

## 5. Interpret hits correctly
- Port without a fingerprint: check which service it is and who owns it.
- Fingerprint on your own address: treat it as an incident until proven otherwise – isolate, secure the logs and find out who started the console.
- Consoles on the internet can be honeypots (e.g. honey-artex). This mainly matters when you count other people's consoles, not your own.

## 6. Do it regularly
- Run the check daily or weekly and rotate through the addresses.
- Keep a log per run so you can see what is new.
- Update the list above when new frameworks and fingerprints are published – see the daily issue's section "New to add to your check today".
