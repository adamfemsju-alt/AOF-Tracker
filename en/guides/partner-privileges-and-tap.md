---
title: "Guide: partners' delegated privileges and Temporary Access Pass in Microsoft Entra"
layout: intl
lang: en
original: guider/partnerbehorigheter-och-tap.md
---
# Guide: partners' delegated privileges and Temporary Access Pass in Microsoft Entra

[← Guides for measures]({{ '/en/guides/' | relative_url }}) · **Version 2** · Last updated: 2026-12-27

## Purpose and prerequisites

This guide implements three measures that were added to risk R09 (compromise of a supplier or MSP) in version 6.13 of the [risk register]({{ '/en/risk-register.html' | relative_url }}). They are based on the compromise of a Microsoft partner on 19–20 December 2026: an attacker signed in with stolen credentials, bypassed MFA with a Temporary Access Pass (TAP) and used the partner's delegated administrator rights in its customers' environments. The partner, the distributor Dicker Data, states that 62 Microsoft tenants managed by 53 resellers were targeted and that several of them were accessed. The investigation is still ongoing.

The guide is written for Microsoft Entra ID and Microsoft 365. It is intended for those who administer the identity platform and those who monitor security logs.

**You will need:**

- Global Reader to review. Authentication Policy Administrator to change the TAP policy. Global Administrator to remove partner relationships.
- Sign-in and audit logs from Entra ID sent to Microsoft Sentinel or a Log Analytics workspace, for the KQL queries in parts 2 and 3.
- A list of the partners you have agreements with, so that you can decide which relationships are needed.

## Part 1: Review and restrict partners' privileges

The goal is that no partner has more privileges in your environment than the agreement requires, and that no one has privileges forever. Old DAP relationships give the partner Global Administrator and should be removed. GDAP relationships should have narrow roles and an end date.

1. **List the partner relationships.** In the Microsoft 365 admin center, go to **Settings > Partner relationships**. A partner with **Global Administrator** in the **Roles** column has DAP.
2. **Remove DAP.** Select the partner, select the row where **Relationship type** is **Reseller**, select **Remove roles** and confirm with **Yes**. The partner can still buy licences on your behalf; ask the partner to remove that in Partner Center too if it is not needed.
3. **Review each GDAP relationship.** Note for each relationship which roles it grants and when it expires. Compare with what the partner actually does under the agreement. A GDAP relationship can last at most two years.
4. **Remove what is not needed.** End a relationship that has no agreement or has not been used for a long time: select the partner, **Remove roles**, **Yes**. Both parties receive an email that the relationship has ended. Members of the partner's security group then lose access.
5. **Ask for narrower roles.** Ask the partner to create a new relationship with only the roles needed, e.g. support roles instead of administrator roles, and with the shortest possible duration. Global Administrator should not be included.
6. **Turn off auto extend.** Auto extend prolongs a relationship by six months at a time until someone turns it off. Ask the partner to turn it off, so that the relationship has to be approved again.
7. **Review the partner's apps.** Under **Entra ID > Enterprise applications**, review apps that the partner has added or owns. The Graph property appOwnerOrganizationId shows which tenant owns an app. Remove apps from the partner that are not in use, and review the permissions granted to those that are needed. Every app should have a named owner in your organisation, and high-privilege Graph permissions that the app does not use should be removed.
8. **Review the partner's Azure permissions.** They are managed separately from GDAP. Check **Access control (IAM)** on every subscription. If the partner's Foreign Principal has the Owner role, replace it with Reader and Support Request Contributor unless the partner needs more. Do not choose Reader and Data Access, which can expose storage keys.
9. **Control partner sign-ins with Conditional Access.** Create a policy for the user type **Service provider users** under guest or external users, and specify the partner's tenant. Allow only the partner's known network addresses if possible, since the attacker in December had already got past MFA at the partner. Start in report-only mode: policies for external users can interfere with GDAP access.
10. **Repeat quarterly** and whenever an agreement changes. Add the review to your supplier follow-up routine.

## Part 2: Restrict Temporary Access Pass

A Temporary Access Pass (TAP) is a time-limited code that counts as strong authentication. Anyone who can create a TAP for an account can therefore sign in to that account while bypassing MFA. Restrict who can receive and create passes, and how long they are valid.

The policy is under **Entra ID > Authentication methods > Policies > Temporary Access Pass** and requires the Authentication Policy Administrator role.

