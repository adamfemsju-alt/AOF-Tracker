---
title: "Guide: skydda inloggningen"
---
# Guide: skydda inloggningen

[In English]({{ '/en/guides/protect-sign-in.html' | relative_url }}) · [En français]({{ '/fr/guides/proteger-la-connexion.html' | relative_url }})

[← Guider för åtgärder]({{ '/guider/' | relative_url }}) · Senast uppdaterad: 2026-12-28

<img src="{{ '/assets/guider/skydda-inloggningen.png' | relative_url }}" alt="Nätfiskeresistent MFA som huvudingång och sex bakvägar som stängs: äldre autentisering, inloggning med enhetskod, fritt OAuth-samtycke, tjänstekonton utan MFA, svag återställning och helpdesk utan id-kontroll." width="1200" height="630" style="width:100%;height:auto;border-radius:10px;border:1px solid var(--ram);margin:8px 0 4px">

## Syfte och förutsättningar

Nätfiskeresistent MFA för alla och stängda bakvägar till inloggningen stoppar en av de vanligaste vägarna in i [riskregistret]({{ '/riskregister.html' | relative_url }}): stulna konton. Säker autentisering (A.8.5) berör 37 % och hantering av inloggningsuppgifter (A.5.17) 34 % av registrets samlade riskvärde.

| Risk | Värde | Vad guiden gör mot den |
| --- | --- | --- |
| R02 Kontostöld | 20 | Stoppar nätfiske med AiTM-kit, enhetskodsnätfiske, missbruk av återställning och automatiserad prövning av stulna uppgifter |
| R01 Utpressningsangrepp | 20 | Stänger intrång via stulna konton |
| R19 Autonoma AI-drivna angrepp | 16 | Kräver MFA även för tjänstekonton och stänger lösenordsinloggning utan MFA |
| R07 Statligt spionage | 15 | Stoppar riktat nätfiske och enhetskodsnätfiske |
| R18 Mobila enheter och meddelandetjänster | 9 | Stoppar enhetskodsnätfiske |

Guiden är skriven för Microsoft Entra ID, men principerna gäller även andra identitetsplattformar. Det mesta kräver Entra ID P1, som ingår i Microsoft 365 E3 och Business Premium. Passkeys ingår i alla utgåvor, även Entra ID Free. Riskbaserade policyer kräver P2, och villkorlig åtkomst för arbetsbelastningsidentiteter kräver en separat licens för Workload ID.

**Det här behövs:** rollerna administratör för villkorlig åtkomst och administratör för autentiseringsprincip, två nödåtkomstkonton som är undantagna från alla policyer men har en egen FIDO2-nyckel eller ett certifikat (Microsoft kräver MFA i adminportalerna även för dem), och FIDO2-nycklar eller stöd för passkeys i Microsoft Authenticator.

## Del 1: Nätfiskeresistent MFA för alla, administratörer först

Vanlig MFA med kod eller push-notis stoppar inte nätfiskekit som står mellan användaren och inloggningssidan (AiTM). Passkeys, FIDO2-nycklar och Windows Hello for Business är bundna till rätt webbplats och går inte att lura ut.

1. **Slå på metoderna.** Under **Entra ID > Autentiseringsmetoder > Principer** aktiverar du passkeys (FIDO2) och Microsoft Authenticator med passkeys. Kräv attestering om ni bara vill tillåta kända nyckelmodeller.
2. **Börja med administratörerna.** Skapa en policy för villkorlig åtkomst som gäller alla administratörsroller och kräver autentiseringsstyrkan **Nätfiskeresistent MFA**. Undanta nödåtkomstkontona.
3. **Registrera användarna.** Använd en registreringskampanj eller ett tillfälligt åtkomstpass vid introduktion, så att ingen behöver registrera sin första metod med bara ett lösenord.
4. **Utvidga till alla.** Kräv MFA för alla användare och alla appar, och nätfiskeresistent MFA för grupper med känslig information, som ledning, ekonomi och utveckling. Utvärdera i rapportläge en vecka innan policyn slås på.
5. **Ta bort de svagaste metoderna.** Stäng av sms, röstsamtal och e-postkod som inloggningsmetod när alla har en starkare metod. Stäng av Authenticator Lite om ni inte använder den.

Gäster som inte kan uppfylla en autentiseringsstyrka kan behöva en egen policy med vanlig MFA.

## Del 2: Stäng bakvägarna

Stark MFA hjälper inte om det finns vägar runt den. Angripare i registret använder enhetskodsflödet, OAuth-appar som användaren godkänner och tjänstekonton som loggar in med bara lösenord.

