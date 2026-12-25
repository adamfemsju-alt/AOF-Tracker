---
title: "Guide: ten alerts that cover most attacks"
layout: intl
lang: en
original: guider/tio-larm.md
---
# Guide: ten alerts that cover most attacks

[← Guides for measures]({{ '/en/guides/' | relative_url }}) · Last updated: 2026-12-26

## Purpose and prerequisites

Ten alerts on chains and behaviours catch most of the attacks in the [risk register]({{ '/en/risk-register.html' | relative_url }}) using logs that most organisations already have. Monitoring and alerting (ISO 27002 A.8.16) covers 70 % of the register's total risk value, more than any other control. The guide favours a few alerts with high precision over collecting everything.

The alerts are based on what the attacks in the register actually do: password spraying, Kerberoasting and Active Directory enumeration, web servers that start running commands, security software being turned off, new credentials on apps and large data extractions. Agentic frameworks (R19) do the same things, but faster and sometimes below volume limits. That is why several rules alert on combinations rather than on counts.

**You will need:**

- Microsoft Sentinel or advanced hunting in Microsoft Defender XDR. The queries are written in KQL; the principles can be carried over to other SIEMs.
- Security logs from domain controllers and servers, sign-in and audit logs from Entra ID, and EDR on clients and servers, as described in part 1.
- An on-call function that can act on high-severity alerts within one hour, also outside office hours.

The thresholds in alerts 1–4 come from Unit 42. The other thresholds are suggested starting values to adjust after two weeks.

## Part 1: Logging baseline

The alerts only work if the right events are logged and kept long enough. An agentic attack can take over a domain in under three hours, but the bursts can also be days apart. Check the table before creating the alerts.

| Log source | What must be enabled | Retention | Alerts |
| --- | --- | --- | --- |
| Domain controllers | Advanced auditing: Logon (4624, 4625), Special Logon (4672), Kerberos Service Ticket Operations (4769), User Account Management (4720) | At least 90 days | 1, 2, 3, 6 |
| File servers and servers | File Share and Detailed File Share (5140, 5145), scheduled tasks (4698), installed services (4697) | At least 90 days | 4, 6 |
| PowerShell | Script block logging (4104) and module logging (4103) | At least 90 days | 5, 6 |
| Entra ID | Sign-in and audit logs to a SIEM or storage; without export they are kept for only 30 days | At least 90 days | 8, 9 |
| Microsoft 365 | Audit log in Purview turned on | At least 90 days | 10 |
| EDR | Clients and all servers, including Linux servers and domain controllers, with tamper protection on | At least 30 days in EDR, longer in the SIEM | 5, 6, 7 |
| Network equipment and edge devices | Logs to central storage | At least 12 months | Support for investigations |

Security logs needed to detect espionage should be kept for at least 12 months. State actors are detected after a median of about four months (R07).

**Quick check:** run the query below. An event type that is missing, or comes from only a few servers, means the logging must be fixed before the alerts can rely on it.

```kusto
SecurityEvent
| where TimeGenerated > ago(1d)
| where EventID in (4624, 4625, 4672, 4769, 5140, 5145, 4698, 4697)
| summarize Events = count(), Computers = dcount(Computer) by EventID
| order by EventID asc
```

## Part 2: The ten alerts

The alerts cover the three stages that almost every attack in the register goes through: getting in and taking accounts (1, 5, 8, 9), moving around and gaining a foothold (2, 3, 4, 6, 7) and taking data out (10). An attack that gets past one alert should be caught by the next.

| No. | Alert | Condition (starting value) | Severity | Risks |
| --- | --- | --- | --- | --- |
| 1 | Password spraying | Failed network logons against more than 10 accounts from the same address in one hour, or more than 100 in 24 hours | Medium | R02, R19, R01 |
| 2 | Kerberoasting | Kerberos tickets with RC4 for at least 4 service accounts from the same source within 12 hours | High | R19, R01 |
| 3 | Pass-the-hash | NTLM network logon with privileges (4624 followed by 4672 within one minute) from a computer that is not an admin workstation | High | R19, R01 |
| 4 | SMB sweep and AD enumeration | A source connects to more than 30 servers' file shares in 5 minutes, or queries srvsvc, lsarpc and samr in under one minute | High | R19, R01, R07 |
| 5 | Web server runs commands | A web server or database process starts a command prompt, PowerShell, a shell or a compiler | High | R04, R19, R01 |
| 6 | Several new persistence mechanisms | At least two different ways of restarting itself on the same host within 10 minutes | High | R19, R01, R04 |
| 7 | Security software tampered with | Exclusions added to the security software, real-time protection turned off or a known vulnerable driver loaded | High | R01, R04, R10 |
| 8 | New secret on app | A new secret or certificate is added to an app or service principal; high severity if the same actor does so on several apps within one hour | Medium/High | R09, R19, R14 |
| 9 | Privileged role or new sign-in method | New admin role, or a new MFA method or Temporary Access Pass on an account with an admin role | High | R02, R09, R19, R12 |
| 10 | Large data extraction | A user downloads or syncs more than 500 files in one hour, or an app or account reads an unusually large number of records from a production database | Medium | R01, R19, R12, R13 |