| Setting | Default | Recommendation |
| --- | --- | --- |
| Enabled | Depends on the tenant | If you use TAP, e.g. when onboarding new staff or for recovery through the service desk |
| Include | All users | A group for new staff and recovery, not everyone |
| Exclude | – | Administrators, emergency access accounts and service accounts |
| Minimum lifetime | 1 hour | 1 hour |
| Maximum lifetime | 8 hours | 8 hours or shorter (allowed 10 minutes–30 days) |
| Default lifetime | 1 hour | 1 hour |
| One-time use | Off | **On** |
| Length | 8 characters | 12 characters or more (allowed 8–48) |

**Who can create passes.** A Privileged Authentication Administrator can create passes for administrators and regular users. An Authentication Administrator can create passes for regular users. No one can create a pass for themselves.

1. Give these roles to few people, and only on a time-limited basis through Privileged Identity Management if you have it.
2. Do not give partners these roles through GDAP unless they need them. Otherwise an attacker who takes over the partner can create passes in your environment.
3. Require whoever creates a pass to first verify the user through another channel, e.g. a video call with identification.
4. If you do not use TAP: leave the policy turned off. If the service desk gives users a pass instead of a temporary password during recovery, which is preferable, the policy should be on with the settings above, and the alerts in part 2b should be deployed before it is turned on.

Three things to know: a new pass replaces a valid one, and tokens issued at a TAP sign-in are valid at most until the pass expires, but existing sessions are not revoked when the pass is deleted. Revoke sessions separately if you suspect misuse. With one-time passes, the user must also register the new method, e.g. a FIDO2 key, within 10 minutes of signing in.

## Part 2b: Alert on Temporary Access Pass

Every pass created and every sign-in with a pass should be visible to whoever monitors the logs. The queries below are written for Microsoft Sentinel with the Entra ID log connector. Check the field values against a few test passes of your own before turning them into alert rules, as the texts can vary.

**Passes created and deleted** (audit log):

```kusto
AuditLogs
| where TimeGenerated > ago(7d)
| where OperationName in ("Admin registered security info", "Admin deleted security info")
| where ResultReason has "temporary access pass"
| extend Creator = tostring(InitiatedBy.user.userPrincipalName),
         TargetUser = tostring(TargetResources[0].userPrincipalName)
| project TimeGenerated, OperationName, Creator, TargetUser, ResultReason
```

**Sign-ins with a pass** (sign-in log):

```kusto
SigninLogs
| where TimeGenerated > ago(7d)
| where ResultType == 0
| mv-expand ad = todynamic(AuthenticationDetails)
| where tostring(ad.authenticationMethod) == "Temporary Access Pass"
| project TimeGenerated, UserPrincipalName, IPAddress, Location, AppDisplayName, CrossTenantAccessType
```

**Alert rules to build on the queries:**

| Alert | Condition | Severity |
| --- | --- | --- |
| Pass for privileged account | A pass is created for an account with an administrator role | High |
| Unknown creator | The creator is not on the list of internal administrators allowed to create passes, or comes from a partner | High |
| Pass followed by role assignment | Sign-in with a pass and, within one hour, a new role assignment, a new account or a password reset by the same user | High |
| Pass from unexpected location | Sign-in with a pass from a country or network that is not yours | Medium |
| Many passes | More than three passes created by the same person within 24 hours | Medium |
| Every pass | All passes created are sent to a channel for daily review | Low |
| Admin role activated | Someone activates or is assigned a privileged role, including through Privileged Identity Management | Medium |
| Suspicious activity reported | A user reports an MFA request they did not start | High |

Microsoft Defender for Identity has its own alerts for Temporary Access Pass. **Suspicious sign-in via Temporary Access Pass** (medium) fires when the person who created the pass had suspicious sign-ins beforehand. **Reciprocal Temporary Access Pass creation between users** was added in June 2026. Check that the alerts are active and reach the incident queue.

## Part 2c: Protect policies, users' warnings and emergency access

Three settings make it harder for an attacker with admin privileges to lower protection, and easier for users to raise the alarm. The first two are not checked by the CIS benchmark for Microsoft 365.

1. **Protected actions for Conditional Access.** Require extra strong sign-in from anyone who creates, changes or deletes Conditional Access policies and named locations. This requires Entra ID P1.
    1. Create an authentication context under **Entra ID > Conditional Access > Authentication contexts**.
    2. Create a Conditional Access policy that applies to that context and requires phishing-resistant MFA. Exclude the emergency access accounts and turn the policy on, not just in report-only mode.
    3. Under **Entra ID > Roles & admins > Protected actions**, link the context to the permissions to create, change and delete Conditional Access policies and named locations.
    4. Test with a second administrator account before signing out, so that no one is locked out.
