---
title: "Guide: privileged access"
layout: intl
lang: en
original: guider/privilegierad-atkomst.md
---
# Guide: privileged access

[← Guides for measures]({{ '/en/guides/' | relative_url }}) · Last updated: 2027-01-01

## Purpose and prerequisites

Separate admin accounts, few permanent privileges and a tightly protected core (Active Directory, backup and virtualisation) keep a stolen account from becoming a stolen organisation. Privileged access (A.8.2) covers 35 % of the total risk value in the [risk register]({{ '/en/risk-register.html' | relative_url }}).

<div class="tabell">

| Risk | Value | What the guide does about it |
| --- | --- | --- |
| R01 Ransomware attacks | 20 | Keeps the attacker from reaching backup, identity and virtualisation at the same time |
| R02 Account theft | 20 | A stolen ordinary account gives no admin privileges |
| R09 Intrusion through a supplier | 16 | Limits what suppliers' and partners' accounts can do |
| R19 Autonomous AI-driven attacks | 16 | Closes old weaknesses in AD that agents exploit |
| R14 AI as an attack surface | 9 | Least privilege for AI agents and apps |
| R12 Insider threat | 8 | Time-limited privileges and logging |

</div>

Much can be done with the tools built into Active Directory and Entra ID. Time-limited activation (Privileged Identity Management) requires Entra ID P2 or Entra ID Governance, for everyone who holds, approves or reviews the roles.

**You will need:** a list of all accounts with admin privileges, in AD, Entra ID, virtualisation, backup and network equipment, and a person responsible for each system in the highest protection tier.

### Start where the risk value is highest

The order follows the register's method: the sum of the risk values for those of the guide's six risks where the register proposes the measure.

<div class="tabell">

| Order | Measure | Risks | Risk value | Share of the register | Part |
| --- | --- | --- | --- | --- | --- |
| 1 | Phishing-resistant MFA, administrators first | R01, R02, R19 | 56 | 22 % | 1 |
| 2 | Service accounts, apps and AI agents: an owner, least privilege, no long-lived secrets | R09, R19, R14 | 41 | 16 % | 4 |
| 3 | Audited and hardened certificate services (AD CS) | R01, R02 | 40 | 16 % | 3 |
| 4 | The highest protection tier: AD, backup, virtualisation and SSO | R01, R19 | 36 | 14 % | 2 |
| 5 | Separate and time-limited admin privileges, for partners too | R09, R12 | 24 | 10 % | 1 |
| 6 | Other AD hardening: same patch level, computer objects, krbtgt | R19 | 16 | 6 % | 3 |

</div>

Several measures can reduce the same risk, so the shares should not be added up. Places 2 to 4 are close together. If you have no AD environment of your own, skip places 3 and 6.

For organisations covered by the Swedish regulation MCFFS 2026:11, the measures also support the requirements on least privilege and restrictive system administration (chapter 4, section 16) and on MFA for system administration (chapter 4, section 17). See the [mapping]({{ '/mcffs-2026-11.html' | relative_url }}) (in Swedish).

## Part 1: Admin accounts

