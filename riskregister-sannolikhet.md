---
title: Sannolikhetsmodell för riskregistret
utan_fot: true
---
{%- assign risker = site.data.riskregister.risker | sort: "ordning" -%}
{%- assign modell = site.data.riskregister.sannolikhet -%}
<style>
.sm-varning{margin-top:28px;border:1px solid var(--varning);background:var(--varning-yta);border-radius:10px;padding:16px 20px;font-size:15px}
.sm-varning p{margin:0}.sm-varning p+p{margin-top:6px}
.sm-tal{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-top:28px}
.sm-tal>div{background:var(--yta);border:1px solid var(--ram);border-radius:10px;padding:16px 18px}
.sm-tal p{margin:0;font-size:13px;color:var(--dampad)}
.sm-tal strong{display:block;font-size:30px;font-weight:600;line-height:1.2;margin:4px 0;font-variant-numeric:tabular-nums}
.sm-tal select{font:inherit;font-size:22px;font-weight:600;padding:2px 6px;margin:4px 0;border:1px solid var(--ram);border-radius:6px;background:var(--yta);color:var(--text)}
.sm-formel{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:14px;background:var(--platta);border-radius:6px;padding:2px 7px;white-space:nowrap}
.sm-t td,.sm-t th{font-size:13px;vertical-align:top}
.sm-t td.c,.sm-t th.c{text-align:center;white-space:nowrap;font-variant-numeric:tabular-nums}
.sm-t td.id{font-weight:600;white-space:nowrap}
.sm-t tr.sm-rad{cursor:pointer}
.sm-t tr.sm-rad:hover td:not([class*="sm-niva"]){background:var(--markering)}
.sm-t tr.sm-detalj>td{background:var(--platta);padding:14px 16px;white-space:normal}
.sm-niva-Hög{background:color-mix(in srgb,#C0392B 24%,transparent)}
.sm-niva-Medel{background:color-mix(in srgb,#D4A017 28%,transparent)}
.sm-niva-Låg{background:color-mix(in srgb,#2E8B57 24%,transparent)}
.sm-ned{color:#2E8B57;font-weight:600}.sm-upp{color:var(--varning);font-weight:600}
.sm-egen{display:inline-block;font-size:11px;font-weight:600;border-radius:999px;padding:0 8px;background:var(--markering);color:var(--accent)}
.sm-in{display:grid;grid-template-columns:auto repeat(3,minmax(70px,1fr));gap:6px 10px;align-items:center;max-width:520px;margin:10px 0}
.sm-in span{font-size:12px;color:var(--dampad)}
.sm-in input{font:inherit;font-size:13px;width:100%;padding:3px 6px;border:1px solid var(--ram);border-radius:5px;background:var(--yta);color:var(--text);font-variant-numeric:tabular-nums}
.sm-in input:not(:placeholder-shown){border-color:var(--accent);background:var(--markering)}
.sm-knapp{font:inherit;font-size:14px;padding:5px 12px;border:1px solid var(--ram);border-radius:6px;background:var(--yta);color:var(--text);cursor:pointer}
.sm-knapp:hover{border-color:var(--accent)}
.sm-anm{font-size:13px;color:var(--dampad)}
.sm-scen{font-size:13px;color:var(--brod);margin:0 0 8px}
.sm-t tr.sm-detalj>td>p{max-width:920px}
@media print{.sm-knapp,.filter{display:none}}
</style>

<header class="utgava-huvud" markdown="0">
<div class="meta"><span>AOF-Tracker</span><span>Modellversion {{ modell.version }} · {{ modell.datum }} · TLP:CLEAR</span></div>
<h1>Sannolikhetsmodell för riskregistret</h1>
<p class="ingress">Ett verktyg för att ge sannolikheten i <a href="{{ '/riskregister.html' | relative_url }}">riskregistret</a> ett tydligt och granskningsbart underlag. I stället för att sätta en siffra mellan 1 och 5 direkt delar modellen upp varje risk i tre frågor som går att besvara med egen data eller egen bedömning. Resultatet räknas om till registrets skala, så att ni kan se var er bedömning skiljer sig från registrets.</p>
<p class="ingress"><a href="#typisk">Vilken verksamhet?</a> · <a href="#anvanda">Så använder du modellen</a> · <a href="#modell">Till modellen</a> · <a href="#kallor">Datakällor</a> · <a href="#begransningar">Begränsningar</a> · <a href="{{ '/riskregister-sannolikhet.xlsx' | relative_url }}">Ladda ner som kalkylark</a></p>
</header>

<div class="sm-varning" markdown="0">
<p><strong>Värdena i modellen är exempel, inte en bedömning.</strong> {{ modell.metod }}</p>
<p>Använd dem som en utgångspunkt och ersätt dem med era egna värden. Citera inte procentsatserna som fakta.</p>
</div>

<div class="sm-tal" markdown="0">
<div><p>Tidshorisont</p><select id="sm-ar" aria-label="Tidshorisont i år"><option value="1">1 år</option><option value="3" selected>3 år</option><option value="5">5 år</option></select><p>Påverkar sannolikheterna nedan</p></div>
<div><p>Allvarligt intrång inom horisonten</p><strong id="sm-allv">–</strong><p>Konsekvensnivå 4–5, en typisk verksamhet</p></div>
<div><p>Risker där modellen avviker ≥ 2 steg</p><strong id="sm-avv">–</strong><p id="sm-avv-lista">&nbsp;</p></div>
<div><p>Risker med egna värden</p><strong id="sm-egna">0</strong><p>Resten bygger på exempelvärdena</p></div>
</div>

<section class="viktigast" markdown="0">
<h2>Så fungerar modellen</h2>
<p>Modellen följer ISO/IEC 27005:2022, avsnitt 7.3.3, som rekommenderar att sannolikheten för ett riskscenario bedöms utifrån de bidragande händelserna i stället för i ett enda steg. Varje risk delas upp i tre faktorer:</p>
<ul>
<li><strong>A – försök per år:</strong> hur många allvarliga försök eller utlösande händelser verksamheten utsätts för under ett år.</li>
<li><strong>B – andel som lyckas:</strong> sannolikheten att ett försök lyckas med de skydd ni redan har.</li>
<li><strong>C – andel som blir allvarliga:</strong> sannolikheten att en lyckad händelse når den konsekvensnivå som registret anger.</li>
</ul>
<p>För varje faktor anges ett lägsta, ett troligaste och ett högsta värde. Modellen använder medelvärdet av de tre:</p>
<p><span class="sm-formel">händelser per år = A × B</span> &nbsp; <span class="sm-formel">allvarliga per år = A × B × C</span> &nbsp; <span class="sm-formel">P(inom t år) = 1 − e<sup>−t × allvarliga per år</sup></span></p>
<p>Antalet händelser per år räknas om till registrets sannolikhetsskala. Gränserna nedan är satta för att motsvara registrets beskrivningar av varje nivå, och det är ett val som ni kan göra annorlunda:</p>
<div class="tabell"><table class="sm-t"><thead><tr><th>Nivå</th><th>Registrets beskrivning</th><th class="c">Händelser per år</th></tr></thead><tbody>
<tr><td class="c">5</td><td>Pågår eller väntas flera gånger per år</td><td class="c">2 eller fler</td></tr>
<tr><td class="c">4</td><td>Väntas inom ett år</td><td class="c">0,5–2</td></tr>
<tr><td class="c">3</td><td>Kan inträffa inom 1–3 år</td><td class="c">0,2–0,5</td></tr>
<tr><td class="c">2</td><td>Kan inträffa inom 3–5 år</td><td class="c">0,07–0,2</td></tr>
<tr><td class="c">1</td><td>Väntas inte inom fem år</td><td class="c">under 0,07</td></tr>
</tbody></table></div>
</section>

<h2 id="typisk">Vilken verksamhet gäller exempelvärdena?</h2>
<p>Exempelvärdena gäller en tänkt typisk medelstor till stor svensk verksamhet som omfattas av cybersäkerhetslagen. Med medelstor menas enligt EU:s definition minst 50 anställda, och med stor minst 250 anställda eller en omsättning över 50 miljoner euro. Statliga myndigheter, regioner och kommuner som är större än ett medelstort företag ingår också.</p>
<p>Exempel på sådana verksamheter är ett kommunalt energibolag med el och fjärrvärme, en kommun med 20 000–80 000 invånare, en regional vårdgivare, ett logistik- eller industriföretag med några hundra anställda och en statlig myndighet av mellanstorlek.</p>
<p>Exempelvärdena förutsätter att verksamheten har en egen it-funktion eller it-leverantör, grundläggande skydd som MFA för de flesta konton, patchrutiner, EDR och säkerhetskopior, samt beroenden till några viktiga it- och molnleverantörer. Ser det annorlunda ut hos er bör värdena justeras:</p>
<ul>
<li><strong>Större verksamheter</strong> utsätts ofta för fler försök (högre A) men stoppar en större andel av dem (lägre B).</li>
<li><strong>Mindre verksamheter</strong> får färre riktade angrepp men har ofta svagare skydd (högre B).</li>
<li><strong>Verksamheter utan styrsystem</strong> bör sätta A nära noll för R06.</li>
</ul>

<section class="perimeter" id="anvanda" markdown="0">
<h2>Så använder du modellen</h2>
<ol>
<li><strong>Läs exempelvärdena.</strong> Klicka på en risk i tabellen för att se värdena för A, B och C och motiveringen bakom dem.</li>
<li><strong>Samla underlag.</strong> Ta fram er egen incidenthistorik för de senaste två till tre åren: antal nätfiskeförsök som nått användare, kapade konton, blockerade intrångsförsök, bedrägeriförsök och incidenter hos leverantörer. Se <a href="#kallor">Datakällor</a> för vad externa källor kan och inte kan användas till.</li>
<li><strong>Fyll i egna värden.</strong> Skriv in era värden i fälten under en risk. Ett tomt fält använder exempelvärdet. Fyll gärna i bara det ni har data för, till exempel B för en enda risk.</li>
<li><strong>Bedöm i grupp.</strong> Låt två eller tre personer fylla i värdena var för sig och jämför sedan, i stället för att en person gör hela bedömningen.</li>
<li><strong>Jämför med registret.</strong> Kolumnen Avvikelse visar var modellen hamnar en eller flera nivåer från registrets sannolikhet. Det är dessa risker som är värda att diskutera.</li>
<li><strong>Spara och följ upp.</strong> Exportera era värden som CSV och spara filen tillsammans med er riskanalys. Värdena sparas också i den här webbläsaren, men inte någon annanstans. Gör om bedömningen när ni har ett nytt års incidentdata.</li>
</ol>
</section>

<h2 id="modell">Modellen</h2>
<div class="filter" markdown="0">
<button type="button" class="sm-knapp" id="sm-export">Exportera CSV</button>
<label class="sm-knapp" for="sm-import-fil" style="margin:0">Importera CSV</label><input type="file" id="sm-import-fil" accept=".csv,text/csv" hidden>
<button type="button" class="sm-knapp" id="sm-rensa">Rensa egna värden</button>
<span id="sm-status" class="sm-anm" role="status"></span>
</div>
<div class="bred" markdown="0"><div class="tabell">
<table class="sm-t" id="sm-tabell">
<thead><tr><th>ID</th><th>Risk</th><th class="c" title="Registrets sannolikhet">Registret S</th><th class="c" title="Modellens sannolikhet">Modellen S</th><th class="c">Avvikelse</th><th class="c" title="Registrets konsekvens">K</th><th class="c">Ny nivå</th><th class="c" title="Sannolikhet att registrets konsekvens nås inom tidshorisonten">P inom horisonten</th><th>Underlag</th></tr></thead>
<tbody></tbody>
</table>
</div></div>
<p class="sm-anm">Klicka på en rad för att se och ändra A, B och C. S = sannolikhet, K = registrets konsekvens. Registrets sannolikhet och konsekvens hämtas från den aktuella versionen av registret. Ny nivå = modellens sannolikhet × registrets konsekvens, med registrets gränser: Hög 12–25, Medel 5–10, Låg 1–4.</p>
<p class="sm-anm">”Allvarligt intrång” summerar R01, R02, R04 och R06–R10. R19 räknas inte med, eftersom den förstärker de andra riskerna och annars skulle räknas två gånger. Summeringen antar att riskerna är oberoende av varandra, vilket gör den något för hög.</p>

<h2 id="kallor">Datakällor</h2>
<p>Den viktigaste källan är er egen incidenthistorik. Externa källor beskriver främst hur incidenter fördelar sig, inte hur ofta en enskild verksamhet drabbas. De passar därför bäst för att rimlighetspröva och vikta era värden.</p>
<div class="tabell" markdown="0"><table class="sm-t">
<thead><tr><th>Källa</th><th>Kan användas för</th><th>Kan inte användas för</th></tr></thead>
<tbody>
<tr><td>Egen incidenthistorik (incidentärenden, e-postskydd, inloggnings- och EDR-loggar, rapporter till CERT-SE och IMY)</td><td>A och B direkt, och C för de risker där ni har haft incidenter</td><td>Risker som ni ännu inte har råkat ut för</td></tr>
<tr><td><a href="https://www.enisa.europa.eu/topics/cyber-threats/threat-landscape">ENISA Threat Landscape</a></td><td>Vilka hot, sektorer och ingångsvägar som dominerar i EU</td><td>Frekvens per verksamhet</td></tr>
<tr><td><a href="https://www.verizon.com/business/resources/reports/dbir/">Verizon DBIR</a></td><td>Ingångsvägar och andel intrång som involverar tredje part eller ransomware</td><td>Frekvens per verksamhet; datan är global och bygger på utredda intrång</td></tr>
<tr><td><a href="https://cyberstats.se/">cyberstats.se</a> (incidentdata från FM CyberSecurity, CC BY 4.0)</td><td>Fördelningen mellan typer av offentligt kända incidenter i Sverige</td><td>Frekvens per verksamhet; bara incidenter som blivit offentliga ingår</td></tr>
</tbody></table></div>
<p class="sm-anm">En jämförelse med cyberstats.se i december 2026 visade att exempelvärdenas fördelning mellan ransomware, bedrägeri och leverantörsintrång stämmer väl med offentligt kända svenska incidenter, medan insiderhot (R12) är undervärderat. Den totala nivån kunde inte kontrolleras.</p>

<h2 id="begransningar">Begränsningar</h2>
<ul>
<li>Exempelvärdena är AI-genererade och har inte granskats av experter. De gäller en tänkt typisk svensk verksamhet som omfattas av cybersäkerhetslagen.</li>
<li>Modellen räknar med medelvärden. Osäkerheten i varje faktor syns därför inte i resultatet; jämför gärna resultatet med era lägsta och högsta värden.</li>
<li>Gränserna mellan nivåerna på sannolikhetsskalan är ett val. Med andra gränser kan en risk byta nivå, till exempel ransomware (R01).</li>
<li>Kända svagheter i exempelvärdena: insiderhot (R12) är troligen för lågt, och nivån för allvarliga intrång kan vara för hög.</li>
<li>Modellen ersätter inte er egen riskanalys och bedömer inte konsekvensen; den tar registrets konsekvensnivå som given.</li>
</ul>

<script id="sm-data" type="application/json">{"risker":[{% for r in risker %}{"id":{{ r.id | jsonify }},"s":{{ r.sannolikhet | jsonify }},"k":{{ r.konsekvens | jsonify }},"scenario":{{ r.riskscenario | jsonify }}}{% unless forloop.last %},{% endunless %}{% endfor %}],"modell":{{ modell | jsonify }}}</script>
<script>
(function(){
  var D=JSON.parse(document.getElementById('sm-data').textContent);
  var M={};D.modell.risker.forEach(function(r){M[r.id]=r;});
  var risker=D.risker.filter(function(r){return M[r.id];});
  var F=['A','B','C'],L=['lägsta','troligaste','högsta'];
  var NYCKEL='aof-sannolikhet-v1',egna={};
  try{egna=JSON.parse(localStorage.getItem(NYCKEL)||'{}')||{};}catch(e){egna={};}
  function spara(){try{localStorage.setItem(NYCKEL,JSON.stringify(egna));}catch(e){}}
  function tal(x){return typeof x==='number'&&isFinite(x);}
  function varde(id,f,i){var e=egna[id]&&egna[id][f];if(e&&tal(e[i]))return e[i];return M[id][f][i];}
  function medel(id,f){return (varde(id,f,0)+varde(id,f,1)+varde(id,f,2))/3;}
  function antalEgna(id){var n=0;F.forEach(function(f){for(var i=0;i<3;i++)if(egna[id]&&egna[id][f]&&tal(egna[id][f][i]))n++;});return n;}
  function niva(lam){var s=D.modell.skala;for(var i=0;i<s.length;i++)if(lam>=s[i].min)return s[i].niva;return 1;}
  function nivaText(v){return v>=12?'Hög':v>=5?'Medel':'Låg';}
  function pct(p){return (p*100).toLocaleString('sv-SE',{maximumFractionDigits:p<0.1?1:0})+' %';}
  function fmt(x){return x.toLocaleString('sv-SE',{maximumFractionDigits:4});}
  function ar(){return +document.getElementById('sm-ar').value;}
  function berakna(r){var inc=medel(r.id,'A')*medel(r.id,'B');var allv=inc*medel(r.id,'C');var s=niva(inc);return {inc:inc,allv:allv,s:s,avv:s-r.s,ny:s*r.k,p:1-Math.exp(-ar()*allv)};}
  var tbody=document.querySelector('#sm-tabell tbody');
  function bygg(){
    tbody.innerHTML='';
    risker.forEach(function(r){
      var m=M[r.id];
      var tr=document.createElement('tr');tr.className='sm-rad';tr.tabIndex=0;tr.dataset.id=r.id;tr.setAttribute('aria-expanded','false');
      tr.innerHTML='<td class="id">'+r.id+'</td><td>'+esc(m.kort)+'</td><td class="c">'+r.s+'</td><td class="c" data-k="s"></td><td class="c" data-k="avv"></td><td class="c">'+r.k+'</td><td class="c" data-k="ny"></td><td class="c" data-k="p"></td><td data-k="u"></td>';
      var det=document.createElement('tr');det.className='sm-detalj';det.hidden=true;
      var h='<td colspan="9"><p class="sm-scen">'+esc(r.scenario)+'</p><p class="sm-anm"><strong>Motivering för exempelvärdena:</strong> '+esc(m.motivering)+'</p><div class="sm-in"><span></span>'+L.map(function(l){return '<span>'+l+'</span>';}).join('');
      var namn={A:'A – försök per år',B:'B – andel som lyckas (0–1)',C:'C – andel som blir allvarliga (0–1)'};
      F.forEach(function(f){h+='<span>'+namn[f]+'</span>';for(var i=0;i<3;i++){var e=egna[r.id]&&egna[r.id][f]&&tal(egna[r.id][f][i])?egna[r.id][f][i]:'';h+='<input type="text" inputmode="decimal" data-id="'+r.id+'" data-f="'+f+'" data-i="'+i+'" placeholder="'+fmt(m[f][i])+'" value="'+(e===''?'':fmt(e))+'" aria-label="'+r.id+' '+namn[f]+' '+L[i]+'">';}});
      h+='</div><p class="sm-anm" data-k="kalk"></p></td>';det.innerHTML=h;
      function vaxla(){det.hidden=!det.hidden;tr.setAttribute('aria-expanded',String(!det.hidden));}
      tr.addEventListener('click',vaxla);tr.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();vaxla();}});
      tbody.appendChild(tr);tbody.appendChild(det);
    });
  }
  tbody.addEventListener('input',function(e){var t=e.target;if(!t.dataset||!t.dataset.f)return;var id=t.dataset.id,f=t.dataset.f,i=+t.dataset.i;var v=parseFloat(String(t.value).replace(/\s/g,'').replace(',','.'));egna[id]=egna[id]||{};egna[id][f]=egna[id][f]||[null,null,null];egna[id][f][i]=(t.value.trim()===''||!isFinite(v))?null:v;spara();uppdatera();});
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function uppdatera(){
    var avv=[],nEgna=0,allvSum=0;
    risker.forEach(function(r){
      var b=berakna(r),tr=tbody.querySelector('tr.sm-rad[data-id="'+r.id+'"]');if(!tr)return;
      var q=function(k){return tr.querySelector('[data-k="'+k+'"]');};
      q('s').textContent=b.s;
      q('avv').innerHTML=b.avv===0?'0':'<span class="'+(b.avv<0?'sm-ned':'sm-upp')+'">'+(b.avv>0?'+':'−')+Math.abs(b.avv)+'</span>';
      var nv=nivaText(b.ny);q('ny').className='c sm-niva-'+nv;q('ny').textContent=nv+' ('+b.ny+')';
      q('p').textContent=pct(b.p);
      var n=antalEgna(r.id);if(n)nEgna++;
      q('u').innerHTML=n===0?'<span class="sm-anm">Exempelvärden</span>':(n===9?'<span class="sm-egen">Egna värden</span>':'<span class="sm-egen">Blandat ('+n+'/9)</span>');
      if(Math.abs(b.avv)>=2)avv.push(r.id);
      if(M[r.id].allvarligt_intrang)allvSum+=b.allv;
      var det=tr.nextElementSibling,k=det&&det.querySelector('[data-k="kalk"]');
      if(k)k.textContent='Händelser per år: '+fmt(+b.inc.toFixed(3))+' → nivå '+b.s+'. Med registrets konsekvens per år: '+fmt(+b.allv.toFixed(3))+' → '+pct(b.p)+' inom '+ar()+' år.';
    });
    document.getElementById('sm-avv').textContent=avv.length;
    document.getElementById('sm-avv-lista').textContent=avv.length?avv.join(', '):'Inga';
    document.getElementById('sm-egna').textContent=nEgna;
    document.getElementById('sm-allv').textContent=pct(1-Math.exp(-ar()*allvSum));
  }
  function status(t){document.getElementById('sm-status').textContent=t;}
  document.getElementById('sm-ar').addEventListener('change',uppdatera);
  document.getElementById('sm-rensa').addEventListener('click',function(){if(!confirm('Rensa alla egna värden i den här webbläsaren?'))return;egna={};spara();bygg();uppdatera();status('Egna värden rensade.');});
  document.getElementById('sm-export').addEventListener('click',function(){
    var sv=function(x){return x==null?'':String(x).replace('.',',');};
    var rad=['id;risk;faktor;egen_lägsta;egen_troligaste;egen_högsta;använt_lägsta;använt_troligaste;använt_högsta;modellens_sannolikhet;registrets_sannolikhet;konsekvens;p_inom_'+ar()+'_år'];
    risker.forEach(function(r){var b=berakna(r);F.forEach(function(f){var e=(egna[r.id]&&egna[r.id][f])||[null,null,null];var anv=[0,1,2].map(function(i){return sv(varde(r.id,f,i));});rad.push([r.id,'"'+M[r.id].kort.replace(/"/g,'""')+'"',f].concat(e.map(function(x){return tal(x)?sv(x):'';}),anv,[b.s,r.s,r.k,sv((b.p*100).toFixed(1))]).join(';'));});});
    var blob=new Blob(['\ufeff'+rad.join('\r\n')],{type:'text/csv;charset=utf-8'});var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='sannolikhetsmodell.csv';document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},500);status('CSV exporterad.');
  });
  document.getElementById('sm-import-fil').addEventListener('change',function(e){
    var fil=e.target.files[0];if(!fil)return;var lasare=new FileReader();
    lasare.onload=function(){var n=0;String(lasare.result).replace(/^\ufeff/,'').split(/\r?\n/).slice(1).forEach(function(l){
      var c=l.match(/("([^"]|"")*"|[^;]*)(;|$)/g);if(!c)return;c=c.map(function(x){return x.replace(/;$/,'').replace(/^"|"$/g,'');});
      var id=c[0],f=c[2];if(!M[id]||F.indexOf(f)<0)return;
      var v3=[3,4,5].map(function(j){var t=String(c[j]||'').trim();var v=parseFloat(t.replace(',','.'));return t!==''&&isFinite(v)?v:null;});if(!v3.some(tal))return;
      egna[id]=egna[id]||{};egna[id][f]=v3;n++;});
      spara();bygg();uppdatera();status(n?'Importerade '+n+(n===1?' rad':' rader')+' med egna värden.':'Inga egna värden hittades i filen.');e.target.value='';};
    lasare.readAsText(fil,'utf-8');
  });
  bygg();uppdatera();
})();
</script>
