---
title: Guides for measures
layout: intl
lang: en
original: guider/index.md
---
# Guides for measures

Step-by-step guides for implementing measures from the [risk register]({{ '/en/risk-register.html' | relative_url }}). Each guide states which risk it belongs to and which sources it is based on. Always check against the source and try changes in a test environment before changing production.

## The series: five measures that give the most protection per euro

Over the holidays we are producing a series of five guides that turn the risk register into concrete measures. The starting point is where measures do the most good relative to what they cost.

Antwerp Management School describes how security investments can be prioritised as a pyramid with three tiers. At the base is basic cyber hygiene: MFA, patching, hardening, least privilege, segmentation and logging. It is judged by what it costs to implement and maintain. Only when the base and compliance are in place do more targeted, risk-based investments pay off ([source](https://www.antwerpmanagementschool.be/en/blog/from-gut-feel-to-gains-the-cybersecurity-roi-pyramid)).

This matches what the risk register shows. A few basic controls cover most of the total risk, and most of them require no new licences, only settings and routines in what you already have.

1. **[Ten alerts that cover most attacks]({{ '/en/guides/ten-alerts.html' | relative_url }}).** Monitoring and alerting covers 70 % of the register's total risk value. Published on 26 December.
2. **[Protect sign-in]({{ '/en/guides/protect-sign-in.html' | relative_url }}).** Phishing-resistant MFA and closed back doors, against account theft and extortion. Published on 28 December.
3. **[Exposed systems]({{ '/en/guides/exposed-systems.html' | relative_url }}).** From vulnerability list to action within 24 hours, against the register's highest-rated risk. Published on 29 December.
4. **[Privileged access]({{ '/en/guides/privileged-access.html' | relative_url }}).** Separate admin accounts and protection of what matters most: AD, backup and virtualisation. Published on 1 January.
5. **Backups that survive a ransomware attack.**

Each guide states which risks in the register it reduces and contains concrete steps, queries to run and a checklist. Read [the post about the series and the first guide]({{ '/en/guides/series-part-1.html' | relative_url }}).

## All guides

| Guide | Risk | Platform | Updated |
|---|---|---|---|
| [Privileged access]({{ '/en/guides/privileged-access.html' | relative_url }}) | R01, R02, R09, R12, R14, R19 | Active Directory, Microsoft Entra ID | 2027-01-01 |
| [Exposed systems]({{ '/en/guides/exposed-systems.html' | relative_url }}) | R01, R04, R06, R07, R09, R19 | Internet-facing systems, edge devices and web servers | 2026-12-29 |
| [Protect sign-in]({{ '/en/guides/protect-sign-in.html' | relative_url }}) | R01, R02, R07, R18, R19 | Microsoft Entra ID | 2026-12-28 |
| [Ten alerts that cover most attacks]({{ '/en/guides/ten-alerts.html' | relative_url }}) | R01, R04, R07, R09, R10, R12, R13, R14, R19 | Microsoft Sentinel, Defender XDR | 2026-12-26 |
| [Partners' delegated privileges and Temporary Access Pass]({{ '/en/guides/partner-privileges-and-tap.html' | relative_url }}) | R09 | Microsoft Entra ID, Microsoft 365 | 2026-12-27 (version 2) |
| [Check your own perimeter]({{ '/en/perimeter.html' | relative_url }}) | R04, R19 | Internet-facing systems and search services | Ongoing |
| [Perimeter check with Censys]({{ '/en/perimeter/censys.html' | relative_url }}) | R04, R19 | Censys | 2026-12-05 |
| [Check your home network]({{ '/en/perimeter/home.html' | relative_url }}) | R15 | Home router and connected devices | 2026-12-20 |
