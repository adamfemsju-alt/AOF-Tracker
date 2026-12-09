---
title: Alla utgåvor
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>TLP:CLEAR</span></div>
<h1>Agentiska offensiva ramverk</h1>
<p class="ingress">Daglig sammanställning om ARTEX med forkar och närliggande ramverk som Cairn, PentAGI, HexStrike, CyberStrikeAI och Hermes Agent: nya rapporter, varianter, detektionsregler, beteendetrösklar och indikatorer. Dessutom daglig CTI-bevakning av CISA (KEV, ICS) och nya detektionsregler. Ges ut dagligen.</p>
<p class="ingress"><a href="{{ '/en/' | relative_url }}" hreflang="en">In English</a> · <a href="{{ '/fr/' | relative_url }}" hreflang="fr">En français</a></p>
</header>

<section class="perimeter">

## Ny här? Kom ikapp

Råden från alla utgåvor i 16 punkter, i den ordning du bör ta dem: [börja här]({{ '/kom-ikapp.html' | relative_url }}).

</section>

## Utgåvor

{% assign utgavor = site.pages | where_exp: "p", "p.path contains 'nyhetsbrev/'" | sort: "datum" | reverse %}
<ul class="arkiv">
{% for p in utgavor limit:7 %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>

[Alla utgåvor per månad i arkivet]({{ '/arkiv.html' | relative_url }})

## CTI-bevakning

Daglig bevakning av Microsoft Threat Intelligence, CISA (KEV, ICS, advisories) och nya detektionsregler för Command and Control.

{% assign cti = site.pages | where_exp: "p", "p.path contains 'cti/'" | sort: "datum" | reverse %}
<ul class="arkiv">
{% for p in cti limit:7 %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>

[Alla CTI-sidor per månad i arkivet]({{ '/arkiv.html' | relative_url }}#cti)

<section class="perimeter">

## Leverantörsenkät för IT-tjänster

Ett frågeformulär för leverantörer vid upphandling av IT-tjänster. Det har 33 frågor enligt CIS Controls v8.1, varav 7 är minimikrav, och de är kopplade till ENISA Threat Landscape 2026 och MITRE ATT&CK. Avser upphandlingen en SOC- eller MDR-tjänst besvarar leverantören även del D, med 37 frågor om säkerhetsövervakning, detektering, respons och SOC-personalens kompetens. Under varje fråga finns vägledning om god praxis och teknikval. Leverantören fyller i formuläret i webbläsaren och exporterar svaren som JSON, CSV eller PDF.

[Öppna leverantörsenkäten]({{ '/leverantorsenkat/' | relative_url }}) · [English version]({{ '/leverantorsenkat/en/' | relative_url }})

</section>

<section class="perimeter">

## Riskregister – Cyberhotlandskapet 2026/2027

Ett riskregister enligt ISO 27001:2022 över de cyberhot som bedöms vara mest relevanta för svenska verksamheter, med bedömningar i en 5×5-matris, föreslagna åtgärder kopplade till Annex A och CIS Controls v8 och kvarvarande risk. Det uppdateras automatiskt varje dag utifrån bevakningen på den här sajten och är tänkt som en färdig utgångspunkt, inte minst för mindre kommuner och myndigheter.

[Öppna riskregistret]({{ '/riskregister.html' | relative_url }}) · [Ladda ner som CSV]({{ '/riskregister.csv' | relative_url }})

</section>

## Detektera i din miljö

Färdiga regelpaket, beteendetrösklar och exempel på jaktfrågor för Sentinel, Defender och Linux: [detektionsregler]({{ '/detektionsregler.html' | relative_url }}).

<section class="perimeter">

## Kontrollera din egen perimeter

En checklista för att hitta ramverkens konsoler på adresser du själv ansvarar för: [perimeter-tips]({{ '/perimeter-tips.html' | relative_url }}).

</section>

<section class="perimeter">

## Samlat från alla utgåvor

- [IOC:er]({{ '/ioc.html' | relative_url }}): alla indikatorer i en tabell.
- [IP-adresser att granska]({{ '/granska-ip.html' | relative_url }}): aktuella adresser från varningar och rapporter, med giltighetstid, CSV och en färdig Sentinel-fråga.
- [Ändringar i detektionsregler]({{ '/regelandringar.html' | relative_url }}): nya och ändrade regler per utgåva och en daglig ändringslogg för alla publika regelkällor.
- [Föreslagna åtgärder]({{ '/atgarder.html' | relative_url }}): vad du kan jaga efter och kontrollera i din miljö.
- [Detektionstäckning mot MITRE ATT&CK]({{ '/detektionstackning.html' | relative_url }}): hur väl publika regler täcker ATT&CK, per taktik, plattform och SIEM.
- [Ordlista]({{ '/ordlista.html' | relative_url }}): termer och begrepp som återkommer på sajten, med motsvarigheter på engelska och franska.

</section>
