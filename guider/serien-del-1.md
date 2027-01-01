---
title: "Fem åtgärder som ger mest skydd per krona – först ut: tio larm som täcker det mesta"
---
# Fem åtgärder som ger mest skydd per krona – först ut: tio larm som täcker det mesta

[In English]({{ '/en/guides/series-part-1.html' | relative_url }}) · [En français]({{ '/fr/guides/serie-partie-1.html' | relative_url }})

[← Guider för åtgärder]({{ '/guider/' | relative_url }}) · 2026-12-26

Vi tar nu fram en serie med fem guider som omsätter vårt publika [riskregister]({{ '/riskregister.html' | relative_url }}) i konkreta åtgärder. Utgångspunkten är var åtgärderna gör störst nytta i förhållande till vad de kostar.

Antwerp Management School beskriver hur säkerhetsinvesteringar kan prioriteras som en pyramid i tre nivåer. I botten ligger grundläggande cyberhygien: MFA, patchning, härdning, minsta behörighet, segmentering och loggning. Först när grunden är på plats ger mer riktade, riskbaserade satsningar verklig utdelning ([källa](https://www.antwerpmanagementschool.be/en/blog/from-gut-feel-to-gains-the-cybersecurity-roi-pyramid)). Det stämmer med vad riskregistret visar: ett fåtal grundläggande kontroller berör huvuddelen av den samlade risken.

## Den första guiden: tio larm som täcker det mesta

Övervakning och larm berör 70 % av riskregistrets samlade riskvärde, mer än någon annan kontroll. [Guiden]({{ '/guider/tio-larm.html' | relative_url }}) visar hur man fångar de flesta angreppen med loggar som de flesta organisationer redan har.

Larmen följer angreppets tre steg, så att ett angrepp som tar sig förbi ett larm fastnar i nästa:

- **Komma in och ta konton:** lösenordssprejning, webbservrar som börjar köra kommandon, nya hemligheter på appar och nya adminroller
- **Röra sig och få fäste:** Kerberoasting, pass-the-hash, uppräkning av Active Directory, nya persistensvägar och skyddsprogram som stängs av
- **Föra ut data:** stora uttag ur filytor och databaser

Guiden innehåller också:

- krav på loggning och lagringstid, med minst 90 dagar för identitets- och kataloglogg och minst 12 månader för säkerhetsloggar
- färdiga KQL-frågor för Microsoft Sentinel och Defender XDR, med trösklar från Unit 42
- en rutin för att hantera larmen: tre eller fler olika larm på samma konto eller värd inom en timme behandlas som ett möjligt agentangrepp, inneslutningen är godkänd i förväg och token återkallas samtidigt som kontot spärras, eftersom de annars kan gälla i upp till 90 minuter
- en checklista att bocka av

Agentiska angreppsramverk gör samma saker som andra angripare, men snabbare och ibland under vanliga larmgränser. Därför larmar flera regler på kombinationer och kedjor i stället för på antal.

## Vem äger förmågan?

Larm är inte en teknisk inställning utan en förmåga som någon måste äga. Ett larm kl. 03.00 hjälper bara om någon ser det, får agera och vet vad som gäller. Ofta är ansvaret delat mellan IT, säkerhet och en extern leverantör, och då är risken stor att ingen äger helheten. Enligt cybersäkerhetslagen är det ledningen som ansvarar för att riskerna hanteras.

Fem frågor ledningen bör ställa:

1. Vem ansvarar för att larmen fungerar och för att någon agerar på dem, dygnet runt, även under helger och semestrar?
2. Har vi i förväg beslutat vad jouren får göra utan att fråga, till exempel spärra ett konto, isolera en server eller stänga en tjänst?
3. Hur snabbt agerar vi i dag på ett allvarligt larm, och när testade vi det senast?
4. Om en leverantör bevakar åt oss: vad står i avtalet om svarstider, vad leverantören får göra och vad som eskaleras till oss?
5. Sparar vi loggar tillräckligt länge för att kunna utreda ett intrång som upptäcks först efter månader?

## Serien publiceras varannan dag

1. [Tio larm som täcker det mesta]({{ '/guider/tio-larm.html' | relative_url }}) (26 december)
2. [Skydda inloggningen]({{ '/guider/skydda-inloggningen.html' | relative_url }}) (28 december)
3. [Exponerade system]({{ '/guider/exponerade-system.html' | relative_url }}) (29 december)
4. [Privilegierad åtkomst]({{ '/guider/privilegierad-atkomst.html' | relative_url }}) (1 januari)
5. Säkerhetskopior som klarar ett utpressningsangrepp (3 januari)

Guiderna publiceras på svenska, engelska och franska under [Guider för åtgärder]({{ '/guider/' | relative_url }}).
