---
title: "New here? Catch up"
layout: intl
lang: en
original: kom-ikapp.md
---
# New here? Catch up

Agentic offensive frameworks such as ARTEX and Cairn let AI agents carry out intrusions at machine speed. The techniques are mostly known, but they are faster and hit more organisations. This page condenses the advice from the issues since 21 November 2026 into 16 points, so you can start here instead of reading everything.

Last updated: 2026-12-23 (translated from the Swedish page, which is authoritative)

> The actions come from the sources linked in each point. The selection and prioritisation are AOF-Tracker's. Skip points about technology you do not use, and check the source before you act.

## Day 1: Have you already been hit?

{:start="1"}
1. **Search back through your logs.** Look for bursts of activity, disabled security tools and unusual outbound traffic. Read Entra audit logs from at least 1 October 2026. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [FBI](https://www.ic3.gov/CSA/2026/261113.pdf))*
2. **Review service principal sign-ins.** An `AADSTS7000215` or `AADSTS7000222` error followed by a successful sign-in from the same IP is urgent. Also check ConnectWise apps in your tenant and apps that create accounts or hold the Exchange role `full_access_as_app`. Search by application ID rather than display name, and preserve the logs before you remove an app or its credentials. *([FBI](https://www.ic3.gov/CSA/2026/261113.pdf), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [Abnormal](https://abnormal.ai/blog/artex-antifox-entra-application-abuse), [FortiGuard](https://fortiguard.fortinet.com/threat-signal-report/6688/artex-ai-driven-supply-chain-attacks), [Iru](https://www.iru.com/blog/quarterly-threat-report-december-2026))*
3. **Check your logs against [IP addresses to review]({{ '/granska-ip.html' | relative_url }}) (in Swedish).** Addresses are reused, so do not block blindly. *([FBI](https://www.ic3.gov/PSA/2026/PSA261205))*

## Week 1: Close the most common ways in

{:start="4"}
4. **Reduce what can be reached from the internet**, especially admin consoles, forgotten test environments and older systems. The [perimeter checklist]({{ '/en/perimeter.html' | relative_url }}) helps you find the frameworks' own consoles. Isolate and investigate any console that nobody has authorised. Require authentication on your own AI services (e.g. ports 11434, 3001, 5678, 7860, 8188 and 8501) and LiteLLM gateways, and keep Spring Boot Actuator and Jolokia on internal management networks. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [FBI](https://www.ic3.gov/PSA/2026/PSA261205), [NCSC-UK](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks), [Shadowserver](https://www.shadowserver.org/news/agentic-ai-attack-frameworks-in-the-wild-what-our-scans-and-honeypots-show/), [Hunt.io](https://hunt.io/blog/ai-agents-targeting-aerospace-defense-suppliers))*
5. **Patch the highest risk first.** It is mostly known weaknesses that are exploited, only faster. If a server may have been hit before it was patched, also replace its keys and secrets (for example ASP.NET machine keys), because the patch does not lock out an attacker who already has them. Recycle the IIS application pools after patching, because a fileless loader can otherwise stay in memory. Do not reconnect an isolated server until it is patched – unpatched servers were attacked again within 5–15 minutes. Give all domain controllers the same patch level and review who may write to computer objects – a single lagging domain controller was enough for ARTEX to reach domain admin. *([Sophos X-Ops](https://www.sophos.com/en-us/blog/two-days-to-domain-admin-an-artex-experiment), [CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [NCSC-UK](https://www.ncsc.gov.uk/blogs/familiar-weaknesses-exploited-faster-defending-against-agentic-cyber-attacks), [Sophos](https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys), [Bitdefender](https://www.bitdefender.com/en-au/blog/businessinsights/nemesiis-ai-agents-join-edge-exploitation-playbook-in-four-hours), [Huntress](https://huntress.com/blog/nemesiis-exploitation-iis-aspnet, [SOCRadar](https://socradar.io/blog/global-nemesiis-campaign-cve-2026-142748/))*
6. **Find and rotate leaked secrets**, including in git history, configuration files and backups. *([Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign), [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-cairn-autonomous-agent-credential-harvesti/), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/))*
7. **Introduce phishing-resistant MFA**, starting with administrators, and block legacy sign-in methods. Review dormant bot and service accounts, require MFA in policy for service accounts too, and replace long-lived service account credentials with API service integrations using IP-restricted tokens. A password reset must not allow enrolment of a new MFA factor, and internal apps should not allow open self-registration. Block the device code flow with Conditional Access where it is not needed, and turn off SAML debug logging on identity providers. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [Bitrise](https://bitrise.io/artex-incident-report), [Accenture](https://accenture.github.io/cyber-intelligence/artex-intrusion/), [CrowdStrike](https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/), [Okta](https://www.okta.com/blog/threat-intelligence/state-aligned-artex-operator-targets-chipmakers-and-newsmakers/))*
8. **Azure:** restrict Kudu/SCM and disable basic auth for publishing, Shared Key and anonymous blob reads. Use only short-lived user delegation SAS, and rotate and restrict API Management keys. *([FBI](https://www.ic3.gov/CSA/2026/261113.pdf), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [Accenture](https://accenture.github.io/cyber-intelligence/artex-intrusion/))*
9. **Databases:** disable `xp_cmdshell`, creation of MySQL UDFs and unnecessary linked servers. Remove server admin roles from application accounts. *([Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign))*

## Within 30 days: Detect and stop quickly

{:start="10"}
10. **Start with three alerts:** a web server starting a shell, executable files written to the web root, and password spraying followed by a successful sign-in. Ready-made rules and queries are under [detection rules]({{ '/detektionsregler.html' | relative_url }}) (in Swedish). Also watch vendors' updaters: alert on their child processes and on scripts written to the Startup folder, and restrict scripts from ProgramData and Startup with application control. *([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/29/defending-against-artex-with-microsoft-perception/), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/))*
11. **Restrict outbound traffic from servers** and block metadata addresses in features that fetch links. *([Microsoft](https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/), [Sophos](https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign), [CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-cairn-autonomous-agent-credential-harvesti/), [Perplexity](https://www.perplexity.ai/hub/blog/how-perplexity-defended-against-an-autonomous-ai-attacker))*
12. **Protect APIs.** Check authorisation on the server, introduce rate limits and verify JWT signatures. *([FBI](https://www.ic3.gov/PSA/2026/PSA261205), [Okta](https://www.okta.com/blog/threat-intelligence/how-attackers-use-agentic-offensive-frameworks/))*
13. **Prepare containment.** Revoke both sessions and tokens, because a token can otherwise remain valid for 60–90 minutes. Decide in advance who may act immediately, and test that you can rotate any key within 15 minutes. If malware on a machine may have stolen tokens: isolate the machine first and rotate from a clean device – the AI Hulud worm wipes the home directory when it sees its token revoked. *([ThreatDefence/AIR](https://github.com/ThreatDefence/agentic-attack-detections/blob/main/CHANGELOG.md), [Elastic](https://www.elastic.co/security-labs/threat-command/agentic-offensive-frameworks-detection-artex), [CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [Unit 42](https://unit42.paloaltonetworks.com/incident-response-tipping-point/))*
14. **Send logs to a separate system** that is monitored and protected against tampering. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [Huntress](https://www.huntress.com/blog/detecting-artex-intrusions))*

## Long term

{:start="15"}
15. **Limit the damage.** Segment the network, grant least privilege and replace long-lived keys with managed identities or short-lived tokens. Keep build servers away from internal networks and automation platforms off the internet. *([CISA](https://www.cisa.gov/news-events/alerts/2026/11/30/defending-against-malicious-use-agentic-offensive-frameworks), [GTIG](https://cloud.google.com/blog/topics/threat-intelligence/artex-and-friends-enter-agentic-offensive-frameworks), [FBI](https://www.ic3.gov/PSA/2026/PSA261205), [Bitrise](https://bitrise.io/artex-incident-report))*
16. **Use decoys**, such as canary keys. Require human approval when AI tools that read untrusted data are about to make sensitive changes. *([CSA](https://labs.cloudsecurityalliance.org/research/csa-research-note-artex-counter-exploitation-deception-20261/), [Microsoft](https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/), [FBI](https://www.ic3.gov/PSA/2026/PSA261205))*

## What you can skip

- **Old IP lists.** Half of new ARTEX panels are gone after 12 days according to [Recorded Future](https://www.recordedfuture.com/blog/ai-assisted-attack-infrastructure). Use the current list.
- **Hunting based only on the name "artex", user agent or page title.** New versions hide or change them. Hunt for behaviour instead.

## Next steps

- Read the latest issue on the [home page]({{ '/en/' | relative_url }}).
- See [suggested actions]({{ '/atgarder.html' | relative_url }}) day by day (in Swedish).
- Look up terms in the [glossary]({{ '/en/glossary.html' | relative_url }}).

The CISA alert was read through a full reproduction, because cisa.gov could not be fetched. Individual pieces of advice from CERT-EU, NCSC-UK and the Canadian Cyber Centre may be missing.
