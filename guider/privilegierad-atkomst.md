---
title: "Guide: privilegierad åtkomst"
---
# Guide: privilegierad åtkomst

[In English]({{ '/en/guides/privileged-access.html' | relative_url }}) · [En français]({{ '/fr/guides/acces-privilegies.html' | relative_url }})

[← Guider för åtgärder]({{ '/guider/' | relative_url }}) · Senast uppdaterad: 2027-01-01

<img src="{{ '/assets/guider/privilegierad-atkomst.png' | relative_url }}" alt="Skyddsnivåer som ringar: klienter och användare ytterst, servrar och appar i mitten, högsta skyddsnivån med AD, SSO, backup och hypervisorer innerst." width="1200" height="630" style="width:100%;height:auto;border-radius:10px;border:1px solid var(--ram);margin:8px 0 4px">

## Syfte och förutsättningar

Separata adminkonton, få permanenta behörigheter och ett hårt skyddat kärnlager (Active Directory, backup och virtualisering) gör att ett stulet konto inte blir en stulen organisation. Privilegierad åtkomst (A.8.2) berör 35 % av det samlade riskvärdet i [riskregistret]({{ '/riskregister.html' | relative_url }}).

<div class="tabell">

| Risk | Värde | Vad guiden gör mot den |
| --- | --- | --- |
| R01 Utpressningsangrepp | 20 | Hindrar att angriparen når backup, identitet och virtualisering samtidigt |
| R02 Kontostöld | 20 | Ett stulet vanligt konto ger ingen adminbehörighet |
| R09 Intrång via leverantör | 16 | Begränsar vad leverantörers och partners konton kan göra |
| R19 Autonoma AI-drivna angrepp | 16 | Stänger gamla svagheter i AD som agenter utnyttjar |
| R14 AI som angreppsyta | 9 | Minsta behörighet för AI-agenter och appar |
| R12 Insiderhot | 8 | Tidsbegränsade behörigheter och loggning |

</div>

Mycket går att göra med inbyggda verktyg i Active Directory och Entra ID. Tidsbegränsad aktivering (Privileged Identity Management) kräver Entra ID P2 eller Entra ID Governance, för alla som har, godkänner eller granskar rollerna.

**Det här behövs:** en förteckning över alla konton med adminbehörighet, i AD, Entra ID, virtualisering, backup och nätverksutrustning, och en ansvarig för varje system på högsta skyddsnivån.

### Börja där riskvärdet är störst

Ordningen följer registrets metod: summan av riskvärdet för de av guidens sex risker där registret föreslår åtgärden.

<div class="tabell">

| Ordning | Åtgärd | Risker | Riskvärde | Andel av registret | Del |
| --- | --- | --- | --- | --- | --- |
| 1 | Nätfiskeresistent MFA, administratörer först | R01, R02, R19 | 56 | 22 % | 1 |
| 2 | Tjänstekonton, appar och AI-agenter: ägare, minsta behörighet, inga långlivade hemligheter | R09, R19, R14 | 41 | 16 % | 4 |
| 3 | Granskad och härdad certifikattjänst (AD CS) | R01, R02 | 40 | 16 % | 3 |
| 4 | Högsta skyddsnivån: AD, backup, virtualisering och SSO | R01, R19 | 36 | 14 % | 2 |
| 5 | Separata och tidsbegränsade adminbehörigheter, även för partners | R09, R12 | 24 | 10 % | 1 |
| 6 | Övrig härdning av AD: lika patchnivå, datorobjekt, krbtgt | R19 | 16 | 6 % | 3 |

</div>

En risk kan minskas av flera åtgärder, så andelarna ska inte summeras. Plats 2 till 4 ligger nära varandra. Har ni ingen egen AD-miljö utgår plats 3 och 6.

Åtgärderna stöder också kraven på minsta behörighet och restriktiv systemadministration (4 kap. 16 §) och på MFA för systemadministration (4 kap. 17 §) i [MCFFS 2026:11]({{ '/mcffs-2026-11.html' | relative_url }}).

