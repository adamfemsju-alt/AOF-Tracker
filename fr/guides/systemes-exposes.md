---
title: "Guide : systèmes exposés"
layout: intl
lang: fr
original: guider/exponerade-system.md
---
# Guide : systèmes exposés

[← Guides de mise en œuvre]({{ '/fr/guides/' | relative_url }}) · Dernière mise à jour : 2026-12-29

## Objectif et prérequis

Une procédure décidée à l'avance, qui mène d'une vulnérabilité exploitée dans un système exposé sur Internet à une action en 24 heures, réduit le risque le plus élevé du [registre des risques]({{ '/fr/registre-des-risques.html' | relative_url }}). La gestion des vulnérabilités (A.8.8) couvre 44 % de la valeur de risque totale du registre. Les informations nécessaires sont gratuites ; ce qui manque le plus souvent, c'est la décision sur qui peut arrêter quoi, et dans quel délai.

<div class="tabell">

| Risque | Valeur | Ce que fait le guide |
| --- | --- | --- |
| R04 Vulnérabilités et erreurs de configuration dans les systèmes exposés | 25 | Correctifs plus rapides, procédure d'urgence et contrôle après correction |
| R01 Attaques par rançongiciel | 20 | Ferme la voie d'entrée par les VPN, pare-feu et serveurs web vulnérables |
| R09 Intrusion via un fournisseur | 16 | Protège les systèmes de tickets et limite les dégâts lorsqu'un fournisseur est touché |
| R19 Attaques autonomes pilotées par l'IA | 16 | Réduit le temps dont disposent les agents pour exploiter de nouvelles vulnérabilités |
| R06 Systèmes OT et de contrôle-commande | 15 | Retire l'OT d'Internet |
| R07 Espionnage étatique | 15 | Correctifs rapides et contrôle d'intégrité des équipements de périphérie |

</div>

L'IA a réduit le délai entre la publication d'une vulnérabilité et son exploitation. Le registre contient des exemples d'exploitation massive le lendemain de la sortie du correctif, et d'outils agentiques mis en service quelques heures après les premières attaques.

**Ce qu'il faut :** un responsable pour chaque système exposé, une décision de la direction sur la procédure d'urgence de la partie 3, et l'accès à CISA KEV, à ENISA EU KEV et à votre CERT national (CERT-SE en Suède).

## Partie 1 : Inventaire de ce qui est exposé

Un système absent de l'inventaire ne reçoit pas de correctifs. Commencez par ce qui est visible depuis Internet.

1. **Listez tout ce qui est accessible de l'extérieur :** VPN, pare-feu, serveurs de messagerie, serveurs web, vos propres serveurs SSO, accès à distance, systèmes de tickets, interfaces d'administration, API et services cloud avec des adresses publiques.
2. **Comparez avec ce que voient les autres.** Recherchez vos propres adresses dans les services de recherche publics, en suivant la [liste de contrôle du périmètre]({{ '/fr/perimeter.html' | relative_url }}). Les organisations suédoises devraient s'inscrire au service ANTS de CERT-SE. Il est gratuit et ouvert à toutes les organisations suédoises, y compris les entreprises privées.
3. **Notez le produit, la version, le responsable et le fournisseur** de chaque système. C'est ce qu'il faut pour voir rapidement si une nouvelle vulnérabilité vous concerne.
4. **Incluez la configuration du cloud :** des clés d'API exposées, des jetons SAS de longue durée et un stockage avec accès par Shared Key donnent un accès direct aux données sans aucune vulnérabilité.
5. **Mettez l'inventaire à jour chaque mois** et à chaque changement.

### Outil : contrôlez votre inventaire

Avec notre [inventaire des actifs]({{ '/tillgangar/' | relative_url }}) (en suédois uniquement), vous pouvez comparer votre inventaire à 33 types d'actifs, ou partir de zéro. Indiquez pour chaque actif s'il est accessible depuis Internet, le produit et la version, le responsable et le fournisseur. Notez les options de la procédure d'urgence de la partie 3 en commentaire.

