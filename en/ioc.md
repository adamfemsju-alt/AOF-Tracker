---
title: IOCs
layout: intl
lang: en
original: ioc.md
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Collected from all issues · TLP:CLEAR</span></div>
<h1>IOCs</h1>
<p class="ingress">All indicators published in the English issues, newest first. The list is rebuilt automatically when a new issue is published. IP addresses and domains are defanged (<code>[.]</code>). Repositories described as lures or suspicious must not be downloaded or run.</p>
<p class="ingress">Machine-readable: all current indicators are available as <a href="{{ '/ioc/aktuella.csv' | relative_url }}">CSV</a>, <a href="{{ '/ioc/aktuella.stix.json' | relative_url }}">STIX 2.1</a> and <a href="{{ '/ioc/aktuella.misp.json' | relative_url }}">MISP attributes</a>, with a confidence of 0–100 and a <i>hunt only</i> flag for values that should not be blocked without support in your own logs (<code>to_ids: false</code> in MISP). Updated with every issue; field names are in Swedish.</p>
<p class="ingress">Network indicators age: an IP address is valid for 30 days, a URL or a repository for 90 and a domain for 180 days from the issue. After that they are shown as <b>expired</b>: log hits, but do not block or alert on them. Strings, accounts, images and hashes have no fixed validity. Never block an entire shared service (GitHub, Docker Hub, paste sites) because one repository or image there is malicious.</p>
</header>

{%- assign utgavor = site.pages | where_exp: "p", "p.path contains 'en/newsletter/'" | sort: "datum" | reverse -%}
{%- capture rader -%}
{%- for p in utgavor -%}
{%- assign rel = p.path | remove_first: "en/" -%}
{%- capture text -%}{% include_relative {{ rel }} %}{%- endcapture -%}
{%- include sektion.html text=text rubrik="## New IOCs" -%}
{%- assign linjer = sektion | split: "
" -%}
{%- for l in linjer -%}
{%- assign t = l | strip -%}
{%- if t contains "| " and t.size > 2 -%}
{%- assign borjan = t | slice: 0, 2 -%}
{%- assign huvud = t | slice: 0, 6 -%}
{%- if borjan == "| " and huvud != "| Type" -%}
{%- assign celler = t | split: "|" -%}
{%- assign typ = celler[1] | strip | downcase -%}
{%- assign dagar = 0 -%}
{%- case typ -%}
{%- when "ip", "ipv4", "ipv6", "ip-adress", "adress", "cidr" -%}{%- assign dagar = 30 -%}
{%- when "url", "github-repo", "repo" -%}{%- assign dagar = 90 -%}
{%- when "domän", "domain", "värdnamn", "subdomän" -%}{%- assign dagar = 180 -%}
{%- endcase -%}
{%- if dagar > 0 -%}
{%- assign sek = dagar | times: 86400 -%}
{%- assign giltig = p.datum | date: "%s" | plus: sek | date: "%Y-%m-%d" -%}
{%- else -%}
{%- assign giltig = "–" -%}
{%- endif -%}
| [{{ p.datum }}]({{ p.url | relative_url }}) {{ t }} {{ giltig }} |
{% endif -%}
{%- endif -%}
{%- endfor -%}
{%- endfor -%}
{%- endcapture %}

{% assign antal = rader | split: "
" | size %}
<p class="ingress">{{ antal }} indicators from {{ utgavor.size }} {% if utgavor.size == 1 %}issue{% else %}issues{% endif %}.</p>

<div class="tabell bred" id="ioc-tabell">

| Issue | Type | Value | Role | Actor | Status | Source | Valid until |
|---|---|---|---|---|---|---|---|
{{ rader }}
</div>

<script>
// Mark indicators whose validity has passed, based on the reader's date.
(function () {
  var idag = new Date().toISOString().slice(0, 10), utgangna = 0;
  document.querySelectorAll('#ioc-tabell tbody tr').forEach(function (tr) {
    var td = tr.lastElementChild, d = td ? td.textContent.trim() : '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d < idag) {
      tr.classList.add('utgangen');
      td.textContent = d + ' (expired: log, do not block)';
      utgangna++;
    }
  });
  if (utgangna) {
    var p = document.createElement('p'); p.className = 'ingress';
    p.textContent = utgangna + (utgangna === 1 ? ' indicator has' : ' indicators have') + ' passed their validity period and are dimmed.';
    document.getElementById('ioc-tabell').before(p);
  }
})();
</script>
