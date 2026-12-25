---
title: "Guide : dix alertes qui couvrent l'essentiel"
layout: intl
lang: fr
original: guider/tio-larm.md
---
# Guide : dix alertes qui couvrent l'essentiel

[← Guides de mise en œuvre]({{ '/fr/guides/' | relative_url }}) · Dernière mise à jour : 2026-12-26

## Objectif et prérequis

Dix alertes portant sur des enchaînements et des comportements détectent la plupart des attaques du [registre des risques]({{ '/fr/registre-des-risques.html' | relative_url }}) à partir de journaux dont la plupart des organisations disposent déjà. La surveillance et les alertes (ISO 27002 A.8.16) couvrent 70 % de la valeur de risque totale du registre, plus que toute autre mesure. Le guide privilégie quelques alertes très précises plutôt que de tout collecter.

Les alertes reposent sur ce que font réellement les attaques du registre : pulvérisation de mots de passe, Kerberoasting et énumération d'Active Directory, serveurs web qui se mettent à exécuter des commandes, logiciels de sécurité désactivés, nouveaux identifiants sur des applications et extractions massives de données. Les frameworks agentiques (R19) font la même chose, mais plus vite et parfois sous les seuils de volume. C'est pourquoi plusieurs règles alertent sur des combinaisons plutôt que sur des nombres.

**Ce qu'il faut :**

- Microsoft Sentinel ou la chasse avancée de Microsoft Defender XDR. Les requêtes sont écrites en KQL ; les principes peuvent être transposés à d'autres SIEM.
- Les journaux de sécurité des contrôleurs de domaine et des serveurs, les journaux de connexion et d'audit d'Entra ID, et un EDR sur les postes et les serveurs, comme décrit dans la partie 1.
- Une astreinte capable d'agir sur les alertes de gravité élevée en moins d'une heure, y compris en dehors des heures de bureau.

Les seuils des alertes 1 à 4 proviennent d'Unit 42. Les autres seuils sont des valeurs de départ proposées, à ajuster après deux semaines.

## Partie 1 : Journalisation de base

Les alertes ne fonctionnent que si les bons événements sont journalisés et conservés assez longtemps. Une attaque agentique peut prendre un domaine en moins de trois heures, mais les rafales peuvent aussi être espacées de plusieurs jours. Vérifiez le tableau avant de créer les alertes.

| Source de journaux | Ce qui doit être activé | Conservation | Alertes |
| --- | --- | --- | --- |
| Contrôleurs de domaine | Audit avancé : ouverture de session (4624, 4625), ouverture de session spéciale (4672), tickets de service Kerberos (4769), gestion des comptes (4720) | Au moins 90 jours | 1, 2, 3, 6 |
| Serveurs de fichiers et serveurs | Partage de fichiers et partage de fichiers détaillé (5140, 5145), tâches planifiées (4698), services installés (4697) | Au moins 90 jours | 4, 6 |
| PowerShell | Journalisation des blocs de script (4104) et des modules (4103) | Au moins 90 jours | 5, 6 |
| Entra ID | Journaux de connexion et d'audit vers un SIEM ou un stockage ; sans export, ils ne sont conservés que 30 jours | Au moins 90 jours | 8, 9 |
| Microsoft 365 | Journal d'audit de Purview activé | Au moins 90 jours | 10 |
| EDR | Postes et tous les serveurs, y compris les serveurs Linux et les contrôleurs de domaine, avec la protection contre les falsifications activée | Au moins 30 jours dans l'EDR, plus dans le SIEM | 5, 6, 7 |
| Équipements réseau et équipements de bordure | Journaux vers un stockage central | Au moins 12 mois | Appui aux enquêtes |

Les journaux de sécurité nécessaires pour détecter l'espionnage doivent être conservés au moins 12 mois. Les acteurs étatiques sont détectés en médiane au bout d'environ quatre mois (R07).

**Contrôle rapide :** exécutez la requête ci-dessous. Un type d'événement absent, ou provenant seulement de quelques serveurs, signifie que la journalisation doit être corrigée avant que les alertes puissent s'y fier.

```kusto
SecurityEvent
| where TimeGenerated > ago(1d)
| where EventID in (4624, 4625, 4672, 4769, 5140, 5145, 4698, 4697)
| summarize Evenements = count(), Ordinateurs = dcount(Computer) by EventID
| order by EventID asc
```