1. **Blockera äldre autentisering.** En policy för villkorlig åtkomst som blockerar klientappar med äldre autentisering (Exchange ActiveSync och andra klienter) för alla användare. Stäng också av SMTP AUTH för alla postlådor som inte behöver det. Microsoft stänger av lösenordsinloggning via SMTP AUTH som standard först i slutet av januari 2027, och administratörer kan slå på den igen. Vänta därför inte på det. Agentiska ramverk har prövat omkring 180 000 stulna uppgifter mot e-postservrars SMTP-inloggning, som inte kräver MFA.
2. **Blockera enhetskodsflödet.** En policy som blockerar autentiseringsflödet **Enhetskodsflöde** för alla, med undantag bara för namngivna konton som behöver det, t.ex. mötesrumsenheter. Blockera även autentiseringsöverföring om den inte används. Kräv också MFA för att registrera enheter och begränsa vem som får göra det. I november 2026 registrerade angripare 468 falska enheter hos 305 organisationer via enhetskodsnätfiske, och den åtkomsten överlever ett lösenordsbyte.
3. **Styr OAuth-samtycke.** Låt användare bara godkänna appar från verifierade utgivare med behörigheter som klassats som lågrisk, eller inga alls. Slå på arbetsflödet för administratörsgodkännande så att användare kan begära appar de behöver. Det stoppar inte ConsentFix, där angriparen lurar till sig en auktoriseringskod via Microsofts egna förgodkända appar. Ingen enskild policy stoppar alla varianter, så lär användarna att aldrig klistra in en adress från inloggningen på en annan webbsida.
4. **Kräv MFA för alla inloggningar med lösenord, även tjänstekonton.** Ett tjänstekonto som loggar in med bara lösenord är precis vad agentiska ramverk letar efter. Ersätt dem med hanterade identiteter, certifikat eller arbetsbelastningsidentiteter, och neka tjänstekonton interaktiv inloggning.
5. **Begränsa sessionerna.** Inloggningsfrekvens på fyra timmar för administratörer, och tokenskydd där det stöds, så att en stulen sessionskaka inte räcker länge.
6. **Samla SaaS-tjänster bakom identitetsplattformen.** Tjänster med egna inloggningar utanför Entra ID omfattas inte av policyerna ovan.

## Del 3: Återställning, registrering och helpdesk

Angripare i registret missbrukar lösenordsåterställning, registrerar egna MFA-metoder och ringer helpdesk i användarens namn. Den som kan byta en användares metoder kan ta över kontot.

1. **Skydda registreringen av säkerhetsinformation.** En policy för villkorlig åtkomst för användaråtgärden **Registrera säkerhetsinformation** som kräver en hanterad enhet eller en betrodd plats, eller ett tillfälligt åtkomstpass.
2. **Härda självbetjänad återställning.** Kräv två metoder, inga säkerhetsfrågor, och överväg att stänga av självbetjänad återställning för administratörer. Planera återställningen innan du stänger av den för vanliga användare.
3. **Verifiera identitet i helpdesk.** Ingen ny metod, inget nytt lösenord och inget åtkomstpass utan verifiering via en annan kanal, t.ex. ett videosamtal med legitimation eller en motringning till ett känt nummer. Dela ut ett tillfälligt åtkomstpass i stället för ett tillfälligt lösenord.
4. **Larma på nya metoder.** Särskilt när en metod läggs till på ett konto med adminroll (larm 9 i [guiden om tio larm]({{ '/guider/tio-larm.html' | relative_url }})) eller från en ny plats.
5. **Stäng öppen självregistrering.** Låt inte vem som helst skapa konton eller ansluta sig till klienten via e-postdomänen. Där självregistrering behövs, t.ex. för externa användare, ska kontot granskas och godkännas innan det får registrera MFA och få åtkomst. Falska självregistreringar med påstådd myndighets- eller militär tillhörighet har fått både MFA och token.
6. **Låt användarna rapportera misstänkt aktivitet.** En MFA-begäran som användaren inte själv har startat ska gå att rapportera med ett klick.
7. **Tillåtlista för webbläsartillägg.** Skadliga tillägg stjäl sessionskakor och kringgår då all MFA.
8. **Bevaka läckta inloggningsuppgifter.** Bevaka om era konton dyker upp i läckta loggar från infostealers, t.ex. via identitetsplattformens skydd mot läckta uppgifter, er säkerhetsleverantör eller varningar från CERT-SE. När ett konto dyker upp: byt lösenord, återkalla sessioner och utred den infekterade datorn, eftersom den kan ha läckt fler uppgifter och sessionskakor.
9. **Tillfälliga åtkomstpass och partners behörigheter.** Den som kan skapa ett tillfälligt åtkomstpass eller administrera er miljö som partner kan logga in förbi MFA. Se [guiden om partners delegerade behörigheter och tillfälliga åtkomstpass]({{ '/guider/partnerbehorigheter-och-tap.html' | relative_url }}).

