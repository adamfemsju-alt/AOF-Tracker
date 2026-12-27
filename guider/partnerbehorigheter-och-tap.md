---
title: "Guide: partners delegerade behörigheter och tillfälliga åtkomstpass i Microsoft Entra"
---
# Guide: partners delegerade behörigheter och tillfälliga åtkomstpass i Microsoft Entra

[In English]({{ '/en/guides/partner-privileges-and-tap.html' | relative_url }}) · [En français]({{ '/fr/guides/privileges-partenaires-et-tap.html' | relative_url }})

[← Guider för åtgärder]({{ '/guider/' | relative_url }}) · **Version 2** · Senast uppdaterad: 2026-12-27

## Syfte och förutsättningar

Guiden genomför tre åtgärder som lades till för risk R09 (intrång hos leverantör eller MSP) i [riskregistrets]({{ '/riskregister.html' | relative_url }}) version 6.13. De bygger på intrånget hos en Microsoft-partner 19–20 december 2026: en angripare loggade in med stulna uppgifter, kringgick MFA med ett tillfälligt åtkomstpass (Temporary Access Pass, TAP) och använde partnerns delegerade administratörsbehörighet i kundernas miljöer. Partnern, distributören Dicker Data, uppger att 62 Microsoft-klienter hos 53 återförsäljare var måltavlor och att flera av dem nåddes. Utredningen pågår fortfarande.

Guiden är skriven för Microsoft Entra ID och Microsoft 365. Den riktar sig till den som administrerar identitetsplattformen och till den som bevakar säkerhetsloggar.

**Det här behövs:**

- Global läsare för att granska. Administratör för autentiseringsprincip (Authentication Policy Administrator) för att ändra TAP-policyn. Global administratör för att ta bort partnerrelationer.
- Inloggnings- och granskningsloggar från Entra ID skickade till Microsoft Sentinel eller en Log Analytics-arbetsyta, för KQL-frågorna i del 2 och 3.
- En lista över de partner ni har avtal med, för att kunna avgöra vilka relationer som behövs.

## Del 1: Granska och begränsa partners behörigheter

Målet är att ingen partner har mer behörighet i er miljö än avtalet kräver, och att ingen har behörighet för alltid. Gamla DAP-relationer ger partnern global administratör och ska bort. GDAP-relationer ska ha snäva roller och ett slutdatum.

1. **Lista partnerrelationerna.** I administrationscentret för Microsoft 365 går du till **Inställningar > Partnerrelationer**. En partner med **Global administratör** i kolumnen **Roller** har DAP.
2. **Ta bort DAP.** Välj partnern, välj raden där **Relationstyp** är **Återförsäljare**, välj **Ta bort roller** och bekräfta med **Ja**. Partnern kan fortfarande köpa licenser åt er; be partnern ta bort även det i Partner Center om det inte behövs.
3. **Granska varje GDAP-relation.** Anteckna för varje relation vilka roller den ger och när den löper ut. Jämför med vad partnern faktiskt gör enligt avtalet. En GDAP-relation kan som längst gälla i två år.
4. **Ta bort det som inte behövs.** En relation som saknar avtal eller inte har använts på länge avslutas: välj partnern, **Ta bort roller**, **Ja**. Båda parter får e-post om att relationen avslutats. Den som tillhörde partnerns säkerhetsgrupp förlorar då åtkomsten.
5. **Be om snävare roller.** Be partnern skapa en ny relation med bara de roller som behövs, t.ex. supportroller i stället för administratörsroller, och med kortast möjliga giltighetstid. Global administratör ska inte ingå.
6. **Stäng av automatisk förlängning.** Automatisk förlängning förlänger en relation med sex månader i taget tills någon stänger av den. Be partnern stänga av den, så att relationen måste godkännas på nytt.
7. **Granska partnerns appar.** Under **Entra ID > Företagsprogram** granskar du appar som partnern har lagt till eller äger. Graph-egenskapen appOwnerOrganizationId visar vilken klient som äger en app. Ta bort appar från partnern som inte används, och granska vilka behörigheter de som behövs har fått. Varje app ska ha en namngiven ägare hos er, och Graph-behörigheter med hög behörighet som appen inte använder ska tas bort.
8. **Granska partnerns Azure-behörigheter.** De styrs separat från GDAP. Kontrollera **Åtkomstkontroll (IAM)** på varje prenumeration. Har partnerns externa huvudnamn (Foreign Principal) rollen Ägare, byt den mot Läsare och Support Request Contributor om partnern inte behöver mer. Välj inte Reader and Data Access, som kan ge tillgång till lagringsnycklar.
9. **Styr partnerinloggningar med villkorlig åtkomst.** Skapa en policy för användartypen **Tjänsteleverantörsanvändare** (Service provider users) under gäster och externa användare, och ange partnerns klient. Tillåt bara partnerns kända nätverksadresser om det går, eftersom angriparen i december redan hade tagit sig förbi MFA hos partnern. Börja i rapportläge: policyer för externa användare kan störa GDAP-åtkomst.
10. **Upprepa kvartalsvis** och vid varje avtalsändring. Lägg in granskningen i rutinen för leverantörsuppföljning.

