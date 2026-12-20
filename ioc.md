---
title: IOC:er
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Samlat från alla utgåvor · TLP:CLEAR</span></div>
<h1>IOC:er</h1>
<p class="ingress">Alla indikatorer som publicerats i utgåvorna, nyast först. Listan byggs om automatiskt när en ny utgåva publiceras. IP-adresser och domäner är defangade (<code>[.]</code>). Repon som anges som lockbeten eller misstänkta ska inte laddas ner eller köras.</p>
<p class="ingress">Maskinläsbart: alla aktuella indikatorer finns som <a href="{{ '/ioc/aktuella.csv' | relative_url }}">CSV</a>, <a href="{{ '/ioc/aktuella.stix.json' | relative_url }}">STIX 2.1</a> och <a href="{{ '/ioc/aktuella.misp.json' | relative_url }}">MISP-attribut</a>, med konfidens 0–100 och markeringen <i>endast jakt</i> för värden som inte bör blockeras utan stöd i egna loggar (i MISP <code>to_ids: false</code>). Uppdateras med varje utgåva.</p>
<p class="ingress">Nätverksindikatorer åldras: en IP-adress gäller i 30 dagar, en URL eller ett repo i 90 och en domän i 180 dagar från utgåvan. Därefter står de som <b>utgångna</b>: logga träffar, men blockera inte och larma inte på dem. Strängar, konton, avbilder och hashar har ingen fast giltighetstid. Blockera aldrig en hel delad tjänst (GitHub, Docker Hub, inklistringssajter) för att ett repo eller en avbild där är skadlig.</p>
<p class="ingress"><a href="{{ '/en/ioc.html' | relative_url }}" hreflang="en">In English</a> · <a href="{{ '/fr/ioc.html' | relative_url }}" hreflang="fr">En français</a></p>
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
<p class="ingress">{{ antal }} indikatorer från {{ utgavor.size }} {% if utgavor.size == 1 %}utgåva{% else %}utgåvor{% endif %}.</p>

<div class="tabell bred" id="ioc-tabell">

| Utgåva | Typ | Värde | Roll | Aktör | Status | Källa | Giltig till |
|---|---|---|---|---|---|---|---|
{{ rader }}
</div>

<script>
// Markera indikatorer vars giltighetstid passerat, räknat mot dagens datum hos läsaren.
(function () {
  var idag = new Date().toISOString().slice(0, 10), utgangna = 0;
  document.querySelectorAll('#ioc-tabell tbody tr').forEach(function (tr) {
    var td = tr.lastElementChild, d = td ? td.textContent.trim() : '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d < idag) {
      tr.classList.add('utgangen');
      td.textContent = d + ' (utgången: logga, blockera inte)';
      utgangna++;
    }
  });
  if (utgangna) {
    var p = document.createElement('p'); p.className = 'ingress';
    p.textContent = utgangna + (utgangna === 1 ? ' indikator har' : ' indikatorer har') + ' passerat sin giltighetstid och är nedtonade.';
    document.getElementById('ioc-tabell').before(p);
  }
})();
</script>
