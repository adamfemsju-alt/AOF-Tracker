---
title: Toutes les éditions (français)
layout: intl
lang: fr
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>TLP:CLEAR</span></div>
<h1>Frameworks offensifs agentiques</h1>
<p class="ingress">Synthèse quotidienne sur ARTEX, ses forks et les frameworks apparentés comme Cairn, PentAGI, HexStrike, CyberStrikeAI et Hermes Agent : nouveaux rapports, variantes, règles de détection, seuils comportementaux et indicateurs. Traductions françaises de l'édition suédoise, qui fait foi.</p>
</header>

<section class="perimeter">

## Nouveau ici ? Rattrapez votre retard

Les conseils de toutes les éditions en 16 points, dans l'ordre où les traiter : [commencez ici]({{ '/fr/rattrapage.html' | relative_url }}).

</section>

## Éditions

{% assign utgavor = site.pages | where_exp: "p", "p.path contains 'fr/lettre/'" | sort: "datum" | reverse %}
<ul class="arkiv">
{% for p in utgavor limit:7 %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>

[Toutes les éditions par mois dans les archives]({{ '/fr/archives.html' | relative_url }})

<section class="perimeter">

## Rassemblé depuis toutes les éditions

- [IOC]({{ '/fr/ioc.html' | relative_url }}) : tous les indicateurs dans un seul tableau, avec leur durée de validité.
- [Modifications des règles de détection]({{ '/fr/rule-changes.html' | relative_url }}) : règles nouvelles et modifiées, édition par édition.
- [Contrôlez votre propre périmètre]({{ '/fr/perimeter.html' | relative_url }}) : une liste de contrôle pour repérer les consoles des frameworks sur des adresses dont vous êtes responsable.
- [Glossaire]({{ '/fr/glossaire.html' | relative_url }}) : termes et notions qui reviennent sur le site, avec leurs équivalents en suédois et en anglais.

</section>

La veille CTI, les actions proposées, la couverture de détection par rapport à MITRE ATT&CK et les paquets de règles de détection sont disponibles en suédois sur la [page d'accueil suédoise]({{ '/' | relative_url }}).