## Del 1: Adminkonton

1. **Separata adminkonton.** Ingen administrerar med det konto som används för e-post och webb. Adminkontot har ingen e-postlåda och används inte på vanliga arbetsdatorer.
2. **Få globala administratörer.** Två till fyra i Entra ID, plus två nödåtkomstkonton. Kontona ska bara finnas i molnet och inte synkas från AD. Inga gäster eller tjänsteobjekt med rollen, och grupper bara om de är rolltilldelningsbara och styrs med Privileged Identity Management.
3. **Minsta behörighet.** Använd specifika roller i stället för global administratör och domänadministratör. Granska rollerna varje kvartal.
4. **Tidsbegränsad aktivering.** Med Privileged Identity Management aktiveras rollen bara när den behövs, med MFA, motivering och godkännande för de mest känsliga rollerna. Inga permanenta privilegierade roller för appar.
5. **Nätfiskeresistent MFA för alla adminkonton.** Se [guiden om att skydda inloggningen]({{ '/guider/skydda-inloggningen.html' | relative_url }}).
6. **Leverantörers och partners konton** ska vara personliga, tidsbegränsade och loggade, och bara vara aktiva när arbete pågår. Se [guiden om partners delegerade behörigheter]({{ '/guider/partnerbehorigheter-och-tap.html' | relative_url }}).
7. **Nödåtkomstkonton** med FIDO2-nycklar, undantagna från villkorlig åtkomst, förvarade säkert och med larm vid varje inloggning.
8. **Unika lokala administratörslösenord** på alla datorer och servrar, med Windows LAPS. Då fungerar ett stulet lokalt lösenord inte på nästa dator.

## Del 2: Högsta skyddsnivån

Angripare i registret slår mot säkerhetskopior, identitetstjänster och virtualiseringsplattformar för att slå ut alla servrar samtidigt. Det som styr allt annat ska skyddas som det mest skyddsvärda.

1. **Peka ut systemen på högsta skyddsnivån:** domänkontrollanter, Entra Connect, SSO- och federationsservrar, certifikattjänsten (AD CS), backup, hypervisorer och deras hanteringsgränssnitt.
2. **Administrera dem bara från dedikerade adminarbetsstationer**, aldrig från en dator som används till e-post och webb.
3. **Spärra inloggning mellan nivåerna.** Separata konton räcker inte om en domänadministratör ändå kan logga in på en vanlig dator och lämna sina inloggningsuppgifter där. Neka konton på högsta nivån inloggning på alla andra servrar och klienter, med grupprinciper eller autentiseringspolicyer i AD.
4. **Frikoppla backup och virtualisering från ordinarie AD.** Egna konton, nätfiskeresistent MFA och egna administratörer, så att ett komprometterat AD inte ger åtkomst till återställningen.
5. **Kontrollera gruppen ESX Admins om ni har VMware.** ESXi-värdar som är anslutna till AD kan ge alla i en domängrupp med det namnet full behörighet (CVE-2024-37085), och utpressningsgrupper har utnyttjat det. Installera rättningen och larma om gruppen skapas eller ändras.
6. **Patcha dem först.** SSO-servrar och identitetsleverantörer har utnyttjats för att stjäla signeringsnycklar som ger inloggning som valfri användare.
7. **EDR på alla**, även domänkontrollanter och Linux-servrar.

## Del 3: Härda Active Directory

Agentiska ramverk utnyttjar gamla, kända svagheter i AD. I ett test nådde en agent domänadministratörsbehörighet på drygt två arbetsdagar via ett certifikat i en domänkontrollants namn.

<div class="tabell">