2. **Let users report suspicious activity.** Under **Entra ID > Authentication methods > Settings**, set **Report suspicious activity** to **Enabled** for all users, not Microsoft managed. A user who receives an MFA request they did not start can then report it immediately.
3. **Emergency access accounts with phishing-resistant sign-in only.** The emergency access accounts should only be able to sign in with e.g. FIDO2 keys, be excluded from TAP and raise an alert at every sign-in.

## Part 3: Review your own environment after an incident at a partner

Start reviewing on the day you learn of the incident, even if the partner has not been in touch. In the December compromise the attacker reached several customer environments within two days. The partner states that everyone confirmed as affected has been contacted, but the investigation is ongoing.

1. **Preserve the logs.** Export audit and sign-in logs from at least one week before the partner's first known day of attack. Unless the logs are forwarded, Entra ID keeps them for 30 days with P1 or P2, but only 7 days in the free edition. Also export the Azure activity log, which is kept for 90 days.
2. **Restrict the partner temporarily.** If the partner cannot confirm that the attacker is out: remove the roles in the partner relationship (part 1, step 4). This cannot be undone; the partner has to request a new relationship afterwards.
3. **Run the queries below** and go through everything done by partner accounts and by unknown actors since the start date.
4. **Look for persistent access:**
    - new users, especially with names that look machine-generated
    - new or changed administrator roles
    - password resets and new MFA methods or passes that no one requested
    - new app registrations, enterprise applications, secrets, certificates and consents
    - changes to Conditional Access, trusted locations and domain federation
    - new role assignments, Run Command on virtual machines and listed keys in the Azure activity log
    - users that were created and then deleted (the list of deleted users)
5. **Clean up.** Preserve evidence before you change anything. Disable unknown accounts and apps rather than deleting them straight away, and remove unknown role assignments, secrets and sign-in methods. Revoke sessions for all affected accounts, change their passwords and re-register their MFA methods.
6. **Monitor for 30 days.** Keep the alerts in part 2b at high priority and review partner sign-ins weekly.
7. **Assess reporting obligations.** A compromise of the identity platform may be a reportable incident under the Swedish Cybersecurity Act or the GDPR.

**Sign-ins from the partner's tenant** (change the start date):

```kusto
let start = datetime(2026-12-18);
union isfuzzy=true SigninLogs, AADNonInteractiveUserSignInLogs
| where TimeGenerated >= start
| where CrossTenantAccessType == "serviceProvider"
| summarize SignIns = count(), First = min(TimeGenerated), Last = max(TimeGenerated),
            Addresses = make_set(IPAddress, 20), Apps = make_set(AppDisplayName, 20)
    by UserPrincipalName, HomeTenantId
```

**Changes that can give persistent access:**

```kusto
let start = datetime(2026-12-18);
AuditLogs
| where TimeGenerated >= start
| where OperationName in~ ("Add user", "Add member to role", "Add eligible member to role",
    "Reset password", "Reset user password", "Reset password (by admin)",
    "Admin registered security info", "Add application", "Add service principal",
    "Add service principal credentials", "Consent to application",
    "Add owner to application", "Add owner to service principal",
    "Add app role assignment to service principal", "Add delegated permission grant",
    "Add Conditional Access policy", "Update Conditional Access policy",
    "Delete Conditional Access policy", "Add named location", "Update named location",
    "Add partner to company", "Set domain authentication",
    "Set federation settings on domain")
    or OperationName has "Certificates and secrets"
| extend Actor = coalesce(tostring(InitiatedBy.user.userPrincipalName),
                          tostring(InitiatedBy.app.displayName)),
         Target = tostring(TargetResources[0].displayName)
| project TimeGenerated, OperationName, Actor, Target, Result
| order by TimeGenerated desc
```

Pay particular attention to rows where the actor is a partner account or is missing altogether.

### Indicators from the December compromise

Dicker Data published the indicators on 22 December 2026. They apply to this incident only and may change. A match on a tool is not proof, since the tools are common in legitimate administration.

| Type | Indicator |
| --- | --- |
| IP ranges | 38.179.74[.]0/24, 149.126.93[.]0/24, 154.64.155[.]0/24 |
| User names | Start with zz, zed or gdapops, usually followed by 4–5 digits |
| Apps | App registrations and enterprise applications starting with zz |
| Tools | Microsoft Azure CLI, python-requests, Python-urllib and curl that no one at your organisation or the partner has used |

**Sign-ins matching the indicators:**

