---
title: Ändringar i detektionsregler
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Samlat från alla utgåvor · TLP:CLEAR</span></div>
<h1>Ändringar i detektionsregler</h1>
<p class="ingress">Nya och ändrade detektionsregler för agentiska offensiva ramverk, ur varje utgåva, nyast först. Längst ner finns den dagliga ändringsloggen för alla publika regelkällor (Sigma, Splunk, Elastic, Panther, Anvilogic och ThreatDefence) från <a href="{{ '/detektionstackning.html' | relative_url }}">detektionstäckningen</a>.</p>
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

<section class="perimeter bred">
<h2>Ändringslogg för alla publika regler (30 dagar)</h2>
<p>Regler som är nya (New), ändrade (Modified) eller borttagna (Removed), enligt den dagliga körningen i <a href="https://github.com/adamfemsju-alt/mitreattckdetection">mitreattckdetection</a>.</p>
<p class="filter">
<label>Källa <select id="chg-kalla"><option value="">Alla</option></select></label>
<label>Status <select id="chg-status"><option value="">Alla</option><option>New</option><option>Modified</option><option>Removed</option></select></label>
<span id="chg-antal"></span>
</p>
<div class="tabell"><table>
<thead><tr><th>Datum</th><th>Status</th><th>Regel</th><th>Källa</th><th>Taktik</th><th>Tekniker</th><th>Prioriterad teknik</th></tr></thead>
<tbody id="chg-rader"><tr><td colspan="7">Laddar …</td></tr></tbody>
</table></div>
</section>

<script>
(function () {
  var URL = 'https://raw.githubusercontent.com/adamfemsju-alt/mitreattckdetection/main/dashboard/changes.csv';
  function parse(text) {
    var rows = [], row = [], f = '', q = false;
    for (var i = 0; i < text.length; i++) {
      var c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; }
      else if (c !== '\r') f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    var head = rows.shift() || [];
    return rows.filter(function (r) { return r.length > 1; }).map(function (r) {
      var o = {}; head.forEach(function (h, j) { o[h] = r[j] || ''; }); return o;
    });
  }
  var body = document.getElementById('chg-rader'), kalla = document.getElementById('chg-kalla'),
      status = document.getElementById('chg-status'), antal = document.getElementById('chg-antal'), data = [];
  function cell(tr, text, href) {
    var td = document.createElement('td');
    if (href && /^https:\/\//.test(href)) { var a = document.createElement('a'); a.href = href; a.textContent = text; a.rel = 'noopener'; td.appendChild(a); }
    else td.textContent = text;
    tr.appendChild(td);
  }
  function rita() {
    var rows = data.filter(function (r) { return (!kalla.value || r.Source === kalla.value) && (!status.value || r.Status === status.value); });
    antal.textContent = rows.length + ' regler';
    body.replaceChildren();
    if (!rows.length) { var tr = document.createElement('tr'); cell(tr, 'Inga ändringar.'); tr.firstChild.colSpan = 7; body.appendChild(tr); return; }
    rows.slice(0, 100).forEach(function (r) {
      var tr = document.createElement('tr');
      cell(tr, r.Date); cell(tr, r.Status + (r['Changed fields'] ? ' (' + r['Changed fields'] + ')' : ''));
      cell(tr, r.Rule, r['Rule link']); cell(tr, r.Source); cell(tr, r.Tactics); cell(tr, r['Technique IDs']); cell(tr, r['Priority technique']);
      body.appendChild(tr);
    });
    if (rows.length > 100) { var tr2 = document.createElement('tr'); cell(tr2, 'Visar 100 av ' + rows.length + '. Välj en källa eller status för att se fler.'); tr2.firstChild.colSpan = 7; body.appendChild(tr2); }
  }
  fetch(URL).then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); }).then(function (t) {
    data = parse(t);
    Array.from(new Set(data.map(function (r) { return r.Source; }))).sort().forEach(function (s) { kalla.appendChild(new Option(s, s)); });
    kalla.onchange = status.onchange = rita;
    rita();
  }).catch(function () {
    body.replaceChildren(); var tr = document.createElement('tr'); cell(tr, 'Ändringsloggen kunde inte hämtas.'); tr.firstChild.colSpan = 7; body.appendChild(tr);
  });
})();
</script>
