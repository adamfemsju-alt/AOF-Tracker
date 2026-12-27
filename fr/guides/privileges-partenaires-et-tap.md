---
title: "Guide : droits délégués des partenaires et passes d'accès temporaires dans Microsoft Entra"
layout: intl
lang: fr
original: guider/partnerbehorigheter-och-tap.md
---
# Guide : droits délégués des partenaires et passes d'accès temporaires dans Microsoft Entra

[← Guides de mise en œuvre]({{ '/fr/guides/' | relative_url }}) · **Version 2** · Dernière mise à jour : 2026-12-27

## Objectif et prérequis

Ce guide met en œuvre trois mesures ajoutées au risque R09 (intrusion chez un fournisseur ou un MSP) dans la version 6.13 du [registre des risques]({{ '/fr/registre-des-risques.html' | relative_url }}). Elles s'appuient sur l'intrusion chez un partenaire Microsoft les 19 et 20 décembre 2026 : un attaquant s'est connecté avec des identifiants volés, a contourné la MFA avec un passe d'accès temporaire (Temporary Access Pass, TAP) et a utilisé les droits d'administration délégués du partenaire dans les environnements de ses clients. Le partenaire, le distributeur Dicker Data, indique que 62 locataires Microsoft gérés par 53 revendeurs ont été ciblés et que l'attaquant a accédé à plusieurs d'entre eux. L'enquête est toujours en cours.

Le guide est rédigé pour Microsoft Entra ID et Microsoft 365. Il s'adresse à ceux qui administrent la plateforme d'identité et à ceux qui surveillent les journaux de sécurité. Les libellés de l'interface sont donnés en anglais.

**Ce qu'il faut :**

- Global Reader pour l'examen. Authentication Policy Administrator pour modifier la stratégie TAP. Global Administrator pour supprimer des relations avec des partenaires.
- Les journaux de connexion et d'audit d'Entra ID envoyés vers Microsoft Sentinel ou un espace de travail Log Analytics, pour les requêtes KQL des parties 2 et 3.
- La liste des partenaires avec lesquels vous avez un contrat, pour déterminer quelles relations sont nécessaires.

## Partie 1 : Examiner et restreindre les droits des partenaires

L'objectif est qu'aucun partenaire n'ait plus de droits dans votre environnement que ce que le contrat exige, et que personne n'ait de droits à vie. Les anciennes relations DAP donnent au partenaire le rôle d'administrateur général et doivent être supprimées. Les relations GDAP doivent avoir des rôles restreints et une date de fin.

