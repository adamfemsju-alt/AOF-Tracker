---
title: "Guide : protéger la connexion"
layout: intl
lang: fr
original: guider/skydda-inloggningen.md
---
# Guide : protéger la connexion

[← Guides de mise en œuvre]({{ '/fr/guides/' | relative_url }}) · Dernière mise à jour : 2026-12-28

## Objectif et prérequis

Une MFA résistante à l'hameçonnage pour tous et la fermeture des portes dérobées de la connexion bloquent l'une des voies d'entrée les plus courantes du [registre des risques]({{ '/fr/registre-des-risques.html' | relative_url }}) : les comptes volés. L'authentification sécurisée (A.8.5) couvre 37 % et la gestion des informations d'authentification (A.5.17) 34 % de la valeur de risque totale du registre.

| Risque | Valeur | Ce que fait le guide |
| --- | --- | --- |
| R02 Vol de comptes | 20 | Bloque l'hameçonnage par kits AiTM, l'hameçonnage par code d'appareil, l'abus de la récupération de compte et le test automatisé d'identifiants volés |
| R01 Attaques par rançongiciel | 20 | Ferme la voie des intrusions par comptes volés |
| R19 Attaques autonomes pilotées par l'IA | 16 | Exige la MFA aussi pour les comptes de service et supprime la connexion par mot de passe sans MFA |
| R07 Espionnage étatique | 15 | Bloque l'hameçonnage ciblé et l'hameçonnage par code d'appareil |
| R18 Appareils mobiles et messageries | 9 | Bloque l'hameçonnage par code d'appareil |

Le guide est rédigé pour Microsoft Entra ID, mais les principes valent aussi pour d'autres plateformes d'identité. L'essentiel nécessite Entra ID P1, inclus dans Microsoft 365 E3 et Business Premium. Les passkeys sont incluses dans toutes les éditions, même Entra ID Free. Les stratégies fondées sur le risque nécessitent P2, et l'accès conditionnel pour les identités de charge de travail nécessite une licence Workload ID distincte. Les libellés de l'interface sont donnés en anglais.

