---
title: Contrôle du périmètre avec Censys
layout: intl
lang: fr
original: perimeter/censys.md
---
# Contrôle du périmètre avec Censys

[På svenska]({{ '/perimeter/censys.html' | relative_url }}) · [In English]({{ '/en/perimeter/censys.html' | relative_url }}) · [Retour à la liste de contrôle]({{ '/fr/perimeter.html' | relative_url }})

Un guide pas à pas pour mettre en place un contrôle passif du périmètre dans Censys et rechercher des consoles de frameworks offensifs agentiques sur des adresses dont vous êtes responsable.

Dernière mise à jour : 2026-12-05 (traduction du guide suédois, qui fait foi)

## Ce que fait le contrôle

Le contrôle indique si des consoles de frameworks offensifs agentiques (ARTEX et ses forks, Cairn, PentAGI, HexStrike, CyberStrikeAI, Hermes Agent, etc.) ou des instances de test oubliées sont visibles sur des adresses dont vous êtes responsable. Vous lisez uniquement ce que Censys a déjà observé et n'envoyez aucun trafic vers les adresses.

- Ne contrôlez que des adresses et des domaines dont vous êtes vous-même responsable.
- Censys ne voit pas les consoles qui masquent leur titre et leur favicon avant la connexion, ni celles qui n'existent que sur des réseaux internes. Complétez donc par des contrôles sur les hôtes (voir Configuration).

## Prérequis

