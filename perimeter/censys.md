---
title: Perimeterkontroll med Censys
---
# Perimeterkontroll med Censys

[In English]({{ '/en/perimeter/censys.html' | relative_url }}) · [En français]({{ '/fr/perimeter/censys.html' | relative_url }}) · [Tillbaka till checklistan]({{ '/perimeter-tips.html' | relative_url }})

En steg-för-steg-guide för att sätta upp en passiv perimeterkontroll i Censys och leta efter konsoler från agentiska offensiva ramverk på adresser du själv ansvarar för.

Senast uppdaterad: 2026-12-05

## Vad kontrollen gör

Kontrollen visar om konsoler från agentiska offensiva ramverk (ARTEX och dess forkar, Cairn, PentAGI, HexStrike, CyberStrikeAI, Hermes Agent m.fl.) eller glömda testinstanser syns på adresser du själv ansvarar för. Du läser bara vad Censys redan har sett och skickar ingen egen trafik till adresserna.

- Kontrollera bara adresser och domäner som du själv ansvarar för.
- Censys ser inte konsoler som döljer titel och favicon före inloggning eller som bara finns på interna nät. Komplettera därför med kontroller på värdarna (se Konfiguration).

## Förutsättningar

Gratiskontot räcker för stickprov. För regelbunden kontroll av flera nät behövs köpta krediter, eftersom Censys tar betalt per returnerad adress ([Censys: krediter för Free och Starter](https://docs.censys.com/docs/platform-credits-free-starter)).

<div class="tabell">

| Nivå | Krediter | API | Passar för |
|---|---|---|---|
| Free | 100 per månad, förfaller vid månadsskiftet | Bara uppslag (värd, certifikat, webbegenskap) | Stickprov, ett mindre nät per månad |
| Starter | Köpta, giltiga 12 månader | Även sökning och regex | Regelbunden kontroll av egna nät |
| Search/Enterprise | Obegränsat i webbgränssnittet, krediter för API | Fullt | Hela organisationens tillgångar |

</div>

- **Kostnad:** ett uppslag, en sökning eller en aggregering kostar 1 kredit. Ett bulkuppslag kostar 1 kredit per returnerad adress, så ett helt /24 kan kosta upp till 256 krediter per genomgång.
- **Konto och token:** ett konto i Censys Platform, en personlig åtkomsttoken och organisationens ID. På Starter och Enterprise måste administratören ge dig rollen API Access ([Censys: övergångsguide för API](https://docs.censys.com/docs/platform-api-transition-guide)).
- **Inventering:** en lista över egna publika IP-block, publika adresser i molnet, domäner och underdomäner.

## Steg för steg

Uppsättningen tar sex steg. Exemplen använder dokumentationsnätet 198.51.100.0/24 – byt mot dina egna.

1. **Skapa konto och välj nivå.** Registrera dig i Censys Platform. Köp krediter om du ska kontrollera mer än ett mindre nät per månad.
2. **Skapa en åtkomsttoken.** Klicka på användarikonen, välj API Access och Create New Token. Notera även organisationens ID. Spara token som en hemlighet, aldrig i skript eller repon.
3. **Skriv ner inventeringen.** En adress eller ett CIDR-block per rad, plus egna domäner. Molnadresser ändras ofta – hämta dem från molnkonsolen varje gång.
4. **Prova ett uppslag.** Hämta en värd som du vet har tjänster och kontrollera att svaret innehåller portar, programvara, sidtitlar och certifikat.
5. **Gå igenom alla adresser.** Använd bulkuppslaget för flera värdar i samma anrop och webbegenskapsuppslaget för domäner. Har du Starter eller högre kan du i stället söka per block (se nedan).
6. **Spara resultatet.** Spara svaren per körning och datum, så att du kan se vad som är nytt nästa gång.

**Ett uppslag med curl** (Censys Platform API v3):

```bash
curl -s "https://api.platform.censys.io/v3/global/asset/host/198.51.100.10?organization_id=$CENSYS_ORG_ID" \
  -H "accept: application/vnd.censys.api.v3.host.v1+json" \
  -H "authorization: Bearer $CENSYS_TOKEN" > host-198.51.100.10.json
```

Bulkuppslaget anropas med `POST /v3/global/asset/host`, och webbegenskaper med `/v3/global/asset/webproperty` ([Censys: tillgängliga API-anrop](https://docs.censys.com/reference/available-endpoints)).

**Sökning per block** (Starter eller högre, 1 kredit per sökning):

```
host.ip: "198.51.100.0/24" and host.services.port: {8787, 8788, 8790, 8000, 8443, 8666, 8765, 8888, 9119}
```

Sökspråket heter CenQL. Query Assistant i webbgränssnittet kan skriva om en fråga i vanlig text till CenQL ([Censys: CenQL](https://docs.censys.com/docs/censys-query-language)).

## Konfiguration: vad du ska leta efter

Jämför varje adress mot fem slags kännetecken i Censys-svaret. Listan gäller per 2026-12-05; nya kännetecken publiceras i den dagliga utgåvans avsnitt "Nytt att lägga till i din kontroll i dag".

<div class="tabell">

| Kännetecken | Var i Censys-svaret | Aktuella värden |
|---|---|---|
| Standardport | `services[].port` | 8787, 8788, 8790, 8890, 8799, 8000, 8443, 8666, 8765, 8888, 8080, 5080, 50080, 9137, 3333, 9119, 8878, 8090, 48080, 9099 |
| Sidtitel och sidtext | `endpoints[].http.html_title`, programvara, etiketter | `自主渗透测试控制台`, `LLM 驱动的自主渗透测试系统控制台`, ScopeWeaver, PentAGI, RedAmon, Xalgorix, CyberStrike, Agent Zero, 鸾鸟, T3MP3ST, REDCELL, 月落, FORANG, 衍迹, Hounded (ny 2026-12-05) |
| Favicon (mmh3) | favicon-hashfält | ARTEX -576220750, AntiFox -1356779733, PentAGI -1596753120, Cairn 762324858, CyberStrikeAI -1349384020, RedAmon 964522141, Xalgorix 248472114 |
| Certifikat | certifikatets CN, utfärdare och organisation | PentAGI CA, O=PentAGI self-hosted, O=CodeScan-Artex self-hosted, CN=Cairn auto-generated TLS certificate, artex.local |
| Basic auth | svarshuvuden | Realm som börjar på ARTEX, Cairn eller CyberStrikeAI; huvudet `X-Artex-Auth` |

</div>

- **Matcha skiftlägesokänsligt på delsträng** för titlar, certifikat och programvara.
- **Undvik generiska strängar** som "Login" eller "Dashboard". 8080, 8443 och 8888 används också av helt vanliga tjänster.
- **"Artex" är också ett företagsnamn,** så en realm-träff är trolig, inte säker.
- **Kontrollera även värdarna.** Vissa forkar döljer titel och favicon före inloggning. Leta på egna Linux- och Docker-värdar efter processen `/app/artex`, containrar och avbilder som börjar på `artex-`, kontot `artex-exec`, `/opt/pojun` samt miljövariablerna `POJUN_*` och `ARTEX_*`.
- **Färdiga mallar:** ThreatDefence har en nuclei-mall per konsol i `exposure/nuclei/` (ThreatDefence/agentic-attack-detections) för egna värdnamn och interna nät. Kör dem bara mot adresser du själv ansvarar för.

## Tolka träffarna

Bara ett fingeravtryck på en adress du ansvarar för är ett fynd. En öppen standardport utan fingeravtryck är något att kontrollera.

<div class="tabell">

| Resultat | Bedömning | Åtgärd |
|---|---|---|
| Fingeravtryck | Incident tills motsatsen är visad | Isolera värden, säkra loggar, ta reda på vem som startade konsolen |
| Standardport utan fingeravtryck | Bör kontrolleras | Ta reda på vilken tjänst det är och vem som äger den |
| Adressen saknas i Censys | Inga kända tjänster | Ingen åtgärd |

</div>

Konsoler på internet kan vara honeypots (t.ex. honey-artex). Det gäller främst när man räknar andras konsoler, inte dina egna.

## Gör det regelbundet

- Kör kontrollen dagligen eller veckovis och rotera genom adresserna, så att krediterna räcker.
- Spara en logg per körning så att du ser vad som är nytt.
- Följ kreditförbrukningen varje månad.
- Uppdatera kännetecknen när nya ramverk publiceras – se avsnittet "Nytt att lägga till i din kontroll i dag" i den dagliga utgåvan.

## Källor

- [Censys: krediter för Free och Starter](https://docs.censys.com/docs/platform-credits-free-starter)
- [Censys: funktioner och dataåtkomst per nivå](https://docs.censys.com/docs/data-access-tiers-entitlements)
- [Censys: övergångsguide för Platform API](https://docs.censys.com/docs/platform-api-transition-guide)
- [Censys: tillgängliga API-anrop](https://docs.censys.com/reference/available-endpoints)
- [Censys: CenQL](https://docs.censys.com/docs/censys-query-language)
