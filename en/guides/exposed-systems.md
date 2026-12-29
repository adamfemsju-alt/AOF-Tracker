---
title: "Guide: exposed systems"
layout: intl
lang: en
original: guider/exponerade-system.md
---
# Guide: exposed systems

[← Guides for measures]({{ '/en/guides/' | relative_url }}) · Last updated: 2026-12-29

## Purpose and prerequisites

A decided routine that takes an exploited vulnerability in an internet-facing system to action within 24 hours reduces the highest-rated risk in the [risk register]({{ '/en/risk-register.html' | relative_url }}). Vulnerability management (A.8.8) covers 44 % of the register's total risk value. The information you need is free; what is usually missing is the decision on who may shut down what, and how quickly.

<div class="tabell">

| Risk | Value | What the guide does about it |
| --- | --- | --- |
| R04 Vulnerabilities and misconfigurations in exposed systems | 25 | Faster patching, an emergency routine and follow-up checks |
| R01 Ransomware attacks | 20 | Closes the way in through vulnerable VPNs, firewalls and web servers |
| R09 Intrusion through a supplier | 16 | Protects ticketing systems and limits the damage when a supplier is hit |
| R19 Autonomous AI-driven attacks | 16 | Shortens the time agents have to exploit new vulnerabilities |
| R06 OT and industrial control systems | 15 | Takes OT off the internet |
| R07 State espionage | 15 | Rapid patching and integrity checks of edge devices |

</div>

AI has shortened the time from published vulnerability to exploitation. The register has examples of mass exploitation the day after the fix was released, and of agentic tools being put to use within a few hours of the first attacks.

**You will need:** an owner for every exposed system, a management decision on the emergency routine in part 3, and access to CISA KEV, ENISA EU KEV and your national CERT (CERT-SE in Sweden).

## Part 1: Inventory of what is exposed

A system that is not in the inventory does not get patched. Start with what can be seen from the internet.

1. **List everything that can be reached from outside:** VPNs, firewalls, mail servers, web servers, your own SSO servers, remote access, ticketing systems, management interfaces, APIs and cloud services with public addresses.
2. **Compare with what others see.** Look up your own addresses in public search services, following the [perimeter checklist]({{ '/en/perimeter.html' | relative_url }}). Organisations in Sweden should connect to CERT-SE's ANTS service. It is free and open to all Swedish organisations, including private companies.
3. **Record product, version, owner and supplier** for each system. That is what you need to see quickly whether a new vulnerability affects you.
4. **Include the cloud configuration:** exposed API keys, long-lived SAS tokens and storage with Shared Key access give direct access to data without any vulnerability.
5. **Update the inventory every month** and at every change.

### Tool: check your inventory

With our [asset inventory]({{ '/tillgangar/' | relative_url }}) (in Swedish only) you can check your own inventory against 33 types of assets, or start from scratch. For each asset, state whether it can be reached from the internet, product and version, owner and supplier. Write the options from the emergency routine in part 3 as a note.

Include the whole supplier chain, not only the supplier you have a contract with. Under the Swedish regulation [MCFFS 2026:11]({{ '/mcffs-2026-11.html' | relative_url }}) (in Swedish), the entity must manage the need for the supplier to provide information about its subcontractors (chapter 4, section 2). The general advice adds that you should assess risks arising from subcontractors (chapter 4, section 1) and include outsourced information processing and supplier contact details in the inventory (chapter 4, section 9). The regulation applies to essential and important entities under the Swedish Cybersecurity Act, with exceptions for certain sectors. But the risk is there for everyone, so do the same even if you are not covered.

The filter "Nås från internet" (reachable from the internet) then shows what is exposed, and the tab "Följ upp" (follow up) shows which details are missing. You fill in the tool by hand; it does not scan your addresses. The information is stored only in your browser, so take a backup and treat it as sensitive. Do not enter classified information.

## Part 2: Prioritise by risk, not by score