| Åtgärd | Varför |
| --- | --- |
| Granska mallarna i AD CS och åtgärda ESC1 och ESC2 | Felkonfigurerade mallar låter vanliga användare begära certifikat i andras namn |
| Kontrollera även övriga kända felkonfigurationer i AD CS, och gör om kontrollen när en mall ändras | Listan omfattar nu ESC1–ESC17; ESC17 tillkom 2026 |
| Web Enrollment bara med HTTPS och EPA, NTLM avstängt (ESC8) | Stoppar reläangrepp mot certifikattjänsten |
| Installera säkerhetsuppdateringen från juli 2026 på alla certifikatutfärdare (CVE-2026-54121, Certighost) | Ett vanligt domänkonto kan annars få ett certifikat för en domänkontrollant. Det räcker inte att patcha domänkontrollanterna |
| MachineAccountQuota satt till 0 | Vanliga användare kan inte lägga till datorer i domänen |
| Begränsa vem som får ändra datorobjekt, och larma när en dators DNS-namn ändras till en domänkontrollants | Stoppar att en dator ges en domänkontrollants namn |
| Samma patchnivå på alla domänkontrollanter | En domänkontrollant med äldre patchnivå godtog certifikatet i testet |
| SMB- och LDAP-signering krävs, anonyma LDAP-bindningar avstängda | Stoppar reläangrepp och anonym uppräkning |
| Begränsa vem som har rätt till katalogreplikering (DCSync) | Hindrar att lösenordshashar för alla konton hämtas |
| Ta bort PowerShell v2 | Gammal version saknar loggning |
| Återställ krbtgt två gånger efter misstänkt domänkompromettering, med minst 10 timmar emellan | Ogiltigförklarar förfalskade Kerberos-biljetter. Väntetiden motsvarar biljetternas livslängd som standard; kontrollera replikeringen före den andra återställningen |

</div>

## Del 4: Tjänstekonton och andra icke-mänskliga identiteter

1. **Ge varje tjänstekonto, app och AI-agent en ägare.** Ett konto utan ägare granskas inte och stängs aldrig.
2. **Använd gMSA** för tjänstekonton i AD, och hanterade identiteter eller certifikat i molnet, i stället för långlivade lösenord.
3. **Skydda mot Kerberoasting:** långa slumpade lösenord och AES i stället för RC4 för tjänstekonton som måste ha lösenord. Med uppdateringarna från juli 2026 använder domänkontrollanter bara AES för tjänstekonton som inte har någon egen inställning. Leta därför efter konton och domänkontrollanter där RC4 uttryckligen är tillåtet.
4. **Neka interaktiv inloggning** för tjänstekonton. I Entra ID: kräv MFA för alla inloggningar med lösenord, även för tjänstekonton.
5. **Minsta behörighet för appar och AI-agenter.** Inga permanenta privilegierade roller, inga breda Graph-behörigheter som inte används, och begränsa administrativa API-nycklar till kända adresser. Begränsa också varifrån appar får logga in, med villkorlig åtkomst för arbetsbelastningsidentiteter (kräver licens för Workload ID).
6. **Byt hemligheter som har exponerats**, även om det inte är bekräftat att de använts.

## Del 5: Uppföljning

1. **Kartlägg attackvägar** med ett verktyg för analys av AD, t.ex. PingCastle eller BloodHound Community Edition, kört av er själva. Det visar samma vägar som en angripare skulle hitta.
2. **Granska adminroller och tjänstekonton varje kvartal.** Ta bort det som inte använts på 90 dagar. Stäng adminkonton samma dag som någon slutar eller byter uppgift.
3. **Larma på nya adminroller** och på Kerberoasting, pass-the-hash och AD-uppräkning (larm 2, 3, 4 och 9 i [guiden om tio larm]({{ '/guider/tio-larm.html' | relative_url }})).

