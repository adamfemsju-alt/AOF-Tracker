---
title: Generiskt riskregister för cyberhot
---
{%- assign risker = site.data.riskregister.risker | sort: "ordning" -%}
{%- assign logg = site.data.riskregister.andringslogg -%}
{%- assign senaste = logg | first -%}
{%- assign manader = "januari,februari,mars,april,maj,juni,juli,augusti,september,oktober,november,december" | split: "," -%}
{%- capture datum_senaste -%}{%- assign m = senaste.datum | date: "%-m" | minus: 1 -%}{{ senaste.datum | date: "%-d" }} {{ manader[m] }} {{ senaste.datum | date: "%Y" }}{%- endcapture -%}
{%- assign kontr = site.data.riskregister.status.kontrollerad -%}
{%- capture datum_kontr -%}{%- assign m = kontr | date: "%-m" | minus: 1 -%}{{ kontr | date: "%-d" }} {{ manader[m] }} {{ kontr | date: "%Y" }}{%- endcapture -%}
{%- assign antal = risker | size -%}
{%- assign h0 = risker | where_exp: "r", "r.riskvarde >= 12" | size -%}
{%- assign l0 = risker | where_exp: "r", "r.riskvarde <= 4" | size -%}
{%- assign m0 = antal | minus: h0 | minus: l0 -%}
{%- assign h1 = risker | where_exp: "r", "r.efter_atgarder_varde >= 12" | size -%}
{%- assign l1 = risker | where_exp: "r", "r.efter_atgarder_varde <= 4" | size -%}
{%- assign m1 = antal | minus: h1 | minus: l1 -%}
{%- assign h2 = risker | where_exp: "r", "r.efter_cis_varde >= 12" | size -%}
{%- assign l2 = risker | where_exp: "r", "r.efter_cis_varde <= 4" | size -%}
{%- assign m2 = antal | minus: h2 | minus: l2 -%}
<style>
.rr-niva-Hög{background:color-mix(in srgb,#C0392B 24%,transparent)}
.rr-niva-Medel{background:color-mix(in srgb,#D4A017 28%,transparent)}
.rr-niva-Låg{background:color-mix(in srgb,#2E8B57 24%,transparent)}
.rr-ny{background:color-mix(in srgb,#D4A017 32%,transparent);color:inherit;border-radius:2px;padding:0 1px}
.rr-tal{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-top:28px}
.rr-tal div{background:var(--yta);border:1px solid var(--ram);border-radius:10px;padding:16px 18px}
.rr-tal p{margin:0;font-size:13px;color:var(--dampad)}
.rr-tal strong{display:block;font-size:34px;font-weight:600;line-height:1.2;margin:4px 0;font-variant-numeric:tabular-nums}
.rr-matriser{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px}
.rr-matriser figure{margin:0;background:var(--yta);border:1px solid var(--ram);border-radius:10px;padding:14px}
.rr-matriser figcaption{font-size:14px;font-weight:600;margin-bottom:8px;color:var(--text)}
.rr-mx{display:grid;grid-template-columns:1.8em repeat(5,1fr);gap:2px;font-size:12px}
.rr-mx span{display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:2px;min-height:34px;border-radius:4px;text-align:center;font-weight:600;color:var(--text);font-variant-numeric:tabular-nums;padding:2px}
.rr-mx .rr-h{background:none;color:var(--dampad);font-weight:500;min-height:0}
.rr-hantel{background:var(--yta);border:1px solid var(--ram);border-radius:10px;padding:14px}
.rr-hantel svg{display:block;width:100%;height:auto}
.rr-hantel text{fill:var(--sekundar);font-size:12px;font-family:Inter,system-ui,sans-serif}
.rr-p0{fill:#B03A2E}.rr-p1{fill:#C98A1B}.rr-p2{fill:var(--accent)}
.rr-t td,.rr-t th{font-size:13px}
.rr-t td.c{text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}
.rr-t td.id{font-weight:600;white-space:nowrap}
.rr-t td.bred-cell{min-width:280px}
.rr-t td.mellan{min-width:160px}
.rr-anm{font-size:13px;color:var(--dampad);margin-top:8px}
.rr-anm p{color:var(--dampad)}
.rr-sok{font:inherit;font-size:14px;padding:4px 10px;border:1px solid var(--ram);border-radius:6px;background:var(--yta);color:var(--text);min-width:220px}
details.rr-det{margin-top:14px;border-top:1px solid var(--linje);padding-top:10px}
details.rr-det summary{cursor:pointer;font-weight:600;color:var(--text)}
@media print{.filter{display:none}details.rr-det{display:block}}
</style>

<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Version {{ senaste.version }} · senast ändrat {{ datum_senaste }} · kontrollerat {{ datum_kontr }} · TLP:CLEAR</span></div>
<h1>Generiskt riskregister för cyberhot</h1>
<p class="ingress">Ett riskregister över de cyberhot som bedöms vara mest relevanta för svenska verksamheter, byggt på hotbilden för 2026 och 2027, med bedömningar, föreslagna åtgärder och kvarvarande risk enligt ISO 27001:2022. Det är tänkt som en färdig utgångspunkt för er egen riskanalys och uppdateras automatiskt varje dag utifrån bevakningen på den här sajten.</p>
<p class="ingress"><a href="#anvanda">Så använder du registret</a> · <a href="#topp10">Topp 10 åtgärder</a> · <a href="#register">Till registret</a> · <a href="#andringslogg">Ändringslogg</a> · <a href="{{ '/riskregister.csv' | relative_url }}">Ladda ner som CSV</a> (öppnas direkt i svenska Excel) · <a href="{{ '/riskregister-sannolikhet.html' | relative_url }}">Sannolikhetsmodell</a> · <a href="{{ '/en/risk-register.html' | relative_url }}" hreflang="en" lang="en">In English</a> · <a href="{{ '/fr/registre-des-risques.html' | relative_url }}" hreflang="fr" lang="fr">En français</a></p>
</header>

<div class="rr-tal" markdown="0">
<div><p>Risker i registret</p><strong>{{ antal }}</strong><p>{% assign nya = risker | where_exp: "r", "r.ny_i_version != nil" | sort: "ny_i_version" %}Tillkomna efter första versionen: {% for r in nya %}{{ r.id }}{% unless forloop.last %}, {% endunless %}{% endfor %}</p></div>
<div><p>Höga risker – före åtgärder</p><strong>{{ h0 }}</strong><p>Medel {{ m0 }} · Låg {{ l0 }}</p></div>
<div><p>Höga risker – efter registrets åtgärder</p><strong>{{ h1 }}</strong><p>Medel {{ m1 }} · Låg {{ l1 }}</p></div>
<div><p>Höga risker – efter CIS-safeguards</p><strong>{{ h2 }}</strong><p>Medel {{ m2 }} · Låg {{ l2 }}</p></div>
</div>

<section class="viktigast" markdown="0">
<h2>Om riskregistret</h2>
<p>Underlaget är offentliga lägesbilder från NCSC, ENISA och Säkerhetspolisen, internationella incidentrapporter (Verizon DBIR och Mandiant M-Trends) och den dagliga omvärldsbevakningen på den här sajten.</p>
<p>För vart och ett av de {{ antal }} scenarierna anges vem som ligger bakom hotet, hur sannolikt och allvarligt det är och vilka åtgärder som minskar risken, med hänvisningar till ISO 27001:2022 Annex A och CIS Controls v8. Risken bedöms i en 5×5-matris där riskvärdet är sannolikhet gånger konsekvens, först före åtgärder och sedan efter dem.</p>
<p>Den dagliga uppdateringen jämför registret med dagens fynd om AI-drivna offensiva ramverk, utnyttjade sårbarheter (CISA KEV och ENISA EU KEV), sårbarheter i styrsystem och nya hotrapporter. Ett hot som redan motsvaras av en risk kompletterar den risken; ett hot utan motsvarighet blir en ny risk. Varje ändring redovisas med datum och underlag i <a href="#andringslogg">ändringsloggen</a>, och text som är <mark class="rr-ny">markerad</mark> är ny i den senaste versionen.</p>
<p><strong>Registret är en generell utgångspunkt och inte en bedömning av någon enskild organisation.</strong> Värdena gäller en typisk svensk verksamhet. Hos er kan de vara högre eller lägre beroende på vad ni har, hur exponerade ni är och hur mycket risk ni är beredda att ta. Riskägarna i registret, till exempel IT-chef eller CISO, är exempel på roller.</p>
</section>

<section class="perimeter" id="anvanda" markdown="0">
<h2>Så använder du registret i din verksamhet</h2>
<ol>
<li><strong>Välj ut det som gäller er.</strong> Gå igenom scenarierna och stryk dem som inte är relevanta. Lägg till risker som är särskilda för er verksamhet.</li>
<li><strong>Koppla till era tillgångar.</strong> Kolumnen ”Tillgångar som påverkas” anger vilka typer av system, information och leverantörer som berörs. Peka ut vilka av era egna det gäller.</li>
<li><strong>Gör om bedömningen.</strong> Sätt egna värden för sannolikhet och konsekvens med era egna skalor och er egen riskaptit, eller använd skalorna under <a href="#metod">Metod och avgränsningar</a>. Ta hänsyn till hur exponerade ni är och vilka skydd ni redan har. Ladda gärna ner <a href="{{ '/riskregister.csv' | relative_url }}">CSV-filen</a> och arbeta i ert eget kalkylark. Med <a href="{{ '/riskregister-sannolikhet.html' | relative_url }}">sannolikhetsmodellen</a> kan ni bryta ner sannolikheten i försök per år, andel som lyckas och andel som blir allvarliga, och fylla i egna värden.</li>
<li><strong>Jämför åtgärderna med det ni redan gör.</strong> Gå igenom de föreslagna åtgärderna och notera vad som saknas. Annex A- och CIS-hänvisningarna gör det lätt att föra över resultatet till ert ledningssystem och ert uttalande om tillämplighet. Med <a href="{{ '/mognadsbedomning/' | relative_url }}">mognadsbedömningen</a> kan ni bedöma hur långt varje åtgärd i Bilaga A har kommit mot ert börläge (<a href="{{ '/mognadsbedomning/modell.html' | relative_url }}">guide</a>).</li>
<li><strong>Fatta beslut.</strong> Utse en riskägare för varje risk, prioritera åtgärderna och besluta om behandling: reducera, acceptera, undvika eller dela. Enligt registrets kriterier beslutar ledningen om höga risker och riskägaren om övriga.</li>
<li><strong>Följ upp.</strong> Bedöm den kvarvarande risken på nytt när åtgärderna fungerar i drift. Gå igenom registret minst en gång om året och när hotbilden förändras. Notera vilken version av registret ert beslut bygger på, eftersom registret uppdateras löpande.</li>
</ol>
<h3>För mindre kommuner och myndigheter</h3>
<p>Registret är tänkt att spara det arbete som är svårast för en liten organisation: att omsätta hotbilden till konkreta risker med bedömningar, åtgärder och kopplingar till ISO 27001 och CIS. Flera risker träffar kommuner direkt, till exempel styrsystem för vatten, värme och fastigheter (R06), beroendet av gemensamma it-leverantörer (R09), överbelastningsangrepp mot webbplatser och e-tjänster i samband med val (R05) och bedrägerier mot ekonomifunktionen (R03). Börja med de höga riskerna, fördela ansvaret på de roller som finns hos er och prioritera grundläggande åtgärder som nätfiskeresistent MFA, uppdatering av internetexponerade system, isolerade säkerhetskopior och krav på leverantörer.</p>
<p class="rr-anm">Registret ersätter inte er egen riskanalys och tar inte ställning till vilka lagkrav som gäller för just er, till exempel cybersäkerhetslagen (NIS2) eller säkerhetsskyddslagen. Värdena efter åtgärder är uppskattningar som förutsätter att åtgärderna fungerar i praktiken.</p>
</section>

<h2 id="matriser">Riskmatriser – före och efter åtgärder</h2>
<div class="rr-matriser" markdown="0">
{%- assign steg = "sannolikhet|konsekvens|Före åtgärder;efter_atgarder_s|efter_atgarder_k|Efter registrets åtgärder;efter_cis_s|efter_cis_k|Efter CIS-safeguards" | split: ";" -%}
{%- for st in steg -%}{%- assign f = st | split: "|" -%}
<figure><figcaption>{{ f[2] }}</figcaption><div class="rr-mx" role="img" aria-label="Riskmatris {{ f[2] | downcase }}">
<span class="rr-h">K\S</span>{% for s in (1..5) %}<span class="rr-h">{{ s }}</span>{% endfor %}
{%- for k in (1..5) reversed -%}
<span class="rr-h">{{ k }}</span>
{%- for s in (1..5) -%}{%- assign v = s | times: k -%}{%- if v >= 12 -%}{%- assign nv = "Hög" -%}{%- elsif v >= 5 -%}{%- assign nv = "Medel" -%}{%- else -%}{%- assign nv = "Låg" -%}{%- endif -%}
{%- assign cell = risker | where: f[1], k | where: f[0], s -%}
<span class="rr-niva-{{ nv }}">{% for r in cell %}{{ r.id }}{% unless forloop.last %} {% endunless %}{% endfor %}</span>
{%- endfor -%}
{%- endfor -%}
</div></figure>
{%- endfor -%}
</div>
<p class="rr-anm">Kolumner: sannolikhet 1 (mycket låg) – 5 (mycket hög). Rader: konsekvens 5 (allvarlig) överst – 1 (försumbar). Hög 12–25 · Medel 5–10 · Låg 1–4.</p>

<h2 id="riskvarden">Riskvärde per risk</h2>
{%- assign rader = risker | size -%}
{%- assign hojd = rader | times: 22 | plus: 70 -%}
{%- assign axely = rader | times: 22 | plus: 40 -%}
<div class="rr-hantel" markdown="0">
<svg viewBox="0 0 760 {{ hojd }}" role="img" aria-label="Riskvärde per risk före åtgärder, efter registrets åtgärder och efter CIS-safeguards">
<rect x="50" y="34" width="112" height="{{ rader | times: 22 }}" fill="#2E8B57" opacity=".08"/>
<rect x="162" y="34" width="182" height="{{ rader | times: 22 }}" fill="#D4A017" opacity=".08"/>
<rect x="344" y="34" width="406" height="{{ rader | times: 22 }}" fill="#C0392B" opacity=".08"/>
<circle cx="56" cy="14" r="5" class="rr-p0"/><text x="66" y="18">Före åtgärder</text>
<circle cx="186" cy="14" r="5" class="rr-p1"/><text x="196" y="18">Efter registrets åtgärder</text>
<circle cx="376" cy="14" r="5" class="rr-p2"/><text x="386" y="18">Efter CIS-safeguards</text>
{%- for r in risker -%}
{%- assign y = forloop.index0 | times: 22 | plus: 45 -%}
{%- assign x0 = r.riskvarde | times: 28 | plus: 50 -%}
{%- assign x1 = r.efter_atgarder_varde | times: 28 | plus: 50 -%}
{%- assign x2 = r.efter_cis_varde | times: 28 | plus: 50 -%}
<g><title>{{ r.id }}: före {{ r.riskvarde }}, efter åtgärder {{ r.efter_atgarder_varde }}, efter CIS {{ r.efter_cis_varde }}</title>
<text x="6" y="{{ y | plus: 4 }}">{{ r.id }}</text>
<line x1="{{ x2 }}" x2="{{ x0 }}" y1="{{ y }}" y2="{{ y }}" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<circle cx="{{ x2 }}" cy="{{ y }}" r="5" class="rr-p2"/><circle cx="{{ x1 }}" cy="{{ y }}" r="5" class="rr-p1"/><circle cx="{{ x0 }}" cy="{{ y }}" r="6" class="rr-p0"/></g>
{%- endfor -%}
<line x1="50" x2="750" y1="{{ axely }}" y2="{{ axely }}" stroke="currentColor" stroke-opacity=".4"/>
{%- assign ticks = "0,5,10,12,15,20,25" | split: "," -%}
{%- for t in ticks -%}{%- assign tx = t | plus: 0 | times: 28 | plus: 50 -%}<text x="{{ tx }}" y="{{ axely | plus: 16 }}" text-anchor="middle">{{ t }}</text>{%- endfor -%}
<text x="750" y="{{ hojd | minus: 2 }}" text-anchor="end">Riskvärde (S × K)</text>
</svg>
</div>
{%- assign hogacis = risker | where_exp: "r", "r.efter_cis_varde >= 12" -%}
<p class="rr-anm">Höga även efter CIS-safeguards: {% for r in hogacis %}{{ r.id }}{% unless forloop.last %}, {% endunless %}{% endfor %}.</p>

{% assign t10 = site.data.riskregister.topp10 %}
{% if t10 and t10.topp10 %}
<h2 id="topp10">Topp 10 åtgärder</h2>
<p>De tio ISO 27002-kontroller som berör störst del av registrets samlade risk, med konkreta åtgärder, motsvarande CIS-safeguards och de tillgångar som skyddas. Börja här om ni vill få mest riskminskning för insatsen.</p>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t" id="rr-topp10">
<thead><tr><th>#</th><th>ISO 27002</th><th>Åtgärd</th><th>CIS Controls v8</th><th>Tillgångar som skyddas</th><th>Risker som minskar</th><th>Andel av samlad risk</th></tr></thead>
<tbody>
{%- for t in t10.topp10 -%}
<tr>
<td class="c">{{ t.plats }}</td>
<td class="mellan"><strong>{{ t.iso27002 | escape }}</strong><br>{{ t.namn | escape }}</td>
<td class="bred-cell">{{ t.atgard | escape }}</td>
<td class="mellan">{{ t.cis_safeguards | escape }}</td>
<td class="mellan">{{ t.tillgangar | escape }}</td>
<td class="mellan">{{ t.risker | escape }}<br><span class="rr-anm">varav höga: {{ t.antal_hoga }}</span></td>
<td class="c"><strong>{{ t.andel_av_samlad_risk }} %</strong></td>
</tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">{{ t10.forklaring | escape }} Kontrollernas namn och åtgärdstexterna är egna sammanfattningar, inte citat ur standarderna.</p>
{% endif %}

<h2 id="register">Riskregister – bedömning och behandling</h2>
<div class="filter" markdown="0">
<label>Nivå <select id="rr-niva"><option value="">Alla nivåer</option><option>Hög</option><option>Medel</option><option>Låg</option></select></label>
<label>Riskägare <select id="rr-agare"><option value="">Alla riskägare</option>{% assign agare = risker | map: "riskagare" | uniq | sort %}{% for a in agare %}<option>{{ a | escape }}</option>{% endfor %}</select></label>
<input class="rr-sok" id="rr-sok" type="search" placeholder="Sök, t.ex. ransomware eller leverantör" aria-label="Sök i registret">
<span id="rr-antal" class="rr-anm"></span>
</div>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t" id="rr-register">
<thead><tr><th>ID</th><th>Riskscenario</th><th>Hotaktör</th><th>S</th><th>K</th><th>Värde</th><th>Nivå</th><th>Behandling</th><th>Föreslagna åtgärder</th><th>Annex A</th><th>Riskägare</th></tr></thead>
<tbody>
{%- for r in risker -%}
<tr data-niva="{{ r.niva }}" data-agare="{{ r.riskagare | escape }}" data-sok="{{ r.id | append: ' ' | append: r.riskscenario | append: ' ' | append: r.hotaktor | append: ' ' | append: r.atgarder | append: ' ' | append: r.annex_a | strip_html | downcase | escape }}">
<td class="id">{{ r.id }}</td>
<td class="bred-cell">{{ r.riskscenario | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td class="mellan">{{ r.hotaktor | escape }}</td>
<td class="c">{{ r.sannolikhet }}</td><td class="c">{{ r.konsekvens }}</td><td class="c">{{ r.riskvarde }}</td>
<td class="c rr-niva-{{ r.niva }}"><strong>{{ r.niva }}</strong></td>
<td>{{ r.behandling | escape }}</td>
<td class="bred-cell">{{ r.atgarder | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td class="mellan">{{ r.annex_a | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td>{{ r.riskagare | escape }}</td>
</tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">Sorterat efter riskvärde. S = sannolikhet, K = konsekvens (1–5).</p>

<h2 id="kvarvarande">Kvarvarande risk och acceptans</h2>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t">
<thead><tr><th>ID</th><th>Före</th><th>Kvarvarande risk</th><th>Efter åtgärder</th><th>Kompletterande CIS-safeguards (CIS Controls v8)</th><th>Efter CIS</th><th>Acceptans beslutas av</th></tr></thead>
<tbody>
{%- for r in risker -%}
<tr>
<td class="id">{{ r.id }}</td>
<td class="c rr-niva-{{ r.niva }}">{{ r.sannolikhet }}×{{ r.konsekvens }} = <strong>{{ r.riskvarde }}</strong></td>
<td class="bred-cell">{{ r.kvarvarande_risk | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td class="c rr-niva-{{ r.efter_atgarder_niva }}">{{ r.efter_atgarder_s }}×{{ r.efter_atgarder_k }} = <strong>{{ r.efter_atgarder_varde }}</strong></td>
<td class="mellan">{{ r.cis_safeguards | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td class="c rr-niva-{{ r.efter_cis_niva }}">{{ r.efter_cis_s }}×{{ r.efter_cis_k }} = <strong>{{ r.efter_cis_varde }}</strong></td>
<td class="mellan">{{ r.acceptans | escape }}</td>
</tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">Acceptans enligt ISO 27001 kap. 6.1.3 f. Risker som var höga före åtgärder och inte når låg beslutas av ledningen; övriga medelrisker accepteras av riskägaren med dokumenterad motivering. Där mappningen saknar safeguard för en Annex A-kontroll (omappad) krävs åtgärder utanför CIS.</p>

<h2 id="kallor">Tillgångar, sårbarheter och källor</h2>
{%- assign efter_id = risker | sort: "id" -%}
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t">
<thead><tr><th>ID</th><th>Tillgångar som påverkas</th><th>Sårbarhet</th><th>KIA</th><th>NCSC 2026/2027</th><th>ENISA ETL 2026</th><th>Övriga källor</th></tr></thead>
<tbody>
{%- for r in efter_id -%}
<tr>
<td class="id">{{ r.id }}</td>
<td class="mellan">{{ r.tillgangar | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td class="bred-cell">{{ r.sarbarhet | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td class="c">{{ r.kia | escape }}</td><td>{{ r.ncsc | escape }}</td><td>{{ r.enisa | escape }}</td>
<td>{{ r.ovriga_kallor | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
</tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">KIA = konfidentialitet, integritet, tillgänglighet. Sidhänvisningar avser rapporternas tryckta sidnummer. DBIR = Verizon Data Breach Investigations Report 2026; M-Trends = Mandiant M-Trends 2026; Säpo = Säkerhetspolisen 2025–2026; CTI = den dagliga CTI-bevakningen på den här sajten. * R19 bygger främst på CTI-bevakningen; ENISA s. 15–17 avser AI-trender i allmänhet.</p>

<h2 id="andringslogg">Ändringslogg</h2>
<div class="filter" markdown="0">
<label>Version <select id="rr-version"><option value="">Alla versioner</option>{% assign versioner = logg | map: "version" | uniq %}{% for v in versioner %}<option value="{{ v }}">Version {{ v }}</option>{% endfor %}</select></label>
</div>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t" id="rr-logg">
<thead><tr><th>Version</th><th>Datum</th><th>Risk</th><th>Ändring</th><th>Underlag</th></tr></thead>
<tbody>
{%- for r in logg -%}
<tr data-version="{{ r.version }}"><td class="c">{{ r.version }}</td><td class="c">{{ r.datum | default: "–" }}</td><td class="id">{{ r.risk | escape }}</td><td class="bred-cell">{{ r.andring | escape }}</td><td class="bred-cell">{{ r.underlag | escape }}</td></tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">Version 2 byggde på ENISA Threat Landscape 2026, version 5 på Verizon DBIR, Mandiant M-Trends och Säpo, och från version 6 sker uppdateringarna utifrån den dagliga bevakningen. Ej tillagt: fysiska hot mot personer i kryptobranschen (ENISA) och fysiskt sabotage via rekryterade ombud (Säpo). Det senare ligger utanför registrets omfattning men bör hanteras i verksamhetens övriga säkerhetsskydd.</p>

<h2 id="metod">Metod och avgränsningar</h2>
<details class="rr-det" markdown="0">
<summary>Skalor och kriterier för riskacceptans</summary>
<div class="tabell" style="margin-top:10px"><table class="rr-t">
<thead><tr><th>Nivå</th><th>Sannolikhet</th><th>Konsekvens</th></tr></thead>
<tbody>
<tr><td class="c">1</td><td><strong>Mycket låg</strong> – inte förväntad inom fem år; kräver en kvalificerad aktör som riktar in sig specifikt på er.</td><td><strong>Försumbar</strong> – ingen märkbar påverkan på leveranser; ingen känslig information röjs.</td></tr>
<tr><td class="c">2</td><td><strong>Låg</strong> – kan inträffa inom 3–5 år; ovanligt men förekommer mot liknande verksamheter.</td><td><strong>Liten</strong> – kortare störning (timmar); begränsad ekonomisk skada eller merarbete.</td></tr>
<tr><td class="c">3</td><td><strong>Medelhög</strong> – kan inträffa inom 1–3 år; har drabbat liknande verksamheter i Sverige, Norden eller EU.</td><td><strong>Måttlig</strong> – störning i viktiga tjänster upp till ett dygn; begränsat röjande av intern information; märkbar ekonomisk skada.</td></tr>
<tr><td class="c">4</td><td><strong>Hög</strong> – förväntas inom ett år; vanlig angreppsmetod mot svenska verksamheter.</td><td><strong>Betydande</strong> – avbrott i viktiga tjänster (dagar), röjande av känslig information eller personuppgifter, rapporteringspliktig incident.</td></tr>
<tr><td class="c">5</td><td><strong>Mycket hög</strong> – pågår redan eller förväntas flera gånger per år.</td><td><strong>Allvarlig</strong> – långvarigt avbrott i samhällsviktiga funktioner, fysisk påverkan, omfattande informationsläckage, viten eller allvarlig förtroendeskada.</td></tr>
</tbody></table></div>
<ul>
<li><strong>Hög (12–25):</strong> ska behandlas. Beslut om åtgärder eller acceptans av kvarstående risk fattas av ledningen.</li>
<li><strong>Medel (5–10):</strong> behandlas inom planerad tid, eller accepteras formellt av riskägaren med dokumenterad motivering.</li>
<li><strong>Låg (1–4):</strong> kan accepteras av riskägaren; följs upp vid årlig riskanalys.</li>
<li>Behandlingsalternativ: reducera, acceptera, undvika, dela.</li>
</ul>
</details>
<details class="rr-det" markdown="0">
<summary>Avgränsning mellan närliggande risker</summary>
<ul>
<li><strong>R02 / R03:</strong> R02 gäller stulna inloggningar och sessioner som ger åtkomst till system; R03 gäller att personer luras att betala eller lämna ut betalningsuppgifter.</li>
<li><strong>R02 / R18:</strong> device code-nätfiske mot verksamhetskonton hör till R02; kapning av mobila meddelandetjänster och skadlig kod i mobilen hör till R18.</li>
<li><strong>R06 / R08:</strong> R06 gäller intrång i OT via internetexponering (främst hacktivister); R08 gäller statligt, förberett destruktivt angrepp mot hela it- och OT-miljön.</li>
<li><strong>R04 / R15:</strong> R04 gäller system som angripare använder för att ta sig in; R15 gäller egna enheter som kapas och används mot andra.</li>
<li><strong>R13 / R14:</strong> R13 gäller medarbetares okontrollerade AI-användning; R14 gäller godkända AI-system och agenter som missbrukas eller angrips, samt legitima AI-agenter som angripare installerar på klienter.</li>
<li><strong>R05 / R11:</strong> båda drivs av hacktivister, men R05 gäller tillgänglighet och R11 innehåll och förtroende.</li>
<li><strong>R19 / R01, R02, R04:</strong> R01, R02 och R04 gäller intrångsvägarna och deras följder; R19 gäller att angreppet automatiseras och drivs i maskinhastighet, så att detektion och respons måste fungera utan manuell fördröjning.</li>
<li><strong>R09 / R10:</strong> R09 gäller leverantörers tjänster och fjärråtkomst; R10 gäller kod och tillägg som förs in i den egna utvecklingsmiljön.</li>
</ul>
</details>
<details class="rr-det" markdown="0">
<summary>Övergång från 4×4 till 5×5 (version 3)</summary>
<p>Varje risk bedömdes på nytt mot de 5-gradiga skalorna i stället för att räknas om mekaniskt. Ingen risk bytte nivå vid övergången. R13 har därefter höjts i version 5, och R19 tillkom i version 6 och bedömdes direkt i 5×5.</p>
<div class="tabell"><table class="rr-t">
<thead><tr><th>Risk</th><th>4×4 (S×K)</th><th>5×5 (S×K)</th><th>Motivering</th></tr></thead>
<tbody>
{%- for r in site.data.riskregister.overgang -%}
<tr><td class="id">{{ r.risk }}</td><td>{{ r.matris_4x4 }}</td><td>{{ r.matris_5x5 }}</td><td>{{ r.motivering | escape }}</td></tr>
{%- endfor -%}
</tbody></table></div>
</details>

<script>
(function () {
  var niva = document.getElementById('rr-niva'), agare = document.getElementById('rr-agare'),
      sok = document.getElementById('rr-sok'), antal = document.getElementById('rr-antal'),
      rader = document.querySelectorAll('#rr-register tbody tr');
  function filtrera() {
    var n = niva.value, a = agare.value, q = sok.value.trim().toLowerCase(), synliga = 0;
    rader.forEach(function (tr) {
      var visa = (!n || tr.dataset.niva === n) && (!a || tr.dataset.agare === a) && (!q || tr.dataset.sok.indexOf(q) !== -1);
      tr.hidden = !visa; if (visa) synliga++;
    });
    antal.textContent = 'Visar ' + synliga + ' av ' + rader.length + ' risker';
  }
  if (niva && agare && sok) { niva.addEventListener('change', filtrera); agare.addEventListener('change', filtrera); sok.addEventListener('input', filtrera); filtrera(); }
  var ver = document.getElementById('rr-version'), loggrader = document.querySelectorAll('#rr-logg tbody tr');
  if (ver) ver.addEventListener('change', function () {
    loggrader.forEach(function (tr) { tr.hidden = !!ver.value && tr.dataset.version !== ver.value; });
  });
})();
</script>