## Del 2: Begränsa tillfälliga åtkomstpass

Ett tillfälligt åtkomstpass (TAP) är en tidsbegränsad kod som räknas som stark autentisering. Den som kan skapa ett TAP för ett konto kan alltså logga in på kontot förbi MFA. Begränsa därför vem som kan få och skapa pass, och hur länge de gäller.

Policyn finns under **Entra ID > Autentiseringsmetoder > Principer > Temporary Access Pass** och kräver rollen administratör för autentiseringsprincip.

| Inställning | Standard | Rekommendation |
| --- | --- | --- |
| Aktiverad | Beror på klienten | Om ni använder TAP, t.ex. vid introduktion av nya medarbetare eller för återställning via servicedesken |
| Inkludera | Alla användare | En grupp för nyanställda och återställning, inte alla |
| Exkludera | – | Administratörer, nödåtkomstkonton och tjänstekonton |
| Minsta livslängd | 1 timme | 1 timme |
| Största livslängd | 8 timmar | 8 timmar eller kortare (tillåtet 10 minuter–30 dagar) |
| Standardlivslängd | 1 timme | 1 timme |
| Engångsanvändning | Av | **På** |
| Längd | 8 tecken | 12 tecken eller mer (tillåtet 8–48) |

**Vem kan skapa pass.** Administratör för privilegierad autentisering kan skapa pass för administratörer och vanliga användare. Autentiseringsadministratör kan skapa pass för vanliga användare. Ingen kan skapa ett pass för sig själv.

1. Ge de här rollerna till få personer, och bara tidsbegränsat via Privileged Identity Management om ni har det.
2. Ge inte partner rollerna via GDAP om de inte behöver dem. En angripare som tar över partnern kan annars skapa pass i er miljö.
3. Kräv att den som skapar ett pass först har verifierat användaren via en annan kanal, t.ex. ett videosamtal med legitimation.
4. Om ni inte använder TAP: låt policyn vara avstängd. Om servicedesken ger användare ett pass i stället för ett tillfälligt lösenord vid återställning, vilket är att föredra, ska policyn vara påslagen med inställningarna ovan och larmen i del 2b driftsatta innan den slås på.

Tre saker att känna till: ett nytt pass ersätter ett giltigt, och token som utfärdats vid en TAP-inloggning gäller som längst till passets slutdatum, men befintliga sessioner återkallas inte när passet tas bort. Återkalla därför sessioner separat vid misstanke om missbruk. Med engångspass måste användaren dessutom registrera sin nya metod, t.ex. en FIDO2-nyckel, inom 10 minuter efter inloggningen.

## Del 2b: Larma på tillfälliga åtkomstpass

Varje skapat pass och varje inloggning med pass ska synas för den som bevakar loggarna. Frågorna nedan är skrivna för Microsoft Sentinel med Entra ID:s logganslutning. Kontrollera fältvärdena mot några egna testpass innan ni gör larmregler av dem, eftersom texterna kan variera.

**Skapade och borttagna pass** (granskningsloggen):

```kusto
AuditLogs
| where TimeGenerated > ago(7d)
| where OperationName in ("Admin registered security info", "Admin deleted security info")
| where ResultReason has "temporary access pass"
| extend Skapare = tostring(InitiatedBy.user.userPrincipalName),
         Anvandare = tostring(TargetResources[0].userPrincipalName)
| project TimeGenerated, OperationName, Skapare, Anvandare, ResultReason
```

**Inloggningar med pass** (inloggningsloggen):

