---
title: Generic cyber threat risk register
layout: intl
lang: en
original: riskregister.md
---
{%- assign d = site.data.riskregister.en -%}
{%- assign risker = d.risker | sort: "ordning" -%}
{%- assign logg = d.andringslogg -%}
{%- assign senaste = logg | first -%}
{%- assign kontr = site.data.riskregister.status.kontrollerad -%}
{%- capture datum_senaste -%}{{ senaste.datum | date: "%-d %B %Y" }}{%- endcapture -%}
{%- capture datum_kontr -%}{{ kontr | date: "%-d %B %Y" }}{%- endcapture -%}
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
{%- assign nivanamn = "Hög:High,Medel:Medium,Låg:Low" | split: "," -%}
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
<div class="meta"><span>AOF-Tracker</span><span>Version {{ senaste.version }} · last changed {{ datum_senaste }} · checked {{ datum_kontr }} · TLP:CLEAR</span></div>
<h1>Generic cyber threat risk register</h1>
<p class="ingress">A risk register of the cyber threats judged most relevant to Swedish organisations, based on the threat landscape for 2026 and 2027, with assessments, suggested measures and residual risk according to ISO 27001:2022. It is meant as a ready-made starting point for your own risk assessment and is updated automatically every day based on the monitoring on this site.</p>
<p class="ingress"><a href="#anvanda">How to use the register</a> · <a href="#topp10">Top 10 measures</a> · <a href="#register">The register</a> · <a href="#andringslogg">Change log</a> · <a href="{{ '/en/risk-register.csv' | relative_url }}">Download as CSV</a></p>
<p class="rr-anm">This page translates the Swedish register, which is authoritative. The translation is updated together with the Swedish version every day.</p>
</header>

<div class="rr-tal" markdown="0">
<div><p>Risks in the register</p><strong>{{ antal }}</strong><p>{% assign nya = risker | where_exp: "r", "r.ny_i_version != nil" | sort: "ny_i_version" %}Added after the first version: {% for r in nya %}{{ r.id }}{% unless forloop.last %}, {% endunless %}{% endfor %}</p></div>
<div><p>High risks – before measures</p><strong>{{ h0 }}</strong><p>Medium {{ m0 }} · Low {{ l0 }}</p></div>
<div><p>High risks – after the register's measures</p><strong>{{ h1 }}</strong><p>Medium {{ m1 }} · Low {{ l1 }}</p></div>
<div><p>High risks – after CIS safeguards</p><strong>{{ h2 }}</strong><p>Medium {{ m2 }} · Low {{ l2 }}</p></div>
</div>

<section class="viktigast" markdown="0">
<h2>About the risk register</h2>
<p>It is based on public threat assessments from the Swedish NCSC, ENISA and the Swedish Security Service (Säpo), international incident reports (Verizon DBIR and Mandiant M-Trends) and the daily monitoring on this site.</p>
<p>For each of the {{ antal }} scenarios, the register states who is behind the threat, how likely and how serious it is, and which measures reduce the risk, with references to ISO 27001:2022 Annex A and CIS Controls v8. Risk is assessed in a 5×5 matrix where the risk value is likelihood times consequence, first before measures and then after them.</p>
<p>The daily update compares the register with the day's findings on AI-driven offensive frameworks, exploited vulnerabilities (CISA KEV and ENISA EU KEV), vulnerabilities in industrial control systems and new threat reports. A threat that already matches a risk extends that risk; a threat without a match becomes a new risk. Every change is recorded with date and evidence in the <a href="#andringslogg">change log</a>, and text that is <mark class="rr-ny">highlighted</mark> is new in the latest version.</p>
<p><strong>The register is a general starting point and not an assessment of any particular organisation.</strong> The values apply to a typical Swedish organisation. In yours they may be higher or lower depending on what you have, how exposed you are and how much risk you are prepared to take. The risk owners in the register, such as Head of IT or CISO, are example roles.</p>
</section>

