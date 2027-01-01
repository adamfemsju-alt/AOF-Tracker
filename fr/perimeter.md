---
title: Contrôlez votre propre périmètre
layout: intl
lang: fr
original: perimeter-tips.md
---
# Contrôlez votre propre périmètre

Des instances de test oubliées et des consoles d'attaquants sur des serveurs compromis apparaissent souvent dans les moteurs de recherche publics avant que quiconque ne les remarque en interne. Voici une liste de contrôle pour repérer des consoles de frameworks offensifs agentiques (ARTEX et ses forks, Cairn, PentAGI, HexStrike, CyberStrikeAI, Hermes Agent, etc.) sur des adresses dont vous êtes responsable.

Dernière mise à jour : 2027-01-01 (traduction de la liste de contrôle suédoise, qui fait foi)

## 1. Inventorier ce qu'il faut contrôler
- Vos propres plages d'adresses IP publiques et adresses individuelles.
- Les adresses publiques dans le cloud (Azure, AWS, GCP) – elles changent plus souvent que vos propres plages.
- Domaines et sous-domaines, y compris anciens et « temporaires ».
- Vos propres organisations GitHub et registres de conteneurs (Docker Hub, GHCR, Azure Container Registry, Harbor, etc.).

## 2. Se limiter aux recherches passives
- **Shodan InternetDB** (gratuit, une adresse à la fois) : fournit les ports ouverts, noms d'hôte, CPE et étiquettes – ni titres de page ni certificats. Débit limité ; interrogez les adresses à un rythme modéré.
- **Censys, Shodan ou ONYPHE avec un compte** : fournissent aussi titres de page, certificats, hachages de favicon et logiciels. Les recherches coûtent souvent des crédits – faites tourner les adresses sur plusieurs jours.
- Guide pas à pas pour Censys : [Contrôle du périmètre avec Censys]({{ '/fr/perimeter/censys.html' | relative_url }}).
- Particuliers : une version plus courte est disponible dans [Contrôlez votre réseau domestique]({{ '/fr/perimeter/domicile.html' | relative_url }}).
- Ne balayez jamais vous-même des adresses dont vous n'êtes pas responsable.

## 3. Comparer avec les empreintes des frameworks

**Ports par défaut**

| Port | Framework |
|---|---|
| 8787, 8788 (proxy) | ARTEX et ses forks (AntiFox, ScopeWeaver, Pojun/Qisha, RedDragon, VulnHunter, etc.), LuaN1aoAgent |
| 8790, 8890 | Lié à ARTEX (Sub2API sur des serveurs ARTEX, images piégées) |
| 8799 | artex-droid (passerelle de modèle) |
| 8000 | Cairn |
| 8443, 8666, 8765 | PentAGI |
| 8888 | HexStrike (MCP sans authentification) ; la passerelle LLM « Azure AI Key Proxy » sur des serveurs ARTEX ; l'API shell d'Echidna sans authentification (`POST /terminals/<n>/shell`, notifications sur 8889) |
| 9999 | Répertoire ouvert et écouteurs AdaptixC2 sur des serveurs ARTEX (Sophos) |
| 8080 | CyberStrikeAI, Strix, DesRedTeam, Echidna (console web) |
| 5080, 50080 | Agent Zero |
| 9137 | Xalgorix |
| 3333 | T3MP3ST |
| 9119, 8878 | Hermes Agent |
| 8090 | RedAmon (API) |

Un port ouvert sans empreinte est un point à vérifier – pas une découverte. 8080, 8443 et 8888 sont courants pour des services tout à fait ordinaires.

