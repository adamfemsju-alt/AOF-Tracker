---
title: "Guide: protect sign-in"
layout: intl
lang: en
original: guider/skydda-inloggningen.md
---
# Guide: protect sign-in

[← Guides for measures]({{ '/en/guides/' | relative_url }}) · Last updated: 2026-12-28

## Purpose and prerequisites

Phishing-resistant MFA for everyone and closed back doors to sign-in stop one of the most common ways in described in the [risk register]({{ '/en/risk-register.html' | relative_url }}): stolen accounts. Secure authentication (A.8.5) covers 37 % and management of authentication information (A.5.17) 34 % of the register's total risk value.

| Risk | Value | What the guide does about it |
| --- | --- | --- |
| R02 Account theft | 20 | Stops phishing with AiTM kits, device code phishing, abuse of account recovery and automated testing of stolen credentials |
| R01 Ransomware attacks | 20 | Closes off intrusions through stolen accounts |
| R19 Autonomous AI-driven attacks | 16 | Requires MFA for service accounts too and closes password sign-in without MFA |
| R07 State espionage | 15 | Stops targeted phishing and device code phishing |
| R18 Mobile devices and messaging services | 9 | Stops device code phishing |

The guide is written for Microsoft Entra ID, but the principles apply to other identity platforms too. Most of it requires Entra ID P1, which is included in Microsoft 365 E3 and Business Premium. Passkeys are included in all editions, even Entra ID Free. Risk-based policies require P2, and Conditional Access for workload identities requires a separate Workload ID licence.

**You will need:** the roles Conditional Access Administrator and Authentication Policy Administrator, two emergency access accounts that are excluded from all policies but have their own FIDO2 key or certificate (Microsoft requires MFA in the admin portals for them too), and FIDO2 keys or support for passkeys in Microsoft Authenticator.

## Part 1: Phishing-resistant MFA for everyone, administrators first

Ordinary MFA with a code or push notification does not stop phishing kits that sit between the user and the sign-in page (AiTM). Passkeys, FIDO2 keys and Windows Hello for Business are bound to the right website and cannot be phished that way.

1. **Turn on the methods.** Under **Entra ID > Authentication methods > Policies**, enable passkeys (FIDO2) and Microsoft Authenticator with passkeys. Require attestation if you only want to allow known key models.
2. **Start with the administrators.** Create a Conditional Access policy that applies to all administrator roles and requires the authentication strength **Phishing-resistant MFA**. Exclude the emergency access accounts.
3. **Register the users.** Use a registration campaign, or a Temporary Access Pass during onboarding, so that no one has to register their first method with only a password.
4. **Extend to everyone.** Require MFA for all users and all apps, and phishing-resistant MFA for groups with sensitive information, such as management, finance and development. Evaluate in report-only mode for a week before turning the policy on.
5. **Remove the weakest methods.** Turn off SMS, voice calls and email codes as sign-in methods once everyone has a stronger method. Turn off Authenticator Lite if you do not use it.

Guests who cannot meet an authentication strength may need a policy of their own with ordinary MFA.

## Part 2: Close the back doors

Strong MFA does not help if there are ways around it. Attackers in the register use the device code flow, OAuth apps that the user approves, and service accounts that sign in with only a password.

1. **Block legacy authentication.** A Conditional Access policy that blocks client apps using legacy authentication (Exchange ActiveSync and other clients) for all users. Also turn off SMTP AUTH for every mailbox that does not need it. Microsoft will not turn off password sign-in over SMTP AUTH by default until the end of January 2027, and administrators can turn it back on. So do not wait for it. Agentic frameworks have tested around 180,000 stolen credentials against the SMTP sign-in of mail servers, which does not require MFA.
2. **Block the device code flow.** A policy that blocks the authentication flow **Device code flow** for everyone, with exceptions only for named accounts that need it, e.g. meeting room devices. Block authentication transfer too if it is not used. Also require MFA to register devices and restrict who may do so. In November 2026, attackers registered 468 rogue devices at 305 organisations through device code phishing, and that access survives a password change.
3. **Control OAuth consent.** Let users approve only apps from verified publishers with permissions classified as low risk, or none at all. Turn on the admin consent workflow so that users can request the apps they need. This does not stop ConsentFix, where the attacker tricks the user into handing over an authorisation code through Microsoft's own pre-approved apps. No single policy stops every variant, so teach users never to paste an address from the sign-in into another web page.
4. **Require MFA for all password sign-ins, including service accounts.** A service account that signs in with only a password is exactly what agentic frameworks look for. Replace them with managed identities, certificates or workload identities, and deny service accounts interactive sign-in.
5. **Limit the sessions.** A sign-in frequency of four hours for administrators, and token protection where supported, so that a stolen session cookie does not last long.
6. **Bring SaaS services behind the identity platform.** Services with their own sign-in outside Entra ID are not covered by the policies above.

## Part 3: Recovery, registration and the help desk

Attackers in the register abuse password reset, register their own MFA methods and call the help desk in the user's name. Whoever can change a user's methods can take over the account.