## Del 4: Följ upp

Kör frågorna innan policyerna slås på, för att se vem som påverkas, och sedan varje månad för att se att inget släpper igenom.

```kusto
// Lyckade inloggningar där MFA inte krävdes
SigninLogs
| where TimeGenerated > ago(30d)
| where ResultType == 0 and AuthenticationRequirement == "singleFactorAuthentication"
| summarize Inloggningar = count(), Appar = make_set(AppDisplayName, 10) by UserPrincipalName, ClientAppUsed
| order by Inloggningar desc
```

```kusto
// Äldre autentisering och enhetskodsflödet
SigninLogs
| where TimeGenerated > ago(30d)
| where ResultType == 0
| where ClientAppUsed !in ("Browser", "Mobile Apps and Desktop clients") or AuthenticationProtocol == "deviceCode"
| summarize Inloggningar = count() by UserPrincipalName, ClientAppUsed, AuthenticationProtocol
```

```kusto
// Nya samtycken till OAuth-appar
AuditLogs
| where TimeGenerated > ago(30d)
| where OperationName == "Consent to application"
| extend Anvandare = tostring(InitiatedBy.user.userPrincipalName), App = tostring(TargetResources[0].displayName)
| project TimeGenerated, Anvandare, App, Result
```

## Checklista

- [ ] Passkeys och FIDO2 påslagna i autentiseringsmetodprincipen
- [ ] Nätfiskeresistent MFA krävs för alla administratörsroller
- [ ] MFA krävs för alla användare och alla appar
- [ ] Sms, röstsamtal och e-postkod avstängda som inloggningsmetod
- [ ] Äldre autentisering blockerad
- [ ] Enhetskodsflödet blockerat, med namngivna undantag
- [ ] Användarsamtycke begränsat och arbetsflöde för administratörsgodkännande påslaget
- [ ] Inga tjänstekonton loggar in med bara lösenord
- [ ] Registrering av säkerhetsinformation skyddad med villkorlig åtkomst
- [ ] Rutin för identitetskontroll i helpdesk dokumenterad
- [ ] Rapportera misstänkt aktivitet påslaget
- [ ] Tillåtlista för webbläsartillägg införd
- [ ] SMTP AUTH avstängt för alla postlådor som inte behöver det
- [ ] Bevakning av läckta infostealer-uppgifter, med rutin för byte, återkallade sessioner och utredning av datorn
- [ ] Självregistrerade konton granskas och godkänns innan de får registrera MFA
- [ ] Tillfälliga åtkomstpass och partners behörigheter begränsade enligt guiden om partnerbehörigheter

## Källor

- [Riskregister – Cyberhotlandskapet 2026/2027]({{ '/riskregister.html' | relative_url }}), version 6.14: åtgärderna för R02, R01, R19, R07 och R18, bland dem automatiserad prövning av stulna uppgifter mot SMTP och falska självregistreringar
- [Microsoft Entra security recommendations vs CIS Benchmark](https://ellisbarrett.com/blog/microsoft-entra-security-recommendations-vs-cis-benchmark/) – ellisbarrett.com, 2026-12-21 (sekundär): enhetskodsflöde, inloggningsfrekvens för administratörer, sms och e-postkod
- [Hackers plant rogue devices in Microsoft Entra ID across 305 organizations](https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/) – Help Net Security, 2026-12-04 (sekundär)
- [Exchange Online SMTP AUTH Basic Authentication Deprecation Timeline](https://techcommunity.microsoft.com/blog/exchange/exchange-online-smtp-auth-basic-authentication-deprecation-timeline/4489835) – Microsoft, uppdaterad 2026-12-22
- Microsoft Learn: [passkeys (FIDO2)](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-enable-passkey-fido2), [blockera autentiseringsflöden](https://learn.microsoft.com/entra/identity/conditional-access/policy-block-authentication-flows), [obligatorisk MFA](https://learn.microsoft.com/entra/identity/authentication/concept-mandatory-multifactor-authentication), [licenser](https://learn.microsoft.com/entra/fundamentals/licensing)
- [Authorization phishing](https://pushsecurity.com/blog/authorization-phishing) – Push Security: om ConsentFix
- [Guide: partners delegerade behörigheter och tillfälliga åtkomstpass i Microsoft Entra]({{ '/guider/partnerbehorigheter-och-tap.html' | relative_url }}) – AOF-Tracker, version 2, 2026-12-27

KQL-frågornas tabell-, fält- och operationsnamn bygger på Entra ID:s loggschema och har inte provkörts mot en arbetsyta.