1. **Lister les relations avec les partenaires.** Dans le centre d'administration Microsoft 365, allez dans **Settings > Partner relationships**. Un partenaire avec **Global Administrator** dans la colonne **Roles** dispose d'un DAP.
2. **Supprimer le DAP.** Sélectionnez le partenaire, sélectionnez la ligne dont **Relationship type** est **Reseller**, sélectionnez **Remove roles** et confirmez avec **Yes**. Le partenaire peut toujours acheter des licences pour vous ; demandez-lui de supprimer aussi cette possibilité dans Partner Center si elle n'est pas nécessaire.
3. **Examiner chaque relation GDAP.** Notez pour chaque relation les rôles qu'elle accorde et sa date d'expiration. Comparez avec ce que le partenaire fait réellement selon le contrat. Une relation GDAP peut durer au maximum deux ans.
4. **Supprimer ce qui n'est pas nécessaire.** Mettez fin à une relation sans contrat ou inutilisée depuis longtemps : sélectionnez le partenaire, **Remove roles**, **Yes**. Les deux parties reçoivent un courriel indiquant que la relation a pris fin. Les membres du groupe de sécurité du partenaire perdent alors leur accès.
5. **Demander des rôles plus restreints.** Demandez au partenaire de créer une nouvelle relation avec uniquement les rôles nécessaires, par exemple des rôles de support plutôt que d'administrateur, et pour la durée la plus courte possible. Le rôle d'administrateur général ne doit pas en faire partie.
6. **Désactiver la prolongation automatique.** La prolongation automatique prolonge une relation de six mois à chaque fois jusqu'à ce que quelqu'un la désactive. Demandez au partenaire de la désactiver, afin que la relation doive être approuvée à nouveau.
7. **Examiner les applications du partenaire.** Sous **Entra ID > Enterprise applications**, examinez les applications que le partenaire a ajoutées ou dont il est propriétaire. La propriété Graph appOwnerOrganizationId indique quel locataire possède une application. Supprimez les applications du partenaire qui ne sont pas utilisées et examinez les autorisations accordées à celles qui sont nécessaires. Chaque application doit avoir un propriétaire nommé dans votre organisation, et les autorisations Graph à privilèges élevés que l'application n'utilise pas doivent être supprimées.
8. **Examiner les autorisations Azure du partenaire.** Elles sont gérées séparément du GDAP. Vérifiez **Access control (IAM)** sur chaque abonnement. Si le principal externe du partenaire (Foreign Principal) a le rôle Owner, remplacez-le par Reader et Support Request Contributor, sauf si le partenaire a besoin de plus. Ne choisissez pas Reader and Data Access, qui peut donner accès aux clés de stockage.
9. **Contrôler les connexions du partenaire avec l'accès conditionnel.** Créez une stratégie pour le type d'utilisateur **Service provider users**, parmi les invités et utilisateurs externes, et indiquez le locataire du partenaire. N'autorisez si possible que les adresses réseau connues du partenaire, car en décembre l'attaquant avait déjà contourné la MFA chez le partenaire. Commencez en mode rapport : les stratégies visant les utilisateurs externes peuvent perturber l'accès GDAP.
10. **Répéter chaque trimestre** et à chaque modification de contrat. Intégrez cet examen à la routine de suivi des fournisseurs.

## Partie 2 : Restreindre les passes d'accès temporaires

Un passe d'accès temporaire (TAP) est un code limité dans le temps qui compte comme une authentification forte. Quiconque peut créer un TAP pour un compte peut donc se connecter à ce compte en contournant la MFA. Restreignez qui peut recevoir et créer des passes, et leur durée de validité.

La stratégie se trouve sous **Entra ID > Authentication methods > Policies > Temporary Access Pass** et nécessite le rôle Authentication Policy Administrator.

| Paramètre | Par défaut | Recommandation |
| --- | --- | --- |
| Activé | Dépend du locataire | Si vous utilisez le TAP, par exemple pour l'arrivée de nouveaux collaborateurs ou pour la récupération via le service d'assistance |
| Inclure | Tous les utilisateurs | Un groupe pour les nouveaux arrivants et la récupération, pas tout le monde |
| Exclure | – | Administrateurs, comptes d'accès d'urgence et comptes de service |
| Durée de vie minimale | 1 heure | 1 heure |
| Durée de vie maximale | 8 heures | 8 heures ou moins (autorisé : 10 minutes à 30 jours) |
| Durée de vie par défaut | 1 heure | 1 heure |
| Usage unique | Désactivé | **Activé** |
| Longueur | 8 caractères | 12 caractères ou plus (autorisé : 8 à 48) |

**Qui peut créer des passes.** Un Privileged Authentication Administrator peut créer des passes pour les administrateurs et les utilisateurs ordinaires. Un Authentication Administrator peut créer des passes pour les utilisateurs ordinaires. Personne ne peut créer un passe pour soi-même.

1. Attribuez ces rôles à peu de personnes, et uniquement de façon limitée dans le temps via Privileged Identity Management si vous en disposez.
2. N'accordez pas ces rôles aux partenaires via GDAP s'ils n'en ont pas besoin. Sinon, un attaquant qui prend le contrôle du partenaire peut créer des passes dans votre environnement.
3. Exigez que la personne qui crée un passe ait d'abord vérifié l'utilisateur par un autre canal, par exemple un appel vidéo avec pièce d'identité.
4. Si vous n'utilisez pas le TAP : laissez la stratégie désactivée. Si le service d'assistance remet aux utilisateurs un passe plutôt qu'un mot de passe temporaire lors d'une récupération, ce qui est préférable, la stratégie doit être activée avec les paramètres ci-dessus, et les alertes de la partie 2b doivent être déployées avant son activation.

