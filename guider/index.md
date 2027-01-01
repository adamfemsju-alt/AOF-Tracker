---
title: Guider för åtgärder
---
# Guider för åtgärder

[In English]({{ '/en/guides/' | relative_url }}) · [En français]({{ '/fr/guides/' | relative_url }})

<img src="{{ '/assets/guider/serien.png' | relative_url }}" alt="Pyramid i tre nivåer: riskbaserade satsningar överst, regelefterlevnad i mitten och grundläggande cyberhygien som bas med seriens fem guider." width="1200" height="630" style="width:100%;height:auto;border-radius:10px;border:1px solid var(--ram);margin:8px 0 4px">

Steg-för-steg-guider för att genomföra åtgärder ur [riskregistret]({{ '/riskregister.html' | relative_url }}). Varje guide anger vilken risk den hör till och vilka källor den bygger på. Kontrollera alltid mot källan och prova i en testmiljö innan du ändrar i produktion.

## Serien: fem åtgärder som ger mest skydd per krona

Under julledigheten tar vi fram en serie med fem guider som omsätter riskregistret i konkreta åtgärder. Utgångspunkten är var åtgärderna gör störst nytta i förhållande till vad de kostar.

Antwerp Management School beskriver hur säkerhetsinvesteringar kan prioriteras som en pyramid i tre nivåer. I botten ligger grundläggande cyberhygien: MFA, patchning, härdning, minsta behörighet, segmentering och loggning. Den bedöms efter vad den kostar att införa och förvalta. Först när grunden och regelefterlevnaden är på plats ger mer riktade, riskbaserade satsningar verklig utdelning ([källa](https://www.antwerpmanagementschool.be/en/blog/from-gut-feel-to-gains-the-cybersecurity-roi-pyramid)).

Det stämmer med vad riskregistret visar. Ett fåtal grundläggande kontroller berör huvuddelen av den samlade risken, och de flesta kräver inga nya licenser, bara inställningar och rutiner i det man redan har.

1. **[Tio larm som täcker det mesta]({{ '/guider/tio-larm.html' | relative_url }}).** Övervakning och larm berör 70 % av registrets samlade riskvärde. Publiceras 26 december.
2. **[Skydda inloggningen]({{ '/guider/skydda-inloggningen.html' | relative_url }}).** Nätfiskeresistent MFA och stängda bakvägar, mot kontostöld och utpressning. Publicerad 28 december.
3. **[Exponerade system]({{ '/guider/exponerade-system.html' | relative_url }}).** Från sårbarhetslista till åtgärd inom ett dygn, mot registrets högst värderade risk. Publicerad 29 december.
4. **[Privilegierad åtkomst]({{ '/guider/privilegierad-atkomst.html' | relative_url }}).** Separata adminkonton och skydd av det mest skyddsvärda: AD, backup och virtualisering. Publicerad 1 januari.
5. **Säkerhetskopior som klarar ett utpressningsangrepp.**

Varje guide anger vilka risker i registret den minskar och har konkreta steg, frågor att köra och en checklista. Läs [inlägget om serien och den första guiden]({{ '/guider/serien-del-1.html' | relative_url }}).

## Alla guider

| Guide | Risk | Plattform | Uppdaterad |
|---|---|---|---|
| [Privilegierad åtkomst]({{ '/guider/privilegierad-atkomst.html' | relative_url }}) | R01, R02, R09, R12, R14, R19 | Active Directory, Microsoft Entra ID | 2027-01-01 |
| [Exponerade system]({{ '/guider/exponerade-system.html' | relative_url }}) | R01, R04, R06, R07, R09, R19 | Internetexponerade system, kantenheter och webbservrar | 2026-12-29 |
| [Skydda inloggningen]({{ '/guider/skydda-inloggningen.html' | relative_url }}) | R01, R02, R07, R18, R19 | Microsoft Entra ID | 2026-12-28 |
| [Tio larm som täcker det mesta]({{ '/guider/tio-larm.html' | relative_url }}) | R01, R04, R07, R09, R10, R12, R13, R14, R19 | Microsoft Sentinel, Defender XDR | 2026-12-26 |
| [Partners delegerade behörigheter och tillfälliga åtkomstpass]({{ '/guider/partnerbehorigheter-och-tap.html' | relative_url }}) | R09 | Microsoft Entra ID, Microsoft 365 | 2026-12-27 (version 2) |
| [Kontrollera din egen perimeter]({{ '/perimeter-tips.html' | relative_url }}) | R04, R19 | Internetexponerade system och söktjänster | Löpande |
| [Perimeterkontroll med Censys]({{ '/perimeter/censys.html' | relative_url }}) | R04, R19 | Censys | 2026-12-05 |
| [Kontrollera ditt hemnät]({{ '/perimeter/hemma.html' | relative_url }}) | R15 | Hemrouter och uppkopplade enheter | 2026-12-20 |