<section class="perimeter" id="anvanda" markdown="0">
<h2>How to use the register in your organisation</h2>
<ol>
<li><strong>Select what applies to you.</strong> Go through the scenarios and remove those that are not relevant. Add risks that are specific to your organisation.</li>
<li><strong>Link to your assets.</strong> The column “Affected assets” lists the types of systems, information and suppliers involved. Identify which of your own are concerned.</li>
<li><strong>Redo the assessment.</strong> Set your own values for likelihood and consequence using your own scales and risk appetite, or use the scales under <a href="#metod">Method and scope</a>. Take into account how exposed you are and what protection you already have. Feel free to download the <a href="{{ '/en/risk-register.csv' | relative_url }}">CSV file</a> and work in your own spreadsheet.</li>
<li><strong>Compare the measures with what you already do.</strong> Go through the suggested measures and note what is missing. The Annex A and CIS references make it easy to carry the result over to your management system and Statement of Applicability. With the <a href="{{ '/mognadsbedomning/' | relative_url }}" hreflang="sv">maturity assessment</a> (in Swedish) you can assess how far each Annex A control has come towards your target level.</li>
<li><strong>Decide.</strong> Appoint a risk owner for each risk, prioritise the measures and decide on treatment: mitigate, accept, avoid or share. Under the register's criteria, top management decides on high risks and the risk owner on the others.</li>
<li><strong>Follow up.</strong> Reassess the residual risk once the measures work in operation. Review the register at least once a year and whenever the threat landscape changes. Note which version of the register your decision is based on, since the register is updated continuously.</li>
</ol>
<h3>For smaller municipalities and agencies</h3>
<p>The register is meant to save the work that is hardest for a small organisation: turning the threat landscape into concrete risks with assessments, measures and links to ISO 27001 and CIS. Several risks affect municipalities directly, for example control systems for water, heating and buildings (R06), dependence on shared IT suppliers (R09), denial-of-service attacks against websites and e-services around elections (R05) and fraud against the finance function (R03). Start with the high risks, assign responsibility to the roles you have, and prioritise basic measures such as phishing-resistant MFA, updating internet-facing systems, isolated backups and requirements on suppliers.</p>
<p class="rr-anm">The register does not replace your own risk assessment and does not take a position on which legal requirements apply to you, for example the Swedish Cybersecurity Act (NIS2) or the Protective Security Act. The values after measures are estimates that assume the measures work in practice.</p>
</section>

<h2 id="matriser">Risk matrices – before and after measures</h2>
<div class="rr-matriser" markdown="0">
{%- assign steg = "sannolikhet|konsekvens|Before measures;efter_atgarder_s|efter_atgarder_k|After the register's measures;efter_cis_s|efter_cis_k|After CIS safeguards" | split: ";" -%}
{%- for st in steg -%}{%- assign f = st | split: "|" -%}
<figure><figcaption>{{ f[2] }}</figcaption><div class="rr-mx" role="img" aria-label="Risk matrix {{ f[2] | downcase }}">
<span class="rr-h">C\L</span>{% for s in (1..5) %}<span class="rr-h">{{ s }}</span>{% endfor %}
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
<p class="rr-anm">Columns: likelihood (L) 1 (very low) – 5 (very high). Rows: consequence (C) 5 (severe) at the top – 1 (negligible). High 12–25 · Medium 5–10 · Low 1–4.</p>

