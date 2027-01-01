---
title: "Guide : accès privilégiés"
layout: intl
lang: fr
original: guider/privilegierad-atkomst.md
---
# Guide : accès privilégiés

[← Guides de mise en œuvre]({{ '/fr/guides/' | relative_url }}) · Dernière mise à jour : 2027-01-01

## Objectif et prérequis

Des comptes d'administration séparés, peu de droits permanents et un noyau fortement protégé (Active Directory, sauvegardes et virtualisation) évitent qu'un compte volé ne devienne une organisation volée. Les accès privilégiés (A.8.2) couvrent 35 % de la valeur de risque totale du [registre des risques]({{ '/fr/registre-des-risques.html' | relative_url }}).

<div class="tabell">

| Risque | Valeur | Ce que fait le guide |
| --- | --- | --- |
| R01 Attaques par rançongiciel | 20 | Empêche l'attaquant d'atteindre en même temps les sauvegardes, l'identité et la virtualisation |
| R02 Vol de comptes | 20 | Un compte ordinaire volé ne donne aucun droit d'administration |
| R09 Intrusion via un fournisseur | 16 | Limite ce que peuvent faire les comptes des fournisseurs et des partenaires |
| R19 Attaques autonomes pilotées par l'IA | 16 | Corrige d'anciennes faiblesses d'AD exploitées par les agents |
| R14 L'IA comme surface d'attaque | 9 | Moindre privilège pour les agents d'IA et les applications |
| R12 Menace interne | 8 | Droits limités dans le temps et journalisation |

</div>

Beaucoup de choses sont possibles avec les outils intégrés à Active Directory et à Entra ID. L'activation limitée dans le temps (Privileged Identity Management) nécessite Entra ID P2 ou Entra ID Governance, pour toutes les personnes qui détiennent, approuvent ou révisent les rôles.

**Ce qu'il faut :** une liste de tous les comptes disposant de droits d'administration, dans AD, Entra ID, la virtualisation, les sauvegardes et les équipements réseau, et un responsable pour chaque système du niveau de protection le plus élevé.

### Commencez là où la valeur de risque est la plus élevée

L'ordre suit la méthode du registre : la somme des valeurs de risque pour ceux des six risques du guide où le registre propose la mesure.

<div class="tabell">

| Ordre | Mesure | Risques | Valeur de risque | Part du registre | Partie |
| --- | --- | --- | --- | --- | --- |
| 1 | MFA résistante à l'hameçonnage, administrateurs d'abord | R01, R02, R19 | 56 | 22 % | 1 |
| 2 | Comptes de service, applications et agents d'IA : un responsable, moindre privilège, aucun secret de longue durée | R09, R19, R14 | 41 | 16 % | 4 |
| 3 | Services de certificats (AD CS) audités et durcis | R01, R02 | 40 | 16 % | 3 |
| 4 | Le niveau de protection le plus élevé : AD, sauvegardes, virtualisation et SSO | R01, R19 | 36 | 14 % | 2 |
| 5 | Droits d'administration séparés et limités dans le temps, y compris pour les partenaires | R09, R12 | 24 | 10 % | 1 |
| 6 | Autre durcissement d'AD : même niveau de correctifs, objets ordinateur, krbtgt | R19 | 16 | 6 % | 3 |

</div>

Plusieurs mesures peuvent réduire un même risque ; les parts ne doivent donc pas être additionnées. Les places 2 à 4 sont proches. Si vous n'avez pas d'environnement AD, ignorez les places 3 et 6.

Pour les organisations soumises au règlement suédois MCFFS 2026:11, ces mesures contribuent aussi aux exigences de moindre privilège et d'administration système restrictive (chapitre 4, article 16) et de MFA pour l'administration système (chapitre 4, article 17). Voir la [table de correspondance]({{ '/mcffs-2026-11.html' | relative_url }}) (en suédois).

## Partie 1 : Comptes d'administration

