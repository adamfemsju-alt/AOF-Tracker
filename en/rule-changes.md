---
title: Changes in detection rules
layout: intl
lang: en
sv_url: /regelandringar.html
other_url: /fr/rule-changes.html
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Collected from all issues · TLP:CLEAR</span></div>
<h1>Changes in detection rules</h1>
<p class="ingress">New and changed detection rules for agentic offensive frameworks, from each English issue, newest first. Today's summary for all public rule sources (Sigma, Splunk, Elastic, Panther, Anvilogic and ThreatDefence) is available in Swedish at the bottom of the <a href="{{ '/regelandringar.html#sammanfattning' | relative_url }}">Swedish rule-change page</a>, and the <a href="{{ '/detektionstackning.html' | relative_url }}">detection coverage</a> page shows coverage against MITRE ATT&amp;CK.</p>
</header>

{%- assign utgavor = site.pages | where_exp: "p", "p.path contains 'en/newsletter/'" | sort: "datum" | reverse -%}
{% for p in utgavor %}
{%- assign rel = p.path | remove_first: "en/" -%}
{%- capture text -%}{% include_relative {{ rel }} %}{%- endcapture -%}
{%- include sektion.html text=text rubrik="## New and changed detection rules" -%}
{%- assign s = sektion | strip -%}
{%- if s != "" %}
<section class="utdrag">
<h2><a href="{{ p.url | relative_url }}">{{ p.datum }}</a></h2>
{{ s | markdownify }}
</section>
{%- endif -%}
{% endfor %}