Incluez toute la chaîne de fournisseurs, pas seulement celui avec lequel vous avez un contrat. Selon le règlement suédois [MCFFS 2026:11]({{ '/mcffs-2026-11.html' | relative_url }}) (en suédois), l'entité doit gérer le besoin que le fournisseur donne des informations sur ses sous-traitants (chapitre 4, article 2). Selon les recommandations générales, vous devriez aussi évaluer les risques provenant des sous-traitants (chapitre 4, article 1) et inclure dans l'inventaire le traitement d'informations externalisé et les coordonnées des fournisseurs (chapitre 4, article 9). Le règlement s'applique aux entités essentielles et importantes au sens de la loi suédoise sur la cybersécurité, avec des exceptions pour certains secteurs. Mais le risque existe pour tous : faites de même, même si vous n'êtes pas concernés.

Le filtre « Nås från internet » (accessible depuis Internet) montre ensuite ce qui est exposé, et l'onglet « Följ upp » (à suivre) les informations manquantes. L'outil se remplit à la main ; il n'analyse pas vos adresses. Les informations sont enregistrées uniquement dans votre navigateur : faites une sauvegarde et traitez-la comme sensible. N'y saisissez pas d'informations classifiées.

## Partie 2 : Prioriser selon le risque, pas selon le score

La directive BOD 26-04 de la CISA, de juin 2026, fonde la priorisation sur quatre questions plutôt que sur les scores CVSS. Elle est contraignante pour les agences fédérales des États-Unis, mais la CISA écrit que la méthode convient à toutes les organisations. Elle concentre les ressources sur la petite part des vulnérabilités qui est réellement dangereuse.

<div class="tabell">

| Question | Un oui signifie | Où trouver la réponse |
| --- | --- | --- |
| L'actif est-il exposé sur Internet ? | N'importe qui peut tenter de l'exploiter | Votre propre inventaire (partie 1) |
| La vulnérabilité figure-t-elle dans KEV ? | Elle est déjà exploitée | CISA KEV et ENISA EU KEV |
| L'exploitation peut-elle être automatisée ? | Elle peut être exploitée massivement par des scripts et des agents IA | Les données de vulnérabilité enrichies de la CISA (Vulnrichment) et l'éditeur |
| L'attaquant obtient-il le contrôle total ? | L'attaquant peut prendre le contrôle du système, pas seulement lire ou perturber | Les données de vulnérabilité enrichies de la CISA et l'éditeur |

</div>

**Délais.** L'arbre de décision de la CISA donne les délais ci-dessous. Ce sont des durées maximales.

<div class="tabell">

| Exposé | Dans KEV | Automatisable | Contrôle total | Contrôle partiel |
| --- | --- | --- | --- | --- |
| Oui | Oui | Oui | 3 jours et contrôle forensique | 3 jours |
| Oui | Oui | Non | 3 jours et contrôle forensique | 14 jours |
| Oui | Non | Oui | 3 jours | 14 jours |
| Oui | Non | Non | 14 jours | 60 jours |
| Non | Oui | Oui | 3 jours et contrôle forensique | 14 jours |
| Non | Oui | Non | 14 jours | 14 jours |
| Non | Non | Oui | 60 jours | 60 jours |
| Non | Non | Non | À la prochaine mise à niveau du système | À la prochaine mise à niveau du système |

</div>

**Notre recommandation pour les cas les plus graves :** pour les systèmes exposés dont une vulnérabilité figure dans KEV, isolement ou correctif virtuel en 24 heures et correctif complet en 72 heures (Unit 42). Le délai de correction est aussi long que les trois jours de la directive, mais la protection doit être en place dès les premières 24 heures. Les logiciels sans support n'ont pas de délai dans la directive ; prévoyez de les retirer ou de les isoler.

**Trois autres points de la directive :**

1. **Effectuez un contrôle forensique dans les trois jours** lorsque la vulnérabilité figure dans KEV et donne le contrôle total, sauf si le système n'est pas exposé et que l'exploitation n'est pas non plus automatisable. Un correctif ne supprime pas ce que l'attaquant a déjà installé (partie 4).
2. **Supprimez l'exposition si le temps manque pour corriger.** Selon la Cloud Security Alliance, une règle de pare-feu ou une segmentation qui supprime l'exposition sur Internet peut être considérée comme équivalente à un correctif pour le délai. Vérifiez régulièrement que la protection est toujours en place.
3. **Étiquetez les actifs exposés et confirmez-les chaque trimestre.** L'exposition évolue avec le temps, et les délais supposent que l'inventaire est exact.