1. **Des comptes d'administration séparés.** Personne n'administre avec le compte utilisé pour la messagerie et le web. Le compte d'administration n'a pas de boîte aux lettres et n'est pas utilisé sur les postes de travail ordinaires.
2. **Peu d'administrateurs généraux.** Deux à quatre dans Entra ID, plus deux comptes d'accès d'urgence. Ces comptes doivent exister uniquement dans le cloud et ne pas être synchronisés depuis AD. Aucun invité ni principal de service avec ce rôle, et des groupes seulement s'ils peuvent recevoir des rôles et sont gérés avec Privileged Identity Management.
3. **Moindre privilège.** Utilisez des rôles précis plutôt qu'administrateur général et administrateur du domaine. Révisez les rôles chaque trimestre.
4. **Activation limitée dans le temps.** Avec Privileged Identity Management, le rôle n'est activé qu'en cas de besoin, avec MFA, justification et approbation pour les rôles les plus sensibles. Aucun rôle privilégié permanent pour les applications.
5. **MFA résistante à l'hameçonnage pour tous les comptes d'administration.** Voir [le guide sur la protection de la connexion]({{ '/fr/guides/proteger-la-connexion.html' | relative_url }}).
6. **Les comptes des fournisseurs et des partenaires** doivent être nominatifs, limités dans le temps et journalisés, et actifs uniquement pendant les interventions. Voir [le guide sur les droits délégués des partenaires]({{ '/fr/guides/privileges-partenaires-et-tap.html' | relative_url }}).
7. **Des comptes d'accès d'urgence** avec clés FIDO2, exclus de l'accès conditionnel, conservés en lieu sûr et avec une alerte à chaque connexion.
8. **Des mots de passe d'administrateur local uniques** sur tous les ordinateurs et serveurs, avec Windows LAPS. Un mot de passe local volé ne fonctionne alors pas sur l'ordinateur suivant.

## Partie 2 : Le niveau de protection le plus élevé

Les attaquants du registre visent les sauvegardes, les services d'identité et les plateformes de virtualisation pour neutraliser tous les serveurs en même temps. Ce qui contrôle tout le reste doit être protégé comme votre bien le plus précieux.

1. **Désignez les systèmes du niveau le plus élevé :** contrôleurs de domaine, Entra Connect, serveurs SSO et de fédération, services de certificats (AD CS), sauvegardes, hyperviseurs et leurs interfaces d'administration.
2. **Administrez-les uniquement depuis des postes d'administration dédiés**, jamais depuis un ordinateur utilisé pour la messagerie et le web.
3. **Bloquez la connexion entre les niveaux.** Des comptes séparés ne suffisent pas si un administrateur du domaine peut tout de même se connecter à un ordinateur ordinaire et y laisser ses identifiants. Refusez aux comptes du niveau le plus élevé la connexion à tous les autres serveurs et postes, avec des stratégies de groupe ou des stratégies d'authentification dans AD.
4. **Détachez les sauvegardes et la virtualisation de l'AD ordinaire.** Des comptes propres, une MFA résistante à l'hameçonnage et des administrateurs dédiés, afin qu'un AD compromis ne donne pas accès à la restauration.
5. **Vérifiez le groupe ESX Admins si vous utilisez VMware.** Les hôtes ESXi joints à AD peuvent donner tous les droits aux membres d'un groupe de domaine portant ce nom (CVE-2024-37085), et des groupes de rançongiciel l'ont exploité. Installez le correctif et déclenchez une alerte si le groupe est créé ou modifié.
6. **Corrigez-les en premier.** Des serveurs SSO et des fournisseurs d'identité ont été exploités pour voler des clés de signature qui permettent de se connecter en tant que n'importe quel utilisateur.
7. **Un EDR sur tous**, y compris les contrôleurs de domaine et les serveurs Linux.

## Partie 3 : Durcir Active Directory

Les frameworks agentiques exploitent d'anciennes faiblesses connues d'AD. Lors d'un test, un agent a obtenu les droits d'administrateur du domaine en un peu plus de deux jours ouvrés, grâce à un certificat au nom d'un contrôleur de domaine.

<div class="tabell">

