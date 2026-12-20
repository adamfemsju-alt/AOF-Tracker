---
title: IOC
layout: intl
lang: fr
original: ioc.md
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Rassemblés depuis toutes les éditions · TLP:CLEAR</span></div>
<h1>IOC</h1>
<p class="ingress">Tous les indicateurs publiés dans les éditions françaises, du plus récent au plus ancien. La liste est reconstruite automatiquement à chaque nouvelle édition. Les adresses IP et les domaines sont neutralisés (<code>[.]</code>). Ne téléchargez ni n'exécutez les dépôts présentés comme leurres ou suspects.</p>
<p class="ingress">Lisible par machine : tous les indicateurs actuels sont disponibles en <a href="{{ '/ioc/aktuella.csv' | relative_url }}">CSV</a>, <a href="{{ '/ioc/aktuella.stix.json' | relative_url }}">STIX 2.1</a> et <a href="{{ '/ioc/aktuella.misp.json' | relative_url }}">attributs MISP</a>, avec une confiance de 0 à 100 et un indicateur <i>chasse uniquement</i> pour les valeurs à ne pas bloquer sans appui dans vos propres journaux (<code>to_ids: false</code> dans MISP). Mis à jour à chaque édition ; noms de champs en suédois.</p>
<p class="ingress">Les indicateurs réseau vieillissent : une adresse IP est valide 30 jours, une URL ou un dépôt 90 jours et un domaine 180 jours à compter de l'édition. Ils apparaissent ensuite comme <b>expirés</b> : journalisez les correspondances, mais ne les bloquez pas et ne déclenchez pas d'alerte. Les chaînes, comptes, images et hachages n'ont pas de durée de validité fixe. Ne bloquez jamais tout un service partagé (GitHub, Docker Hub, sites de partage de texte) parce qu'un dépôt ou une image y est malveillant.</p>
</header>

{%- assign utgavor = site.pages | where_exp: "p", "p.path contains 'fr/lettre/'" | sort: "datum" | reverse -%}
{%- capture rader -%}
{%- for p in utgavor -%}
{%- assign rel = p.path | remove_first: "fr/" -%}
{%- capture text -%}{% include_relative {{ rel }} %}{%- endcapture -%}
{%- include sektion.html text=text rubrik="## Nouveaux IOC" -%}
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
{%- when "domän", "domain", "domaine", "värdnamn", "subdomän" -%}{%- assign dagar = 180 -%}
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
<p class="ingress">{{ antal }} indicateurs issus de {{ utgavor.size }} {% if utgavor.size == 1 %}édition{% else %}éditions{% endif %}.</p>

<div class="tabell bred" id="ioc-tabell">

| Édition | Type | Valeur | Rôle | Acteur | Statut | Source | Valide jusqu'au |
|---|---|---|---|---|---|---|---|
{{ rader }}
</div>

<script>
// Marque les indicateurs dont la validité est dépassée, selon la date du lecteur.
(function () {
  var idag = new Date().toISOString().slice(0, 10), utgangna = 0;
  document.querySelectorAll('#ioc-tabell tbody tr').forEach(function (tr) {
    var td = tr.lastElementChild, d = td ? td.textContent.trim() : '';
    if (/^\d{4}-\d{2}-\d{2}$/.test(d) && d < idag) {
      tr.classList.add('utgangen');
      td.textContent = d + ' (expiré : journaliser, ne pas bloquer)';
      utgangna++;
    }
  });
  if (utgangna) {
    var p = document.createElement('p'); p.className = 'ingress';
    p.textContent = utgangna + (utgangna === 1 ? ' indicateur a dépassé sa' : ' indicateurs ont dépassé leur') + ' durée de validité et ' + (utgangna === 1 ? 'est grisé.' : 'sont grisés.');
    document.getElementById('ioc-tabell').before(p);
  }
})();
</script>
