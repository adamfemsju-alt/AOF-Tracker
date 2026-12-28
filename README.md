# AOF-Tracker

Daglig sammanställning (på svenska) om **agentiska offensiva ramverk** (Agentic Offensive Frameworks, AOF): ARTEX med forkar och utgåvor och närliggande ramverk som Cairn, PentAGI, HexStrike, CyberStrikeAI, Hermes Agent och Strix.

Varje utgåva innehåller nya rapporter, nya varianter och misstänkta lockbetesrepon, nya och ändrade detektionsregler, beteendetrösklar, exponeringssiffror och nya indikatorer.

## Innehåll

| Fil | Innehåll |
|---|---|
| [`nyhetsbrev/`](nyhetsbrev/) | En utgåva per dag (`ÅÅÅÅ-MM-DD.md`) |
| [`ioc.md`](ioc.md), [`regelandringar.md`](regelandringar.md), [`atgarder.md`](atgarder.md) | Undersidor som samlar IOC:er, regeländringar och föreslagna åtgärder ur alla utgåvor (byggs automatiskt av Jekyll från `nyhetsbrev/`) |
| [`detektionstackning.md`](detektionstackning.md) | Dashboard över detektionstäckning mot MITRE ATT&CK (inbäddad från [mitreattckdetection](https://adamfemsju-alt.github.io/mitreattckdetection/)) |
| [`riskregister.md`](riskregister.md), [`_data/riskregister/`](_data/riskregister/) | Riskregister enligt ISO 27001:2022 (sidan och CSV-filen byggs av Jekyll från JSON-filerna, som uppdateras dagligen) |
| [`mognadsbedomning/`](mognadsbedomning/) | Verktyg för mognadsbedömning av ISO/IEC 27001:2022 Bilaga A enligt mognadsmodellen (`index.html`, data i `niv.json`) och en guide till modellen (`modell.html`). Bedömningar sparas bara i besökarens webbläsare |
| [`tillgangar/`](tillgangar/) | Verktyg för tillgångsförteckning med leverantörskedja och avtalsuppföljning (`index.html`). Riskvärdena hämtas ur riskregistret när sajten byggs. Uppgifterna sparas bara i besökarens webbläsare |
| [`ramverk.md`](ramverk.md) | Ramverken förklarade: vad agentiska offensiva ramverk är, hur ARTEX och de närliggande ramverken är uppbyggda och vad det betyder för försvaret |
| [`perimeter-tips.md`](perimeter-tips.md) | Checklista för att hitta ramverkens konsoler på adresser du själv ansvarar för |
| [`perimeter/censys.md`](perimeter/censys.md) | Steg-för-steg-guide för perimeterkontroll med Censys (även på engelska och franska under `en/perimeter/` och `fr/perimeter/`) |
| [`leverantorsenkat/`](leverantorsenkat/) | Leverantörsenkät om informationssäkerhet vid upphandling av IT-tjänster (CIS Controls v8.1): fristående webbformulär med vägledning, se [`leverantorsenkat/README.md`](leverantorsenkat/README.md) |

Utgåvorna publiceras dagligen till och med 2026-12-18 och därefter veckovis på måndagar. Dagar utan nyheter ges ingen utgåva ut.

## Bra att veta

- **Automatiskt sammanställt.** Utgåvorna sammanställs med AI från publika källor och granskas innan de publiceras, men kan innehålla fel. Kontrollera mot källan innan du agerar.
- **Bara publika källor (TLP:CLEAR).** Varje uppgift har en källa. Uppgifter märkta "sekundär" kommer bara från nyhetssajter eller bloggar.
- **Indikatorer.** IP-adresser och domäner är defangade (`[.]`). Repon som nämns som lockbeten eller misstänkta anges som text och ska inte laddas ner eller köras.
- **Giltighetstid.** På IOC-sidan får nätverksindikatorer en giltighetstid räknat från utgåvan: IP-adress 30 dagar, URL och repo 90 dagar, domän 180 dagar. Därefter visas de som utgångna (logga, blockera inte). Strängar, konton, avbilder och hashar har ingen fast giltighetstid. Använd typerna `ip`, `url`, `github-repo` och `domän` i IOC-tabellerna så att giltighetstiden räknas ut.
- **Erkännanden.** ThreatDefence agentic-attack-detections (MIT), Secuwall DefSec artex-indicators (CC BY 4.0), GitGuardian, Wiz, Microsoft Threat Intelligence, Unit 42, Talos m.fl. – se källorna i varje utgåva.
