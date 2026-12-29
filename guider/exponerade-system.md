---
title: "Guide: exponerade system"
---
# Guide: exponerade system

[In English]({{ '/en/guides/exposed-systems.html' | relative_url }}) · [En français]({{ '/fr/guides/systemes-exposes.html' | relative_url }})

[← Guider för åtgärder]({{ '/guider/' | relative_url }}) · Senast uppdaterad: 2026-12-29

<img src="{{ '/assets/guider/exponerade-system.png' | relative_url }}" alt="Tidslinje: 0 timmar utnyttjad sårbarhet blir känd, 24 timmar isolering eller virtuell patch, 72 timmar full patch, därefter undersökning och byte av nycklar." width="1200" height="630" style="width:100%;height:auto;border-radius:10px;border:1px solid var(--ram);margin:8px 0 4px">

## Syfte och förutsättningar

En beslutad rutin som tar en utnyttjad sårbarhet i ett internetexponerat system till åtgärd inom ett dygn minskar den högst värderade risken i [riskregistret]({{ '/riskregister.html' | relative_url }}). Hantering av sårbarheter (A.8.8) berör 44 % av registrets samlade riskvärde. Underlaget är gratis; det som oftast saknas är beslutet om vem som får stänga av vad, och hur snabbt.

<div class="tabell">

| Risk | Värde | Vad guiden gör mot den |
| --- | --- | --- |
| R04 Sårbarheter och felkonfigurationer i exponerade system | 25 | Snabbare patchning, nödrutin och efterkontroll |
| R01 Utpressningsangrepp | 20 | Stänger vägen in via sårbara vpn, brandväggar och webbservrar |
| R09 Intrång via leverantör | 16 | Skyddar ärendesystem och begränsar skadan när en leverantör drabbas |
| R19 Autonoma AI-drivna angrepp | 16 | Kortar tiden som agenter hinner utnyttja nya sårbarheter |
| R06 OT-/styrsystem | 15 | Tar bort OT från internet |
| R07 Statligt spionage | 15 | Snabb patchning och integritetskontroll av kantenheter |

</div>

AI har kortat tiden från publicerad sårbarhet till utnyttjande. I registret finns exempel på massutnyttjande dagen efter att rättningen kom, och på agentiska verktyg som togs i bruk inom några timmar efter de första angreppen.

**Det här behövs:** en ägare för varje exponerat system, ett beslut från ledningen om nödrutinen i del 3, och tillgång till CISA KEV, ENISA EU KEV och CERT-SE.

## Del 1: Förteckning över det exponerade

Ett system som inte finns i förteckningen blir inte patchat. Börja med det som syns från internet.

1. **Lista allt som är nåbart utifrån:** vpn, brandväggar, e-postservrar, webbservrar, egna SSO-servrar, fjärråtkomst, ärendesystem, hanteringsgränssnitt, API:er och molntjänster med publika adresser.
2. **Jämför med vad andra ser.** Slå upp era egna adresser i publika söktjänster, enligt [perimeterchecklistan]({{ '/perimeter-tips.html' | relative_url }}). Anslut till CERT-SE:s tjänst ANTS. Den är gratis och öppen för alla svenska organisationer, även privata bolag.
3. **Anteckna produkt, version, ägare och leverantör** för varje system. Det är vad som behövs för att snabbt se om en ny sårbarhet berör er.
4. **Ta med molnkonfigurationen:** exponerade API-nycklar, långlivade SAS-token och lagring med Shared Key-åtkomst ger direkt åtkomst till data utan någon sårbarhet.
5. **Uppdatera förteckningen varje månad** och vid varje förändring.

### Verktyg: kontrollera er förteckning

Med vår [tillgångsförteckning]({{ '/tillgangar/' | relative_url }}) kan ni stämma av er inventering mot 33 typer av tillgångar, eller börja från noll. Ange för varje tillgång om den nås från internet, produkt och version, ägare och leverantör. Skriv alternativen från nödrutinen i del 3 som en anteckning.

