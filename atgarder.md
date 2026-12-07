---
title: Föreslagna åtgärder
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Samlat från alla utgåvor · TLP:CLEAR</span></div>
<h1>Föreslagna åtgärder</h1>
<p class="ingress">Det utgåvorna föreslår att du åtgärdar, jagar efter och kontrollerar, nyast först. Åtgärdslistan (P1–P4) finns från och med 2026-12-07 de dagar då nya källor ger konkreta rekommendationer. Den fasta checklistan för din egen perimeter finns i <a href="{{ '/perimeter-tips.html' | relative_url }}">perimeterchecklistan</a>. Kontrollera alltid mot källan innan du agerar.</p>
</header>

{% include utgavor.html %}
{% for p in utgavor %}
{%- capture text -%}{% include_relative {{ p.path }} %}{%- endcapture -%}
{%- include sektion.html text=text rubrik="## Åtgärdslista" -%}
{%- assign lista = sektion | strip -%}
{%- include sektion.html text=text rubrik="## Nya fingeravtryck/detektioner" -%}
{%- assign jakt = sektion | strip -%}
{%- include sektion.html text=text rubrik="**Nytt att lägga till i din kontroll i dag**" -%}
{%- assign kontroll = sektion | split: "</section>" | first | strip -%}
{%- if lista != "" or jakt != "" or kontroll != "" %}
<section class="utdrag">
<h2><a href="{{ p.url | relative_url }}">{{ p.datum }}</a></h2>
{%- if lista != "" %}
<h3>Åtgärdslista</h3>
{{ lista | replace: "### P", "#### P" | markdownify }}
{%- endif -%}
{%- if jakt != "" %}
<h3>Jaga efter</h3>
{{ jakt | markdownify }}
{%- endif -%}
{%- if kontroll != "" %}
<h3>Kontrollera i din miljö</h3>
{{ kontroll | markdownify }}
{%- endif %}
</section>
{%- endif -%}
{% endfor %}
