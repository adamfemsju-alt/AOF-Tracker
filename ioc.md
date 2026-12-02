---
title: IOC:er
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Samlat från alla utgåvor · TLP:CLEAR</span></div>
<h1>IOC:er</h1>
<p class="ingress">Alla indikatorer som publicerats i utgåvorna, nyast först. Listan byggs om automatiskt när en ny utgåva publiceras. IP-adresser och domäner är defangade (<code>[.]</code>). Repon som anges som lockbeten eller misstänkta ska inte laddas ner eller köras.</p>
</header>

{% include utgavor.html %}
{%- capture rader -%}
{%- for p in utgavor -%}
{%- capture text -%}{% include_relative {{ p.path }} %}{%- endcapture -%}
{%- include sektion.html text=text rubrik="## Nya IOC:er" -%}
{%- assign linjer = sektion | split: "
" -%}
{%- for l in linjer -%}
{%- assign t = l | strip -%}
{%- if t contains "| " and t.size > 2 -%}
{%- assign borjan = t | slice: 0, 2 -%}
{%- assign huvud = t | slice: 0, 6 -%}
{%- if borjan == "| " and huvud != "| Typ " -%}
| [{{ p.datum }}]({{ p.url | relative_url }}) {{ t }}
{% endif -%}
{%- endif -%}
{%- endfor -%}
{%- endfor -%}
{%- endcapture %}

{% assign antal = rader | split: "
" | size %}
<p class="ingress">{{ antal }} indikatorer från {{ utgavor.size }} {% if utgavor.size == 1 %}utgåva{% else %}utgåvor{% endif %}.</p>

<div class="tabell bred">

| Utgåva | Typ | Värde | Roll | Aktör | Status | Källa |
|---|---|---|---|---|---|---|
{{ rader }}
</div>