Dans un projet pilote, selon la Cloud Security Alliance, environ 1 % des vulnérabilités se sont retrouvées dans le groupe à trois jours, et environ 60 % pouvaient attendre la prochaine mise à niveau prévue (information secondaire, non vérifiée).

Abonnez-vous aux listes KEV et aux avis de sécurité des éditeurs pour les produits de l'inventaire. N'attendez pas KEV si l'éditeur ou votre CERT national indique qu'une vulnérabilité est exploitée. Le système de tickets HaloPSA a été attaqué le 28 décembre 2026, moins de 24 heures après la publication d'un code d'exploitation prêt à l'emploi et avant que la vulnérabilité ne figure dans KEV. Fin décembre 2026, PaperCut NG/MF a été attaqué avant qu'il n'existe un correctif ou un numéro CVE ; les vulnérabilités étaient donc absentes des deux listes KEV. Le correctif est arrivé le 29 décembre, heure suédoise, dans les versions 26.0.8 et 25.0.15. La version 24 et les versions antérieures ne seront pas corrigées.

### Sources à surveiller pour les vulnérabilités

<div class="tabell">

| Source | Ce qu'elle apporte | Utilisation |
| --- | --- | --- |
| CISA KEV | Vulnérabilités dont l'exploitation est avérée, avec dates | Première priorité ; abonnez-vous aux mises à jour |
| ENISA EU KEV et EUVD | Vulnérabilités exploitées signalées par des CSIRT européens et des éditeurs | Complément avec une perspective européenne |
| CERT-SE | Alertes et informations sur les vulnérabilités en suédois, et le service ANTS | Situation en Suède et alertes directes sur vos adresses |
| Avis de sécurité des éditeurs (PSIRT) | Correctifs, mesures temporaires et indicateurs d'exploitation | Abonnez-vous pour chaque produit de l'inventaire |
| EPSS (FIRST) | Probabilité qu'une vulnérabilité soit exploitée dans les 30 jours | Prioriser parmi les vulnérabilités absentes de KEV |
| NVD et CVSS | Description et gravité | Données de base, insuffisantes à elles seules pour prioriser |

</div>

## Partie 3 : Procédure d'urgence en l'absence de correctif

Lorsqu'une vulnérabilité est exploitée et qu'il n'y a pas de correctif, la protection la plus rapide consiste à supprimer l'exposition. Décidez à l'avance, pour que personne n'ait à attendre une réunion.

1. **Décidez qui peut arrêter un service.** La direction donne au responsable informatique ou au responsable de la sécurité le droit d'isoler ou d'arrêter un service exposé sans autre décision, lorsqu'une vulnérabilité exploitée n'a pas de correctif.
2. **Préparez les options pour chaque système.** Pour chaque système exposé : peut-il être arrêté, placé derrière un VPN ou un accès zero trust, ou protégé par une règle de WAF ou de pare-feu ? Notez-le dans l'inventaire.
3. **Communiquez.** Un texte prêt à l'emploi pour l'organisation et les clients, indiquant qu'un service est temporairement indisponible pour des raisons de sécurité.
4. **Suivez les mesures temporaires de l'éditeur** et vérifiez en même temps si le système a déjà été exploité (partie 4).
5. **Objectif de délai :** isolement en quelques heures après avoir appris l'exploitation active.

## Partie 4 : Après le correctif

Un correctif ferme la vulnérabilité mais ne supprime pas ce que l'attaquant a déjà installé. Plusieurs cas du registre montrent que des clés et des portes dérobées subsistent après la correction.