```kusto
SigninLogs
| where TimeGenerated > ago(7d)
| where ResultType == 0
| mv-expand ad = todynamic(AuthenticationDetails)
| where tostring(ad.authenticationMethod) == "Temporary Access Pass"
| project TimeGenerated, UserPrincipalName, IPAddress, Location, AppDisplayName, CrossTenantAccessType
```

**Larmregler att bygga på frågorna:**

| Larm | Villkor | Allvarlighet |
| --- | --- | --- |
| Pass för privilegierat konto | Pass skapas för ett konto med en administratörsroll | Hög |
| Okänd skapare | Skaparen finns inte på listan över interna administratörer som får skapa pass, eller kommer från en partner | Hög |
| Pass följt av rolltilldelning | Inloggning med pass och inom en timme en ny rolltilldelning, ett nytt konto eller en lösenordsåterställning av samma användare | Hög |
| Pass från oväntad plats | Inloggning med pass från ett land eller nät som inte är ert | Medel |
| Många pass | Fler än tre pass skapade av samma person inom ett dygn | Medel |
| Varje pass | Alla skapade pass skickas till en kanal för daglig genomgång | Låg |
| Aktiverad adminroll | Någon aktiverar eller tilldelas en privilegierad roll, även via Privileged Identity Management | Medel |
| Rapporterad misstänkt aktivitet | En användare rapporterar en MFA-begäran som hen inte startat | Hög |

Microsoft Defender for Identity har egna larm för tillfälliga åtkomstpass. **Suspicious sign-in via Temporary Access Pass** (medel) löser ut när den som skapade passet själv hade misstänkta inloggningar dessförinnan. **Reciprocal Temporary Access Pass creation between users** kom i juni 2026. Kontrollera att larmen är aktiva och att de når incidentkön.

## Del 2c: Skydda policyer, användarnas varningar och nödåtkomst

Tre inställningar gör det svårare för en angripare med adminbehörighet att sänka skyddet, och lättare för användarna att slå larm. De två första kontrolleras inte av CIS-benchmarken för Microsoft 365.

1. **Skyddade åtgärder för villkorlig åtkomst.** Kräv extra stark inloggning av den som skapar, ändrar eller tar bort policyer för villkorlig åtkomst och namngivna platser. Det kräver Entra ID P1.
    1. Skapa en autentiseringskontext under **Entra ID > Villkorlig åtkomst > Autentiseringskontexter**.
    2. Skapa en policy för villkorlig åtkomst som gäller den kontexten och kräver nätfiskeresistent MFA. Undanta nödåtkomstkontona och slå på policyn, inte bara i rapportläge.
    3. Under **Entra ID > Roller och administratörer > Skyddade åtgärder** kopplar du kontexten till behörigheterna för att skapa, ändra och ta bort policyer för villkorlig åtkomst och namngivna platser.
    4. Testa med ett andra administratörskonto innan du loggar ut, så att ingen låses ute.
2. **Låt användarna rapportera misstänkt aktivitet.** Under **Entra ID > Autentiseringsmetoder > Inställningar** sätter du **Rapportera misstänkt aktivitet** till **Aktiverad** för alla användare, inte Microsoft-hanterat. En användare som får en MFA-begäran hen inte själv har startat kan då rapportera den direkt.
3. **Nödåtkomstkonton bara med nätfiskeresistent inloggning.** Nödåtkomstkontona ska bara kunna logga in med t.ex. FIDO2-nycklar, vara undantagna från TAP och ge larm vid varje inloggning.

## Del 3: Granska den egna miljön vid incident hos en partner

Börja granska samma dag som ni får veta om incidenten, även om partnern inte har hört av sig. I decemberintrånget nådde angriparen flera kundmiljöer på två dygn. Partnern uppger att alla som bekräftats drabbade har kontaktats, men utredningen pågår.

1. **Spara loggarna.** Exportera gransknings- och inloggningsloggar från minst en vecka före partnerns första kända angreppsdag. Om loggarna inte skickas vidare sparar Entra ID dem i 30 dagar med P1 eller P2, men bara i 7 dagar i gratisversionen. Exportera även Azures aktivitetslogg, som sparas i 90 dagar.
2. **Begränsa partnern tillfälligt.** Om partnern inte kan bekräfta att angriparen är ute: ta bort rollerna i partnerrelationen (del 1, steg 4). Det går inte att ångra; partnern måste begära en ny relation efteråt.
3. **Kör frågorna nedan** och gå igenom allt som gjorts av partnerkonton och av okända utförare sedan startdatumet.
4. **Leta efter kvarvarande åtkomst:**
    - nya användare, särskilt med namn som ser maskingenererade ut
    - nya eller ändrade administratörsroller
    - lösenordsåterställningar och nya MFA-metoder eller pass som ingen beställt
    - nya appregistreringar, företagsprogram, hemligheter, certifikat och samtycken
    - ändringar i villkorlig åtkomst, betrodda platser och domänfederation
    - nya rolltilldelningar, Run Command på virtuella datorer och listade nycklar i Azures aktivitetslogg
    - användare som skapats och sedan raderats (listan över borttagna användare)