## Partie 2 : Les dix alertes

Les alertes couvrent les trois étapes que traversent presque toutes les attaques du registre : entrer et prendre des comptes (1, 5, 8, 9), se déplacer et s'implanter (2, 3, 4, 6, 7) et exfiltrer des données (10). Une attaque qui échappe à une alerte doit être arrêtée par la suivante.

| N° | Alerte | Condition (valeur de départ) | Gravité | Risques |
| --- | --- | --- | --- | --- |
| 1 | Pulvérisation de mots de passe | Échecs d'ouverture de session réseau contre plus de 10 comptes depuis la même adresse en une heure, ou plus de 100 en 24 heures | Moyenne | R02, R19, R01 |
| 2 | Kerberoasting | Tickets Kerberos en RC4 pour au moins 4 comptes de service depuis la même source en 12 heures | Élevée | R19, R01 |
| 3 | Pass-the-hash | Ouverture de session réseau NTLM avec privilèges (4624 suivi de 4672 en une minute) depuis un ordinateur qui n'est pas un poste d'administration | Élevée | R19, R01 |
| 4 | Balayage SMB et énumération AD | Une source se connecte aux partages de fichiers de plus de 30 serveurs en 5 minutes, ou interroge srvsvc, lsarpc et samr en moins d'une minute | Élevée | R19, R01, R07 |
| 5 | Serveur web qui exécute des commandes | Un processus de serveur web ou de base de données lance une invite de commandes, PowerShell, un shell ou un compilateur | Élevée | R04, R19, R01 |
| 6 | Plusieurs nouveaux mécanismes de persistance | Au moins deux moyens différents de redémarrage sur le même hôte en 10 minutes | Élevée | R19, R01, R04 |
| 7 | Logiciel de sécurité altéré | Ajout d'exclusions au logiciel de sécurité, désactivation de la protection en temps réel ou chargement d'un pilote vulnérable connu | Élevée | R01, R04, R10 |
| 8 | Nouveau secret sur une application | Ajout d'un nouveau secret ou certificat à une application ou un principal de service ; gravité élevée si le même acteur le fait sur plusieurs applications en une heure | Moyenne/Élevée | R09, R19, R14 |
| 9 | Rôle privilégié ou nouvelle méthode de connexion | Nouveau rôle d'administrateur, ou nouvelle méthode MFA ou passe d'accès temporaire sur un compte doté d'un rôle d'administrateur | Élevée | R02, R09, R19, R12 |
| 10 | Extraction massive de données | Un utilisateur télécharge ou synchronise plus de 500 fichiers en une heure, ou une application ou un compte lit un nombre inhabituel d'enregistrements dans une base de production | Moyenne | R01, R19, R12, R13 |

L'alerte 9 recoupe les alertes du [guide sur les droits délégués des partenaires et les passes d'accès temporaires]({{ '/fr/guides/privileges-partenaires-et-tap.html' | relative_url }}). Si vous les avez déjà mises en place, il suffit de vérifier que les attributions de rôles sont incluses.

## Partie 3 : Requêtes pour les alertes 1 à 5

Les requêtes sont écrites pour Microsoft Sentinel (tables SecurityEvent et SigninLogs) et la chasse avancée de Defender XDR (DeviceProcessEvents). Testez chaque requête sur les 14 derniers jours avant d'en faire une règle d'alerte. Si elle renvoie beaucoup de résultats, placez les sources connues dans une liste d'exclusion plutôt que de relever le seuil.

### Alerte 1 : Pulvérisation de mots de passe

```kusto
// Active Directory : pulvérisation rapide (remplacez 1h par 1d et 10 par 100 pour la version lente)
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 4625 and LogonType == 3
| summarize Comptes = dcount(TargetAccount), Tentatives = count() by IpAddress
| where Comptes > 10
```

```kusto
// Entra ID : mauvais mot de passe contre de nombreux comptes depuis la même adresse
SigninLogs
| where TimeGenerated > ago(1h)
| where ResultType == "50126"
| summarize Comptes = dcount(UserPrincipalName), Tentatives = count() by IPAddress
| where Comptes > 10
```

### Alerte 2 : Kerberoasting

```kusto
SecurityEvent
| where TimeGenerated > ago(12h)
| where EventID == 4769 and TicketEncryptionType == "0x17"
| where ServiceName !endswith "$" and ServiceName != "krbtgt"
| summarize ComptesService = dcount(ServiceName), Liste = make_set(ServiceName, 20) by IpAddress, TargetAccount
| where ComptesService >= 4
```