1. **Redémarrez le service.** Recyclez le pool d'applications ou redémarrez le service web, afin que les portes dérobées présentes uniquement en mémoire disparaissent.
2. **Cherchez si le système a déjà été exploité.** Recherchez des web shells, de nouvelles tâches planifiées, de nouveaux comptes, des programmes de prise en main à distance inconnus, des exclusions dans le logiciel de sécurité et des compilations depuis des dossiers inhabituels. Les alertes 5 à 7 du [guide sur les dix alertes]({{ '/fr/guides/dix-alertes.html' | relative_url }}) sont utiles.
3. **Changez les clés et les secrets** détenus par le serveur, par exemple les clés machine des applications web, les certificats et les mots de passe des comptes de service, au moindre signe d'exploitation. S'il s'agit de votre propre serveur SSO : remplacez toutes les clés de signature et les clés Kerberos et réenregistrez les codes à usage unique des utilisateurs. Le registre contient un cas où de telles clés ont été volées et peuvent permettre une connexion sous l'identité de n'importe quel utilisateur en contournant la MFA.
4. **Si un fournisseur a été touché :** changez les mots de passe, clés et secrets que le fournisseur conserve pour vous. Vérifiez les demandes inhabituelles du fournisseur par un autre canal, par exemple un numéro de téléphone que vous avez déjà.
5. **Ne reconnectez pas un serveur isolé** avant qu'il ne soit corrigé et examiné. Des serveurs non corrigés ont été exploités à nouveau en quelques minutes.
6. **Reconstruisez** le serveur si le logiciel de sécurité a été désactivé ou si des tâches planifiées inconnues sont trouvées. On ne peut pas compter sur un nettoyage pour tout trouver.
7. **Partez du principe que l'intrusion se poursuit.** Des vulnérabilités exploitées massivement ont conduit à des rançongiciels en 24 heures environ.

## Partie 5 : Durcir et réduire la surface d'attaque

Durcir signifie désactiver tout ce qui n'est pas nécessaire et configurer le reste de façon sûre, selon une référence vérifiable. Cela réduit à la fois le nombre de vulnérabilités qui vous concernent et les dégâts lorsqu'une vulnérabilité est exploitée avant d'avoir été corrigée.

### Partir d'une référence établie

N'écrivez pas vos propres listes de durcissement à partir de zéro. Choisissez une référence par type de système, documentez les écarts et contrôlez par rapport à elle. Les dix mesures de sécurité recommandées par le NCSC suédois sont un bon point de départ pour savoir par quoi commencer.

<div class="tabell">

| Type de système | Référence de départ | Commentaire |
| --- | --- | --- |
| Équipements de périphérie (VPN, pare-feu, répartiteurs de charge) | Le guide de durcissement de l'éditeur et les recommandations communes sur les équipements de périphérie de l'ASD, de la CISA, du NCSC-UK et d'autres (février 2025) | Le guide de l'éditeur régit les paramètres ; les recommandations communes régissent la journalisation, l'administration et le cycle de vie |
| Serveurs Windows | Les références de sécurité de Microsoft (Security Compliance Toolkit) ou les CIS Benchmarks | Les références de Microsoft peuvent être importées directement comme stratégies de groupe |
| Serveurs Linux | Les CIS Benchmarks de la distribution, ou DISA STIG | Choisissez le niveau 1 comme point de départ |
| Serveurs web (IIS, Apache, nginx) | Les CIS Benchmarks du serveur web concerné | Ajoutez des paramètres TLS issus d'un modèle reconnu, par exemple TLSRef (anciennement l'outil de Mozilla) |
| Vos propres applications web et API | OWASP ASVS et OWASP API Security Top 10 | Exigences pour le développement et les achats |
| Environnements cloud | Les CIS Benchmarks pour Microsoft 365, Azure, AWS ou Google Cloud | Les recommandations de sécurité du fournisseur cloud vont souvent plus loin |

</div>

### Durcir les équipements de périphérie

Les équipements de périphérie sont cités dans trois des risques du registre (R04, R01 et R07) et sont souvent dépourvus d'EDR. Les recommandations communes de l'ASD, de la CISA, du NCSC-UK et d'autres fournissent les bases :

1. **L'interface d'administration ne doit jamais être accessible depuis Internet**, seulement depuis un réseau d'administration séparé ou des postes d'administration.
2. **Désactivez les services et fonctions inutilisés**, par exemple les portails web, les anciens protocoles VPN et l'administration à distance depuis le cloud.
3. **Exigez une MFA résistante à l'hameçonnage** pour l'administration, et pour les utilisateurs du VPN lorsque c'est possible.
4. **Envoyez les journaux vers un stockage central** et conservez-les au moins 12 mois. Des portes dérobées dans des équipements réseau sont restées en place plus d'un an.
5. **Contrôlez l'intégrité** avec les outils de l'éditeur après chaque vulnérabilité critique et après une intrusion présumée.
6. **Remplacez les équipements sans support** et choisissez des éditeurs qui publient ouvertement les vulnérabilités et ont un cycle de vie clair. En février 2026, la CISA, le FBI et le NCSC britannique ont averti que des acteurs étatiques exploitent des équipements de périphérie sans support.