CISA's directive BOD 26-04 from June 2026 lets four questions guide prioritisation instead of CVSS scores. The directive is binding for federal agencies in the United States, but CISA writes that the method works for all organisations. It directs resources at the small share of vulnerabilities that are truly dangerous.

<div class="tabell">

| Question | A yes means | Where to find the answer |
| --- | --- | --- |
| Is the asset exposed to the internet? | Anyone can try to exploit it | Your own inventory (part 1) |
| Is the vulnerability in KEV? | It is already being exploited | CISA KEV and ENISA EU KEV |
| Can exploitation be automated? | It can be mass-exploited by scripts and AI agents | CISA's enriched vulnerability data (Vulnrichment) and the vendor |
| Does the attacker gain full control? | The attacker can take over the system, not just read or disrupt | CISA's enriched vulnerability data and the vendor |

</div>

**Deadlines.** CISA's decision tree gives the deadlines below. They are maximum times.

<div class="tabell">

| Exposed | In KEV | Automatable | Full control | Partial control |
| --- | --- | --- | --- | --- |
| Yes | Yes | Yes | 3 days and a forensic check | 3 days |
| Yes | Yes | No | 3 days and a forensic check | 14 days |
| Yes | No | Yes | 3 days | 14 days |
| Yes | No | No | 14 days | 60 days |
| No | Yes | Yes | 3 days and a forensic check | 14 days |
| No | Yes | No | 14 days | 14 days |
| No | No | Yes | 60 days | 60 days |
| No | No | No | At the next system upgrade | At the next system upgrade |

</div>

**Our recommendation for the most serious cases:** for exposed systems with a vulnerability in KEV, isolation or a virtual patch within 24 hours and a full patch within 72 hours (Unit 42). The patching deadline is as long as the directive's three days, but the protection should be in place within the first 24 hours. Unsupported software has no deadline in the directive; plan to retire or isolate it.

**Three more things from the directive:**

1. **Carry out a forensic check within three days** when the vulnerability is in KEV and gives full control, except when the system is not exposed and exploitation cannot be automated either. A patch does not remove what the attacker has already planted (part 4).
2. **Remove the exposure if there is no time to patch.** According to the Cloud Security Alliance, a firewall rule or segmentation that removes the internet exposure can count as equivalent to a patch for the deadline. Check regularly that the protection still applies.
3. **Tag exposed assets and confirm them every quarter.** Exposure changes over time, and the deadlines depend on the inventory being correct.

In a pilot, according to the Cloud Security Alliance, about 1 % of vulnerabilities ended up in the three-day group, and about 60 % could wait until the next planned upgrade (secondary information, not verified).

Subscribe to the KEV lists and to vendors' security advisories for the products in your inventory. Do not wait for KEV if the vendor or your national CERT says that a vulnerability is being exploited. The HaloPSA ticketing system was attacked on 28 December 2026, within 24 hours of ready-made exploit code being published and before the vulnerability was in KEV. In late December 2026, PaperCut NG/MF was attacked before there was a fix or a CVE number, so the vulnerabilities were missing from both KEV lists. The fix came on 29 December, Swedish time, in versions 26.0.8 and 25.0.15. Version 24 and earlier will not get a fix.

### Sources to monitor for vulnerabilities

<div class="tabell">

| Source | What it gives | Use |
| --- | --- | --- |
| CISA KEV | Vulnerabilities proven to be exploited, with dates | First priority; subscribe to updates |
| ENISA EU KEV and EUVD | Exploited vulnerabilities reported by European CSIRTs and vendors | Complement with a European perspective |
| CERT-SE | Warnings and vulnerability information in Swedish, and the ANTS service | The situation in Sweden and direct warnings about your addresses |
| Vendors' security advisories (PSIRT) | Fixes, temporary measures and indicators of exploitation | Subscribe for every product in the inventory |
| EPSS (FIRST) | Probability that a vulnerability is exploited within 30 days | Prioritise among vulnerabilities not in KEV |
| NVD and CVSS | Description and severity | Basic data, not sufficient on its own for prioritisation |