### Alerte 3 : Pass-the-hash

```kusto
let postesAdmin = dynamic(["PAW01", "PAW02"]); // vos postes d'administration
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
| where WorkstationName !in~ (postesAdmin)
| project T1, Computer, TargetAccount, IpAddress, WorkstationName
```

### Alerte 4 : Balayage SMB et énumération AD

```kusto
// Balayage : une source contre les partages de nombreux serveurs
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 5140
| summarize Serveurs = dcount(Computer) by IpAddress, bin(TimeGenerated, 5m)
| where Serveurs > 30
```

```kusto
// Énumération : srvsvc, lsarpc et samr en moins d'une minute (typique de BloodHound)
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 5145 and RelativeTargetName in ("srvsvc", "lsarpc", "samr")
| summarize Canaux = dcount(RelativeTargetName), Debut = min(TimeGenerated), Fin = max(TimeGenerated)
    by IpAddress, Computer
| where Canaux == 3 and Fin - Debut < 1m
```

### Alerte 5 : Serveur web qui exécute des commandes

```kusto
DeviceProcessEvents
| where Timestamp > ago(1h)
| where InitiatingProcessFileName in~ ("w3wp.exe", "httpd", "nginx", "php-fpm", "tomcat9.exe",
    "sqlservr.exe", "postgres", "mysqld")
| where FileName in~ ("cmd.exe", "powershell.exe", "pwsh.exe", "sh", "bash", "dash",
    "csc.exe", "certutil.exe", "curl", "wget")
| project Timestamp, DeviceName, InitiatingProcessFileName, FileName, ProcessCommandLine, AccountName
```

Ajoutez d'autres processus de serveur web si vous exécutez par exemple des applications Java ou Node, mais commencez par une liste bien délimitée. Chaque résultat doit faire l'objet d'une enquête : un serveur web ne devrait presque jamais lancer une invite de commandes.

## Partie 4 : Requêtes pour les alertes 6 à 10

Les alertes 6 et 7 combinent des journaux Windows et des données EDR et nécessitent que les données de Defender XDR soient envoyées vers Sentinel. Les noms d'ordinateurs peuvent différer selon la source (nom court ou nom de domaine complet) ; normalisez-les si les résultats ne se regroupent pas.

### Alerte 6 : Plusieurs nouveaux mécanismes de persistance

```kusto
let start = ago(1h);
union
  (SecurityEvent | where TimeGenerated > start and EventID == 4698
     | project TimeGenerated, Hote = tolower(Computer), Type = "Tâche planifiée"),
  (SecurityEvent | where TimeGenerated > start and EventID == 4697
     | project TimeGenerated, Hote = tolower(Computer), Type = "Nouveau service"),
  (SecurityEvent | where TimeGenerated > start and EventID == 4720
     | project TimeGenerated, Hote = tolower(Computer), Type = "Nouveau compte"),
  (DeviceRegistryEvents | where TimeGenerated > start and ActionType == "RegistryValueSet"
     and RegistryKey has @"\CurrentVersion\Run"
     | project TimeGenerated, Hote = tolower(DeviceName), Type = "Démarrage automatique dans le registre"),
  (DeviceFileEvents | where TimeGenerated > start
     and (FolderPath endswith "authorized_keys" or FolderPath has_any ("/etc/cron", "/var/spool/cron"))
     | project TimeGenerated, Hote = tolower(DeviceName), Type = "Clé SSH ou cron")
| summarize Types = dcount(Type), Liste = make_set(Type) by Hote, bin(TimeGenerated, 10m)
| where Types >= 2
```

L'alerte suppose que l'audit de la gestion des comptes (4720) est également activé. Les installations et les mises à jour peuvent générer des résultats ; excluez les outils de déploiement connus par processus, et non par ordinateur.

### Alerte 7 : Logiciel de sécurité altéré