### Durcir les serveurs web

1. **Racines web en lecture seule** pour empêcher le dépôt de web shells.
2. **Les pools d'applications et les services s'exécutent sous leurs propres comptes** avec le moindre privilège, jamais en tant que SYSTEM ou root.
3. **WAF en mode blocage** avec limitation du nombre de requêtes.
4. **Limitez le trafic sortant** au nécessaire. Un serveur compromis ne doit pas pouvoir télécharger des outils, contacter un serveur de commande ou attaquer le serveur suivant. Déclenchez une alerte lorsqu'un serveur web analyse d'autres hôtes ou lorsque des exclusions sont ajoutées au logiciel de sécurité. C'est ainsi que se propage le ver décrit dans le registre.
5. **Aucun secret dans les fichiers de configuration** ; utilisez un coffre de clés et renouvelez les clés machine.

### Réduire la surface d'attaque

1. **N'exposez que ce qui doit l'être.** Les interfaces d'administration, les consoles et les API doivent se trouver derrière un VPN, un accès zero trust ou du TLS mutuel.
2. **Retirez l'OT et les systèmes de contrôle-commande d'Internet.** L'accès à distance des fournisseurs doit passer par une voie contrôlée avec MFA et journalisation. Le géoblocage ne suffit pas comme protection, selon le NCSC suédois.
3. **Protégez les systèmes de gestion des tickets et des clients.** Ils stockent souvent des mots de passe et des clés. Ne les rendez pas accessibles directement depuis Internet, corrigez-les immédiatement et ne donnez au compte de base de données que les droits nécessaires. Demandez à vos fournisseurs comment leurs systèmes sont protégés et lesquels de vos secrets y sont stockés.
4. **Segmentez la DMZ** par rapport à Active Directory, à la plateforme d'identité, à la virtualisation et aux sauvegardes.
5. **Renouvelez et limitez les clés cloud :** uniquement des jetons SAS délégués de courte durée et aucun accès par Shared Key.
6. **Retirez les logiciels sans support** ou isolez-les jusqu'à leur remplacement.

### Vérifier que le durcissement tient

Les configurations dérivent. Contrôlez automatiquement par rapport à la référence, par exemple avec CIS-CAT, l'évaluation des configurations de sécurité de votre scanner de vulnérabilités ou Defender Vulnerability Management, et passez les écarts en revue chaque mois.

## Liste de contrôle

- [ ] Inventaire des systèmes exposés avec produit, version et responsable
- [ ] Propres adresses contrôlées dans les services de recherche publics
- [ ] Abonnement à CISA KEV, à ENISA EU KEV, au CERT national et aux avis des éditeurs
- [ ] Objectifs de délai de correction décidés et communiqués
- [ ] Procédure d'urgence décidée par la direction, avec des options pour chaque système
- [ ] Procédure après correctif : redémarrage, examen, changement des clés
- [ ] Référence de durcissement choisie et documentée pour chaque type de système exposé
- [ ] Équipements de périphérie durcis selon le guide de l'éditeur et les recommandations communes
- [ ] Serveurs web avec racines web en lecture seule, comptes de service propres et WAF en mode blocage
- [ ] Interfaces d'administration derrière un VPN ou un accès zero trust
- [ ] Trafic sortant des serveurs web limité
- [ ] Propres systèmes de tickets non accessibles directement depuis Internet, et fournisseurs interrogés sur les leurs
- [ ] OT et systèmes de contrôle-commande non accessibles depuis Internet
- [ ] Logiciels sans support retirés ou isolés
- [ ] Contrôle automatique par rapport à la référence de durcissement, avec revue mensuelle des écarts

## Sources

