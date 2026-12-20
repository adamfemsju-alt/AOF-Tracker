---
title: Kontrollera ditt hemnät
---
# Kontrollera ditt hemnät

[In English]({{ '/en/perimeter/home.html' | relative_url }}) · [En français]({{ '/fr/perimeter/domicile.html' | relative_url }}) · [Tillbaka till checklistan]({{ '/perimeter-tips.html' | relative_url }})

En kort version av perimeterchecklistan för dig som vill veta vad av ditt hemnät som syns på internet. AI-agenter söker igenom internet efter öppna tjänster, och i honeypots syns att de gärna angriper sådant som hobbyister och hemanvändare sätter upp. Kontrollen tar en kvart och kräver inga verktyg utöver webbläsaren.

Senast uppdaterad: 2026-12-20

## 1. Ta reda på din publika adress
- Den publika adressen är routerns. Den står på routerns statussida och visas också av sajter som visar ”din IP-adress”.
- Om adressen på routerns statussida inte är samma som sajterna visar, eller börjar med 100.64–100.127, delar du adress med andra kunder hos operatören (CGNAT). Då når ingen dina enheter direkt utifrån, och uppslaget i steg 2 visar operatörens nät i stället för ditt.
- Har du IPv6 kan varje enhet ha en egen publik adress. Kontrollera i routern att brandväggen för IPv6 är på.

## 2. Se vad som syns utifrån
- Öppna `https://internetdb.shodan.io/<din-adress>` i webbläsaren. Det är gratis och visar vilka öppna portar och kända sårbarheter Shodan har sett på adressen.
- Ett tomt svar (”No information available”) betyder att inget har setts utifrån. Det är det normala för en hemrouter med standardinställningar.
- Uppgifterna kan vara några dagar gamla. Gör om uppslaget efter att du ändrat något.
- Slå bara upp din egen adress och skanna aldrig andras.

## 3. Det här ska inte synas från internet
Om uppslaget visar en öppen port, ta reda på vilken enhet och tjänst som står bakom den. Var särskilt vaksam på:
- **Routerns eget administrationsgränssnitt.**
- **SSH (port 22)**, särskilt med lösenordsinloggning.
- **NAS, övervakningskameror och smarta hem-hubbar.**
- **Egna verktyg för utveckling och AI:** Jupyter- och Marimo-anteckningsböcker, n8n, Jenkins, lokala modellservrar som Ollama (port 11434) och AI-gatewayer som LiteLLM. Sådana tjänster saknar ofta inloggning eller har en standardnyckel, och AI-agenter har fångats när de tagit över just dem.

Vanliga portar som 8080, 8443 och 8888 används av helt vanliga tjänster. En öppen port är något att kontrollera, inte ett bevis på intrång.

## 4. Stäng det som inte behövs
Logga in i routern och:
- **Ta bort portvidarebefordringar** som du inte känner igen eller inte längre behöver.
- **Stäng av UPnP**, så att enheter inte kan öppna portar själva utan att du märker det.
- **Stäng av fjärradministration** av routern från internet.
- **Uppdatera programvaran** i routern, NAS:en och kamerorna, och slå på automatiska uppdateringar där det går.
- **Byt alla standardlösenord** och använd olika lösenord för olika enheter.

## 5. Om du kör egna AI- och utvecklarverktyg
- Låt tjänsterna bara lyssna på den egna datorn eller i hemnätet, inte på alla nätverkskort.
- Nå dem hemifrån via VPN (till exempel routerns inbyggda WireGuard) i stället för att öppna portar.
- Slå på inloggning och byt standardnycklar och huvudnycklar.
- Spara inte API-nycklar till AI-tjänster i klartext på servrar som nås utifrån, och sätt utgiftstak hos leverantören så att en stulen nyckel inte kostar obegränsat.

## 6. Om något verkar fel
Tecken kan vara okända konton, ändrade lösenord, filer eller program du inte känner igen, eller oväntade kostnader hos en AI-tjänst.
- Koppla bort enheten från nätet.
- Återställ den till fabriksinställningar eller installera om den.
- Byt lösenord och nycklar som har använts på enheten, från en annan enhet.
- Spärra API-nycklar hos leverantören.

## 7. Gör om kontrollen
- Efter varje ny enhet eller ändring i routern, och annars någon gång i månaden.
- Hemadresser byts ibland, så kontrollera vilken adress du har varje gång.

## Källor
- Shodan: [InternetDB](https://internetdb.shodan.io/) (gratis uppslag av en adress i taget)
- Reworr: [AI Honeypot](https://ai-honeypot.reworr.com/) (AI-agenter som fångats när de angriper exponerade tjänster, CC BY 4.0)
- Den fullständiga checklistan för organisationer: [Kontrollera din egen perimeter]({{ '/perimeter-tips.html' | relative_url }})