```kusto
let start = ago(1h);
union
  (DeviceRegistryEvents | where Timestamp > start and ActionType == "RegistryValueSet"
     and RegistryKey has @"\Windows Defender\Exclusions"
     | project Timestamp, DeviceName, Type = "Exclusion dans le registre", Detail = RegistryValueName),
  (DeviceProcessEvents | where Timestamp > start
     and ProcessCommandLine has_any ("Add-MpPreference", "Set-MpPreference")
     and ProcessCommandLine has_any ("ExclusionPath", "ExclusionProcess", "DisableRealtimeMonitoring")
     | project Timestamp, DeviceName, Type = "Exclusion via PowerShell", Detail = ProcessCommandLine),
  (DeviceEvents | where Timestamp > start and ActionType startswith "AsrVulnerableSignedDriver"
     | project Timestamp, DeviceName, Type = "Pilote vulnérable", Detail = FileName)
```

Activez la règle ASR qui bloque les pilotes signés vulnérables, ainsi que la protection contre les falsifications de Defender. La plupart des tentatives de désactivation de la protection seront alors bloquées et deviendront visibles en même temps.

### Alerte 8 : Nouveau secret sur une application

```kusto
AuditLogs
| where TimeGenerated > ago(1h)
| where OperationName == "Add service principal credentials"
    or OperationName has "Certificates and secrets"
| extend Acteur = coalesce(tostring(InitiatedBy.user.userPrincipalName),
                           tostring(InitiatedBy.app.displayName)),
         Appli = tostring(TargetResources[0].displayName)
| summarize Applis = dcount(Appli), Liste = make_set(Appli, 20) by Acteur
| extend Gravite = iff(Applis > 1, "Élevée", "Moyenne")
```

### Alerte 9 : Rôle privilégié ou nouvelle méthode de connexion

Placez vos comptes administrateurs dans une liste de surveillance Sentinel nommée Adminkonton avec la colonne UPN.

```kusto
let admins = _GetWatchlist("Adminkonton") | project UPN = tolower(tostring(UPN));
AuditLogs
| where TimeGenerated > ago(1h)
| where OperationName in ("Add member to role", "Add eligible member to role",
    "Add member to role completed (PIM activation)", "Admin registered security info",
    "User registered security info")
| extend Acteur = coalesce(tostring(InitiatedBy.user.userPrincipalName),
                           tostring(InitiatedBy.app.displayName)),
         Cible = tolower(tostring(TargetResources[0].userPrincipalName))
| where OperationName has "role" or Cible in (admins)
| project TimeGenerated, OperationName, Acteur, Cible, ResultReason
```

### Alerte 10 : Extraction massive de données

```kusto
OfficeActivity
| where TimeGenerated > ago(1h)
| where Operation in ("FileDownloaded", "FileSyncDownloadedFull")
| summarize Fichiers = count(), Sites = make_set(Site_Url, 10) by UserId
| where Fichiers > 500
```

Il n'existe pas de requête commune pour les bases de données de production. Activez l'audit propre à la base et alertez lorsqu'un compte ou une application lit nettement plus d'enregistrements que d'habitude ou lance un export. Dans un cas décrit par Microsoft, environ 19 millions d'enregistrements ont été exfiltrés en neuf minutes : l'alerte doit donc arriver en quelques minutes, et non lors d'un examen quotidien.

## Partie 5 : Traiter les alertes

Une alerte n'est utile que si quelqu'un agit à temps. Décidez de la réponse avant d'activer les alertes, afin que l'astreinte n'ait pas à demander l'autorisation au milieu de la nuit.

### Qui est propriétaire de la capacité ?

Les alertes ne sont pas un réglage technique mais une capacité dont quelqu'un doit être propriétaire. Une alerte à 3 heures du matin n'est utile que si quelqu'un la voit, a le droit d'agir et sait ce qui s'applique. Lorsque la responsabilité est partagée entre l'informatique, la sécurité et un prestataire externe, le risque est grand que personne ne soit responsable de l'ensemble. Selon la loi suédoise sur la cybersécurité, c'est la direction qui est responsable de la gestion des risques.

Cinq questions que la direction devrait poser :

1. Qui est responsable du bon fonctionnement des alertes et de leur traitement, 24 heures sur 24, y compris le week-end et pendant les congés ?
2. Avons-nous décidé à l'avance ce que l'astreinte peut faire sans demander, par exemple bloquer un compte, isoler un serveur ou arrêter un service ?
3. À quelle vitesse agissons-nous aujourd'hui sur une alerte grave, et quand l'avons-nous testé pour la dernière fois ?
4. Si un prestataire surveille pour nous : que dit le contrat sur les délais de réponse, sur ce que le prestataire peut faire et sur ce qui nous est remonté ?
5. Conservons-nous les journaux assez longtemps pour enquêter sur une intrusion découverte seulement au bout de plusieurs mois ?