```kusto
let start = datetime(2026-12-18);
union isfuzzy=true SigninLogs, AADNonInteractiveUserSignInLogs
| where TimeGenerated >= start
| where ipv4_is_in_any_range(IPAddress, "38.179.74.0/24", "149.126.93.0/24", "154.64.155.0/24")
    or UserPrincipalName matches regex @"(?i)^(zz|zed|gdapops)"
| project TimeGenerated, UserPrincipalName, IPAddress, AppDisplayName, ResultType, CrossTenantAccessType
| order by TimeGenerated desc
```

Treat a successful sign-in (ResultType 0) from these ranges as a compromise. A failed one only shows an attempt.

## Checklist

- [ ] All DAP relationships removed
- [ ] Every GDAP relationship has an agreement, narrow roles, an end date and no auto extend
- [ ] The partner's apps reviewed and unused ones removed
- [ ] The partner's Azure permissions reviewed and the Owner role removed where it is not needed
- [ ] Conditional Access policy for service provider users tested in report-only mode and turned on
- [ ] TAP policy turned off, or limited to a group with one-time use and a maximum lifetime of 8 hours
- [ ] Administrators and emergency access accounts excluded from TAP
- [ ] The roles that can create passes restricted and time-limited
- [ ] Alert rules for passes deployed and tested with a test pass
- [ ] Defender XDR alerts for suspicious passes checked
- [ ] Routine for incidents at a partner added to the incident plan, with the queries in part 3
- [ ] Review of partner relationships added as a quarterly task
- [ ] Every enterprise application has an owner and no unused high-privilege Graph permissions
- [ ] Protected actions required for changes to Conditional Access
- [ ] Report suspicious activity turned on for all users
- [ ] Emergency access accounts sign in only with a phishing-resistant method
- [ ] Tenant checked against both the CIS benchmark and Microsoft's own recommendations, e.g. with the open-source tool Maester

## Changes in version 2

- New steps in part 1: the partner's Azure permissions and Conditional Access for partner sign-ins.
- New in part 3: indicators from the December compromise with a query of their own, and checks in Azure.
- Corrected: how long logs are kept (7 days in the free edition), how the passes were used in the compromise and who was contacted.
- Corrected in KQL: the queries start on 18 December, the partner query covers non-interactive sign-ins and the change query is no longer case-sensitive.
- Clean-up starts with preserving evidence and disabling, not deleting.
- The names of Microsoft Defender's alerts for Temporary Access Pass have been added.

## Sources

- [Review partner administrative privileges](https://learn.microsoft.com/en-us/microsoft-365/commerce/review-partner-admin-privileges) – Microsoft Learn
- [Customer-led termination of a GDAP relationship](https://learn.microsoft.com/en-us/partner-center/gdap-customer-terminate) – Microsoft Learn
- [GDAP frequently asked questions](https://learn.microsoft.com/partner-center/gdap-faq) – Microsoft Learn
- [Configure Temporary Access Pass](https://learn.microsoft.com/entra/identity/authentication/howto-authentication-temporary-access-pass) – Microsoft Learn
- [Cyber security incident update](https://www.dickerdata.com.au/blog/cyber-security-incident-update) – Dicker Data, 2026-12-21
- [Check your Microsoft tenancy](https://www.dickerdata.com.au/blog/check-your-microsoft-tenancy) – Dicker Data, 2026-12-22
- [Key updates to GDAP and Azure permissions](https://www.dickerdata.com.au/blog/key-updates-to-gdap-and-azure-permissions) – Dicker Data, 2026-12-24
- [Conditional Access: users and groups](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-users-groups) – Microsoft Learn
- [Microsoft Entra audit log activities](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-audit-activities) – Microsoft Learn
- [Defender for Identity XDR alerts](https://learn.microsoft.com/en-us/defender-for-identity/alerts-xdr) and [What's new](https://learn.microsoft.com/en-us/defender-for-identity/whats-new) – Microsoft Learn
- [Hackers breach Microsoft cloud partner environments at Dicker Data](https://www.bleepingcomputer.com/news/security/hackers-breach-microsoft-cloud-partner-environments-at-dicker-data/) – BleepingComputer, 2026-12-22 (secondary)
- [Microsoft Entra security recommendations vs CIS Benchmark](https://ellisbarrett.com/blog/microsoft-entra-security-recommendations-vs-cis-benchmark/) – ellisbarrett.com, 2026-12-21 (secondary)

The operation and field names in the KQL queries are based on the Entra ID log schema and have not been test-run against a workspace.