<h2 id="riskvarden">Risk value per risk</h2>
{%- assign rader = risker | size -%}
{%- assign hojd = rader | times: 22 | plus: 70 -%}
{%- assign axely = rader | times: 22 | plus: 40 -%}
<div class="rr-hantel" markdown="0">
<svg viewBox="0 0 760 {{ hojd }}" role="img" aria-label="Risk value per risk before measures, after the register's measures and after CIS safeguards">
<rect x="50" y="34" width="112" height="{{ rader | times: 22 }}" fill="#2E8B57" opacity=".08"/>
<rect x="162" y="34" width="182" height="{{ rader | times: 22 }}" fill="#D4A017" opacity=".08"/>
<rect x="344" y="34" width="406" height="{{ rader | times: 22 }}" fill="#C0392B" opacity=".08"/>
<circle cx="56" cy="14" r="5" class="rr-p0"/><text x="66" y="18">Before measures</text>
<circle cx="186" cy="14" r="5" class="rr-p1"/><text x="196" y="18">After the register's measures</text>
<circle cx="406" cy="14" r="5" class="rr-p2"/><text x="416" y="18">After CIS safeguards</text>
{%- for r in risker -%}
{%- assign y = forloop.index0 | times: 22 | plus: 45 -%}
{%- assign x0 = r.riskvarde | times: 28 | plus: 50 -%}
{%- assign x1 = r.efter_atgarder_varde | times: 28 | plus: 50 -%}
{%- assign x2 = r.efter_cis_varde | times: 28 | plus: 50 -%}
<g><title>{{ r.id }}: before {{ r.riskvarde }}, after measures {{ r.efter_atgarder_varde }}, after CIS {{ r.efter_cis_varde }}</title>
<text x="6" y="{{ y | plus: 4 }}">{{ r.id }}</text>
<line x1="{{ x2 }}" x2="{{ x0 }}" y1="{{ y }}" y2="{{ y }}" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<circle cx="{{ x2 }}" cy="{{ y }}" r="5" class="rr-p2"/><circle cx="{{ x1 }}" cy="{{ y }}" r="5" class="rr-p1"/><circle cx="{{ x0 }}" cy="{{ y }}" r="6" class="rr-p0"/></g>
{%- endfor -%}
<line x1="50" x2="750" y1="{{ axely }}" y2="{{ axely }}" stroke="currentColor" stroke-opacity=".4"/>
{%- assign ticks = "0,5,10,12,15,20,25" | split: "," -%}
{%- for t in ticks -%}{%- assign tx = t | plus: 0 | times: 28 | plus: 50 -%}<text x="{{ tx }}" y="{{ axely | plus: 16 }}" text-anchor="middle">{{ t }}</text>{%- endfor -%}
<text x="750" y="{{ hojd | minus: 2 }}" text-anchor="end">Risk value (L × C)</text>
</svg>
</div>
{%- assign hogacis = risker | where_exp: "r", "r.efter_cis_varde >= 12" -%}
<p class="rr-anm">Still high after CIS safeguards: {% for r in hogacis %}{{ r.id }}{% unless forloop.last %}, {% endunless %}{% endfor %}.</p>

{% assign t10 = d.topp10 %}
{% if t10 and t10.topp10 %}
<h2 id="topp10">Top 10 measures</h2>
<p>The ten ISO 27002 controls that cover the largest share of the register's total risk, with concrete measures, corresponding CIS safeguards and the assets they protect. Start here if you want the most risk reduction for the effort.</p>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t" id="rr-topp10">
<thead><tr><th>#</th><th>ISO 27002</th><th>Measure</th><th>CIS Controls v8</th><th>Assets protected</th><th>Risks reduced</th><th>Share of total risk</th></tr></thead>
<tbody>
{%- for t in t10.topp10 -%}
<tr>
<td class="c">{{ t.plats }}</td>
<td class="mellan"><strong>{{ t.iso27002 | escape }}</strong><br>{{ t.namn | escape }}</td>
<td class="bred-cell">{{ t.atgard | escape }}</td>
<td class="mellan">{{ t.cis_safeguards | escape }}</td>
<td class="mellan">{{ t.tillgangar | escape }}</td>
<td class="mellan">{{ t.risker | escape }}<br><span class="rr-anm">of which high: {{ t.antal_hoga }}</span></td>
<td class="c"><strong>{{ t.andel_av_samlad_risk }} %</strong></td>
</tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">{{ t10.forklaring | escape }} Control names and measure texts are our own summaries, not quotations from the standards.</p>
{% endif %}