```kusto
// Ändrat medlemskap i privilegierade AD-grupper, senaste 30 dagarna
// Grupperna anges med SID, så frågan fungerar oavsett språk i AD
// De inbyggda grupperna (S-1-5-32-...) ger även träffar från vanliga servrar
SecurityEvent
| where TimeGenerated > ago(30d)
| where EventID in (4728, 4729, 4732, 4733, 4756, 4757)
| where TargetSid matches regex @"^S-1-5-21-.+-(512|518|519)$"
    or TargetSid in ("S-1-5-32-544", "S-1-5-32-548", "S-1-5-32-549", "S-1-5-32-551")
| extend Andring = iff(EventID in (4728, 4732, 4756), "Tillagd", "Borttagen")
| project TimeGenerated, Andring, Grupp = TargetUserName, Medlem = MemberName, MedlemSid = MemberSid, Utforare = SubjectUserName, Computer
| order by TimeGenerated desc
```

## Checklista

- [ ] Separata adminkonton utan e-post
- [ ] Två till fyra globala administratörer, plus nödåtkomstkonton med FIDO2
- [ ] Tidsbegränsad aktivering av privilegierade roller
- [ ] Unika lokala administratörslösenord med Windows LAPS
- [ ] System på högsta skyddsnivån utpekade och administrerade från adminarbetsstationer
- [ ] Konton på högsta skyddsnivån nekas inloggning på alla andra datorer
- [ ] Backup och virtualisering frikopplade från ordinarie AD
- [ ] AD CS granskat för ESC1, ESC2 och ESC8
- [ ] Uppdateringen för CVE-2026-54121 installerad på alla certifikatutfärdare
- [ ] MachineAccountQuota satt till 0
- [ ] Samma patchnivå på alla domänkontrollanter
- [ ] SMB- och LDAP-signering krävs
- [ ] Leverantörers och partners konton personliga, tidsbegränsade och loggade
- [ ] Alla tjänstekonton och appar har en ägare
- [ ] Attackvägar kartlagda och de kortaste stängda
- [ ] Kvartalsvis granskning inlagd

## Källor

- [Riskregister – Cyberhotlandskapet 2026/2027]({{ '/riskregister.html' | relative_url }}), version 6.17: åtgärderna för R01, R02, R09, R19, R14 och R12
- [Breaking the Agentic Attack Lifecycle](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) – Unit 42, 2026-12-21 (via AOF-Trackers sammanställning): härdning av AD
- [Two days to domain admin: An ARTEX experiment](https://www.sophos.com/en-us/blog/two-days-to-domain-admin-an-artex-experiment) – Sophos X-Ops, december 2026 (via AOF-Trackers sammanställning): testet i del 3
- Microsoft: [bästa praxis för roller i Entra ID](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/best-practices), [licenser](https://learn.microsoft.com/entra/fundamentals/licensing), [nivåmodellen för AD](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model), [återställning av krbtgt](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/ad-forest-recovery-resetting-the-krbtgt-password) och [RC4 i Kerberos, KB5073381](https://support.microsoft.com/en-us/kb/5073381)
- [Ransomware operators exploit ESXi hypervisor vulnerability](https://www.microsoft.com/en-us/security/blog/2024/07/29/ransomware-operators-exploit-esxi-hypervisor-vulnerability-for-mass-encryption/) – Microsoft, 2024-07-29: gruppen ESX Admins
- [AD CS audit: ESC classes, Certighost and detection](https://hard2bit.com/en/blog/ad-cs-audit-certificate-templates-esc1-strong-mapping-detection/) – hard2bit, november 2026 (sekundär): CVE-2026-54121
- [AD CS ESC Attacks in 2026](https://securew2.com/blog/ad-cs-esc-escalation-catalog) – SecureW2, 2026-12-22 (sekundär): ESC1–ESC17
- [Microsoft Entra security recommendations vs CIS Benchmark](https://ellisbarrett.com/blog/microsoft-entra-security-recommendations-vs-cis-benchmark/) – ellisbarrett.com, 2026-12-21 (sekundär): antal globala administratörer och nödåtkomstkonton

KQL-frågans tabell- och fältnamn bygger på loggschemat för SecurityEvent. Frågan har inte provkörts mot en arbetsyta.
