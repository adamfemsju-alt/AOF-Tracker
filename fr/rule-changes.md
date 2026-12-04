---
title: Modifications des règles de détection
layout: intl
lang: fr
sv_url: /regelandringar.html
other_url: /en/rule-changes.html
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Rassemblées depuis toutes les éditions · TLP:CLEAR</span></div>
<h1>Modifications des règles de détection</h1>
<p class="ingress">Règles de détection nouvelles et modifiées pour les frameworks offensifs agentiques, issues de chaque édition française, de la plus récente à la plus ancienne. La synthèse du jour pour toutes les sources publiques de règles (Sigma, Splunk, Elastic, Panther, Anvilogic et ThreatDefence) est disponible en suédois en bas de la <a href="{{ '/regelandringar.html#sammanfattning' | relative_url }}">page suédoise des modifications de règles</a>, et la page <a href="{{ '/detektionstackning.html' | relative_url }}">couverture de détection</a> montre la couverture par rapport à MITRE ATT&amp;CK.</p>
</header>

{%- assign utgavor = site.pages | where_exp: "p", "p.path contains 'fr/lettre/'" | sort: "datum" | reverse -%}
{% for p in utgavor %}
{%- assign rel = p.path | remove_first: "fr/" -%}
{%- capture text -%}{% include_relative {{ rel }} %}{%- endcapture -%}
{%- include sektion.html text=text rubrik="## Règles de détection nouvelles et modifiées" -%}
{%- assign s = sektion | strip -%}
{%- if s != "" %}
<section class="utdrag">
<h2><a href="{{ p.url | relative_url }}">{{ p.datum }}</a></h2>
{{ s | markdownify }}
</section>
{%- endif -%}
{% endfor %}