5. **Städa.** Spara bevis innan du ändrar något. Inaktivera okända konton och appar i stället för att radera dem direkt, och ta bort okända rolltilldelningar, hemligheter och inloggningsmetoder. Återkalla sessioner för alla konton som påverkats, byt deras lösenord och registrera om deras MFA-metoder.
6. **Bevaka i 30 dagar.** Håll larmen i del 2b på hög prioritet och granska partnerinloggningar varje vecka.
7. **Bedöm rapporteringsplikt.** Ett intrång i identitetsplattformen kan vara en rapporteringspliktig incident enligt cybersäkerhetslagen eller GDPR.

**Inloggningar från partnerns klient** (ändra startdatumet):

```kusto
let start = datetime(2026-12-18);
union isfuzzy=true SigninLogs, AADNonInteractiveUserSignInLogs
| where TimeGenerated >= start
| where CrossTenantAccessType == "serviceProvider"
| summarize Inloggningar = count(), Forst = min(TimeGenerated), Sist = max(TimeGenerated),
            Adresser = make_set(IPAddress, 20), Appar = make_set(AppDisplayName, 20)
    by UserPrincipalName, HomeTenantId
```

**Ändringar som kan ge kvarvarande åtkomst:**

```kusto
let start = datetime(2026-12-18);
AuditLogs
| where TimeGenerated >= start
| where OperationName in~ ("Add user", "Add member to role", "Add eligible member to role",
    "Reset password", "Reset user password", "Reset password (by admin)",
    "Admin registered security info", "Add application", "Add service principal",
    "Add service principal credentials", "Consent to application",
    "Add owner to application", "Add owner to service principal",
    "Add app role assignment to service principal", "Add delegated permission grant",
    "Add Conditional Access policy", "Update Conditional Access policy",
    "Delete Conditional Access policy", "Add named location", "Update named location",
    "Add partner to company", "Set domain authentication",
    "Set federation settings on domain")
    or OperationName has "Certificates and secrets"
| extend Utforare = coalesce(tostring(InitiatedBy.user.userPrincipalName),
                             tostring(InitiatedBy.app.displayName)),
         Mal = tostring(TargetResources[0].displayName)
| project TimeGenerated, OperationName, Utforare, Mal, Result
| order by TimeGenerated desc
```

Kontrollera särskilt rader där utföraren är ett partnerkonto eller saknas helt.

### Indikatorer från decemberintrånget

Dicker Data publicerade indikatorerna den 22 december 2026. De gäller just den här incidenten och kan ändras. En träff på ett verktyg räcker inte som bevis, eftersom verktygen är vanliga i legitim administration.

| Typ | Indikator |
| --- | --- |
| IP-nät | 38.179.74[.]0/24, 149.126.93[.]0/24, 154.64.155[.]0/24 |
| Användarnamn | Börjar på zz, zed eller gdapops, oftast följt av 4–5 siffror |
| Appar | Appregistreringar och företagsprogram som börjar på zz |
| Verktyg | Microsoft Azure CLI, python-requests, Python-urllib och curl som ingen hos er eller partnern har använt |

**Inloggningar som matchar indikatorerna:**

```kusto
let start = datetime(2026-12-18);
union isfuzzy=true SigninLogs, AADNonInteractiveUserSignInLogs
| where TimeGenerated >= start
| where ipv4_is_in_any_range(IPAddress, "38.179.74.0/24", "149.126.93.0/24", "154.64.155.0/24")
    or UserPrincipalName matches regex @"(?i)^(zz|zed|gdapops)"
| project TimeGenerated, UserPrincipalName, IPAddress, AppDisplayName, ResultType, CrossTenantAccessType
| order by TimeGenerated desc
```