Ta med hela leverantörskedjan, inte bara den ni har avtal med. Enligt [MCFFS 2026:11]({{ '/mcffs-2026-11.html' | relative_url }}) ska verksamhetsutövaren hantera behovet av att leverantören ger information om sina underleverantörer (4 kap. 2 §). Enligt de allmänna råden bör ni också värdera risker som kommer från underleverantörer (4 kap. 1 §) och ta med utkontrakterad informationsbehandling och leverantörernas kontaktuppgifter i förteckningen (4 kap. 9 §). Föreskriften gäller väsentliga och viktiga verksamhetsutövare enligt cybersäkerhetslagen, med undantag för vissa sektorer. Men risken finns för alla, så gör gärna likadant även om ni inte omfattas.

<img src="{{ '/assets/guider/tre-led-av-leverantorer.png' | relative_url }}" alt="Kedja med fyra steg: er verksamhet, systemleverantör i led 1, driftleverantör i led 2 och datahall eller moln i led 3. Krav förs vidare i varje avtal och incidenter rapporteras hela vägen tillbaka." width="1200" height="630" loading="lazy" style="width:100%;height:auto;border-radius:10px;border:1px solid var(--ram);margin:8px 0 4px">

Filtret ”Nås från internet” visar sedan det exponerade, och fliken Följ upp visar vilka uppgifter som saknas. Ni fyller i verktyget för hand; det söker inte av era adresser. Uppgifterna sparas bara i er webbläsare, så ta en säkerhetskopia och hantera den som känslig. Lägg inte in säkerhetsskyddsklassificerade uppgifter.

## Del 2: Prioritera efter risk, inte efter poäng

CISA:s direktiv BOD 26-04 från juni 2026 låter fyra frågor styra prioriteringen i stället för CVSS-poäng. Direktivet är bindande för federala myndigheter i USA, men CISA skriver att metoden fungerar för alla organisationer. Den riktar resurserna mot den lilla del av sårbarheterna som verkligen är farlig.

<div class="tabell">

| Fråga | Ett ja betyder | Var svaret finns |
| --- | --- | --- |
| Är tillgången exponerad mot internet? | Vem som helst kan försöka utnyttja den | Er egen förteckning (del 1) |
| Finns sårbarheten i KEV? | Den utnyttjas redan | CISA KEV och ENISA EU KEV |
| Kan utnyttjandet automatiseras? | Den kan massutnyttjas av skript och AI-agenter | CISA:s berikade sårbarhetsdata (Vulnrichment) och leverantören |
| Får angriparen full kontroll? | Angriparen kan ta över systemet, inte bara läsa eller störa | CISA:s berikade sårbarhetsdata och leverantören |

</div>

**Frister.** CISA:s beslutsträd ger fristerna nedan. De är maxtider.

<div class="tabell">

| Exponerad | I KEV | Automatiserbar | Full kontroll | Delvis kontroll |
| --- | --- | --- | --- | --- |
| Ja | Ja | Ja | 3 dagar och forensisk kontroll | 3 dagar |
| Ja | Ja | Nej | 3 dagar och forensisk kontroll | 14 dagar |
| Ja | Nej | Ja | 3 dagar | 14 dagar |
| Ja | Nej | Nej | 14 dagar | 60 dagar |
| Nej | Ja | Ja | 3 dagar och forensisk kontroll | 14 dagar |
| Nej | Ja | Nej | 14 dagar | 14 dagar |
| Nej | Nej | Ja | 60 dagar | 60 dagar |
| Nej | Nej | Nej | Vid nästa systemuppgradering | Vid nästa systemuppgradering |

</div>

**Vår rekommendation för de allvarligaste fallen:** för exponerade system med en sårbarhet i KEV, isolering eller virtuell patch inom 24 timmar och full patch inom 72 timmar (Unit 42). Patchfristen är lika lång som direktivets tre dagar, men skyddet ska vara på plats redan första dygnet. Programvara utan support saknar frist i direktivet; planera för avveckling eller isolering.

**Tre saker till från direktivet:**