**Ce qu'il faut :** les rôles Conditional Access Administrator et Authentication Policy Administrator, deux comptes d'accès d'urgence exclus de toutes les stratégies mais dotés de leur propre clé FIDO2 ou d'un certificat (Microsoft exige la MFA dans les portails d'administration pour eux aussi), et des clés FIDO2 ou la prise en charge des passkeys dans Microsoft Authenticator.

## Partie 1 : Une MFA résistante à l'hameçonnage pour tous, les administrateurs d'abord

Une MFA ordinaire par code ou notification push n'arrête pas les kits d'hameçonnage qui s'interposent entre l'utilisateur et la page de connexion (AiTM). Les passkeys, les clés FIDO2 et Windows Hello for Business sont liés au bon site web et ne peuvent pas être soutirés de cette façon.

1. **Activer les méthodes.** Sous **Entra ID > Authentication methods > Policies**, activez les passkeys (FIDO2) et Microsoft Authenticator avec passkeys. Exigez l'attestation si vous ne voulez autoriser que des modèles de clés connus.
2. **Commencer par les administrateurs.** Créez une stratégie d'accès conditionnel qui s'applique à tous les rôles d'administrateur et exige la force d'authentification **Phishing-resistant MFA**. Excluez les comptes d'accès d'urgence.
3. **Enregistrer les utilisateurs.** Utilisez une campagne d'enregistrement, ou un passe d'accès temporaire à l'arrivée, afin que personne n'ait à enregistrer sa première méthode avec un simple mot de passe.
4. **Étendre à tous.** Exigez la MFA pour tous les utilisateurs et toutes les applications, et une MFA résistante à l'hameçonnage pour les groupes manipulant des informations sensibles, comme la direction, la finance et le développement. Évaluez en mode rapport pendant une semaine avant d'activer la stratégie.
5. **Supprimer les méthodes les plus faibles.** Désactivez les SMS, les appels vocaux et les codes par courriel comme méthodes de connexion lorsque tous disposent d'une méthode plus forte. Désactivez Authenticator Lite si vous ne l'utilisez pas.

Les invités qui ne peuvent pas satisfaire à une force d'authentification peuvent nécessiter une stratégie distincte avec une MFA ordinaire.

## Partie 2 : Fermer les portes dérobées

Une MFA forte ne sert à rien s'il existe des moyens de la contourner. Les attaquants du registre utilisent le flux de code d'appareil, des applications OAuth approuvées par l'utilisateur et des comptes de service qui se connectent avec un simple mot de passe.

1. **Bloquer l'authentification héritée.** Une stratégie d'accès conditionnel qui bloque les applications clientes utilisant l'authentification héritée (Exchange ActiveSync et autres clients) pour tous les utilisateurs. Désactivez aussi SMTP AUTH pour toutes les boîtes aux lettres qui n'en ont pas besoin. Microsoft ne désactivera par défaut la connexion par mot de passe via SMTP AUTH qu'à la fin de janvier 2027, et les administrateurs pourront la réactiver. N'attendez donc pas cette échéance. Des frameworks agentiques ont testé environ 180 000 identifiants volés contre la connexion SMTP de serveurs de messagerie, qui n'exige pas de MFA.
2. **Bloquer le flux de code d'appareil.** Une stratégie qui bloque le flux d'authentification **Device code flow** pour tous, avec des exceptions uniquement pour des comptes nommés qui en ont besoin, par exemple les équipements de salles de réunion. Bloquez aussi le transfert d'authentification s'il n'est pas utilisé. Exigez également la MFA pour enregistrer des appareils et limitez qui peut le faire. En novembre 2026, des attaquants ont enregistré 468 appareils frauduleux dans 305 organisations par hameçonnage par code d'appareil, et cet accès survit à un changement de mot de passe.
3. **Contrôler le consentement OAuth.** Ne laissez les utilisateurs approuver que des applications d'éditeurs vérifiés avec des autorisations classées à faible risque, ou aucune. Activez le flux de demande d'approbation par un administrateur afin que les utilisateurs puissent demander les applications dont ils ont besoin. Cela n'arrête pas ConsentFix, où l'attaquant obtient par la ruse un code d'autorisation via les applications préapprouvées de Microsoft. Aucune stratégie n'arrête à elle seule toutes les variantes : apprenez aux utilisateurs à ne jamais coller une adresse issue de la connexion dans une autre page web.
4. **Exiger la MFA pour toutes les connexions par mot de passe, y compris les comptes de service.** Un compte de service qui se connecte avec un simple mot de passe est exactement ce que recherchent les frameworks agentiques. Remplacez-les par des identités managées, des certificats ou des identités de charge de travail, et interdisez la connexion interactive aux comptes de service.
5. **Limiter les sessions.** Une fréquence de connexion de quatre heures pour les administrateurs, et la protection des jetons là où elle est prise en charge, afin qu'un cookie de session volé ne serve pas longtemps.
6. **Regrouper les services SaaS derrière la plateforme d'identité.** Les services disposant de leur propre connexion hors d'Entra ID ne sont pas couverts par les stratégies ci-dessus.

## Partie 3 : Récupération, enregistrement et service d'assistance

Les attaquants du registre abusent de la réinitialisation de mot de passe, enregistrent leurs propres méthodes MFA et appellent le service d'assistance au nom de l'utilisateur. Quiconque peut changer les méthodes d'un utilisateur peut prendre le contrôle du compte.

1. **Protéger l'enregistrement des informations de sécurité.** Une stratégie d'accès conditionnel pour l'action utilisateur **Register security information** qui exige un appareil géré ou un emplacement approuvé, ou un passe d'accès temporaire.
2. **Durcir la réinitialisation en libre-service.** Exigez deux méthodes, sans questions de sécurité, et envisagez de désactiver la réinitialisation en libre-service pour les administrateurs. Planifiez la récupération avant de la désactiver pour les utilisateurs ordinaires.
3. **Vérifier l'identité au service d'assistance.** Aucune nouvelle méthode, aucun nouveau mot de passe et aucun passe d'accès sans vérification par un autre canal, par exemple un appel vidéo avec pièce d'identité ou un rappel à un numéro connu. Remettez un passe d'accès temporaire plutôt qu'un mot de passe temporaire.
4. **Alerter sur les nouvelles méthodes.** En particulier lorsqu'une méthode est ajoutée à un compte doté d'un rôle d'administrateur (alerte 9 du [guide des dix alertes]({{ '/fr/guides/dix-alertes.html' | relative_url }})) ou depuis un nouvel emplacement.
5. **Fermer l'auto-inscription ouverte.** Ne laissez pas n'importe qui créer des comptes ou rejoindre le locataire via le domaine de messagerie. Lorsque l'auto-inscription est nécessaire, par exemple pour des utilisateurs externes, le compte doit être examiné et approuvé avant de pouvoir enregistrer la MFA et obtenir un accès. De fausses auto-inscriptions se réclamant d'une administration ou de l'armée ont obtenu à la fois la MFA et des jetons.
6. **Permettre aux utilisateurs de signaler une activité suspecte.** Une demande MFA que l'utilisateur n'a pas lancée doit pouvoir être signalée en un clic.
7. **Liste d'autorisation pour les extensions de navigateur.** Des extensions malveillantes volent des cookies de session et contournent ainsi toute MFA.
8. **Surveiller les identifiants divulgués.** Vérifiez si vos comptes apparaissent dans des journaux divulgués d'infostealers, par exemple via la protection de la plateforme d'identité contre les identifiants divulgués, votre prestataire de sécurité ou les avertissements du CERT-SE. Lorsqu'un compte apparaît : changez le mot de passe, révoquez les sessions et examinez l'ordinateur infecté, car il a pu divulguer d'autres identifiants et cookies de session.
9. **Passes d'accès temporaires et droits des partenaires.** Quiconque peut créer un passe d'accès temporaire, ou administrer votre environnement en tant que partenaire, peut se connecter en contournant la MFA. Voir le [guide sur les droits délégués des partenaires et les passes d'accès temporaires]({{ '/fr/guides/privileges-partenaires-et-tap.html' | relative_url }}).

## Partie 4 : Assurer le suivi

Exécutez les requêtes avant d'activer les stratégies, pour voir qui est concerné, puis chaque mois pour vérifier que rien ne passe.

```kusto
// Connexions réussies sans exigence de MFA
SigninLogs
| where TimeGenerated > ago(30d)
| where ResultType == 0 and AuthenticationRequirement == "singleFactorAuthentication"
| summarize Connexions = count(), Applis = make_set(AppDisplayName, 10) by UserPrincipalName, ClientAppUsed
| order by Connexions desc
```

```kusto
// Authentification héritée et flux de code d'appareil
SigninLogs
| where TimeGenerated > ago(30d)
| where ResultType == 0
| where ClientAppUsed !in ("Browser", "Mobile Apps and Desktop clients") or AuthenticationProtocol == "deviceCode"
| summarize Connexions = count() by UserPrincipalName, ClientAppUsed, AuthenticationProtocol
```

```kusto
// Nouveaux consentements à des applications OAuth
AuditLogs
| where TimeGenerated > ago(30d)
| where OperationName == "Consent to application"
| extend Utilisateur = tostring(InitiatedBy.user.userPrincipalName), Appli = tostring(TargetResources[0].displayName)
| project TimeGenerated, Utilisateur, Appli, Result
```

## Liste de contrôle

- [ ] Passkeys et FIDO2 activés dans la stratégie des méthodes d'authentification
- [ ] MFA résistante à l'hameçonnage exigée pour tous les rôles d'administrateur
- [ ] MFA exigée pour tous les utilisateurs et toutes les applications
- [ ] SMS, appels vocaux et codes par courriel désactivés comme méthodes de connexion
- [ ] Authentification héritée bloquée
- [ ] Flux de code d'appareil bloqué, avec des exceptions nommées
- [ ] Consentement des utilisateurs restreint et flux d'approbation par un administrateur activé
- [ ] Aucun compte de service ne se connecte avec un simple mot de passe
- [ ] Enregistrement des informations de sécurité protégé par l'accès conditionnel
- [ ] Procédure de contrôle d'identité au service d'assistance documentée
- [ ] Signalement d'activité suspecte activé
- [ ] Liste d'autorisation des extensions de navigateur en place
- [ ] SMTP AUTH désactivé pour toutes les boîtes aux lettres qui n'en ont pas besoin
- [ ] Surveillance des identifiants divulgués par des infostealers, avec une procédure de changement de mot de passe, de révocation des sessions et d'examen de l'ordinateur
- [ ] Comptes auto-inscrits examinés et approuvés avant de pouvoir enregistrer la MFA
- [ ] Passes d'accès temporaires et droits des partenaires restreints selon le guide sur les droits des partenaires

## Sources

- [Registre des risques – Paysage des cybermenaces 2026/2027]({{ '/fr/registre-des-risques.html' | relative_url }}), version 6.14 : les mesures pour R02, R01, R19, R07 et R18, dont le test automatisé d'identifiants volés contre SMTP et les fausses auto-inscriptions
- [Microsoft Entra security recommendations vs CIS Benchmark](https://ellisbarrett.com/blog/microsoft-entra-security-recommendations-vs-cis-benchmark/) – ellisbarrett.com, 2026-12-21 (secondaire) : flux de code d'appareil, fréquence de connexion des administrateurs, SMS et codes par courriel
- [Hackers plant rogue devices in Microsoft Entra ID across 305 organizations](https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/) – Help Net Security, 2026-12-04 (secondaire)
- [Exchange Online SMTP AUTH Basic Authentication Deprecation Timeline](https://techcommunity.microsoft.com/blog/exchange/exchange-online-smtp-auth-basic-authentication-deprecation-timeline/4489835) – Microsoft, mis à jour le 2026-12-22
- Microsoft Learn : [passkeys (FIDO2)](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-enable-passkey-fido2), [bloquer les flux d'authentification](https://learn.microsoft.com/entra/identity/conditional-access/policy-block-authentication-flows), [MFA obligatoire](https://learn.microsoft.com/entra/identity/authentication/concept-mandatory-multifactor-authentication), [licences](https://learn.microsoft.com/entra/fundamentals/licensing)
- [Authorization phishing](https://pushsecurity.com/blog/authorization-phishing) – Push Security : à propos de ConsentFix
- [Guide : droits délégués des partenaires et passes d'accès temporaires dans Microsoft Entra]({{ '/fr/guides/privileges-partenaires-et-tap.html' | relative_url }}) – AOF-Tracker, version 2, 2026-12-27

Les noms de tables, de champs et d'opérations des requêtes KQL s'appuient sur le schéma des journaux d'Entra ID et n'ont pas été testés sur un espace de travail.
