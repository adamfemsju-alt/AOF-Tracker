---
title: "Ny här? Kom ikapp"
---
# Ny här? Kom ikapp

[In English]({{ '/en/catch-up.html' | relative_url }}) · [En français]({{ '/fr/rattrapage.html' | relative_url }})

Agentiska offensiva ramverk som ARTEX och Cairn låter AI-agenter sköta intrång i maskintakt. Teknikerna är mestadels kända, men det går fortare och träffar fler. Den här sidan sammanfattar råden från utgåvorna sedan 21 november 2026 i 16 punkter, så att du kan börja här i stället för att läsa allt.

Senast uppdaterad: 2026-12-22

> Åtgärderna kommer från källorna som länkas i varje punkt. Urvalet och prioriteringen är AOF-Trackerns. Hoppa över punkter som gäller teknik du inte använder, och kontrollera mot källan innan du agerar.

## Dag 1: Är du redan drabbad?

{:start="1"}
1. **Sök bakåt i loggarna.** Leta efter aktivitetsskurar, avstängda säkerhetsverktyg och avvikande utgående trafik. Läs Entra-granskningsloggar från minst 1 oktober 2026. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [FBI](https://www.ic3.gov/CSA/2026/261113.pdf))*
2. **Granska tjänsteobjektens inloggningar.** Ett fel med `AADSTS7000215` eller `AADSTS7000222` följt av en lyckad inloggning från samma IP är brådskande. Kontrollera även ConnectWise-appar i tenanten och appar som skapar konton eller har Exchange-rollen `full_access_as_app`. Sök på applikations-ID och inte visningsnamn, och bevara loggarna innan du tar bort en app eller dess uppgifter. *([FBI](https://www.ic3.gov/CSA/2026/261113.pdf), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [Abnormal](https://abnormal.ai/blog/artex-antifox-entra-application-abuse), [FortiGuard](https://fortiguard.fortinet.com/threat-signal-report/6688/artex-ai-driven-supply-chain-attacks), [Iru](https://www.iru.com/blog/quarterly-threat-report-december-2026))*
3. **Stäm av loggarna mot [IP-adresser att granska]({{ '/granska-ip.html' | relative_url }}).** Adresser återanvänds, så blockera inte i blindo. *([FBI](https://www.ic3.gov/PSA/2026/PSA261205))*

## Vecka 1: Stäng de vanligaste vägarna in

{:start="4"}
4. **Minska det som nås från internet**, särskilt adminkonsoler, glömda testmiljöer och äldre system. [Perimeterchecklistan]({{ '/perimeter-tips.html' | relative_url }}) hjälper dig att hitta ramverkens egna konsoler. Isolera och utred en konsol som ingen har godkänt. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [FBI](https://www.ic3.gov/PSA/2026/PSA261205), [NCSC-UK](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks), [Shadowserver](https://www.shadowserver.org/news/agentic-ai-attack-frameworks-in-the-wild-what-our-scans-and-honeypots-show/))*
5. **Patcha högsta risk först.** Det är mest kända brister som utnyttjas, bara snabbare. Har en server kunnat vara drabbad innan den patchades: byt nycklar och hemligheter på den också (till exempel ASP.NET machine keys), eftersom patchen inte stänger ute en angripare som redan har dem. Återvinn IIS-programpoolerna efter patchen, eftersom en fillös laddare annars kan leva kvar i minnet. Anslut inte en isolerad server igen förrän den är patchad – opatchade servrar angreps på nytt inom 5–15 minuter. Ge alla domänkontrollanter samma patchnivå och granska vem som får skriva till datorobjekt – en enda eftersläpande domänkontrollant räckte för att ARTEX skulle nå domänadmin. *([Sophos X-Ops](https://www.sophos.com/en-us/blog/two-days-to-domain-admin-an-artex-experiment), [CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [NCSC-UK](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks), [Sophos](https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys), [Bitdefender](https://www.bitdefender.com/en-au/blog/businessinsights/nemesiis-ai-agents-join-edge-exploitation-playbook-in-four-hours), [Huntress](https://huntress.com/blog/nemesiis-exploitation-iis-aspnet, [SOCRadar](https://socradar.io/blog/global-nemesiis-campaign-cve-2026-142748/))*
6. **Hitta och rotera läckta hemligheter**, även i git-historik, konfigurationsfiler och säkerhetskopior. *([Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign), [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-cairn-autonomous-agent-credential-harvesti/), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/))*
7. **Inför phishing-resistent MFA**, först för administratörer, och blockera äldre inloggningsmetoder. Gå igenom vilande bot- och tjänstekonton, kräv MFA i policyn även för tjänstekonton och byt långlivade tjänstekontouppgifter mot API-tjänsteintegrationer med IP-begränsade token. En lösenordsåterställning får inte ge möjlighet att registrera en ny MFA-faktor, och interna appar ska inte tillåta öppen självregistrering. Blockera enhetskodsflödet (device code) med villkorlig åtkomst där det inte behövs, och stäng av SAML-felsökningsloggning på identitetsleverantörer. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [Bitrise](https://bitrise.io/artex-incident-report), [Accenture](https://accenture.github.io/cyber-intelligence/artex-intrusion/), [CrowdStrike](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/), [Okta](https://www.okta.com/blog/threat-intelligence/state-aligned-artex-operator-targets-chipmakers-and-newsmakers/))*
8. **Azure:** begränsa Kudu/SCM och stäng basic auth för publicering, Shared Key och anonym blobläsning. Använd bara kortlivad SAS med användardelegering, och rotera och begränsa API Management-nycklar. *([FBI](https://www.ic3.gov/CSA/2026/261113.pdf), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [Accenture](https://accenture.github.io/cyber-intelligence/artex-intrusion/))*
9. **Databaser:** stäng av `xp_cmdshell`, skapande av MySQL-UDF och onödiga länkade servrar. Ta bort serveradminroller från applikationskonton. *([Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign))*

## Inom 30 dagar: Upptäck och stoppa snabbt

{:start="10"}
10. **Börja med tre larm:** webbserver som startar skal, körbara filer som skrivs i webbroten och lösenordssprejning följd av lyckad inloggning. Färdiga regler och frågor finns under [detektionsregler]({{ '/detektionsregler.html' | relative_url }}). Bevaka även leverantörers uppdaterare: larma på deras barnprocesser och på skript som skrivs till Autostart, och begränsa skript från ProgramData och Autostart med programkontroll. *([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/29/defending-against-artex-with-microsoft-perception/), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/))*
11. **Begränsa servrarnas utgående trafik** och blockera metadataadresser i funktioner som hämtar länkar. *([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/), [Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign), [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-cairn-autonomous-agent-credential-harvesti/), [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker))*
12. **Skydda API:er.** Kontrollera behörighet på servern, inför rate limits och verifiera JWT-signaturer. *([FBI](https://www.ic3.gov/PSA/2026/PSA261205), [Okta](https://www.okta.com/blog/threat-intelligence/how-attackers-use-agentic-offensive-frameworks/))*
13. **Förbered inneslutning.** Återkalla både sessioner och token, eftersom en token annars kan gälla i 60–90 minuter. Bestäm i förväg vem som får agera direkt, och testa att ni kan rotera valfri nyckel inom 15 minuter. Kan skadekod på en maskin ha stulit token: isolera maskinen först och rotera från en ren enhet – masken AI Hulud raderar hemkatalogen när den ser att dess token återkallats. *([ThreatDefence/AIR](https://github.com/ThreatDefence/agentic-attack-detections/blob/main/CHANGELOG.md), [Elastic](https://www.elastic.co/security-labs/threat-command/agentic-offensive-frameworks-detection-artex), [CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [Unit 42](https://unit42.paloaltonetworks.com/incident-response-tipping-point/))*
14. **Skicka loggar till ett separat system** som övervakas och är skyddat mot manipulation. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [Huntress](https://www.huntress.com/blog/detecting-artex-intrusions))*

## Långsiktigt

{:start="15"}
15. **Begränsa skadan.** Segmentera nätet, ge minsta behörighet och ersätt långlivade nycklar med hanterade identiteter eller kortlivade token. Håll byggservrar borta från interna nät och automationsplattformar borta från internet. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [GTIG](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks), [FBI](https://www.ic3.gov/PSA/2026/PSA261205), [Bitrise](https://bitrise.io/artex-incident-report))*
16. **Använd lockbeten**, till exempel kanarienycklar. Kräv mänskligt godkännande när AI-verktyg som läser obetrodd data ska göra känsliga ändringar. *([CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-artex-counter-exploitation-deception-20261/), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [FBI](https://www.ic3.gov/PSA/2026/PSA261205))*

## Det här kan du hoppa över

- **Gamla IP-listor.** Hälften av nya ARTEX-paneler är borta efter 12 dagar enligt [Recorded Future](https://www.recordedfuture.com/blog/ai-assisted-attack-infrastructure). Använd den aktuella listan.
- **Jakt som bara bygger på namnet "artex", user-agent eller sidtitel.** Nya versioner döljer eller byter dem. Jaga på beteende i stället.

## Nästa steg

- Läs den senaste utgåvan på [startsidan]({{ '/' | relative_url }}).
- Se [föreslagna åtgärder]({{ '/atgarder.html' | relative_url }}) dag för dag.
- Slå upp begrepp i [ordlistan]({{ '/ordlista.html' | relative_url }}).

CISA-larmet är läst via en fullständig återgivning, eftersom cisa.gov inte gick att hämta. Enstaka råd från CERT-EU, NCSC-UK och kanadensiska Cyber Centre kan saknas.