1. **Protect the registration of security information.** A Conditional Access policy for the user action **Register security information** that requires a managed device or a trusted location, or a Temporary Access Pass.
2. **Harden self-service password reset.** Require two methods, no security questions, and consider turning off self-service reset for administrators. Plan how recovery will work before you turn it off for regular users.
3. **Verify identity at the help desk.** No new method, no new password and no access pass without verification through another channel, e.g. a video call with identification or a call back to a known number. Hand out a Temporary Access Pass instead of a temporary password.
4. **Alert on new methods.** Especially when a method is added to an account with an admin role (alert 9 in the [guide on ten alerts]({{ '/en/guides/ten-alerts.html' | relative_url }})) or from a new location.
5. **Close open self-registration.** Do not let just anyone create accounts or join the tenant through the email domain. Where self-registration is needed, e.g. for external users, the account should be reviewed and approved before it may register MFA and get access. Fake self-registrations claiming government or military affiliation have been given both MFA and tokens.
6. **Let users report suspicious activity.** It should take one click to report an MFA request that the user did not start.
7. **Allowlist for browser extensions.** Malicious extensions steal session cookies and thereby bypass all MFA.
8. **Monitor for leaked credentials.** Check whether your accounts appear in leaked logs from infostealers, e.g. through the identity platform's leaked credential protection, your security provider or warnings from CERT-SE. When an account appears: change the password, revoke sessions and investigate the infected computer, since it may have leaked more credentials and session cookies.
9. **Temporary Access Pass and partners' privileges.** Anyone who can create a Temporary Access Pass, or administer your environment as a partner, can sign in while bypassing MFA. See the [guide on partners' delegated privileges and Temporary Access Pass]({{ '/en/guides/partner-privileges-and-tap.html' | relative_url }}).

## Part 4: Follow up

Run the queries before the policies are turned on, to see who is affected, and then every month to see that nothing slips through.

```kusto
// Successful sign-ins where MFA was not required
SigninLogs
| where TimeGenerated > ago(30d)
| where ResultType == 0 and AuthenticationRequirement == "singleFactorAuthentication"
| summarize SignIns = count(), Apps = make_set(AppDisplayName, 10) by UserPrincipalName, ClientAppUsed
| order by SignIns desc
```

```kusto
// Legacy authentication and the device code flow
SigninLogs
| where TimeGenerated > ago(30d)
| where ResultType == 0
| where ClientAppUsed !in ("Browser", "Mobile Apps and Desktop clients") or AuthenticationProtocol == "deviceCode"
| summarize SignIns = count() by UserPrincipalName, ClientAppUsed, AuthenticationProtocol
```

```kusto
// New consents to OAuth apps
AuditLogs
| where TimeGenerated > ago(30d)
| where OperationName == "Consent to application"
| extend ConsentingUser = tostring(InitiatedBy.user.userPrincipalName), App = tostring(TargetResources[0].displayName)
| project TimeGenerated, ConsentingUser, App, Result
```

## Checklist

- [ ] Passkeys and FIDO2 turned on in the authentication methods policy
- [ ] Phishing-resistant MFA required for all administrator roles
- [ ] MFA required for all users and all apps
- [ ] SMS, voice calls and email codes turned off as sign-in methods
- [ ] Legacy authentication blocked
- [ ] Device code flow blocked, with named exceptions
- [ ] User consent restricted and the admin consent workflow turned on
- [ ] No service accounts sign in with only a password
- [ ] Registration of security information protected with Conditional Access
- [ ] Routine for identity checks at the help desk documented
- [ ] Report suspicious activity turned on
- [ ] Allowlist for browser extensions in place
- [ ] SMTP AUTH turned off for every mailbox that does not need it
- [ ] Monitoring for leaked infostealer credentials, with a routine for changing passwords, revoking sessions and investigating the computer
- [ ] Self-registered accounts reviewed and approved before they may register MFA
- [ ] Temporary Access Pass and partners' privileges restricted according to the guide on partner privileges

## Sources

- [Risk register – the cyber threat landscape 2026/2027]({{ '/en/risk-register.html' | relative_url }}), version 6.14: the measures for R02, R01, R19, R07 and R18, among them automated testing of stolen credentials against SMTP and fake self-registrations
- [Microsoft Entra security recommendations vs CIS Benchmark](https://ellisbarrett.com/blog/microsoft-entra-security-recommendations-vs-cis-benchmark/) – ellisbarrett.com, 2026-12-21 (secondary): device code flow, sign-in frequency for administrators, SMS and email codes
- [Hackers plant rogue devices in Microsoft Entra ID across 305 organizations](https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/) – Help Net Security, 2026-12-04 (secondary)
- [Exchange Online SMTP AUTH Basic Authentication Deprecation Timeline](https://techcommunity.microsoft.com/blog/exchange/exchange-online-smtp-auth-basic-authentication-deprecation-timeline/4489835) – Microsoft, updated 2026-12-22
- Microsoft Learn: [passkeys (FIDO2)](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-enable-passkey-fido2), [block authentication flows](https://learn.microsoft.com/entra/identity/conditional-access/policy-block-authentication-flows), [mandatory MFA](https://learn.microsoft.com/entra/identity/authentication/concept-mandatory-multifactor-authentication), [licensing](https://learn.microsoft.com/entra/fundamentals/licensing)
- [Authorization phishing](https://pushsecurity.com/blog/authorization-phishing) – Push Security: on ConsentFix
- [Guide: partners' delegated privileges and Temporary Access Pass in Microsoft Entra]({{ '/en/guides/partner-privileges-and-tap.html' | relative_url }}) – AOF-Tracker, version 2, 2026-12-27

The table, field and operation names in the KQL queries are based on the Entra ID log schema and have not been test-run against a workspace.
