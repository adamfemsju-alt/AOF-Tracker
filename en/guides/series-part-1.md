---
title: "Five measures that give the most protection per euro – first up: ten alerts that cover most attacks"
layout: intl
lang: en
original: guider/serien-del-1.md
---
# Five measures that give the most protection per euro – first up: ten alerts that cover most attacks

[← Guides for measures]({{ '/en/guides/' | relative_url }}) · 2026-12-26

We are now producing a series of five guides that turn our public [risk register]({{ '/en/risk-register.html' | relative_url }}) into concrete measures. The starting point is where measures do the most good relative to what they cost.

Antwerp Management School describes how security investments can be prioritised as a pyramid with three tiers. At the base is basic cyber hygiene: MFA, patching, hardening, least privilege, segmentation and logging. Only when the base is in place do more targeted, risk-based investments pay off ([source](https://www.antwerpmanagementschool.be/en/blog/from-gut-feel-to-gains-the-cybersecurity-roi-pyramid)). This matches what the risk register shows: a few basic controls cover most of the total risk.

## The first guide: ten alerts that cover most attacks

Monitoring and alerting covers 70 % of the risk register's total risk value, more than any other control. [The guide]({{ '/en/guides/ten-alerts.html' | relative_url }}) shows how to catch most attacks with logs that most organisations already have.

The alerts follow the three stages of an attack, so that an attack that gets past one alert is caught by the next:

- **Getting in and taking accounts:** password spraying, web servers that start running commands, new secrets on apps and new admin roles
- **Moving around and gaining a foothold:** Kerberoasting, pass-the-hash, Active Directory enumeration, new persistence mechanisms and security software being turned off
- **Taking data out:** large extractions from file shares and databases

The guide also contains:

- logging and retention requirements, with at least 90 days for identity and directory logs and at least 12 months for security logs
- ready-made KQL queries for Microsoft Sentinel and Defender XDR, with thresholds from Unit 42
- a routine for handling the alerts: three or more different alerts on the same account or host within one hour are treated as a possible agent attack, containment is approved in advance and tokens are revoked at the same time as the account is blocked, since they can otherwise remain valid for up to 90 minutes
- a checklist to tick off

Agentic attack frameworks do the same things as other attackers, but faster and sometimes below normal alert thresholds. That is why several rules alert on combinations and chains rather than on counts.

## Who owns the capability?

Alerting is not a technical setting but a capability that someone has to own. An alert at 3 a.m. only helps if someone sees it, is allowed to act and knows what applies. Responsibility is often split between IT, security and an external provider, and then there is a high risk that no one owns the whole. Under the Swedish Cybersecurity Act, top management is responsible for ensuring that risks are managed.

Five questions top management should ask:

1. Who is responsible for the alerts working and for someone acting on them, around the clock, including at weekends and during holidays?
2. Have we decided in advance what the on-call person may do without asking, for example block an account, isolate a server or shut down a service?
3. How quickly do we act on a serious alert today, and when did we last test it?
4. If a provider monitors for us: what does the contract say about response times, what the provider may do and what is escalated to us?
5. Do we keep logs long enough to investigate an intrusion that is only discovered after months?

## The series is published every other day

1. [Ten alerts that cover most attacks]({{ '/en/guides/ten-alerts.html' | relative_url }}) (26 December)
2. [Protect sign-in]({{ '/en/guides/protect-sign-in.html' | relative_url }}) (28 December)
3. [Exposed systems]({{ '/en/guides/exposed-systems.html' | relative_url }}) (29 December)
4. [Privileged access]({{ '/en/guides/privileged-access.html' | relative_url }}) (1 January)
5. Backups that survive a ransomware attack (3 January)

The guides are published in Swedish, English and French under [Guides for measures]({{ '/en/guides/' | relative_url }}).