Alert 9 overlaps with the alerts in the [guide on partners' delegated privileges and Temporary Access Pass]({{ '/en/guides/partner-privileges-and-tap.html' | relative_url }}). If you have already implemented those, it is enough to check that role assignments are included.

## Part 3: Queries for alerts 1–5

The queries are written for Microsoft Sentinel (the SecurityEvent and SigninLogs tables) and advanced hunting in Defender XDR (DeviceProcessEvents). Try each query against the last 14 days before turning it into an alert rule. If it returns many hits, put known sources on an exclusion list rather than raising the threshold.

### Alert 1: Password spraying

```kusto
// Active Directory: fast spraying (change 1h to 1d and 10 to 100 for slow spraying)
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 4625 and LogonType == 3
| summarize Accounts = dcount(TargetAccount), Attempts = count() by IpAddress
| where Accounts > 10
```

```kusto
// Entra ID: wrong password against many accounts from the same address
SigninLogs
| where TimeGenerated > ago(1h)
| where ResultType == "50126"
| summarize Accounts = dcount(UserPrincipalName), Attempts = count() by IPAddress
| where Accounts > 10
```

### Alert 2: Kerberoasting

```kusto
SecurityEvent
| where TimeGenerated > ago(12h)
| where EventID == 4769 and TicketEncryptionType == "0x17"
| where ServiceName !endswith "$" and ServiceName != "krbtgt"
| summarize ServiceAccounts = dcount(ServiceName), List = make_set(ServiceName, 20) by IpAddress, TargetAccount
| where ServiceAccounts >= 4
```

### Alert 3: Pass-the-hash

```kusto
let adminWorkstations = dynamic(["PAW01", "PAW02"]); // your admin workstations
let ntlm = SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 4624 and LogonType == 3 and AuthenticationPackageName == "NTLM"
| project T1 = TimeGenerated, Computer, TargetLogonId, TargetAccount, IpAddress, WorkstationName;
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 4672
| project T2 = TimeGenerated, Computer, SubjectLogonId
| join kind=inner ntlm on Computer, $left.SubjectLogonId == $right.TargetLogonId
| where T2 between (T1 .. T1 + 1m)
| where WorkstationName !in~ (adminWorkstations)
| project T1, Computer, TargetAccount, IpAddress, WorkstationName
```

### Alert 4: SMB sweep and AD enumeration

```kusto
// Sweep: one source against many servers' file shares
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 5140
| summarize Servers = dcount(Computer) by IpAddress, bin(TimeGenerated, 5m)
| where Servers > 30
```

```kusto
// Enumeration: srvsvc, lsarpc and samr in under one minute (typical of BloodHound)
SecurityEvent
| where TimeGenerated > ago(1h)
| where EventID == 5145 and RelativeTargetName in ("srvsvc", "lsarpc", "samr")
| summarize Pipes = dcount(RelativeTargetName), Start = min(TimeGenerated), End = max(TimeGenerated)
    by IpAddress, Computer
| where Pipes == 3 and End - Start < 1m
```

### Alert 5: Web server runs commands

```kusto
DeviceProcessEvents
| where Timestamp > ago(1h)
| where InitiatingProcessFileName in~ ("w3wp.exe", "httpd", "nginx", "php-fpm", "tomcat9.exe",
    "sqlservr.exe", "postgres", "mysqld")
| where FileName in~ ("cmd.exe", "powershell.exe", "pwsh.exe", "sh", "bash", "dash",
    "csc.exe", "certutil.exe", "curl", "wget")
| project Timestamp, DeviceName, InitiatingProcessFileName, FileName, ProcessCommandLine, AccountName
```

Add more web server processes if you run e.g. Java or Node applications, but start with a well-defined list. Every hit should be investigated: a web server should almost never start a command prompt.

## Part 4: Queries for alerts 6–10

Alerts 6 and 7 combine Windows logs and EDR data and require Defender XDR data to be sent to Sentinel. Computer names can differ between sources (short name or fully qualified domain name); normalise them if hits are not combined.

### Alert 6: Several new persistence mechanisms

```kusto
let start = ago(1h);
union
  (SecurityEvent | where TimeGenerated > start and EventID == 4698
     | project TimeGenerated, Host = tolower(Computer), Type = "Scheduled task"),
  (SecurityEvent | where TimeGenerated > start and EventID == 4697
     | project TimeGenerated, Host = tolower(Computer), Type = "New service"),
  (SecurityEvent | where TimeGenerated > start and EventID == 4720
     | project TimeGenerated, Host = tolower(Computer), Type = "New account"),
  (DeviceRegistryEvents | where TimeGenerated > start and ActionType == "RegistryValueSet"
     and RegistryKey has @"\CurrentVersion\Run"
     | project TimeGenerated, Host = tolower(DeviceName), Type = "Registry autostart"),
  (DeviceFileEvents | where TimeGenerated > start
     and (FolderPath endswith "authorized_keys" or FolderPath has_any ("/etc/cron", "/var/spool/cron"))
     | project TimeGenerated, Host = tolower(DeviceName), Type = "SSH key or cron")
| summarize Types = dcount(Type), List = make_set(Type) by Host, bin(TimeGenerated, 10m)
| where Types >= 2
```

The alert assumes that User Account Management auditing (4720) is also turned on. Installations and updates can cause hits; exclude known deployment tools by process, not by computer.

### Alert 7: Security software tampered with

```kusto
let start = ago(1h);
union
  (DeviceRegistryEvents | where Timestamp > start and ActionType == "RegistryValueSet"
     and RegistryKey has @"\Windows Defender\Exclusions"
     | project Timestamp, DeviceName, Type = "Exclusion in registry", Detail = RegistryValueName),
  (DeviceProcessEvents | where Timestamp > start
     and ProcessCommandLine has_any ("Add-MpPreference", "Set-MpPreference")
     and ProcessCommandLine has_any ("ExclusionPath", "ExclusionProcess", "DisableRealtimeMonitoring")
     | project Timestamp, DeviceName, Type = "Exclusion via PowerShell", Detail = ProcessCommandLine),
  (DeviceEvents | where Timestamp > start and ActionType startswith "AsrVulnerableSignedDriver"
     | project Timestamp, DeviceName, Type = "Vulnerable driver", Detail = FileName)
```

Turn on the ASR rule that blocks vulnerable signed drivers, and tamper protection in Defender. Most attempts to turn off protection will then be stopped and become visible at the same time.

### Alert 8: New secret on app

```kusto
AuditLogs
| where TimeGenerated > ago(1h)
| where OperationName == "Add service principal credentials"
    or OperationName has "Certificates and secrets"
| extend Actor = coalesce(tostring(InitiatedBy.user.userPrincipalName),
                          tostring(InitiatedBy.app.displayName)),
         App = tostring(TargetResources[0].displayName)
| summarize Apps = dcount(App), List = make_set(App, 20) by Actor
| extend Severity = iff(Apps > 1, "High", "Medium")
```

### Alert 9: Privileged role or new sign-in method

Put your administrator accounts in a Sentinel watchlist named Adminkonton with the column UPN.

```kusto
let admins = _GetWatchlist("Adminkonton") | project UPN = tolower(tostring(UPN));
AuditLogs
| where TimeGenerated > ago(1h)
| where OperationName in ("Add member to role", "Add eligible member to role",
    "Add member to role completed (PIM activation)", "Admin registered security info",
    "User registered security info")
| extend Actor = coalesce(tostring(InitiatedBy.user.userPrincipalName),
                          tostring(InitiatedBy.app.displayName)),
         Target = tolower(tostring(TargetResources[0].userPrincipalName))
| where OperationName has "role" or Target in (admins)
| project TimeGenerated, OperationName, Actor, Target, ResultReason
```

### Alert 10: Large data extraction

```kusto
OfficeActivity
| where TimeGenerated > ago(1h)
| where Operation in ("FileDownloaded", "FileSyncDownloadedFull")
| summarize Files = count(), Sites = make_set(Site_Url, 10) by UserId
| where Files > 500
```

There is no common query for production databases. Turn on the database's own auditing and alert when an account or application reads significantly more records than normal or starts an export. In a case described by Microsoft, about 19 million records were exfiltrated in nine minutes, so the alert must come within minutes, not at a daily review.

## Part 5: Handling the alerts

An alert only helps if someone acts on it in time. Decide on the response before the alerts are turned on, so that the on-call person does not have to ask for permission in the middle of the night.

### Who owns the capability?

Alerting is not a technical setting but a capability that someone has to own. An alert at 3 a.m. only helps if someone sees it, is allowed to act and knows what applies. When responsibility is split between IT, security and an external provider, there is a high risk that no one owns the whole. Under the Swedish Cybersecurity Act, top management is responsible for ensuring that risks are managed.

Five questions top management should ask:

1. Who is responsible for the alerts working and for someone acting on them, around the clock, including at weekends and during holidays?
2. Have we decided in advance what the on-call person may do without asking, e.g. block an account, isolate a server or shut down a service?
3. How quickly do we act on a serious alert today, and when did we last test it?
4. If a provider monitors for us: what does the contract say about response times, what the provider may do and what is escalated to us?
5. Do we keep logs long enough to investigate an intrusion that is only discovered after months?

### The routine

1. **Escalate alert bursts immediately.** Three or more different alerts on the same account or host within one hour should be treated as a possible agent attack, at the highest severity. Agents try many paths in parallel and therefore raise many alerts in a short time.
2. **Pre-approve containment.** Decide in advance that the on-call person may block an account, isolate a host in EDR and block an address without asking. When an account is blocked, sessions and tokens should be revoked at the same time, and continuous access evaluation should be on. Otherwise cloud tokens can remain valid for 60–90 minutes.
3. **Respond within one hour.** High-severity alerts should get a first action within one hour, also at night and at weekends.
4. **Start in test mode.** Let each rule run for two weeks without creating incidents. Note the false positives, add exclusions by source or process, then turn on incidents.
5. **Test that the alerts work.** Trigger each alert on a test computer or test account: an exclusion in the security software, a scheduled task and an autostart at the same time, a test secret on a test app, a few failed sign-ins against several test accounts. Repeat after major changes to logging.
6. **Review quarterly.** Check that the log sources are still delivering (the quick check in part 1), which alerts have fired and whether any attack in the wider world calls for a new alert.

**Alert bursts in Sentinel:**

```kusto
SecurityAlert
| where TimeGenerated > ago(1h)
| where isnotempty(CompromisedEntity)
| summarize Alerts = dcount(AlertName), List = make_set(AlertName, 20) by CompromisedEntity
| where Alerts >= 3
```

If you use AI services in the cloud: add an eleventh alert on sharp cost spikes. Stolen AI keys and attackers running their own agents at your expense often show up first on the invoice.

## Checklist

- [ ] The log sources in part 1 deliver from all domain controllers and servers (the quick check shows all event types)
- [ ] Identity and directory logs kept for at least 90 days, security logs for at least 12 months
- [ ] EDR with tamper protection on all servers, including Linux servers and domain controllers
- [ ] Alerts 1–4 (identity and Active Directory) in production
- [ ] Alerts 5–7 (servers and clients) in production
- [ ] Alerts 8–10 (cloud and data) in production
- [ ] Auditing turned on in production databases with customer data
- [ ] Rule for alert bursts in production
- [ ] Containment pre-approved and documented, with tokens revoked when an account is blocked
- [ ] On-call function that responds within one hour to high-severity alerts
- [ ] Each alert tested on a test computer or test account
- [ ] Quarterly review scheduled

## Sources

- [Risk register – Cyber threat landscape 2026/2027]({{ '/en/risk-register.html' | relative_url }}), version 6.13 – top 10 measures and risks R01, R04, R07, R09, R10, R12, R13, R14, R19
- [Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks](https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/) – Unit 42, 2026-12-21: the thresholds in alerts 1–4, 90 days of logs and tokens that remain valid after an account is blocked
- [Behind the prompts: What agentic attackers' own conversations reveal](https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/) – Microsoft, 2026-12-23: mass export from a production database (alert 10)

The information from Unit 42 and Microsoft is taken from the AOF-Tracker summary of 2026-12-25. The table, field and operation names in the KQL queries are based on the Sentinel and Defender XDR log schemas and have not been test-run against a workspace.
