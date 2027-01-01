---
title: Guides de mise en œuvre
layout: intl
lang: fr
original: guider/index.md
---
# Guides de mise en œuvre

Guides pas à pas pour mettre en œuvre les mesures du [registre des risques]({{ '/fr/registre-des-risques.html' | relative_url }}). Chaque guide indique le risque auquel il se rattache et les sources sur lesquelles il s'appuie. Vérifiez toujours auprès de la source et testez dans un environnement de test avant de modifier la production.

## La série : cinq mesures qui offrent le plus de protection par euro

Pendant les fêtes, nous préparons une série de cinq guides qui traduisent le registre des risques en mesures concrètes. Le point de départ est l'endroit où les mesures sont les plus utiles par rapport à leur coût.

L'Antwerp Management School décrit comment hiérarchiser les investissements de sécurité sous la forme d'une pyramide à trois niveaux. À la base se trouve l'hygiène informatique élémentaire : MFA, correctifs, durcissement, moindre privilège, segmentation et journalisation. Elle s'évalue selon son coût de mise en œuvre et de maintien. Ce n'est qu'une fois la base et la conformité en place que des investissements plus ciblés, fondés sur les risques, deviennent vraiment rentables ([source](https://www.antwerpmanagementschool.be/en/blog/from-gut-feel-to-gains-the-cybersecurity-roi-pyramid)).

Cela correspond à ce que montre le registre des risques. Quelques mesures élémentaires couvrent l'essentiel du risque total, et la plupart ne nécessitent aucune nouvelle licence, seulement des paramètres et des procédures dans ce dont on dispose déjà.

1. **[Dix alertes qui couvrent l'essentiel]({{ '/fr/guides/dix-alertes.html' | relative_url }}).** La surveillance et les alertes couvrent 70 % de la valeur de risque totale du registre. Publication le 26 décembre.
2. **[Protéger la connexion]({{ '/fr/guides/proteger-la-connexion.html' | relative_url }}).** MFA résistante à l'hameçonnage et portes dérobées fermées, contre le vol de comptes et l'extorsion. Publication le 28 décembre.
3. **[Systèmes exposés]({{ '/fr/guides/systemes-exposes.html' | relative_url }}).** De la liste de vulnérabilités à l'action en 24 heures, contre le risque le plus élevé du registre. Publication le 29 décembre.
4. **[Accès privilégiés]({{ '/fr/guides/acces-privilegies.html' | relative_url }}).** Comptes d'administration séparés et protection de ce qui compte le plus : AD, sauvegardes et virtualisation. Publication le 1er janvier.
5. **Des sauvegardes qui résistent à un rançongiciel.**

Chaque guide indique les risques du registre qu'il réduit et contient des étapes concrètes, des requêtes à exécuter et une liste de contrôle. Lisez [l'article sur la série et le premier guide]({{ '/fr/guides/serie-partie-1.html' | relative_url }}).

## Tous les guides

| Guide | Risque | Plateforme | Mise à jour |
|---|---|---|---|
| [Accès privilégiés]({{ '/fr/guides/acces-privilegies.html' | relative_url }}) | R01, R02, R09, R12, R14, R19 | Active Directory, Microsoft Entra ID | 2027-01-01 |
| [Systèmes exposés]({{ '/fr/guides/systemes-exposes.html' | relative_url }}) | R01, R04, R06, R07, R09, R19 | Systèmes exposés sur Internet, équipements de périphérie et serveurs web | 2026-12-29 |
| [Protéger la connexion]({{ '/fr/guides/proteger-la-connexion.html' | relative_url }}) | R01, R02, R07, R18, R19 | Microsoft Entra ID | 2026-12-28 |
| [Dix alertes qui couvrent l'essentiel]({{ '/fr/guides/dix-alertes.html' | relative_url }}) | R01, R04, R07, R09, R10, R12, R13, R14, R19 | Microsoft Sentinel, Defender XDR | 2026-12-26 |
| [Droits délégués des partenaires et passes d'accès temporaires]({{ '/fr/guides/privileges-partenaires-et-tap.html' | relative_url }}) | R09 | Microsoft Entra ID, Microsoft 365 | 2026-12-27 (version 2) |
| [Contrôlez votre propre périmètre]({{ '/fr/perimeter.html' | relative_url }}) | R04, R19 | Systèmes exposés sur Internet et services de recherche | En continu |
| [Contrôle du périmètre avec Censys]({{ '/fr/perimeter/censys.html' | relative_url }}) | R04, R19 | Censys | 2026-12-05 |
| [Contrôlez votre réseau domestique]({{ '/fr/perimeter/domicile.html' | relative_url }}) | R15 | Routeur domestique et objets connectés | 2026-12-20 |
