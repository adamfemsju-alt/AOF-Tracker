// Genereras av tools/make_web_data.py – redigera inte för hand.
window.ENKAT_DATA = {
 "version": "CIS Controls v8.1 · 2026-12",
 "language": "en",
 "questions": [
  {
   "ref": "A01",
   "section": "A – Core cyber hygiene",
   "control": "1 – Inventory and Control of Enterprise Assets",
   "safeguards": "1.1",
   "ig": "IG1",
   "topic": "Hardware asset inventory",
   "question": "Do you maintain an up-to-date inventory of all hardware assets (end-user devices, servers, network devices and cloud resources) used to deliver the services to us?",
   "evidence": "Description of the inventory tool or process; date of the last inventory review.",
   "critical": false,
   "threat": "Unknown assets go unpatched – ENISA ETL 2026: exploitation ~60% of known intrusion vectors",
   "guidance": {
    "practice": [
     "A single, authoritative asset register covers endpoints, servers, network equipment, mobile devices, IoT/OT devices and cloud resources, with owner, location, purpose and criticality.",
     "Automated discovery (network scanning, MDM and EDR agents, cloud platform APIs) complements manual registration. The sources are reconciled to find discrepancies.",
     "Unknown devices are handled actively: they are denied network access (802.1X/NAC) or isolated until investigated (CIS 1.2).",
     "The register is reviewed at least twice a year and updated continuously as assets are added or retired."
    ],
    "examples": [
     "Data from MDM, EDR, network scanning and cloud platforms is merged daily. Devices without an EDR agent or owner are flagged automatically as tickets.",
     "DHCP logs and switch port information are used to detect devices connected without registration."
    ],
    "tech": [
     [
      "Discovery and inventory",
      "runZero, Lansweeper, Axonius, Microsoft Defender for Endpoint (device discovery); Nmap (open source)"
     ],
     [
      "Asset register/CMDB",
      "ServiceNow, TOPdesk, Snipe-IT and GLPI (open source)"
     ],
     [
      "Cloud resources",
      "AWS Config, Azure Resource Graph, Google Cloud Asset Inventory"
     ],
     [
      "Network access control",
      "Cisco ISE, Aruba ClearPass, FortiNAC; PacketFence (open source)"
     ]
    ],
    "targets": "The share of assets without an owner or security agent is tracked as a metric; unknown devices are investigated within a week.",
    "refs": "CIS 1.1–1.2 · ISO/IEC 27001:2022 A.5.9 · NIST CSF 2.0 ID.AM"
   }
  },
  {
   "ref": "A02",
   "section": "A – Core cyber hygiene",
   "control": "2 – Inventory and Control of Software Assets",
   "safeguards": "2.1, 2.3",
   "ig": "IG1",
   "topic": "Software inventory",
   "question": "Do you maintain an inventory of software authorised on assets used to deliver the services, and remove or block unauthorised software?",
   "evidence": "Software allow-list or inventory policy; tooling used (e.g. MDM, EDR).",
   "critical": false,
   "threat": "T1219 Remote Access Tools (Picus 2026 top 10); T1105 Ingress Tool Transfer",
   "guidance": {
    "practice": [
     "The list of authorised software states publisher, version, owner and whether the software is supported. Unsupported software is retired or documented as an exception with compensating controls (CIS 2.2).",
     "Users have no local administrator rights and cannot install software themselves; installation happens via a central catalogue.",
     "Allow-listing (application control) is used on servers and particularly sensitive endpoints.",
     "Unauthorised remote management tools (e.g. AnyDesk, TeamViewer, ScreenConnect) and file transfer tools such as rclone are blocked or raise alerts. Attackers use them often (MITRE T1219)."
    ],
    "examples": [
     "A monthly MDM report is compared automatically with the list and discrepancies become tickets.",
     "Allow-listing is first run in audit mode for a few weeks, then in blocking mode.",
     "An EDR rule raises an alert when known unauthorised remote management tools start."
    ],
    "tech": [
     [
      "Inventory",
      "Microsoft Intune, Configuration Manager, Jamf (macOS), Lansweeper; osquery (open source)"
     ],
     [
      "Allow-listing",
      "App Control for Business (formerly WDAC), AppLocker, ThreatLocker, Airlock Digital; fapolicyd (Linux)"
     ],
     [
      "Software catalogue",
      "Intune Company Portal, winget, Chocolatey"
     ]
    ],
    "targets": "The list is reviewed at least twice a year; no local administrator rights for ordinary users.",
    "refs": "CIS 2.1–2.3, 2.5–2.7 · ISO/IEC 27001:2022 A.8.19"
   }
  },
  {
   "ref": "A03",
   "section": "A – Core cyber hygiene",
   "control": "3 – Data Protection",
   "safeguards": "3.2 (3.7 IG2)",
   "ig": "IG1",
   "topic": "Data inventory and classification",
   "question": "Have you identified where our data (including personal data) will be stored and processed, and do you classify data by sensitivity?",
   "evidence": "Data inventory or data-flow description; data classification policy; storage and processing locations (countries).",
   "critical": false,
   "threat": "T1530 Data from Cloud Storage; ENISA ETL 2026: exfiltration in ~73% of ransomware cases",
   "guidance": {
    "practice": [
     "A data inventory shows which data is processed, in which systems, in which countries, by which subcontractors and who owns it.",
     "A simple classification model with three to four levels (e.g. Public, Internal, Confidential, Strictly confidential) is linked to concrete protection requirements for each level.",
     "Personal data is handled under the GDPR: records of processing (art. 30), data processing agreements (art. 28) and a documented legal basis for transfers to third countries (ch. V).",
     "The customer's data is kept logically separate from other customers', and retention and deletion follow the contract (CIS 3.4–3.5)."
    ],
    "examples": [
     "A data flow map per service showing where customer data is stored, processed and backed up.",
     "Sensitivity labels automatically encrypt and restrict sharing of information classified as Confidential.",
     "Automated scanning for national identity numbers and other sensitive data in file storage and e-mail."
    ],
    "tech": [
     [
      "Classification and labelling",
      "Microsoft Purview Information Protection, Google Workspace labels, Titus"
     ],
     [
      "Sensitive data discovery",
      "Microsoft Purview (including Swedish personal identity numbers), Varonis, BigID"
     ],
     [
      "Data inventory and privacy",
      "OneTrust, Collibra; simpler spreadsheets work for smaller organisations"
     ]
    ],
    "targets": "",
    "refs": "CIS 3.1–3.5, 3.7 · ISO/IEC 27001:2022 A.5.9, A.5.12–A.5.13, A.5.34 · GDPR art. 28, 30, 44–49 · MCFFS 2026:11 ch. 3 (information classification)"
   }
  },
  {
   "ref": "A04",
   "section": "A – Core cyber hygiene",
   "control": "4 – Secure Configuration of Enterprise Assets and Software",
   "safeguards": "4.1",
   "ig": "IG1",
   "topic": "Secure configuration",
   "question": "Do you apply documented secure configuration baselines (hardening) to all systems used to deliver the services, including changing default credentials and disabling unnecessary services and ports?",
   "evidence": "Hardening standard (e.g. CIS Benchmarks); configuration compliance report.",
   "critical": false,
   "threat": "ENISA ETL 2026: misconfiguration/accidental exposure ~21% of known intrusion vectors",
   "guidance": {
    "practice": [
     "Documented security baselines per platform are based on a recognised standard, e.g. CIS Benchmarks or Microsoft security baselines.",
     "Configuration is managed as code (version-controlled and reproducible) and drift is detected automatically.",
     "Default passwords are changed before deployment, unnecessary services and ports are disabled, and the host-based firewall is enabled (CIS 4.4–4.5, 4.7).",
     "Administration uses encrypted protocols (SSH, HTTPS) and never Telnet or unencrypted HTTP (CIS 4.6).",
     "Each computer has a unique local administrator password that is rotated automatically."
    ],
    "examples": [
     "Hardened images (golden images) to CIS level 1 are built automatically and used for all new servers.",
     "MDM security baselines for endpoints; cloud policies alert on or block non-compliant configuration.",
     "A quarterly compliance report against the baseline with a remediation plan for deviations.",
     "Windows LAPS on all Windows computers."
    ],
    "tech": [
     [
      "Baselines",
      "CIS Benchmarks and CIS Hardened Images, Microsoft Security Compliance Toolkit, DISA STIG"
     ],
     [
      "Configuration management",
      "Microsoft Intune, Group Policy, Ansible, Puppet, Terraform, Packer"
     ],
     [
      "Compliance checking",
      "CIS-CAT Pro, Tenable and Qualys policy compliance; OpenSCAP and Lynis (open source)"
     ],
     [
      "Cloud",
      "Azure Policy, AWS Config, Microsoft Defender for Cloud"
     ]
    ],
    "targets": "",
    "refs": "CIS 4.1–4.7 · ISO/IEC 27001:2022 A.8.9 · MCFFS 2026:11 ch. 4 (secure configuration)"
   }
  },
  {
   "ref": "A05",
   "section": "A – Core cyber hygiene",
   "control": "10 – Malware Defenses",
   "safeguards": "10.3",
   "ig": "IG1",
   "topic": "Removable media",
   "question": "Are autorun/autoplay disabled and the use of removable media (USB drives, external disks) restricted on systems that handle our data?",
   "evidence": "Device control policy; GPO or MDM configuration.",
   "critical": false,
   "threat": "T1091 Replication Through Removable Media; T1052 Exfiltration Over Physical Medium",
   "guidance": {
    "practice": [
     "Autorun and autoplay are disabled on all computers.",
     "Removable media are blocked by default on servers and systems that handle sensitive data. Exceptions are granted for approved, encrypted devices.",
     "Media are scanned automatically by anti-malware when connected (CIS 10.4).",
     "File copying to removable media is logged, and copying of classified information is restricted with DLP."
    ],
    "examples": [
     "Device control gives read-only access to unknown USB drives and write access to the organisation's encrypted drives, identified by serial number.",
     "A DLP rule blocks copying of information labelled Confidential to USB."
    ],
    "tech": [
     [
      "Device control",
      "Microsoft Defender for Endpoint Device Control, Intune, Group Policy, Endpoint Protector; USBGuard for Linux (open source)"
     ],
     [
      "Encrypted media",
      "BitLocker To Go, hardware-encrypted USB drives (e.g. Kingston IronKey, Apricorn)"
     ]
    ],
    "targets": "",
    "refs": "CIS 10.3–10.4 · ISO/IEC 27001:2022 A.7.10"
   }
  },
  {
   "ref": "A06",
   "section": "A – Core cyber hygiene",
   "control": "5 – Account Management",
   "safeguards": "5.1, 5.3",
   "ig": "IG1",
   "topic": "Account inventory and leavers",
   "question": "Do you maintain an inventory of all user, administrator and service accounts, review it at least quarterly, and promptly disable accounts of leavers and dormant accounts?",
   "evidence": "Joiner–mover–leaver procedure; record of the last access review; de-provisioning timeframe for leavers.",
   "critical": false,
   "threat": "T1078 Valid Accounts",
   "guidance": {
    "practice": [
     "All accounts are linked to an identified person or, for service accounts, to a named owner with a documented purpose (CIS 5.5).",
     "Account management is driven from the HR system: hiring, role changes and departures create, change and close accounts automatically.",
     "Accounts are closed no later than the day employment or the assignment ends, and accounts inactive for 45 days are disabled (CIS 5.3).",
     "Accounts are managed centrally in a directory service (CIS 5.6) and reviewed at least quarterly.",
     "Service accounts are replaced where possible with managed identities without passwords."
    ],
    "examples": [
     "Lifecycle workflows linked to the HR system close accounts automatically on the end date.",
     "A quarterly report of accounts with no sign-in in the last 45 days; the owner confirms or the account is closed.",
     "Group managed service accounts (gMSA) or managed identities in the cloud."
    ],
    "tech": [
     [
      "Identity and lifecycle",
      "Microsoft Entra ID (Lifecycle Workflows, Access Reviews), Okta, Google Workspace"
     ],
     [
      "Identity governance (IGA)",
      "SailPoint, Omada, Saviynt, One Identity; midPoint (open source)"
     ],
     [
      "Service accounts",
      "gMSA, managed identities in Azure, IAM roles in AWS"
     ]
    ],
    "targets": "Accounts are closed no later than the day employment ends; inactive accounts are disabled after 45 days.",
    "refs": "CIS 5.1, 5.3, 5.5–5.6 · ISO/IEC 27001:2022 A.5.16, A.5.18 · MCFFS 2026:11 ch. 4 (access management)"
   }
  },
  {
   "ref": "A07",
   "section": "A – Core cyber hygiene",
   "control": "6 – Access Control Management",
   "safeguards": "6.5",
   "ig": "IG1",
   "topic": "MFA for administrative access",
   "question": "Is multi-factor authentication (MFA) enforced for all administrative and privileged access to systems used to deliver the services?",
   "evidence": "Identity provider MFA / conditional-access policy (screenshot or configuration export).",
   "critical": true,
   "threat": "T1078.004 Cloud Accounts (Red Canary 2026 #1)",
   "guidance": {
    "practice": [
     "MFA is required for all privileged roles without exception, including administrative interfaces that are often forgotten: hypervisors, network equipment, backup consoles, firewalls and cloud consoles.",
     "Phishing-resistant MFA (FIDO2, device-bound passkeys, certificates) is used for administrators, see C02.",
     "Conditional access requires both MFA and a managed, compliant device for administrative roles.",
     "Legacy authentication protocols that do not support MFA are blocked.",
     "Emergency (break-glass) accounts are few, protected with securely stored FIDO2 keys and raise an alert on every use."
    ],
    "examples": [
     "Conditional access requires the phishing-resistant MFA authentication strength for all directory roles.",
     "Access to servers and network equipment goes via a PAM solution or RADIUS/TACACS+ with MFA."
    ],
    "tech": [
     [
      "Identity provider",
      "Microsoft Entra ID, Okta, Ping Identity, Cisco Duo; privacyIDEA and Keycloak (open source)"
     ],
     [
      "FIDO2 keys",
      "YubiKey, Feitian, Token2, Google Titan"
     ],
     [
      "Privileged access (PAM)",
      "CyberArk, Delinea, BeyondTrust, Wallix"
     ]
    ],
    "targets": "100% of privileged accounts have MFA; the only exceptions are documented emergency accounts with alerting.",
    "refs": "CIS 6.5 · ISO/IEC 27001:2022 A.8.2, A.8.5 · CISA: Implementing Phishing-Resistant MFA"
   }
  },
  {
   "ref": "A08",
   "section": "A – Core cyber hygiene",
   "control": "6 – Access Control Management",
   "safeguards": "6.3, 6.4",
   "ig": "IG1",
   "topic": "MFA for users and remote access",
   "question": "Is MFA enforced for all users of externally exposed applications and for all remote network access (VPN, remote desktop, cloud consoles)?",
   "evidence": "MFA policy and scope; list of any exceptions with compensating controls.",
   "critical": true,
   "threat": "T1078.004 Cloud Accounts; T1133 External Remote Services",
   "guidance": {
    "practice": [
     "MFA is required for all users accessing e-mail, cloud services, VPN and remote desktop.",
     "SMS and voice calls are used only as a fallback. Authenticator apps with number matching or phishing-resistant methods are the first choice.",
     "Protection against MFA fatigue: number matching, display of location and app, limits on push requests.",
     "Risk-based conditional access blocks or requires extra verification for suspicious sign-ins (new location, impossible travel, anonymising services).",
     "Remote desktop (RDP) is never exposed directly to the internet."
    ],
    "examples": [
     "Conditional access requires MFA for all apps, with registered and time-limited exceptions.",
     "The VPN is connected to the identity provider via SAML with MFA, or replaced by ZTNA.",
     "Remote desktop is reachable only via a gateway with MFA."
    ],
    "tech": [
     [
      "Identity provider",
      "Microsoft Entra ID, Okta, Google Workspace"
     ],
     [
      "Authenticator apps",
      "Microsoft Authenticator, Okta Verify, Cisco Duo"
     ],
     [
      "ZTNA and remote access",
      "Zscaler Private Access, Cloudflare Access, Microsoft Entra Private Access, Palo Alto GlobalProtect, Fortinet"
     ]
    ],
    "targets": "100% of users; MFA exceptions are reviewed quarterly.",
    "refs": "CIS 6.3–6.4 · ISO/IEC 27001:2022 A.8.5"
   }
  },
  {
   "ref": "A09",
   "section": "A – Core cyber hygiene",
   "control": "6 – Access Control Management",
   "safeguards": "6.1, 6.2",
   "ig": "IG1",
   "topic": "Least privilege access",
   "question": "Is access granted on a least-privilege, role basis through a documented approval process, and revoked promptly when no longer needed?",
   "evidence": "Access management policy; role model; sample access approval and revocation records.",
   "critical": false,
   "threat": "T1078 Valid Accounts – limits impact of a compromised account",
   "guidance": {
    "practice": [
     "Permissions are granted via predefined roles (RBAC), following a documented request and approval by a manager or information owner (CIS 6.1).",
     "Permissions are removed on role change and departure (CIS 6.2) and preferably have an automatic end date.",
     "Permissions are reviewed at least annually, and privileged access at least quarterly.",
     "Sensitive environments, e.g. production with customer data, are accessed with time-limited (just-in-time) access linked to a ticket.",
     "Segregation of duties: the same person cannot request, approve and carry out sensitive changes."
    ],
    "examples": [
     "Access packages per role that expire automatically after 6–12 months unless renewed.",
     "A quarterly access review in which the resource owner confirms each permission.",
     "Time-limited access to production via the ticketing system, with logging."
    ],
    "tech": [
     [
      "Identity governance",
      "Microsoft Entra ID Governance (access packages, reviews, PIM), SailPoint, Omada, Saviynt; midPoint (open source)"
     ],
     [
      "Cloud",
      "AWS IAM Identity Center and IAM Access Analyzer, Azure RBAC, Google Cloud IAM Recommender"
     ]
    ],
    "targets": "",
    "refs": "CIS 6.1–6.2, 6.8 · ISO/IEC 27001:2022 A.5.15, A.5.18, A.8.3"
   }
  },
  {
   "ref": "A10",
   "section": "A – Core cyber hygiene",
   "control": "5 – Account Management",
   "safeguards": "5.4",
   "ig": "IG1",
   "topic": "Dedicated admin accounts",
   "question": "Are administrative tasks performed only with dedicated administrator accounts, separate from accounts used for email, web browsing and daily work?",
   "evidence": "Privileged access policy; privileged access management (PAM) tooling, if any.",
   "critical": false,
   "threat": "T1078 Valid Accounts; T1555 Credentials from Password Stores (Picus 2026 #3)",
   "guidance": {
    "practice": [
     "Administrators have separate administrator accounts with no e-mail and no right to browse the internet (CIS 5.4).",
     "Administration is tiered: accounts for domain controllers and identity services are never used on ordinary endpoints or servers.",
     "Administration takes place from dedicated, hardened privileged access workstations (PAW) or jump servers.",
     "No standing global administrators: rights are activated when needed, with approval and a time limit.",
     "Cloud administrator accounts are cloud-only and not synchronised from on-premises AD, so that an AD compromise does not give access to the cloud."
    ],
    "examples": [
     "Accounts with a prefix (e.g. adm-) and no e-mail licence.",
     "Rights are activated for 4–8 hours with a justification and, for the highest roles, approval.",
     "Domain administrators are members of Protected Users and sign in only to tier 0 systems."
    ],
    "tech": [
     [
      "Time-limited rights",
      "Microsoft Entra PIM, CyberArk, Delinea, BeyondTrust, Wallix"
     ],
     [
      "Local admin passwords",
      "Windows LAPS"
     ],
     [
      "Administration model",
      "Microsoft's Enterprise Access Model and PAW guidance"
     ]
    ],
    "targets": "",
    "refs": "CIS 5.4, 6.5 · ISO/IEC 27001:2022 A.8.2, A.8.18"
   }
  },
  {
   "ref": "A11",
   "section": "A – Core cyber hygiene",
   "control": "7 – Continuous Vulnerability Management",
   "safeguards": "7.1, 7.2 (7.5, 7.6 IG2)",
   "ig": "IG1",
   "topic": "Vulnerability management",
   "question": "Do you have a documented vulnerability management process, including regular internal and external vulnerability scanning and risk-based remediation timeframes?",
   "evidence": "Vulnerability management policy with remediation timeframes; summary of the latest scan (counts of critical/high findings).",
   "critical": true,
   "threat": "T1190 Exploit Public-Facing Application; M-Trends 2026: exploits 32% of initial vectors",
   "guidance": {
    "practice": [
     "A documented process sets out roles, scanning frequency, prioritisation criteria and remediation times.",
     "Authenticated vulnerability scanning of all assets takes place internally at least quarterly and externally at least monthly (CIS 7.5–7.6), preferably continuously with agents.",
     "Prioritisation is based on actual risk: known exploitation (CISA KEV), probability of exploitation (EPSS), internet exposure and asset criticality, not the CVSS score alone (see C03).",
     "Threat monitoring: vendor security bulletins, CERT-SE and the NCSC are followed continuously.",
     "Exceptions are documented with compensating controls, an owner and an end date."
    ],
    "examples": [
     "Agent-based scanning of servers and endpoints is complemented by weekly external scanning.",
     "Vulnerabilities create tickets with deadlines automatically; overdue tickets are escalated.",
     "A monthly report to management on open critical vulnerabilities and remediation times.",
     "Connection to CERT-SE's free ANTS service, which warns of vulnerable or exposed services. According to the NCSC's introduction to MCFFS 2026:11, organisations covered by the Swedish Cybersecurity Act should as a rule connect."
    ],
    "tech": [
     [
      "Vulnerability scanning",
      "Tenable, Qualys VMDR, Rapid7 InsightVM, Microsoft Defender Vulnerability Management; Greenbone OpenVAS (open source)"
     ],
     [
      "Containers and code",
      "Trivy, Grype (open source), Snyk"
     ],
     [
      "Prioritisation",
      "CISA KEV catalogue, FIRST EPSS, SSVC"
     ],
     [
      "Swedish services",
      "CERT-SE ANTS (free)"
     ]
    ],
    "targets": "Suggested: critical vulnerabilities within 14 days, high within 30 days, medium within 90 days; known exploited faster, as in C03.",
    "refs": "CIS 7.1–7.2, 7.5–7.6 · ISO/IEC 27001:2022 A.8.8 · MCFFS 2026:11 ch. 3 (threat monitoring)"
   }
  },
  {
   "ref": "A12",
   "section": "A – Core cyber hygiene",
   "control": "7 – Continuous Vulnerability Management",
   "safeguards": "7.3, 7.4",
   "ig": "IG1",
   "topic": "Patch management",
   "question": "Are operating system and application security patches applied in a timely and consistent way, with a defined maximum timeframe for critical patches?",
   "evidence": "Patch policy with timeframes; current patch compliance metrics.",
   "critical": true,
   "threat": "T1190 Exploit Public-Facing Application; ENISA ETL 2026: exploitation ~60% of known intrusion vectors",
   "guidance": {
    "practice": [
     "Security updates for operating systems and applications are installed automatically, at least monthly (CIS 7.3–7.4).",
     "Roll-out happens in rings (pilot group, then broad roll-out) to combine speed with stability.",
     "Third-party applications (browsers, PDF readers, Java, tools) and firmware in network equipment, servers and hypervisors are covered, not just the operating system.",
     "Patch compliance is measured and devices that fall behind are remediated.",
     "Software and operating systems without vendor support are retired."
    ],
    "examples": [
     "Update rings with pilot on day 0, broad roll-out on days 3–7 and a forced restart after a deadline.",
     "Third-party applications are updated via a catalogue service; Linux via automatic updates or Ansible.",
     "A weekly report of devices missing the latest critical update."
    ],
    "tech": [
     [
      "Windows",
      "Windows Autopatch, Microsoft Intune, Configuration Manager (Microsoft has marked WSUS as deprecated)"
     ],
     [
      "Third-party applications",
      "Patch My PC, ManageEngine Patch Manager Plus, Ivanti, Automox, NinjaOne"
     ],
     [
      "Linux and macOS",
      "Ansible, Red Hat Satellite, Canonical Landscape, unattended-upgrades; Jamf for macOS"
     ]
    ],
    "targets": "Suggested: critical and high updates installed within 14 days (the same level as UK Cyber Essentials); at least 95% patch compliance.",
    "refs": "CIS 7.3–7.4 · ISO/IEC 27001:2022 A.8.8, A.8.19 · NCSC (UK) Cyber Essentials"
   }
  },
  {
   "ref": "A13",
   "section": "A – Core cyber hygiene",
   "control": "8 – Audit Log Management",
   "safeguards": "8.1, 8.2, 8.3 (8.10 IG2)",
   "ig": "IG1",
   "topic": "Audit log collection",
   "question": "Do you collect audit logs from systems used to deliver the services (authentication events, administrative actions, network and security devices) and retain them for at least 90 days?",
   "evidence": "Logging standard; retention settings; log platform or SIEM used.",
   "critical": false,
   "threat": "Detection of T1078, T1059; M-Trends 2026: median dwell time 14 days",
   "guidance": {
    "practice": [
     "Logging covers sign-ins, permission changes, administrative actions, security tools, firewalls, DNS and cloud platforms (CIS 8.2, 8.5).",
     "Logs are collected centrally in a platform separate from the systems being logged, so that an attacker cannot erase their tracks (CIS 8.9).",
     "All systems are time-synchronised against a common source (CIS 8.4).",
     "Logs are searchable for at least 90 days (CIS 8.10) and preferably archived for 12 months for investigations. Storage is protected against modification.",
     "Cloud service audit logs are enabled and exported; the platforms' default retention is rarely sufficient.",
     "Personal data in logs is handled under the GDPR: restricted access and a defined retention period."
    ],
    "examples": [
     "Agents send event logs from servers, endpoints and network equipment to a central SIEM.",
     "Audit logs from Microsoft 365, Entra ID, AWS CloudTrail and Azure are exported automatically.",
     "Archive in immutable object storage (e.g. Object Lock) with restricted access."
    ],
    "tech": [
     [
      "SIEM and log platform",
      "Microsoft Sentinel, Splunk, Elastic Security, Google SecOps, IBM QRadar, LogPoint"
     ],
     [
      "Open source",
      "Wazuh, Graylog, OpenSearch"
     ],
     [
      "Collection",
      "Fluent Bit, Logstash, Cribl, Windows Event Forwarding"
     ]
    ],
    "targets": "Suggested: 90 days searchable and 12 months archived.",
    "refs": "CIS 8.1–8.5, 8.9–8.10 · ISO/IEC 27001:2022 A.8.15, A.8.17 · MCFFS 2026:11 ch. 4 (security logging)"
   }
  },
  {
   "ref": "A14",
   "section": "A – Core cyber hygiene",
   "control": "8 – Audit Log Management",
   "safeguards": "8.11",
   "ig": "IG2",
   "topic": "Log review and monitoring",
   "question": "Are logs actively reviewed or monitored (e.g. SIEM alerting, SOC or MDR service) to detect suspicious activity?",
   "evidence": "Monitoring procedure; SOC/MDR arrangement and hours of coverage; key alert use cases.",
   "critical": false,
   "threat": "Detection of T1114.003 Email Forwarding Rule and T1564.008 Email Hiding Rules (Red Canary 2026 top 10)",
   "guidance": {
    "practice": [
     "There are defined alert use cases linked to the most common attack techniques, and they are reviewed regularly.",
     "Critical alerts are monitored 24/7, by an in-house SOC or an MDR service, with documented escalation paths and response times.",
     "Logs are reviewed at least weekly to find anomalies that did not raise alerts (CIS 8.11).",
     "Alert rules are tested, e.g. by simulating attack techniques."
    ],
    "examples": [
     "Example alerts: new inbox rules that forward or delete e-mail; many denied MFA requests; sign-in from a new country or impossible travel; assignment of admin roles; mass download from file storage; EDR being disabled; new members of AD administrator groups.",
     "An agreed response time for critical alerts, e.g. within one hour 24/7, with the right to isolate devices."
    ],
    "tech": [
     [
      "Analysis and alerting",
      "SIEM as in A13; Sigma rules (open source), Microsoft Sentinel Content Hub"
     ],
     [
      "Monitoring (SOC/MDR)",
      "Microsoft Defender Experts, CrowdStrike Falcon Complete, Arctic Wolf and Swedish and Nordic SOC providers"
     ],
     [
      "Detection testing",
      "Atomic Red Team, MITRE Caldera (open source)"
     ]
    ],
    "targets": "Suggested: critical alerts handled within 1 hour, 24/7.",
    "refs": "CIS 8.11 · ISO/IEC 27001:2022 A.8.16 · MCFFS 2026:11 ch. 4 (monitoring and log analysis)"
   }
  },
  {
   "ref": "A15",
   "section": "A – Core cyber hygiene",
   "control": "9 – Email and Web Browser Protections",
   "safeguards": "9.5 (IG2), 9.7 (IG3)",
   "ig": "IG2",
   "topic": "Email protection",
   "question": "Do you have email protections in place, such as anti-phishing and anti-malware filtering, and SPF, DKIM and DMARC on your email domains?",
   "evidence": "Email security product in use; DMARC policy setting (p=quarantine or p=reject).",
   "critical": false,
   "threat": "T1566 Phishing; ENISA ETL 2026: phishing ~78% of social-engineering cases",
   "guidance": {
    "practice": [
     "SPF ends with -all, DKIM signs with keys of at least 2048 bits and DMARC has the policy p=reject (CIS 9.5). The transition goes via p=none and p=quarantine while reports are analysed.",
     "Domains that do not send e-mail are protected with SPF \"v=spf1 -all\" and DMARC p=reject.",
     "MTA-STS and TLS-RPT ensure encrypted transfer between mail servers.",
     "Advanced protection: attachment sandboxing, link checking at click time, protection against CEO fraud and tagging of external senders.",
     "Dangerous file types are blocked (e.g. .iso, .img, .lnk, .js, .hta, .vbs) and macros in Office files from the internet are disabled (CIS 9.6).",
     "A report button for suspicious e-mail is connected to the SOC."
    ],
    "examples": [
     "DMARC reports are collected in an analysis tool and p=reject is introduced once legitimate senders have been mapped.",
     "E-mail security is tested with internet.nl or equivalent."
    ],
    "tech": [
     [
      "E-mail protection",
      "Microsoft Defender for Office 365, Google Workspace, Proofpoint, Mimecast, Hornetsecurity, Trend Micro"
     ],
     [
      "DMARC analysis",
      "dmarcian, Valimail, EasyDMARC; parsedmarc (open source)"
     ],
     [
      "Testing",
      "internet.nl, MXToolbox"
     ]
    ],
    "targets": "",
    "refs": "CIS 9.5–9.7 · ISO/IEC 27001:2022 A.5.14, A.8.7"
   }
  },
  {
   "ref": "A16",
   "section": "A – Core cyber hygiene",
   "control": "9 – Email and Web Browser Protections",
   "safeguards": "9.2",
   "ig": "IG1",
   "topic": "DNS filtering",
   "question": "Do you use DNS filtering to block access to known malicious domains from systems used to deliver the services?",
   "evidence": "DNS filtering service in use and scope of coverage.",
   "critical": false,
   "threat": "T1071 Application Layer Protocol (Picus 2026 #5); T1566.002 Spearphishing Link",
   "guidance": {
    "practice": [
     "All devices use protective DNS, also outside the office, via an agent or DNS profile.",
     "Known malicious domains, newly registered domains and categories such as anonymising services are blocked.",
     "Clients cannot bypass the protection: outbound DNS (ports 53 and 853) and unknown DNS-over-HTTPS services are blocked except to approved resolvers.",
     "DNS queries are logged centrally for detection and investigation.",
     "DNS filtering is combined with web filtering (CIS 9.3)."
    ],
    "examples": [
     "A firewall rule allows DNS only to internal resolvers, which forward to a protective DNS service.",
     "DNS logs are sent to the SIEM and enriched with threat intelligence."
    ],
    "tech": [
     [
      "Protective DNS",
      "DNS4EU (EU initiative, protective profile), Quad9, Cloudflare Gateway, Cisco Umbrella, Infoblox Threat Defense, DNSFilter"
     ],
     [
      "Endpoint protection",
      "Microsoft Defender for Endpoint (network protection), Zscaler"
     ],
     [
      "Self-hosted",
      "BIND or Unbound with RPZ feeds (open source)"
     ]
    ],
    "targets": "",
    "refs": "CIS 9.2–9.3 · ISO/IEC 27001:2022 A.8.23"
   }
  },
  {
   "ref": "A17",
   "section": "A – Core cyber hygiene",
   "control": "13 – Network Monitoring and Defense",
   "safeguards": "13.1",
   "ig": "IG2",
   "topic": "Network monitoring",
   "question": "Do you centrally monitor network traffic and security events for signs of compromise (e.g. unusual outbound connections, lateral movement)?",
   "evidence": "Network monitoring / IDS / NDR tooling; alerting and escalation process.",
   "critical": false,
   "threat": "T1071 Application Layer Protocol; T1041 Exfiltration Over C2 Channel",
   "guidance": {
    "practice": [
     "The network is segmented so that traffic between zones passes control points that can be monitored.",
     "Flow data (NetFlow/IPFIX, cloud flow logs) is collected centrally.",
     "IDS or NDR is in place at the internet edge and in critical segments.",
     "There are alerts for unusual outbound traffic, beaconing to command-and-control servers and lateral movement (e.g. SMB or RDP between endpoints).",
     "The cloud platforms' built-in threat detection is enabled."
    ],
    "examples": [
     "Zeek and Suricata analyse mirrored traffic at the data centre edge.",
     "Flow logs from AWS and Azure are sent to the SIEM.",
     "Traffic between endpoints is blocked in the host firewall, which limits lateral movement."
    ],
    "tech": [
     [
      "NDR",
      "Vectra AI, Darktrace, ExtraHop, Corelight, Cisco Secure Network Analytics"
     ],
     [
      "Open source",
      "Zeek, Suricata, Security Onion, Arkime"
     ],
     [
      "Cloud",
      "AWS GuardDuty and VPC Flow Logs, Azure VNet flow logs (replacing NSG flow logs), Google Cloud VPC Flow Logs"
     ]
    ],
    "targets": "",
    "refs": "CIS 12.2, 13.1, 13.3, 13.6 · ISO/IEC 27001:2022 A.8.16, A.8.20, A.8.22"
   }
  },
  {
   "ref": "A18",
   "section": "A – Core cyber hygiene",
   "control": "14 – Security Awareness and Skills Training",
   "safeguards": "14.1, 14.2",
   "ig": "IG1",
   "topic": "Security awareness training",
   "question": "Do all staff with access to our data or systems complete security awareness training at least annually, covering phishing and social engineering?",
   "evidence": "Training programme description; completion rate for the last 12 months; phishing simulation results.",
   "critical": false,
   "threat": "T1566 Phishing; T1204.004 Malicious Copy and Paste / ClickFix (Red Canary 2026 top 10)",
   "guidance": {
    "practice": [
     "Training takes place on hiring and at least annually, preferably in short, recurring modules (CIS 14.1–14.2).",
     "The content reflects current attack methods: phishing via e-mail, SMS, QR codes and phone, ClickFix (prompts to copy and paste commands), MFA fatigue and social engineering.",
     "Staff know how to report incidents and suspicious e-mail (CIS 14.6).",
     "Phishing simulations are run regularly. The reporting rate is measured, not just the click rate.",
     "The culture rewards fast reporting without blame."
    ],
    "examples": [
     "Short monthly modules and quarterly phishing simulations adapted to results.",
     "A report button in the e-mail client connected to the SOC, with feedback to the reporter."
    ],
    "tech": [
     [
      "Training platforms",
      "Hoxhunt, KnowBe4, Proofpoint Security Awareness, SoSafe, Microsoft Attack Simulation Training"
     ],
     [
      "Free material",
      "NCSC and CERT-SE, ENISA; Gophish for phishing simulations (open source)"
     ]
    ],
    "targets": "Suggested: at least 95% training completion; a rising reporting rate in simulations.",
    "refs": "CIS 14.1–14.8 · ISO/IEC 27001:2022 A.6.3 · MCFFS 2026:11 ch. 2 (management training)"
   }
  },
  {
   "ref": "A19",
   "section": "A – Core cyber hygiene",
   "control": "14 – Security Awareness and Skills Training",
   "safeguards": "14.9",
   "ig": "IG2",
   "topic": "Role-specific training",
   "question": "Do staff in privileged, IT operations and development roles receive additional role-specific security training?",
   "evidence": "Training matrix by role; examples of courses completed.",
   "critical": false,
   "threat": "T1195 Supply Chain Compromise; T1078 Valid Accounts",
   "guidance": {
    "practice": [
     "A training matrix sets out the security training each role needs.",
     "Administrators: secure administration, identity and cloud security, incident handling.",
     "Developers: secure coding (OWASP Top 10, ASVS), handling of secrets and dependencies.",
     "Service desk: identity verification and social engineering (see C02).",
     "Management: risk management, decision-making in a crisis and legal requirements. Management training is a requirement under the Swedish Cybersecurity Act."
    ],
    "examples": [
     "An annual secure coding course and internal capture-the-flag exercises for developers.",
     "The service desk practises the verification procedure with simulated calls.",
     "Management takes part in an annual crisis exercise."
    ],
    "tech": [
     [
      "Technical training",
      "SANS, Secure Code Warrior, Microsoft Learn, AWS Skill Builder, Hack The Box, TryHackMe"
     ],
     [
      "Free",
      "OWASP material, NCSC material"
     ],
     [
      "Certifications",
      "CISSP, CCSP, OSCP, GIAC and platform-specific certifications"
     ]
    ],
    "targets": "",
    "refs": "CIS 14.9 · ISO/IEC 27001:2022 A.6.3 · MCFFS 2026:11 ch. 2"
   }
  },
  {
   "ref": "A20",
   "section": "A – Core cyber hygiene",
   "control": "17 – Incident Response Management",
   "safeguards": "17.1, 17.2, 17.3 (17.4 IG2)",
   "ig": "IG1",
   "topic": "Incident response and notification",
   "question": "Do you have a documented and tested incident response process with named roles, and will you notify us of security incidents affecting our data or services within an agreed timeframe?",
   "evidence": "Incident response plan (summary); date of the last exercise; committed customer notification timeframe (hours).",
   "critical": true,
   "threat": "M-Trends 2026: access handed to a second threat group in a median of 22 seconds",
   "guidance": {
    "practice": [
     "A documented incident response plan sets out roles (incident lead, technical, communications, legal), contact lists and escalation paths (CIS 17.1–17.3).",
     "There are playbooks for common scenarios: ransomware, account takeover, data leakage and DDoS.",
     "The plan is exercised at least annually, and lessons learned are documented and acted on (CIS 17.7–17.8).",
     "A backup communication channel exists outside the normal environment, because the attacker may be able to read e-mail and chat.",
     "A retainer with an external incident response provider is in place for serious incidents, as are procedures for preserving evidence.",
     "The customer is notified within an agreed time so that the customer can meet its own requirements: 24 hours and 72 hours under the Swedish Cybersecurity Act and 72 hours to the supervisory authority under the GDPR."
    ],
    "examples": [
     "Account takeover playbook: revoke sessions, reset password and MFA, review inbox rules and OAuth apps, search for similar sign-ins.",
     "An annual tabletop exercise together with the customer.",
     "A backup channel via a separate communication service and printed contact lists."
    ],
    "tech": [
     [
      "Case management and automation",
      "Microsoft Sentinel playbooks, Splunk SOAR, Tines, ServiceNow SecOps; TheHive (open source)"
     ],
     [
      "Forensics",
      "Velociraptor (open source), KAPE"
     ],
     [
      "Templates",
      "NIST SP 800-61 Rev. 3 (2025), NCSC guidance on incident reporting"
     ]
    ],
    "targets": "Suggested: the customer is notified within 24 hours of detecting an incident affecting the customer's data or services.",
    "refs": "CIS 17.1–17.9 · ISO/IEC 27001:2022 A.5.24–A.5.28 · NIST SP 800-61 Rev. 3 · Swedish Cybersecurity Act · GDPR art. 33"
   }
  },
  {
   "ref": "B01",
   "section": "B – ICT service supplementary",
   "control": "11 – Data Recovery",
   "safeguards": "11.1, 11.2, 11.4",
   "ig": "IG1",
   "topic": "Backups",
   "question": "Do you perform automated backups of systems and data used for the services, with at least one copy isolated from production (offline or immutable)?",
   "evidence": "Backup policy; backup frequency; how the isolated copy is protected.",
   "critical": true,
   "threat": "T1486 Data Encrypted for Impact (Picus 2026 #10); T1490 Inhibit System Recovery",
   "guidance": {
    "practice": [
     "The 3-2-1-1-0 rule is followed: three copies, two storage types, one copy off-site, one copy offline or immutable, and zero errors on verification.",
     "The backup environment has separate identity and administration (not joined to the ordinary domain) and requires phishing-resistant MFA.",
     "At least one copy is immutable (WORM or Object Lock) with a locked retention period that not even administrators can shorten.",
     "Backups are encrypted (CIS 11.3).",
     "SaaS data (e.g. Microsoft 365, Google Workspace), configuration and infrastructure as code are covered, not just servers.",
     "Frequency is driven by the RPO and is at least weekly (CIS 11.2)."
    ],
    "examples": [
     "Daily backup to a hardened backup server, with a copy to immutable object storage in another region and a 30-day lock.",
     "The backup console is reachable only from the management network and requires a FIDO2 key.",
     "Microsoft 365 is backed up via a separate service."
    ],
    "tech": [
     [
      "Backup",
      "Veeam, Commvault, Rubrik, Cohesity, Acronis; restic, BorgBackup and Bareos (open source)"
     ],
     [
      "SaaS backup",
      "Microsoft 365 Backup, Keepit, AvePoint"
     ],
     [
      "Immutable storage",
      "S3 Object Lock, Azure immutable blob storage, hardened Linux storage servers"
     ]
    ],
    "targets": "",
    "refs": "CIS 11.1–11.4 · ISO/IEC 27001:2022 A.8.13"
   }
  },
  {
   "ref": "B02",
   "section": "B – ICT service supplementary",
   "control": "11 – Data Recovery",
   "safeguards": "11.5",
   "ig": "IG2",
   "topic": "Recovery testing",
   "question": "Do you test restoration from backup at least annually, and do tested recovery times meet the agreed RTO and RPO for the services?",
   "evidence": "Date and result of the last restore test; stated RTO and RPO.",
   "critical": false,
   "threat": "T1486 Data Encrypted for Impact; T1490 Inhibit System Recovery",
   "guidance": {
    "practice": [
     "RTO and RPO are documented for each service and agreed with the customer.",
     "Restoration is tested at least quarterly by sampling (CIS 11.5) and at least annually at full scale.",
     "The tests include a scenario where the whole environment is encrypted, including rebuilding the identity service (AD or Entra ID) and the network.",
     "Actual restoration time is measured and compared with the RTO, and lessons learned are documented."
    ],
    "examples": [
     "Quarterly restoration of randomly selected servers to an isolated environment with automated functional checks.",
     "An annual disaster recovery exercise together with the customer."
    ],
    "tech": [
     [
      "Verification",
      "Veeam SureBackup, Rubrik Recovery Plans, Commvault"
     ],
     [
      "Disaster recovery",
      "Azure Site Recovery, AWS Elastic Disaster Recovery, Zerto"
     ],
     [
      "AD recovery",
      "Semperis, Quest Recovery Manager for Active Directory"
     ]
    ],
    "targets": "",
    "refs": "CIS 11.5 · ISO/IEC 27001:2022 A.5.30, A.8.13 · ISO 22301"
   }
  },
  {
   "ref": "B03",
   "section": "B – ICT service supplementary",
   "control": "15 – Service Provider Management",
   "safeguards": "15.1 (15.2 IG2)",
   "ig": "IG1",
   "topic": "Subcontractors and sub-processors",
   "question": "Do you maintain an inventory of subcontractors and sub-processors involved in delivering the services, and assess their security before and during engagement?",
   "evidence": "List of sub-processors with locations; supplier security assessment process.",
   "critical": false,
   "threat": "T1199 Trusted Relationship; ENISA ETL 2026: third-party and supply-chain incidents",
   "guidance": {
    "practice": [
     "There is a register of subcontractors and sub-processors with service, data, country and criticality (CIS 15.1).",
     "Security requirements are flowed down in contracts: incident notification, audit rights, data location, confidentiality and exit (CIS 15.4).",
     "Subcontractors are assessed before contracting and then regularly, based on risk (CIS 15.5).",
     "Certificates and reports are reviewed critically: the scope of the ISO 27001 certificate and exceptions in SOC 2 Type II reports.",
     "The customer is informed in advance of new sub-processors (GDPR art. 28.2).",
     "On termination, data is returned or securely deleted (CIS 15.7)."
    ],
    "examples": [
     "A supplier register with an annual review of critical subcontractors.",
     "A standardised questionnaire (e.g. this one) for critical subcontractors.",
     "Continuous monitoring of subcontractors' external exposure."
    ],
    "tech": [
     [
      "Supplier risk management",
      "OneTrust, ServiceNow VRM, Whistic, Vanta, Drata"
     ],
     [
      "External security ratings",
      "SecurityScorecard, BitSight (as a complement, not the only evidence)"
     ],
     [
      "Standard questionnaires",
      "CSA CAIQ and the STAR registry, Shared Assessments SIG"
     ]
    ],
    "targets": "",
    "refs": "CIS 15.1–15.7 · ISO/IEC 27001:2022 A.5.19–A.5.23 · NIS2 art. 21.2 d · GDPR art. 28 · NCSC material on supply chains"
   }
  },
  {
   "ref": "B04",
   "section": "B – ICT service supplementary",
   "control": "3 – Data Protection",
   "safeguards": "3.10, 3.11",
   "ig": "IG2",
   "topic": "Encryption",
   "question": "Is our data encrypted in transit and at rest, using current industry-standard algorithms and managed keys?",
   "evidence": "Encryption standards (e.g. TLS 1.2+, AES-256); key management approach.",
   "critical": false,
   "threat": "T1530 Data from Cloud Storage; T1040 Network Sniffing",
   "guidance": {
    "practice": [
     "TLS 1.2 is the minimum and TLS 1.3 is used where possible. SSL, TLS 1.0/1.1 and weak ciphers (RC4, 3DES) are disabled.",
     "Data at rest is encrypted: full disks on endpoints and servers, databases and storage (AES-256 or equivalent).",
     "Keys are managed in an HSM or the cloud key service, with rotation and separation between those who administer data and those who administer keys.",
     "Customer-managed keys (BYOK/HYOK) are offered for particularly sensitive data.",
     "Certificates are renewed automatically and monitored.",
     "Work on post-quantum cryptography has started: an inventory of where and how encryption is used (NIST FIPS 203–205 were published in 2024)."
    ],
    "examples": [
     "Disk encryption is required for MDM compliance; devices without encryption are denied access.",
     "HTTPS with HSTS; mutual TLS between internal services.",
     "Databases with transparent encryption and customer-managed keys in the key service."
    ],
    "tech": [
     [
      "Disk encryption",
      "BitLocker, FileVault, LUKS"
     ],
     [
      "Key management",
      "Azure Key Vault and Managed HSM, AWS KMS and CloudHSM, Google Cloud KMS, HashiCorp Vault, Thales"
     ],
     [
      "Certificates",
      "ACME/Let's Encrypt, DigiCert, Venafi"
     ],
     [
      "Testing",
      "Qualys SSL Labs, testssl.sh (open source)"
     ]
    ],
    "targets": "",
    "refs": "CIS 3.6, 3.10–3.11 · ISO/IEC 27001:2022 A.8.24 · NIST SP 800-52 Rev. 2"
   }
  },
  {
   "ref": "B05",
   "section": "B – ICT service supplementary",
   "control": "16 – Application Software Security",
   "safeguards": "16.1",
   "ig": "IG2",
   "topic": "Secure development",
   "question": "If software is developed as part of the services, do you follow a secure development process (e.g. code review, dependency scanning, security testing)? Answer N/A if no development is involved.",
   "evidence": "Secure development policy; tools used for code and dependency scanning.",
   "critical": false,
   "threat": "T1195.001 Compromise Software Dependencies and Development Tools",
   "guidance": {
    "practice": [
     "Security requirements and threat modelling are part of the development of new features from an early stage.",
     "All code is reviewed by at least one other person, and protected branches prevent unreviewed changes.",
     "Automated tests in CI/CD: static code analysis (SAST), dependency analysis (SCA), secret scanning, testing of the running application (DAST) and infrastructure-as-code scanning.",
     "Development, test and production environments are separated, and production data is not used in test without masking.",
     "There is a process for receiving external vulnerability reports (security.txt and a coordinated disclosure policy).",
     "Frameworks: OWASP SAMM for maturity, OWASP ASVS for requirements, NIST SSDF (SP 800-218)."
    ],
    "examples": [
     "Changes require an approved review and passing security tests before merging.",
     "Automatic pull requests for vulnerable dependencies.",
     "Secret scanning before code is committed."
    ],
    "tech": [
     [
      "Static analysis (SAST)",
      "GitHub CodeQL, Semgrep, SonarQube, Checkmarx"
     ],
     [
      "Dependencies (SCA)",
      "Snyk, Dependabot, Mend; OWASP Dependency-Check and Dependency-Track (open source)"
     ],
     [
      "Secrets",
      "GitHub secret scanning, gitleaks, TruffleHog"
     ],
     [
      "Dynamic analysis and IaC",
      "OWASP ZAP, Burp Suite; Checkov, Trivy"
     ]
    ],
    "targets": "",
    "refs": "CIS 16.1–16.14 · ISO/IEC 27001:2022 A.8.25–A.8.31 · NIST SP 800-218 · OWASP SAMM and ASVS"
   }
  },
  {
   "ref": "B06",
   "section": "B – ICT service supplementary",
   "control": "18 – Penetration Testing",
   "safeguards": "18.1, 18.2",
   "ig": "IG2",
   "topic": "Penetration testing",
   "question": "Are the systems used to deliver the services subject to independent penetration testing at least annually, with findings tracked to remediation?",
   "evidence": "Latest penetration test executive summary or attestation letter; remediation status of findings.",
   "critical": false,
   "threat": "T1190 Exploit Public-Facing Application – validates real exposure",
   "guidance": {
    "practice": [
     "Independent penetration tests are carried out at least annually and after major changes (CIS 18.2, 18.5).",
     "The scope covers internet-facing systems, applications, cloud configuration and, where relevant, internal networks and the identity infrastructure (AD).",
     "Testers are qualified, e.g. from CREST-accredited companies or with certifications such as OSCP, OSWE or GPEN, and follow a recognised methodology (OWASP WSTG, PTES).",
     "Findings are remediated and retested (CIS 18.3), and the customer receives a summary.",
     "Mature organisations complement this with bug bounty programmes or red team exercises. The financial sector is subject to threat-led penetration testing (TLPT) under DORA."
    ],
    "examples": [
     "An annual external and internal test, plus application tests before major releases.",
     "Findings become tickets with deadlines under the vulnerability process, and retesting takes place within 90 days.",
     "Ongoing checks of AD hygiene between tests."
    ],
    "tech": [
     [
      "Providers",
      "Independent penetration testing firms, preferably CREST-accredited"
     ],
     [
      "Tools",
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
   "section": "C – Threat-informed additions",
   "control": "10 – Malware Defenses",
   "safeguards": "10.1, 10.2 (10.7 IG2)",
   "ig": "IG1",
   "topic": "Endpoint detection and response",
   "question": "Is endpoint detection and response (EDR) or behaviour-based anti-malware deployed on all servers and end-user devices used to deliver the services, with tamper protection enabled and alerts handled around the clock?",
   "evidence": "EDR product and coverage (% of servers and endpoints); tamper protection setting; who responds to alerts and when (in-house SOC or MDR, 24/7?).",
   "critical": true,
   "threat": "T1055 Process Injection (Picus #1), T1059 Command and Scripting Interpreter, T1562 Impair Defenses, T1036 Masquerading, T1547 Autostart, T1047 WMI, T1027 Obfuscation",
   "guidance": {
    "practice": [
     "EDR covers 100% of devices: Windows, macOS, Linux, servers and virtual desktops. Unprotected devices are where attackers hide.",
     "The protection runs in blocking mode, not just alert mode.",
     "Tamper protection is enabled so that neither attackers nor local administrators can disable or uninstall the agent (protection against MITRE T1562).",
     "Attack surface reduction rules are enabled, e.g. preventing Office applications from launching other programs, along with in-memory credential protection (Credential Guard, LSA protection).",
     "Alerts are handled 24/7 by staff with authority to isolate devices.",
     "Devices that have stopped reporting are detected and followed up."
    ],
    "examples": [
     "EDR is rolled out via MDM. Devices without active EDR are denied access through conditional access.",
     "Attack surface reduction rules run in audit mode for two weeks and then in blocking mode.",
     "Under an agreed playbook, the MDR provider may isolate devices at night without prior approval."
    ],
    "tech": [
     [
      "EDR/XDR",
      "Microsoft Defender for Endpoint, CrowdStrike Falcon, SentinelOne Singularity, Sophos Intercept X, ESET PROTECT, WithSecure, Palo Alto Cortex XDR, Trend Vision One"
     ],
     [
      "Complements",
      "Wazuh (open source), Velociraptor for investigation"
     ],
     [
      "Validation",
      "Atomic Red Team; MITRE ATT&CK Evaluations as one of several inputs"
     ]
    ],
    "targets": "Suggested: at least 99% of devices have an active, up-to-date agent; critical alerts handled within the agreed time 24/7.",
    "refs": "CIS 10.1–10.2, 10.7 · ISO/IEC 27001:2022 A.8.7 · MITRE ATT&CK M1040, M1049"
   }
  },
  {
   "ref": "C02",
   "section": "C – Threat-informed additions",
   "control": "6 – Access Control Management",
   "safeguards": "6.5 (phishing-resistant MFA goes beyond the CIS baseline)",
   "ig": "IG1",
   "topic": "Phishing-resistant MFA and reset verification",
   "question": "Is phishing-resistant MFA (e.g. FIDO2 security keys or passkeys) required for administrative and remote access, and does your service desk verify identity reliably before resetting passwords or MFA?",
   "evidence": "MFA methods allowed per account type; service desk identity verification procedure for password and MFA resets.",
   "critical": false,
   "threat": "T1078.004 Cloud Accounts; T1621 MFA Request Generation; T1566.004 Spearphishing Voice",
   "guidance": {
    "practice": [
     "Administrators and remote access use phishing-resistant MFA: FIDO2 keys, device-bound passkeys, Windows Hello for Business or certificate-based authentication. Other users follow in stages.",
     "Weaker methods are blocked for accounts that have phishing-resistant MFA, so that an attacker cannot downgrade to a weaker method.",
     "Registering new MFA methods requires an existing strong method or verified identity.",
     "The service desk never resets passwords or MFA based on a phone call alone. Identity is verified with, e.g., Swedish e-ID, a video call with ID, a call back to a registered number or manager approval.",
     "Temporary one-time codes (e.g. Temporary Access Pass) are used instead of disabling MFA, and resets for privileged accounts raise alerts."
    ],
    "examples": [
     "Two FIDO2 keys per administrator, one of them a securely stored spare.",
     "Conditional access requires the phishing-resistant MFA authentication strength for admin roles and remote access.",
     "A self-service portal where the user authenticates with e-ID before a reset."
    ],
    "tech": [
     [
      "FIDO2 and passkeys",
      "YubiKey, Feitian, Token2, Google Titan; Windows Hello for Business; device-bound passkeys in Microsoft Authenticator"
     ],
     [
      "Identity provider",
      "Microsoft Entra ID (authentication strengths), Okta FastPass, Google Workspace"
     ],
     [
      "Identity verification",
      "Microsoft Entra Verified ID, Swedish e-ID (e.g. BankID, Freja) via an identity platform"
     ]
    ],
    "targets": "",
    "refs": "CIS 6.3–6.5 · CISA: Implementing Phishing-Resistant MFA · NIST SP 800-63B · MITRE ATT&CK M1032"
   }
  },
  {
   "ref": "C03",
   "section": "C – Threat-informed additions",
   "control": "7 – Continuous Vulnerability Management",
   "safeguards": "7.2, 7.7 (7.7 IG2)",
   "ig": "IG1",
   "topic": "Exploitation-driven patching",
   "question": "Do you prioritise remediation by known exploitation (e.g. CISA KEV, EPSS), with fixed timeframes for internet-facing systems, and do you regularly scan your external attack surface for exposed services?",
   "evidence": "Remediation timeframes for known-exploited vulnerabilities on internet-facing systems; external attack surface scanning method and frequency.",
   "critical": false,
   "threat": "T1190 Exploit Public-Facing Application; T1133 External Remote Services; ENISA ETL 2026 recommends KEV/EPSS prioritisation",
   "guidance": {
    "practice": [
     "Order of priority: (1) known exploited vulnerabilities (CISA KEV) in internet-facing systems, (2) KEV in internal systems, (3) high probability of exploitation (EPSS) in exposed systems, (4) others by severity and criticality. ENISA ETL 2026 recommends prioritising by observed exploitation rather than CVSS alone.",
     "Particular focus on edge devices (VPN, firewalls, file transfer services, e-mail gateways), which are often exploited.",
     "The external attack surface is discovered continuously, including forgotten systems and subdomains.",
     "Administrative interfaces are never exposed to the internet.",
     "An emergency procedure exists for when no patch is available: temporary measures such as disabling the feature, adding a WAF rule or isolating the system."
    ],
    "examples": [
     "Vulnerability data is enriched automatically with KEV and EPSS; KEV findings in exposed systems page the on-call engineer.",
     "Weekly external scanning is compared with the asset register to find unknown systems.",
     "Notifications from CERT-SE ANTS are handled as high-priority tickets."
    ],
    "tech": [
     [
      "External attack surface",
      "Microsoft Defender EASM, Censys, runZero, Tenable Attack Surface Management, Shodan Monitor, CERT-SE ANTS (free)"
     ],
     [
      "Prioritisation",
      "CISA KEV, FIRST EPSS, SSVC; supported in Tenable, Qualys, Rapid7 and Defender Vulnerability Management"
     ],
     [
      "Temporary protection",
      "Cloudflare, Azure WAF, AWS WAF; Coraza and ModSecurity (open source)"
     ]
    ],
    "targets": "Suggested: KEV in internet-facing systems within 72 hours, other KEV within 14 days. ENISA ETL 2026 gives 43 days as the current median time to remediate, which is too slow.",
    "refs": "CIS 7.2, 7.7 · ENISA Threat Landscape 2026 · CISA BOD 22-01 · FIRST EPSS · MITRE ATT&CK M1051, M1016"
   }
  },
  {
   "ref": "C04",
   "section": "C – Threat-informed additions",
   "control": "8 – Audit Log Management",
   "safeguards": "8.2, 8.11 (8.11 IG2)",
   "ig": "IG1",
   "topic": "Cloud and Microsoft 365 tenant security",
   "question": "In cloud and SaaS tenants used for the services (e.g. Microsoft 365, Google Workspace, AWS, Azure), are audit logs enabled and monitored, are external email auto-forwarding and suspicious mailbox rules blocked or alerted on, and is access to cloud storage restricted and logged?",
   "evidence": "Tenant audit log settings and retention; auto-forwarding policy; alerting on mailbox rules and bulk downloads from cloud storage.",
   "critical": false,
   "threat": "T1078.004 Cloud Accounts; T1114.003 Email Forwarding Rule; T1564.008 Email Hiding Rules; T1530 Data from Cloud Storage",
   "guidance": {
    "practice": [
     "Cloud environments follow a recognised baseline (CIS Microsoft 365 Foundations Benchmark, CISA SCuBA, CIS AWS/Azure/GCP Foundations) and compliance is measured continuously.",
     "Audit logs (Microsoft 365 Unified Audit Log, Entra ID, AWS CloudTrail, Azure Activity Log) are enabled and exported to the SIEM.",
     "Automatic forwarding of e-mail to external addresses is blocked, and new inbox rules that forward, delete or hide e-mail raise alerts (MITRE T1114.003, T1564.008).",
     "Users cannot approve third-party (OAuth) apps themselves; this requires administrator approval.",
     "External sharing and anonymous links are restricted. Public access to cloud storage is blocked (e.g. S3 Block Public Access).",
     "Mass downloads from file storage raise alerts (MITRE T1530)."
    ],
    "examples": [
     "ScubaGear or Maester runs weekly and deviations become tickets.",
     "The Exchange Online outbound spam policy turns automatic forwarding off.",
     "An AWS organisation policy prevents CloudTrail from being disabled."
    ],
    "tech": [
     [
      "Microsoft 365",
      "Microsoft Secure Score, CISA ScubaGear, Maester (open source), Microsoft Defender for Cloud Apps, Microsoft Purview"
     ],
     [
      "Cloud security (CSPM)",
      "Microsoft Defender for Cloud, Wiz, Prisma Cloud, Orca; Prowler and ScoutSuite (open source)"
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
   "section": "C – Threat-informed additions",
   "control": "13 – Network Monitoring and Defense",
   "safeguards": "13.1 (IG2), 3.13 (IG3)",
   "ig": "IG2",
   "topic": "Exfiltration detection",
   "question": "Do you detect and limit large or unusual outbound data transfers from systems holding our data (e.g. egress filtering, DLP, alerts on uploads to unapproved cloud services)?",
   "evidence": "Egress filtering approach; DLP or exfiltration alerting in place; example alert use cases.",
   "critical": false,
   "threat": "T1041 Exfiltration Over C2 Channel; T1567 Exfiltration Over Web Service; ENISA ETL 2026: exfiltration in ~73% of ransomware cases",
   "guidance": {
    "practice": [
     "Servers do not reach the internet directly; outbound traffic goes via a proxy or firewall with an allow-list (default deny).",
     "A web proxy or SSE service blocks unapproved cloud storage services and file transfer tools.",
     "DLP protects classified information (see A03).",
     "Unusual data volumes per user and server raise alerts, based on normal behaviour.",
     "EDR alerts on known exfiltration patterns, e.g. rclone, or large archives being created and then uploaded.",
     "DNS tunnelling is detected via DNS logging (see A16). ENISA ETL 2026 shows data exfiltration in about 73% of ransomware cases."
    ],
    "examples": [
     "DLP blocks uploads of Confidential data to unapproved domains.",
     "The firewall raises an alert when a server sends more than a set volume of data externally per day.",
     "CASB blocks personal cloud storage accounts."
    ],
    "tech": [
     [
      "SSE/SWG",
      "Zscaler Internet Access, Netskope, Palo Alto Prisma Access, Cloudflare One"
     ],
     [
      "DLP and CASB",
      "Microsoft Purview DLP, Microsoft Defender for Cloud Apps, Forcepoint, Netskope"
     ],
     [
      "Firewall",
      "Palo Alto, Fortinet, Check Point; Squid and Zeek (open source)"
     ]
    ],
    "targets": "",
    "refs": "CIS 3.13, 13.1 · ISO/IEC 27001:2022 A.8.12, A.8.20 · MITRE ATT&CK M1057, M1037, M1031"
   }
  },
  {
   "ref": "C06",
   "section": "C – Threat-informed additions",
   "control": "13 – Network Monitoring and Defense",
   "safeguards": "No direct CIS v8.1 safeguard",
   "ig": "–",
   "topic": "DDoS resilience",
   "question": "Are the internet-facing parts of the services protected against distributed denial-of-service (DDoS) attacks, and are availability commitments documented for such events?",
   "evidence": "DDoS protection service and scope; availability targets and response commitments during an attack.",
   "critical": false,
   "threat": "T1498 Network Denial of Service; ENISA ETL 2026: DDoS ~51% of recorded activity",
   "guidance": {
    "practice": [
     "Protection is layered. Volumetric attacks are handled upstream, at the operator or in a cloud-based scrubbing service, because an in-house firewall is not enough.",
     "The application layer is protected with CDN/WAF, rate limiting and bot protection.",
     "DNS is hosted with a high-capacity anycast provider, preferably with two providers.",
     "The architecture withstands load: autoscaling, caching and separation between critical functions (e.g. sign-in and APIs) and public web pages.",
     "An agreed playbook exists with contact paths to the operator and provider, decision mandates and customer communication.",
     "Availability commitments and metrics are in the SLA. ENISA ETL 2026 shows DDoS accounted for about 51% of recorded activity, mostly by hacktivists, with public administration the most affected."
    ],
    "examples": [
     "The website sits behind a CDN/WAF, and the origin server is reachable only from the CDN's addresses.",
     "The operator's DDoS service with automatic diversion during attacks.",
     "Rate limiting on APIs and sign-in; an annual exercise with the operator."
    ],
    "tech": [
     [
      "CDN/WAF and DDoS protection",
      "Cloudflare, Akamai, Imperva, Azure DDoS Protection and Front Door, AWS Shield Advanced and CloudFront, Google Cloud Armor"
     ],
     [
      "On-premises",
      "Netscout Arbor, operators' DDoS scrubbing services"
     ],
     [
      "DNS",
      "Anycast DNS from e.g. Cloudflare, NS1 or Netnod"
     ]
    ],
    "targets": "",
    "refs": "No direct CIS v8.1 safeguard · ISO/IEC 27001:2022 A.8.14, A.8.20 · ENISA Threat Landscape 2026 · MITRE ATT&CK M1037"
   }
  },
  {
   "ref": "C07",
   "section": "C – Threat-informed additions",
   "control": "16 – Application Software Security",
   "safeguards": "16.4, 16.5 (IG2)",
   "ig": "IG2",
   "topic": "Software supply chain",
   "question": "If software is developed or deployed as part of the services, do you keep an inventory (e.g. SBOM) of third-party components and verify their integrity and provenance before use? Answer N/A if not applicable.",
   "evidence": "SBOM practice; dependency scanning and integrity checks (e.g. signed packages, pinned versions, private registries).",
   "critical": false,
   "threat": "T1195.001 Compromise Software Dependencies and Development Tools; ENISA ETL 2026: tampered npm packages and libraries",
   "guidance": {
    "practice": [
     "An SBOM in a standard format (CycloneDX or SPDX) is produced for every release and stored so that new vulnerabilities can quickly be matched against the components.",
     "Dependencies are managed securely: pinned versions, a private package registry or proxy with approved packages, a cooling-off period for new package versions, and protection against typosquatting and dependency confusion.",
     "Integrity is verified: signatures and checksums are checked, and own artefacts are signed.",
     "The build environment is hardened, isolated and short-lived with restricted access. The SLSA framework provides maturity levels.",
     "Secrets in CI/CD are protected and rotated.",
     "CRA: since 11 September 2026, manufacturers of products with digital elements must report actively exploited vulnerabilities. Other requirements, including SBOM, apply from 11 December 2027."
    ],
    "examples": [
     "The build pipeline generates a CycloneDX SBOM that is uploaded to Dependency-Track, which alerts on new CVEs.",
     "npm and pip packages are fetched via an internal proxy.",
     "Container images are signed with cosign and the signature is verified at deployment."
    ],
    "tech": [
     [
      "SBOM",
      "Syft, CycloneDX tools, Microsoft SBOM Tool"
     ],
     [
      "Analysis",
      "OWASP Dependency-Track (open source), Anchore, Snyk, Mend"
     ],
     [
      "Package registries",
      "JFrog Artifactory, Sonatype Nexus, GitHub Packages"
     ],
     [
      "Signing and frameworks",
      "Sigstore/cosign, Notary; SLSA, OpenSSF Scorecard"
     ]
    ],
    "targets": "",
    "refs": "CIS 16.4–16.5 · NIST SP 800-218 · Cyber Resilience Act (EU) 2024/2847 · SLSA"
   }
  },
  {
   "ref": "D01",
   "section": "D – SOC and MDR services",
   "control": "15 – Service Provider Management",
   "safeguards": "15.4 · SOC-CMM Services",
   "ig": "–",
   "topic": "Service model and scope",
   "question": "Which service model do you offer (MDR, full SOC, co-managed or monitoring only), and what is included in the base service and what is an add-on (e.g. response, forensics, threat hunting, vulnerability management)?",
   "evidence": "Service description; list of what is included and what costs extra.",
   "critical": false,
   "threat": "Unclear scope leaves gaps during incidents – SOC-CMM 2026: the services domain has the lowest maturity (average 2.2)",
   "guidance": {
    "practice": [
     "The service description states clearly what is included: which sources are monitored, which actions the provider takes and what requires an add-on.",
     "MDR normally means the provider both detects and acts; monitoring only means the customer must act on alerts.",
     "The boundary with the customer's own IT operations and other providers is described, so that nothing falls between the cracks."
    ],
    "examples": [
     "Service catalogue with a base level and add-ons (e.g. forensics, threat hunting, vulnerability management) priced per add-on.",
     "Contract annex listing the systems and sources monitored."
    ],
    "tech": [
     [
      "Service models",
      "MDR, full SOC (SOC as a Service), co-managed SIEM/SOC, MSSP monitoring"
     ],
     [
      "Provider types",
      "Global MDR providers, Nordic and Swedish SOC providers, platform vendors' own services (e.g. Microsoft Defender Experts, CrowdStrike Falcon Complete)"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (Services domain) · MITRE 11 Strategies, strategies 1–2 · CIS 15.4"
   }
  },
  {
   "ref": "D02",
   "section": "D – SOC and MDR services",
   "control": "15 – Service Provider Management",
   "safeguards": "15.4 · SOC-CMM Business",
   "ig": "–",
   "topic": "Responsibilities and governance",
   "question": "Is there a documented allocation of responsibilities (RACI) between you and the customer for detection, decisions on actions and communication, and how are governance and reporting to the customer's management handled?",
   "evidence": "RACI matrix; template for monthly report and steering meetings.",
   "critical": false,
   "threat": "SOC-CMM 2026: effective governance is the hardest improvement area (39%)",
   "guidance": {
    "practice": [
     "A RACI matrix shows who detects, decides, acts and communicates for each type of event.",
     "Regular operational meetings (e.g. monthly) and steering meetings (e.g. quarterly) with the customer's security lead.",
     "Management reports are understandable to non-technical readers and show risk, trends and improvements."
    ],
    "examples": [
     "A shared case queue or portal where the customer sees all cases and their status.",
     "Quarterly review of coverage, metrics and the improvement plan."
    ],
    "tech": [
     [
      "Case management",
      "ServiceNow SecOps, Jira Service Management, the provider's customer portal"
     ],
     [
      "Governance",
      "The SOC-CMM Business domain as a checklist"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (Business domain) · MITRE 11 Strategies, strategy 1 · ISO/IEC 27001:2022 A.5.19–A.5.22"
   }
  },
  {
   "ref": "D03",
   "section": "D – SOC and MDR services",
   "control": "15 – Service Provider Management",
   "safeguards": "15.7",
   "ig": "IG2",
   "topic": "Exit and portability",
   "question": "Will detection rules, alert history, cases and logs be handed over to the customer in an open, machine-readable format when the contract ends, and within what time?",
   "evidence": "Exit plan; hand-over formats (e.g. Sigma, JSON, CSV); committed time.",
   "critical": true,
   "threat": "Lock-in – rules and history are needed to switch provider without losing capability",
   "guidance": {
    "practice": [
     "Rules, alert history, cases and logs are handed over in open formats when the contract ends.",
     "Rules developed for the customer belong to the customer or may be used freely by the customer after the contract ends.",
     "The exit plan sets out timings, formats and the provider's support when moving to a new provider."
    ],
    "examples": [
     "Rules exported as Sigma or in the platform's export format; cases and alerts as JSON or CSV.",
     "If the SIEM runs in the customer's own cloud tenant, the customer keeps data and rules automatically."
    ],
    "tech": [
     [
      "Open formats",
      "Sigma (rules), STIX/TAXII (threat information), JSON/CSV (cases and alerts)"
     ],
     [
      "Architecture",
      "SIEM in the customer's own tenant (e.g. Microsoft Sentinel, Google SecOps) with provider access"
     ]
    ],
    "targets": "Suggested: all material handed over within 30 days of the contract ending, at no extra cost.",
    "refs": "CIS 15.7 · ISO/IEC 27001:2022 A.5.20, A.5.23"
   }
  },
  {
   "ref": "D04",
   "section": "D – SOC and MDR services",
   "control": "17 – Incident Response Management",
   "safeguards": "8.11, 17.2 · SOC-CMM People",
   "ig": "IG2",
   "topic": "Around-the-clock monitoring",
   "question": "Are alerts monitored and handled 24/7, every day, by analysts who are able to act? Are subcontractors used for parts of the day, and if so which ones and where?",
   "evidence": "Staffing model by time of day; any subcontractors.",
   "critical": true,
   "threat": "M-Trends 2026: access is handed to the next threat actor in a median of 22 seconds",
   "guidance": {
    "practice": [
     "Alerts are monitored and handled 24/7, every day, by analysts with a mandate to act under agreed playbooks.",
     "\"24/7\" means staffed monitoring, not just an on-call phone or automatic e-mail.",
     "If shifts are outsourced to a subcontractor or other time zones (follow the sun), this is disclosed and approved by the customer."
    ],
    "examples": [
     "Three shifts with at least two analysts per shift plus an on-call incident lead.",
     "Alerts not acknowledged within the time limit are escalated automatically."
    ],
    "tech": [
     [
      "Monitoring and escalation",
      "SOAR with escalation rules; PagerDuty, Opsgenie or equivalent for on-call"
     ]
    ],
    "targets": "Suggested: staffed monitoring 24/7/365 as a minimum requirement.",
    "refs": "MITRE 11 Strategies, strategy 3 · CIS 8.11, 17.2"
   }
  },
  {
   "ref": "D05",
   "section": "D – SOC and MDR services",
   "control": "15 – Service Provider Management",
   "safeguards": "15.4",
   "ig": "–",
   "topic": "Analyst location and language",
   "question": "In which countries do the analysts and other staff with access to the customer's environment and data work, and can they communicate in Swedish during incidents?",
   "evidence": "List of SOC locations and countries; languages per shift.",
   "critical": false,
   "threat": "Data protection and access to staff who understand Swedish conditions in a crisis",
   "guidance": {
    "practice": [
     "The provider discloses the countries in which staff with access to the customer's environment and data work.",
     "In serious incidents, the customer can communicate in Swedish with the incident lead and analysts.",
     "Access from third countries has been assessed under the GDPR and any security protection requirements."
    ],
    "examples": [
     "A Swedish-speaking incident lead on call 24/7, even if initial triage takes place in English.",
     "Staff in third countries have access only to pseudonymised data or no access at all."
    ],
    "tech": [
     [
      "Access restriction",
      "Conditional access by country, pseudonymisation of logs, role-based access in the SIEM"
     ]
    ],
    "targets": "",
    "refs": "GDPR ch. V · Swedish Protective Security Act (2018:585) · CIS 15.4"
   }
  },
  {
   "ref": "D06",
   "section": "D – SOC and MDR services",
   "control": "15 – Service Provider Management",
   "safeguards": "15.4",
   "ig": "–",
   "topic": "Personnel security vetting",
   "question": "Do you carry out background checks on staff with access to customer environments, and can you sign a security protection agreement and use security-vetted staff if the customer's operations require it?",
   "evidence": "Background check procedure; experience of security protection agreements.",
   "critical": false,
   "threat": "T1078 Valid Accounts via an insider or compromised staff at the provider",
   "guidance": {
    "practice": [
     "Background checks on hiring for all staff with access to customer environments, as far as the law allows.",
     "The provider can sign a security protection agreement and use security-vetted staff when the customer carries out security-sensitive activities.",
     "Permissions are removed on the day staff leave."
    ],
    "examples": [
     "Checks of references, qualifications and, where permitted, criminal records.",
     "A dedicated team of security-vetted staff for customers with protective security requirements."
    ],
    "tech": [
     [
      "Guidance",
      "The Swedish Security Service's guidance on security-protected procurement and security vetting"
     ]
    ],
    "targets": "",
    "refs": "Swedish Protective Security Act (2018:585) · ISO/IEC 27001:2022 A.6.1, A.6.5"
   }
  },
  {
   "ref": "D07",
   "section": "D – SOC and MDR services",
   "control": "14 – Security Awareness and Skills Training",
   "safeguards": "14.9 · SOC-CMM People",
   "ig": "IG2",
   "topic": "Roles, staffing and skills",
   "question": "How is the SOC staffed (tier 1–3, detection engineering, threat intelligence, incident management), how many analysts handle the customer's cases, and how is dependency on key individuals managed?",
   "evidence": "Organisation chart; number of analysts per role; skills plan and certifications.",
   "critical": false,
   "threat": "SOC-CMM 2026: roles, training and dependency on individuals are weak areas",
   "guidance": {
    "practice": [
     "Clear roles: tier 1 (triage), tier 2–3 (investigation and response), detection engineering, threat intelligence and incident management.",
     "Staffing sufficient for the customer's size, with named contacts and deputies.",
     "A skills plan with regular training and exercises; knowledge is documented so that it does not sit with individuals."
    ],
    "examples": [
     "A named technical lead and deputy for each customer.",
     "A knowledge base with customer-specific notes on the environment, critical systems and contact paths."
    ],
    "tech": [
     [
      "Certifications",
      "GIAC (GCIH, GCFA, GCTI, GCDA), CompTIA CySA+, platform certifications (e.g. Microsoft SC-200)"
     ],
     [
      "Knowledge base",
      "Confluence, wiki or the provider's customer portal"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (People domain) · MITRE 11 Strategies, strategy 4 · CIS 14.9"
   }
  },
  {
   "ref": "D08",
   "section": "D – SOC and MDR services",
   "control": "8 – Audit Log Management",
   "safeguards": "8.2, 8.5, 8.12",
   "ig": "IG2",
   "topic": "Log sources included",
   "question": "Which log sources are included as standard (e.g. EDR, Entra ID, Microsoft 365, cloud platforms, firewall, DNS, proxy, VPN, OT), and how long does it take to onboard a new source?",
   "evidence": "List of supported sources; onboarding time; cost of new sources.",
   "critical": false,
   "threat": "T1078.004 Cloud Accounts, T1114.003 Email Forwarding Rule – require identity and cloud logs",
   "guidance": {
    "practice": [
     "Identity, e-mail and cloud platforms are included as standard; many of today's attacks happen there.",
     "EDR from all servers and endpoints, plus DNS, proxy or SSE, VPN and firewall.",
     "OT environments, SaaS services and in-house systems can be onboarded with a documented method and time."
    ],
    "examples": [
     "Standard package: EDR, Entra ID, Microsoft 365, Azure/AWS, firewall, DNS; add-ons for OT and in-house applications.",
     "A new source is onboarded within 10 working days with standard rules enabled."
    ],
    "tech": [
     [
      "SIEM",
      "Microsoft Sentinel, Splunk, Elastic Security, Google SecOps, LogPoint, IBM QRadar; Wazuh (open source)"
     ],
     [
      "Collection",
      "Microsoft Defender XDR, Cribl, Fluent Bit, Logstash, Windows Event Forwarding"
     ],
     [
      "OT",
      "Nozomi Networks, Claroty, Microsoft Defender for IoT"
     ]
    ],
    "targets": "",
    "refs": "CIS 8.2, 8.5, 8.12 · MCFFS 2026:11 ch. 4 (security logging)"
   }
  },
  {
   "ref": "D09",
   "section": "D – SOC and MDR services",
   "control": "8 – Audit Log Management",
   "safeguards": "8.2, 8.9",
   "ig": "IG2",
   "topic": "Log pipeline health monitoring",
   "question": "Is the health of log pipelines monitored, so that a source that stops sending data or sends abnormally little raises an alert and is fixed within an agreed time?",
   "evidence": "Description of the monitoring; alert thresholds; example report.",
   "critical": true,
   "threat": "T1562.002/.008 Disable Windows Event Logging / Disable Cloud Logs (Impair Defenses, Picus 2026 top 10)",
   "guidance": {
    "practice": [
     "Each log source has an expected volume; deviations and silent sources raise alerts automatically.",
     "A source that stops sending data is treated as a possible security event, because attackers often disable logging (MITRE T1562).",
     "The customer receives ongoing reports on log source availability."
    ],
    "examples": [
     "Alert if a source has not reported for 1 hour (critical sources) or 24 hours (other sources).",
     "Monthly report with availability per source."
    ],
    "tech": [
     [
      "Health monitoring",
      "Built-in SIEM features (e.g. Sentinel Data Collection Health, Splunk Monitoring Console), Cribl, custom rules"
     ]
    ],
    "targets": "Suggested: a silent critical source raises an alert within 1 hour; availability at least 99% per month.",
    "refs": "CIS 8.2, 8.9 · MITRE ATT&CK T1562.002, T1562.008 · MCFFS 2026:11 ch. 4"
   }
  },
  {
   "ref": "D10",
   "section": "D – SOC and MDR services",
   "control": "8 – Audit Log Management",
   "safeguards": "8.10",
   "ig": "IG2",
   "topic": "Retention and ownership",
   "question": "How long are logs searchable and archived, who owns the logs and the analysis results, and how is personal data in logs handled under the GDPR?",
   "evidence": "Retention periods; data processing agreement; deletion procedure.",
   "critical": false,
   "threat": "M-Trends 2026: median dwell time 14 days – investigations need history",
   "guidance": {
    "practice": [
     "Logs are searchable for at least 90 days and archived for at least 12 months, or as the customer requires.",
     "The customer owns its logs and analysis results; the provider processes them as a data processor.",
     "A data processing agreement is in place, and logs are deleted as agreed."
    ],
    "examples": [
     "Hot storage for 90 days in the SIEM and cold storage for 12 months in immutable object storage.",
     "Logs are kept in the customer's own cloud tenant, which simplifies ownership and exit."
    ],
    "tech": [
     [
      "Storage",
      "The SIEM platform's archive feature, Azure Data Explorer, S3/Blob with Object Lock"
     ]
    ],
    "targets": "Suggested: 90 days searchable and 12 months archived.",
    "refs": "CIS 8.10 · GDPR art. 5, 28 · MCFFS 2026:11 ch. 4"
   }
  },
  {
   "ref": "D11",
   "section": "D – SOC and MDR services",
   "control": "3 – Data Protection",
   "safeguards": "3.7 · GDPR ch. V",
   "ig": "IG2",
   "topic": "Storage location and third countries",
   "question": "Where are the customer's logs and alerts stored and processed (including backups and support access)? Does everything take place within the EU/EEA, and how is the risk of disclosure to authorities in third countries handled?",
   "evidence": "Data centres and regions; list of sub-processors; transfer impact assessment (TIA).",
   "critical": true,
   "threat": "GDPR chapter V and disclosure to third countries – logs contain large amounts of personal data",
   "guidance": {
    "practice": [
     "Logs, alerts, backups and support access are within the EU/EEA, or the transfer to a third country has been assessed and is lawful.",
     "The risk of disclosure to authorities in third countries (e.g. via US parent companies) has been assessed in a transfer impact assessment.",
     "The customer is informed in advance of new sub-processors and new storage locations."
    ],
    "examples": [
     "SIEM in an EU region, with EU-based support and key management under the customer's control.",
     "A transfer impact assessment (TIA) and list of sub-processors are attached to the tender."
    ],
    "tech": [
     [
      "EU storage",
      "EU Data Boundary (Microsoft), EU regions at AWS and Google Cloud, European SIEM and SOC providers"
     ],
     [
      "Customer control",
      "Customer-managed keys (BYOK/HYOK), pseudonymisation"
     ]
    ],
    "targets": "",
    "refs": "GDPR ch. V · EDPB Recommendations 01/2020 · CIS 3.7"
   }
  },
  {
   "ref": "D12",
   "section": "D – SOC and MDR services",
   "control": "13 – Network Monitoring and Defense",
   "safeguards": "13.1 · SOC-CMM Technology",
   "ig": "IG2",
   "topic": "MITRE ATT&CK coverage",
   "question": "Describe your detection coverage against MITRE ATT&CK per tactic and platform for an environment comparable to the customer's, and how coverage is measured and kept up to date.",
   "evidence": "Coverage matrix (e.g. ATT&CK Navigator layer); measurement method.",
   "critical": false,
   "threat": "SOC-CMM 2026: reported ATT&CK coverage averages 60% – can be checked against the Detection coverage dashboard",
   "guidance": {
    "practice": [
     "Coverage is reported per ATT&CK tactic and platform, not as a single percentage.",
     "It is clear which data sources each rule requires, so that the customer sees the coverage that actually applies in its own environment.",
     "Coverage is kept up to date and can be checked, e.g. against public rule sets as in the Detection coverage dashboard on AOF-Tracker."
    ],
    "examples": [
     "An ATT&CK Navigator layer showing rules per technique, updated quarterly.",
     "Comparison of the provider's coverage with public rule sources for the same SIEM."
    ],
    "tech": [
     [
      "Visualisation",
      "MITRE ATT&CK Navigator, DeTT&CT (open source)"
     ],
     [
      "Verification",
      "The Detection coverage dashboard on AOF-Tracker, public rule sets (Sigma, Elastic, Splunk)"
     ]
    ],
    "targets": "",
    "refs": "MITRE ATT&CK · MITRE 11 Strategies, strategy 7 · SOC-CMM (Technology domain)"
   }
  },
  {
   "ref": "D13",
   "section": "D – SOC and MDR services",
   "control": "13 – Network Monitoring and Defense",
   "safeguards": "13.1",
   "ig": "IG2",
   "topic": "Priority attack techniques",
   "question": "How do you detect the most common attack techniques: hijacked cloud accounts (T1078.004), scripting (T1059), inbox rules (T1114.003, T1564.008), ClickFix (T1204.004), process injection (T1055) and defences being disabled (T1562)?",
   "evidence": "Rule or use case per technique; data sources required.",
   "critical": false,
   "threat": "Red Canary 2026 and Picus 2026: the most common techniques",
   "guidance": {
    "practice": [
     "There are rules or use cases for the techniques most often seen in real incidents.",
     "Hijacked cloud accounts are detected with risk-based sign-in analysis, impossible travel and suspicious token use.",
     "Inbox rules that forward, delete or hide e-mail, ClickFix patterns (PowerShell or mshta started from a browser) and disabled defences raise high-priority alerts."
    ],
    "examples": [
     "Alert when a new inbox rule sends e-mail externally or moves e-mail to archive or RSS folders.",
     "Alert when EDR, logging or Defender protection is disabled or uninstalled."
    ],
    "tech": [
     [
      "Rule sources",
      "Sigma, Microsoft Sentinel Content Hub, Elastic detection rules, Splunk Security Content, Red Canary report recommendations"
     ]
    ],
    "targets": "",
    "refs": "Red Canary Threat Detection Report 2026 · Picus Red Report 2026 · MITRE ATT&CK"
   }
  },
  {
   "ref": "D14",
   "section": "D – SOC and MDR services",
   "control": "13 – Network Monitoring and Defense",
   "safeguards": "13.1",
   "ig": "IG3",
   "topic": "AI-driven and agentic attacks",
   "question": "How do you detect and handle fast, automated attack chains and tools from agentic offensive frameworks (e.g. ARTEX, PentAGI, HexStrike)?",
   "evidence": "Examples of rules, behavioural thresholds and response times for automated attacks.",
   "critical": false,
   "threat": "AOF-Tracker: agentic offensive frameworks (ARTEX and others) automate entire attack chains",
   "guidance": {
    "practice": [
     "Detection is based on behaviour and timing patterns, not only signatures, because agentic frameworks vary tools and code.",
     "Thresholds for abnormally fast chains: reconnaissance, exploitation and lateral movement within minutes.",
     "The provider follows the development of agentic offensive frameworks and turns it into rules."
    ],
    "examples": [
     "A correlation rule for many different techniques from the same source within a short time.",
     "Monitoring of published indicators and rules for frameworks such as ARTEX, PentAGI and HexStrike, e.g. via AOF-Tracker."
    ],
    "tech": [
     [
      "Sources",
      "AOF-Tracker (daily issues with rules, thresholds and indicators), ThreatDefence agentic-attack-detections"
     ],
     [
      "Technology",
      "UEBA, SIEM correlation rules, EDR with behavioural analysis"
     ]
    ],
    "targets": "",
    "refs": "AOF-Tracker · M-Trends 2026 · MITRE ATT&CK"
   }
  },
  {
   "ref": "D15",
   "section": "D – SOC and MDR services",
   "control": "8 – Audit Log Management",
   "safeguards": "8.11 · SOC-CMM Process",
   "ig": "IG2",
   "topic": "Detection engineering",
   "question": "Are detection rules managed as code, with version control, peer review, testing before deployment and regular validation against simulated attacks (e.g. Atomic Red Team)?",
   "evidence": "Description of the rule lifecycle; example test results.",
   "critical": false,
   "threat": "SOC-CMM 2026: detection engineering is the most requested topic (64%), and maturity is polarised",
   "guidance": {
    "practice": [
     "Rules are managed as code in version control, with peer review before deployment.",
     "Each rule is tested against simulated attacks before deployment and validated regularly afterwards.",
     "Rules carry metadata: ATT&CK technique, data source, expected false positive level and owner."
    ],
    "examples": [
     "A Git repository with rules in Sigma or platform format, and CI/CD that checks syntax and runs test cases.",
     "Monthly Atomic Red Team runs that verify alerts fire."
    ],
    "tech": [
     [
      "Rules as code",
      "Sigma, pySigma, Git, CI/CD (GitHub Actions, GitLab CI)"
     ],
     [
      "Validation",
      "Atomic Red Team, MITRE Caldera (open source), breach and attack simulation (BAS) platforms"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM 2026 (detection engineering) · MITRE 11 Strategies, strategy 7"
   }
  },
  {
   "ref": "D16",
   "section": "D – SOC and MDR services",
   "control": "13 – Network Monitoring and Defense",
   "safeguards": "7.2, 13.1",
   "ig": "IG2",
   "topic": "From new threat to rule",
   "question": "How long does it take from a new attack technique or an actively exploited vulnerability (CISA KEV) becoming known until a rule or hunt is live in the customer's environment?",
   "evidence": "Process and target time to new rule; example from the last quarter.",
   "critical": false,
   "threat": "T1190 Exploit Public-Facing Application – ENISA ETL 2026: exploitation ~60% of known intrusion vectors",
   "guidance": {
    "practice": [
     "There is a process to track new techniques and actively exploited vulnerabilities and quickly produce rules or hunts.",
     "Critical threats (e.g. a new KEV in systems the customer runs) are handled within days, not weeks.",
     "The customer is told what has been done in response to a new threat."
    ],
    "examples": [
     "Daily review of CISA KEV, CERT-SE and vendor security bulletins.",
     "A targeted hunt in the customer's environment within 24 hours of a critical CERT-SE alert."
    ],
    "tech": [
     [
      "Sources",
      "CISA KEV, CERT-SE, NCSC, FIRST EPSS, AOF-Tracker CTI monitoring"
     ]
    ],
    "targets": "Suggested: a rule or targeted hunt within 72 hours for actively exploited vulnerabilities in the customer's environment.",
    "refs": "ENISA Threat Landscape 2026 · CISA KEV · CIS 7.2"
   }
  },
  {
   "ref": "D17",
   "section": "D – SOC and MDR services",
   "control": "8 – Audit Log Management",
   "safeguards": "8.11",
   "ig": "IG2",
   "topic": "Use of collected data",
   "question": "What share of the collected log sources is actively used in detection rules, and how do you identify sources that are collected without being used?",
   "evidence": "Share of sources with active rules; latest review.",
   "critical": false,
   "threat": "SOC-CMM 2026: globally only about half of the telemetry collected is used for detection",
   "guidance": {
    "practice": [
     "Each collected source is used by at least one rule, hunt or investigation procedure, or the reason for collecting it is documented.",
     "Collection without use is reviewed, because it costs money without providing protection."
    ],
    "examples": [
     "Quarterly report of sources and number of active rules per source."
    ],
    "tech": [
     [
      "Analysis",
      "SIEM usage statistics, DeTT&CT for data sources"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM 2026 · CIS 8.11"
   }
  },
  {
   "ref": "D18",
   "section": "D – SOC and MDR services",
   "control": "17 – Incident Response Management",
   "safeguards": "17.2, 17.3",
   "ig": "IG1",
   "topic": "Alert response times",
   "question": "What response times apply to alerts by severity (triage, contact with the customer, action), and how are they followed up?",
   "evidence": "Contract template with response times; follow-up for the last 6 months.",
   "critical": true,
   "threat": "M-Trends 2026: access is handed over in a median of 22 seconds – response time determines the damage",
   "guidance": {
    "practice": [
     "Response times are set by severity for triage, contact with the customer and first action.",
     "Response times are measured and reported, and deviations are explained.",
     "Response times apply 24/7, not only during office hours."
    ],
    "examples": [
     "Critical: triage within 15 minutes, phone contact within 30 minutes. High: within 1 hour. Medium: within 4 hours.",
     "Monthly report with compliance per severity."
    ],
    "tech": [
     [
      "Measurement",
      "Timestamps from SOAR and case management systems"
     ]
    ],
    "targets": "Suggested: critical alerts triaged within 15 minutes and the customer contacted within 30 minutes, 24/7.",
    "refs": "MITRE 11 Strategies · CIS 17.2–17.3"
   }
  },
  {
   "ref": "D19",
   "section": "D – SOC and MDR services",
   "control": "17 – Incident Response Management",
   "safeguards": "17.4",
   "ig": "IG2",
   "topic": "Authority to act",
   "question": "May your analysts take actions under agreed playbooks without first asking the customer, e.g. isolate devices, disable accounts and revoke sessions? How are the actions documented and reversed?",
   "evidence": "Playbooks with decision mandates; example action log.",
   "critical": true,
   "threat": "T1486 Data Encrypted for Impact – timely isolation limits spread",
   "guidance": {
    "practice": [
     "Agreed playbooks state which actions the provider may take directly, e.g. isolate endpoints, disable accounts and revoke sessions.",
     "Actions against critical servers or production require the customer's approval, unless otherwise agreed.",
     "All actions are logged and can be reversed."
    ],
    "examples": [
     "Endpoint isolation via EDR and account disablement and session revocation in Entra ID without prior contact; the customer is informed immediately afterwards.",
     "A list of excluded systems where only the customer decides."
    ],
    "tech": [
     [
      "Actions",
      "EDR isolation (Defender, CrowdStrike, SentinelOne), Entra ID/Okta (disable, revoke sessions), SOAR workflows"
     ]
    ],
    "targets": "",
    "refs": "CIS 17.4 · NIST SP 800-61 Rev. 3"
   }
  },
  {
   "ref": "D20",
   "section": "D – SOC and MDR services",
   "control": "8 – Audit Log Management",
   "safeguards": "8.11",
   "ig": "IG2",
   "topic": "False positives and tuning",
   "question": "How is the false positive rate measured and reduced, how often are rules tuned to the customer's environment, and how is this agreed with the customer?",
   "evidence": "False positive rate for the last quarter; tuning procedure.",
   "critical": false,
   "threat": "Alert fatigue causes real alerts to be missed",
   "guidance": {
    "practice": [
     "The false positive rate is measured per rule and followed up.",
     "Rules are tuned to the customer's environment during onboarding and continuously thereafter.",
     "Exceptions are documented with a justification and reviewed regularly."
    ],
    "examples": [
     "An onboarding phase of 4–8 weeks with tuning before full operation.",
     "Quarterly review of the rules that produce the most false positives."
    ],
    "tech": [
     [
      "Measurement",
      "SIEM and SOAR statistics, case classification (true/false positive)"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (Process domain) · CIS 8.11"
   }
  },
  {
   "ref": "D21",
   "section": "D – SOC and MDR services",
   "control": "17 – Incident Response Management",
   "safeguards": "17.4",
   "ig": "IG2",
   "topic": "Playbooks",
   "question": "Are there documented playbooks for at least ransomware, account takeover, data leakage, insider threats and DDoS, and are they adapted to the customer's environment?",
   "evidence": "List of playbooks; example of an adapted playbook.",
   "critical": false,
   "threat": "ENISA ETL 2026: ransomware, data leakage and DDoS dominate",
   "guidance": {
    "practice": [
     "Playbooks exist for the most common scenarios and are adapted to the customer's environment and contact paths.",
     "The playbooks set out roles, decision mandates, communication and recovery.",
     "The playbooks are exercised and updated after exercises and real incidents."
    ],
    "examples": [
     "Account takeover playbook: disable the account, revoke sessions, reset MFA, review inbox rules and OAuth apps, search for similar sign-ins.",
     "Ransomware playbook: isolate, preserve evidence, protect backups, inform the customer according to the escalation list."
    ],
    "tech": [
     [
      "Templates",
      "NIST SP 800-61 Rev. 3, CISA playbooks, SOAR platform templates"
     ]
    ],
    "targets": "",
    "refs": "CIS 17.4 · NIST SP 800-61 Rev. 3"
   }
  },
  {
   "ref": "D22",
   "section": "D – SOC and MDR services",
   "control": "17 – Incident Response Management",
   "safeguards": "17.2, 17.3",
   "ig": "IG1",
   "topic": "Notification and incident reporting",
   "question": "Is the customer notified quickly enough to submit an early warning within 24 hours and an incident notification within 72 hours under the Swedish Cybersecurity Act (NIS2), and to report personal data breaches to the supervisory authority within 72 hours? Does the customer receive input for the final report?",
   "evidence": "Committed notification time; incident report template.",
   "critical": true,
   "threat": "Swedish Cybersecurity Act (NIS2): early warning 24 h, incident notification 72 h, final report one month; GDPR art. 33: 72 h",
   "guidance": {
    "practice": [
     "The customer is notified of a suspected significant incident quickly enough to submit an early warning to the NCSC within 24 hours.",
     "The provider prepares input for the incident notification (72 hours) and the final report (one month) under the Swedish Cybersecurity Act.",
     "Personal data breaches are reported so that the customer can notify the supervisory authority (IMY) within 72 hours."
    ],
    "examples": [
     "Phone and e-mail to the customer's contact list within 1 hour of a suspected significant incident.",
     "An incident report template that follows the NCSC reporting form."
    ],
    "tech": [
     [
      "Reporting",
      "The NCSC reporting service, IMY's e-service for personal data breaches"
     ]
    ],
    "targets": "Suggested: the customer is notified within 1 hour of a suspected significant incident.",
    "refs": "Swedish Cybersecurity Act (2025:1506) · GDPR art. 33 · CIS 17.2–17.3"
   }
  },
  {
   "ref": "D23",
   "section": "D – SOC and MDR services",
   "control": "17 – Incident Response Management",
   "safeguards": "17.8 · SOC-CMM Services",
   "ig": "IG2",
   "topic": "Forensics and evidence preservation",
   "question": "Can you preserve evidence and carry out forensic analysis in serious incidents? Is this included in the service or does it require a separate incident response retainer?",
   "evidence": "Forensic capability and tools; retainer terms.",
   "critical": false,
   "threat": "T1070 Indicator Removal – evidence must be preserved before it disappears",
   "guidance": {
    "practice": [
     "The provider can preserve memory dumps, disk images and logs in a way that holds up as evidence.",
     "Forensic analysis is included or can be called off quickly via a retainer with agreed response times.",
     "The chain of custody for evidence is documented."
    ],
    "examples": [
     "Collection via EDR (live response) or tools such as Velociraptor within hours.",
     "A retainer with a 4-hour response time for on-site or remote analysis."
    ],
    "tech": [
     [
      "Forensics",
      "Velociraptor, KAPE, EDR live response, Magnet AXIOM, X-Ways"
     ]
    ],
    "targets": "",
    "refs": "CIS 17.8 · SOC-CMM (Services domain) · NIST SP 800-86"
   }
  },
  {
   "ref": "D24",
   "section": "D – SOC and MDR services",
   "control": "17 – Incident Response Management",
   "safeguards": "17.7",
   "ig": "IG2",
   "topic": "Joint exercises",
   "question": "Do you run joint exercises with the customer (e.g. tabletop and technical exercises), and how often?",
   "evidence": "Exercise plan; example of a post-exercise evaluation.",
   "critical": false,
   "threat": "SOC-CMM 2026: continuous improvement is one of the hardest areas (35%)",
   "guidance": {
    "practice": [
     "Joint tabletop exercises at least annually, preferably with the customer's management.",
     "Technical (purple team) exercises where attacks are simulated and detection and response are tested.",
     "Lessons learned are documented and lead to actions by both customer and provider."
    ],
    "examples": [
     "An annual tabletop exercise with a ransomware scenario, including reporting under the Swedish Cybersecurity Act.",
     "A half-yearly purple team exercise with a selection of ATT&CK techniques."
    ],
    "tech": [
     [
      "Exercises",
      "Exercise material from MSB/NCSC, Atomic Red Team, MITRE Caldera"
     ]
    ],
    "targets": "",
    "refs": "CIS 17.7 · SOC-CMM 2026"
   }
  },
  {
   "ref": "D25",
   "section": "D – SOC and MDR services",
   "control": "13 – Network Monitoring and Defense",
   "safeguards": "SOC-CMM Services",
   "ig": "–",
   "topic": "Threat intelligence",
   "question": "Which threat intelligence sources do you use, do they include sector-specific and Swedish coverage (e.g. CERT-SE, NCSC), and how is the intelligence turned into rules and hunts?",
   "evidence": "List of sources; example threat report to a customer.",
   "critical": false,
   "threat": "SOC-CMM 2026: threat intelligence is one of the least mature areas",
   "guidance": {
    "practice": [
     "Threat intelligence from several sources, including sector-specific and Swedish ones (CERT-SE, NCSC).",
     "Intelligence is turned into rules, hunts and reports to the customer, not just lists of indicators.",
     "The provider shares information with CERT-SE and relevant networks."
    ],
    "examples": [
     "A monthly threat report tailored to the customer's sector.",
     "Indicators imported automatically into the SIEM and EDR."
    ],
    "tech": [
     [
      "Platforms",
      "MISP and OpenCTI (open source), Recorded Future, Mandiant Threat Intelligence, Microsoft Defender Threat Intelligence"
     ],
     [
      "Swedish sources",
      "CERT-SE, NCSC, AOF-Tracker CTI monitoring"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (Services domain) · MITRE 11 Strategies, strategy 8"
   }
  },
  {
   "ref": "D26",
   "section": "D – SOC and MDR services",
   "control": "13 – Network Monitoring and Defense",
   "safeguards": "SOC-CMM Services",
   "ig": "–",
   "topic": "Threat hunting",
   "question": "Do you carry out hypothesis-driven threat hunting in the customer's environment, how often, and how are results and new rules resulting from hunts reported?",
   "evidence": "Hunting plan and frequency; example hunting report.",
   "critical": false,
   "threat": "SOC-CMM 2026: threat hunting is one of the least mature areas",
   "guidance": {
    "practice": [
     "Hunts start from hypotheses based on the threat landscape, not just random searching.",
     "Hunts are carried out regularly, e.g. monthly, and after major changes in the threat landscape.",
     "Results are reported to the customer, and findings lead to new rules."
    ],
    "examples": [
     "A monthly hunt with 2–3 hypotheses based on the current threat landscape.",
     "A hunting report with hypothesis, method, results and new rules."
    ],
    "tech": [
     [
      "Frameworks",
      "PEAK, TaHiTI"
     ],
     [
      "Tools",
      "KQL/SPL in the SIEM, Velociraptor, Jupyter notebooks"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (Services domain) · MITRE 11 Strategies, strategy 9"
   }
  },
  {
   "ref": "D27",
   "section": "D – SOC and MDR services",
   "control": "17 – Incident Response Management",
   "safeguards": "SOC-CMM Technology",
   "ig": "–",
   "topic": "Automation and human oversight",
   "question": "Which steps are automated (enrichment, triage, response), and where is there a human checkpoint before actions that affect the customer's operations?",
   "evidence": "Description of SOAR workflows; checkpoints.",
   "critical": false,
   "threat": "SOC-CMM 2026: SOAR (70%) has overtaken SIEM (45%) as the main automation tool",
   "guidance": {
    "practice": [
     "Enrichment and triage are automated where it is safe, so that analysts can focus on investigation.",
     "Actions that affect the customer's operations have a human checkpoint, unless the customer has approved automated response.",
     "Automation workflows are version-controlled and tested."
    ],
    "examples": [
     "Automatic enrichment with threat information, asset data and user information.",
     "Automatic isolation only for predefined, high-confidence scenarios."
    ],
    "tech": [
     [
      "SOAR",
      "Microsoft Sentinel Playbooks/Logic Apps, Splunk SOAR, Tines, Torq, Palo Alto Cortex XSOAR; Shuffle (open source)"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM 2026 (automation) · MITRE 11 Strategies, strategy 10"
   }
  },
  {
   "ref": "D28",
   "section": "D – SOC and MDR services",
   "control": "15 – Service Provider Management",
   "safeguards": "SOC-CMM Technology",
   "ig": "–",
   "topic": "AI in analysis",
   "question": "How are AI and language models used in analysis, how is the output quality-assured, and is there a documented strategy and risk assessment for the use of AI?",
   "evidence": "AI policy; description of use cases and controls.",
   "critical": false,
   "threat": "SOC-CMM 2026: 57% have no strategy for the use of AI",
   "guidance": {
    "practice": [
     "The use of AI is documented: which tasks, which models and which controls.",
     "AI output is quality-assured by analysts before it forms the basis for decisions.",
     "There is a risk assessment for incorrect conclusions, prompt injection via log data and data leakage."
    ],
    "examples": [
     "AI summarises cases and proposes actions; analysts approve.",
     "Logs sent to language models are pseudonymised."
    ],
    "tech": [
     [
      "AI in the SOC",
      "Microsoft Security Copilot, Google Gemini in SecOps, CrowdStrike Charlotte AI, in-house solutions"
     ],
     [
      "Frameworks",
      "NIST AI RMF, ISO/IEC 42001, EU AI Act"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM 2026 (AI) · NIST AI RMF · ISO/IEC 42001"
   }
  },
  {
   "ref": "D29",
   "section": "D – SOC and MDR services",
   "control": "3 – Data Protection",
   "safeguards": "3.3 · GDPR art. 28",
   "ig": "IG1",
   "topic": "Customer data and AI training",
   "question": "Are the customer's logs, alerts or cases used to train or improve AI models, your own or a third party's? This must not happen without the customer's explicit consent.",
   "evidence": "Contract terms on data use; list of AI providers that receive data.",
   "critical": true,
   "threat": "Data protection and confidentiality – customer data used for training can leak between customers",
   "guidance": {
    "practice": [
     "The customer's logs, alerts and cases are not used to train or improve AI models without the customer's explicit consent.",
     "AI providers that receive customer data are listed as sub-processors.",
     "The contract prohibits customer data being shared between customers via common models."
    ],
    "examples": [
     "Contract terms stating that customer data is not used for training, with audit rights.",
     "Enterprise agreements with language model providers that exclude training on data."
    ],
    "tech": [
     [
      "Contracts",
      "Data processing agreements, terms for AI services (enterprise tier)"
     ]
    ],
    "targets": "",
    "refs": "GDPR art. 28 · EU AI Act · CIS 3.3"
   }
  },
  {
   "ref": "D30",
   "section": "D – SOC and MDR services",
   "control": "6 – Access Control Management",
   "safeguards": "6.5, 5.4",
   "ig": "IG1",
   "topic": "SOC staff access to the customer",
   "question": "Does SOC staff access to the customer's environment require phishing-resistant MFA and time-limited, personal permissions, and is the access logged so that the customer can review it?",
   "evidence": "Access model (e.g. Azure Lighthouse, GDAP, PAM); example access log.",
   "critical": true,
   "threat": "T1199 Trusted Relationship – the provider's access is an attack path to the customer",
   "guidance": {
    "practice": [
     "SOC staff access requires phishing-resistant MFA (FIDO2, passkeys or certificates).",
     "Access is personal, time-limited and restricted to the permissions required.",
     "The customer can see and review all access in its own logs and can revoke it."
    ],
    "examples": [
     "Access via Azure Lighthouse or GDAP with time-limited roles and FIDO2.",
     "No shared accounts; each analyst has a personal identity."
    ],
    "tech": [
     [
      "Access models",
      "Azure Lighthouse, Microsoft GDAP, AWS IAM Identity Center with cross-account roles, PAM (CyberArk, BeyondTrust, Delinea)"
     ],
     [
      "MFA",
      "FIDO2 keys, Windows Hello for Business, passkeys"
     ]
    ],
    "targets": "Suggested: 100% of access with phishing-resistant MFA; no standing administrator permissions.",
    "refs": "CIS 5.4, 6.5 · MITRE ATT&CK T1199 · CISA: Phishing-Resistant MFA"
   }
  },
  {
   "ref": "D31",
   "section": "D – SOC and MDR services",
   "control": "3 – Data Protection",
   "safeguards": "3.12, 12.2",
   "ig": "IG2",
   "topic": "Separation between customers",
   "question": "How are customers kept separate in SIEM, SOAR, case management and permissions, so that a compromise at or via one customer cannot reach other customers?",
   "evidence": "Architecture description; results of the latest test of the separation.",
   "critical": false,
   "threat": "T1199 Trusted Relationship – a compromised SOC platform reaches all customers",
   "guidance": {
    "practice": [
     "Customers are separated in SIEM, SOAR, case management and permissions.",
     "The provider's own platform is hardened and monitored as a system of the highest protection value.",
     "The separation is tested regularly, e.g. during penetration tests."
    ],
    "examples": [
     "One SIEM instance or tenant per customer, or strict role-based separation with separate data workspaces.",
     "Automation workflows have permissions only in the environment of the customer they run for."
    ],
    "tech": [
     [
      "Separation",
      "Per-customer tenant (e.g. Sentinel workspaces), role-based access, separate service accounts"
     ]
    ],
    "targets": "",
    "refs": "CIS 3.12, 12.2 · MITRE ATT&CK T1199"
   }
  },
  {
   "ref": "D32",
   "section": "D – SOC and MDR services",
   "control": "15 – Service Provider Management",
   "safeguards": "15.4",
   "ig": "–",
   "topic": "SOC service certifications",
   "question": "Which certifications and attestations cover the SOC service itself (e.g. ISO/IEC 27001, SOC 2 Type II), and when was it last reviewed by an independent party?",
   "evidence": "Certificate with scope; latest audit report or attestation.",
   "critical": false,
   "threat": "ENISA ETL 2026: incidents via third parties and the supply chain",
   "guidance": {
    "practice": [
     "The SOC service is covered by certification or independent review, not just the provider's other operations.",
     "The certificate's scope and validity are stated.",
     "Any findings in audit reports have been addressed."
    ],
    "examples": [
     "An ISO/IEC 27001 certificate whose scope includes the SOC service.",
     "A SOC 2 Type II report for the controls relating to the SOC platform."
    ],
    "tech": [
     [
      "Certifications",
      "ISO/IEC 27001, SOC 2 Type II, CREST (SOC accreditation)"
     ]
    ],
    "targets": "",
    "refs": "ISO/IEC 27001:2022 · CREST · CIS 15.4"
   }
  },
  {
   "ref": "D33",
   "section": "D – SOC and MDR services",
   "control": "17 – Incident Response Management",
   "safeguards": "SOC-CMM Process",
   "ig": "–",
   "topic": "Metrics and reporting",
   "question": "Which metrics are reported to the customer regularly, e.g. mean time to detect (MTTD), mean time to respond (MTTR), detection coverage, log source availability and false positive rate?",
   "evidence": "Example monthly report with metrics.",
   "critical": false,
   "threat": "SOC-CMM 2026: reporting and metrics is one of the hardest areas (33%)",
   "guidance": {
    "practice": [
     "Metrics are reported regularly and measured the same way over time.",
     "The metrics show both capability (coverage, availability) and outcomes (time to detect and respond).",
     "Trends and improvement actions are commented on in the report."
    ],
    "examples": [
     "A monthly report with MTTD, MTTR, alerts per severity, false positive rate, log source availability and ATT&CK coverage.",
     "A quarterly trend analysis with an improvement plan."
    ],
    "tech": [
     [
      "Reporting",
      "SIEM workbooks and dashboards, Power BI, the provider's customer portal"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (Process domain) · MITRE 11 Strategies, strategy 11"
   }
  },
  {
   "ref": "D34",
   "section": "D – SOC and MDR services",
   "control": "15 – Service Provider Management",
   "safeguards": "SOC-CMM",
   "ig": "–",
   "topic": "Independent maturity assessment",
   "question": "Has the SOC been assessed against SOC-CMM or a comparable maturity model, and was the assessment a self-assessment or carried out by an independent party?",
   "evidence": "Summary of the latest maturity assessment; who carried it out.",
   "critical": false,
   "threat": "SOC-CMM 2026: self-assessed scores average 0.6 levels above independent assessments",
   "guidance": {
    "practice": [
     "The SOC is assessed regularly against a maturity model, preferably by an independent party.",
     "The result leads to an improvement plan that the customer can see.",
     "Self-assessments are presented as such; independent assessments carry more weight."
    ],
    "examples": [
     "An annual SOC-CMM assessment, every other year by an independent party.",
     "A summary of results and the improvement plan shared with the customer."
    ],
    "tech": [
     [
      "Maturity models",
      "SOC-CMM, MITRE 11 Strategies, NIST CSF 2.0 (Detect and Respond functions)"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM · SOC maturity report 2026"
   }
  },
  {
   "ref": "D35",
   "section": "D – SOC and MDR services",
   "control": "14 – Security Awareness and Skills Training",
   "safeguards": "14.9 · SOC-CMM People",
   "ig": "IG2",
   "topic": "Continuous skills development",
   "question": "How are the SOC staff's skills maintained and developed on an ongoing basis, e.g. dedicated time for training and certifications, internal exercises, CTFs and knowledge exchange, and how are skills followed up per person?",
   "evidence": "Skills plan; dedicated training time per analyst and year; examples of training and exercises completed in the past year.",
   "critical": false,
   "threat": "Attack techniques change quickly (e.g. agentic offensive frameworks) – skills that are not maintained lead to detection gaps",
   "guidance": {
    "practice": [
     "Each analyst has an individual development plan that is followed up at least annually.",
     "Time for training and exercises is set aside in the schedule, not something done when there is time between alerts.",
     "Skills keep pace with the threat landscape: new attack techniques, new log sources and the customer's platforms.",
     "Lessons from incidents and exercises are shared across the team, e.g. through post-incident reviews."
    ],
    "examples": [
     "At least 5–10 working days per analyst and year for training, certification and conferences.",
     "Quarterly internal exercises (tabletop or technical) and participation in CTFs or cyber ranges.",
     "A skills matrix per role showing coverage and gaps in the team."
    ],
    "tech": [
     [
      "Training and exercises",
      "SANS/GIAC, Microsoft Learn (SC-200), TryHackMe, Hack The Box, Blue Team Labs Online, LetsDefend"
     ],
     [
      "Cyber ranges and exercises",
      "Splunk Boss of the SOC, MITRE Caldera, Atomic Red Team, CCDCOE Locked Shields"
     ],
     [
      "Skills frameworks",
      "NICE Framework (NIST SP 800-181), ENISA European Cybersecurity Skills Framework (ECSF)"
     ]
    ],
    "targets": "Suggested: dedicated training time per analyst and year is reported and followed up in the quarterly report.",
    "refs": "SOC-CMM (People domain: training and knowledge management) · MITRE 11 Strategies, strategy 4 · CIS 14.9 · NICE Framework · ENISA ECSF"
   }
  },
  {
   "ref": "D36",
   "section": "D – SOC and MDR services",
   "control": "14 – Security Awareness and Skills Training",
   "safeguards": "SOC-CMM People",
   "ig": "–",
   "topic": "Varied tasks and rotation",
   "question": "How are the analysts' tasks varied, e.g. through rotation between alert handling, threat hunting, detection engineering, purple team exercises, customer meetings and knowledge sharing, and what share of working time is spent outside the alert queue?",
   "evidence": "Rotation schedule; split of working time per activity and role; examples of rules or hunts produced by tier 1–2 analysts.",
   "critical": false,
   "threat": "One-sided alert work leads to alert fatigue and staff turnover; rotation into threat hunting and detection engineering builds capability (cf. D15, D26)",
   "guidance": {
    "practice": [
     "Analysts rotate between alert handling and other tasks, e.g. threat hunting, detection engineering, threat intelligence, automation and customer contact.",
     "A fixed share of working time is spent outside the alert queue on development and improvement work.",
     "Tier 1 analysts can contribute to new rules, hunts and playbooks, so that experience from the alert queue leads to better detection.",
     "Tasks away from the screen are included, e.g. customer workshops, exercises, mentoring and knowledge sharing."
    ],
    "examples": [
     "A rotation schedule where each analyst spends e.g. 20–30% of their time on projects, hunting or detection engineering.",
     "Purple team exercises where analysts follow a simulated attack and then improve rules.",
     "Internal talks and mentoring where senior analysts coach junior ones."
    ],
    "tech": [
     [
      "Ways of working",
      "Rotation schedule, project sprints, purple teaming, mentoring programme"
     ],
     [
      "Support",
      "Detection-as-code repo, hunting platform, knowledge base (e.g. Confluence or wiki)"
     ]
    ],
    "targets": "Suggested: at least 20% of analysts' working time set aside for tasks outside the alert queue.",
    "refs": "SOC-CMM (People domain) · MITRE 11 Strategies, strategies 4 and 7"
   }
  },
  {
   "ref": "D37",
   "section": "D – SOC and MDR services",
   "control": "14 – Security Awareness and Skills Training",
   "safeguards": "SOC-CMM People",
   "ig": "–",
   "topic": "Workload and screen time",
   "question": "How are alert fatigue and burnout among SOC staff prevented, e.g. through shift length, breaks away from the screen, limited time in the alert queue per shift and follow-up of workload, and what has staff turnover been over the past 12 months?",
   "evidence": "Shift schedule and break routine; staff turnover over the past 12 months; summary of the latest work environment review.",
   "critical": false,
   "threat": "Burnout and high staff turnover mean that experience and customer knowledge are lost (cf. D07)",
   "guidance": {
    "practice": [
     "Shift length, breaks and time in the alert queue per shift are planned so that analysts do not sit at a screen handling alerts for the whole shift.",
     "Workload and alert volume per analyst are followed up, and action is taken when they become too high.",
     "Alert fatigue is also reduced technically, by fixing false positives and automating routine steps.",
     "Staff turnover and sick leave are followed up and reported to the customer at an aggregate level."
    ],
    "examples": [
     "At most e.g. 2–3 consecutive hours in the alert queue, followed by another task or a break away from the screen.",
     "Regular staff surveys and conversations about workload, with an action plan.",
     "A routine for relief and debriefing after major or stressful incidents."
    ],
    "tech": [
     [
      "Follow-up",
      "Alerts per analyst and shift in the SIEM/SOAR, staff surveys, HR statistics on turnover"
     ],
     [
      "Reducing load",
      "SOAR for routine steps, regular tuning of rules with high false positive rates"
     ]
    ],
    "targets": "",
    "refs": "SOC-CMM (People domain) · Swedish Work Environment Authority AFS 2023:2 (organisational and social work environment) and AFS 2023:12 (display screen work)"
   }
  }
 ],
 "guidance": {
  "title": "Appendix 1 – Implementation examples, technology choices and good practice",
  "intro": [
   [
    "Purpose",
    "This appendix describes what a well-implemented control usually looks like for each question in the questionnaire, with examples of how it can be implemented and which types of technical solution are used. It supports suppliers when answering and the buyer's evaluators when assessing the answers."
   ],
   [
    "How to use it",
    "<b>Good practice</b> describes what the buyer normally expects behind a <b>Yes</b> answer. <b>Implementation examples</b> show what the control can look like in practice. <b>Technology choices</b> give examples of solution categories and products. <b>Targets</b> are suggestions that the buyer may choose to make contractual requirements. <b>References</b> point to frameworks and guidance for further reading."
   ],
   [
    "About product names",
    "Products and services are named only as examples and are neither requirements nor recommendations. Equivalent solutions, including open source and in-house solutions, are fully accepted and do not affect the evaluation. What matters is that the control works and can be evidenced, not which product is used. The examples are well-known solutions on the market in autumn 2026, and the list is not exhaustive."
   ]
  ],
  "principles": [
   "<b>Risk-based and proportionate.</b> Controls are adapted to the value of the information and the criticality of the service.",
   "<b>Defence in depth.</b> No single control is enough; preventive, detective and recovery measures complement each other.",
   "<b>Identity is the new perimeter.</b> Stolen credentials and hijacked cloud accounts are among the most common attack paths (Red Canary 2026, M-Trends 2026).",
   "<b>Automate and measure.</b> Manual routines get forgotten; automated checks and metrics show that the control actually works.",
   "<b>Be able to evidence it.</b> A control that cannot be shown with evidence (configuration, reports, logs, test results) is considered uncertain."
  ],
  "requirements": [
   "<b>The Swedish Cybersecurity Act (2025:1506)</b> has applied since 15 January 2026 and implements the NIS2 Directive. Since 1 July 2026, responsibility for regulations and national coordination lies with the National Cyber Security Centre (NCSC) at the FRA.",
   "<b>The regulations on security measures (MCFFS 2026:11)</b> entered into force on 1 October 2026 and set minimum requirements for, among other things, information classification, secure configuration, access management, security logging and log analysis, encryption and change management. The NCSC plans more extensive guidance around the turn of the year 2026/2027.",
   "<b>Incident reporting</b> under the Swedish Cybersecurity Act: an early warning within 24 hours and an incident notification within 72 hours of a significant incident being identified, and a final report within one month of the incident notification. Suppliers should be able to notify the customer quickly enough for the customer to meet these deadlines.",
   "<b>The Cyber Resilience Act (CRA, (EU) 2024/2847)</b>: since 11 September 2026, manufacturers of products with digital elements must report actively exploited vulnerabilities and severe incidents. Other requirements, including documentation of components (SBOM), apply from 11 December 2027.",
   "<b>The General Data Protection Regulation (GDPR)</b>: processors must notify the controller without undue delay of personal data breaches (art. 33.2), and the controller notifies the supervisory authority within 72 hours."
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
    "NCSC (Sweden) – Cybersecurity Act, regulations and guidance",
    "ncsc.se"
   ],
   [
    "CERT-SE – ANTS and weekly bulletins",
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
    "ISO/IEC 27001:2022 and 27002:2022",
    "iso.org"
   ],
   [
    "IMY (Swedish Authority for Privacy Protection) – personal data breaches",
    "imy.se"
   ],
   [
    "SOC-CMM – maturity model and SOC maturity report 2026",
    "soc-cmm.com"
   ],
   [
    "MITRE – 11 Strategies of a World-Class Cybersecurity Operations Center",
    "mitre.org"
   ],
   [
    "NCSC (Sweden) – reporting a significant incident",
    "ncsc.se"
   ]
  ]
 }
};
