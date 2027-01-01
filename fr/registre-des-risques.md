---
title: Registre générique des risques cyber
layout: intl
lang: fr
original: riskregister.md
---
{%- assign d = site.data.riskregister.fr -%}
{%- assign risker = d.risker | sort: "ordning" -%}
{%- assign logg = d.andringslogg -%}
{%- assign senaste = logg | first -%}
{%- assign mois = "janvier,février,mars,avril,mai,juin,juillet,août,septembre,octobre,novembre,décembre" | split: "," -%}
{%- capture datum_senaste -%}{%- assign m = senaste.datum | date: "%-m" | minus: 1 -%}{{ senaste.datum | date: "%-d" }} {{ mois[m] }} {{ senaste.datum | date: "%Y" }}{%- endcapture -%}
{%- assign kontr = site.data.riskregister.status.kontrollerad -%}
{%- capture datum_kontr -%}{%- assign m = kontr | date: "%-m" | minus: 1 -%}{{ kontr | date: "%-d" }} {{ mois[m] }} {{ kontr | date: "%Y" }}{%- endcapture -%}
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
{%- assign nivanamn = "Hög:Élevé,Medel:Moyen,Låg:Faible" | split: "," -%}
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
<div class="meta"><span>AOF-Tracker</span><span>Version {{ senaste.version }} · modifié le {{ datum_senaste }} · vérifié le {{ datum_kontr }} · TLP:CLEAR</span></div>
<h1>Registre générique des risques cyber</h1>
<p class="ingress">Un registre des menaces cyber jugées les plus pertinentes pour les organisations suédoises, fondé sur l'état de la menace pour 2026 et 2027, avec appréciations, mesures proposées et risque résiduel selon l'ISO 27001:2022. Il se veut un point de départ prêt à l'emploi pour votre propre appréciation des risques et il est mis à jour automatiquement chaque jour à partir de la veille de ce site.</p>
<p class="ingress"><a href="#anvanda">Comment utiliser le registre</a> · <a href="#topp10">Les 10 mesures prioritaires</a> · <a href="#register">Le registre</a> · <a href="#andringslogg">Journal des modifications</a> · <a href="{{ '/fr/registre-des-risques.csv' | relative_url }}">Télécharger en CSV</a> (s'ouvre directement dans Excel en français)</p>
<p class="rr-anm">Cette page traduit le registre suédois, qui fait foi. La traduction est mise à jour chaque jour en même temps que la version suédoise.</p>
</header>

<div class="rr-tal" markdown="0">
<div><p>Risques dans le registre</p><strong>{{ antal }}</strong><p>{% assign nya = risker | where_exp: "r", "r.ny_i_version != nil" | sort: "ny_i_version" %}Ajoutés après la première version : {% for r in nya %}{{ r.id }}{% unless forloop.last %}, {% endunless %}{% endfor %}</p></div>
<div><p>Risques élevés – avant mesures</p><strong>{{ h0 }}</strong><p>Moyens {{ m0 }} · Faibles {{ l0 }}</p></div>
<div><p>Risques élevés – après les mesures du registre</p><strong>{{ h1 }}</strong><p>Moyens {{ m1 }} · Faibles {{ l1 }}</p></div>
<div><p>Risques élevés – après les mesures CIS</p><strong>{{ h2 }}</strong><p>Moyens {{ m2 }} · Faibles {{ l2 }}</p></div>
</div>

<section class="viktigast" markdown="0">
<h2>À propos du registre</h2>
<p>Il s'appuie sur les états de la menace publics du NCSC suédois, de l'ENISA et du service de sécurité suédois (Säpo), sur des rapports d'incidents internationaux (Verizon DBIR et Mandiant M-Trends) et sur la veille quotidienne de ce site.</p>
<p>Pour chacun des {{ antal }} scénarios, le registre indique qui est derrière la menace, sa vraisemblance et sa gravité, et les mesures qui réduisent le risque, avec des renvois à l'annexe A de l'ISO 27001:2022 et aux CIS Controls v8. Le risque est apprécié dans une matrice 5×5 où la valeur du risque est la vraisemblance multipliée par la conséquence, d'abord avant mesures puis après.</p>
<p>La mise à jour quotidienne compare le registre aux constats du jour sur les frameworks offensifs pilotés par l'IA, les vulnérabilités exploitées (CISA KEV et ENISA EU KEV), les vulnérabilités des systèmes de contrôle-commande et les nouveaux rapports sur la menace. Une menace qui correspond déjà à un risque complète ce risque ; une menace sans équivalent devient un nouveau risque. Chaque modification est consignée avec sa date et ses sources dans le <a href="#andringslogg">journal des modifications</a>, et le texte <mark class="rr-ny">surligné</mark> est nouveau dans la dernière version.</p>
<p><strong>Le registre est un point de départ général et non l'appréciation d'une organisation particulière.</strong> Les valeurs concernent une organisation suédoise type. Chez vous, elles peuvent être plus élevées ou plus faibles selon ce que vous possédez, votre exposition et le niveau de risque que vous êtes prêts à accepter. Les propriétaires de risque indiqués, par exemple le responsable informatique ou le RSSI, sont des exemples de rôles.</p>
</section>

<section class="perimeter" id="anvanda" markdown="0">
<h2>Comment utiliser le registre dans votre organisation</h2>
<ol>
<li><strong>Retenez ce qui vous concerne.</strong> Parcourez les scénarios et écartez ceux qui ne sont pas pertinents. Ajoutez les risques propres à votre activité.</li>
<li><strong>Reliez-les à vos actifs.</strong> La colonne « Actifs concernés » indique les types de systèmes, d'informations et de fournisseurs touchés. Identifiez lesquels des vôtres sont concernés.</li>
<li><strong>Refaites l'appréciation.</strong> Fixez vos propres valeurs de vraisemblance et de conséquence avec vos propres échelles et votre appétence au risque, ou utilisez les échelles de la section <a href="#metod">Méthode et périmètre</a>. Tenez compte de votre exposition et des protections déjà en place. Vous pouvez télécharger le <a href="{{ '/fr/registre-des-risques.csv' | relative_url }}">fichier CSV</a> et travailler dans votre propre tableur.</li>
<li><strong>Comparez les mesures à ce que vous faites déjà.</strong> Passez en revue les mesures proposées et notez ce qui manque. Les renvois à l'annexe A et aux CIS facilitent le report dans votre système de management et votre déclaration d'applicabilité. L'<a href="{{ '/mognadsbedomning/' | relative_url }}" hreflang="sv">évaluation de maturité</a> (en suédois) permet d'apprécier l'avancement de chaque mesure de l'annexe A par rapport à votre niveau cible.</li>
<li><strong>Décidez.</strong> Désignez un propriétaire pour chaque risque, priorisez les mesures et décidez du traitement : réduire, accepter, éviter ou partager. Selon les critères du registre, la direction décide des risques élevés et le propriétaire du risque des autres.</li>
<li><strong>Assurez le suivi.</strong> Réappréciez le risque résiduel une fois les mesures opérationnelles. Revoyez le registre au moins une fois par an et chaque fois que la menace évolue. Notez la version du registre sur laquelle repose votre décision, car il est mis à jour en continu.</li>
</ol>
<h3>Pour les petites collectivités et administrations</h3>
<p>Le registre vise à épargner le travail le plus difficile pour une petite organisation : traduire l'état de la menace en risques concrets, avec appréciations, mesures et liens vers l'ISO 27001 et les CIS. Plusieurs risques touchent directement les collectivités, par exemple les systèmes de contrôle-commande de l'eau, du chauffage et des bâtiments (R06), la dépendance à des prestataires informatiques mutualisés (R09), les attaques par déni de service contre les sites web et les téléservices en période électorale (R05) et les fraudes visant la fonction financière (R03). Commencez par les risques élevés, répartissez les responsabilités entre les rôles dont vous disposez et donnez la priorité aux mesures de base : MFA résistante à l'hameçonnage, mise à jour des systèmes exposés à Internet, sauvegardes isolées et exigences envers les fournisseurs.</p>
<p class="rr-anm">Le registre ne remplace pas votre propre appréciation des risques et ne se prononce pas sur les exigences légales qui vous sont applicables, par exemple la loi suédoise sur la cybersécurité (NIS2) ou la loi suédoise sur la protection de sécurité. Les valeurs après mesures sont des estimations qui supposent que les mesures fonctionnent en pratique.</p>
</section>

<h2 id="matriser">Matrices des risques – avant et après mesures</h2>
<div class="rr-matriser" markdown="0">
{%- assign steg = "sannolikhet|konsekvens|Avant mesures;efter_atgarder_s|efter_atgarder_k|Après les mesures du registre;efter_cis_s|efter_cis_k|Après les mesures CIS" | split: ";" -%}
{%- for st in steg -%}{%- assign f = st | split: "|" -%}
<figure><figcaption>{{ f[2] }}</figcaption><div class="rr-mx" role="img" aria-label="Matrice des risques {{ f[2] | downcase }}">
<span class="rr-h">C\V</span>{% for s in (1..5) %}<span class="rr-h">{{ s }}</span>{% endfor %}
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
<p class="rr-anm">Colonnes : vraisemblance (V) 1 (très faible) – 5 (très élevée). Lignes : conséquence (C) 5 (grave) en haut – 1 (négligeable). Élevé 12–25 · Moyen 5–10 · Faible 1–4.</p>

<h2 id="riskvarden">Valeur de chaque risque</h2>
{%- assign rader = risker | size -%}
{%- assign hojd = rader | times: 22 | plus: 70 -%}
{%- assign axely = rader | times: 22 | plus: 40 -%}
<div class="rr-hantel" markdown="0">
<svg viewBox="0 0 760 {{ hojd }}" role="img" aria-label="Valeur de chaque risque avant mesures, après les mesures du registre et après les mesures CIS">
<rect x="50" y="34" width="112" height="{{ rader | times: 22 }}" fill="#2E8B57" opacity=".08"/>
<rect x="162" y="34" width="182" height="{{ rader | times: 22 }}" fill="#D4A017" opacity=".08"/>
<rect x="344" y="34" width="406" height="{{ rader | times: 22 }}" fill="#C0392B" opacity=".08"/>
<circle cx="56" cy="14" r="5" class="rr-p0"/><text x="66" y="18">Avant mesures</text>
<circle cx="176" cy="14" r="5" class="rr-p1"/><text x="186" y="18">Après les mesures du registre</text>
<circle cx="406" cy="14" r="5" class="rr-p2"/><text x="416" y="18">Après les mesures CIS</text>
{%- for r in risker -%}
{%- assign y = forloop.index0 | times: 22 | plus: 45 -%}
{%- assign x0 = r.riskvarde | times: 28 | plus: 50 -%}
{%- assign x1 = r.efter_atgarder_varde | times: 28 | plus: 50 -%}
{%- assign x2 = r.efter_cis_varde | times: 28 | plus: 50 -%}
<g><title>{{ r.id }} : avant {{ r.riskvarde }}, après mesures {{ r.efter_atgarder_varde }}, après CIS {{ r.efter_cis_varde }}</title>
<text x="6" y="{{ y | plus: 4 }}">{{ r.id }}</text>
<line x1="{{ x2 }}" x2="{{ x0 }}" y1="{{ y }}" y2="{{ y }}" stroke="currentColor" stroke-opacity=".35" stroke-width="2"/>
<circle cx="{{ x2 }}" cy="{{ y }}" r="5" class="rr-p2"/><circle cx="{{ x1 }}" cy="{{ y }}" r="5" class="rr-p1"/><circle cx="{{ x0 }}" cy="{{ y }}" r="6" class="rr-p0"/></g>
{%- endfor -%}
<line x1="50" x2="750" y1="{{ axely }}" y2="{{ axely }}" stroke="currentColor" stroke-opacity=".4"/>
{%- assign ticks = "0,5,10,12,15,20,25" | split: "," -%}
{%- for t in ticks -%}{%- assign tx = t | plus: 0 | times: 28 | plus: 50 -%}<text x="{{ tx }}" y="{{ axely | plus: 16 }}" text-anchor="middle">{{ t }}</text>{%- endfor -%}
<text x="750" y="{{ hojd | minus: 2 }}" text-anchor="end">Valeur du risque (V × C)</text>
</svg>
</div>
{%- assign hogacis = risker | where_exp: "r", "r.efter_cis_varde >= 12" -%}
<p class="rr-anm">Toujours élevés après les mesures CIS : {% for r in hogacis %}{{ r.id }}{% unless forloop.last %}, {% endunless %}{% endfor %}.</p>

{% assign t10 = d.topp10 %}
{% if t10 and t10.topp10 %}
<h2 id="topp10">Les 10 mesures prioritaires</h2>
<p>Les dix mesures de l'ISO 27002 qui couvrent la plus grande part du risque total du registre, avec des actions concrètes, les mesures CIS correspondantes et les actifs protégés. Commencez ici pour obtenir la plus forte réduction du risque pour l'effort fourni.</p>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t" id="rr-topp10">
<thead><tr><th>#</th><th>ISO 27002</th><th>Mesure</th><th>CIS Controls v8</th><th>Actifs protégés</th><th>Risques réduits</th><th>Part du risque total</th></tr></thead>
<tbody>
{%- for t in t10.topp10 -%}
<tr>
<td class="c">{{ t.plats }}</td>
<td class="mellan"><strong>{{ t.iso27002 | escape }}</strong><br>{{ t.namn | escape }}</td>
<td class="bred-cell">{{ t.atgard | escape }}</td>
<td class="mellan">{{ t.cis_safeguards | escape }}</td>
<td class="mellan">{{ t.tillgangar | escape }}</td>
<td class="mellan">{{ t.risker | escape }}<br><span class="rr-anm">dont élevés : {{ t.antal_hoga }}</span></td>
<td class="c"><strong>{{ t.andel_av_samlad_risk }} %</strong></td>
</tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">{{ t10.forklaring | escape }} Les intitulés des mesures et les textes d'action sont nos propres résumés, et non des citations des normes.</p>
{% endif %}

<h2 id="register">Registre des risques – appréciation et traitement</h2>
<div class="filter" markdown="0">
<label>Niveau <select id="rr-niva"><option value="">Tous les niveaux</option><option value="Hög">Élevé</option><option value="Medel">Moyen</option><option value="Låg">Faible</option></select></label>
<label>Propriétaire du risque <select id="rr-agare"><option value="">Tous les propriétaires</option>{% assign agare = risker | map: "riskagare" | uniq | sort %}{% for a in agare %}<option>{{ a | escape }}</option>{% endfor %}</select></label>
<input class="rr-sok" id="rr-sok" type="search" placeholder="Rechercher, p. ex. rançongiciel ou fournisseur" aria-label="Rechercher dans le registre">
<span id="rr-antal" class="rr-anm"></span>
</div>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t" id="rr-register">
<thead><tr><th>ID</th><th>Scénario de risque</th><th>Source de menace</th><th>V</th><th>C</th><th>Valeur</th><th>Niveau</th><th>Traitement</th><th>Mesures proposées</th><th>Annexe A</th><th>Propriétaire du risque</th></tr></thead>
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
<td class="mellan">{{ r.annex_a | replace: 'Kap.', 'Chap.' | escape | replace: '&lt;b&gt;', '<mark class="rr-ny">' | replace: '&lt;/b&gt;', '</mark>' }}</td>
<td>{{ r.riskagare | escape }}</td>
</tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">Trié par valeur de risque. V = vraisemblance, C = conséquence (1–5).</p>

<h2 id="kvarvarande">Risque résiduel et acceptation</h2>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t">
<thead><tr><th>ID</th><th>Avant</th><th>Risque résiduel</th><th>Après mesures</th><th>Mesures CIS complémentaires (CIS Controls v8)</th><th>Après CIS</th><th>Acceptation décidée par</th></tr></thead>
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
<p class="rr-anm">Acceptation selon l'ISO 27001, chap. 6.1.3 f. Les risques élevés avant mesures qui n'atteignent pas le niveau faible relèvent de la direction ; les autres risques moyens sont acceptés par le propriétaire du risque avec une justification documentée. Lorsque la correspondance ne prévoit aucune mesure CIS pour une mesure de l'annexe A (non mappée), des actions hors CIS sont nécessaires.</p>

<h2 id="kallor">Actifs, vulnérabilités et sources</h2>
{%- assign efter_id = risker | sort: "id" -%}
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t">
<thead><tr><th>ID</th><th>Actifs concernés</th><th>Vulnérabilité</th><th>DIC</th><th>NCSC 2026/2027</th><th>ENISA ETL 2026</th><th>Autres sources</th></tr></thead>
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
<p class="rr-anm">C, I, D = confidentialité, intégrité, disponibilité. Les numéros de page renvoient à la pagination imprimée des rapports. NCSC = état de la menace 2026/2027 du NCSC suédois ; DBIR = Verizon Data Breach Investigations Report 2026 ; M-Trends = Mandiant M-Trends 2026 ; Säpo = service de sécurité suédois 2025–2026 ; CTI = la veille CTI quotidienne de ce site. * R19 repose principalement sur la veille CTI ; ENISA p. 15–17 porte sur les tendances de l'IA en général.</p>

<h2 id="andringslogg">Journal des modifications</h2>
<div class="filter" markdown="0">
<label>Version <select id="rr-version"><option value="">Toutes les versions</option>{% assign versioner = logg | map: "version" | uniq %}{% for v in versioner %}<option value="{{ v }}">Version {{ v }}</option>{% endfor %}</select></label>
</div>
<div class="bred" markdown="0"><div class="tabell">
<table class="rr-t" id="rr-logg">
<thead><tr><th>Version</th><th>Date</th><th>Risque</th><th>Modification</th><th>Sources</th></tr></thead>
<tbody>
{%- for r in logg -%}
<tr data-version="{{ r.version }}"><td class="c">{{ r.version }}</td><td class="c">{{ r.datum | default: "–" }}</td><td class="id">{{ r.risk | escape }}</td><td class="bred-cell">{{ r.andring | escape }}</td><td class="bred-cell">{{ r.underlag | escape }}</td></tr>
{%- endfor -%}
</tbody></table></div></div>
<p class="rr-anm">La version 2 reposait sur l'ENISA Threat Landscape 2026, la version 5 sur Verizon DBIR, Mandiant M-Trends et la Säpo, et depuis la version 6 les mises à jour proviennent de la veille quotidienne. Non retenus : les menaces physiques contre les personnes du secteur des cryptoactifs (ENISA) et le sabotage physique par des intermédiaires recrutés (Säpo). Ce dernier sort du périmètre du registre mais doit être traité dans les autres dispositifs de protection de l'organisation.</p>

<h2 id="metod">Méthode et périmètre</h2>
<details class="rr-det" markdown="0">
<summary>Échelles et critères d'acceptation des risques</summary>
<div class="tabell" style="margin-top:10px"><table class="rr-t">
<thead><tr><th>Niveau</th><th>Vraisemblance</th><th>Conséquence</th></tr></thead>
<tbody>
<tr><td class="c">1</td><td><strong>Très faible</strong> – non attendu dans les cinq ans ; suppose un acteur compétent qui vous cible spécifiquement.</td><td><strong>Négligeable</strong> – aucun effet notable sur les services ; aucune information sensible divulguée.</td></tr>
<tr><td class="c">2</td><td><strong>Faible</strong> – peut survenir dans les 3 à 5 ans ; rare mais observé contre des organisations similaires.</td><td><strong>Mineure</strong> – perturbation courte (quelques heures) ; préjudice financier ou surcroît de travail limité.</td></tr>
<tr><td class="c">3</td><td><strong>Moyenne</strong> – peut survenir dans 1 à 3 ans ; a touché des organisations similaires en Suède, dans les pays nordiques ou dans l'UE.</td><td><strong>Modérée</strong> – perturbation de services importants jusqu'à une journée ; divulgation limitée d'informations internes ; préjudice financier notable.</td></tr>
<tr><td class="c">4</td><td><strong>Élevée</strong> – attendu dans l'année ; méthode d'attaque courante contre les organisations suédoises.</td><td><strong>Importante</strong> – interruption de services importants (plusieurs jours), divulgation d'informations sensibles ou de données personnelles, incident à déclarer.</td></tr>
<tr><td class="c">5</td><td><strong>Très élevée</strong> – déjà en cours ou attendu plusieurs fois par an.</td><td><strong>Grave</strong> – interruption prolongée de fonctions vitales pour la société, effets physiques, fuite massive d'informations, sanctions ou grave atteinte à la confiance.</td></tr>
</tbody></table></div>
<ul>
<li><strong>Élevé (12–25) :</strong> doit être traité. Les décisions sur les mesures ou l'acceptation du risque restant sont prises par la direction.</li>
<li><strong>Moyen (5–10) :</strong> traité dans un délai planifié, ou accepté formellement par le propriétaire du risque avec une justification documentée.</li>
<li><strong>Faible (1–4) :</strong> peut être accepté par le propriétaire du risque ; revu lors de l'appréciation annuelle des risques.</li>
<li>Options de traitement : réduire, accepter, éviter, partager.</li>
</ul>
</details>
<details class="rr-det" markdown="0">
<summary>Délimitation entre risques voisins</summary>
<ul>
<li><strong>R02 / R03 :</strong> R02 concerne les identifiants et sessions volés qui donnent accès aux systèmes ; R03 concerne les personnes trompées pour payer ou communiquer des données de paiement.</li>
<li><strong>R02 / R18 :</strong> l'hameçonnage par code d'appareil contre les comptes professionnels relève de R02 ; le détournement des messageries mobiles et les logiciels malveillants mobiles relèvent de R18.</li>
<li><strong>R06 / R08 :</strong> R06 concerne l'intrusion dans l'OT via l'exposition à Internet (surtout des hacktivistes) ; R08 concerne une attaque destructrice étatique et préparée contre l'ensemble de l'environnement informatique et OT.</li>
<li><strong>R04 / R15 :</strong> R04 concerne les systèmes que les attaquants utilisent pour entrer ; R15 concerne vos propres équipements détournés et utilisés contre d'autres.</li>
<li><strong>R13 / R14 :</strong> R13 concerne l'usage non maîtrisé de l'IA par le personnel ; R14 concerne les systèmes et agents d'IA approuvés qui sont détournés ou attaqués, ainsi que les agents d'IA légitimes que les attaquants installent sur les postes.</li>
<li><strong>R05 / R11 :</strong> tous deux sont le fait d'hacktivistes, mais R05 concerne la disponibilité et R11 le contenu et la confiance.</li>
<li><strong>R19 / R01, R02, R04 :</strong> R01, R02 et R04 concernent les voies d'intrusion et leurs conséquences ; R19 concerne l'automatisation de l'attaque à la vitesse machine, qui impose une détection et une réponse sans délai manuel.</li>
<li><strong>R09 / R10 :</strong> R09 concerne les services et accès à distance des fournisseurs ; R10 concerne le code et les extensions introduits dans votre propre environnement de développement.</li>
</ul>
</details>
<details class="rr-det" markdown="0">
<summary>Passage de 4×4 à 5×5 (version 3)</summary>
<p>Chaque risque a été réapprécié selon les échelles à cinq niveaux au lieu d'être converti mécaniquement. Aucun risque n'a changé de niveau lors du passage. R13 a depuis été relevé en version 5, et R19 a été ajouté en version 6 et apprécié directement en 5×5.</p>
<div class="tabell"><table class="rr-t">
<thead><tr><th>Risque</th><th>4×4 (V×C)</th><th>5×5 (V×C)</th><th>Justification</th></tr></thead>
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
    antal.textContent = synliga + ' risque(s) affiché(s) sur ' + rader.length;
  }
  if (niva && agare && sok) { niva.addEventListener('change', filtrera); agare.addEventListener('change', filtrera); sok.addEventListener('input', filtrera); filtrera(); }
  var ver = document.getElementById('rr-version'), loggrader = document.querySelectorAll('#rr-logg tbody tr');
  if (ver) ver.addEventListener('change', function () {
    loggrader.forEach(function (tr) { tr.hidden = !!ver.value && tr.dataset.version !== ver.value; });
  });
})();
</script>
