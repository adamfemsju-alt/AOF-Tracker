---
title: Ändringar i detektionsregler
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Samlat från alla utgåvor · TLP:CLEAR</span></div>
<h1>Ändringar i detektionsregler</h1>
<p class="ingress">Nya och ändrade detektionsregler för agentiska offensiva ramverk, ur varje utgåva, nyast först. Längst ner finns dagens sammanfattning för alla publika regelkällor (Sigma, Splunk, Elastic, Panther, Anvilogic och ThreatDefence) från <a href="{{ '/detektionstackning.html' | relative_url }}">detektionstäckningen</a>.</p>
</header>

{% include utgavor.html %}
{% for p in utgavor %}
{%- capture text -%}{% include_relative {{ p.path }} %}{%- endcapture -%}
{%- include sektion.html text=text rubrik="## Nya och ändrade detektionsregler" -%}
{%- assign s = sektion | strip -%}
{%- if s != "" %}
<section class="utdrag">
<h2><a href="{{ p.url | relative_url }}">{{ p.datum }}</a></h2>
{{ s | markdownify }}
</section>
{%- endif -%}
{% endfor %}

<section class="perimeter bred" id="sammanfattning">
<h2>Dagens sammanfattning för alla publika regler</h2>
<p id="sf-rubrik">Laddar …</p>
<div id="sf-varning"></div>
<h3>Viktigast först</h3>
<ol id="sf-top"></ol>
<h3>Vad du behöver göra</h3>
<div class="tabell"><table>
<thead><tr><th>Åtgärd</th><th>Antal</th><th>Gäller</th></tr></thead>
<tbody id="sf-atgarder"></tbody>
</table></div>
<h3>Antal per taktik</h3>
<div class="tabell"><table>
<thead><tr><th>Taktik</th><th>Nya</th><th>Ändrade</th><th>Borttagna</th></tr></thead>
<tbody id="sf-taktiker"></tbody>
</table></div>
<p>Bara sammanfattningen publiceras här. Den byggs varje morgon av <a href="https://github.com/adamfemsju-alt/mitreattckdetection">mitreattckdetection</a>, och AI-relaterade regler är mappade mot MITRE ATLAS.</p>
</section>

<script>
(function () {
  var URL = 'https://raw.githubusercontent.com/adamfemsju-alt/mitreattckdetection/main/dashboard/sammanfattning.json';
  function el(tag, text, cls) { var x = document.createElement(tag); if (text != null) x.textContent = text; if (cls) x.className = cls; return x; }
  function rad(body, cells) { var tr = el('tr'); cells.forEach(function (c) { tr.appendChild(el('td', String(c))); }); body.appendChild(tr); }
  var rubrik = document.getElementById('sf-rubrik');
  fetch(URL, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }).then(function (d) {
    rubrik.textContent = (d.period || d.date) + ': ' + d.new + ' nya, ' + d.changed + ' ändrade och ' + d.removed + ' borttagna regler.'
      + (d.as_of ? ' Källorna senast hämtade ' + d.as_of + '.' : '');
    var v = document.getElementById('sf-varning');
    (d.warnings || []).forEach(function (w) { v.appendChild(el('p', 'Underlaget kan vara ofullständigt: ' + w, 'varning')); });
    var top = document.getElementById('sf-top');
    (d.top || []).forEach(function (t) { top.appendChild(el('li', t)); });
    var a = document.getElementById('sf-atgarder');
    (d.actions || []).forEach(function (x) { rad(a, [x.action, x.count, x.help]); });
    if (!(d.actions || []).length) rad(a, ['Inga förändringar', '', '']);
    var t = document.getElementById('sf-taktiker');
    (d.tactics || []).forEach(function (x) { rad(t, [(x.id ? x.id + ' ' : '') + x.name, x.new, x.changed, x.removed]); });
    if (!(d.tactics || []).length) rad(t, ['Inga förändringar', '', '', '']);
  }).catch(function () {
    rubrik.textContent = 'Sammanfattningen kunde inte hämtas. Den publiceras efter nästa dagliga körning.';
  });
})();
</script>