1. **Gör en forensisk kontroll inom tre dagar** när sårbarheten finns i KEV och ger full kontroll, utom när systemet inte är exponerat och utnyttjandet inte heller går att automatisera. En patch tar inte bort det angriparen redan har lagt in (del 4).
2. **Ta bort exponeringen om patch inte hinns med.** En brandväggsregel eller segmentering som tar bort internetexponeringen kan enligt Cloud Security Alliance räknas som likvärdig med patch för fristen. Kontrollera regelbundet att skyddet fortfarande gäller.
3. **Märk exponerade tillgångar och bekräfta dem varje kvartal.** Exponeringen ändras över tid, och fristerna bygger på att förteckningen stämmer.

I en pilot hamnade enligt Cloud Security Alliance omkring 1 % av sårbarheterna i gruppen med tre dagar, och omkring 60 % kunde vänta till nästa planerade uppgradering (sekundär uppgift, inte kontrollerad).

Prenumerera på KEV-listorna och leverantörernas säkerhetsmeddelanden för de produkter som finns i förteckningen. Vänta inte på KEV om leverantören eller CERT-SE uppger att en sårbarhet utnyttjas. Ärendesystemet HaloPSA angreps den 28 december 2026, inom ett dygn efter att en färdig angreppskod hade publicerats och innan sårbarheten fanns i KEV. I slutet av december 2026 angreps PaperCut NG/MF innan det fanns någon rättning eller något CVE-nummer, och sårbarheterna saknades därför i båda KEV-listorna. Rättningen kom den 29 december, i version 26.0.8 och 25.0.15. Version 24 och äldre får ingen rättning.

### Källor att bevaka för sårbarheter

<div class="tabell">

| Källa | Vad den ger | Användning |
| --- | --- | --- |
| CISA KEV | Sårbarheter som bevisat utnyttjas, med datum | Första prioritet; prenumerera på uppdateringar |
| ENISA EU KEV och EUVD | Utnyttjade sårbarheter rapporterade av europeiska CSIRT och leverantörer | Komplement med europeiskt perspektiv |
| CERT-SE | Varningar, sårbarhetsinformation på svenska och tjänsten ANTS | Svenskt läge och direkta varningar om era adresser |
| Leverantörernas säkerhetsmeddelanden (PSIRT) | Rättningar, tillfälliga åtgärder och indikatorer för utnyttjande | Prenumerera för varje produkt i förteckningen |
| EPSS (FIRST) | Sannolikhet att en sårbarhet utnyttjas inom 30 dagar | Prioritera bland sårbarheter som inte finns i KEV |
| NVD och CVSS | Beskrivning och allvarlighetsgrad | Grunddata, inte ensam grund för prioritering |

</div>

## Del 3: Nödrutin när patch saknas

När en sårbarhet utnyttjas och rättning saknas är det snabbaste skyddet att ta bort exponeringen. Besluta i förväg, så att ingen behöver vänta på ett möte.

1. **Besluta vem som får stänga av.** Ledningen ger IT-chefen eller säkerhetschefen rätt att isolera eller stänga av en exponerad tjänst utan ytterligare beslut, när en utnyttjad sårbarhet saknar rättning.
2. **Ha alternativen klara per system.** För varje exponerat system: kan det stängas av, läggas bakom vpn eller zero trust-åtkomst, eller skyddas med en regel i WAF eller brandvägg? Skriv ner det i förteckningen.
3. **Kommunicera.** En färdig text till verksamheten och kunderna om att en tjänst är tillfälligt otillgänglig av säkerhetsskäl.
4. **Följ leverantörens tillfälliga åtgärder** och kontrollera samtidigt om systemet redan har utnyttjats (del 4).
5. **Tidsmål:** isolering inom några timmar efter att ni fått kännedom om aktivt utnyttjande.

## Del 4: Efter patch

En patch stänger sårbarheten men tar inte bort det angriparen redan har lagt in. Flera fall i registret visar att nycklar och bakdörrar finns kvar efter patch.

