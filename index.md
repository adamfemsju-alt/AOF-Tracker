---
title: Startsida
---
{% assign utgavor = site.pages | where_exp: "p", "p.path contains 'nyhetsbrev/'" | sort: "datum" | reverse %}
{% assign cti = site.pages | where_exp: "p", "p.path contains 'cti/'" | sort: "datum" | reverse %}
{% assign senaste = utgavor | first %}
{% assign senaste_cti = cti | first %}
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>TLP:CLEAR · uppdateras dagligen</span></div>
<h1>Agentiska offensiva ramverk och cyberhot</h1>
<p class="ingress">AOF-Tracker syftar till att stötta lokala, regionala och statliga myndigheter och företag att hålla sig uppdaterade om hot, sårbarheter, teknisk utveckling, AI-drivna angreppsverktyg, rättsliga krav och tillgängligt stöd av betydelse för verksamhetsutövarens cybersäkerhet. Sajten följer varje dag AI-drivna angreppsverktyg och nya sårbarheter. Det som kommer fram omsätts i detektionsregler, indikatorer och underlag för riskhantering och upphandling som går att använda direkt.</p>
<p class="forbehall">AOF-Tracker är ingen myndighet och ingen officiell varningstjänst. Innehållet sammanställs med AI från publika källor och granskas före publicering. Kontrollera alltid mot källan innan du agerar.</p>
<p class="ingress"><a href="{{ '/en/' | relative_url }}" hreflang="en">In English</a> · <a href="{{ '/fr/' | relative_url }}" hreflang="fr">En français</a></p>
</header>

<div class="ingangar" markdown="0">

<section class="ingang">
<h2>Följ läget</h2>
<p class="fraga">Vad händer just nu?</p>
<ul>
<li><a href="{{ senaste.url | relative_url }}">Senaste utgåvan</a><span>{{ senaste.datum }}: dagens läge för ramverken.</span></li>
<li><a href="{{ senaste_cti.url | relative_url }}">Senaste CTI-bevakningen</a><span>{{ senaste_cti.datum }}: KEV, ICS, Microsoft och nya regler.</span></li>
<li><a href="{{ '/ramverk.html' | relative_url }}">Ramverken förklarade</a><span>Vad ARTEX, Cairn, PentAGI och de andra är och hur de fungerar.</span></li>
<li><a href="{{ '/kom-ikapp.html' | relative_url }}">Ny här? Kom ikapp</a><span>Råden från alla utgåvor i 16 punkter.</span></li>
<li><a href="{{ '/arkiv.html' | relative_url }}">Arkiv</a> · <a href="{{ '/feed.xml' | relative_url }}">RSS</a></li>
</ul>
</section>

<section class="ingang">
<h2>Detektera och jaga</h2>
<p class="fraga">Vad ska jag leta efter?</p>
<ul>
<li><a href="{{ '/detektionsregler.html' | relative_url }}">Detektionsregler</a><span>Regelpaket, trösklar och jaktfrågor för Sentinel, Defender och Linux.</span></li>
<li><a href="{{ '/atgarder.html' | relative_url }}">Föreslagna åtgärder</a><span>Vad du kan jaga efter och kontrollera.</span></li>
<li><a href="{{ '/ioc.html' | relative_url }}">IOC:er</a> · <a href="{{ '/granska-ip.html' | relative_url }}">IP-adresser att granska</a></li>
<li><a href="{{ '/perimeter-tips.html' | relative_url }}">Perimeterchecklista</a><span>Hitta ramverkens konsoler på adresser du själv ansvarar för.</span></li>
<li><a href="{{ '/regelandringar.html' | relative_url }}">Regeländringar</a> · <a href="{{ '/detektionstackning.html' | relative_url }}">Täckning mot ATT&amp;CK</a></li>
</ul>
</section>

<section class="ingang">
<h2>Styra och upphandla</h2>
<p class="fraga">Hur bygger jag skyddet?</p>
<ul>
<li><a href="{{ '/riskregister.html' | relative_url }}">Riskregister för cyberhot</a><span>ISO 27001, 5×5-matris och åtgärder enligt Annex A och CIS. Uppdateras dagligen. <a href="{{ '/riskregister.csv' | relative_url }}">CSV</a></span></li>
<li><a href="{{ '/mognadsbedomning/' | relative_url }}">Mognadsbedömning av ISO 27001 Bilaga A</a><span>Verktyg för gapanalys av börläge mot nuläge på CMMI-skalan 0–5, med nivåexempel och lagkrav per åtgärd. <a href="{{ '/mognadsbedomning/modell.html' | relative_url }}">Guide</a></span></li>
<li><a href="{{ '/tillgangar/' | relative_url }}">Tillgångsförteckning med leverantörskedja</a><span>Verktyg för att lista it-tillgångar, exponering mot internet, leverantörer i flera led och avtalskrav.</span></li>
<li><a href="{{ '/leverantorsenkat/' | relative_url }}">Leverantörsenkät för IT-tjänster</a><span>33 frågor enligt CIS Controls, plus 37 för SOC och MDR. <a href="{{ '/leverantorsenkat/en/' | relative_url }}" hreflang="en">English</a></span></li>
<li><a href="{{ '/mcffs-2026-11.html' | relative_url }}">MCFFS 2026:11 mot ISO 27001 och 27002</a><span>Varje paragraf kopplad till ISO, med täckningsgrad och revisionsbelägg. <a href="{{ '/mcffs-2026-11.csv' | relative_url }}">CSV</a></span></li>
<li><a href="{{ '/ordlista.html' | relative_url }}">Ordlista</a><span>Begreppen på sajten, på svenska, engelska och franska.</span></li>
</ul>
</section>

</div>

<div class="senaste" markdown="0">

<section>
<h2>Senaste utgåvorna</h2>
<ul class="arkiv">
{% for p in utgavor limit:3 %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>
<p><a href="{{ '/arkiv.html' | relative_url }}">Alla utgåvor i arkivet</a></p>
</section>

<section>
<h2>Senaste CTI-bevakningen</h2>
<ul class="arkiv">
{% for p in cti limit:3 %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>
<p><a href="{{ '/arkiv.html' | relative_url }}#cti">Alla CTI-sidor i arkivet</a></p>
</section>

</div>