| Mesure | Pourquoi |
| --- | --- |
| Auditer les modèles d'AD CS et corriger ESC1 et ESC2 | Des modèles mal configurés permettent à des utilisateurs ordinaires de demander des certificats au nom d'autrui |
| Vérifier aussi les autres erreurs de configuration connues d'AD CS, et refaire le contrôle à chaque modification d'un modèle | La liste va désormais d'ESC1 à ESC17 ; ESC17 a été ajouté en 2026 |
| Web Enrollment uniquement avec HTTPS et EPA, NTLM désactivé (ESC8) | Bloque les attaques par relais contre les services de certificats |
| Installer la mise à jour de sécurité de juillet 2026 sur toutes les autorités de certification (CVE-2026-54121, Certighost) | Sinon, un compte de domaine ordinaire peut obtenir un certificat pour un contrôleur de domaine. Corriger seulement les contrôleurs de domaine ne suffit pas |
| MachineAccountQuota fixé à 0 | Les utilisateurs ordinaires ne peuvent pas ajouter d'ordinateurs au domaine |
| Limiter qui peut modifier les objets ordinateur, et alerter lorsque le nom DNS d'un ordinateur devient celui d'un contrôleur de domaine | Empêche de donner à un ordinateur le nom d'un contrôleur de domaine |
| Même niveau de correctifs sur tous les contrôleurs de domaine | Un contrôleur de domaine moins à jour a accepté le certificat lors du test |
| Signature SMB et LDAP exigée, liaisons LDAP anonymes désactivées | Bloque les attaques par relais et l'énumération anonyme |
| Limiter les droits de réplication de l'annuaire (DCSync) | Empêche la récupération des empreintes de mots de passe de tous les comptes |
| Supprimer PowerShell v2 | L'ancienne version n'a pas de journalisation |
| Réinitialiser krbtgt deux fois après une compromission présumée du domaine, avec au moins 10 heures d'intervalle | Invalide les tickets Kerberos falsifiés. Le délai correspond à la durée de vie par défaut des tickets ; vérifiez la réplication avant la seconde réinitialisation |

</div>

## Partie 4 : Comptes de service et autres identités non humaines

1. **Donnez un responsable à chaque compte de service, application et agent d'IA.** Un compte sans responsable n'est pas révisé et n'est jamais fermé.
2. **Utilisez des gMSA** pour les comptes de service dans AD, et des identités managées ou des certificats dans le cloud, plutôt que des mots de passe de longue durée.
3. **Protégez-vous contre le Kerberoasting :** de longs mots de passe aléatoires et AES au lieu de RC4 pour les comptes de service qui doivent avoir un mot de passe. Avec les mises à jour de juillet 2026, les contrôleurs de domaine n'utilisent qu'AES pour les comptes de service sans réglage propre. Recherchez donc les comptes et les contrôleurs de domaine où RC4 est explicitement autorisé.
4. **Refusez la connexion interactive** aux comptes de service. Dans Entra ID : exigez la MFA pour toutes les connexions par mot de passe, y compris pour les comptes de service.
5. **Moindre privilège pour les applications et les agents d'IA.** Aucun rôle privilégié permanent, aucune autorisation Graph étendue inutilisée, et des clés d'API d'administration limitées à des adresses connues. Limitez aussi les emplacements depuis lesquels les applications peuvent se connecter, avec l'accès conditionnel pour les identités de charge de travail (licence Workload ID requise).
6. **Remplacez les secrets qui ont été exposés**, même si leur utilisation n'est pas confirmée.

## Partie 5 : Suivi

1. **Cartographiez les chemins d'attaque** avec un outil d'analyse d'AD, par exemple PingCastle ou BloodHound Community Edition, exécuté par vos soins. Il montre les mêmes chemins que ceux qu'un attaquant trouverait.
2. **Révisez les rôles d'administration et les comptes de service chaque trimestre.** Supprimez ce qui n'a pas été utilisé depuis 90 jours. Fermez les comptes d'administration le jour même où une personne part ou change de fonction.
3. **Déclenchez une alerte sur les nouveaux rôles d'administration**, ainsi que sur le Kerberoasting, le pass-the-hash et l'énumération d'AD (alertes 2, 3, 4 et 9 du [guide sur les dix alertes]({{ '/fr/guides/dix-alertes.html' | relative_url }})).