<h2 id="register">Risk register – assessment and treatment</h2>
<div class="filter" markdown="0">
<label>Level <select id="rr-niva"><option value="">All levels</option><option value="Hög">High</option><option value="Medel">Medium</option><option value="Låg">Low</option></select></label>
<label>Risk owner <select id="rr-agare"><option value="">All risk owners</option>{% assign agare = risker | map: "riskagare" | uniq | sort %}{% for a in agare %}<option>{{ a | escape }}</option>{% endfor %}</select></label>
<input class="rr-sok" id="rr-sok" type="search" placeholder="Search, e.g. ransomware or supplier" aria-label="Search the register">
<span id="rr-antal" class="rr-anm"></span>
</div>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t" id="rr-register">
<thead><tr><th>ID</th><th>Risk scenario</th><th>Threat actor</th><th>L</th><th>C</th><th>Value</th><th>Level</th><th>Treatment</th><th>Suggested measures</th><th>Annex A</th><th>Risk owner</th></tr></thead>
<tbody>
{%- for r in risker -%}
{%- capture nv -%}{%- for p in nivanamn -%}{%- assign q = p | split: ":" -%}{%- if q[0] == r.niva -%}{{ q[1] }}{%- endif -%}{%- endfor -%}{%- endcapture -%}
<tr data-niva="{{ r.niva }}" data-agare="{{ r.riskagare | escape }}" data-sok="{{ r.id | append: ' ' | append: r.riskscenario | append: ' ' | append: r.hotaktor | append: ' ' | append: r.atgarder | append: ' ' | append: r.annex_a | strip_html | downcase | escape }}">
<td class="id">{{ r.id }}</td>
<td class="bred-cell">{{ r.riskscenario | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td class="mellan">{{ r.hotaktor | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td class="c">{{ r.sannolikhet }}</td><td class="c">{{ r.konsekvens }}</td><td class="c">{{ r.riskvarde }}</td>
<td class="c rr-niva-{{ r.niva }}"><strong>{{ nv }}</strong></td>
<td>{{ r.behandling | escape }}</td>
<td class="bred-cell">{{ r.atgarder | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td class="mellan">{{ r.annex_a | replace: 'Kap.', 'Clauses' | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td>{{ r.riskagare | escape }}</td>
</tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">Sorted by risk value. L = likelihood, C = consequence (1–5).</p>

<h2 id="kvarvarande">Residual risk and acceptance</h2>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t">
<thead><tr><th>ID</th><th>Before</th><th>Residual risk</th><th>After measures</th><th>Additional CIS safeguards (CIS Controls v8)</th><th>After CIS</th><th>Acceptance decided by</th></tr></thead>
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
<p class="rr-anm">Acceptance according to ISO 27001 clause 6.1.3 f. Risks that were high before measures and do not reach low are decided by top management; other medium risks are accepted by the risk owner with a documented justification. Where the mapping has no safeguard for an Annex A control (unmapped), measures outside CIS are needed.</p>

<h2 id="kallor">Assets, vulnerabilities and sources</h2>
{%- assign efter_id = risker | sort: "id" -%}
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t">
<thead><tr><th>ID</th><th>Affected assets</th><th>Vulnerability</th><th>CIA</th><th>NCSC 2026/2027</th><th>ENISA ETL 2026</th><th>Other sources</th></tr></thead>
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
<p class="rr-anm">CIA = confidentiality, integrity, availability. Page references are to the reports' printed page numbers. NCSC = the Swedish NCSC's threat assessment 2026/2027; DBIR = Verizon Data Breach Investigations Report 2026; M-Trends = Mandiant M-Trends 2026; Säpo = the Swedish Security Service 2025–2026; CTI = the daily CTI watch on this site. * R19 is based mainly on the CTI watch; ENISA p. 15–17 refers to AI trends in general.</p>

<h2 id="andringslogg">Change log</h2>
<div class="filter" markdown="0">
<label>Version <select id="rr-version"><option value="">All versions</option>{% assign versioner = logg | map: "version" | uniq %}{% for v in versioner %}<option value="{{ v }}">Version {{ v }}</option>{% endfor %}</select></label>
</div>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t" id="rr-logg">
<thead><tr><th>Version</th><th>Date</th><th>Risk</th><th>Change</th><th>Evidence</th></tr></thead>
<tbody>
{%- for r in logg -%}
<tr data-version="{{ r.version }}"><td class="c">{{ r.version }}</td><td class="c">{{ r.datum | default: "–" }}</td><td class="id">{{ r.risk | escape }}</td><td class="bred-cell">{{ r.andring | escape }}</td><td class="bred-cell">{{ r.underlag | escape }}</td></tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">Version 2 was based on ENISA Threat Landscape 2026, version 5 on Verizon DBIR, Mandiant M-Trends and Säpo, and from version 6 the updates come from the daily monitoring. Not included: physical threats to people in the crypto sector (ENISA) and physical sabotage through recruited proxies (Säpo). The latter is outside the register's scope but should be handled in the organisation's other protective security work.</p>

<h2 id="metod">Method and scope</h2>
<details class="rr-det" markdown="0">
<summary>Scales and risk acceptance criteria</summary>
<div class="tabell" style="margin-top:10px"><table class="rr-t">
<thead><tr><th>Level</th><th>Likelihood</th><th>Consequence</th></tr></thead>
<tbody>
<tr><td class="c">1</td><td><strong>Very low</strong> – not expected within five years; requires a skilled actor specifically targeting you.</td><td><strong>Negligible</strong> – no noticeable impact on services; no sensitive information disclosed.</td></tr>
<tr><td class="c">2</td><td><strong>Low</strong> – may occur within 3–5 years; uncommon but seen against similar organisations.</td><td><strong>Minor</strong> – short disruption (hours); limited financial damage or extra work.</td></tr>
<tr><td class="c">3</td><td><strong>Moderate</strong> – may occur within 1–3 years; has affected similar organisations in Sweden, the Nordics or the EU.</td><td><strong>Moderate</strong> – disruption of important services for up to a day; limited disclosure of internal information; noticeable financial damage.</td></tr>
<tr><td class="c">4</td><td><strong>High</strong> – expected within a year; a common attack method against Swedish organisations.</td><td><strong>Significant</strong> – outage of important services (days), disclosure of sensitive information or personal data, reportable incident.</td></tr>
<tr><td class="c">5</td><td><strong>Very high</strong> – already happening or expected several times a year.</td><td><strong>Severe</strong> – prolonged outage of critical societal functions, physical impact, extensive data leakage, fines or serious loss of trust.</td></tr>
</tbody></table></div>
<ul>
<li><strong>High (12–25):</strong> must be treated. Decisions on measures or acceptance of remaining risk are taken by top management.</li>
<li><strong>Medium (5–10):</strong> treated within a planned time, or formally accepted by the risk owner with a documented justification.</li>
<li><strong>Low (1–4):</strong> may be accepted by the risk owner; reviewed in the annual risk assessment.</li>
<li>Treatment options: mitigate, accept, avoid, share.</li>
</ul>
</details>
<details class="rr-det" markdown="0">
<summary>Boundaries between related risks</summary>
<ul>
<li><strong>R02 / R03:</strong> R02 covers stolen credentials and sessions that give access to systems; R03 covers people being tricked into paying or handing over payment details.</li>
<li><strong>R02 / R18:</strong> device code phishing against work accounts belongs to R02; hijacking of mobile messaging services and mobile malware belong to R18.</li>
<li><strong>R06 / R08:</strong> R06 covers intrusion into OT through internet exposure (mainly hacktivists); R08 covers a prepared, state-sponsored destructive attack against the whole IT and OT environment.</li>
<li><strong>R04 / R15:</strong> R04 covers systems that attackers use to get in; R15 covers your own devices being hijacked and used against others.</li>
<li><strong>R13 / R14:</strong> R13 covers staff's uncontrolled use of AI; R14 covers approved AI systems and agents that are misused or attacked, and legitimate AI agents that attackers install on endpoints.</li>
<li><strong>R05 / R11:</strong> both are driven by hacktivists, but R05 concerns availability and R11 content and trust.</li>
<li><strong>R19 / R01, R02, R04:</strong> R01, R02 and R04 cover the intrusion routes and their consequences; R19 covers the attack being automated and run at machine speed, so detection and response must work without manual delay.</li>
<li><strong>R09 / R10:</strong> R09 covers suppliers' services and remote access; R10 covers code and extensions brought into your own development environment.</li>
</ul>
</details>
<details class="rr-det" markdown="0">
<summary>Transition from 4×4 to 5×5 (version 3)</summary>
<p>Each risk was reassessed against the 5-level scales instead of being converted mechanically. No risk changed level in the transition. R13 has since been raised in version 5, and R19 was added in version 6 and assessed directly in 5×5.</p>
<div class="tabell"><table class="rr-t">
<thead><tr><th>Risk</th><th>4×4 (L×C)</th><th>5×5 (L×C)</th><th>Rationale</th></tr></thead>
<tbody>
{%- for r in d.overgang -%}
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
    antal.textContent = 'Showing ' + synliga + ' of ' + rader.length + ' risks';
  }
  if (niva && agare && sok) { niva.addEventListener('change', filtrera); agare.addEventListener('change', filtrera); sok.addEventListener('input', filtrera); filtrera(); }
  var ver = document.getElementById('rr-version'), loggrader = document.querySelectorAll('#rr-logg tbody tr');
  if (ver) ver.addEventListener('change', function () {
    loggrader.forEach(function (tr) { tr.hidden = !!ver.value && tr.dataset.version !== ver.value; });
  });
})();
</script>