1. **Starta om tjänsten.** Återvinn applikationspoolen eller starta om webbtjänsten, så att bakdörrar som bara finns i minnet försvinner.
2. **Undersök om systemet redan har utnyttjats.** Leta efter webbskal, nya schemalagda uppgifter, nya konton, okända fjärrstyrningsprogram, undantag i skyddsprogrammet och kompilering från ovanliga mappar. Larm 5–7 i [guiden om tio larm]({{ '/guider/tio-larm.html' | relative_url }}) hjälper.
3. **Byt nycklar och hemligheter** som servern har haft, t.ex. maskinnycklar för webbapplikationer, certifikat och lösenord till tjänstekonton, om det finns minsta tecken på utnyttjande. Gäller det en egen SSO-server: byt alla signeringsnycklar och Kerberos-nycklar och registrera om användarnas engångskoder. I registret finns ett fall där sådana nycklar stals och kan ge inloggning som valfri användare förbi MFA.
4. **Om det är en leverantör som har drabbats:** byt de lösenord, nycklar och hemligheter som leverantören förvarar åt er. Kontrollera ovanliga förfrågningar från leverantören via en annan kanal, t.ex. ett telefonnummer ni redan har.
5. **Anslut inte en isolerad server igen** förrän den är patchad och undersökt. Opatchade servrar har utnyttjats på nytt inom minuter.
6. **Bygg om** servern om skyddsprogrammet har stängts av eller okända schemalagda uppgifter hittas. Det går inte att lita på att städning hittar allt.
7. **Utgå från att intrånget fortsätter.** Massutnyttjade sårbarheter har lett till utpressningsprogram inom ungefär ett dygn.

## Del 5: Härda och minska ytan

Härdning betyder att stänga av allt som inte behövs och ställa in resten säkert, enligt en baslinje som går att kontrollera. Det minskar både antalet sårbarheter som berör er och skadan när en sårbarhet utnyttjas innan den hunnit patchas.

### Utgå från en etablerad baslinje

Skriv inte egna härdningslistor från början. Välj en baslinje per typ av system, dokumentera avsteg och kontrollera mot den. NCSC:s tio rekommenderade säkerhetsåtgärder är en bra svensk utgångspunkt för vad som ska göras först.

<div class="tabell">

| Typ av system | Baslinje att utgå från | Kommentar |
| --- | --- | --- |
| Kantenheter (vpn, brandväggar, lastbalanserare) | Leverantörens härdningsguide och den gemensamma vägledningen om kantenheter från ASD, CISA, NCSC-UK med flera (februari 2025) | Leverantörens guide styr inställningarna; den gemensamma vägledningen styr loggning, hantering och livscykel |
| Windows-servrar | Microsofts säkerhetsbaslinjer (Security Compliance Toolkit) eller CIS Benchmarks | Microsofts baslinjer kan läsas in direkt som grupprinciper |
| Linux-servrar | CIS Benchmarks för distributionen, eller DISA STIG | Välj nivå 1 som utgångspunkt |
| Webbservrar (IIS, Apache, nginx) | CIS Benchmarks för respektive webbserver | Komplettera med TLS-inställningar enligt en välkänd mall, t.ex. TLSRef (tidigare Mozillas verktyg) |
| Egna webbapplikationer och API:er | OWASP ASVS och OWASP API Security Top 10 | Krav vid utveckling och upphandling |
| Molnmiljöer | CIS Benchmarks för Microsoft 365, Azure, AWS eller Google Cloud | Molnleverantörens egna säkerhetsrekommendationer täcker ofta mer |

</div>

### Härda kantenheter

Kantenheter pekas ut i tre av registrets risker (R04, R01 och R07) och saknar ofta EDR. Den gemensamma vägledningen från ASD, CISA och NCSC-UK med flera ger grunden:

1. **Hanteringsgränssnittet ska aldrig nås från internet**, bara från ett separat hanteringsnät eller via adminarbetsstationer.
2. **Stäng av tjänster och funktioner som inte används**, t.ex. webbportaler, gamla vpn-protokoll och fjärrhantering från molnet.
3. **Kräv nätfiskeresistent MFA** för administration och för vpn-användare där det går.
4. **Skicka loggar till central lagring** och spara dem minst 12 månader. Bakdörrar i nätverksutrustning har legat kvar i över ett år.
5. **Kontrollera integriteten** med leverantörens verktyg efter varje kritisk sårbarhet, och efter misstänkt intrång.
6. **Byt ut enheter utan support** och välj leverantörer som publicerar sårbarheter öppet och har en tydlig livscykel. I februari 2026 varnade CISA, FBI och brittiska NCSC för att statliga aktörer utnyttjar kantenheter utan support.