**Titres et texte de page**
- `自主渗透测试控制台` (ARTEX et AntiFox), « ScopeWeaver », « PentAGI », « RedAmon », « Xalgorix », « CyberStrike », « Agent Zero », « 鸾鸟渗透智能体 », « T3MP3ST », « REDCELL », « 月落 », « FORANG », « RedWolf » et « Wartex » (ARTEX renommés – vérifiez la favicon), ainsi que `echidna-web` (Echidna).
- Texte de page qui survit à un changement de nom : la description de page ARTEX `LLM 驱动的自主渗透测试系统控制台` (conservée dans les consoles renommées), l'animation CSS de la page Cairn `reasonBeaconPulse` et les scripts `/static/vendor/cytoscape-elk.js` et `alpine.min.js` servis par uvicorn, ainsi que la version de Cairn intitulée `衍迹`.
- Évitez les mots génériques comme « Login » ou « Dashboard ».

**Hachage de favicon (mmh3)**
- ARTEX `-576220750` (aussi `/icon.png` `81682008` et `/logo.png` `-408041191` dans les versions depuis le 2026-11-22, `-1898746557` dans les plus anciennes), AntiFox `-1356779733`, PentAGI `-1596753120`, Cairn `762324858`, CyberStrikeAI `-1349384020`, RedAmon `964522141`, Xalgorix `248472114`.

**Certificats**
- Émetteur « PentAGI CA », `O=PentAGI self-hosted`, `O=CodeScan-Artex self-hosted`, `CN=Cairn auto-generated TLS certificate`, certificats ARTEX pour `artex.local`, `CN=dc-https-443` (AdaptixC2 sur un serveur ARTEX), `CN=oob` auto-signé sans SAN et valable 2 à 5 jours (écouteurs de rappel dans une campagne Cairn).
- Certificats TLS auto-signés reliant des clusters de consoles ARTEX, SHA-256 `90532571ef9178c9875ccc4e2048be90f5cfe47c90e6fe025516f7ec019ae48e`, `b90f115d0335385bd9a361822e67b94a640897c9a25f8858744270cd32e61358`, `ddf1b548eea2eb9219396d870aa954e18c85610f9eadf780b0d59e6b6bbeb76f`, et l'empreinte de build `d284c4c4797bf94e` dans le champ de version ou de build des données de scanner (SOCRadar). Le certificat `c49bd35ec9dc0eeadfda744b3eb294743d5d243554cda63d365c203f69e04b4c` sur des hôtes qui faisaient tourner CyberStrikeAI, ARTEX et PentAGI côte à côte (Elastic 2026-12-28) ; les certificats par défaut `CN=CyberStrikeAI` et `CN=PentAGI CA` se trouvent sur des centaines d'hôtes et ne suffisent pas à eux seuls.

**Consoles derrière une authentification Basic**
- Un realm commençant par « ARTEX » (p. ex. « ARTEX Gateway », « ARTEX Console »), « Cairn » ou « CyberStrikeAI », ou l'en-tête de réponse `X-Artex-Auth`. Les recherches par titre et favicon ne voient pas ces consoles. « Artex » est aussi un nom d'entreprise : les correspondances de realm sont probables, pas certaines.

**Requêtes de recherche prêtes à l'emploi**
- ThreatDefence `exposure/shodan-queries.csv` (github.com/ThreatDefence/agentic-attack-detections).
- GitGuardian « Beyond ARTEX: 45 Agentic Attack Frameworks » (requêtes Shodan par framework).
- ThreatDefence `exposure/nuclei/` : un modèle nuclei par console (ARTEX, Cairn, CyberStrikeAI, PentAGI, Pentest Swarm AI, HexStrike, Hermes Agent, Agent Zero) pour vos propres noms d'hôte, ports inhabituels et réseaux internes que les moteurs de recherche ne voient pas. Ne les exécutez que contre des adresses dont vous êtes responsable.

