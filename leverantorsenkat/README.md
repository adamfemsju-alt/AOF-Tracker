# Leverantörsenkät – informationssäkerhet vid upphandling av IT-tjänster

Webbformulär för leverantörers självskattning av informationssäkerhet, baserat på **CIS Critical Security Controls v8.1**. Det innehåller 33 frågor i tre delar och en tilläggsdel för SOC- och MDR-tjänster:

- **Del A – Grundläggande cyberhygien:** 20 frågor.
- **Del B – Tillägg för IT-tjänster:** 6 frågor.
- **Del C – Hotbaserade tillägg:** 7 frågor, med koppling till ENISA Threat Landscape 2026 och MITRE ATT&CK.
- **Del D – SOC- och MDR-tjänster:** 34 frågor, varav 9 minimikrav, baserade på SOC-CMM, MITRE:s 11 Strategies of a World-Class Cybersecurity Operations Center och cybersäkerhetslagen. Del D besvaras bara när upphandlingen avser en SOC- eller MDR-tjänst. Leverantören slår på den med en ruta i formuläret, eller så länkar ni direkt till `?del=soc`.

Under varje fråga finns vägledning om god praxis, implementationsexempel och teknikval (Bilaga 1).

Formuläret är en statisk webbsida utan server och utan databas. **Inga svar skickas någonstans.** Svaren sparas bara som utkast i leverantörens egen webbläsare tills leverantören exporterar dem.

## Funktioner

- **Svar per fråga:** Ja, Delvis, Nej eller Ej tillämpligt, med kommentar och hänvisning till underlag.
- **Varningar:** formuläret varnar när en kritisk fråga (minimikrav) besvaras med Nej, och när kommentar saknas vid Delvis, Nej eller Ej tillämpligt.
- **Förlopp och kontroll:** förloppsindikator, filter (alla, obesvarade, kritiska) och en kontroll innan leverantören skickar.
- **Export:**
  - **JSON:** fullständiga svar, och kan importeras igen.
  - **CSV:** semikolonseparerad för svensk Excel. Raderna kommer i samma ordning som fliken *Frågeformulär* i utvärderingsfilen, så svaren kan klistras in i kolumnen *Svar*. Filen har alltid alla 67 rader; frågor i del D är tomma om del D inte ingår.
  - **Utskrift eller PDF:** via webbläsarens utskriftsfunktion.
- **Nedladdningar:** ifyllbara PDF-versioner på svenska och engelska.

## Innan publicering

Öppna `leverantorsenkat/assets/config.js` och fyll i:

```js
window.ENKAT_CONFIG = {
  buyer: "Er organisation",                 // ersätter [Upphandlande organisation]
  procurement: "Upphandling av … dnr …",    // valfritt
  deadline: "2027-01-31",                   // valfritt
  submitEmail: "upphandling@example.se"     // valfritt
};
```

PDF- och Excel-filerna i `downloads/` innehåller fortfarande platshållaren `[Upphandlande organisation]`. Ändra namnet i skripten i `tools/` och bygg om dem enligt avsnittet *Uppdatera innehållet* nedan.

## Publicering

Formuläret är en undersida till AOF-Tracker, `leverantorsenkat/` i repot adamfemsju-alt/AOF-Tracker. Det är en fristående HTML-sida utan Jekyll-layout, med samma färger och toppmeny som resten av AOF-Tracker. Startsidan och toppmenyn länkar hit.

Sidan fungerar också om ni öppnar `index.html` direkt från disken.

## Utvärdering

Utvärderingen görs i `downloads/Leverantorsenkat_informationssakerhet_CIS_v8.1.xlsx`. Arbetsboken har vikter, poäng per del och per CIS-kontroll, kritiska krav och en samlad bedömning. Klistra in kolumnen *Svar* från leverantörens CSV-fil i kolumnen *Svar* (K2:K68). Välj på fliken *Sammanställning* om del D ingår; då räknas del D med i totalpoängen och får en egen delpoäng.

## Uppdatera innehållet

Frågorna finns i `tools/build_vendor_sv.py`, del D i `tools/soc_sv.py` och vägledningen i `tools/appendix_sv.py`. Bygg om filerna så här:

Kör kommandona från mappen `leverantorsenkat/`:

```bash
pip install openpyxl reportlab
cd downloads
PYTHONPATH=../tools python ../tools/build_vendor_sv.py     # svensk Excel
PYTHONPATH=../tools python ../tools/build_vendor.py        # engelsk Excel
cp ../tools/appendix_*.py ../tools/soc_*.py . && python ../tools/build_pdf.py && rm appendix_*.py soc_*.py   # PDF:er (båda språken)
cd .. && python tools/make_web_data.py  # webbformulärets data (assets/data.js och assets/data.en.js)
```

`build_vendor*.py` skapar Excel-filerna utan beräknade värden. Om ni bygger om dem, öppna och spara dem i Excel eller LibreOffice innan ni kör `build_pdf.py` och `make_web_data.py`. Annars blir vissa celler tomma.

## Engelska versionen

Hela enkäten finns på engelska på undersidan `en/` (`leverantorsenkat/en/index.html`), med del A–D, vägledning, export och import. Svaren matchar den engelska utvärderingsfilen (`Supplier_Security_Self_Assessment_CIS_v8.1.xlsx`), och en sparad fil från den svenska versionen kan importeras i den engelska och tvärtom. Del D slås på med rutan eller adressen `en/?section=soc`. Översättningarna finns i `tools/soc_en.py` och `tools/appendix_en.py` och ska hållas i takt med de svenska filerna. Beställarens namn på engelska anges med `buyerEn` i `assets/config.js`.

## Källor och förbehåll

- **Ramverk:** CIS Critical Security Controls v8.1 (Center for Internet Security).
- **SOC:** SOC-CMM och SOC maturity report 2026, MITRE 11 Strategies of a World-Class Cybersecurity Operations Center.
- **Hotbild:** ENISA Threat Landscape 2026, MITRE ATT&CK, Red Canary Threat Detection Report 2026, Picus Red Report 2026 och Mandiant M-Trends 2026.
- **Svenska krav:**
  - Cybersäkerhetslagen (2025:1506).
  - Föreskrifterna MCFFS 2026:11.
  - NCSC:s vägledningar.
  - CERT-SE ANTS.
- **Översättningar:** de svenska namnen på CIS-kontrollerna är egna översättningar.
- **Produktnamn:** produktnamn i vägledningen är endast exempel. Likvärdiga lösningar godtas.
- **Aktualitet:** innehållet speglar läget i oktober 2026 och bör ses över inför varje upphandling.
