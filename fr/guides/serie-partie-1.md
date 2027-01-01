---
title: "Cinq mesures qui offrent le plus de protection par euro – en premier : dix alertes qui couvrent l'essentiel"
layout: intl
lang: fr
original: guider/serien-del-1.md
---
# Cinq mesures qui offrent le plus de protection par euro – en premier : dix alertes qui couvrent l'essentiel

[← Guides de mise en œuvre]({{ '/fr/guides/' | relative_url }}) · 2026-12-26

Nous préparons une série de cinq guides qui traduisent notre [registre des risques]({{ '/fr/registre-des-risques.html' | relative_url }}) public en mesures concrètes. Le point de départ est l'endroit où les mesures sont les plus utiles par rapport à leur coût.

L'Antwerp Management School décrit comment hiérarchiser les investissements de sécurité sous la forme d'une pyramide à trois niveaux. À la base se trouve l'hygiène informatique élémentaire : MFA, correctifs, durcissement, moindre privilège, segmentation et journalisation. Ce n'est qu'une fois la base en place que des investissements plus ciblés, fondés sur les risques, deviennent vraiment rentables ([source](https://www.antwerpmanagementschool.be/en/blog/from-gut-feel-to-gains-the-cybersecurity-roi-pyramid)). Cela correspond à ce que montre le registre des risques : quelques mesures élémentaires couvrent l'essentiel du risque total.

## Le premier guide : dix alertes qui couvrent l'essentiel

La surveillance et les alertes couvrent 70 % de la valeur de risque totale du registre, plus que toute autre mesure. [Le guide]({{ '/fr/guides/dix-alertes.html' | relative_url }}) montre comment détecter la plupart des attaques à partir de journaux dont la plupart des organisations disposent déjà.

Les alertes suivent les trois étapes d'une attaque, afin qu'une attaque qui échappe à une alerte soit arrêtée par la suivante :

- **Entrer et prendre des comptes :** pulvérisation de mots de passe, serveurs web qui se mettent à exécuter des commandes, nouveaux secrets sur des applications et nouveaux rôles d'administrateur
- **Se déplacer et s'implanter :** Kerberoasting, pass-the-hash, énumération d'Active Directory, nouveaux mécanismes de persistance et logiciels de sécurité désactivés
- **Exfiltrer des données :** extractions massives depuis les partages de fichiers et les bases de données

Le guide contient aussi :

- des exigences de journalisation et de conservation, avec au moins 90 jours pour les journaux d'identité et d'annuaire et au moins 12 mois pour les journaux de sécurité
- des requêtes KQL prêtes à l'emploi pour Microsoft Sentinel et Defender XDR, avec des seuils d'Unit 42
- une procédure de traitement des alertes : trois alertes différentes ou plus sur le même compte ou hôte en une heure sont traitées comme une possible attaque d'agent, le confinement est approuvé à l'avance et les jetons sont révoqués en même temps que le blocage du compte, car ils peuvent sinon rester valides jusqu'à 90 minutes
- une liste de contrôle

Les frameworks d'attaque agentiques font la même chose que les autres attaquants, mais plus vite et parfois sous les seuils d'alerte habituels. C'est pourquoi plusieurs règles alertent sur des combinaisons et des enchaînements plutôt que sur des nombres.

## Qui est propriétaire de la capacité ?

Les alertes ne sont pas un réglage technique mais une capacité dont quelqu'un doit être propriétaire. Une alerte à 3 heures du matin n'est utile que si quelqu'un la voit, a le droit d'agir et sait ce qui s'applique. La responsabilité est souvent partagée entre l'informatique, la sécurité et un prestataire externe, et le risque est alors grand que personne ne soit responsable de l'ensemble. Selon la loi suédoise sur la cybersécurité, c'est la direction qui est responsable de la gestion des risques.

Cinq questions que la direction devrait poser :

1. Qui est responsable du bon fonctionnement des alertes et de leur traitement, 24 heures sur 24, y compris le week-end et pendant les congés ?
2. Avons-nous décidé à l'avance ce que l'astreinte peut faire sans demander, par exemple bloquer un compte, isoler un serveur ou arrêter un service ?
3. À quelle vitesse agissons-nous aujourd'hui sur une alerte grave, et quand l'avons-nous testé pour la dernière fois ?
4. Si un prestataire surveille pour nous : que dit le contrat sur les délais de réponse, sur ce que le prestataire peut faire et sur ce qui nous est remonté ?
5. Conservons-nous les journaux assez longtemps pour enquêter sur une intrusion découverte seulement au bout de plusieurs mois ?

## La série paraît tous les deux jours

1. [Dix alertes qui couvrent l'essentiel]({{ '/fr/guides/dix-alertes.html' | relative_url }}) (26 décembre)
2. [Protéger la connexion]({{ '/fr/guides/proteger-la-connexion.html' | relative_url }}) (28 décembre)
3. [Systèmes exposés]({{ '/fr/guides/systemes-exposes.html' | relative_url }}) (29 décembre)
4. [Accès privilégiés]({{ '/fr/guides/acces-privilegies.html' | relative_url }}) (1er janvier)
5. Des sauvegardes qui résistent à un rançongiciel (3 janvier)

Les guides sont publiés en suédois, en anglais et en français sous [Guides de mise en œuvre]({{ '/fr/guides/' | relative_url }}).
