---
title: "Nouveau ici ? Rattrapez votre retard"
layout: intl
lang: fr
original: kom-ikapp.md
---
# Nouveau ici ? Rattrapez votre retard

Les frameworks offensifs agentiques comme ARTEX et Cairn permettent à des agents d'IA de mener des intrusions à la vitesse de la machine. Les techniques sont pour la plupart connues, mais elles vont plus vite et touchent davantage d'organisations. Cette page résume en 16 points les conseils des éditions parues depuis le 21 novembre 2026, pour que vous puissiez commencer ici au lieu de tout lire.

Dernière mise à jour : 2026-12-15 (traduction de la page suédoise, qui fait foi)

> Les actions proviennent des sources liées dans chaque point. La sélection et la priorisation sont celles d'AOF-Tracker. Ignorez les points qui concernent des technologies que vous n'utilisez pas, et vérifiez la source avant d'agir.

## Jour 1 : êtes-vous déjà touché ?

{:start="1"}
1. **Remontez dans vos journaux.** Cherchez des rafales d'activité, des outils de sécurité désactivés et du trafic sortant inhabituel. Lisez les journaux d'audit Entra depuis au moins le 1er octobre 2026. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [FBI](https://www.ic3.gov/CSA/2026/261113.pdf))*
2. **Examinez les connexions des principaux de service.** Une erreur `AADSTS7000215` ou `AADSTS7000222` suivie d'une connexion réussie depuis la même IP est urgente. Vérifiez aussi les applications ConnectWise dans votre tenant et celles qui créent des comptes ou détiennent le rôle Exchange `full_access_as_app`. Recherchez par identifiant d'application plutôt que par nom d'affichage, et conservez les journaux avant de supprimer une application ou ses identifiants. *([FBI](https://www.ic3.gov/CSA/2026/261113.pdf), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [Abnormal](https://abnormal.ai/blog/artex-antifox-entra-application-abuse), [FortiGuard](https://fortiguard.fortinet.com/threat-signal-report/6688/artex-ai-driven-supply-chain-attacks), [Iru](https://www.iru.com/blog/quarterly-threat-report-december-2026))*
3. **Comparez vos journaux aux [adresses IP à examiner]({{ '/granska-ip.html' | relative_url }}) (en suédois).** Les adresses sont réutilisées : ne bloquez pas à l'aveugle. *([FBI](https://www.ic3.gov/PSA/2026/PSA261205))*

## Semaine 1 : fermer les voies d'entrée les plus courantes

{:start="4"}
4. **Réduisez ce qui est accessible depuis Internet**, en particulier les consoles d'administration, les environnements de test oubliés et les anciens systèmes. La [liste de contrôle du périmètre]({{ '/fr/perimeter.html' | relative_url }}) vous aide à trouver les consoles des frameworks. Isolez toute console que personne n'a autorisée et enquêtez. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [FBI](https://www.ic3.gov/PSA/2026/PSA261205), [NCSC-UK](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks), [Shadowserver](https://www.shadowserver.org/news/agentic-ai-attack-frameworks-in-the-wild-what-our-scans-and-honeypots-show/))*
5. **Corrigez d'abord le risque le plus élevé.** Ce sont surtout des faiblesses connues qui sont exploitées, simplement plus vite. Si un serveur a pu être touché avant d'être corrigé, remplacez aussi ses clés et secrets (par exemple les machine keys ASP.NET), car le correctif n'exclut pas un attaquant qui les détient déjà. Ne reconnectez pas un serveur isolé avant qu'il soit corrigé – des serveurs non corrigés ont été de nouveau attaqués en 5 à 15 minutes. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [NCSC-UK](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks), [Sophos](https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys), [Bitdefender](https://www.bitdefender.com/en-au/blog/businessinsights/nemesiis-ai-agents-join-edge-exploitation-playbook-in-four-hours), [Huntress](https://huntress.com/blog/nemesiis-exploitation-iis-aspnet))*
6. **Trouvez et renouvelez les secrets divulgués**, y compris dans l'historique git, les fichiers de configuration et les sauvegardes. *([Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign), [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-cairn-autonomous-agent-credential-harvesti/), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/))*
7. **Déployez une MFA résistante au phishing**, d'abord pour les administrateurs, et bloquez les anciennes méthodes de connexion. Passez en revue les comptes de bots et de service dormants. Une réinitialisation de mot de passe ne doit pas permettre d'enregistrer un nouveau facteur MFA, et les applications internes ne doivent pas autoriser l'auto-inscription ouverte. Bloquez le flux de code d'appareil avec l'accès conditionnel là où il n'est pas nécessaire, et désactivez la journalisation de débogage SAML sur les fournisseurs d'identité. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [Bitrise](https://bitrise.io/artex-incident-report), [Accenture](https://accenture.github.io/cyber-intelligence/artex-intrusion/), [CrowdStrike](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/))*
8. **Azure :** restreignez Kudu/SCM et désactivez l'authentification basic pour la publication, Shared Key et la lecture anonyme des blobs. N'utilisez que des SAS de délégation utilisateur de courte durée, et faites tourner et restreignez les clés API Management. *([FBI](https://www.ic3.gov/CSA/2026/261113.pdf), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [Accenture](https://accenture.github.io/cyber-intelligence/artex-intrusion/))*
9. **Bases de données :** désactivez `xp_cmdshell`, la création d'UDF MySQL et les serveurs liés inutiles. Retirez les rôles d'administrateur de serveur aux comptes applicatifs. *([Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign))*

## Sous 30 jours : détecter et arrêter rapidement

{:start="10"}
10. **Commencez par trois alertes :** un serveur web qui lance un shell, des fichiers exécutables écrits dans la racine web et une pulvérisation de mots de passe suivie d'une connexion réussie. Des règles et requêtes prêtes à l'emploi se trouvent sous [règles de détection]({{ '/detektionsregler.html' | relative_url }}) (en suédois). Surveillez aussi les outils de mise à jour des fournisseurs : alertez sur leurs processus enfants et sur les scripts écrits dans le dossier Démarrage, et restreignez les scripts depuis ProgramData et Démarrage par le contrôle des applications. *([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/29/defending-against-artex-with-microsoft-perception/), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/))*
11. **Limitez le trafic sortant des serveurs** et bloquez les adresses de métadonnées dans les fonctions qui récupèrent des liens. *([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/), [Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign), [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-cairn-autonomous-agent-credential-harvesti/), [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker))*
12. **Protégez les API.** Contrôlez les autorisations côté serveur, mettez en place des limites de débit et vérifiez les signatures JWT. *([FBI](https://www.ic3.gov/PSA/2026/PSA261205), [Okta](https://www.okta.com/blog/threat-intelligence/how-attackers-use-agentic-offensive-frameworks/))*
13. **Préparez le confinement.** Révoquez à la fois les sessions et les jetons, car un jeton peut sinon rester valable 60 à 90 minutes. Décidez à l'avance qui peut agir immédiatement, et vérifiez que vous pouvez renouveler n'importe quelle clé en 15 minutes. *([Elastic](https://www.elastic.co/security-labs/threat-command/agentic-offensive-frameworks-detection-artex), [CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [Unit 42](https://unit42.paloaltonetworks.com/incident-response-tipping-point/))*
14. **Envoyez les journaux vers un système séparé**, surveillé et protégé contre la manipulation. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [Huntress](https://www.huntress.com/blog/detecting-artex-intrusions))*

## À long terme

{:start="15"}
15. **Limitez les dégâts.** Segmentez le réseau, accordez le moindre privilège et remplacez les clés de longue durée par des identités managées ou des jetons de courte durée. Tenez les serveurs de build à l'écart des réseaux internes et les plateformes d'automatisation à l'écart d'Internet. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [GTIG](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks), [FBI](https://www.ic3.gov/PSA/2026/PSA261205), [Bitrise](https://bitrise.io/artex-incident-report))*
16. **Utilisez des leurres**, par exemple des clés canari. Exigez une approbation humaine lorsque des outils d'IA qui lisent des données non fiables doivent effectuer des modifications sensibles. *([CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-artex-counter-exploitation-deception-20261/), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [FBI](https://www.ic3.gov/PSA/2026/PSA261205))*

## Ce que vous pouvez ignorer

- **Les anciennes listes d'IP.** La moitié des nouveaux panneaux ARTEX ont disparu après 12 jours selon [Recorded Future](https://www.recordedfuture.com/blog/ai-assisted-attack-infrastructure). Utilisez la liste actuelle.
- **La recherche fondée uniquement sur le nom « artex », le user-agent ou le titre de page.** Les nouvelles versions les masquent ou les changent. Recherchez plutôt les comportements.

## Étapes suivantes

- Lisez la dernière édition sur la [page d'accueil]({{ '/fr/' | relative_url }}).
- Consultez les [actions proposées]({{ '/atgarder.html' | relative_url }}) jour par jour (en suédois).
- Cherchez les termes dans le [glossaire]({{ '/fr/glossaire.html' | relative_url }}).

L'alerte de la CISA a été lue dans une reproduction intégrale, car cisa.gov n'a pas pu être consulté. Certains conseils du CERT-EU, du NCSC britannique et du Centre canadien pour la cybersécurité peuvent manquer.
