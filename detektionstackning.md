---
title: Detektionstäckning mot MITRE ATT&CK
---
<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Uppdateras dagligen · TLP:CLEAR</span></div>
<h1>Detektionstäckning mot MITRE ATT&amp;CK</h1>
<p class="ingress">Hur väl publika detektionsregler (Sigma, Splunk, Elastic, Panther, Anvilogic och ThreatDefence) täcker detektionsstrategierna och analyserna i ATT&amp;CK Enterprise, per taktik, plattform och SIEM. Datan byggs om varje morgon kl. 06.00 från <a href="https://github.com/adamfemsju-alt/mitreattckdetection">mitreattckdetection</a>.</p>
<p class="ingress"><a href="https://adamfemsju-alt.github.io/mitreattckdetection/">Öppna dashboarden i helskärm</a></p>
</header>

<div class="inbaddad">
<iframe id="attack-dashboard" src="https://adamfemsju-alt.github.io/mitreattckdetection/" title="ATT&amp;CK Detection Coverage" loading="lazy"></iframe>
</div>

<script>
// The dashboard reports its height so the frame grows with it instead of scrolling inside.
window.addEventListener('message', function (e) {
  if (e.origin !== 'https://adamfemsju-alt.github.io') return;
  var d = e.data;
  if (d && d.type === 'attack-dashboard-height' && typeof d.height === 'number') {
    document.getElementById('attack-dashboard').style.height = Math.ceil(d.height) + 'px';
  }
});
</script>
