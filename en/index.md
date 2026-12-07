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

<section class="perimeter">

## New here? Catch up

The advice from all issues in 16 points, in the order you should take them: [start here]({{ '/en/catch-up.html' | relative_url }}).

</section>

## Issues

{% assign utgavor = site.pages | where_exp: "p", "p.path contains 'en/newsletter/'" | sort: "datum" | reverse %}
<ul class="arkiv">
{% for p in utgavor limit:7 %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>

[All issues by month in the archive]({{ '/en/archive.html' | relative_url }})

<section class="perimeter">

## Collected from all issues

- [IOCs]({{ '/en/ioc.html' | relative_url }}): all indicators in one table, with validity periods.
- [Changes in detection rules]({{ '/en/rule-changes.html' | relative_url }}): new and changed rules per issue.
- [Check your own perimeter]({{ '/en/perimeter.html' | relative_url }}): a checklist for finding the frameworks' consoles on addresses you are responsible for.
- [Glossary]({{ '/en/glossary.html' | relative_url }}): terms and concepts that recur on the site, with their Swedish and French equivalents.

</section>

The CTI watch, suggested actions, detection coverage against MITRE ATT&CK and the detection rule packs are available in Swedish on the [Swedish home page]({{ '/' | relative_url }}).