Trois points à connaître : un nouveau passe remplace un passe valide, et les jetons émis lors d'une connexion par TAP restent valides au plus jusqu'à l'expiration du passe, mais les sessions existantes ne sont pas révoquées lorsque le passe est supprimé. Révoquez donc les sessions séparément en cas de soupçon d'abus. Avec un passe à usage unique, l'utilisateur doit en outre enregistrer sa nouvelle méthode, par exemple une clé FIDO2, dans les 10 minutes suivant la connexion.

## Partie 2b : Alerter sur les passes d'accès temporaires

Chaque passe créé et chaque connexion par passe doivent être visibles pour la personne qui surveille les journaux. Les requêtes ci-dessous sont écrites pour Microsoft Sentinel avec le connecteur de journaux d'Entra ID. Vérifiez les valeurs des champs avec quelques passes de test avant d'en faire des règles d'alerte, car les textes peuvent varier.

**Passes créés et supprimés** (journal d'audit) :

```kusto
AuditLogs
| where TimeGenerated > ago(7d)
| where OperationName in ("Admin registered security info", "Admin deleted security info")
| where ResultReason has "temporary access pass"
| extend Createur = tostring(InitiatedBy.user.userPrincipalName),
         Utilisateur = tostring(TargetResources[0].userPrincipalName)
| project TimeGenerated, OperationName, Createur, Utilisateur, ResultReason
```

**Connexions par passe** (journal de connexion) :

```kusto
SigninLogs
| where TimeGenerated > ago(7d)
| where ResultType == 0
| mv-expand ad = todynamic(AuthenticationDetails)
| where tostring(ad.authenticationMethod) == "Temporary Access Pass"
| project TimeGenerated, UserPrincipalName, IPAddress, Location, AppDisplayName, CrossTenantAccessType
```

**Règles d'alerte à construire à partir des requêtes :**

| Alerte | Condition | Gravité |
| --- | --- | --- |
| Passe pour un compte privilégié | Un passe est créé pour un compte doté d'un rôle d'administrateur | Élevée |
| Créateur inconnu | Le créateur ne figure pas sur la liste des administrateurs internes autorisés à créer des passes, ou vient d'un partenaire | Élevée |
| Passe suivi d'une attribution de rôle | Connexion par passe puis, dans l'heure, une nouvelle attribution de rôle, un nouveau compte ou une réinitialisation de mot de passe par le même utilisateur | Élevée |
| Passe depuis un lieu inattendu | Connexion par passe depuis un pays ou un réseau qui n'est pas le vôtre | Moyenne |
| Nombreux passes | Plus de trois passes créés par la même personne en 24 heures | Moyenne |
| Chaque passe | Tous les passes créés sont envoyés vers un canal pour un examen quotidien | Faible |
| Rôle d'administrateur activé | Quelqu'un active ou se voit attribuer un rôle privilégié, y compris via Privileged Identity Management | Moyenne |
| Activité suspecte signalée | Un utilisateur signale une demande MFA qu'il n'a pas lancée | Élevée |

Microsoft Defender for Identity dispose de ses propres alertes sur les passes d'accès temporaires. **Suspicious sign-in via Temporary Access Pass** (moyenne) se déclenche lorsque la personne qui a créé le passe avait elle-même eu auparavant des connexions suspectes. **Reciprocal Temporary Access Pass creation between users** a été ajoutée en juin 2026. Vérifiez que les alertes sont actives et qu'elles arrivent dans la file des incidents.

## Partie 2c : Protéger les stratégies, les signalements des utilisateurs et l'accès d'urgence

Trois paramètres rendent plus difficile pour un attaquant disposant de droits d'administration d'abaisser la protection, et plus facile pour les utilisateurs de donner l'alerte. Les deux premiers ne sont pas vérifiés par le benchmark CIS pour Microsoft 365.

1. **Actions protégées pour l'accès conditionnel.** Exigez une connexion renforcée de quiconque crée, modifie ou supprime des stratégies d'accès conditionnel et des emplacements nommés. Cela nécessite Entra ID P1.
    1. Créez un contexte d'authentification sous **Entra ID > Conditional Access > Authentication contexts**.
    2. Créez une stratégie d'accès conditionnel qui s'applique à ce contexte et exige une MFA résistante à l'hameçonnage. Excluez les comptes d'accès d'urgence et activez la stratégie, pas seulement en mode rapport.
    3. Sous **Entra ID > Roles & admins > Protected actions**, associez le contexte aux autorisations de création, de modification et de suppression des stratégies d'accès conditionnel et des emplacements nommés.
    4. Testez avec un second compte administrateur avant de vous déconnecter, afin que personne ne soit bloqué.
2. **Permettre aux utilisateurs de signaler une activité suspecte.** Sous **Entra ID > Authentication methods > Settings**, réglez **Report suspicious activity** sur **Enabled** pour tous les utilisateurs, et non sur géré par Microsoft. Un utilisateur qui reçoit une demande MFA qu'il n'a pas lancée peut alors la signaler immédiatement.
3. **Comptes d'accès d'urgence uniquement avec une connexion résistante à l'hameçonnage.** Les comptes d'accès d'urgence ne doivent pouvoir se connecter qu'avec, par exemple, des clés FIDO2, être exclus du TAP et déclencher une alerte à chaque connexion.

## Partie 3 : Examiner son propre environnement en cas d'incident chez un partenaire

Commencez l'examen le jour même où vous apprenez l'incident, même si le partenaire ne vous a pas contacté. Lors de l'intrusion de décembre, l'attaquant a atteint plusieurs environnements clients en deux jours. Le partenaire indique avoir contacté tous ceux dont l'atteinte est confirmée, mais l'enquête est en cours.

1. **Conserver les journaux.** Exportez les journaux d'audit et de connexion à partir d'au moins une semaine avant le premier jour d'attaque connu chez le partenaire. Si les journaux ne sont pas transférés, Entra ID les conserve 30 jours avec P1 ou P2, mais seulement 7 jours dans l'édition gratuite. Exportez aussi le journal d'activité Azure, conservé 90 jours.
2. **Restreindre temporairement le partenaire.** Si le partenaire ne peut pas confirmer que l'attaquant a été évincé : supprimez les rôles de la relation avec le partenaire (partie 1, étape 4). Cette action est irréversible ; le partenaire devra ensuite demander une nouvelle relation.
3. **Exécuter les requêtes ci-dessous** et passer en revue tout ce qui a été fait par des comptes du partenaire et par des acteurs inconnus depuis la date de début.
4. **Rechercher les accès persistants :**
    - nouveaux utilisateurs, notamment avec des noms qui semblent générés automatiquement
    - rôles d'administrateur nouveaux ou modifiés
    - réinitialisations de mots de passe et nouvelles méthodes MFA ou passes que personne n'a demandés
    - nouvelles inscriptions d'applications, applications d'entreprise, secrets, certificats et consentements
    - modifications de l'accès conditionnel, des emplacements approuvés et de la fédération de domaine
    - nouvelles attributions de rôles, Run Command sur des machines virtuelles et clés listées dans le journal d'activité Azure
    - utilisateurs créés puis supprimés (la liste des utilisateurs supprimés)
5. **Nettoyer.** Conservez les preuves avant toute modification. Désactivez les comptes et applications inconnus plutôt que de les supprimer immédiatement, et supprimez les attributions de rôles, secrets et méthodes de connexion inconnus. Révoquez les sessions de tous les comptes concernés, changez leurs mots de passe et réenregistrez leurs méthodes MFA.
6. **Surveiller pendant 30 jours.** Maintenez les alertes de la partie 2b en priorité élevée et examinez chaque semaine les connexions des partenaires.
7. **Évaluer l'obligation de notification.** Une intrusion dans la plateforme d'identité peut constituer un incident à notifier au titre de la loi suédoise sur la cybersécurité ou du RGPD.

**Connexions depuis le locataire du partenaire** (modifiez la date de début) :

```kusto
let start = datetime(2026-12-18);
union isfuzzy=true SigninLogs, AADNonInteractiveUserSignInLogs
| where TimeGenerated >= start
| where CrossTenantAccessType == "serviceProvider"
| summarize Connexions = count(), Premiere = min(TimeGenerated), Derniere = max(TimeGenerated),
            Adresses = make_set(IPAddress, 20), Applis = make_set(AppDisplayName, 20)
    by UserPrincipalName, HomeTenantId
```

**Modifications pouvant donner un accès persistant :**

```kusto
let start = datetime(2026-12-18);
AuditLogs
| where TimeGenerated >= start
| where OperationName in~ ("Add user", "Add member to role", "Add eligible member to role",
    "Reset password", "Reset user password", "Reset password (by admin)",
    "Admin registered security info", "Add application", "Add service principal",
    "Add service principal credentials", "Consent to application",
    "Add owner to application", "Add owner to service principal",
    "Add app role assignment to service principal", "Add delegated permission grant",
    "Add Conditional Access policy", "Update Conditional Access policy",
    "Delete Conditional Access policy", "Add named location", "Update named location",
    "Add partner to company", "Set domain authentication",
    "Set federation settings on domain")
    or OperationName has "Certificates and secrets"
| extend Acteur = coalesce(tostring(InitiatedBy.user.userPrincipalName),
                           tostring(InitiatedBy.app.displayName)),
         Cible = tostring(TargetResources[0].displayName)
| project TimeGenerated, OperationName, Acteur, Cible, Result
| order by TimeGenerated desc
```

Examinez en particulier les lignes où l'acteur est un compte du partenaire ou est totalement absent.

### Indicateurs de l'intrusion de décembre

Dicker Data a publié ces indicateurs le 22 décembre 2026. Ils ne concernent que cet incident et peuvent changer. Une correspondance avec un outil ne constitue pas une preuve, car ces outils sont courants dans l'administration légitime.

| Type | Indicateur |
| --- | --- |
| Plages IP | 38.179.74[.]0/24, 149.126.93[.]0/24, 154.64.155[.]0/24 |
| Noms d'utilisateur | Commencent par zz, zed ou gdapops, généralement suivis de 4 à 5 chiffres |
| Applications | Inscriptions d'applications et applications d'entreprise commençant par zz |
| Outils | Microsoft Azure CLI, python-requests, Python-urllib et curl que personne chez vous ou chez le partenaire n'a utilisés |

**Connexions correspondant aux indicateurs :**

```kusto
let start = datetime(2026-12-18);
union isfuzzy=true SigninLogs, AADNonInteractiveUserSignInLogs
| where TimeGenerated >= start
| where ipv4_is_in_any_range(IPAddress, "38.179.74.0/24", "149.126.93.0/24", "154.64.155.0/24")
    or UserPrincipalName matches regex @"(?i)^(zz|zed|gdapops)"
| project TimeGenerated, UserPrincipalName, IPAddress, AppDisplayName, ResultType, CrossTenantAccessType
| order by TimeGenerated desc
```

Traitez une connexion réussie (ResultType 0) depuis ces plages comme une intrusion. Un échec indique seulement une tentative.

## Liste de contrôle

- [ ] Toutes les relations DAP supprimées
- [ ] Chaque relation GDAP a un contrat, des rôles restreints, une date de fin et pas de prolongation automatique
- [ ] Applications du partenaire examinées et celles inutilisées supprimées
- [ ] Autorisations Azure du partenaire examinées et rôle Owner supprimé là où il n'est pas nécessaire
- [ ] Stratégie d'accès conditionnel pour les utilisateurs de fournisseurs de services testée en mode rapport puis activée
- [ ] Stratégie TAP désactivée, ou limitée à un groupe avec usage unique et une durée de vie maximale de 8 heures
- [ ] Administrateurs et comptes d'accès d'urgence exclus du TAP
- [ ] Rôles pouvant créer des passes restreints et limités dans le temps
- [ ] Règles d'alerte sur les passes déployées et testées avec un passe de test
- [ ] Alertes Defender XDR sur les passes suspects vérifiées
- [ ] Procédure en cas d'incident chez un partenaire intégrée au plan d'incident, avec les requêtes de la partie 3
- [ ] Examen des relations avec les partenaires inscrit comme tâche trimestrielle
- [ ] Chaque application d'entreprise a un propriétaire et aucune autorisation Graph à privilèges élevés inutilisée
- [ ] Actions protégées exigées pour les modifications de l'accès conditionnel
- [ ] Signalement d'activité suspecte activé pour tous les utilisateurs
- [ ] Comptes d'accès d'urgence connectés uniquement avec une méthode résistante à l'hameçonnage
- [ ] Locataire vérifié à la fois par rapport au benchmark CIS et aux recommandations de Microsoft, par exemple avec l'outil open source Maester

## Modifications de la version 2

- Nouvelles étapes dans la partie 1 : les autorisations Azure du partenaire et l'accès conditionnel pour ses connexions.
- Nouveau dans la partie 3 : les indicateurs de l'intrusion de décembre avec leur propre requête, et des vérifications dans Azure.
- Corrigé : la durée de conservation des journaux (7 jours dans l'édition gratuite), l'utilisation des passes lors de l'intrusion et les personnes contactées.
- Corrigé dans KQL : les requêtes commencent le 18 décembre, la requête sur le partenaire couvre les connexions non interactives et celle sur les modifications ne tient plus compte de la casse.
- Le nettoyage commence par la conservation des preuves et la désactivation, pas par la suppression.
- Les noms des alertes de Microsoft Defender sur les passes d'accès temporaires ont été ajoutés.

## Sources

- [Review partner administrative privileges](https://learn.microsoft.com/en-us/microsoft-365/commerce/review-partner-admin-privileges) – Microsoft Learn
- [Customer-led termination of a GDAP relationship](https://learn.microsoft.com/en-us/partner-center/gdap-customer-terminate) – Microsoft Learn
- [GDAP frequently asked questions](https://learn.microsoft.com/partner-center/gdap-faq) – Microsoft Learn
- [Configure Temporary Access Pass](https://learn.microsoft.com/entra/identity/authentication/howto-authentication-temporary-access-pass) – Microsoft Learn
- [Cyber security incident update](https://www.dickerdata.com.au/blog/cyber-security-incident-update) – Dicker Data, 2026-12-21
- [Check your Microsoft tenancy](https://www.dickerdata.com.au/blog/check-your-microsoft-tenancy) – Dicker Data, 2026-12-22
- [Key updates to GDAP and Azure permissions](https://www.dickerdata.com.au/blog/key-updates-to-gdap-and-azure-permissions) – Dicker Data, 2026-12-24
- [Conditional Access: users and groups](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-users-groups) – Microsoft Learn
- [Microsoft Entra audit log activities](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-audit-activities) – Microsoft Learn
- [Defender for Identity XDR alerts](https://learn.microsoft.com/en-us/defender-for-identity/alerts-xdr) et [What's new](https://learn.microsoft.com/en-us/defender-for-identity/whats-new) – Microsoft Learn
- [Hackers breach Microsoft cloud partner environments at Dicker Data](https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/) – BleepingComputer, 2026-12-22 (secondaire)
- [Microsoft Entra security recommendations vs CIS Benchmark](https://ellisbarrett.com/blog/microsoft-entra-security-recommendations-vs-cis-benchmark/) – ellisbarrett.com, 2026-12-21 (secondaire)

Les noms d'opérations et de champs des requêtes KQL s'appuient sur le schéma des journaux d'Entra ID et n'ont pas été testés sur un espace de travail.