```kusto
// Modification de l'appartenance aux groupes AD privilégiés, 30 derniers jours
// Les groupes sont indiqués par SID : la requête fonctionne quelle que soit la langue d'AD
// Les groupes intégrés (S-1-5-32-...) donnent aussi des résultats de serveurs ordinaires
SecurityEvent
| where TimeGenerated > ago(30d)
| where EventID in (4728, 4729, 4732, 4733, 4756, 4757)
| where TargetSid matches regex @"^S-1-5-21-.+-(512|518|519)$"
    or TargetSid in ("S-1-5-32-544", "S-1-5-32-548", "S-1-5-32-549", "S-1-5-32-551")
| extend Modification = iff(EventID in (4728, 4732, 4756), "Ajout", "Retrait")
| project TimeGenerated, Modification, Groupe = TargetUserName, Membre = MemberName, MembreSid = MemberSid, Auteur = SubjectUserName, Computer
| order by TimeGenerated desc
```

## Liste de contrôle

- [ ] Comptes d'administration séparés, sans messagerie
- [ ] Deux à quatre administrateurs généraux, plus des comptes d'accès d'urgence avec FIDO2
- [ ] Activation limitée dans le temps des rôles privilégiés
- [ ] Mots de passe d'administrateur local uniques avec Windows LAPS
- [ ] Systèmes du niveau de protection le plus élevé désignés et administrés depuis des postes d'administration
- [ ] Connexion à tous les autres ordinateurs refusée aux comptes du niveau de protection le plus élevé
- [ ] Sauvegardes et virtualisation détachées de l'AD ordinaire
- [ ] AD CS audité pour ESC1, ESC2 et ESC8
- [ ] Mise à jour pour CVE-2026-54121 installée sur toutes les autorités de certification
- [ ] MachineAccountQuota fixé à 0
- [ ] Même niveau de correctifs sur tous les contrôleurs de domaine
- [ ] Signature SMB et LDAP exigée
- [ ] Comptes des fournisseurs et des partenaires nominatifs, limités dans le temps et journalisés
- [ ] Un responsable pour chaque compte de service et chaque application
- [ ] Chemins d'attaque cartographiés et les plus courts fermés
- [ ] Révision trimestrielle planifiée

## Sources

- [Registre des risques – le paysage des cybermenaces 2026/2027]({{ '/fr/registre-des-risques.html' | relative_url }}), version 6.17 : les mesures pour R01, R02, R09, R19, R14 et R12
- [Breaking the Agentic Attack Lifecycle](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) – Unit 42, 2026-12-21 (via la synthèse d'AOF-Tracker) : durcissement d'AD
- [Two days to domain admin: An ARTEX experiment](https://www.sophos.com/en-us/blog/two-days-to-domain-admin-an-artex-experiment) – Sophos X-Ops, décembre 2026 (via la synthèse d'AOF-Tracker) : le test de la partie 3
- Microsoft : [bonnes pratiques pour les rôles Entra ID](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/best-practices), [licences](https://learn.microsoft.com/entra/fundamentals/licensing), [modèle de niveaux d'AD](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model), [réinitialisation de krbtgt](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/ad-forest-recovery-resetting-the-krbtgt-password) et [RC4 dans Kerberos, KB5073381](https://support.microsoft.com/en-us/kb/5073381)
- [Ransomware operators exploit ESXi hypervisor vulnerability](https://www.microsoft.com/en-us/security/blog/2024/07/29/ransomware-operators-exploit-esxi-hypervisor-vulnerability-for-mass-encryption/) – Microsoft, 2024-07-29 : le groupe ESX Admins
- [AD CS audit: ESC classes, Certighost and detection](https://hard2bit.com/en/blog/ad-cs-audit-certificate-templates-esc1-strong-mapping-detection/) – hard2bit, novembre 2026 (secondaire) : CVE-2026-54121
- [AD CS ESC Attacks in 2026](https://securew2.com/blog/ad-cs-esc-escalation-catalog) – SecureW2, 2026-12-22 (secondaire) : ESC1–ESC17
- [Microsoft Entra security recommendations vs CIS Benchmark](https://ellisbarrett.com/blog/microsoft-entra-security-recommendations-vs-cis-benchmark/) – ellisbarrett.com, 2026-12-21 (secondaire) : nombre d'administrateurs généraux et comptes d'accès d'urgence

Les noms de table et de champs de la requête KQL s'appuient sur le schéma du journal SecurityEvent. La requête n'a pas été testée sur un espace de travail.
