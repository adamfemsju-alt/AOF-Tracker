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

## Éditions

{% assign utgavor = site.pages | where_exp: "p", "p.path contains 'fr/lettre/'" | sort: "datum" | reverse %}
<ul class="arkiv">
{% for p in utgavor %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>

Les éditions plus anciennes, la veille CTI et les pages de synthèse (IOC, modifications de règles, actions proposées) sont disponibles en suédois sur la [page d'accueil suédoise]({{ '/' | relative_url }}).
