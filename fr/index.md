---
title: Accueil (français)
layout: intl
lang: fr
---
{% assign utgavor = site.pages | where_exp: "p", "p.path contains 'fr/lettre/'" | sort: "datum" | reverse %}
{% assign senaste = utgavor | first %}
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>TLP:CLEAR · mis à jour chaque jour</span></div>
<h1>Frameworks offensifs agentiques et cybermenaces</h1>
<p class="ingress">AOF-Tracker vise à aider les administrations locales, régionales et nationales ainsi que les entreprises à se tenir informées des menaces, des vulnérabilités, des évolutions techniques, des outils d'attaque pilotés par l'IA, des exigences légales et du soutien disponible qui comptent pour leur cybersécurité. Le site suit chaque jour les outils d'attaque pilotés par l'IA et les nouvelles vulnérabilités, et les traduit en règles de détection, en indicateurs et en documents pour la gestion des risques et les achats, utilisables immédiatement.</p>
<p class="forbehall">AOF-Tracker n'est ni une autorité publique ni un service d'alerte officiel. Le contenu est compilé par IA à partir de sources publiques et relu avant publication. Vérifiez toujours la source avant d'agir. Ces pages traduisent l'édition suédoise, qui fait foi ; certaines parties n'existent qu'en suédois.</p>
</header>

<div class="ingangar" markdown="0">

<section class="ingang">
<h2>Suivre la situation</h2>
<p class="fraga">Que se passe-t-il en ce moment ?</p>
<ul>
<li><a href="{{ senaste.url | relative_url }}">Dernière édition</a><span>{{ senaste.datum }} : la situation du jour pour les frameworks.</span></li>
<li><a href="{{ '/fr/rattrapage.html' | relative_url }}">Nouveau ici ? Rattrapez votre retard</a><span>Les conseils de toutes les éditions en 16 points.</span></li>
<li><a href="{{ '/fr/archives.html' | relative_url }}">Archives</a></li>
<li><a href="{{ '/arkiv.html' | relative_url }}#cti" hreflang="sv">Veille CTI</a><span>KEV, ICS, Microsoft et nouvelles règles (en suédois).</span></li>
</ul>
</section>

<section class="ingang">
<h2>Détecter et traquer</h2>
<p class="fraga">Que dois-je rechercher ?</p>
<ul>
<li><a href="{{ '/fr/ioc.html' | relative_url }}">IOC</a><span>Tous les indicateurs dans un seul tableau, avec leur durée de validité.</span></li>
<li><a href="{{ '/fr/rule-changes.html' | relative_url }}">Modifications des règles</a><span>Règles de détection nouvelles et modifiées, édition par édition.</span></li>
<li><a href="{{ '/fr/perimeter.html' | relative_url }}">Contrôle du périmètre</a><span>Repérer les consoles des frameworks sur vos propres adresses.</span></li>
<li><a href="{{ '/detektionsregler.html' | relative_url }}" hreflang="sv">Règles de détection</a> · <a href="{{ '/atgarder.html' | relative_url }}" hreflang="sv">Actions proposées</a><span>Paquets de règles et requêtes de chasse pour Sentinel, Defender et Linux (en suédois).</span></li>
</ul>
</section>

<section class="ingang">
<h2>Piloter et acheter</h2>
<p class="fraga">Comment construire la protection ?</p>
<ul>
<li><a href="{{ '/leverantorsenkat/en/' | relative_url }}" hreflang="en">Questionnaire fournisseurs</a><span>33 questions fondées sur les CIS Controls, plus 37 pour les SOC et MDR (en anglais).</span></li>
<li><a href="{{ '/fr/registre-des-risques.html' | relative_url }}">Registre des risques cyber</a><span>ISO 27001, matrice 5×5, mesures de l'annexe A et des CIS. Mis à jour chaque jour. <a href="{{ '/fr/registre-des-risques.csv' | relative_url }}">CSV</a></span></li>
<li><a href="{{ '/mcffs-2026-11.html' | relative_url }}" hreflang="sv">MCFFS 2026:11 et ISO 27001/27002</a><span>Chaque article du règlement suédois de cybersécurité rapproché de l'ISO, avec le niveau de couverture et les preuves d'audit (en suédois). <a href="{{ '/mcffs-2026-11.csv' | relative_url }}">CSV</a></span></li>
<li><a href="{{ '/fr/glossaire.html' | relative_url }}">Glossaire</a><span>Les termes du site, en français, suédois et anglais.</span></li>
</ul>
</section>

</div>

## Dernières éditions

<ul class="arkiv">
{% for p in utgavor limit:3 %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>

[Toutes les éditions dans les archives]({{ '/fr/archives.html' | relative_url }})