</div>

## Part 3: Emergency routine when there is no patch

When a vulnerability is being exploited and there is no fix, the fastest protection is to remove the exposure. Decide in advance, so that nobody has to wait for a meeting.

1. **Decide who may shut things down.** Management gives the IT manager or security manager the right to isolate or shut down an exposed service without further decisions when an exploited vulnerability has no fix.
2. **Have the options ready for each system.** For each exposed system: can it be shut down, placed behind a VPN or zero trust access, or protected with a rule in a WAF or firewall? Write it down in the inventory.
3. **Communicate.** A ready-made text for the organisation and its customers saying that a service is temporarily unavailable for security reasons.
4. **Follow the vendor's temporary measures** and check at the same time whether the system has already been exploited (part 4).
5. **Time target:** isolation within a few hours of learning about active exploitation.

## Part 4: After the patch

A patch closes the vulnerability but does not remove what the attacker has already planted. Several cases in the register show that keys and backdoors remain after a patch.

1. **Restart the service.** Recycle the application pool or restart the web service, so that backdoors that exist only in memory disappear.
2. **Investigate whether the system has already been exploited.** Look for web shells, new scheduled tasks, new accounts, unknown remote management programs, exclusions in the security software and compilation from unusual folders. Alerts 5–7 in the [guide to ten alerts]({{ '/en/guides/ten-alerts.html' | relative_url }}) help.
3. **Change keys and secrets** that the server has held, such as machine keys for web applications, certificates and passwords for service accounts, if there is the slightest sign of exploitation. If it is your own SSO server: replace all signing keys and Kerberos keys and re-register users' one-time codes. The register has a case where such keys were stolen and can allow sign-in as any user, bypassing MFA.
4. **If a supplier has been hit:** change the passwords, keys and secrets that the supplier holds for you. Check unusual requests from the supplier through another channel, such as a phone number you already have.
5. **Do not reconnect an isolated server** until it has been patched and investigated. Unpatched servers have been exploited again within minutes.
6. **Rebuild** the server if the security software has been turned off or unknown scheduled tasks are found. You cannot rely on a clean-up finding everything.
7. **Assume that the intrusion continues.** Mass-exploited vulnerabilities have led to ransomware within about 24 hours.

## Part 5: Harden and reduce the attack surface

Hardening means turning off everything that is not needed and configuring the rest securely, according to a baseline that can be checked. It reduces both the number of vulnerabilities that affect you and the damage when a vulnerability is exploited before it has been patched.

### Start from an established baseline

Do not write your own hardening lists from scratch. Choose a baseline for each type of system, document deviations and check against it. The ten recommended security measures from Sweden's NCSC are a good starting point for what to do first.

<div class="tabell">