### Härda webbservrar

1. **Skrivskyddade webbrötter** så att webbskal inte kan läggas in.
2. **Applikationspooler och tjänster körs med egna konton** med minsta behörighet, aldrig som SYSTEM eller root.
3. **WAF i blockeringsläge** med begränsning av antal anrop.
4. **Begränsa utgående trafik** till det som behövs. En komprometterad server ska inte kunna hämta verktyg, kontakta en styrserver eller angripa nästa server. Larma när en webbserver söker igenom andra värdar eller när undantag läggs in i skyddsprogrammet. Så sprider sig den mask som registret beskriver.
5. **Inga hemligheter i konfigurationsfiler**; använd ett nyckelvalv och rotera maskinnycklar.

### Minska ytan

1. **Exponera bara det som måste.** Hanteringsgränssnitt, konsoler och API:er ska ligga bakom vpn, zero trust-åtkomst eller ömsesidig TLS.
2. **Ta bort OT och styrsystem från internet.** Leverantörers fjärråtkomst ska gå via en kontrollerad väg med MFA och loggning. Geoblockering räcker inte som skydd enligt NCSC.
3. **Skydda ärende- och kundhanteringssystem.** De lagrar ofta lösenord och nycklar. Låt dem inte nås direkt från internet, patcha dem direkt och ge databaskontot bara de rättigheter som behövs. Fråga era leverantörer hur deras system skyddas och vilka av era hemligheter som lagras där.
4. **Segmentera DMZ** från Active Directory, identitetsplattform, virtualisering och säkerhetskopior.
5. **Rotera och begränsa molnnycklar:** bara kortlivade delegerade SAS-token och ingen Shared Key-åtkomst.
6. **Avveckla programvara utan support** eller isolera den tills den kan bytas ut.

### Kontrollera att härdningen håller

Konfigurationer glider. Kontrollera mot baslinjen automatiskt, t.ex. med CIS-CAT, säkerhetskonfigurationsbedömningen i er sårbarhetsskanner eller Defender Vulnerability Management, och gå igenom avvikelserna varje månad.

## Checklista

- [ ] Förteckning över exponerade system med produkt, version och ägare
- [ ] Egna adresser kontrollerade i publika söktjänster
- [ ] Prenumeration på CISA KEV, ENISA EU KEV, CERT-SE och leverantörernas meddelanden
- [ ] Tidsmål för patchning beslutade och kommunicerade
- [ ] Nödrutin beslutad av ledningen, med alternativ per system
- [ ] Rutin efter patch: omstart, undersökning, byte av nycklar
- [ ] Härdningsbaslinje vald och dokumenterad för varje typ av exponerat system
- [ ] Kantenheter härdade enligt leverantörens guide och den gemensamma vägledningen om kantenheter
- [ ] Webbservrar med skrivskyddade webbrötter, egna tjänstekonton och WAF i blockeringsläge
- [ ] Hanteringsgränssnitt bakom vpn eller zero trust
- [ ] Utgående trafik från webbservrar begränsad
- [ ] Egna ärendesystem inte nåbara direkt från internet, och leverantörerna tillfrågade om sina
- [ ] OT och styrsystem inte nåbara från internet
- [ ] Programvara utan support avvecklad eller isolerad
- [ ] Automatisk kontroll mot härdningsbaslinjen, med månatlig genomgång av avvikelser

## Källor