### La procédure

1. **Escalader immédiatement les rafales d'alertes.** Trois alertes différentes ou plus sur le même compte ou hôte en une heure doivent être traitées comme une possible attaque d'agent, avec la gravité maximale. Les agents essaient de nombreuses voies en parallèle et déclenchent donc beaucoup d'alertes en peu de temps.
2. **Approuver le confinement à l'avance.** Décidez à l'avance que l'astreinte peut bloquer un compte, isoler un hôte dans l'EDR et bloquer une adresse sans demander. Lorsqu'un compte est bloqué, ses sessions et ses jetons doivent être révoqués en même temps, et l'évaluation continue de l'accès doit être activée. Sinon, les jetons cloud peuvent rester valides 60 à 90 minutes.
3. **Répondre en moins d'une heure.** Les alertes de gravité élevée doivent recevoir une première action en moins d'une heure, y compris la nuit et le week-end.
4. **Commencer en mode test.** Laissez chaque règle tourner deux semaines sans créer d'incidents. Notez les faux positifs, ajoutez des exclusions par source ou par processus, puis activez les incidents.
5. **Tester le fonctionnement des alertes.** Déclenchez chaque alerte sur un ordinateur ou un compte de test : une exclusion dans le logiciel de sécurité, une tâche planifiée et un démarrage automatique simultanés, un secret de test sur une application de test, quelques échecs de connexion contre plusieurs comptes de test. Recommencez après toute modification importante de la journalisation.
6. **Faire un point trimestriel.** Vérifiez que les sources de journaux fournissent toujours des données (le contrôle rapide de la partie 1), quelles alertes se sont déclenchées et si une attaque observée ailleurs justifie une nouvelle alerte.

**Rafales d'alertes dans Sentinel :**

```kusto
SecurityAlert
| where TimeGenerated > ago(1h)
| where isnotempty(CompromisedEntity)
| summarize Alertes = dcount(AlertName), Liste = make_set(AlertName, 20) by CompromisedEntity
| where Alertes >= 3
```

Si vous utilisez des services d'IA dans le cloud : ajoutez une onzième alerte sur les fortes hausses de coûts. Les clés d'IA volées et les attaquants qui font tourner leurs propres agents à vos frais apparaissent souvent d'abord sur la facture.

## Liste de contrôle

- [ ] Les sources de journaux de la partie 1 fournissent des données depuis tous les contrôleurs de domaine et serveurs (le contrôle rapide montre tous les types d'événements)
- [ ] Journaux d'identité et d'annuaire conservés au moins 90 jours, journaux de sécurité au moins 12 mois
- [ ] EDR avec protection contre les falsifications sur tous les serveurs, y compris les serveurs Linux et les contrôleurs de domaine
- [ ] Alertes 1 à 4 (identité et Active Directory) en production
- [ ] Alertes 5 à 7 (serveurs et postes) en production
- [ ] Alertes 8 à 10 (cloud et données) en production
- [ ] Audit activé dans les bases de production contenant des données clients
- [ ] Règle sur les rafales d'alertes en production
- [ ] Confinement approuvé à l'avance et documenté, avec révocation des jetons lors du blocage d'un compte
- [ ] Astreinte qui répond en moins d'une heure aux alertes de gravité élevée
- [ ] Chaque alerte testée sur un ordinateur ou un compte de test
- [ ] Point trimestriel planifié

## Sources

- [Registre des risques – Paysage des cybermenaces 2026/2027]({{ '/fr/registre-des-risques.html' | relative_url }}), version 6.13 – top 10 des mesures et risques R01, R04, R07, R09, R10, R12, R13, R14, R19
- [Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) – Unit 42, 2026-12-21 : seuils des alertes 1 à 4, 90 jours de journaux et jetons qui restent valides après le blocage d'un compte
- [Behind the prompts: What agentic attackers' own conversations reveal](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/) – Microsoft, 2026-12-23 : exportation massive depuis une base de production (alerte 10)

Les informations d'Unit 42 et de Microsoft proviennent de la synthèse d'AOF-Tracker du 2026-12-25. Les noms de tables, de champs et d'opérations des requêtes KQL s'appuient sur les schémas de journaux de Sentinel et de Defender XDR et n'ont pas été testés sur un espace de travail.