En lyckad inloggning (ResultType 0) från näten ska behandlas som ett intrång. En misslyckad visar bara ett försök.

## Checklista

- [ ] Alla DAP-relationer borttagna
- [ ] Varje GDAP-relation har avtal, snäva roller, slutdatum och ingen automatisk förlängning
- [ ] Partnerns appar granskade och oanvända borttagna
- [ ] Partnerns Azure-behörigheter granskade och rollen Ägare borttagen där den inte behövs
- [ ] Policy för villkorlig åtkomst för tjänsteleverantörsanvändare testad i rapportläge och påslagen
- [ ] TAP-policyn avstängd, eller begränsad till en grupp med engångsanvändning och högst 8 timmars livslängd
- [ ] Administratörer och nödåtkomstkonton undantagna från TAP
- [ ] Rollerna som kan skapa pass begränsade och tidsbegränsade
- [ ] Larmregler för pass driftsatta och testade med ett testpass
- [ ] Defender XDR-larm för misstänkta pass kontrollerade
- [ ] Rutin för incident hos partner inlagd i incidentplanen, med frågorna i del 3
- [ ] Granskning av partnerrelationer inlagd som kvartalsuppgift
- [ ] Varje företagsprogram har en ägare och inga oanvända Graph-behörigheter med hög behörighet
- [ ] Skyddade åtgärder krävs för ändringar i villkorlig åtkomst
- [ ] Rapportera misstänkt aktivitet påslaget för alla användare
- [ ] Nödåtkomstkonton loggar bara in med nätfiskeresistent metod
- [ ] Klienten kontrollerad mot både CIS-benchmarken och Microsofts egna rekommendationer, t.ex. med det öppna verktyget Maester

## Ändringar i version 2

- Nya steg i del 1: partnerns Azure-behörigheter och villkorlig åtkomst för partnerinloggningar.
- Nytt i del 3: indikatorer från decemberintrånget med en egen fråga, och kontroller i Azure.
- Rättat: hur länge loggar sparas (7 dagar i gratisversionen), hur åtkomstpassen användes i intrånget och vilka som kontaktades.
- Rättat i KQL: frågorna börjar den 18 december, partnerfrågan täcker icke-interaktiva inloggningar och ändringsfrågan skiljer inte på stora och små bokstäver.
- Städningen börjar med att spara bevis och inaktivera, inte radera.
- Namnen på Microsoft Defenders larm för åtkomstpass är tillagda.

## Källor

- [Review partner administrative privileges](https://learn.microsoft.com/en-us/microsoft-365/commerce/review-partner-admin-privileges) – Microsoft Learn
- [Customer-led termination of a GDAP relationship](https://learn.microsoft.com/en-us/partner-center/gdap-customer-terminate) – Microsoft Learn
- [GDAP frequently asked questions](https://learn.microsoft.com/partner-center/gdap-faq) – Microsoft Learn
- [Configure Temporary Access Pass](https://learn.microsoft.com/entra/identity/authentication/howto-authentication-temporary-access-pass) – Microsoft Learn
- [Cyber security incident update](https://www.dickerdata.com.au/blog/cyber-security-incident-update) – Dicker Data, 2026-12-21
- [Check your Microsoft tenancy](https://www.dickerdata.com.au/blog/check-your-microsoft-tenancy) – Dicker Data, 2026-12-22
- [Key updates to GDAP and Azure permissions](https://www.dickerdata.com.au/blog/key-updates-to-gdap-and-azure-permissions) – Dicker Data, 2026-12-24
- [Conditional Access: users and groups](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-users-groups) – Microsoft Learn
- [Microsoft Entra audit log activities](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-audit-activities) – Microsoft Learn
- [Defender for Identity XDR alerts](https://learn.microsoft.com/en-us/defender-for-identity/alerts-xdr) och [What's new](https://learn.microsoft.com/en-us/defender-for-identity/whats-new) – Microsoft Learn
- [Hackers breach Microsoft cloud partner environments at Dicker Data](https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/) – BleepingComputer, 2026-12-22 (sekundär)
- [Microsoft Entra security recommendations vs CIS Benchmark](https://ellisbarrett.com/blog/microsoft-entra-security-recommendations-vs-cis-benchmark/) – ellisbarrett.com, 2026-12-21 (sekundär)

KQL-frågornas operations- och fältnamn bygger på Entra ID:s loggschema och har inte provkörts mot en arbetsyta.