| Type of system | Baseline to start from | Comment |
| --- | --- | --- |
| Edge devices (VPNs, firewalls, load balancers) | The vendor's hardening guide and the joint guidance on edge devices from ASD, CISA, NCSC-UK and others (February 2025) | The vendor's guide governs the settings; the joint guidance governs logging, management and life cycle |
| Windows servers | Microsoft's security baselines (Security Compliance Toolkit) or CIS Benchmarks | Microsoft's baselines can be imported directly as group policies |
| Linux servers | CIS Benchmarks for the distribution, or DISA STIG | Choose level 1 as the starting point |
| Web servers (IIS, Apache, nginx) | CIS Benchmarks for the web server in question | Add TLS settings from a well-known template, such as TLSRef (formerly Mozilla's tool) |
| Your own web applications and APIs | OWASP ASVS and OWASP API Security Top 10 | Requirements for development and procurement |
| Cloud environments | CIS Benchmarks for Microsoft 365, Azure, AWS or Google Cloud | The cloud provider's own security recommendations often cover more |

</div>

### Harden edge devices

Edge devices are singled out in three of the register's risks (R04, R01 and R07) and often lack EDR. The joint guidance from ASD, CISA, NCSC-UK and others provides the basics:

1. **The management interface must never be reachable from the internet**, only from a separate management network or through admin workstations.
2. **Turn off services and features that are not used**, such as web portals, old VPN protocols and remote management from the cloud.
3. **Require phishing-resistant MFA** for administration, and for VPN users where possible.
4. **Send logs to central storage** and keep them for at least 12 months. Backdoors in network equipment have remained in place for more than a year.
5. **Check integrity** with the vendor's tools after every critical vulnerability and after a suspected intrusion.
6. **Replace unsupported devices** and choose vendors that publish vulnerabilities openly and have a clear life cycle. In February 2026, CISA, the FBI and the UK's NCSC warned that state actors are exploiting unsupported edge devices.

### Harden web servers

1. **Read-only web roots** so that web shells cannot be planted.
2. **Application pools and services run under their own accounts** with least privilege, never as SYSTEM or root.
3. **WAF in blocking mode** with rate limiting.
4. **Restrict outbound traffic** to what is needed. A compromised server should not be able to download tools, contact a command server or attack the next server. Raise an alert when a web server scans other hosts or when exclusions are added to the security software. That is how the worm described in the register spreads.
5. **No secrets in configuration files**; use a key vault and rotate machine keys.

### Reduce the attack surface

1. **Expose only what you must.** Management interfaces, consoles and APIs should sit behind a VPN, zero trust access or mutual TLS.
2. **Take OT and industrial control systems off the internet.** Suppliers' remote access should go through a controlled path with MFA and logging. Geoblocking is not enough as protection, according to Sweden's NCSC.
3. **Protect ticketing and customer management systems.** They often store passwords and keys. Do not let them be reached directly from the internet, patch them immediately and give the database account only the rights it needs. Ask your suppliers how their systems are protected and which of your secrets are stored there.
4. **Segment the DMZ** from Active Directory, the identity platform, virtualisation and backups.
5. **Rotate and restrict cloud keys:** only short-lived delegated SAS tokens and no Shared Key access.
6. **Retire unsupported software** or isolate it until it can be replaced.

### Check that the hardening holds

Configurations drift. Check against the baseline automatically, for example with CIS-CAT, the security configuration assessment in your vulnerability scanner or Defender Vulnerability Management, and go through the deviations every month.

## Checklist

- [ ] Inventory of exposed systems with product, version and owner
- [ ] Own addresses checked in public search services
- [ ] Subscription to CISA KEV, ENISA EU KEV, the national CERT and vendors' advisories
- [ ] Time targets for patching decided and communicated
- [ ] Emergency routine decided by management, with options for each system
- [ ] Post-patch routine: restart, investigation, change of keys
- [ ] Hardening baseline chosen and documented for each type of exposed system
- [ ] Edge devices hardened according to the vendor's guide and the joint guidance on edge devices
- [ ] Web servers with read-only web roots, their own service accounts and a WAF in blocking mode
- [ ] Management interfaces behind a VPN or zero trust
- [ ] Outbound traffic from web servers restricted
- [ ] Own ticketing systems not directly reachable from the internet, and suppliers asked about theirs
- [ ] OT and industrial control systems not reachable from the internet
- [ ] Unsupported software retired or isolated
- [ ] Automatic checks against the hardening baseline, with a monthly review of deviations

## Sources

- [Risk register – the cyber threat landscape 2026/2027]({{ '/en/risk-register.html' | relative_url }}), version 6.15: the measures for R04, R01, R09, R19, R06 and R07
- [Check your own perimeter]({{ '/en/perimeter.html' | relative_url }}) – AOF-Tracker
- [Breaking the Agentic Attack Lifecycle](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) – Unit 42, 2026-12-21 (via AOF-Tracker's summary): time targets of 24 and 72 hours, segmentation of the DMZ
- [PaperCut NG, MF servers targeted in AI-assisted zero-day attacks](https://www.bleepingcomputer.com/news/security/papercut-ng-mf-servers-targeted-in-ai-assisted-zero-day-attacks/) – BleepingComputer (secondary, via AOF-Tracker's CTI watch 2026-12-26)
- [PaperCut 26.0.8 Fixes 7 Flaws](https://securityonline.info/papercut-26-0-8-cve-2026-160619/) – SecurityOnline, 2026-12-29 (secondary): fixed versions and version 24
- [Public "Halo2Shell" Exploit](https://www.huntress.com/blog/halo2shell-halopsa) – Huntress, 2026-12-28: attacks on HaloPSA, stored secrets and advice to the supplier's customers
- [CISA and partners release guidance on edge devices](https://cisa.gov/news-events/alerts/2025/02/04/cisa-partners-asds-acsc-cccs-ncsc-uk-and-other-international-and-us-organizations-release-guidance) – CISA, 2025-02-04
- [Security considerations for edge devices](https://www.cyber.gov.au/publication/security-considerations-for-edge-devices) and [Mitigation strategies for edge devices: practitioner guidance](https://www.cyber.gov.au/publication/mitigation-strategies-for-edge-devices-practitioner-guidance) – ASD's ACSC with partners
- [Security Compliance Toolkit](https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/security-compliance-toolkit-10) – Microsoft Learn: Microsoft's security baselines
- NCSC (Sweden), in Swedish: [the Swedish cyber threat landscape, with ten recommended security measures](https://www.ncsc.se/cyberhotlandskapet) and [in-depth advice on protecting OT environments](https://www.ncsc.se/sv/cybersakerhet/operativ-teknik/fordjupade-rad-och-rekommendationer/)
- [MCFFS 2026:11](https://www.mcf.se/contentassets/5bf554ffb4404abc99467124edead886/mcffs-2026-11.pdf) – Myndigheten för civilt försvar, in Swedish: chapter 4, sections 1, 2 and 9 on subcontractors, supply chains and the inventory
- CERT-SE: [ANTS](https://www.cert.se/tjanster/ants/), free of charge for all Swedish organisations (in Swedish)
- [BOD 26-02: Mitigating Risk From End-of-Support Edge Devices](https://www.cisa.gov/news-events/directives/bod-26-02-mitigating-risk-end-support-edge-devices) – CISA, 2026-02-05
- Hardening baselines: [CIS Benchmarks](https://www.cisecurity.org/cis-benchmarks), [DISA STIG](https://public.cyber.mil/stigs/downloads/) and [TLSRef Configurator](https://configurator.tlsref.org/), which has replaced Mozilla's TLS tool
- Web applications and APIs: [OWASP ASVS 5.0.0](https://owasp.org/www-project-application-security-verification-standard/) (May 2025) and [OWASP API Security Top 10 2023](https://api-security.owasp.org/editions/2023/en/0x11-t10/)
- Vulnerabilities: [CISA KEV](https://www.cisa.gov/known-exploited-vulnerabilities-catalog), [ENISA EU KEV and EUVD](https://www.enisa.europa.eu/topics/vulnerability-services) and [EPSS](https://www.first.org/epss/) (FIRST)
- [BOD 26-04: Prioritizing Security Updates Based on Risk](https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk) – CISA, 2026-06-10 (the details come from the press release, CISA's graphic and secondary sources, not from the full text of the directive) and [CISA's press release](https://content.govdelivery.com/accounts/USDHSCISA/bulletins/41b445a): the four factors, tagging of exposed assets and checks for compromise. CISA's graphic "Remediation Timelines" gives the deadlines
- [CSA Research Note: BOD 26-04](https://labs.cloudsecurityalliance.org/research/csa-research-note-cisa-bod-26-04-risk-based-vulnerability-re/) – Cloud Security Alliance (secondary): protection that removes the exposure, and pilot figures
- [CISA Directs Federal Agencies to Prioritize Security Patches Based on Risk](https://www.securityweek.com/cisa-directs-federal-agencies-to-prioritize-security-patches-based-on-risk/amp/) – SecurityWeek (secondary): background