1. **Separate admin accounts.** Nobody administers with the account they use for email and the web. The admin account has no mailbox and is not used on ordinary workstations.
2. **Few Global Administrators.** Two to four in Entra ID, plus two emergency access accounts. The accounts should exist only in the cloud and not be synced from AD. No guests or service principals in the role, and groups only if they are role-assignable and governed with Privileged Identity Management.
3. **Least privilege.** Use specific roles instead of Global Administrator and Domain Admin. Review the roles every quarter.
4. **Time-limited activation.** With Privileged Identity Management the role is activated only when it is needed, with MFA, a justification and approval for the most sensitive roles. No permanent privileged roles for apps.
5. **Phishing-resistant MFA for every admin account.** See [the guide on protecting sign-in]({{ '/en/guides/protect-sign-in.html' | relative_url }}).
6. **Suppliers' and partners' accounts** should be personal, time-limited and logged, and active only while work is under way. See [the guide on partners' delegated privileges]({{ '/en/guides/partner-privileges-and-tap.html' | relative_url }}).
7. **Emergency access accounts** with FIDO2 keys, excluded from Conditional Access, stored securely and with an alert at every sign-in.
8. **Unique local administrator passwords** on every computer and server, with Windows LAPS. A stolen local password then does not work on the next computer.

## Part 2: The highest protection tier

Attackers in the register go for backups, identity services and virtualisation platforms to take out every server at once. Whatever controls everything else must be protected as your most valuable asset.

1. **Identify the systems in the highest tier:** domain controllers, Entra Connect, SSO and federation servers, certificate services (AD CS), backup, hypervisors and their management interfaces.
2. **Administer them only from dedicated admin workstations**, never from a computer used for email and the web.
3. **Block sign-in between tiers.** Separate accounts are not enough if a domain administrator can still sign in to an ordinary computer and leave their credentials there. Deny accounts in the highest tier sign-in to all other servers and clients, with Group Policy or authentication policies in AD.
4. **Detach backup and virtualisation from the ordinary AD.** Their own accounts, phishing-resistant MFA and their own administrators, so that a compromised AD does not give access to recovery.
5. **Check the ESX Admins group if you run VMware.** ESXi hosts joined to AD can give everyone in a domain group with that name full privileges (CVE-2024-37085), and ransomware groups have exploited this. Install the fix, and alert if the group is created or changed.
6. **Patch them first.** SSO servers and identity providers have been exploited to steal signing keys that allow sign-in as any user.
7. **EDR on all of them**, including domain controllers and Linux servers.

## Part 3: Harden Active Directory

Agentic frameworks exploit old, well-known weaknesses in AD. In one test an agent reached domain administrator privileges in just over two working days, using a certificate in the name of a domain controller.

<div class="tabell">

| Measure | Why |
| --- | --- |
| Audit the templates in AD CS and fix ESC1 and ESC2 | Misconfigured templates let ordinary users request certificates in other people's names |
| Check the other known AD CS misconfigurations too, and repeat the check whenever a template changes | The list now runs from ESC1 to ESC17; ESC17 was added in 2026 |
| Web Enrollment only with HTTPS and EPA, NTLM turned off (ESC8) | Stops relay attacks against certificate services |
| Install the July 2026 security update on every certification authority (CVE-2026-54121, Certighost) | Otherwise an ordinary domain account can obtain a certificate for a domain controller. Patching only the domain controllers is not enough |
| MachineAccountQuota set to 0 | Ordinary users cannot add computers to the domain |
| Restrict who may change computer objects, and alert when a computer's DNS name is changed to that of a domain controller | Stops a computer from being given a domain controller's name |
| Same patch level on every domain controller | A domain controller with an older patch level accepted the certificate in the test |
| SMB and LDAP signing required, anonymous LDAP binds turned off | Stops relay attacks and anonymous enumeration |
| Restrict who has directory replication rights (DCSync) | Prevents password hashes for all accounts from being retrieved |
| Remove PowerShell v2 | The old version lacks logging |
| Reset krbtgt twice after a suspected domain compromise, at least 10 hours apart | Invalidates forged Kerberos tickets. The wait matches the default ticket lifetime; check replication before the second reset |

</div>

## Part 4: Service accounts and other non-human identities

1. **Give every service account, app and AI agent an owner.** An account without an owner is not reviewed and never gets closed.
2. **Use gMSA** for service accounts in AD, and managed identities or certificates in the cloud, instead of long-lived passwords.
3. **Protect against Kerberoasting:** long random passwords and AES instead of RC4 for service accounts that must have a password. With the updates from July 2026, domain controllers use only AES for service accounts that have no setting of their own. So look for accounts and domain controllers where RC4 is explicitly allowed.
4. **Deny interactive sign-in** for service accounts. In Entra ID: require MFA for every sign-in with a password, including service accounts.
5. **Least privilege for apps and AI agents.** No permanent privileged roles, no broad Graph permissions that are not used, and restrict administrative API keys to known addresses. Also restrict where apps may sign in from, with Conditional Access for workload identities (requires a Workload ID licence).
6. **Replace secrets that have been exposed**, even if it is not confirmed that they were used.

## Part 5: Follow-up

1. **Map attack paths** with an AD analysis tool such as PingCastle or BloodHound Community Edition, run by yourselves. It shows the same paths an attacker would find.
2. **Review admin roles and service accounts every quarter.** Remove anything that has not been used for 90 days. Close admin accounts on the same day someone leaves or changes duties.
3. **Alert on new admin roles** and on Kerberoasting, pass-the-hash and AD enumeration (alerts 2, 3, 4 and 9 in [the guide on ten alerts]({{ '/en/guides/ten-alerts.html' | relative_url }})).

```kusto
// Changed membership in privileged AD groups, last 30 days
// The groups are given as SIDs, so the query works whatever language AD uses
// The built-in groups (S-1-5-32-...) also give hits from ordinary servers
SecurityEvent
| where TimeGenerated > ago(30d)
| where EventID in (4728, 4729, 4732, 4733, 4756, 4757)
| where TargetSid matches regex @"^S-1-5-21-.+-(512|518|519)$"
    or TargetSid in ("S-1-5-32-544", "S-1-5-32-548", "S-1-5-32-549", "S-1-5-32-551")
| extend Change = iff(EventID in (4728, 4732, 4756), "Added", "Removed")
| project TimeGenerated, Change, Group = TargetUserName, Member = MemberName, MemberSid, Actor = SubjectUserName, Computer
| order by TimeGenerated desc
```

## Checklist

- [ ] Separate admin accounts without email
- [ ] Two to four Global Administrators, plus emergency access accounts with FIDO2
- [ ] Time-limited activation of privileged roles
- [ ] Unique local administrator passwords with Windows LAPS
- [ ] Systems in the highest protection tier identified and administered from admin workstations
- [ ] Accounts in the highest protection tier denied sign-in to all other computers
- [ ] Backup and virtualisation detached from the ordinary AD
- [ ] AD CS audited for ESC1, ESC2 and ESC8
- [ ] The update for CVE-2026-54121 installed on every certification authority
- [ ] MachineAccountQuota set to 0
- [ ] Same patch level on every domain controller
- [ ] SMB and LDAP signing required
- [ ] Suppliers' and partners' accounts personal, time-limited and logged
- [ ] Every service account and app has an owner
- [ ] Attack paths mapped and the shortest ones closed
- [ ] Quarterly review scheduled

## Sources

- [Risk register – the cyber threat landscape 2026/2027]({{ '/en/risk-register.html' | relative_url }}), version 6.17: the measures for R01, R02, R09, R19, R14 and R12
- [Breaking the Agentic Attack Lifecycle](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) – Unit 42, 2026-12-21 (via AOF-Tracker's summary): AD hardening
- [Two days to domain admin: An ARTEX experiment](https://www.sophos.com/en-us/blog/two-days-to-domain-admin-an-artex-experiment) – Sophos X-Ops, December 2026 (via AOF-Tracker's summary): the test in part 3
- Microsoft: [best practices for Entra ID roles](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/best-practices), [licensing](https://learn.microsoft.com/entra/fundamentals/licensing), [the AD tier model](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model), [resetting krbtgt](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/ad-forest-recovery-resetting-the-krbtgt-password) and [RC4 in Kerberos, KB5073381](https://support.microsoft.com/en-us/kb/5073381)
- [Ransomware operators exploit ESXi hypervisor vulnerability](https://www.microsoft.com/en-us/security/blog/2024/07/29/ransomware-operators-exploit-esxi-hypervisor-vulnerability-for-mass-encryption/) – Microsoft, 2024-07-29: the ESX Admins group
- [AD CS audit: ESC classes, Certighost and detection](https://hard2bit.com/en/blog/ad-cs-audit-certificate-templates-esc1-strong-mapping-detection/) – hard2bit, November 2026 (secondary): CVE-2026-54121
- [AD CS ESC Attacks in 2026](https://securew2.com/blog/ad-cs-esc-escalation-catalog) – SecureW2, 2026-12-22 (secondary): ESC1–ESC17
- [Microsoft Entra security recommendations vs CIS Benchmark](https://ellisbarrett.com/blog/microsoft-entra-security-recommendations-vs-cis-benchmark/) – ellisbarrett.com, 2026-12-21 (secondary): number of Global Administrators and emergency access accounts

The table and field names in the KQL query are based on the SecurityEvent log schema. The query has not been test-run against a workspace.
