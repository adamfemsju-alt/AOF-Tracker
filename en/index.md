---
title: All issues (English)
layout: intl
lang: en
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>TLP:CLEAR</span></div>
<h1>Agentic offensive frameworks</h1>
<p class="ingress">Daily summary of ARTEX, its forks and related frameworks such as Cairn, PentAGI, HexStrike, CyberStrikeAI and Hermes Agent: new reports, variants, detection rules, behavioural thresholds and indicators. English translations of the Swedish edition, which is authoritative.</p>
</header>

## Issues

{% assign utgavor = site.pages | where_exp: "p", "p.path contains 'en/newsletter/'" | sort: "datum" | reverse %}
<ul class="arkiv">
{% for p in utgavor %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>

Older issues, the CTI watch and the collected pages (IOCs, rule changes, suggested actions) are available in Swedish on the [Swedish home page]({{ '/' | relative_url }}).
