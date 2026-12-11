---
title: Home (English)
layout: intl
lang: en
---
{% assign utgavor = site.pages | where_exp: "p", "p.path contains 'en/newsletter/'" | sort: "datum" | reverse %}
{% assign senaste = utgavor | first %}
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>TLP:CLEAR · updated daily</span></div>
<h1>Agentic offensive frameworks and cyber threats</h1>
<p class="ingress">AOF-Tracker aims to help local, regional and national government agencies and companies stay up to date on threats, vulnerabilities, technical developments, AI-driven attack tools, legal requirements and available support that matter for their cybersecurity. The site follows AI-driven attack tools and new vulnerabilities every day and turns what it finds into detection rules, indicators and material for risk management and procurement that you can use straight away.</p>
<p class="forbehall">AOF-Tracker is not a government agency or an official warning service. Content is compiled with AI from public sources and reviewed before publication. Always check the source before you act. These pages translate the Swedish edition, which is authoritative; some parts are available in Swedish only.</p>
</header>

<div class="ingangar" markdown="0">

<section class="ingang">
<h2>Follow the situation</h2>
<p class="fraga">What is happening right now?</p>
<ul>
<li><a href="{{ senaste.url | relative_url }}">Latest issue</a><span>{{ senaste.datum }}: today's situation for the frameworks.</span></li>
<li><a href="{{ '/en/catch-up.html' | relative_url }}">New here? Catch up</a><span>The advice from all issues in 16 points.</span></li>
<li><a href="{{ '/en/archive.html' | relative_url }}">Archive</a></li>
<li><a href="{{ '/arkiv.html' | relative_url }}#cti" hreflang="sv">CTI watch</a><span>KEV, ICS, Microsoft and new rules (in Swedish).</span></li>
</ul>
</section>

<section class="ingang">
<h2>Detect and hunt</h2>
<p class="fraga">What should I look for?</p>
<ul>
<li><a href="{{ '/en/ioc.html' | relative_url }}">IOCs</a><span>All indicators in one table, with validity periods.</span></li>
<li><a href="{{ '/en/rule-changes.html' | relative_url }}">Rule changes</a><span>New and changed detection rules per issue.</span></li>
<li><a href="{{ '/en/perimeter.html' | relative_url }}">Perimeter checklist</a><span>Find the frameworks' consoles on your own addresses.</span></li>
<li><a href="{{ '/detektionsregler.html' | relative_url }}" hreflang="sv">Detection rules</a> · <a href="{{ '/atgarder.html' | relative_url }}" hreflang="sv">Suggested actions</a><span>Rule packs and hunting queries for Sentinel, Defender and Linux (in Swedish).</span></li>
</ul>
</section>

<section class="ingang">
<h2>Govern and procure</h2>
<p class="fraga">How do I build protection?</p>
<ul>
<li><a href="{{ '/leverantorsenkat/en/' | relative_url }}">Supplier questionnaire for IT services</a><span>33 questions based on CIS Controls, plus 37 for SOC and MDR.</span></li>
<li><a href="{{ '/riskregister.html' | relative_url }}" hreflang="sv">Cyber threat risk register</a><span>ISO 27001, 5×5 matrix, controls from Annex A and CIS (in Swedish). <a href="{{ '/riskregister.csv' | relative_url }}">CSV</a></span></li>
<li><a href="{{ '/mcffs-2026-11.html' | relative_url }}" hreflang="sv">MCFFS 2026:11 mapped to ISO 27001 and 27002</a><span>Each section of the Swedish cybersecurity regulation mapped to ISO, with coverage and audit evidence (in Swedish). <a href="{{ '/mcffs-2026-11.csv' | relative_url }}">CSV</a></span></li>
<li><a href="{{ '/en/glossary.html' | relative_url }}">Glossary</a><span>Terms used on the site, in English, Swedish and French.</span></li>
</ul>
</section>

</div>

## Latest issues

<ul class="arkiv">
{% for p in utgavor limit:3 %}<li><span class="datum">{{ p.datum }}</span><a href="{{ p.url | relative_url }}">{{ p.sammanfattning | default: p.title }}</a></li>
{% endfor %}
</ul>

[All issues in the archive]({{ '/en/archive.html' | relative_url }})
