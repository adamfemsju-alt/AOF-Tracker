---
title: Alla utgåvor
---
<header class="utgava-huvud">
<div class="meta"><span>AOF-Tracker</span><span>TLP:CLEAR</span></div>
<h1>Agentiska offensiva ramverk</h1>
<p class="ingress">Daglig sammanställning om ARTEX med forkar och närliggande ramverk som Cairn, PentAGI, HexStrike, CyberStrikeAI och Hermes Agent: nya rapporter, varianter, detektionsregler, beteendetrösklar och indikatorer. Dagligen till och med 2026-12-18, därefter veckovis på måndagar.</p>
</header>

## Utgåvor

{% assign utgavor = site.pages | where_exp: "p", "p.path contains 'nyhetsbrev/'" | sort: "datum" | reverse %}
<ul class="arkiv">
{% for p in utgavor %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>

<section class="perimeter">

## Kontrollera din egen perimeter

En checklista för att hitta ramverkens konsoler på adresser du själv ansvarar för: [perimeter-tips]({{ '/perimeter-tips.html' | relative_url }}).

</section>

<section class="perimeter">

## Detektionstäckning mot MITRE ATT&CK

Hur väl publika detektionsregler täcker ATT&CK Enterprise, per taktik, plattform och SIEM, uppdaterat varje dag: [detektionstäckning]({{ '/detektionstackning.html' | relative_url }}).

</section>