- [Riskregister – Cyberhotlandskapet 2026/2027]({{ '/riskregister.html' | relative_url }}), version 6.15: åtgärderna för R04, R01, R09, R19, R06 och R07
- [Kontrollera din egen perimeter]({{ '/perimeter-tips.html' | relative_url }}) – AOF-Tracker
- [Breaking the Agentic Attack Lifecycle](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) – Unit 42, 2026-12-21 (via AOF-Trackers sammanställning): tidsmål 24 och 72 timmar, segmentering av DMZ
- [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/) – BleepingComputer (sekundär, via AOF-Trackers CTI-bevakning 2026-12-26)
- [PaperCut 26.0.8 Fixes 7 Flaws](https://securityonline.info/papercut-26-0-8-cve-2026-160619/) – SecurityOnline, 2026-12-29 (sekundär): rättade versioner och version 24
- [Public “Halo2Shell” Exploit](https://www.huntress.com/blog/halo2shell-halopsa) – Huntress, 2026-12-28: angrepp mot HaloPSA, lagrade hemligheter och råd till leverantörens kunder
- [CISA och partner publicerar vägledning om kantenheter](https://cisa.gov/news-events/alerts/2025/02/04/cisa-partners-asds-acsc-cccs-ncsc-uk-and-other-international-and-us-organizations-release-guidance) – CISA, 2025-02-04
- [Security considerations for edge devices](https://www.cyber.gov.au/publication/security-considerations-for-edge-devices) och [Mitigation strategies for edge devices: practitioner guidance](https://www.cyber.gov.au/publication/mitigation-strategies-for-edge-devices-practitioner-guidance) – ASD:s ACSC med partner
- [Security Compliance Toolkit](https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/security-compliance-toolkit-10) – Microsoft Learn: Microsofts säkerhetsbaslinjer
- NCSC: [Det svenska cyberhotlandskapet, med tio rekommenderade säkerhetsåtgärder](https://www.ncsc.se/cyberhotlandskapet) och [fördjupade råd för skydd av OT-miljöer](https://www.ncsc.se/sv/cybersakerhet/operativ-teknik/fordjupade-rad-och-rekommendationer/)
- [MCFFS 2026:11](https://www.mcf.se/contentassets/5bf554ffb4404abc99467124edead886/mcffs-2026-11.pdf) – Myndigheten för civilt försvar: 4 kap. 1, 2 och 9 §§ om underleverantörer, leveranskedjor och förteckning
- CERT-SE: [ANTS](https://www.cert.se/tjanster/ants/), kostnadsfri för alla svenska verksamheter
- [BOD 26-02: Mitigating Risk From End-of-Support Edge Devices](https://www.cisa.gov/news-events/directives/bod-26-02-mitigating-risk-end-support-edge-devices) – CISA, 2026-02-05
- Härdningsbaslinjer: [CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks), [DISA STIG](https://public.cyber.mil/stigs/downloads/) och [TLSRef Configurator](https://configurator.tlsref.org/), som har ersatt Mozillas TLS-verktyg
- Webbapplikationer och API:er: [OWASP ASVS 5.0.0](https://owasp.org/www-project-application-security-verification-standard/) (maj 2025) och [OWASP API Security Top 10 2023](https://api-security.owasp.org/editions/2023/en/0x11-t10/)
- Sårbarheter: [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), [ENISA EU KEV och EUVD](https://www.enisa.europa.eu/topics/vulnerability-services) och [EPSS](https://www.first.org/epss/) (FIRST)
- [BOD 26-04: Prioritizing Security Updates Based on Risk](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk) – CISA, 2026-06-10 (uppgifterna kommer från pressmeddelandet, CISA:s grafik och sekundära källor, inte från direktivets fulltext) och [CISA:s pressmeddelande](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/41b445a): de fyra faktorerna, märkning av exponerade tillgångar och kontroll av kompromettering. Grafiken ”Remediation Timelines” från CISA ger fristerna
- [CSA Research Note: BOD 26-04](https://labs.cloudsecurityalliance.org/research/csa-research-note-cisa-bod-26-04-risk-based-vulnerability-re/) – Cloud Security Alliance (sekundär): skydd som tar bort exponeringen och pilotsiffror
- [CISA Directs Federal Agencies to Prioritize Security Patches Based on Risk](https://www.securityweek.com/cisa-directs-federal-agencies-to-prioritize-security-patches-based-on-risk/amp/) – SecurityWeek (sekundär): bakgrund