## 4. Contrôler aussi les hôtes
Certains forks masquent entièrement le titre et la favicon avant la connexion (p. ex. Qisha), et les nouvelles versions changent de nom (VulnHunter). Cherchez donc aussi sur vos propres hôtes Linux et Docker :
- le processus `/app/artex`, des shells lancés par lui, l'écoute sur 8787/8788/8790/8890
- des conteneurs et images commençant par `artex-` (p. ex. `artex-runner`, `artex-worker`, `artex-egress-proxy` dans ARTEX v0.7.1), le compte `artex-exec`
- `/opt/pojun`, `pojun-hostd`, les variables d'environnement `POJUN_*`, `ARTEX_*` et `VH_TARGET_USER_AGENT`
- des dossiers `artex-exec-*` et `/opt/artex/`, les fichiers `__artex-exec-drop` et `worker_count.txt`
- AutoRedTeam : le conteneur `autoredteam-assessment-tools`, `/opt/art/exploits/` et le fichier de cookies `/tmp/dvwa_art_cookies.txt` sur les hôtes de l'opérateur, et `/tmp/art_out` ou `/tmp/art_read` écrits par smbd sur les serveurs Samba ; Mergen : `~/.mergen/bin/mergen` et le dossier `.mergen/` (notamment `firewall-audit.jsonl`, `findings/`)
- ARTEX 0.7.1 et versions ultérieures exécutent les commandes de l'agent dans un conteneur bac à sable par tâche : `artex-worker-<tâche>` avec `/usr/local/bin/artex-exec-wrap` dans la ligne de commande, le proxy de sortie `artex-egress-<id>` (3128, SOCKS 1080), l'utilisateur de proxy `artex-capture` et `artex-runner` sur 8789 ; sur Kubernetes, les pods `artex-w-<hash>` et `artex-p-<hash>`
- des traces du passage d'un agent : `/tmp/zz*.jsp` sur les serveurs Tomcat, `C:\Windows\Temp\artx_*` et `C:\Users\Public\artx*.ps1` sous Windows (Huntress) ; sur les serveurs IIS, `w3wp.exe` qui lance `cmd.exe` avec une sortie vers `o_<6 caractères>.txt`, `nmx_<8 hex>.txt` ou `nem_<8 hex>.txt` et des marqueurs comme `NEMESIIS-RCE:` et `__NEMESIIS_DONE__` (Sophos, NemesIIS) ; la tâche planifiée `WinWatchdog`, la valeur Run `WinComponent`, `C:\ProgramData\winsvc.exe`, `zoom.exe` qui charge `WINMM.dll` hors du dossier d'installation de Zoom et des lignes d'état commençant par `ARTEX-P5-` (Acronis TRU, Field Effect); `C:\ProgramData\zz9911probe\`, des fichiers commençant par `zz9911` dans le dossier Démarrage et `zz9911gpo.vbs` dans `C:\Windows\SysWOW64\GroupPolicy\Machine\Scripts\Startup\`, et `rundll32` qui charge `zzd32.dll` ou `zzd64.dll` (Microsoft, chaîne d'approvisionnement DEUTZ SerDia) ; FleetAgent V8 avec la valeur Run `WinUpdateE7RH`, les tâches planifiées `WinUpdateZUJS3` et `WinComponentJVHZF` et `%APPDATA%\Microsoft\EdgeUpdate\ewzio2zs\ths75esvc.exe` (Cyderes) ; `MSBuild.exe` lisant `C:\ProgramData\DeviceHealth_<10 hex>\project.xml`, des tâches cachées sous `\Microsoft\Windows\DeviceHealth\`, le mutex `Global\WinSingle` et `w3wp.exe` lançant `notepad.exe` sans argument (Sophos, de NemesIIS au rançongiciel) ; des `.aspx` cachés aux noms aléatoires dans la racine web, un web.config qui associe `.q7x` à ASP.NET et la tâche `\Microsoft\Network\svcn` (SOCRadar)
- serveurs IIS après le passage d'un opérateur ARTEX (Infrawatch 2026-12-11) : web shells `g<10 hex>.aspx` et `*.q7x` cachés dans le dossier web, l'en-tête de réponse `X-NemesIIS`, les fichiers journaux `drv####.log`, `mrsx####.logs`, `tdrv####.log`, `mrsx.log` et `sysout4400.txt` dans `%TEMP%` et les processus `mrsx.exe`, `tdrv2.exe`, `ps64.exe` et `svc64.exe` ; consoles avec le nom de certificat `artex-panel` (eSentire via Vectra, secondaire)
- Hôtes SQL Server et IIS après une attaque agentique via Azure App Service (Sophos CTU) : le webshell `favicon_.aspx`, des fichiers marqueurs avec le préfixe `agent_`, `sqlservr.exe` qui lance `cmd.exe` via `xp_cmdshell`, des tâches planifiées SYSTEM et des jobs SQL Agent, ainsi que GodPotato et PrintSpoofer récupérés avec PowerShell
- Serveurs Linux avec une passerelle IA (LiteLLM, etc.) après un agent IA accompagné d'un opérateur humain (Reworr AI Honeypot 2026-12-18) : le fichier `/root/session_record.txt`, la lecture de `/proc/*/environ` et du fichier de configuration de la passerelle, un mot de passe root modifié et des connexions SSH avec la clé `SHA256:ddcSR3SXp+9m+ncWRVwyzvRJhns/7DVJWpAnj9fabLY` dans le journal sshd ; des connexions sortantes vers le port 18080
- la campagne contre les fournisseurs de l'aérospatiale et de la défense (Hunt.io 2026-12-21) : les services systemd `cve-ops-api` (port 8091), `cve-ops-runner` et `cve-ops-lifecycle.timer`, le dossier `/root/.hermes/skills/cve-batch-exploitation`, les sessions screen `artex`, `cve-ops` et `report` ; les fichiers de travail de l'opérateur ARTEX (Rapid7 2026-12-21) : `/opt/artex/data/tasks/<id>`, `cn_nets.txt` et `set_par.sh`
- les serveurs Linux exécutant un service d'authentification en Java (Apereo CAS sur Tomcat) après un opérateur assisté par LLM (CrowdStrike 2026-12-07) : des shells, `openssl s_client` ou BusyBox `ssl_client` lancés par le processus Java, le FIFO `/tmp/.x2`, `/tmp/poc` et `/tmp/poc.log`, une clé inconnue avec le commentaire `root@blackfyre` dans `/home/tomcat/.ssh/authorized_keys` et des commandes qui affichent `KEYON_`
- agents ARTEX contre des organismes publics et des fournisseurs de la défense (SOCRadar 2026-12-23) : les web shells `artx877v.ashx`, `artx877.aspx` et `artx877s.aspx`, les fichiers commençant par `artex4954-` ou `artex29282`, le plugin WordPress `artexrune8437f3` et des comptes ou rôles comme `pentest-i<chiffres>`, `zzpentest<chiffres>`, `artexi<chiffres>` et `ROLE_ZZPENTEST<chiffres>`
- les hôtes Linux et passerelles API après le kit CLPZ (ThreatDefence 2026-12-23) : `/etc/sudoers.d/zz-clpz` (postgres sans mot de passe), `ip netns exec` dans auditd, des routes implantées sur la passerelle comme `/clpz-s6-raw`, `/clpz-ajp-91`, `/zqwscnh` et `/pwn-log` et l'en-tête de réponse `X-Clpz-Up`
- les images ARTEX piégées (SOCRadar 2026-11-12) : `tomicdd/artex` et `congdonglinux/artex` parmi vos propres images et manifestes ; la passerelle IA Sub2API sur un second port à côté d'une console ARTEX

## 5. Bien interpréter les résultats
- Port sans empreinte : vérifiez de quel service il s'agit et à qui il appartient.
- Empreinte sur votre propre adresse : traitez-la comme un incident jusqu'à preuve du contraire – isolez, sécurisez les journaux et déterminez qui a lancé la console.
- Des consoles sur Internet peuvent être des honeypots (p. ex. honey-artex). Cela compte surtout quand vous dénombrez les consoles des autres, pas les vôtres.

## 6. Le faire régulièrement
- Effectuez le contrôle chaque jour ou chaque semaine et faites tourner les adresses.
- Tenez un journal par exécution pour voir ce qui est nouveau.
- Mettez à jour la liste ci-dessus quand de nouveaux frameworks et empreintes sont publiés – voir la rubrique « Nouveautés à ajouter à votre contrôle aujourd'hui » de l'édition du jour.