Le compte gratuit suffit pour des contrôles ponctuels. Un contrôle régulier de plusieurs réseaux nécessite des crédits achetés, car Censys facture chaque adresse renvoyée ([Censys : crédits pour les utilisateurs Free et Starter](https://docs.censys.com/docs/platform-credits-free-starter)).

<div class="tabell">

| Niveau | Crédits | API | Adapté à |
|---|---|---|---|
| Free | 100 par mois, expirent en fin de mois | Recherches directes uniquement (hôte, certificat, propriété web) | Contrôles ponctuels, un petit réseau par mois |
| Starter | Achetés, valables 12 mois | Aussi recherche et regex | Contrôle régulier de vos réseaux |
| Search/Enterprise | Illimité dans l'interface web, crédits pour l'API | Complet | Tous les actifs de l'organisation |

</div>

- **Coût :** une recherche directe, une requête ou une agrégation coûte 1 crédit. Une recherche groupée coûte 1 crédit par adresse renvoyée ; un /24 complet peut donc coûter jusqu'à 256 crédits par passage.
- **Compte et jeton :** un compte Censys Platform, un jeton d'accès personnel et l'identifiant de l'organisation. Sur Starter et Enterprise, un administrateur doit vous attribuer le rôle API Access ([Censys : guide de transition vers l'API Platform](https://docs.censys.com/docs/platform-api-transition-guide)).
- **Inventaire :** la liste de vos plages d'adresses IP publiques, de vos adresses publiques dans le cloud, de vos domaines et sous-domaines.

## Pas à pas

La mise en place comporte six étapes. Les exemples utilisent le réseau de documentation 198.51.100.0/24 – remplacez-le par le vôtre.

1. **Créez un compte et choisissez un niveau.** Inscrivez-vous sur Censys Platform. Achetez des crédits si vous comptez contrôler plus d'un petit réseau par mois.
2. **Créez un jeton d'accès.** Cliquez sur l'icône utilisateur, choisissez API Access puis Create New Token. Notez aussi l'identifiant de l'organisation. Conservez le jeton comme un secret, jamais dans des scripts ou des dépôts.
3. **Rédigez l'inventaire.** Une adresse ou une plage CIDR par ligne, plus vos domaines. Les adresses cloud changent souvent – récupérez-les à chaque fois depuis la console cloud.
4. **Testez une recherche.** Récupérez un hôte dont vous savez qu'il expose des services et vérifiez que la réponse contient ports, logiciels, titres de page et certificats.
5. **Parcourez toutes les adresses.** Utilisez la recherche groupée pour plusieurs hôtes en un appel et la recherche de propriétés web pour les domaines. Avec Starter ou plus, vous pouvez plutôt rechercher par plage (voir ci-dessous).
6. **Enregistrez les résultats.** Enregistrez les réponses par exécution et par date afin de voir ce qui est nouveau la fois suivante.

**Une recherche avec curl** (Censys Platform API v3) :

```bash
curl -s "https://api.platform.censys.io/v3/global/asset/host/198.51.100.10?organization_id=$CENSYS_ORG_ID" \
  -H "accept: application/vnd.censys.api.v3.host.v1+json" \
  -H "authorization: Bearer $CENSYS_TOKEN" > host-198.51.100.10.json
```

La recherche groupée s'appelle avec `POST /v3/global/asset/host`, et les propriétés web avec `/v3/global/asset/webproperty` ([Censys : points de terminaison disponibles](https://docs.censys.com/reference/available-endpoints)).

**Recherche par plage** (Starter ou plus, 1 crédit par requête) :

```
host.ip: "198.51.100.0/24" and host.services.port: {8787, 8788, 8790, 8000, 8443, 8666, 8765, 8888, 9119}
```

Le langage de requête s'appelle CenQL. Le Query Assistant de l'interface web peut convertir une question en langage courant en CenQL ([Censys : CenQL](https://docs.censys.com/docs/censys-query-language)).

## Configuration : que rechercher

Comparez chaque adresse à cinq types d'empreintes dans la réponse de Censys. La liste est à jour au 2026-12-05 ; les nouvelles empreintes sont publiées dans la rubrique de l'édition quotidienne sur ce qu'il faut ajouter à votre contrôle.

<div class="tabell">

| Empreinte | Où dans la réponse Censys | Valeurs actuelles |
|---|---|---|
| Port par défaut | `services[].port` | 8787, 8788, 8790, 8890, 8799, 8000, 8443, 8666, 8765, 8888, 8080, 5080, 50080, 9137, 3333, 9119, 8878, 8090, 48080, 9099 |
| Titre et texte de page | `endpoints[].http.html_title`, logiciels, étiquettes | `自主渗透测试控制台`, `LLM 驱动的自主渗透测试系统控制台`, ScopeWeaver, PentAGI, RedAmon, Xalgorix, CyberStrike, Agent Zero, 鸾鸟, T3MP3ST, REDCELL, 月落, FORANG, 衍迹, Hounded (nouveau 2026-12-05) |
| Favicon (mmh3) | champs de hachage de favicon | ARTEX -576220750, AntiFox -1356779733, PentAGI -1596753120, Cairn 762324858, CyberStrikeAI -1349384020, RedAmon 964522141, Xalgorix 248472114 |
| Certificat | CN, émetteur et organisation du certificat | PentAGI CA, O=PentAGI self-hosted, O=CodeScan-Artex self-hosted, CN=Cairn auto-generated TLS certificate, artex.local |
| Basic auth | en-têtes de réponse | Realm commençant par ARTEX, Cairn ou CyberStrikeAI ; l'en-tête `X-Artex-Auth` |

</div>

- **Comparez sans tenir compte de la casse, par sous-chaîne,** pour les titres, certificats et logiciels.
- **Évitez les chaînes génériques** comme « Login » ou « Dashboard ». Les ports 8080, 8443 et 8888 sont aussi utilisés par des services tout à fait ordinaires.
- **« Artex » est aussi un nom d'entreprise :** une correspondance sur le realm est probable, pas certaine.
- **Contrôlez aussi les hôtes.** Certains forks masquent titre et favicon avant la connexion. Sur vos hôtes Linux et Docker, recherchez le processus `/app/artex`, les conteneurs et images commençant par `artex-`, le compte `artex-exec`, `/opt/pojun` et les variables d'environnement `POJUN_*` et `ARTEX_*`.
- **Modèles prêts à l'emploi :** ThreatDefence propose un modèle nuclei par console dans `exposure/nuclei/` (ThreatDefence/agentic-attack-detections) pour vos propres noms d'hôte et réseaux internes. Ne les exécutez que contre des adresses dont vous êtes responsable.

## Interpréter les résultats

Seule une empreinte sur une adresse dont vous êtes responsable constitue une découverte. Un port par défaut ouvert sans empreinte est à vérifier.

<div class="tabell">

| Résultat | Évaluation | Action |
|---|---|---|
| Empreinte | Incident jusqu'à preuve du contraire | Isoler l'hôte, sécuriser les journaux, déterminer qui a lancé la console |
| Port par défaut sans empreinte | À vérifier | Identifier le service et son propriétaire |
| Adresse absente de Censys | Aucun service connu | Aucune action |

</div>

Les consoles sur Internet peuvent être des honeypots (p. ex. honey-artex). Cela compte surtout quand on recense les consoles d'autrui, pas les vôtres.

## En faire une routine

- Effectuez le contrôle chaque jour ou chaque semaine en faisant tourner les adresses, afin que les crédits suffisent.
- Tenez un journal par exécution pour voir ce qui est nouveau.
- Suivez la consommation de crédits chaque mois.
- Mettez à jour les empreintes lorsque de nouveaux frameworks sont publiés – voir la rubrique de l'édition quotidienne sur ce qu'il faut ajouter à votre contrôle.

## Sources

- [Censys : crédits pour les utilisateurs Free et Starter](https://docs.censys.com/docs/platform-credits-free-starter)
- [Censys : niveaux d'accès aux fonctionnalités et aux données](https://docs.censys.com/docs/data-access-tiers-entitlements)
- [Censys : guide de transition vers l'API Platform](https://docs.censys.com/docs/platform-api-transition-guide)
- [Censys : points de terminaison disponibles](https://docs.censys.com/reference/available-endpoints)
- [Censys : CenQL](https://docs.censys.com/docs/censys-query-language)