- [Registre des risques – Paysage des cybermenaces 2026/2027]({{ '/fr/registre-des-risques.html' | relative_url }}), version 6.15 : les mesures pour R04, R01, R09, R19, R06 et R07
- [Contrôlez votre propre périmètre]({{ '/fr/perimeter.html' | relative_url }}) – AOF-Tracker
- [Breaking the Agentic Attack Lifecycle](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) – Unit 42, 2026-12-21 (via la synthèse d'AOF-Tracker) : objectifs de 24 et 72 heures, segmentation de la DMZ
- [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/) – BleepingComputer (secondaire, via la veille CTI d'AOF-Tracker du 2026-12-26)
- [PaperCut 26.0.8 Fixes 7 Flaws](https://securityonline.info/papercut-26-0-8-cve-2026-160619/) – SecurityOnline, 2026-12-29 (secondaire) : versions corrigées et version 24
- [Public "Halo2Shell" Exploit](https://www.huntress.com/blog/halo2shell-halopsa) – Huntress, 2026-12-28 : attaques contre HaloPSA, secrets stockés et conseils aux clients du fournisseur
- [La CISA et ses partenaires publient des recommandations sur les équipements de périphérie](https://cisa.gov/news-events/alerts/2025/02/04/cisa-partners-asds-acsc-cccs-ncsc-uk-and-other-international-and-us-organizations-release-guidance) – CISA, 2025-02-04
- [Security considerations for edge devices](https://www.cyber.gov.au/publication/security-considerations-for-edge-devices) et [Mitigation strategies for edge devices: practitioner guidance](https://www.cyber.gov.au/publication/mitigation-strategies-for-edge-devices-practitioner-guidance) – ACSC de l'ASD avec ses partenaires
- [Security Compliance Toolkit](https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/security-compliance-toolkit-10) – Microsoft Learn : les références de sécurité de Microsoft
- NCSC (Suède), en suédois : [le paysage suédois des cybermenaces, avec dix mesures de sécurité recommandées](https://www.ncsc.se/cyberhotlandskapet) et [conseils approfondis pour la protection des environnements OT](https://www.ncsc.se/sv/cybersakerhet/operativ-teknik/fordjupade-rad-och-rekommendationer/)
- [MCFFS 2026:11](https://www.mcf.se/contentassets/5bf554ffb4404abc99467124edead886/mcffs-2026-11.pdf) – Myndigheten för civilt försvar, en suédois : chapitre 4, articles 1, 2 et 9 sur les sous-traitants, les chaînes d'approvisionnement et l'inventaire
- CERT-SE : [ANTS](https://www.cert.se/tjanster/ants/), gratuit pour toutes les organisations suédoises (en suédois)
- [BOD 26-02: Mitigating Risk From End-of-Support Edge Devices](https://www.cisa.gov/news-events/directives/bod-26-02-mitigating-risk-end-support-edge-devices) – CISA, 2026-02-05
- Références de durcissement : [CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks), [DISA STIG](https://public.cyber.mil/stigs/downloads/) et [TLSRef Configurator](https://configurator.tlsref.org/), qui a remplacé l'outil TLS de Mozilla
- Applications web et API : [OWASP ASVS 5.0.0](https://owasp.org/www-project-application-security-verification-standard/) (mai 2025) et [OWASP API Security Top 10 2023](https://api-security.owasp.org/editions/2023/en/0x11-t10/)
- Vulnérabilités : [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), [ENISA EU KEV et EUVD](https://www.enisa.europa.eu/topics/vulnerability-services) et [EPSS](https://www.first.org/epss/) (FIRST)
- [BOD 26-04: Prioritizing Security Updates Based on Risk](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk) – CISA, 2026-06-10 (les informations proviennent du communiqué de presse, du graphique de la CISA et de sources secondaires, et non du texte intégral de la directive) et [le communiqué de presse de la CISA](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/41b445a) : les quatre facteurs, l'étiquetage des actifs exposés et la recherche de compromission. Le graphique « Remediation Timelines » de la CISA donne les délais
- [CSA Research Note: BOD 26-04](https://labs.cloudsecurityalliance.org/research/csa-research-note-cisa-bod-26-04-risk-based-vulnerability-re/) – Cloud Security Alliance (secondaire) : protection qui supprime l'exposition et chiffres du projet pilote
- [CISA Directs Federal Agencies to Prioritize Security Patches Based on Risk](https://www.securityweek.com/cisa-directs-federal-agencies-to-prioritize-security-patches-based-on-risk/amp/) – SecurityWeek (secondaire) : contexte
