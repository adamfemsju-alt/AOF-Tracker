// Genereras av tools/make_web_data.py – redigera inte för hand.
window.ENKAT_DATA = {
 "version": "CIS Controls v8.1 · 2026-12",
 "language": "sv",
 "questions": [
  {
   "ref": "A01",
   "section": "A – Grundläggande cyberhygien",
   "control": "1 – Inventering och kontroll av verksamhetens tillgångar",
   "safeguards": "1.1",
   "ig": "IG1",
   "topic": "Inventering av hårdvara",
   "question": "Har ni en aktuell förteckning över all hårdvara (användarenheter, servrar, nätverksutrustning och molnresurser) som används för att leverera tjänsterna till oss?",
   "evidence": "Beskrivning av verktyg eller process för inventering; datum för senaste genomgång.",
   "critical": false,
   "threat": "Okända tillgångar uppdateras inte – ENISA ETL 2026: utnyttjande av sårbarheter ~60 % av kända intrångsvägar",
   "guidance": {
    "practice": [
     "Ett samlat, auktoritativt tillgångsregister täcker klienter, servrar, nätverksutrustning, mobiler, IoT/OT-enheter och molnresurser, med ägare, placering, syfte och kritikalitet.",
     "Automatisk upptäckt (nätverksskanning, MDM- och EDR-agenter, molnplattformarnas API:er) kompletterar manuell registrering. Källorna stäms av mot varandra för att hitta avvikelser.",
     "Okända enheter hanteras aktivt: de nekas nätverksåtkomst (802.1X/NAC) eller isoleras tills de utretts (CIS 1.2).",
     "Registret granskas minst två gånger per år och uppdateras löpande när tillgångar tillkommer eller avvecklas."
    ],
    "examples": [
     "Data från MDM, EDR, nätverksskanning och molnplattformar slås samman dagligen. Enheter som saknar EDR-agent eller ägare flaggas automatiskt som ärenden.",
     "DHCP-loggar och switchportsinformation används för att upptäcka enheter som kopplats in utan registrering."
    ],
    "tech": [
     [
      "Upptäckt och inventering",
      "runZero, Lansweeper, Axonius, Microsoft Defender for Endpoint (enhetsupptäckt); Nmap (öppen källkod)"
     ],
     [
      "Tillgångsregister/CMDB",
      "ServiceNow, TOPdesk, Snipe-IT och GLPI (öppen källkod)"
     ],
     [
      "Molnresurser",
      "AWS Config, Azure Resource Graph, Google Cloud Asset Inventory"
     ],
     [
      "Nätverksåtkomstkontroll",
      "Cisco ISE, Aruba ClearPass, FortiNAC; PacketFence (öppen källkod)"
     ]
    ],
    "targets": "Andelen tillgångar som saknar ägare eller säkerhetsagent följs upp som nyckeltal; okända enheter utreds inom en vecka.",
    "refs": "CIS 1.1–1.2 · ISO/IEC 27001:2022 A.5.9 · NIST CSF 2.0 ID.AM"
   }
  },
  {
   "ref": "A02",
   "section": "A – Grundläggande cyberhygien",
   "control": "2 – Inventering och kontroll av programvara",
   "safeguards": "2.1, 2.3",
   "ig": "IG1",
   "topic": "Inventering av programvara",
   "question": "Har ni en förteckning över godkänd programvara på de tillgångar som används för att leverera tjänsterna, och tar ni bort eller blockerar ej godkänd programvara?",
   "evidence": "Policy eller tillåtlista för programvara; verktyg som används (t.ex. MDM, EDR).",
   "critical": false,
   "threat": "T1219 Remote Access Tools (Picus 2026 topp 10); T1105 Ingress Tool Transfer",
   "guidance": {
    "practice": [
     "Förteckningen över godkänd programvara anger utgivare, version, ägare och om programvaran har support. Programvara utan support avvecklas eller dokumenteras som undantag med kompenserande åtgärder (CIS 2.2).",
     "Användare saknar lokala administratörsrättigheter och kan inte installera programvara själva; installation sker via en central katalog.",
     "Tillåtlistning (application control) används på servrar och särskilt skyddsvärda klienter.",
     "Ej godkända fjärrstyrningsverktyg (t.ex. AnyDesk, TeamViewer, ScreenConnect) och verktyg för filöverföring som rclone blockeras eller larmar. De används ofta av angripare (MITRE T1219)."
    ],
    "examples": [
     "Månatlig rapport från MDM jämförs automatiskt mot förteckningen och avvikelser blir ärenden.",
     "Tillåtlistning införs först i granskningsläge några veckor, därefter i blockerande läge.",
     "En EDR-regel larmar när kända fjärrstyrningsverktyg som inte är godkända startas."
    ],
    "tech": [
     [
      "Inventering",
      "Microsoft Intune, Configuration Manager, Jamf (macOS), Lansweeper; osquery (öppen källkod)"
     ],
     [
      "Tillåtlistning",
      "App Control for Business (tidigare WDAC), AppLocker, ThreatLocker, Airlock Digital; fapolicyd (Linux)"
     ],
     [
      "Programvarukatalog",
      "Intune Company Portal, winget, Chocolatey"
     ]
    ],
    "targets": "Förteckningen granskas minst två gånger per år; inga lokala administratörsrättigheter för vanliga användare.",
    "refs": "CIS 2.1–2.3, 2.5–2.7 · ISO/IEC 27001:2022 A.8.19"
   }
  },
  {
   "ref": "A03",
   "section": "A – Grundläggande cyberhygien",
   "control": "3 – Dataskydd",
   "safeguards": "3.2 (3.7 IG2)",
   "ig": "IG1",
   "topic": "Datainventering och klassning",
   "question": "Har ni identifierat var våra data (inklusive personuppgifter) kommer att lagras och behandlas, och klassar ni information efter känslighet?",
   "evidence": "Datainventering eller beskrivning av dataflöden; policy för informationsklassning; lagrings- och behandlingsplatser (länder).",
   "critical": false,
   "threat": "T1530 Data from Cloud Storage; ENISA ETL 2026: dataexfiltrering i ~73 % av ransomware-fallen",
   "guidance": {
    "practice": [
     "En dataförteckning visar vilka uppgifter som behandlas, i vilka system, i vilka länder, hos vilka underleverantörer och vem som äger dem.",
     "En enkel klassningsmodell med tre till fyra nivåer (t.ex. Öppen, Intern, Konfidentiell, Strikt konfidentiell) är kopplad till konkreta skyddskrav för varje nivå.",
     "Personuppgifter hanteras enligt GDPR: förteckning över behandlingar (art. 30), personuppgiftsbiträdesavtal (art. 28) och dokumenterad laglig grund för överföring till tredje land (kap. V).",
     "Kundens data hålls logiskt åtskild från andra kunders, och lagringstid och radering följer avtalet (CIS 3.4–3.5)."
    ],
    "examples": [
     "Dataflödeskarta per tjänst som visar var kunddata lagras, behandlas och säkerhetskopieras.",
     "Känslighetsetiketter krypterar och begränsar delning av information klassad som Konfidentiell automatiskt.",
     "Automatisk sökning efter personnummer och andra känsliga uppgifter i fillagring och e-post."
    ],
    "tech": [
     [
      "Klassning och märkning",
      "Microsoft Purview Information Protection, Google Workspace-etiketter, Titus"
     ],
     [
      "Upptäckt av känsliga data",
      "Microsoft Purview (inkl. svenska personnummer), Varonis, BigID"
     ],
     [
      "Dataförteckning och dataskydd",
      "OneTrust, Collibra; enklare kalkylark fungerar för mindre verksamheter"
     ]
    ],
    "targets": "",
    "refs": "CIS 3.1–3.5, 3.7 · ISO/IEC 27001:2022 A.5.9, A.5.12–A.5.13, A.5.34 · GDPR art. 28, 30, 44–49 · MCFFS 2026:11 kap. 3 (informationsklassning)"
   }
  },
  {
   "ref": "A04",
   "section": "A – Grundläggande cyberhygien",
   "control": "4 – Säker konfiguration av tillgångar och programvara",
   "safeguards": "4.1",
   "ig": "IG1",
   "topic": "Säker konfiguration",
   "question": "Tillämpar ni dokumenterade säkerhetskonfigurationer (härdning) på alla system som används för att leverera tjänsterna, inklusive byte av standardlösenord och avstängning av onödiga tjänster och portar?",
   "evidence": "Härdningsstandard (t.ex. CIS Benchmarks); rapport över efterlevnad av konfigurationer.",
   "critical": false,
   "threat": "ENISA ETL 2026: felkonfiguration/oavsiktlig exponering ~21 % av kända intrångsvägar",
   "guidance": {
    "practice": [
     "Dokumenterade säkerhetsbaslinjer per plattform bygger på en erkänd standard, t.ex. CIS Benchmarks eller Microsofts säkerhetsbaslinjer.",
     "Konfiguration hanteras som kod (versionerad och reproducerbar) och avvikelser upptäcks automatiskt.",
     "Standardlösenord byts innan driftsättning, onödiga tjänster och portar stängs, och värdbaserad brandvägg är aktiverad (CIS 4.4–4.5, 4.7).",
     "Administration sker över krypterade protokoll (SSH, HTTPS) och aldrig över Telnet eller okrypterad HTTP (CIS 4.6).",
     "Varje dator har ett unikt lokalt administratörslösenord som roteras automatiskt."
    ],
    "examples": [
     "Härdade avbilder (golden images) enligt CIS nivå 1 byggs automatiskt och används för alla nya servrar.",
     "MDM-säkerhetsbaslinjer för klienter; molnpolicyer larmar eller blockerar vid avvikande konfiguration.",
     "Kvartalsvis efterlevnadsrapport mot baslinjen med åtgärdsplan för avvikelser.",
     "Windows LAPS på alla Windows-datorer."
    ],
    "tech": [
     [
      "Baslinjer",
      "CIS Benchmarks och CIS Hardened Images, Microsoft Security Compliance Toolkit, DISA STIG"
     ],
     [
      "Konfigurationshantering",
      "Microsoft Intune, Group Policy, Ansible, Puppet, Terraform, Packer"
     ],
     [
      "Efterlevnadskontroll",
      "CIS-CAT Pro, Tenable och Qualys policy compliance; OpenSCAP och Lynis (öppen källkod)"
     ],
     [
      "Moln",
      "Azure Policy, AWS Config, Microsoft Defender for Cloud"
     ]
    ],
    "targets": "",
    "refs": "CIS 4.1–4.7 · ISO/IEC 27001:2022 A.8.9 · MCFFS 2026:11 kap. 4 (säkerhetskonfigurering)"
   }
  },
  {
   "ref": "A05",
   "section": "A – Grundläggande cyberhygien",
   "control": "10 – Skydd mot skadlig kod",
   "safeguards": "10.3",
   "ig": "IG1",
   "topic": "Flyttbara lagringsmedia",
   "question": "Är autorun/autoplay avstängt och användningen av flyttbara lagringsmedia (USB-minnen, externa diskar) begränsad på system som hanterar våra data?",
   "evidence": "Policy för enhetskontroll; konfiguration i GPO eller MDM.",
   "critical": false,
   "threat": "T1091 Replication Through Removable Media; T1052 Exfiltration Over Physical Medium",
   "guidance": {
    "practice": [
     "Autorun och autoplay är avstängt på alla datorer.",
     "Flyttbara lagringsmedia blockeras som standard på servrar och system som hanterar känsliga data. Undantag medges för godkända, krypterade enheter.",
     "Media skannas automatiskt av skyddet mot skadlig kod när de ansluts (CIS 10.4).",
     "Filkopiering till flyttbara media loggas och kopiering av klassad information begränsas med DLP."
    ],
    "examples": [
     "Enhetskontroll ger endast läsbehörighet till okända USB-minnen och skrivbehörighet till verksamhetens krypterade minnen, identifierade med serienummer.",
     "DLP-regel blockerar kopiering av information märkt Konfidentiell till USB."
    ],
    "tech": [
     [
      "Enhetskontroll",
      "Microsoft Defender for Endpoint Device Control, Intune, Group Policy, Endpoint Protector; USBGuard för Linux (öppen källkod)"
     ],
     [
      "Krypterade media",
      "BitLocker To Go, hårdvarukrypterade USB-minnen (t.ex. Kingston IronKey, Apricorn)"
     ]
    ],
    "targets": "",
    "refs": "CIS 10.3–10.4 · ISO/IEC 27001:2022 A.7.10"
   }
  },
  {
   "ref": "A06",
   "section": "A – Grundläggande cyberhygien",
   "control": "5 – Kontohantering",
   "safeguards": "5.1, 5.3",
   "ig": "IG1",
   "topic": "Kontoförteckning och avslut",
   "question": "Har ni en förteckning över alla användar-, administratörs- och tjänstekonton, granskar ni den minst kvartalsvis, och inaktiverar ni konton för avslutad personal och inaktiva konton skyndsamt?",
   "evidence": "Rutin för nyanställning, förflyttning och avslut; protokoll från senaste behörighetsgranskning; tidsgräns för att stänga konton vid avslut.",
   "critical": false,
   "threat": "T1078 Valid Accounts",
   "guidance": {
    "practice": [
     "Alla konton är kopplade till en identifierad person eller, för tjänstekonton, till en namngiven ägare med dokumenterat syfte (CIS 5.5).",
     "Kontohanteringen styrs från HR-systemet: anställning, rollbyte och avslut skapar, ändrar och stänger konton automatiskt.",
     "Konton stängs senast samma dag som anställningen eller uppdraget upphör, och konton som varit inaktiva i 45 dagar inaktiveras (CIS 5.3).",
     "Konton hanteras centralt i en katalogtjänst (CIS 5.6) och granskas minst kvartalsvis.",
     "Tjänstekonton ersätts där det går med hanterade identiteter utan lösenord."
    ],
    "examples": [
     "Livscykelflöden kopplade till HR-systemet stänger konton automatiskt vid slutdatum.",
     "Kvartalsvis rapport över konton utan inloggning de senaste 45 dagarna; ägaren bekräftar eller kontot stängs.",
     "Grupphanterade tjänstekonton (gMSA) eller hanterade identiteter i molnet."
    ],
    "tech": [
     [
      "Identitet och livscykel",
      "Microsoft Entra ID (Lifecycle Workflows, Access Reviews), Okta, Google Workspace"
     ],
     [
      "Identitetsstyrning (IGA)",
      "SailPoint, Omada, Saviynt, One Identity; midPoint (öppen källkod)"
     ],
     [
      "Tjänstekonton",
      "gMSA, hanterade identiteter i Azure, IAM-roller i AWS"
     ]
    ],
    "targets": "Konton stängs senast samma dag som anställningen upphör; inaktiva konton inaktiveras efter 45 dagar.",
    "refs": "CIS 5.1, 5.3, 5.5–5.6 · ISO/IEC 27001:2022 A.5.16, A.5.18 · MCFFS 2026:11 kap. 4 (behörighetshantering)"
   }
  },
  {
   "ref": "A07",
   "section": "A – Grundläggande cyberhygien",
   "control": "6 – Hantering av åtkomstkontroll",
   "safeguards": "6.5",
   "ig": "IG1",
   "topic": "MFA för administrativ åtkomst",
   "question": "Krävs flerfaktorsautentisering (MFA) för all administrativ och privilegierad åtkomst till system som används för att leverera tjänsterna?",
   "evidence": "Policy för MFA / villkorad åtkomst i identitetstjänsten (skärmbild eller konfigurationsexport).",
   "critical": true,
   "threat": "T1078.004 Cloud Accounts (Red Canary 2026 nr 1)",
   "guidance": {
    "practice": [
     "MFA krävs för alla privilegierade roller utan undantag, inklusive administrativa gränssnitt som ofta glöms bort: hypervisorer, nätverksutrustning, backupkonsoler, brandväggar och molnkonsoler.",
     "Nätfiskeresistent MFA (FIDO2, enhetsbundna passkeys, certifikat) används för administratörer, se C02.",
     "Villkorad åtkomst kräver både MFA och en hanterad, säker enhet för administrativa roller.",
     "Äldre autentiseringsprotokoll som inte stöder MFA (legacy authentication) är blockerade.",
     "Nödkonton (break-glass) är få, skyddade med FIDO2-nycklar som förvaras säkert och larmar vid varje användning."
    ],
    "examples": [
     "Villkorad åtkomst kräver autentiseringsstyrkan nätfiskeresistent MFA för alla katalogroller.",
     "Åtkomst till servrar och nätverksutrustning går via en PAM-lösning eller RADIUS/TACACS+ med MFA."
    ],
    "tech": [
     [
      "Identitetsleverantör",
      "Microsoft Entra ID, Okta, Ping Identity, Cisco Duo; privacyIDEA och Keycloak (öppen källkod)"
     ],
     [
      "FIDO2-nycklar",
      "YubiKey, Feitian, Token2, Google Titan"
     ],
     [
      "Privilegierad åtkomst (PAM)",
      "CyberArk, Delinea, BeyondTrust, Wallix"
     ]
    ],
    "targets": "100 % av privilegierade konton har MFA; enda undantag är dokumenterade nödkonton med larm.",
    "refs": "CIS 6.5 · ISO/IEC 27001:2022 A.8.2, A.8.5 · CISA: Implementing Phishing-Resistant MFA"
   }
  },
  {
   "ref": "A08",
   "section": "A – Grundläggande cyberhygien",
   "control": "6 – Hantering av åtkomstkontroll",
   "safeguards": "6.3, 6.4",
   "ig": "IG1",
   "topic": "MFA för användare och fjärråtkomst",
   "question": "Krävs MFA för alla användare av internetexponerade applikationer och för all fjärråtkomst till nätverk (VPN, fjärrskrivbord, molnkonsoler)?",
   "evidence": "MFA-policy och omfattning; förteckning över eventuella undantag med kompenserande åtgärder.",
   "critical": true,
   "threat": "T1078.004 Cloud Accounts; T1133 External Remote Services",
   "guidance": {
    "practice": [
     "MFA krävs för alla användare vid åtkomst till e-post, molntjänster, VPN och fjärrskrivbord.",
     "Sms och röstsamtal används endast som reserv. Autentiseringsappar med nummermatchning eller nätfiskeresistenta metoder är förstahandsval.",
     "Skydd mot MFA-trötthet: nummermatchning, visning av plats och app, begränsat antal push-förfrågningar.",
     "Riskbaserad villkorad åtkomst blockerar eller kräver extra verifiering vid misstänkt inloggning (ny plats, omöjlig resa, anonymiseringstjänster).",
     "Fjärrskrivbord (RDP) är aldrig exponerat direkt mot internet."
    ],
    "examples": [
     "Villkorad åtkomst kräver MFA för alla appar, med registrerade och tidsbegränsade undantag.",
     "VPN är kopplad till identitetsleverantören via SAML med MFA, eller ersatt av ZTNA.",
     "Fjärrskrivbord nås endast via gateway med MFA."
    ],
    "tech": [
     [
      "Identitetsleverantör",
      "Microsoft Entra ID, Okta, Google Workspace"
     ],
     [
      "Autentiseringsappar",
      "Microsoft Authenticator, Okta Verify, Cisco Duo"
     ],
     [
      "ZTNA och fjärråtkomst",
      "Zscaler Private Access, Cloudflare Access, Microsoft Entra Private Access, Palo Alto GlobalProtect, Fortinet"
     ]
    ],
    "targets": "100 % av användarna; MFA-undantag följs upp kvartalsvis.",
    "refs": "CIS 6.3–6.4 · ISO/IEC 27001:2022 A.8.5"
   }
  },
  {
   "ref": "A09",
   "section": "A – Grundläggande cyberhygien",
   "control": "6 – Hantering av åtkomstkontroll",
   "safeguards": "6.1, 6.2",
   "ig": "IG1",
   "topic": "Minsta möjliga behörighet",
   "question": "Tilldelas behörigheter enligt principen om minsta möjliga behörighet och utifrån roll, genom en dokumenterad godkännandeprocess, och tas de bort skyndsamt när de inte längre behövs?",
   "evidence": "Policy för behörighetshantering; rollmodell; exempel på beslut om tilldelning och borttagning av behörigheter.",
   "critical": false,
   "threat": "T1078 Valid Accounts – begränsar konsekvensen av ett komprometterat konto",
   "guidance": {
    "practice": [
     "Behörigheter tilldelas via fördefinierade roller (RBAC), efter dokumenterad beställning och godkännande av chef eller informationsägare (CIS 6.1).",
     "Behörigheter tas bort vid rollbyte och avslut (CIS 6.2) och har gärna ett automatiskt slutdatum.",
     "Behörigheter granskas minst årligen, och privilegierad åtkomst minst kvartalsvis.",
     "Känsliga miljöer, t.ex. produktion med kunddata, nås med tidsbegränsad åtkomst (just-in-time) kopplad till ett ärende.",
     "Funktionsåtskillnad: samma person kan inte både beställa, godkänna och genomföra känsliga ändringar."
    ],
    "examples": [
     "Åtkomstpaket per roll som löper ut automatiskt efter 6–12 månader om de inte förnyas.",
     "Kvartalsvis behörighetsgranskning där resursägaren bekräftar varje behörighet.",
     "Tidsbegränsad åtkomst till produktion via ärendesystemet, med loggning."
    ],
    "tech": [
     [
      "Identitetsstyrning",
      "Microsoft Entra ID Governance (åtkomstpaket, granskningar, PIM), SailPoint, Omada, Saviynt; midPoint (öppen källkod)"
     ],
     [
      "Moln",
      "AWS IAM Identity Center och IAM Access Analyzer, Azure RBAC, Google Cloud IAM Recommender"
     ]
    ],
    "targets": "",
    "refs": "CIS 6.1–6.2, 6.8 · ISO/IEC 27001:2022 A.5.15, A.5.18, A.8.3"
   }
  },
  {
   "ref": "A10",
   "section": "A – Grundläggande cyberhygien",
   "control": "5 – Kontohantering",
   "safeguards": "5.4",
   "ig": "IG1",
   "topic": "Separata administratörskonton",
   "question": "Utförs administrativa uppgifter enbart med särskilda administratörskonton, åtskilda från konton som används för e-post, webbsurf och dagligt arbete?",
   "evidence": "Policy för privilegierad åtkomst; eventuellt verktyg för hantering av privilegierad åtkomst (PAM).",
   "critical": false,
   "threat": "T1078 Valid Accounts; T1555 Credentials from Password Stores (Picus 2026 nr 3)",
   "guidance": {
    "practice": [
     "Administratörer har separata administratörskonton utan e-post och utan behörighet att surfa på internet (CIS 5.4).",
     "Administrationen är nivåindelad: konton för domänkontrollanter och identitetstjänster används aldrig på vanliga klienter eller servrar.",
     "Administration sker från särskilda, härdade administrationsdatorer (PAW) eller hoppservrar.",
     "Inga permanenta globala administratörer: rättigheter aktiveras vid behov med godkännande och tidsgräns.",
     "Administratörskonton i molnet är molnbaserade och inte synkroniserade från lokal AD, så att ett intrång i AD inte ger åtkomst till molnet."
    ],
    "examples": [
     "Konton med prefix (t.ex. adm-) utan e-postlicens.",
     "Rättigheter aktiveras i 4–8 timmar med motivering och, för de högsta rollerna, godkännande.",
     "Domänadministratörer är medlemmar i Protected Users och loggar endast in på nivå 0-system."
    ],
    "tech": [
     [
      "Tidsbegränsade rättigheter",
      "Microsoft Entra PIM, CyberArk, Delinea, BeyondTrust, Wallix"
     ],
     [
      "Lokala adminlösenord",
      "Windows LAPS"
     ],
     [
      "Administrationsmodell",
      "Microsofts Enterprise Access Model och vägledning för PAW"
     ]
    ],
    "targets": "",
    "refs": "CIS 5.4, 6.5 · ISO/IEC 27001:2022 A.8.2, A.8.18"
   }
  },
  {
   "ref": "A11",
   "section": "A – Grundläggande cyberhygien",
   "control": "7 – Kontinuerlig sårbarhetshantering",
   "safeguards": "7.1, 7.2 (7.5, 7.6 IG2)",
   "ig": "IG1",
   "topic": "Sårbarhetshantering",
   "question": "Har ni en dokumenterad process för sårbarhetshantering, inklusive regelbunden intern och extern sårbarhetsskanning och riskbaserade tidsgränser för åtgärd?",
   "evidence": "Policy för sårbarhetshantering med tidsgränser för åtgärd; sammanfattning av senaste skanning (antal kritiska och höga sårbarheter).",
   "critical": true,
   "threat": "T1190 Exploit Public-Facing Application; M-Trends 2026: exploits 32 % av initiala intrångsvägar",
   "guidance": {
    "practice": [
     "En dokumenterad process anger roller, skanningsfrekvens, prioriteringsgrunder och åtgärdstider.",
     "Autentiserad sårbarhetsskanning av alla tillgångar sker internt minst kvartalsvis och externt minst månatligen (CIS 7.5–7.6), helst kontinuerligt med agenter.",
     "Prioritering bygger på faktisk risk: känt utnyttjande (CISA KEV), sannolikhet för utnyttjande (EPSS), exponering mot internet och tillgångens kritikalitet, inte enbart CVSS-poäng (se C03).",
     "Omvärldsbevakning: leverantörernas säkerhetsbulletiner, CERT-SE och NCSC bevakas löpande.",
     "Undantag dokumenteras med kompenserande åtgärder, ansvarig och slutdatum."
    ],
    "examples": [
     "Agentbaserad skanning av servrar och klienter kompletteras med veckovis extern skanning.",
     "Sårbarheter skapar automatiskt ärenden med tidsgräns; försenade ärenden eskaleras.",
     "Månatlig rapport till ledningen över öppna kritiska sårbarheter och åtgärdstider.",
     "Anslutning till CERT-SE:s kostnadsfria tjänst ANTS, som varnar för sårbara eller exponerade tjänster. Enligt NCSC:s introduktion till MCFFS 2026:11 ska verksamheter som omfattas av cybersäkerhetslagen som huvudregel ansluta sig."
    ],
    "tech": [
     [
      "Sårbarhetsskanning",
      "Tenable, Qualys VMDR, Rapid7 InsightVM, Microsoft Defender Vulnerability Management; Greenbone OpenVAS (öppen källkod)"
     ],
     [
      "Containrar och kod",
      "Trivy, Grype (öppen källkod), Snyk"
     ],
     [
      "Prioritering",
      "CISA KEV-katalogen, FIRST EPSS, SSVC"
     ],
     [
      "Svenska tjänster",
      "CERT-SE ANTS (kostnadsfri)"
     ]
    ],
    "targets": "Förslag: kritiska sårbarheter inom 14 dagar, höga inom 30 dagar, medelhöga inom 90 dagar; kända utnyttjade snabbare enligt C03.",
    "refs": "CIS 7.1–7.2, 7.5–7.6 · ISO/IEC 27001:2022 A.8.8 · MCFFS 2026:11 kap. 3 (omvärldsbevakning)"
   }
  },
  {
   "ref": "A12",
   "section": "A – Grundläggande cyberhygien",
   "control": "7 – Kontinuerlig sårbarhetshantering",
   "safeguards": "7.3, 7.4",
   "ig": "IG1",
   "topic": "Uppdateringshantering",
   "question": "Installeras säkerhetsuppdateringar för operativsystem och applikationer i rätt tid och konsekvent, med en fastställd maximal tid för kritiska uppdateringar?",
   "evidence": "Policy för uppdateringar med tidsgränser; aktuell statistik över uppdateringsgrad.",
   "critical": true,
   "threat": "T1190 Exploit Public-Facing Application; ENISA ETL 2026: utnyttjande ~60 % av kända intrångsvägar",
   "guidance": {
    "practice": [
     "Säkerhetsuppdateringar för operativsystem och program installeras automatiskt, minst månatligen (CIS 7.3–7.4).",
     "Utrullning sker i ringar (pilotgrupp och sedan bred utrullning) för att kombinera snabbhet med stabilitet.",
     "Tredjepartsprogram (webbläsare, PDF-läsare, Java, verktyg) och firmware i nätverksutrustning, servrar och hypervisorer omfattas, inte bara operativsystemet.",
     "Uppdateringsgraden mäts och enheter som halkar efter åtgärdas.",
     "Programvara och operativsystem utan leverantörssupport avvecklas."
    ],
    "examples": [
     "Uppdateringsringar med pilot dag 0, bred utrullning dag 3–7 och tvingande omstart efter en tidsgräns.",
     "Tredjepartsprogram uppdateras via katalogtjänst; Linux via automatiska uppdateringar eller Ansible.",
     "Veckorapport över enheter som saknar senaste kritiska uppdatering."
    ],
    "tech": [
     [
      "Windows",
      "Windows Autopatch, Microsoft Intune, Configuration Manager (WSUS är markerat som utfasat av Microsoft)"
     ],
     [
      "Tredjepartsprogram",
      "Patch My PC, ManageEngine Patch Manager Plus, Ivanti, Automox, NinjaOne"
     ],
     [
      "Linux och macOS",
      "Ansible, Red Hat Satellite, Canonical Landscape, unattended-upgrades; Jamf för macOS"
     ]
    ],
    "targets": "Förslag: kritiska och höga uppdateringar installerade inom 14 dagar (samma nivå som UK Cyber Essentials); minst 95 % uppdateringsgrad.",
    "refs": "CIS 7.3–7.4 · ISO/IEC 27001:2022 A.8.8, A.8.19 · NCSC (UK) Cyber Essentials"
   }
  },
  {
   "ref": "A13",
   "section": "A – Grundläggande cyberhygien",
   "control": "8 – Hantering av granskningsloggar",
   "safeguards": "8.1, 8.2, 8.3 (8.10 IG2)",
   "ig": "IG1",
   "topic": "Insamling av granskningsloggar",
   "question": "Samlar ni in granskningsloggar från system som används för att leverera tjänsterna (inloggningar, administrativa åtgärder, nätverks- och säkerhetsutrustning) och sparar dem i minst 90 dagar?",
   "evidence": "Loggningsstandard; inställningar för lagringstid; loggplattform eller SIEM som används.",
   "critical": false,
   "threat": "Upptäckt av T1078, T1059; M-Trends 2026: mediantid för oupptäckt intrång 14 dagar",
   "guidance": {
    "practice": [
     "Loggning omfattar inloggningar, behörighetsändringar, administrativa åtgärder, säkerhetsverktyg, brandväggar, DNS och molnplattformar (CIS 8.2, 8.5).",
     "Loggar samlas centralt i en plattform som är skild från de system som loggas, så att en angripare inte kan radera spåren (CIS 8.9).",
     "Alla system tidssynkroniseras mot en gemensam källa (CIS 8.4).",
     "Loggar är sökbara i minst 90 dagar (CIS 8.10) och arkiveras gärna i 12 månader för utredningar. Lagring är skyddad mot ändring.",
     "Molntjänsternas granskningsloggar är aktiverade och exporteras; plattformarnas standardlagringstid räcker sällan.",
     "Personuppgifter i loggar hanteras enligt GDPR: åtkomstbegränsning och definierad lagringstid."
    ],
    "examples": [
     "Agenter skickar händelseloggar från servrar, klienter och nätverksutrustning till en central SIEM.",
     "Granskningsloggar från Microsoft 365, Entra ID, AWS CloudTrail och Azure exporteras automatiskt.",
     "Arkiv i oföränderlig objektlagring (t.ex. Object Lock) med begränsad åtkomst."
    ],
    "tech": [
     [
      "SIEM och loggplattform",
      "Microsoft Sentinel, Splunk, Elastic Security, Google SecOps, IBM QRadar, LogPoint"
     ],
     [
      "Öppen källkod",
      "Wazuh, Graylog, OpenSearch"
     ],
     [
      "Insamling",
      "Fluent Bit, Logstash, Cribl, Windows Event Forwarding"
     ]
    ],
    "targets": "Förslag: 90 dagar sökbart och 12 månader arkiverat.",
    "refs": "CIS 8.1–8.5, 8.9–8.10 · ISO/IEC 27001:2022 A.8.15, A.8.17 · MCFFS 2026:11 kap. 4 (säkerhetsloggning)"
   }
  },
  {
   "ref": "A14",
   "section": "A – Grundläggande cyberhygien",
   "control": "8 – Hantering av granskningsloggar",
   "safeguards": "8.11",
   "ig": "IG2",
   "topic": "Logggranskning och övervakning",
   "question": "Granskas eller övervakas loggarna aktivt (t.ex. larm i SIEM, SOC- eller MDR-tjänst) för att upptäcka misstänkt aktivitet?",
   "evidence": "Rutin för övervakning; SOC/MDR-avtal och bevakningstider; centrala larmscenarier.",
   "critical": false,
   "threat": "Upptäckt av T1114.003 Email Forwarding Rule och T1564.008 Email Hiding Rules (Red Canary 2026 topp 10)",
   "guidance": {
    "practice": [
     "Det finns definierade larmscenarier (use cases) kopplade till de vanligaste angreppsteknikerna, och de ses över regelbundet.",
     "Kritiska larm bevakas dygnet runt, i egen SOC eller via en MDR-tjänst, med dokumenterade eskaleringsvägar och svarstider.",
     "Loggar granskas minst veckovis för att upptäcka avvikelser som inte gett larm (CIS 8.11).",
     "Larmreglerna testas, t.ex. genom att simulera angreppstekniker."
    ],
    "examples": [
     "Exempel på larm: nya inkorgsregler som vidarebefordrar eller raderar e-post; många nekade MFA-förfrågningar; inloggning från nytt land eller omöjlig resa; tilldelning av adminroller; massnedladdning från fillagring; EDR som stängs av; nya medlemmar i AD-administratörsgrupper.",
     "Avtalad svarstid för kritiska larm, t.ex. under en timme dygnet runt, med rätt att isolera enheter."
    ],
    "tech": [
     [
      "Analys och larm",
      "SIEM enligt A13; Sigma-regler (öppen källkod), Microsoft Sentinel Content Hub"
     ],
     [
      "Bevakning (SOC/MDR)",
      "Microsoft Defender Experts, CrowdStrike Falcon Complete, Arctic Wolf samt svenska och nordiska SOC-leverantörer"
     ],
     [
      "Test av detektering",
      "Atomic Red Team, MITRE Caldera (öppen källkod)"
     ]
    ],
    "targets": "Förslag: kritiska larm hanteras inom 1 timme dygnet runt.",
    "refs": "CIS 8.11 · ISO/IEC 27001:2022 A.8.16 · MCFFS 2026:11 kap. 4 (övervakning och logganalys)"
   }
  },
  {
   "ref": "A15",
   "section": "A – Grundläggande cyberhygien",
   "control": "9 – Skydd för e-post och webbläsare",
   "safeguards": "9.5 (IG2), 9.7 (IG3)",
   "ig": "IG2",
   "topic": "Skydd för e-post",
   "question": "Har ni skydd för e-post, till exempel filtrering mot nätfiske och skadlig kod samt SPF, DKIM och DMARC på era e-postdomäner?",
   "evidence": "E-postsäkerhetsprodukt som används; DMARC-policy (p=quarantine eller p=reject).",
   "critical": false,
   "threat": "T1566 Phishing; ENISA ETL 2026: nätfiske ~78 % av fall med social manipulation",
   "guidance": {
    "practice": [
     "SPF avslutas med -all, DKIM signerar med minst 2048-bitars nycklar och DMARC har policyn p=reject (CIS 9.5). Övergången går via p=none och p=quarantine medan rapporterna analyseras.",
     "Domäner som inte skickar e-post skyddas med SPF \"v=spf1 -all\" och DMARC p=reject.",
     "MTA-STS och TLS-RPT säkerställer krypterad överföring mellan e-postservrar.",
     "Avancerat skydd: sandlåda för bilagor, kontroll av länkar vid klick, skydd mot VD-bedrägeri och märkning av externa avsändare.",
     "Farliga filtyper blockeras (t.ex. .iso, .img, .lnk, .js, .hta, .vbs) och makron i Office-filer från internet är avstängda (CIS 9.6).",
     "En rapportknapp för misstänkt e-post är kopplad till SOC."
    ],
    "examples": [
     "DMARC-rapporter samlas i ett analysverktyg och p=reject införs efter att legitima avsändare kartlagts.",
     "E-postsäkerheten testas med internet.nl eller motsvarande."
    ],
    "tech": [
     [
      "E-postskydd",
      "Microsoft Defender for Office 365, Google Workspace, Proofpoint, Mimecast, Hornetsecurity, Trend Micro"
     ],
     [
      "DMARC-analys",
      "dmarcian, Valimail, EasyDMARC; parsedmarc (öppen källkod)"
     ],
     [
      "Test",
      "internet.nl, MXToolbox"
     ]
    ],
    "targets": "",
    "refs": "CIS 9.5–9.7 · ISO/IEC 27001:2022 A.5.14, A.8.7"
   }
  },
  {
   "ref": "A16",
   "section": "A – Grundläggande cyberhygien",
   "control": "9 – Skydd för e-post och webbläsare",
   "safeguards": "9.2",
   "ig": "IG1",
   "topic": "DNS-filtrering",
   "question": "Använder ni DNS-filtrering för att blockera åtkomst till kända skadliga domäner från system som används för att leverera tjänsterna?",
   "evidence": "DNS-filtreringstjänst som används och dess omfattning.",
   "critical": false,
   "threat": "T1071 Application Layer Protocol (Picus 2026 nr 5); T1566.002 Spearphishing Link",
   "guidance": {
    "practice": [
     "Alla enheter använder skyddande DNS, även utanför kontoret, via agent eller DNS-profil.",
     "Kända skadliga domäner, nyregistrerade domäner och kategorier som anonymiseringstjänster blockeras.",
     "Klienter kan inte kringgå skyddet: utgående DNS (port 53 och 853) och okända DNS-över-HTTPS-tjänster blockeras utom mot godkända resolvrar.",
     "DNS-frågor loggas centralt för upptäckt och utredning.",
     "DNS-filtrering kombineras med webbfiltrering (CIS 9.3)."
    ],
    "examples": [
     "Brandväggsregel tillåter DNS endast till interna resolvrar, som vidarebefordrar till en skyddande DNS-tjänst.",
     "DNS-loggar skickas till SIEM och berikas med hotunderrättelser."
    ],
    "tech": [
     [
      "Skyddande DNS",
      "DNS4EU (EU-initiativ, skyddande profil), Quad9, Cloudflare Gateway, Cisco Umbrella, Infoblox Threat Defense, DNSFilter"
     ],
     [
      "Klientskydd",
      "Microsoft Defender for Endpoint (nätverksskydd), Zscaler"
     ],
     [
      "Egen drift",
      "BIND eller Unbound med RPZ-flöden (öppen källkod)"
     ]
    ],
    "targets": "",
    "refs": "CIS 9.2–9.3 · ISO/IEC 27001:2022 A.8.23"
   }
  },
  {
   "ref": "A17",
   "section": "A – Grundläggande cyberhygien",
   "control": "13 – Nätverksövervakning och nätverksskydd",
   "safeguards": "13.1",
   "ig": "IG2",
   "topic": "Nätverksövervakning",
   "question": "Övervakar ni centralt nätverkstrafik och säkerhetshändelser för tecken på intrång (t.ex. ovanliga utgående anslutningar, lateral förflyttning)?",
   "evidence": "Verktyg för nätverksövervakning, IDS eller NDR; process för larm och eskalering.",
   "critical": false,
   "threat": "T1071 Application Layer Protocol; T1041 Exfiltration Over C2 Channel",
   "guidance": {
    "practice": [
     "Nätverket är segmenterat så att trafik mellan zoner passerar kontrollpunkter som kan övervakas.",
     "Flödesdata (NetFlow/IPFIX, flödesloggar i molnet) samlas centralt.",
     "IDS eller NDR finns vid internetgränsen och i kritiska segment.",
     "Larm finns för ovanlig utgående trafik, beaconing mot styrservrar och lateral förflyttning (t.ex. SMB eller RDP mellan klienter).",
     "Molnplattformarnas inbyggda hotdetektering är aktiverad."
    ],
    "examples": [
     "Zeek och Suricata analyserar speglad trafik vid datacentrets gräns.",
     "Flödesloggar från AWS och Azure skickas till SIEM.",
     "Trafik mellan klienter blockeras i värdbrandväggen, vilket begränsar lateral förflyttning."
    ],
    "tech": [
     [
      "NDR",
      "Vectra AI, Darktrace, ExtraHop, Corelight, Cisco Secure Network Analytics"
     ],
     [
      "Öppen källkod",
      "Zeek, Suricata, Security Onion, Arkime"
     ],
     [
      "Moln",
      "AWS GuardDuty och VPC Flow Logs, Azure VNet flow logs (ersätter NSG flow logs), Google Cloud VPC Flow Logs"
     ]
    ],
    "targets": "",
    "refs": "CIS 12.2, 13.1, 13.3, 13.6 · ISO/IEC 27001:2022 A.8.16, A.8.20, A.8.22"
   }
  },
  {
   "ref": "A18",
   "section": "A – Grundläggande cyberhygien",
   "control": "14 – Säkerhetsmedvetenhet och kompetensutbildning",
   "safeguards": "14.1, 14.2",
   "ig": "IG1",
   "topic": "Utbildning i säkerhetsmedvetenhet",
   "question": "Genomgår all personal med åtkomst till våra data eller system utbildning i säkerhetsmedvetenhet minst årligen, inklusive nätfiske och social manipulation?",
   "evidence": "Beskrivning av utbildningsprogrammet; genomförandegrad senaste 12 månaderna; resultat från nätfiskeövningar.",
   "critical": false,
   "threat": "T1566 Phishing; T1204.004 Malicious Copy and Paste / ClickFix (Red Canary 2026 topp 10)",
   "guidance": {
    "practice": [
     "Utbildning sker vid anställning och minst årligen, gärna i korta, återkommande moduler (CIS 14.1–14.2).",
     "Innehållet speglar aktuella angreppsmetoder: nätfiske via e-post, sms, QR-koder och telefon, ClickFix (uppmaningar att kopiera och klistra in kommandon), MFA-trötthet och social manipulation.",
     "Personalen vet hur man rapporterar incidenter och misstänkt e-post (CIS 14.6).",
     "Nätfiskeövningar genomförs regelbundet. Rapporteringsgraden mäts, inte bara klickgraden.",
     "Kulturen bygger på att rapportera snabbt, utan skuldbeläggning."
    ],
    "examples": [
     "Korta månatliga moduler och kvartalsvisa nätfiskeövningar anpassade efter resultat.",
     "Rapportknapp i e-postklienten kopplad till SOC, med återkoppling till den som rapporterade."
    ],
    "tech": [
     [
      "Utbildningsplattformar",
      "Hoxhunt, KnowBe4, Proofpoint Security Awareness, SoSafe, Microsoft Attack Simulation Training"
     ],
     [
      "Kostnadsfritt material",
      "NCSC och CERT-SE, ENISA; Gophish för nätfiskeövningar (öppen källkod)"
     ]
    ],
    "targets": "Förslag: minst 95 % genomförd utbildning; ökande rapporteringsgrad vid övningar.",
    "refs": "CIS 14.1–14.8 · ISO/IEC 27001:2022 A.6.3 · MCFFS 2026:11 kap. 2 (ledningens utbildning)"
   }
  },
  {
   "ref": "A19",
   "section": "A – Grundläggande cyberhygien",
   "control": "14 – Säkerhetsmedvetenhet och kompetensutbildning",
   "safeguards": "14.9",
   "ig": "IG2",
   "topic": "Rollanpassad utbildning",
   "question": "Får personal i privilegierade roller, IT-drift och utveckling ytterligare rollanpassad säkerhetsutbildning?",
   "evidence": "Utbildningsmatris per roll; exempel på genomförda kurser.",
   "critical": false,
   "threat": "T1195 Supply Chain Compromise; T1078 Valid Accounts",
   "guidance": {
    "practice": [
     "En utbildningsmatris anger vilken säkerhetsutbildning varje roll behöver.",
     "Administratörer: säker administration, identitets- och molnsäkerhet, incidenthantering.",
     "Utvecklare: säker kodning (OWASP Top 10, ASVS), hantering av hemligheter och beroenden.",
     "Servicedesk: identitetskontroll och social manipulation (se C02).",
     "Ledning: riskstyrning, beslut under kris och lagkrav. Ledningens utbildning är ett krav enligt cybersäkerhetslagen."
    ],
    "examples": [
     "Årlig kurs i säker kodning och interna övningar (capture the flag) för utvecklare.",
     "Servicedesk övar verifieringsrutinen med simulerade samtal.",
     "Ledningen deltar i en årlig krisövning."
    ],
    "tech": [
     [
      "Teknisk utbildning",
      "SANS, Secure Code Warrior, Microsoft Learn, AWS Skill Builder, Hack The Box, TryHackMe"
     ],
     [
      "Kostnadsfritt",
      "OWASP-material, NCSC:s material"
     ],
     [
      "Certifieringar",
      "CISSP, CCSP, OSCP, GIAC och plattformsspecifika certifieringar"
     ]
    ],
    "targets": "",
    "refs": "CIS 14.9 · ISO/IEC 27001:2022 A.6.3 · MCFFS 2026:11 kap. 2"
   }
  },
  {
   "ref": "A20",
   "section": "A – Grundläggande cyberhygien",
   "control": "17 – Incidenthantering",
   "safeguards": "17.1, 17.2, 17.3 (17.4 IG2)",
   "ig": "IG1",
   "topic": "Incidenthantering och rapportering",
   "question": "Har ni en dokumenterad och testad process för incidenthantering med utsedda roller, och kommer ni att underrätta oss om säkerhetsincidenter som påverkar våra data eller tjänster inom en överenskommen tid?",
   "evidence": "Incidenthanteringsplan (sammanfattning); datum för senaste övning; utlovad tid för underrättelse till kund (timmar).",
   "critical": true,
   "threat": "M-Trends 2026: åtkomst lämnas vidare till en annan hotaktör på i median 22 sekunder",
   "guidance": {
    "practice": [
     "En dokumenterad incidenthanteringsplan anger roller (incidentledare, teknik, kommunikation, juridik), kontaktlistor och eskaleringsvägar (CIS 17.1–17.3).",
     "Det finns handlingsplaner (playbooks) för vanliga scenarier: ransomware, kontokapning, dataläckage och DDoS.",
     "Planen övas minst årligen, och lärdomar dokumenteras och åtgärdas (CIS 17.7–17.8).",
     "En reservkanal för kommunikation finns utanför den ordinarie miljön, eftersom angriparen kan läsa e-post och chatt.",
     "Avtal med extern incidenthanteringsresurs (retainer) finns för allvarliga incidenter, liksom rutiner för att säkra bevis.",
     "Kunden underrättas inom avtalad tid så att kunden hinner uppfylla egna krav: 24 timmar och 72 timmar enligt cybersäkerhetslagen samt 72 timmar till IMY enligt GDPR."
    ],
    "examples": [
     "Handlingsplan för kontokapning: återkalla sessioner, återställ lösenord och MFA, granska inkorgsregler och OAuth-appar, sök efter liknande inloggningar.",
     "Årlig skrivbordsövning (tabletop) tillsammans med kunden.",
     "Reservkanal via separat kommunikationstjänst och utskrivna kontaktlistor."
    ],
    "tech": [
     [
      "Ärendehantering och automatisering",
      "Microsoft Sentinel playbooks, Splunk SOAR, Tines, ServiceNow SecOps; TheHive (öppen källkod)"
     ],
     [
      "Forensik",
      "Velociraptor (öppen källkod), KAPE"
     ],
     [
      "Mallar",
      "NIST SP 800-61 Rev. 3 (2025), NCSC:s vägledning om incidentrapportering"
     ]
    ],
    "targets": "Förslag: kunden underrättas inom 24 timmar efter att en incident som påverkar kundens data eller tjänster upptäckts.",
    "refs": "CIS 17.1–17.9 · ISO/IEC 27001:2022 A.5.24–A.5.28 · NIST SP 800-61 Rev. 3 · cybersäkerhetslagen · GDPR art. 33"
   }
  },
  {
   "ref": "B01",
   "section": "B – Tillägg för IT-tjänster",
   "control": "11 – Dataåterställning",
   "safeguards": "11.1, 11.2, 11.4",
   "ig": "IG1",
   "topic": "Säkerhetskopiering",
   "question": "Tar ni automatiska säkerhetskopior av system och data som används för tjänsterna, med minst en kopia isolerad från produktionsmiljön (offline eller oföränderlig)?",
   "evidence": "Policy för säkerhetskopiering; frekvens; hur den isolerade kopian skyddas.",
   "critical": true,
   "threat": "T1486 Data Encrypted for Impact (Picus 2026 nr 10); T1490 Inhibit System Recovery",
   "guidance": {
    "practice": [
     "Principen 3-2-1-1-0 följs: tre kopior, två lagringstyper, en kopia på annan plats, en kopia offline eller oföränderlig, och noll fel vid verifiering.",
     "Backupmiljön har separat identitet och administration (inte ansluten till den ordinarie domänen) och kräver nätfiskeresistent MFA.",
     "Minst en kopia är oföränderlig (WORM eller Object Lock) med en låst lagringstid som inte ens administratörer kan förkorta.",
     "Säkerhetskopior är krypterade (CIS 11.3).",
     "SaaS-data (t.ex. Microsoft 365, Google Workspace), konfiguration och infrastruktur som kod omfattas, inte bara servrar.",
     "Frekvensen styrs av RPO och är minst veckovis (CIS 11.2)."
    ],
    "examples": [
     "Daglig säkerhetskopiering till härdad backupserver, med kopia till oföränderlig objektlagring i en annan region och 30 dagars låsning.",
     "Backupkonsolen nås endast från administrationsnätet och kräver FIDO2-nyckel.",
     "Microsoft 365 säkerhetskopieras via separat tjänst."
    ],
    "tech": [
     [
      "Säkerhetskopiering",
      "Veeam, Commvault, Rubrik, Cohesity, Acronis; restic, BorgBackup och Bareos (öppen källkod)"
     ],
     [
      "SaaS-backup",
      "Microsoft 365 Backup, Keepit, AvePoint"
     ],
     [
      "Oföränderlig lagring",
      "S3 Object Lock, Azure immutable blob storage, härdade Linux-lagringsservrar"
     ]
    ],
    "targets": "",
    "refs": "CIS 11.1–11.4 · ISO/IEC 27001:2022 A.8.13"
   }
  },
  {
   "ref": "B02",
   "section": "B – Tillägg för IT-tjänster",
   "control": "11 – Dataåterställning",
   "safeguards": "11.5",
   "ig": "IG2",
   "topic": "Test av återställning",
   "question": "Testar ni återställning från säkerhetskopia minst årligen, och uppfyller de testade återställningstiderna överenskommen RTO och RPO för tjänsterna?",
   "evidence": "Datum och resultat för senaste återställningstest; angiven RTO och RPO.",
   "critical": false,
   "threat": "T1486 Data Encrypted for Impact; T1490 Inhibit System Recovery",
   "guidance": {
    "practice": [
     "RTO och RPO är dokumenterade för varje tjänst och avtalade med kunden.",
     "Återställning testas minst kvartalsvis med stickprov (CIS 11.5) och minst årligen i full skala.",
     "Testerna omfattar ett scenario där hela miljön är krypterad, inklusive återuppbyggnad av identitetstjänsten (AD eller Entra ID) och nätverket.",
     "Faktisk återställningstid mäts och jämförs med RTO, och lärdomar dokumenteras."
    ],
    "examples": [
     "Kvartalsvis återställning av slumpvis valda servrar till en isolerad miljö med automatisk funktionskontroll.",
     "Årlig katastrofövning tillsammans med kunden."
    ],
    "tech": [
     [
      "Verifiering",
      "Veeam SureBackup, Rubrik Recovery Plans, Commvault"
     ],
     [
      "Katastrofåterställning",
      "Azure Site Recovery, AWS Elastic Disaster Recovery, Zerto"
     ],
     [
      "AD-återställning",
      "Semperis, Quest Recovery Manager for Active Directory"
     ]
    ],
    "targets": "",
    "refs": "CIS 11.5 · ISO/IEC 27001:2022 A.5.30, A.8.13 · ISO 22301"
   }
  },
  {
   "ref": "B03",
   "section": "B – Tillägg för IT-tjänster",
   "control": "15 – Hantering av tjänsteleverantörer",
   "safeguards": "15.1 (15.2 IG2)",
   "ig": "IG1",
   "topic": "Underleverantörer och underbiträden",
   "question": "Har ni en förteckning över underleverantörer och underbiträden som deltar i leveransen av tjänsterna, och bedömer ni deras säkerhet före och under uppdraget?",
   "evidence": "Förteckning över underbiträden med lokalisering; process för säkerhetsbedömning av leverantörer.",
   "critical": false,
   "threat": "T1199 Trusted Relationship; ENISA ETL 2026: incidenter via tredje part och leveranskedja",
   "guidance": {
    "practice": [
     "Det finns en förteckning över underleverantörer och underbiträden med tjänst, data, land och kritikalitet (CIS 15.1).",
     "Säkerhetskrav förs vidare i avtal: incidentunderrättelse, revisionsrätt, dataplacering, sekretess och avveckling (CIS 15.4).",
     "Underleverantörer bedöms före avtal och därefter regelbundet, efter risk (CIS 15.5).",
     "Certifikat och rapporter granskas kritiskt: omfattningen i ISO 27001-certifikatet och avvikelser i SOC 2 Type II-rapporter.",
     "Kunden informeras i förväg om nya underbiträden (GDPR art. 28.2).",
     "Vid avslut återlämnas eller raderas data säkert (CIS 15.7)."
    ],
    "examples": [
     "Leverantörsregister med årlig omprövning av kritiska underleverantörer.",
     "Standardiserat frågeformulär (t.ex. detta) för kritiska underleverantörer.",
     "Kontinuerlig övervakning av underleverantörers externa exponering."
    ],
    "tech": [
     [
      "Leverantörsriskhantering",
      "OneTrust, ServiceNow VRM, Whistic, Vanta, Drata"
     ],
     [
      "Externa säkerhetsbetyg",
      "SecurityScorecard, BitSight (som komplement, inte som enda underlag)"
     ],
     [
      "Standardformulär",
      "CSA CAIQ och STAR-registret, Shared Assessments SIG"
     ]
    ],
    "targets": "",
    "refs": "CIS 15.1–15.7 · ISO/IEC 27001:2022 A.5.19–A.5.23 · NIS2 art. 21.2 d · GDPR art. 28 · NCSC:s material om leveranskedjor"
   }
  },
  {
   "ref": "B04",
   "section": "B – Tillägg för IT-tjänster",
   "control": "3 – Dataskydd",
   "safeguards": "3.10, 3.11",
   "ig": "IG2",
   "topic": "Kryptering",
   "question": "Krypteras våra data vid överföring och lagring, med aktuella branschstandardalgoritmer och hanterade nycklar?",
   "evidence": "Krypteringsstandarder (t.ex. TLS 1.2+, AES-256); hantering av krypteringsnycklar.",
   "critical": false,
   "threat": "T1530 Data from Cloud Storage; T1040 Network Sniffing",
   "guidance": {
    "practice": [
     "TLS 1.2 är lägsta nivå och TLS 1.3 används där det går. SSL, TLS 1.0/1.1 och svaga chiffer (RC4, 3DES) är avstängda.",
     "Lagrade data är krypterade: hela diskar på klienter och servrar, databaser och lagring (AES-256 eller motsvarande).",
     "Nycklar hanteras i HSM eller molnets nyckeltjänst, med rotation och åtskillnad mellan de som administrerar data och de som administrerar nycklar.",
     "Kundhanterade nycklar (BYOK/HYOK) erbjuds för särskilt känsliga data.",
     "Certifikat förnyas automatiskt och övervakas.",
     "Arbetet med kvantsäker kryptografi är påbörjat: en inventering av var och hur kryptering används (NIST FIPS 203–205 publicerades 2024)."
    ],
    "examples": [
     "Diskkryptering krävs för efterlevnad i MDM; enheter utan kryptering nekas åtkomst.",
     "HTTPS med HSTS; ömsesidig TLS mellan interna tjänster.",
     "Databaser med transparent kryptering och kundhanterade nycklar i nyckeltjänsten."
    ],
    "tech": [
     [
      "Diskkryptering",
      "BitLocker, FileVault, LUKS"
     ],
     [
      "Nyckelhantering",
      "Azure Key Vault och Managed HSM, AWS KMS och CloudHSM, Google Cloud KMS, HashiCorp Vault, Thales"
     ],
     [
      "Certifikat",
      "ACME/Let's Encrypt, DigiCert, Venafi"
     ],
     [
      "Test",
      "Qualys SSL Labs, testssl.sh (öppen källkod)"
     ]
    ],
    "targets": "",
    "refs": "CIS 3.6, 3.10–3.11 · ISO/IEC 27001:2022 A.8.24 · NIST SP 800-52 Rev. 2"
   }
  },
  {
   "ref": "B05",
   "section": "B – Tillägg för IT-tjänster",
   "control": "16 – Applikationssäkerhet",
   "safeguards": "16.1",
   "ig": "IG2",
   "topic": "Säker utveckling",
   "question": "Om programvara utvecklas inom tjänsterna, följer ni en process för säker utveckling (t.ex. kodgranskning, skanning av beroenden, säkerhetstester)? Svara Ej tillämpligt om ingen utveckling ingår.",
   "evidence": "Policy för säker utveckling; verktyg för kod- och beroendeskanning.",
   "critical": false,
   "threat": "T1195.001 Compromise Software Dependencies and Development Tools",
   "guidance": {
    "practice": [
     "Säkerhetskrav och hotmodellering ingår tidigt i utvecklingen av nya funktioner.",
     "All kod granskas av minst en annan person, och skyddade grenar förhindrar ändringar utan granskning.",
     "Automatiska tester i CI/CD: statisk kodanalys (SAST), analys av beroenden (SCA), sökning efter hemligheter, test av körande applikation (DAST) och skanning av infrastruktur som kod.",
     "Utvecklings-, test- och produktionsmiljöer är åtskilda, och produktionsdata används inte i test utan maskering.",
     "Det finns en process för att ta emot sårbarhetsrapporter utifrån (security.txt och en policy för samordnat offentliggörande).",
     "Ramverk: OWASP SAMM för mognad, OWASP ASVS för krav, NIST SSDF (SP 800-218)."
    ],
    "examples": [
     "Ändringar kräver godkänd granskning och godkända säkerhetstester innan de slås ihop.",
     "Automatiska ändringsförslag för sårbara beroenden.",
     "Sökning efter hemligheter innan kod checkas in."
    ],
    "tech": [
     [
      "Statisk analys (SAST)",
      "GitHub CodeQL, Semgrep, SonarQube, Checkmarx"
     ],
     [
      "Beroenden (SCA)",
      "Snyk, Dependabot, Mend; OWASP Dependency-Check och Dependency-Track (öppen källkod)"
     ],
     [
      "Hemligheter",
      "GitHub secret scanning, gitleaks, TruffleHog"
     ],
     [
      "Dynamisk analys och IaC",
      "OWASP ZAP, Burp Suite; Checkov, Trivy"
     ]
    ],
    "targets": "",
    "refs": "CIS 16.1–16.14 · ISO/IEC 27001:2022 A.8.25–A.8.31 · NIST SP 800-218 · OWASP SAMM och ASVS"
   }
  },
  {
   "ref": "B06",
   "section": "B – Tillägg för IT-tjänster",
   "control": "18 – Penetrationstester",
   "safeguards": "18.1, 18.2",
   "ig": "IG2",
   "topic": "Penetrationstester",
   "question": "Genomgår de system som används för att leverera tjänsterna oberoende penetrationstester minst årligen, med uppföljning av att brister åtgärdas?",
   "evidence": "Sammanfattning av senaste penetrationstest eller intyg; status för åtgärder.",
   "critical": false,
   "threat": "T1190 Exploit Public-Facing Application – verifierar faktisk exponering",
   "guidance": {
    "practice": [
     "Oberoende penetrationstester görs minst årligen och efter större förändringar (CIS 18.2, 18.5).",
     "Omfattningen täcker internetexponerade system, applikationer, molnkonfiguration och, där det är relevant, interna nätverk och identitetsinfrastrukturen (AD).",
     "Testarna är kvalificerade, t.ex. från CREST-ackrediterade företag eller med certifieringar som OSCP, OSWE eller GPEN, och följer en erkänd metod (OWASP WSTG, PTES).",
     "Brister åtgärdas och omtestas (CIS 18.3), och kunden får en sammanfattning.",
     "Mogna verksamheter kompletterar med sårbarhetsprogram (bug bounty) eller red team-övningar. Finanssektorn omfattas av hotstyrda tester (TLPT) enligt DORA."
    ],
    "examples": [
     "Årligt externt och internt test, samt applikationstest inför större releaser.",
     "Fynd blir ärenden med tidsgräns enligt sårbarhetsprocessen, och omtest sker inom 90 dagar.",
     "Löpande kontroll av AD-hygien mellan testerna."
    ],
    "tech": [
     [
      "Leverantörer",
      "Oberoende pentestföretag, gärna CREST-ackrediterade"
     ],
     [
      "Verktyg",
      "Burp Suite, Metasploit, BloodHound, PingCastle"
     ],
     [
      "Bug bounty",
      "HackerOne, Intigriti, YesWeHack"
     ]
    ],
    "targets": "",
    "refs": "CIS 18.1–18.5 · ISO/IEC 27001:2022 A.8.29 · DORA art. 26 (TLPT, TIBER-EU)"
   }
  },
  {
   "ref": "C01",
   "section": "C – Hotbaserade tillägg",
   "control": "10 – Skydd mot skadlig kod",
   "safeguards": "10.1, 10.2 (10.7 IG2)",
   "ig": "IG1",
   "topic": "Endpoint detection and response (EDR)",
   "question": "Används EDR eller beteendebaserat skydd mot skadlig kod på alla servrar och användarenheter som används för att leverera tjänsterna, med manipulationsskydd aktiverat och larm som hanteras dygnet runt?",
   "evidence": "EDR-produkt och täckning (% av servrar och klienter); inställning för manipulationsskydd; vem som hanterar larm och när (egen SOC eller MDR, dygnet runt?).",
   "critical": true,
   "threat": "T1055 Process Injection (Picus nr 1), T1059 Command and Scripting Interpreter, T1562 Impair Defenses, T1036 Masquerading, T1547 Autostart, T1047 WMI, T1027 Obfuscation",
   "guidance": {
    "practice": [
     "EDR täcker 100 % av enheterna: Windows, macOS, Linux, servrar och virtuella skrivbord. Enheter utan skydd är där angripare gömmer sig.",
     "Skyddet körs i blockerande läge, inte bara i larmläge.",
     "Manipulationsskydd är aktiverat så att varken angripare eller lokala administratörer kan stänga av eller avinstallera agenten (skydd mot MITRE T1562).",
     "Regler för att minska attackytan är aktiverade, t.ex. att hindra Office-program från att starta andra program, och skydd av inloggningsuppgifter i minnet (Credential Guard, LSA-skydd).",
     "Larm hanteras dygnet runt av personal med befogenhet att isolera enheter.",
     "Enheter som slutat rapportera upptäcks och följs upp."
    ],
    "examples": [
     "EDR rullas ut via MDM. Enheter utan aktiv EDR nekas åtkomst genom villkorad åtkomst.",
     "Regler för minskad attackyta körs två veckor i granskningsläge och sedan i blockerande läge.",
     "MDR-leverantören får enligt avtalad handlingsplan isolera enheter nattetid utan föregående godkännande."
    ],
    "tech": [
     [
      "EDR/XDR",
      "Microsoft Defender for Endpoint, CrowdStrike Falcon, SentinelOne Singularity, Sophos Intercept X, ESET PROTECT, WithSecure, Palo Alto Cortex XDR, Trend Vision One"
     ],
     [
      "Komplement",
      "Wazuh (öppen källkod), Velociraptor för utredning"
     ],
     [
      "Validering",
      "Atomic Red Team; MITRE ATT&CK Evaluations som ett av flera underlag"
     ]
    ],
    "targets": "Förslag: minst 99 % av enheterna har aktiv, uppdaterad agent; kritiska larm hanteras inom avtalad tid dygnet runt.",
    "refs": "CIS 10.1–10.2, 10.7 · ISO/IEC 27001:2022 A.8.7 · MITRE ATT&CK M1040, M1049"
   }
  },
  {
   "ref": "C02",
   "section": "C – Hotbaserade tillägg",
   "control": "6 – Hantering av åtkomstkontroll",
   "safeguards": "6.5 (nätfiskeresistent MFA går utöver CIS grundnivå)",
   "ig": "IG1",
   "topic": "Nätfiskeresistent MFA och verifiering vid återställning",
   "question": "Krävs nätfiskeresistent MFA (t.ex. FIDO2-säkerhetsnycklar eller passkeys) för administrativ åtkomst och fjärråtkomst, och verifierar er servicedesk identiteten på ett tillförlitligt sätt innan lösenord eller MFA återställs?",
   "evidence": "Tillåtna MFA-metoder per kontotyp; servicedeskens rutin för identitetskontroll vid återställning av lösenord och MFA.",
   "critical": false,
   "threat": "T1078.004 Cloud Accounts; T1621 MFA Request Generation; T1566.004 Spearphishing Voice",
   "guidance": {
    "practice": [
     "Administratörer och fjärråtkomst använder nätfiskeresistent MFA: FIDO2-nycklar, enhetsbundna passkeys, Windows Hello for Business eller certifikatbaserad autentisering. Övriga användare följer stegvis.",
     "Svagare metoder är blockerade för konton som har nätfiskeresistent MFA, så att angriparen inte kan välja en svagare metod.",
     "Registrering av nya MFA-metoder kräver en befintlig stark metod eller verifierad identitet.",
     "Servicedesk återställer aldrig lösenord eller MFA enbart efter ett telefonsamtal. Identiteten verifieras med t.ex. svensk e-legitimation, videosamtal med legitimation, återuppringning till registrerat nummer eller chefsgodkännande.",
     "Tillfälliga engångskoder (t.ex. Temporary Access Pass) används i stället för att stänga av MFA, och återställningar för privilegierade konton ger larm."
    ],
    "examples": [
     "Två FIDO2-nycklar per administratör, varav en reserv som förvaras säkert.",
     "Villkorad åtkomst kräver autentiseringsstyrkan nätfiskeresistent MFA för adminroller och fjärråtkomst.",
     "Självbetjäningsportal där användaren legitimerar sig med e-legitimation innan återställning."
    ],
    "tech": [
     [
      "FIDO2 och passkeys",
      "YubiKey, Feitian, Token2, Google Titan; Windows Hello for Business; enhetsbundna passkeys i Microsoft Authenticator"
     ],
     [
      "Identitetsleverantör",
      "Microsoft Entra ID (autentiseringsstyrkor), Okta FastPass, Google Workspace"
     ],
     [
      "Identitetsverifiering",
      "Microsoft Entra Verified ID, svensk e-legitimation (t.ex. BankID, Freja) via identitetsplattform"
     ]
    ],
    "targets": "",
    "refs": "CIS 6.3–6.5 · CISA: Implementing Phishing-Resistant MFA · NIST SP 800-63B · MITRE ATT&CK M1032"
   }
  },
  {
   "ref": "C03",
   "section": "C – Hotbaserade tillägg",
   "control": "7 – Kontinuerlig sårbarhetshantering",
   "safeguards": "7.2, 7.7 (7.7 IG2)",
   "ig": "IG1",
   "topic": "Uppdatering styrd av aktivt utnyttjande",
   "question": "Prioriterar ni åtgärder utifrån känt utnyttjande (t.ex. CISA KEV, EPSS), med fasta tidsgränser för internetexponerade system, och skannar ni regelbundet er externa attackyta efter exponerade tjänster?",
   "evidence": "Tidsgränser för åtgärd av kända utnyttjade sårbarheter i internetexponerade system; metod och frekvens för skanning av extern attackyta.",
   "critical": false,
   "threat": "T1190 Exploit Public-Facing Application; T1133 External Remote Services; ENISA ETL 2026 rekommenderar prioritering enligt KEV/EPSS",
   "guidance": {
    "practice": [
     "Prioriteringsordning: (1) kända utnyttjade sårbarheter (CISA KEV) i internetexponerade system, (2) KEV i interna system, (3) hög sannolikhet för utnyttjande (EPSS) i exponerade system, (4) övriga efter allvarlighetsgrad och kritikalitet. ENISA ETL 2026 rekommenderar prioritering efter observerat utnyttjande i stället för enbart CVSS.",
     "Särskilt fokus på kantutrustning (VPN, brandväggar, filöverföringstjänster, e-postgateways), som ofta utnyttjas.",
     "Den externa attackytan upptäcks kontinuerligt, inklusive bortglömda system och underdomäner.",
     "Administrativa gränssnitt är aldrig exponerade mot internet.",
     "En nödrutin finns för när uppdatering saknas: tillfälliga åtgärder som att stänga av funktionen, lägga till en WAF-regel eller isolera systemet."
    ],
    "examples": [
     "Sårbarhetsdata berikas automatiskt med KEV och EPSS; KEV-fynd i exponerade system larmar jourhavande.",
     "Veckovis extern skanning jämförs med tillgångsregistret för att hitta okända system.",
     "Notifieringar från CERT-SE ANTS hanteras som ärenden med hög prioritet."
    ],
    "tech": [
     [
      "Extern attackyta",
      "Microsoft Defender EASM, Censys, runZero, Tenable Attack Surface Management, Shodan Monitor, CERT-SE ANTS (kostnadsfri)"
     ],
     [
      "Prioritering",
      "CISA KEV, FIRST EPSS, SSVC; stöd finns i Tenable, Qualys, Rapid7 och Defender Vulnerability Management"
     ],
     [
      "Tillfälligt skydd",
      "Cloudflare, Azure WAF, AWS WAF; Coraza och ModSecurity (öppen källkod)"
     ]
    ],
    "targets": "Förslag: KEV i internetexponerade system inom 72 timmar, övriga KEV inom 14 dagar. ENISA ETL 2026 anger 43 dagar som nuvarande mediantid för åtgärd, vilket är för långsamt.",
    "refs": "CIS 7.2, 7.7 · ENISA Threat Landscape 2026 · CISA BOD 22-01 · FIRST EPSS · MITRE ATT&CK M1051, M1016"
   }
  },
  {
   "ref": "C04",
   "section": "C – Hotbaserade tillägg",
   "control": "8 – Hantering av granskningsloggar",
   "safeguards": "8.2, 8.11 (8.11 IG2)",
   "ig": "IG1",
   "topic": "Säkerhet i moln- och Microsoft 365-miljöer",
   "question": "Är granskningsloggar aktiverade och övervakade i de moln- och SaaS-miljöer som används för tjänsterna (t.ex. Microsoft 365, Google Workspace, AWS, Azure), blockeras eller larmar ni på automatisk vidarebefordran av e-post externt och misstänkta inkorgsregler, och är åtkomst till molnlagring begränsad och loggad?",
   "evidence": "Inställningar och lagringstid för granskningsloggar; policy för automatisk vidarebefordran; larm för inkorgsregler och massnedladdning från molnlagring.",
   "critical": false,
   "threat": "T1078.004 Cloud Accounts; T1114.003 Email Forwarding Rule; T1564.008 Email Hiding Rules; T1530 Data from Cloud Storage",
   "guidance": {
    "practice": [
     "Molnmiljöerna följer en erkänd baslinje (CIS Microsoft 365 Foundations Benchmark, CISA SCuBA, CIS AWS/Azure/GCP Foundations) och efterlevnaden mäts kontinuerligt.",
     "Granskningsloggar (Microsoft 365 Unified Audit Log, Entra ID, AWS CloudTrail, Azure Activity Log) är aktiverade och exporteras till SIEM.",
     "Automatisk vidarebefordran av e-post till externa adresser är blockerad, och nya inkorgsregler som vidarebefordrar, raderar eller döljer e-post ger larm (MITRE T1114.003, T1564.008).",
     "Användare kan inte själva godkänna tredjepartsappar (OAuth); det kräver administratörsgodkännande.",
     "Extern delning och anonyma länkar är begränsade. Publik åtkomst till molnlagring är blockerad (t.ex. S3 Block Public Access).",
     "Massnedladdning från fillagring ger larm (MITRE T1530)."
    ],
    "examples": [
     "ScubaGear eller Maester körs veckovis och avvikelser blir ärenden.",
     "Policy för utgående skräppost i Exchange Online sätter automatisk vidarebefordran till av.",
     "Organisationspolicy i AWS förhindrar att CloudTrail stängs av."
    ],
    "tech": [
     [
      "Microsoft 365",
      "Microsoft Secure Score, CISA ScubaGear, Maester (öppen källkod), Microsoft Defender for Cloud Apps, Microsoft Purview"
     ],
     [
      "Molnsäkerhet (CSPM)",
      "Microsoft Defender for Cloud, Wiz, Prisma Cloud, Orca; Prowler och ScoutSuite (öppen källkod)"
     ],
     [
      "AWS",
      "GuardDuty, Security Hub, CloudTrail, IAM Access Analyzer"
     ]
    ],
    "targets": "",
    "refs": "CIS 3.3, 8.2, 8.11 · CIS Microsoft 365 Foundations Benchmark · CISA SCuBA · ISO/IEC 27001:2022 A.5.23 · MITRE ATT&CK M1047"
   }
  },
  {
   "ref": "C05",
   "section": "C – Hotbaserade tillägg",
   "control": "13 – Nätverksövervakning och nätverksskydd",
   "safeguards": "13.1 (IG2), 3.13 (IG3)",
   "ig": "IG2",
   "topic": "Upptäckt av dataexfiltrering",
   "question": "Upptäcker och begränsar ni stora eller ovanliga utgående dataöverföringar från system som innehåller våra data (t.ex. filtrering av utgående trafik, DLP, larm vid uppladdning till ej godkända molntjänster)?",
   "evidence": "Metod för filtrering av utgående trafik; DLP eller larm för exfiltrering; exempel på larmscenarier.",
   "critical": false,
   "threat": "T1041 Exfiltration Over C2 Channel; T1567 Exfiltration Over Web Service; ENISA ETL 2026: exfiltrering i ~73 % av ransomware-fallen",
   "guidance": {
    "practice": [
     "Servrar når inte internet direkt; utgående trafik går via proxy eller brandvägg med tillåtlista (default deny).",
     "Webbproxy eller SSE-tjänst blockerar ej godkända molnlagringstjänster och filöverföringsverktyg.",
     "DLP skyddar klassad information (se A03).",
     "Ovanliga datavolymer per användare och server ger larm, baserat på normalt beteende.",
     "EDR larmar på kända exfiltreringsmönster, t.ex. rclone, eller stora arkiv som skapas och sedan laddas upp.",
     "DNS-tunnling upptäcks via DNS-loggning (se A16). ENISA ETL 2026 visar dataexfiltrering i ungefär 73 % av ransomware-fallen."
    ],
    "examples": [
     "DLP blockerar uppladdning av Konfidentiellt till domäner som inte är godkända.",
     "Brandväggen larmar när en server skickar mer än en fastställd datamängd externt per dygn.",
     "CASB blockerar personliga molnlagringskonton."
    ],
    "tech": [
     [
      "SSE/SWG",
      "Zscaler Internet Access, Netskope, Palo Alto Prisma Access, Cloudflare One"
     ],
     [
      "DLP och CASB",
      "Microsoft Purview DLP, Microsoft Defender for Cloud Apps, Forcepoint, Netskope"
     ],
     [
      "Brandvägg",
      "Palo Alto, Fortinet, Check Point; Squid och Zeek (öppen källkod)"
     ]
    ],
    "targets": "",
    "refs": "CIS 3.13, 13.1 · ISO/IEC 27001:2022 A.8.12, A.8.20 · MITRE ATT&CK M1057, M1037, M1031"
   }
  },
  {
   "ref": "C06",
   "section": "C – Hotbaserade tillägg",
   "control": "13 – Nätverksövervakning och nätverksskydd",
   "safeguards": "Ingen direkt CIS v8.1-skyddsåtgärd",
   "ig": "–",
   "topic": "Motståndskraft mot DDoS",
   "question": "Är de internetexponerade delarna av tjänsterna skyddade mot överbelastningsattacker (DDoS), och finns dokumenterade åtaganden om tillgänglighet vid sådana händelser?",
   "evidence": "DDoS-skyddstjänst och omfattning; tillgänglighetsmål och åtaganden om åtgärder under en attack.",
   "critical": false,
   "threat": "T1498 Network Denial of Service; ENISA ETL 2026: DDoS ~51 % av registrerad aktivitet",
   "guidance": {
    "practice": [
     "Skyddet finns i flera lager. Volymangrepp hanteras uppströms, hos operatören eller i en molnbaserad tvättjänst, eftersom egen brandvägg inte räcker.",
     "Applikationslagret skyddas med CDN/WAF, hastighetsbegränsning och botskydd.",
     "DNS drivs hos en anycast-leverantör med hög kapacitet, gärna med två leverantörer.",
     "Arkitekturen tål belastning: autoskalning, cachning och åtskillnad mellan kritiska funktioner (t.ex. inloggning och API) och publika webbsidor.",
     "En avtalad handlingsplan finns med kontaktvägar till operatör och leverantör, beslutsmandat och kundkommunikation.",
     "Tillgänglighetsåtaganden och mätetal finns i SLA. ENISA ETL 2026 visar att DDoS svarade för ungefär 51 % av den registrerade aktiviteten, mest från hacktivister, och att offentlig förvaltning var mest drabbad."
    ],
    "examples": [
     "Webbplatsen ligger bakom CDN/WAF, och ursprungsservern nås endast från CDN:ets adresser.",
     "Operatörens DDoS-tjänst med automatisk omdirigering vid angrepp.",
     "Hastighetsbegränsning på API och inloggning; årlig övning med operatören."
    ],
    "tech": [
     [
      "CDN/WAF och DDoS-skydd",
      "Cloudflare, Akamai, Imperva, Azure DDoS Protection och Front Door, AWS Shield Advanced och CloudFront, Google Cloud Armor"
     ],
     [
      "I egen miljö",
      "Netscout Arbor, operatörernas DDoS-tvättjänster"
     ],
     [
      "DNS",
      "Anycast-DNS från t.ex. Cloudflare, NS1 eller Netnod"
     ]
    ],
    "targets": "",
    "refs": "Ingen direkt CIS v8.1-skyddsåtgärd · ISO/IEC 27001:2022 A.8.14, A.8.20 · ENISA Threat Landscape 2026 · MITRE ATT&CK M1037"
   }
  },
  {
   "ref": "C07",
   "section": "C – Hotbaserade tillägg",
   "control": "16 – Applikationssäkerhet",
   "safeguards": "16.4, 16.5 (IG2)",
   "ig": "IG2",
   "topic": "Leveranskedja för programvara",
   "question": "Om programvara utvecklas eller driftsätts inom tjänsterna, har ni en förteckning (t.ex. SBOM) över tredjepartskomponenter och kontrollerar ni deras integritet och ursprung före användning? Svara Ej tillämpligt om det inte är aktuellt.",
   "evidence": "Arbetssätt för SBOM; skanning av beroenden och integritetskontroller (t.ex. signerade paket, låsta versioner, privata paketregister).",
   "critical": false,
   "threat": "T1195.001 Compromise Software Dependencies and Development Tools; ENISA ETL 2026: manipulerade npm-paket och bibliotek",
   "guidance": {
    "practice": [
     "En SBOM i standardformat (CycloneDX eller SPDX) tas fram för varje release och lagras så att nya sårbarheter snabbt kan matchas mot komponenterna.",
     "Beroenden hanteras säkert: låsta versioner, privat paketregister eller proxy med godkända paket, karenstid för nya paketversioner, och skydd mot typosquatting och dependency confusion.",
     "Integritet kontrolleras: signaturer och kontrollsummor verifieras, och egna artefakter signeras.",
     "Byggmiljön är härdad, isolerad och kortlivad med begränsad åtkomst. SLSA-ramverket ger mognadsnivåer.",
     "Hemligheter i CI/CD skyddas och roteras.",
     "CRA: tillverkare av produkter med digitala element ska rapportera aktivt utnyttjade sårbarheter sedan 11 september 2026. Övriga krav, bland annat SBOM, gäller från 11 december 2027."
    ],
    "examples": [
     "Byggflödet genererar CycloneDX-SBOM som laddas upp till Dependency-Track, som larmar vid nya CVE:er.",
     "npm- och pip-paket hämtas via intern proxy.",
     "Containeravbilder signeras med cosign och signaturen verifieras vid driftsättning."
    ],
    "tech": [
     [
      "SBOM",
      "Syft, CycloneDX-verktyg, Microsoft SBOM Tool"
     ],
     [
      "Analys",
      "OWASP Dependency-Track (öppen källkod), Anchore, Snyk, Mend"
     ],
     [
      "Paketregister",
      "JFrog Artifactory, Sonatype Nexus, GitHub Packages"
     ],
     [
      "Signering och ramverk",
      "Sigstore/cosign, Notary; SLSA, OpenSSF Scorecard"
     ]
    ],
    "targets": "",
    "refs": "CIS 16.4–16.5 · NIST SP 800-218 · Cyberresiliensförordningen (EU) 2024/2847 · SLSA"
   }
  },
  {
   "ref": "D01",
   "section": "D – SOC- och MDR-tjänster",
   "control": "15 – Hantering av tjänsteleverantörer",
   "safeguards": "15.4 · SOC-CMM Tjänster",
   "ig": "–",
   "topic": "Tjänstemodell och omfattning",
   "question": "Vilken tjänstemodell erbjuds (MDR, fullständig SOC, co-managed eller enbart övervakning), och vad ingår i grundtjänsten respektive som tillval (t.ex. respons, forensik, threat hunting, sårbarhetshantering)?",
   "evidence": "Tjänstebeskrivning; lista över vad som ingår och vad som kostar extra.",
   "critical": false,
   "threat": "Oklar omfattning leder till luckor vid incident – SOC-CMM 2026: tjänstedomänen har lägst mognad (snitt 2,2)",
   "guidance": {
    "practice": [
     "Tjänstebeskrivningen anger tydligt vad som ingår: vilka källor som övervakas, vilka åtgärder leverantören vidtar och vad som kräver tillval.",
     "MDR innebär normalt att leverantören både upptäcker och agerar; ren övervakning innebär att kunden själv måste agera på larm.",
     "Gränsen mot kundens egen IT-drift och andra leverantörer är beskriven, så att ingen del faller mellan stolarna."
    ],
    "examples": [
     "Tjänstekatalog med grundnivå och tillval (t.ex. forensik, threat hunting, sårbarhetshantering) och pris per tillval.",
     "Bilaga till avtalet som listar övervakade system och källor."
    ],
    "tech": [
     [
      "Tjänstemodeller",
      "MDR, fullständig SOC (SOC as a Service), co-managed SIEM/SOC, MSSP-övervakning"
     ],
     [
      "Exempel på leverantörstyper",
      "Globala MDR-leverantörer, nordiska och svenska SOC-leverantörer, plattformsleverantörers egna tjänster (t.ex. Microsoft Defender Experts, CrowdStrike Falcon Complete)"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (domänen Tjänster) · MITRE 11 Strategies, strategi 1–2 · CIS 15.4"
   }
  },
  {
   "ref": "D02",
   "section": "D – SOC- och MDR-tjänster",
   "control": "15 – Hantering av tjänsteleverantörer",
   "safeguards": "15.4 · SOC-CMM Verksamhet",
   "ig": "–",
   "topic": "Ansvarsfördelning och styrning",
   "question": "Finns en dokumenterad ansvarsfördelning (RACI) mellan er och kunden för detektering, beslut om åtgärder och kommunikation, och hur sker styrning och rapportering till kundens ledning?",
   "evidence": "RACI-matris; mall för månadsrapport och styrmöten.",
   "critical": false,
   "threat": "SOC-CMM 2026: effektiv styrning är det svåraste förbättringsområdet (39 %)",
   "guidance": {
    "practice": [
     "En RACI-matris anger vem som upptäcker, beslutar, agerar och kommunicerar vid varje typ av händelse.",
     "Regelbundna driftmöten (t.ex. månadsvis) och styrmöten (t.ex. kvartalsvis) med kundens säkerhetsansvarige.",
     "Rapporter till ledningen är begripliga för icke-tekniker och visar risk, trender och förbättringar."
    ],
    "examples": [
     "Gemensam ärendekö eller portal där kunden ser alla ärenden och deras status.",
     "Kvartalsvis genomgång av täckning, nyckeltal och förbättringsplan."
    ],
    "tech": [
     [
      "Ärendehantering",
      "ServiceNow SecOps, Jira Service Management, leverantörens kundportal"
     ],
     [
      "Styrning",
      "SOC-CMM:s domän Verksamhet som checklista"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (domänen Verksamhet) · MITRE 11 Strategies, strategi 1 · ISO/IEC 27001:2022 A.5.19–A.5.22"
   }
  },
  {
   "ref": "D03",
   "section": "D – SOC- och MDR-tjänster",
   "control": "15 – Hantering av tjänsteleverantörer",
   "safeguards": "15.7",
   "ig": "IG2",
   "topic": "Exit och portabilitet",
   "question": "Lämnas detektionsregler, larmhistorik, ärenden och loggar ut till kunden i öppet, maskinläsbart format när avtalet upphör, och inom vilken tid?",
   "evidence": "Exitplan; format för utlämnande (t.ex. Sigma, JSON, CSV); utlovad tid.",
   "critical": true,
   "threat": "Inlåsning – regler och historik behövs för att byta leverantör utan att tappa förmåga",
   "guidance": {
    "practice": [
     "Regler, larmhistorik, ärenden och loggar lämnas ut i öppna format när avtalet upphör.",
     "Regler som tagits fram för kunden tillhör kunden eller får användas av kunden fritt efter avtalets slut.",
     "Exitplanen anger tider, format och leverantörens stöd vid övergång till ny leverantör."
    ],
    "examples": [
     "Regler exporteras som Sigma eller i plattformens exportformat; ärenden och larm som JSON eller CSV.",
     "Om SIEM-miljön ligger i kundens egen molntenant behåller kunden data och regler automatiskt."
    ],
    "tech": [
     [
      "Öppna format",
      "Sigma (regler), STIX/TAXII (hotinformation), JSON/CSV (ärenden och larm)"
     ],
     [
      "Arkitektur",
      "SIEM i kundens egen tenant (t.ex. Microsoft Sentinel, Google SecOps) med leverantörsåtkomst"
     ]
    ],
    "targets": "Förslag: allt material överlämnat inom 30 dagar efter avtalets slut, utan extra kostnad.",
    "refs": "CIS 15.7 · ISO/IEC 27001:2022 A.5.20, A.5.23"
   }
  },
  {
   "ref": "D04",
   "section": "D – SOC- och MDR-tjänster",
   "control": "17 – Incidenthantering",
   "safeguards": "8.11, 17.2 · SOC-CMM Människor",
   "ig": "IG2",
   "topic": "Bevakning dygnet runt",
   "question": "Bevakas och hanteras larm dygnet runt, alla dagar, av analytiker som kan agera? Anlitas underleverantörer för delar av dygnet, och i så fall vilka och var?",
   "evidence": "Bemanningsmodell per tid på dygnet; eventuella underleverantörer.",
   "critical": true,
   "threat": "M-Trends 2026: åtkomst lämnas vidare till nästa hotaktör på i median 22 sekunder",
   "guidance": {
    "practice": [
     "Larm bevakas och hanteras dygnet runt, alla dagar, av analytiker som har mandat att agera enligt avtalade handlingsplaner.",
     "\"Dygnet runt\" betyder bemannad bevakning, inte bara en jourtelefon eller automatisk e-post.",
     "Om skift läggs ut på underleverantör eller i andra tidszoner (follow the sun) är det redovisat och godkänt av kunden."
    ],
    "examples": [
     "Tre skift med minst två analytiker per skift samt jourhavande incidentledare.",
     "Larm som inte kvitterats inom tidsgränsen eskaleras automatiskt."
    ],
    "tech": [
     [
      "Bevakning och eskalering",
      "SOAR med eskaleringsregler; PagerDuty, Opsgenie eller motsvarande för jour"
     ]
    ],
    "targets": "Förslag: bemannad bevakning 24/7/365 som minimikrav.",
    "refs": "MITRE 11 Strategies, strategi 3 · CIS 8.11, 17.2"
   }
  },
  {
   "ref": "D05",
   "section": "D – SOC- och MDR-tjänster",
   "control": "15 – Hantering av tjänsteleverantörer",
   "safeguards": "15.4",
   "ig": "–",
   "topic": "Analytikernas placering och språk",
   "question": "I vilka länder arbetar de analytiker och den personal som har åtkomst till kundens miljö och data, och kan de kommunicera på svenska vid incidenter?",
   "evidence": "Lista över SOC-platser och länder; språk per skift.",
   "critical": false,
   "threat": "Dataskydd och tillgång till personal som förstår svenska förhållanden vid kris",
   "guidance": {
    "practice": [
     "Leverantören redovisar i vilka länder personal med åtkomst till kundens miljö och data arbetar.",
     "Vid allvarliga incidenter kan kunden kommunicera på svenska med incidentledning och analytiker.",
     "Åtkomst från tredje land är bedömd utifrån GDPR och eventuella krav på säkerhetsskydd."
    ],
    "examples": [
     "Svensktalande incidentledare i beredskap dygnet runt, även om första triage sker på engelska.",
     "Personal i tredje land har bara åtkomst till pseudonymiserad data eller ingen åtkomst alls."
    ],
    "tech": [
     [
      "Begränsning av åtkomst",
      "Villkorad åtkomst per land, pseudonymisering av loggar, rollbaserad åtkomst i SIEM"
     ]
    ],
    "targets": "",
    "refs": "GDPR kap. V · säkerhetsskyddslagen (2018:585) · CIS 15.4"
   }
  },
  {
   "ref": "D06",
   "section": "D – SOC- och MDR-tjänster",
   "control": "15 – Hantering av tjänsteleverantörer",
   "safeguards": "15.4",
   "ig": "–",
   "topic": "Säkerhetsprövning av personal",
   "question": "Genomförs bakgrundskontroll av personal med åtkomst till kundmiljöer, och kan ni teckna säkerhetsskyddsavtal och använda säkerhetsprövad personal om verksamheten kräver det?",
   "evidence": "Rutin för bakgrundskontroll; erfarenhet av säkerhetsskyddsavtal.",
   "critical": false,
   "threat": "T1078 Valid Accounts via insider eller komprometterad personal hos leverantören",
   "guidance": {
    "practice": [
     "Bakgrundskontroll vid anställning för all personal med åtkomst till kundmiljöer, i den mån lagen tillåter.",
     "Leverantören kan teckna säkerhetsskyddsavtal och använda säkerhetsprövad personal när kunden bedriver säkerhetskänslig verksamhet.",
     "Behörigheter tas bort samma dag som personal slutar."
    ],
    "examples": [
     "Kontroll av referenser, utbildning och, där det är tillåtet, belastningsregister.",
     "Särskild grupp med säkerhetsprövad personal för kunder med krav på säkerhetsskydd."
    ],
    "tech": [
     [
      "Underlag",
      "Säkerhetspolisens vägledningar om säkerhetsskyddad upphandling och säkerhetsprövning"
     ]
    ],
    "targets": "",
    "refs": "Säkerhetsskyddslagen (2018:585) · ISO/IEC 27001:2022 A.6.1, A.6.5"
   }
  },
  {
   "ref": "D07",
   "section": "D – SOC- och MDR-tjänster",
   "control": "14 – Säkerhetsmedvetenhet och kompetensutbildning",
   "safeguards": "14.9 · SOC-CMM Människor",
   "ig": "IG2",
   "topic": "Roller, bemanning och kompetens",
   "question": "Hur är SOC:en bemannad (nivå 1–3, detection engineering, hotunderrättelser, incidentledning), hur många analytiker hanterar kundens ärenden, och hur hanteras beroendet av nyckelpersoner?",
   "evidence": "Organisationsbild; antal analytiker per roll; kompetensplan och certifieringar.",
   "critical": false,
   "threat": "SOC-CMM 2026: roller, utbildning och beroende av enskilda personer är svaga områden",
   "guidance": {
    "practice": [
     "Tydliga roller: nivå 1 (triage), nivå 2–3 (utredning och respons), detection engineering, hotunderrättelser och incidentledning.",
     "Tillräcklig bemanning för kundens storlek, med namngivna kontaktpersoner och ersättare.",
     "Kompetensplan med regelbunden utbildning och övning; kunskap dokumenteras så att den inte sitter hos enskilda."
    ],
    "examples": [
     "Namngiven teknisk ansvarig och ersättare per kund.",
     "Kunskapsbas med kundspecifika anteckningar om miljö, kritiska system och kontaktvägar."
    ],
    "tech": [
     [
      "Certifieringar",
      "GIAC (GCIH, GCFA, GCTI, GCDA), CompTIA CySA+, plattformscertifieringar (t.ex. Microsoft SC-200)"
     ],
     [
      "Kunskapsbas",
      "Confluence, wiki eller leverantörens kundportal"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (domänen Människor) · MITRE 11 Strategies, strategi 4 · CIS 14.9"
   }
  },
  {
   "ref": "D08",
   "section": "D – SOC- och MDR-tjänster",
   "control": "8 – Hantering av granskningsloggar",
   "safeguards": "8.2, 8.5, 8.12",
   "ig": "IG2",
   "topic": "Loggkällor som ingår",
   "question": "Vilka loggkällor ingår som standard (t.ex. EDR, Entra ID, Microsoft 365, molnplattformar, brandvägg, DNS, proxy, VPN, OT), och hur lång tid tar det att ansluta en ny källa?",
   "evidence": "Lista över stödda källor; anslutningstid; kostnad för nya källor.",
   "critical": false,
   "threat": "T1078.004 Cloud Accounts, T1114.003 Email Forwarding Rule – kräver identitets- och molnloggar",
   "guidance": {
    "practice": [
     "Identitet, e-post och molnplattformar ingår som standard; där sker många av dagens angrepp.",
     "EDR från alla servrar och klienter, samt DNS, proxy eller SSE, VPN och brandvägg.",
     "OT-miljöer, SaaS-tjänster och egenutvecklade system kan anslutas med dokumenterad metod och tid."
    ],
    "examples": [
     "Standardpaket: EDR, Entra ID, Microsoft 365, Azure/AWS, brandvägg, DNS; tillval för OT och egna applikationer.",
     "Ny källa ansluts inom 10 arbetsdagar med standardregler aktiverade."
    ],
    "tech": [
     [
      "SIEM",
      "Microsoft Sentinel, Splunk, Elastic Security, Google SecOps, LogPoint, IBM QRadar; Wazuh (öppen källkod)"
     ],
     [
      "Insamling",
      "Microsoft Defender XDR, Cribl, Fluent Bit, Logstash, Windows Event Forwarding"
     ],
     [
      "OT",
      "Nozomi Networks, Claroty, Microsoft Defender for IoT"
     ]
    ],
    "targets": "",
    "refs": "CIS 8.2, 8.5, 8.12 · MCFFS 2026:11 kap. 4 (säkerhetsloggning)"
   }
  },
  {
   "ref": "D09",
   "section": "D – SOC- och MDR-tjänster",
   "control": "8 – Hantering av granskningsloggar",
   "safeguards": "8.2, 8.9",
   "ig": "IG2",
   "topic": "Hälsoövervakning av loggflöden",
   "question": "Övervakas loggflödenas hälsa, så att en källa som slutar skicka data eller skickar onormalt lite ger larm och åtgärdas inom avtalad tid?",
   "evidence": "Beskrivning av övervakningen; larmgränser; exempel på rapport.",
   "critical": true,
   "threat": "T1562.002/.008 Disable Windows Event Logging / Disable Cloud Logs (Impair Defenses, Picus 2026 topp 10)",
   "guidance": {
    "practice": [
     "Varje loggkälla har en förväntad volym; avvikelser och tysta källor ger larm automatiskt.",
     "Att en källa slutar skicka data behandlas som en möjlig säkerhetshändelse, eftersom angripare ofta stänger av loggning (MITRE T1562).",
     "Kunden får löpande rapport om loggkällornas tillgänglighet."
    ],
    "examples": [
     "Larm om en källa inte rapporterat på 1 timme (kritiska källor) respektive 24 timmar (övriga).",
     "Månadsrapport med tillgänglighet per källa."
    ],
    "tech": [
     [
      "Hälsoövervakning",
      "Inbyggda funktioner i SIEM (t.ex. Sentinel Data Collection Health, Splunk Monitoring Console), Cribl, egna regler"
     ]
    ],
    "targets": "Förslag: tyst kritisk källa ger larm inom 1 timme; tillgänglighet minst 99 % per månad.",
    "refs": "CIS 8.2, 8.9 · MITRE ATT&CK T1562.002, T1562.008 · MCFFS 2026:11 kap. 4"
   }
  },
  {
   "ref": "D10",
   "section": "D – SOC- och MDR-tjänster",
   "control": "8 – Hantering av granskningsloggar",
   "safeguards": "8.10",
   "ig": "IG2",
   "topic": "Lagringstid och ägarskap",
   "question": "Hur länge är loggar sökbara respektive arkiverade, vem äger loggarna och analysresultaten, och hur hanteras personuppgifter i loggarna enligt GDPR?",
   "evidence": "Lagringstider; personuppgiftsbiträdesavtal; rutin för radering.",
   "critical": false,
   "threat": "M-Trends 2026: mediantid för oupptäckt intrång 14 dagar – utredning kräver historik",
   "guidance": {
    "practice": [
     "Loggar är sökbara minst 90 dagar och arkiverade minst 12 månader, eller enligt kundens krav.",
     "Kunden äger sina loggar och analysresultat; leverantören behandlar dem som personuppgiftsbiträde.",
     "Personuppgiftsbiträdesavtal finns, och loggar raderas enligt avtal."
    ],
    "examples": [
     "Varm lagring i 90 dagar i SIEM och kall lagring i 12 månader i oföränderlig objektlagring.",
     "Loggar ligger i kundens egen molntenant, vilket förenklar ägarskap och exit."
    ],
    "tech": [
     [
      "Lagring",
      "SIEM-plattformens arkivfunktion, Azure Data Explorer, S3/Blob med Object Lock"
     ]
    ],
    "targets": "Förslag: 90 dagar sökbart och 12 månader arkiverat.",
    "refs": "CIS 8.10 · GDPR art. 5, 28 · MCFFS 2026:11 kap. 4"
   }
  },
  {
   "ref": "D11",
   "section": "D – SOC- och MDR-tjänster",
   "control": "3 – Dataskydd",
   "safeguards": "3.7 · GDPR kap. V",
   "ig": "IG2",
   "topic": "Lagringsplats och tredje land",
   "question": "Var lagras och behandlas kundens loggar och larm (inklusive säkerhetskopior och supportåtkomst)? Sker allt inom EU/EES, och hur hanteras risken för utlämnande till myndigheter i tredje land?",
   "evidence": "Datacenter och regioner; lista över underbiträden; överföringsanalys (TIA).",
   "critical": true,
   "threat": "GDPR kap. V och utlämnande till tredje land – loggar innehåller stora mängder personuppgifter",
   "guidance": {
    "practice": [
     "Loggar, larm, säkerhetskopior och supportåtkomst finns inom EU/EES, eller så är överföringen till tredje land bedömd och laglig.",
     "Risken för utlämnande till myndigheter i tredje land (t.ex. via amerikanska moderbolag) är bedömd i en överföringsanalys.",
     "Kunden informeras i förväg om nya underbiträden och nya lagringsplatser."
    ],
    "examples": [
     "SIEM i EU-region, med EU-baserad support och nyckelhantering under kundens kontroll.",
     "Överföringsanalys (TIA) och förteckning över underbiträden bifogas anbudet."
    ],
    "tech": [
     [
      "EU-lagring",
      "EU Data Boundary (Microsoft), EU-regioner hos AWS och Google Cloud, europeiska SIEM- och SOC-leverantörer"
     ],
     [
      "Kundkontroll",
      "Kundhanterade nycklar (BYOK/HYOK), pseudonymisering"
     ]
    ],
    "targets": "",
    "refs": "GDPR kap. V · EDPB rekommendationer 01/2020 · CIS 3.7"
   }
  },
  {
   "ref": "D12",
   "section": "D – SOC- och MDR-tjänster",
   "control": "13 – Nätverksövervakning och nätverksskydd",
   "safeguards": "13.1 · SOC-CMM Teknik",
   "ig": "IG2",
   "topic": "Täckning mot MITRE ATT&CK",
   "question": "Redovisa er detektionstäckning mot MITRE ATT&CK per taktik och plattform för en miljö som motsvarar kundens, och hur täckningen mäts och hålls aktuell.",
   "evidence": "Täckningsmatris (t.ex. ATT&CK Navigator-lager); metod för mätning.",
   "critical": false,
   "threat": "SOC-CMM 2026: rapporterad ATT&CK-täckning i snitt 60 % – kan granskas mot dashboarden Detektionstäckning",
   "guidance": {
    "practice": [
     "Täckningen redovisas per ATT&CK-taktik och plattform, inte som ett enda procenttal.",
     "Det framgår vilka datakällor varje regel kräver, så att kunden ser vilken täckning som faktiskt gäller i den egna miljön.",
     "Täckningen hålls aktuell och kan granskas, t.ex. mot publika regelsamlingar som i dashboarden Detektionstäckning på AOF-Tracker."
    ],
    "examples": [
     "ATT&CK Navigator-lager som visar regler per teknik, uppdaterat kvartalsvis.",
     "Jämförelse mellan leverantörens täckning och publika regelkällor för samma SIEM."
    ],
    "tech": [
     [
      "Visualisering",
      "MITRE ATT&CK Navigator, DeTT&CT (öppen källkod)"
     ],
     [
      "Granskning",
      "Dashboarden Detektionstäckning på AOF-Tracker, publika regelsamlingar (Sigma, Elastic, Splunk)"
     ]
    ],
    "targets": "",
    "refs": "MITRE ATT&CK · MITRE 11 Strategies, strategi 7 · SOC-CMM (domänen Teknik)"
   }
  },
  {
   "ref": "D13",
   "section": "D – SOC- och MDR-tjänster",
   "control": "13 – Nätverksövervakning och nätverksskydd",
   "safeguards": "13.1",
   "ig": "IG2",
   "topic": "Prioriterade angreppstekniker",
   "question": "Hur upptäcks de vanligaste angreppsteknikerna: kapade molnkonton (T1078.004), skript (T1059), inkorgsregler (T1114.003, T1564.008), ClickFix (T1204.004), processinjektion (T1055) och att skyddet stängs av (T1562)?",
   "evidence": "Regel- eller användningsfall per teknik; datakällor som krävs.",
   "critical": false,
   "threat": "Red Canary 2026 och Picus 2026: de vanligaste teknikerna",
   "guidance": {
    "practice": [
     "Det finns regler eller användningsfall för de tekniker som oftast ses i verkliga incidenter.",
     "Kapade molnkonton upptäcks med riskbaserad inloggningsanalys, omöjliga resor och misstänkt användning av token.",
     "Inkorgsregler som vidarebefordrar, raderar eller döljer e-post, ClickFix-mönster (PowerShell eller mshta som startas från webbläsare) och avstängt skydd ger larm med hög prioritet."
    ],
    "examples": [
     "Larm när en ny inkorgsregel skickar e-post externt eller flyttar e-post till arkiv eller RSS-mappar.",
     "Larm när EDR, loggning eller Defender-skydd stängs av eller avinstalleras."
    ],
    "tech": [
     [
      "Regelkällor",
      "Sigma, Microsoft Sentinel Content Hub, Elastic detection rules, Splunk Security Content, Red Canary-rapportens rekommendationer"
     ]
    ],
    "targets": "",
    "refs": "Red Canary Threat Detection Report 2026 · Picus Red Report 2026 · MITRE ATT&CK"
   }
  },
  {
   "ref": "D14",
   "section": "D – SOC- och MDR-tjänster",
   "control": "13 – Nätverksövervakning och nätverksskydd",
   "safeguards": "13.1",
   "ig": "IG3",
   "topic": "AI-drivna och agentiska angrepp",
   "question": "Hur upptäcker och hanterar ni snabba, automatiserade angreppskedjor och verktyg från agentiska offensiva ramverk (t.ex. ARTEX, PentAGI, HexStrike)?",
   "evidence": "Exempel på regler, beteendetrösklar och svarstider för automatiserade angrepp.",
   "critical": false,
   "threat": "AOF-Tracker: agentiska offensiva ramverk (ARTEX m.fl.) automatiserar hela angreppskedjor",
   "guidance": {
    "practice": [
     "Detektering bygger på beteenden och tidsmönster, inte bara på signaturer, eftersom agentiska ramverk varierar verktyg och kod.",
     "Trösklar för onormalt snabba kedjor: rekognosering, exploatering och lateral förflyttning inom minuter.",
     "Leverantören följer utvecklingen av agentiska offensiva ramverk och omsätter den i regler."
    ],
    "examples": [
     "Korrelationsregel för många olika tekniker från samma källa inom kort tid.",
     "Bevakning av publicerade indikatorer och regler för ramverk som ARTEX, PentAGI och HexStrike, t.ex. via AOF-Tracker."
    ],
    "tech": [
     [
      "Underlag",
      "AOF-Tracker (dagliga utgåvor med regler, trösklar och indikatorer), ThreatDefence agentic-attack-detections"
     ],
     [
      "Teknik",
      "UEBA, korrelationsregler i SIEM, EDR med beteendeanalys"
     ]
    ],
    "targets": "",
    "refs": "AOF-Tracker · M-Trends 2026 · MITRE ATT&CK"
   }
  },
  {
   "ref": "D15",
   "section": "D – SOC- och MDR-tjänster",
   "control": "8 – Hantering av granskningsloggar",
   "safeguards": "8.11 · SOC-CMM Process",
   "ig": "IG2",
   "topic": "Detection engineering",
   "question": "Hanteras detektionsregler som kod, med versionshantering, kodgranskning, test före driftsättning och regelbunden validering mot simulerade angrepp (t.ex. Atomic Red Team)?",
   "evidence": "Beskrivning av regelns livscykel; exempel på testresultat.",
   "critical": false,
   "threat": "SOC-CMM 2026: detection engineering är det mest efterfrågade området (64 %), mognaden är polariserad",
   "guidance": {
    "practice": [
     "Regler hanteras som kod i versionshantering, med kodgranskning före driftsättning.",
     "Varje regel testas mot simulerade angrepp innan den sätts i drift och valideras regelbundet därefter.",
     "Regler har metadata: ATT&CK-teknik, datakälla, förväntad falsklarmsnivå och ägare."
    ],
    "examples": [
     "Git-repo med regler i Sigma eller plattformsformat, CI/CD som testar syntax och kör testfall.",
     "Månatlig körning av Atomic Red Team-tester som verifierar att larm utlöses."
    ],
    "tech": [
     [
      "Regler som kod",
      "Sigma, pySigma, Git, CI/CD (GitHub Actions, GitLab CI)"
     ],
     [
      "Validering",
      "Atomic Red Team, MITRE Caldera (öppen källkod), plattformar för angreppssimulering (BAS)"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM 2026 (detection engineering) · MITRE 11 Strategies, strategi 7"
   }
  },
  {
   "ref": "D16",
   "section": "D – SOC- och MDR-tjänster",
   "control": "13 – Nätverksövervakning och nätverksskydd",
   "safeguards": "7.2, 13.1",
   "ig": "IG2",
   "topic": "Från ny hotbild till regel",
   "question": "Hur lång tid tar det från att en ny angreppsteknik eller en aktivt utnyttjad sårbarhet (CISA KEV) blir känd till att en regel eller jakt är i drift hos kunden?",
   "evidence": "Process och mål för tid till ny regel; exempel från senaste kvartalet.",
   "critical": false,
   "threat": "T1190 Exploit Public-Facing Application – ENISA ETL 2026: utnyttjande ~60 % av kända intrångsvägar",
   "guidance": {
    "practice": [
     "En process finns för att bevaka nya tekniker och aktivt utnyttjade sårbarheter och snabbt ta fram regler eller jakter.",
     "Kritiska hot (t.ex. ny KEV i system som kunden har) hanteras inom dagar, inte veckor.",
     "Kunden informeras om vad som gjorts med anledning av ett nytt hot."
    ],
    "examples": [
     "Daglig genomgång av CISA KEV, CERT-SE och leverantörernas säkerhetsbulletiner.",
     "Riktad jakt i kundens miljö inom 24 timmar efter ett kritiskt larm från CERT-SE."
    ],
    "tech": [
     [
      "Källor",
      "CISA KEV, CERT-SE, NCSC, FIRST EPSS, AOF-Tracker CTI-bevakning"
     ]
    ],
    "targets": "Förslag: regel eller riktad jakt inom 72 timmar för aktivt utnyttjade sårbarheter i kundens miljö.",
    "refs": "ENISA Threat Landscape 2026 · CISA KEV · CIS 7.2"
   }
  },
  {
   "ref": "D17",
   "section": "D – SOC- och MDR-tjänster",
   "control": "8 – Hantering av granskningsloggar",
   "safeguards": "8.11",
   "ig": "IG2",
   "topic": "Användning av insamlad data",
   "question": "Hur stor andel av de insamlade loggkällorna används aktivt i detektionsregler, och hur identifieras källor som samlas in utan att användas?",
   "evidence": "Andel källor med aktiva regler; senaste genomgång.",
   "critical": false,
   "threat": "SOC-CMM 2026: globalt används bara omkring hälften av insamlad telemetri för detektering",
   "guidance": {
    "practice": [
     "Varje insamlad källa används av minst en regel, jakt eller utredningsrutin, eller så är skälet till insamling dokumenterat.",
     "Insamling utan användning ses över, eftersom den kostar utan att ge skydd."
    ],
    "examples": [
     "Kvartalsvis rapport över källor och antal aktiva regler per källa."
    ],
    "tech": [
     [
      "Analys",
      "SIEM-plattformens användningsstatistik, DeTT&CT för datakällor"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM 2026 · CIS 8.11"
   }
  },
  {
   "ref": "D18",
   "section": "D – SOC- och MDR-tjänster",
   "control": "17 – Incidenthantering",
   "safeguards": "17.2, 17.3",
   "ig": "IG1",
   "topic": "Svarstider för larm",
   "question": "Vilka svarstider gäller för larm per allvarlighetsgrad (triage, kontakt med kunden, åtgärd), och hur följs de upp?",
   "evidence": "Avtalsmall med svarstider; uppföljning senaste 6 månaderna.",
   "critical": true,
   "threat": "M-Trends 2026: åtkomst lämnas vidare på i median 22 sekunder – svarstid avgör skadan",
   "guidance": {
    "practice": [
     "Svarstider anges per allvarlighetsgrad för triage, kontakt med kunden och första åtgärd.",
     "Svarstiderna mäts och rapporteras, och avvikelser förklaras.",
     "Svarstiderna gäller dygnet runt, inte bara kontorstid."
    ],
    "examples": [
     "Kritiskt: triage inom 15 minuter, telefonkontakt inom 30 minuter. Högt: inom 1 timme. Medel: inom 4 timmar.",
     "Månadsrapport med uppfyllnadsgrad per allvarlighetsgrad."
    ],
    "tech": [
     [
      "Mätning",
      "SOAR- och ärendesystemens tidsstämplar"
     ]
    ],
    "targets": "Förslag: kritiska larm triagerade inom 15 minuter och kunden kontaktad inom 30 minuter, dygnet runt.",
    "refs": "MITRE 11 Strategies · CIS 17.2–17.3"
   }
  },
  {
   "ref": "D19",
   "section": "D – SOC- och MDR-tjänster",
   "control": "17 – Incidenthantering",
   "safeguards": "17.4",
   "ig": "IG2",
   "topic": "Befogenhet att agera",
   "question": "Får era analytiker vidta åtgärder enligt avtalade handlingsplaner utan att först fråga kunden, t.ex. isolera enheter, spärra konton och återkalla sessioner? Hur dokumenteras och återställs åtgärderna?",
   "evidence": "Handlingsplaner med beslutsmandat; exempel på åtgärdslogg.",
   "critical": true,
   "threat": "T1486 Data Encrypted for Impact – isolering i tid begränsar spridning",
   "guidance": {
    "practice": [
     "Avtalade handlingsplaner anger vilka åtgärder leverantören får vidta direkt, t.ex. isolera klienter, spärra konton och återkalla sessioner.",
     "Åtgärder mot kritiska servrar eller produktion kräver kundens godkännande, om inte annat avtalats.",
     "Alla åtgärder loggas och kan återställas."
    ],
    "examples": [
     "Isolering av klient via EDR och spärr av konto samt återkallade sessioner i Entra ID utan föregående kontakt; kunden informeras direkt därefter.",
     "Lista över undantagna system där endast kunden beslutar."
    ],
    "tech": [
     [
      "Åtgärder",
      "EDR-isolering (Defender, CrowdStrike, SentinelOne), Entra ID/Okta (spärr, återkallade sessioner), SOAR-flöden"
     ]
    ],
    "targets": "",
    "refs": "CIS 17.4 · NIST SP 800-61 Rev. 3"
   }
  },
  {
   "ref": "D20",
   "section": "D – SOC- och MDR-tjänster",
   "control": "8 – Hantering av granskningsloggar",
   "safeguards": "8.11",
   "ig": "IG2",
   "topic": "Falsklarm och kalibrering",
   "question": "Hur mäts och minskas andelen falsklarm, hur ofta kalibreras reglerna mot kundens miljö, och hur stäms detta av med kunden?",
   "evidence": "Andel falsklarm senaste kvartalet; rutin för kalibrering.",
   "critical": false,
   "threat": "Larmtrötthet gör att verkliga larm missas",
   "guidance": {
    "practice": [
     "Andelen falsklarm mäts per regel och följs upp.",
     "Regler kalibreras mot kundens miljö under införandet och därefter löpande.",
     "Undantag dokumenteras med motivering och omprövas regelbundet."
    ],
    "examples": [
     "Införandefas på 4–8 veckor med kalibrering innan full drift.",
     "Kvartalsvis genomgång av de regler som ger flest falsklarm."
    ],
    "tech": [
     [
      "Mätning",
      "SIEM- och SOAR-statistik, ärendeklassning (sant/falskt positivt)"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (domänen Process) · CIS 8.11"
   }
  },
  {
   "ref": "D21",
   "section": "D – SOC- och MDR-tjänster",
   "control": "17 – Incidenthantering",
   "safeguards": "17.4",
   "ig": "IG2",
   "topic": "Handlingsplaner",
   "question": "Finns dokumenterade handlingsplaner för minst ransomware, kontokapning, dataläckage, insiderhot och DDoS, och anpassas de till kundens miljö?",
   "evidence": "Förteckning över handlingsplaner; exempel på en anpassad plan.",
   "critical": false,
   "threat": "ENISA ETL 2026: ransomware, dataläckage och DDoS dominerar",
   "guidance": {
    "practice": [
     "Handlingsplaner finns för de vanligaste scenarierna och anpassas till kundens miljö och kontaktvägar.",
     "Planerna anger roller, beslutsmandat, kommunikation och återställning.",
     "Planerna övas och uppdateras efter övningar och verkliga incidenter."
    ],
    "examples": [
     "Handlingsplan för kontokapning: spärra konto, återkalla sessioner, återställ MFA, granska inkorgsregler och OAuth-appar, sök efter liknande inloggningar.",
     "Handlingsplan för ransomware: isolera, säkra bevis, skydda säkerhetskopior, informera kunden enligt eskaleringslista."
    ],
    "tech": [
     [
      "Mallar",
      "NIST SP 800-61 Rev. 3, CISA playbooks, SOAR-plattformarnas mallar"
     ]
    ],
    "targets": "",
    "refs": "CIS 17.4 · NIST SP 800-61 Rev. 3"
   }
  },
  {
   "ref": "D22",
   "section": "D – SOC- och MDR-tjänster",
   "control": "17 – Incidenthantering",
   "safeguards": "17.2, 17.3",
   "ig": "IG1",
   "topic": "Underrättelse och incidentrapportering",
   "question": "Underrättas kunden snabbt nog för att kunna lämna upplysning inom 24 timmar och incidentanmälan inom 72 timmar enligt cybersäkerhetslagen samt anmäla personuppgiftsincidenter till IMY inom 72 timmar? Får kunden underlag till slutrapporten?",
   "evidence": "Utlovad tid för underrättelse; mall för incidentrapport.",
   "critical": true,
   "threat": "Cybersäkerhetslagen: upplysning 24 h, incidentanmälan 72 h, slutrapport en månad; GDPR art. 33: 72 h",
   "guidance": {
    "practice": [
     "Kunden underrättas om misstänkt betydande incident så snabbt att kunden hinner lämna upplysning till NCSC inom 24 timmar.",
     "Leverantören tar fram underlag till incidentanmälan (72 timmar) och slutrapport (en månad) enligt cybersäkerhetslagen.",
     "Personuppgiftsincidenter rapporteras så att kunden hinner anmäla till IMY inom 72 timmar."
    ],
    "examples": [
     "Telefon och e-post till kundens kontaktlista inom 1 timme vid misstänkt betydande incident.",
     "Mall för incidentrapport som följer NCSC:s rapporteringsformulär."
    ],
    "tech": [
     [
      "Rapportering",
      "NCSC:s rapporteringstjänst, IMY:s e-tjänst för personuppgiftsincidenter"
     ]
    ],
    "targets": "Förslag: kunden underrättas inom 1 timme vid misstänkt betydande incident.",
    "refs": "Cybersäkerhetslagen (2025:1506) · GDPR art. 33 · CIS 17.2–17.3"
   }
  },
  {
   "ref": "D23",
   "section": "D – SOC- och MDR-tjänster",
   "control": "17 – Incidenthantering",
   "safeguards": "17.8 · SOC-CMM Tjänster",
   "ig": "IG2",
   "topic": "Forensik och bevissäkring",
   "question": "Kan ni säkra bevis och genomföra forensisk analys vid allvarliga incidenter? Ingår det i tjänsten eller krävs en separat incidentberedskap (retainer)?",
   "evidence": "Forensisk förmåga och verktyg; villkor för retainer.",
   "critical": false,
   "threat": "T1070 Indicator Removal – bevis måste säkras innan de försvinner",
   "guidance": {
    "practice": [
     "Leverantören kan säkra minnesdumpar, diskavbilder och loggar på ett sätt som håller som bevis.",
     "Forensisk analys ingår eller kan avropas snabbt via en incidentberedskap (retainer) med avtalade svarstider.",
     "Kedjan för bevishantering (chain of custody) är dokumenterad."
    ],
    "examples": [
     "Insamling via EDR (live response) eller verktyg som Velociraptor inom timmar.",
     "Retainer med svarstid på 4 timmar för fältinsats eller fjärranalys."
    ],
    "tech": [
     [
      "Forensik",
      "Velociraptor, KAPE, EDR live response, Magnet AXIOM, X-Ways"
     ]
    ],
    "targets": "",
    "refs": "CIS 17.8 · SOC-CMM (domänen Tjänster) · NIST SP 800-86"
   }
  },
  {
   "ref": "D24",
   "section": "D – SOC- och MDR-tjänster",
   "control": "17 – Incidenthantering",
   "safeguards": "17.7",
   "ig": "IG2",
   "topic": "Gemensamma övningar",
   "question": "Genomförs gemensamma övningar med kunden (t.ex. skrivbordsövningar och tekniska övningar), och hur ofta?",
   "evidence": "Övningsplan; exempel på utvärdering efter övning.",
   "critical": false,
   "threat": "SOC-CMM 2026: kontinuerlig förbättring är ett av de svåraste områdena (35 %)",
   "guidance": {
    "practice": [
     "Gemensamma skrivbordsövningar minst årligen, gärna med kundens ledning.",
     "Tekniska övningar (purple team) där angrepp simuleras och detektering och respons testas.",
     "Lärdomar dokumenteras och leder till åtgärder hos både kund och leverantör."
    ],
    "examples": [
     "Årlig skrivbordsövning med ett ransomware-scenario, inklusive rapportering enligt cybersäkerhetslagen.",
     "Halvårsvis purple team-övning med ett urval ATT&CK-tekniker."
    ],
    "tech": [
     [
      "Övningar",
      "MSB/NCSC:s övningsmaterial, Atomic Red Team, MITRE Caldera"
     ]
    ],
    "targets": "",
    "refs": "CIS 17.7 · SOC-CMM 2026"
   }
  },
  {
   "ref": "D25",
   "section": "D – SOC- och MDR-tjänster",
   "control": "13 – Nätverksövervakning och nätverksskydd",
   "safeguards": "SOC-CMM Tjänster",
   "ig": "–",
   "topic": "Hotunderrättelser",
   "question": "Vilka källor för hotunderrättelser används, ingår sektorsspecifik och svensk bevakning (t.ex. CERT-SE, NCSC), och hur omsätts underrättelserna i regler och jakt?",
   "evidence": "Källförteckning; exempel på hotrapport till kund.",
   "critical": false,
   "threat": "SOC-CMM 2026: hotunderrättelser är ett av de minst mogna områdena",
   "guidance": {
    "practice": [
     "Hotunderrättelser från flera källor, inklusive sektorsspecifika och svenska (CERT-SE, NCSC).",
     "Underrättelserna omsätts i regler, jakter och rapporter till kunden, inte bara i listor över indikatorer.",
     "Leverantören delar information med CERT-SE och relevanta nätverk."
    ],
    "examples": [
     "Månatlig hotrapport anpassad efter kundens sektor.",
     "Indikatorer importeras automatiskt till SIEM och EDR."
    ],
    "tech": [
     [
      "Plattformar",
      "MISP och OpenCTI (öppen källkod), Recorded Future, Mandiant Threat Intelligence, Microsoft Defender Threat Intelligence"
     ],
     [
      "Svenska källor",
      "CERT-SE, NCSC, AOF-Tracker CTI-bevakning"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (domänen Tjänster) · MITRE 11 Strategies, strategi 8"
   }
  },
  {
   "ref": "D26",
   "section": "D – SOC- och MDR-tjänster",
   "control": "13 – Nätverksövervakning och nätverksskydd",
   "safeguards": "SOC-CMM Tjänster",
   "ig": "–",
   "topic": "Threat hunting",
   "question": "Genomförs hypotesbaserad threat hunting i kundens miljö, hur ofta, och hur rapporteras resultat och nya regler som jakten leder till?",
   "evidence": "Jaktplan och frekvens; exempel på jaktrapport.",
   "critical": false,
   "threat": "SOC-CMM 2026: threat hunting är ett av de minst mogna områdena",
   "guidance": {
    "practice": [
     "Jakt utgår från hypoteser baserade på hotbild, inte bara på slumpmässig sökning.",
     "Jakt genomförs regelbundet, t.ex. månadsvis, och efter större hotförändringar.",
     "Resultat rapporteras till kunden, och fynd leder till nya regler."
    ],
    "examples": [
     "Månatlig jakt med 2–3 hypoteser baserade på aktuell hotbild.",
     "Jaktrapport med hypotes, metod, resultat och nya regler."
    ],
    "tech": [
     [
      "Ramverk",
      "PEAK, TaHiTI"
     ],
     [
      "Verktyg",
      "KQL/SPL i SIEM, Velociraptor, Jupyter-notebooks"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (domänen Tjänster) · MITRE 11 Strategies, strategi 9"
   }
  },
  {
   "ref": "D27",
   "section": "D – SOC- och MDR-tjänster",
   "control": "17 – Incidenthantering",
   "safeguards": "SOC-CMM Teknik",
   "ig": "–",
   "topic": "Automation och mänsklig kontroll",
   "question": "Vilka steg är automatiserade (berikning, triage, respons), och var finns en mänsklig kontrollpunkt innan åtgärder som påverkar kundens verksamhet?",
   "evidence": "Beskrivning av SOAR-flöden; kontrollpunkter.",
   "critical": false,
   "threat": "SOC-CMM 2026: SOAR (70 %) har gått om SIEM (45 %) som främsta automationsverktyg",
   "guidance": {
    "practice": [
     "Berikning och triage automatiseras där det är säkert, så att analytikerna kan fokusera på utredning.",
     "Åtgärder som påverkar kundens verksamhet har en mänsklig kontrollpunkt, om inte kunden godkänt automatisk respons.",
     "Automationsflöden versionshanteras och testas."
    ],
    "examples": [
     "Automatisk berikning med hotinformation, tillgångsdata och användarinformation.",
     "Automatisk isolering endast för fördefinierade, högsäkra scenarier."
    ],
    "tech": [
     [
      "SOAR",
      "Microsoft Sentinel Playbooks/Logic Apps, Splunk SOAR, Tines, Torq, Palo Alto Cortex XSOAR; Shuffle (öppen källkod)"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM 2026 (automation) · MITRE 11 Strategies, strategi 10"
   }
  },
  {
   "ref": "D28",
   "section": "D – SOC- och MDR-tjänster",
   "control": "15 – Hantering av tjänsteleverantörer",
   "safeguards": "SOC-CMM Teknik",
   "ig": "–",
   "topic": "AI i analysen",
   "question": "Hur används AI och språkmodeller i analysen, hur kvalitetssäkras resultatet, och finns en dokumenterad strategi och riskbedömning för AI-användningen?",
   "evidence": "AI-policy; beskrivning av användningsfall och kontroller.",
   "critical": false,
   "threat": "SOC-CMM 2026: 57 % saknar strategi för AI-användning",
   "guidance": {
    "practice": [
     "AI-användningen är dokumenterad: vilka uppgifter, vilka modeller och vilka kontroller.",
     "Resultat från AI kvalitetssäkras av analytiker innan de ligger till grund för beslut.",
     "Riskbedömning finns för felaktiga slutsatser, promptinjektion via loggdata och dataläckage."
    ],
    "examples": [
     "AI sammanfattar ärenden och föreslår åtgärder; analytiker godkänner.",
     "Loggar som skickas till språkmodeller pseudonymiseras."
    ],
    "tech": [
     [
      "AI i SOC",
      "Microsoft Security Copilot, Google Gemini i SecOps, CrowdStrike Charlotte AI, egna lösningar"
     ],
     [
      "Ramverk",
      "NIST AI RMF, ISO/IEC 42001, EU:s AI-förordning"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM 2026 (AI) · NIST AI RMF · ISO/IEC 42001"
   }
  },
  {
   "ref": "D29",
   "section": "D – SOC- och MDR-tjänster",
   "control": "3 – Dataskydd",
   "safeguards": "3.3 · GDPR art. 28",
   "ig": "IG1",
   "topic": "Kunddata och AI-träning",
   "question": "Används kundens loggar, larm eller ärenden för att träna eller förbättra AI-modeller, egna eller tredje parts? Det ska inte ske utan kundens uttryckliga medgivande.",
   "evidence": "Avtalsvillkor om dataanvändning; lista över AI-leverantörer som får del av data.",
   "critical": true,
   "threat": "Dataskydd och sekretess – kunddata som träningsdata kan läcka mellan kunder",
   "guidance": {
    "practice": [
     "Kundens loggar, larm och ärenden används inte för att träna eller förbättra AI-modeller utan kundens uttryckliga medgivande.",
     "AI-leverantörer som får del av kunddata är listade som underbiträden.",
     "Avtalet förbjuder att kunddata delas mellan kunder via gemensamma modeller."
    ],
    "examples": [
     "Avtalsvillkor om att kunddata inte används för träning, med revisionsrätt.",
     "Enterprise-avtal med språkmodelleverantörer som utesluter träning på data."
    ],
    "tech": [
     [
      "Avtal",
      "Personuppgiftsbiträdesavtal, villkor för AI-tjänster (enterprise-nivå)"
     ]
    ],
    "targets": "",
    "refs": "GDPR art. 28 · EU:s AI-förordning · CIS 3.3"
   }
  },
  {
   "ref": "D30",
   "section": "D – SOC- och MDR-tjänster",
   "control": "6 – Hantering av åtkomstkontroll",
   "safeguards": "6.5, 5.4",
   "ig": "IG1",
   "topic": "SOC-personalens åtkomst till kunden",
   "question": "Kräver SOC-personalens åtkomst till kundens miljö nätfiskeresistent MFA och tidsbegränsad, personlig behörighet, och loggas åtkomsten så att kunden kan granska den?",
   "evidence": "Åtkomstmodell (t.ex. Azure Lighthouse, GDAP, PAM); exempel på åtkomstlogg.",
   "critical": true,
   "threat": "T1199 Trusted Relationship – leverantörens åtkomst är en angreppsväg till kunden",
   "guidance": {
    "practice": [
     "SOC-personalens åtkomst kräver nätfiskeresistent MFA (FIDO2, passkeys eller certifikat).",
     "Åtkomsten är personlig, tidsbegränsad och begränsad till de behörigheter som krävs.",
     "Kunden kan se och granska all åtkomst i egna loggar och kan återkalla den."
    ],
    "examples": [
     "Åtkomst via Azure Lighthouse eller GDAP med tidsbegränsade roller och FIDO2.",
     "Inga delade konton; varje analytiker har personlig identitet."
    ],
    "tech": [
     [
      "Åtkomstmodeller",
      "Azure Lighthouse, Microsoft GDAP, AWS IAM Identity Center med cross-account roles, PAM (CyberArk, BeyondTrust, Delinea)"
     ],
     [
      "MFA",
      "FIDO2-nycklar, Windows Hello for Business, passkeys"
     ]
    ],
    "targets": "Förslag: 100 % av åtkomsten med nätfiskeresistent MFA; ingen stående administratörsbehörighet.",
    "refs": "CIS 5.4, 6.5 · MITRE ATT&CK T1199 · CISA: Phishing-Resistant MFA"
   }
  },
  {
   "ref": "D31",
   "section": "D – SOC- och MDR-tjänster",
   "control": "3 – Dataskydd",
   "safeguards": "3.12, 12.2",
   "ig": "IG2",
   "topic": "Separation mellan kunder",
   "question": "Hur hålls kunderna åtskilda i SIEM, SOAR, ärendehantering och behörigheter, så att ett intrång hos eller via en kund inte når andra kunder?",
   "evidence": "Arkitekturbeskrivning; resultat från senaste test av separationen.",
   "critical": false,
   "threat": "T1199 Trusted Relationship – en komprometterad SOC-plattform når alla kunder",
   "guidance": {
    "practice": [
     "Kunderna är åtskilda i SIEM, SOAR, ärendehantering och behörigheter.",
     "Leverantörens egen plattform är härdad och övervakad som ett system med högsta skyddsvärde.",
     "Separationen testas regelbundet, t.ex. vid penetrationstest."
    ],
    "examples": [
     "En SIEM-instans eller tenant per kund, eller strikt rollbaserad separation med egna data-arbetsytor.",
     "Automationsflöden har behörighet bara i den kunds miljö de körs för."
    ],
    "tech": [
     [
      "Separation",
      "Per-kund-tenant (t.ex. Sentinel-arbetsytor), rollbaserad åtkomst, separata servicekonton"
     ]
    ],
    "targets": "",
    "refs": "CIS 3.12, 12.2 · MITRE ATT&CK T1199"
   }
  },
  {
   "ref": "D32",
   "section": "D – SOC- och MDR-tjänster",
   "control": "15 – Hantering av tjänsteleverantörer",
   "safeguards": "15.4",
   "ig": "–",
   "topic": "SOC-tjänstens certifieringar",
   "question": "Vilka certifieringar och intyg omfattar själva SOC-tjänsten (t.ex. ISO/IEC 27001, SOC 2 Type II), och när granskades den senast av oberoende part?",
   "evidence": "Certifikat med omfattning; senaste revisionsrapport eller intyg.",
   "critical": false,
   "threat": "ENISA ETL 2026: incidenter via tredje part och leveranskedja",
   "guidance": {
    "practice": [
     "SOC-tjänsten omfattas av certifiering eller oberoende granskning, inte bara leverantörens övriga verksamhet.",
     "Certifikatets omfattning och giltighetstid framgår.",
     "Eventuella avvikelser i revisionsrapporter är åtgärdade."
    ],
    "examples": [
     "ISO/IEC 27001-certifikat där SOC-tjänsten ingår i omfattningen.",
     "SOC 2 Type II-rapport för de kontroller som rör SOC-plattformen."
    ],
    "tech": [
     [
      "Certifieringar",
      "ISO/IEC 27001, SOC 2 Type II, CREST (SOC-ackreditering)"
     ]
    ],
    "targets": "",
    "refs": "ISO/IEC 27001:2022 · CREST · CIS 15.4"
   }
  },
  {
   "ref": "D33",
   "section": "D – SOC- och MDR-tjänster",
   "control": "17 – Incidenthantering",
   "safeguards": "SOC-CMM Process",
   "ig": "–",
   "topic": "Nyckeltal och rapportering",
   "question": "Vilka nyckeltal rapporteras regelbundet till kunden, t.ex. tid till upptäckt (MTTD), tid till åtgärd (MTTR), detektionstäckning, loggkällornas tillgänglighet och andel falsklarm?",
   "evidence": "Exempel på månadsrapport med nyckeltal.",
   "critical": false,
   "threat": "SOC-CMM 2026: rapportering och nyckeltal är ett av de svåraste områdena (33 %)",
   "guidance": {
    "practice": [
     "Nyckeltal rapporteras regelbundet och mäts på samma sätt över tid.",
     "Nyckeltalen visar både förmåga (täckning, tillgänglighet) och resultat (tid till upptäckt och åtgärd).",
     "Trender och förbättringsåtgärder kommenteras i rapporten."
    ],
    "examples": [
     "Månadsrapport med MTTD, MTTR, antal larm per allvarlighetsgrad, andel falsklarm, loggkällornas tillgänglighet och ATT&CK-täckning.",
     "Kvartalsvis trendanalys med förbättringsplan."
    ],
    "tech": [
     [
      "Rapportering",
      "SIEM-arbetsböcker och dashboards, Power BI, leverantörens kundportal"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (domänen Process) · MITRE 11 Strategies, strategi 11"
   }
  },
  {
   "ref": "D34",
   "section": "D – SOC- och MDR-tjänster",
   "control": "15 – Hantering av tjänsteleverantörer",
   "safeguards": "SOC-CMM",
   "ig": "–",
   "topic": "Oberoende mognadsbedömning",
   "question": "Har SOC:en bedömts mot SOC-CMM eller motsvarande mognadsmodell, och var bedömningen en självskattning eller gjord av oberoende part?",
   "evidence": "Sammanfattning av senaste mognadsbedömning; vem som gjorde den.",
   "critical": false,
   "threat": "SOC-CMM 2026: självskattade värden ligger i snitt 0,6 nivåer över oberoende bedömningar",
   "guidance": {
    "practice": [
     "SOC:en bedöms regelbundet mot en mognadsmodell, gärna av oberoende part.",
     "Resultatet leder till en förbättringsplan som kunden kan ta del av.",
     "Självskattningar redovisas som sådana; oberoende bedömningar väger tyngre."
    ],
    "examples": [
     "Årlig SOC-CMM-bedömning, vartannat år av oberoende part.",
     "Sammanfattning av resultat och förbättringsplan delas med kunden."
    ],
    "tech": [
     [
      "Mognadsmodeller",
      "SOC-CMM, MITRE 11 Strategies, NIST CSF 2.0 (funktionerna Detect och Respond)"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM · SOC maturity report 2026"
   }
  },
  {
   "ref": "D35",
   "section": "D – SOC- och MDR-tjänster",
   "control": "14 – Säkerhetsmedvetenhet och kompetensutbildning",
   "safeguards": "14.9 · SOC-CMM Människor",
   "ig": "IG2",
   "topic": "Kontinuerlig kompetensutveckling",
   "question": "Hur bibehålls och utvecklas SOC-personalens kompetens löpande, t.ex. avsatt tid för utbildning och certifieringar, interna övningar, CTF och erfarenhetsutbyte, och hur följs kompetensen upp per person?",
   "evidence": "Kompetensplan; avsatt utbildningstid per analytiker och år; exempel på genomförda utbildningar och övningar det senaste året.",
   "critical": false,
   "threat": "Angreppstekniker förändras snabbt (t.ex. agentiska offensiva ramverk) – kompetens som inte underhålls ger detekteringsluckor",
   "guidance": {
    "practice": [
     "Varje analytiker har en individuell utvecklingsplan som följs upp minst årligen.",
     "Tid för utbildning och övning är avsatt i schemat, inte något som görs i mån av tid mellan larm.",
     "Kompetensen hålls i takt med hotbilden: nya angreppstekniker, nya loggkällor och kundens plattformar.",
     "Lärdomar från incidenter och övningar sprids i hela teamet, t.ex. genom genomgångar efter incidenter."
    ],
    "examples": [
     "Minst 5–10 arbetsdagar per analytiker och år för utbildning, certifiering och konferenser.",
     "Kvartalsvisa interna övningar (tabletop eller tekniska) och deltagande i CTF eller cyber ranges.",
     "Kompetensmatris per roll som visar täckning och luckor i teamet."
    ],
    "tech": [
     [
      "Utbildning och övning",
      "SANS/GIAC, Microsoft Learn (SC-200), TryHackMe, Hack The Box, Blue Team Labs Online, LetsDefend"
     ],
     [
      "Cyber ranges och övningar",
      "Splunk Boss of the SOC, MITRE Caldera, Atomic Red Team, CCDCOE Locked Shields"
     ],
     [
      "Kompetensramverk",
      "NICE Framework (NIST SP 800-181), ENISA European Cybersecurity Skills Framework (ECSF)"
     ]
    ],
    "targets": "Förslag: avsatt utbildningstid per analytiker och år redovisas och följs upp i kvartalsrapporten.",
    "refs": "SOC-CMM (domänen Människor: utbildning och kunskapshantering) · MITRE 11 Strategies, strategi 4 · CIS 14.9 · NICE Framework · ENISA ECSF"
   }
  },
  {
   "ref": "D36",
   "section": "D – SOC- och MDR-tjänster",
   "control": "14 – Säkerhetsmedvetenhet och kompetensutbildning",
   "safeguards": "SOC-CMM Människor",
   "ig": "–",
   "topic": "Varierade arbetsuppgifter och rotation",
   "question": "Hur varieras analytikernas arbetsuppgifter, t.ex. genom rotation mellan larmhantering, threat hunting, detection engineering, purple team-övningar, kundmöten och kunskapsdelning, och hur stor andel av arbetstiden ligger utanför larmkön?",
   "evidence": "Rotationsschema; fördelning av arbetstid per aktivitet och roll; exempel på regler eller hunts som tagits fram av analytiker på nivå 1–2.",
   "critical": false,
   "threat": "Ensidigt larmarbete leder till larmtrötthet och personalomsättning; rotation till threat hunting och detection engineering bygger förmåga (jfr D15, D26)",
   "guidance": {
    "practice": [
     "Analytiker roterar mellan larmhantering och andra uppgifter, t.ex. threat hunting, detection engineering, hotunderrättelser, automation och kundkontakt.",
     "En fast andel av arbetstiden ligger utanför larmkön och används för utveckling och förbättringsarbete.",
     "Analytiker på nivå 1 får bidra till nya regler, hunts och playbooks, så att erfarenheter från larmkön leder till bättre detektering.",
     "Uppgifter bort från skärmen ingår, t.ex. workshops med kunder, övningar, mentorskap och kunskapsdelning."
    ],
    "examples": [
     "Rotationsschema där varje analytiker ägnar t.ex. 20–30 % av tiden åt projekt, hunting eller detection engineering.",
     "Purple team-övningar där analytiker följer en simulerad attack och sedan förbättrar regler.",
     "Interna dragningar och mentorskap där seniora analytiker handleder juniora."
    ],
    "tech": [
     [
      "Arbetsformer",
      "Rotationsschema, projektsprintar, purple teaming, mentorprogram"
     ],
     [
      "Stöd",
      "Detection-as-code-repo, hunting-plattform, kunskapsbas (t.ex. Confluence eller wiki)"
     ]
    ],
    "targets": "Förslag: minst 20 % av analytikernas arbetstid avsatt för uppgifter utanför larmkön.",
    "refs": "SOC-CMM (domänen Människor) · MITRE 11 Strategies, strategi 4 och 7"
   }
  },
  {
   "ref": "D37",
   "section": "D – SOC- och MDR-tjänster",
   "control": "14 – Säkerhetsmedvetenhet och kompetensutbildning",
   "safeguards": "SOC-CMM Människor",
   "ig": "–",
   "topic": "Arbetsbelastning och skärmtid",
   "question": "Hur förebyggs larmtrötthet och utbrändhet hos SOC-personalen, t.ex. genom skiftlängd, pauser bort från skärmen, begränsad tid i larmkön per pass och uppföljning av arbetsbelastning, och hur stor har personalomsättningen varit de senaste 12 månaderna?",
   "evidence": "Skiftschema och rutin för pauser; personalomsättning senaste 12 månaderna; sammanfattning av senaste uppföljning av arbetsmiljön.",
   "critical": false,
   "threat": "Utbrändhet och hög personalomsättning gör att erfarenhet och kundkännedom försvinner (jfr D07)",
   "guidance": {
    "practice": [
     "Skiftlängd, pauser och tid i larmkön per pass är planerade så att analytiker inte sitter framför skärm och hanterar larm hela passet.",
     "Arbetsbelastning och larmvolym per analytiker följs upp, och åtgärder vidtas när den blir för hög.",
     "Larmtrötthet motverkas också tekniskt, genom att falsklarm åtgärdas och rutinsteg automatiseras.",
     "Personalomsättning och sjukfrånvaro följs upp och redovisas för kunden på övergripande nivå."
    ],
    "examples": [
     "Max t.ex. 2–3 timmar i följd i larmkön, följt av annan uppgift eller paus bort från skärmen.",
     "Regelbunden medarbetarenkät och samtal om arbetsbelastning, med åtgärdsplan.",
     "Rutin för avlastning och debriefing efter stora eller påfrestande incidenter."
    ],
    "tech": [
     [
      "Uppföljning",
      "Larm per analytiker och skift i SIEM/SOAR, medarbetarenkäter, HR-statistik för personalomsättning"
     ],
     [
      "Minskad belastning",
      "SOAR för rutinsteg, regelbunden tuning av regler med hög falsklarmsnivå"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (domänen Människor) · Arbetsmiljöverket AFS 2023:2 (organisatorisk och social arbetsmiljö) och AFS 2023:12 (bildskärmsarbete)"
   }
  }
 ],
 "guidance": {
  "title": "Bilaga 1 – Implementationsexempel, teknikval och god praxis",
  "intro": [
   [
    "Syfte",
    "Bilagan beskriver vad som brukar känneteckna ett väl infört skydd för varje fråga i frågeformuläret, med exempel på hur det kan genomföras och vilka typer av tekniska lösningar som används. Den är ett stöd för leverantörer när de besvarar frågorna och för beställarens utvärderare när svaren bedöms."
   ],
   [
    "Hur bilagan används",
    "<b>God praxis</b> beskriver vad beställaren normalt förväntar sig bakom svaret <b>Ja</b>. <b>Implementationsexempel</b> visar hur skyddet kan se ut i praktiken. <b>Teknikval</b> ger exempel på lösningskategorier och produkter. <b>Riktvärden</b> är förslag som beställaren kan välja att göra till avtalskrav. <b>Referenser</b> pekar på ramverk och vägledningar för fördjupning."
   ],
   [
    "Om produktnamn",
    "Produkter och tjänster nämns enbart som exempel och utgör inga krav eller rekommendationer. Likvärdiga lösningar, inklusive öppen källkod och egenutvecklade lösningar, godtas fullt ut och påverkar inte utvärderingen. Det avgörande är att skyddet fungerar och kan styrkas, inte vilken produkt som används. Exemplen är hämtade från allmänt kända lösningar på marknaden hösten 2026 och listan är inte uttömmande."
   ]
  ],
  "principles": [
   "<b>Riskbaserat och proportionerligt.</b> Skyddet anpassas efter informationens värde och tjänstens kritikalitet.",
   "<b>Försvar i flera lager.</b> Inget enskilt skydd är tillräckligt; förebyggande, upptäckande och återställande åtgärder kompletterar varandra.",
   "<b>Identitet är den nya perimetern.</b> Stulna inloggningsuppgifter och kontokapning i molntjänster är bland de vanligaste angreppsvägarna (Red Canary 2026, M-Trends 2026).",
   "<b>Automatisera och mät.</b> Manuella rutiner glöms bort; automatiserade kontroller och nyckeltal visar att skyddet faktiskt fungerar.",
   "<b>Kunna styrka.</b> Ett skydd som inte kan visas med underlag (konfiguration, rapporter, loggar, testresultat) bedöms som osäkert."
  ],
  "requirements": [
   "<b>Cybersäkerhetslagen (2025:1506)</b> gäller sedan 15 januari 2026 och genomför NIS2-direktivet. Ansvaret för föreskrifter och nationell samordning ligger sedan 1 juli 2026 hos Nationellt cybersäkerhetscenter (NCSC) vid FRA.",
   "<b>Föreskrifterna om säkerhetsåtgärder (MCFFS 2026:11)</b> trädde i kraft 1 oktober 2026 och ställer minimikrav på bland annat informationsklassning, säkerhetskonfigurering, behörighetshantering, säkerhetsloggning och logganalys, kryptering och ändringshantering. NCSC planerar en mer omfattande vägledning kring årsskiftet 2026/2027.",
   "<b>Incidentrapportering</b> enligt cybersäkerhetslagen: upplysning senast 24 timmar och incidentanmälan senast 72 timmar efter att en betydande incident identifierats, och slutrapport senast en månad efter incidentanmälan. Leverantörer bör kunna underrätta kunden snabbt nog för att kunden ska hinna uppfylla detta.",
   "<b>Cyberresiliensförordningen (CRA, (EU) 2024/2847)</b>: tillverkare av produkter med digitala element ska sedan 11 september 2026 rapportera aktivt utnyttjade sårbarheter och allvarliga incidenter. Övriga krav, bland annat dokumentation av komponenter (SBOM), gäller från 11 december 2027.",
   "<b>Dataskyddsförordningen (GDPR)</b>: personuppgiftsbiträden ska underrätta den personuppgiftsansvarige utan onödigt dröjsmål vid personuppgiftsincidenter (art. 33.2), och den personuppgiftsansvarige anmäler till IMY inom 72 timmar."
  ],
  "references": [
   [
    "CIS Critical Security Controls v8.1",
    "cisecurity.org/controls"
   ],
   [
    "CIS Benchmarks",
    "cisecurity.org/cis-benchmarks"
   ],
   [
    "NCSC – cybersäkerhetslagen, föreskrifter och vägledningar",
    "ncsc.se"
   ],
   [
    "CERT-SE – ANTS och veckobrev",
    "cert.se"
   ],
   [
    "ENISA Threat Landscape 2026",
    "enisa.europa.eu"
   ],
   [
    "MITRE ATT&CK",
    "attack.mitre.org"
   ],
   [
    "CISA Known Exploited Vulnerabilities (KEV)",
    "cisa.gov/known-exploited-vulnerabilities-catalog"
   ],
   [
    "FIRST EPSS",
    "first.org/epss"
   ],
   [
    "CISA SCuBA (ScubaGear)",
    "cisa.gov/scuba"
   ],
   [
    "NIST SP 800-61 Rev. 3, SP 800-218 (SSDF), SP 800-52 Rev. 2",
    "csrc.nist.gov"
   ],
   [
    "OWASP SAMM, ASVS, WSTG",
    "owasp.org"
   ],
   [
    "SLSA",
    "slsa.dev"
   ],
   [
    "ISO/IEC 27001:2022 och 27002:2022",
    "iso.org"
   ],
   [
    "IMY – personuppgiftsincidenter",
    "imy.se"
   ],
   [
    "SOC-CMM – mognadsmodell och SOC maturity report 2026",
    "soc-cmm.com"
   ],
   [
    "MITRE – 11 Strategies of a World-Class Cybersecurity Operations Center",
    "mitre.org"
   ],
   [
    "NCSC – rapportera en betydande incident",
    "ncsc.se"
   ]
  ]
 }
};
