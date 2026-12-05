---
title: Perimeter check with Censys
layout: intl
lang: en
original: perimeter/censys.md
---
# Perimeter check with Censys

[På svenska]({{ '/perimeter/censys.html' | relative_url }}) · [En français]({{ '/fr/perimeter/censys.html' | relative_url }}) · [Back to the checklist]({{ '/en/perimeter.html' | relative_url }})

A step-by-step guide to setting up a passive perimeter check in Censys and looking for consoles from agentic offensive frameworks on addresses you are responsible for.

Last updated: 2026-12-05 (translated from the Swedish guide, which is authoritative)

## What the check does

The check shows whether consoles from agentic offensive frameworks (ARTEX and its forks, Cairn, PentAGI, HexStrike, CyberStrikeAI, Hermes Agent and others) or forgotten test instances are visible on addresses you are responsible for. You only read what Censys has already seen and send no traffic of your own to the addresses.

- Only check addresses and domains you are responsible for yourself.
- Censys cannot see consoles that hide their title and favicon before login, or that exist only on internal networks. Complement the check on the hosts themselves (see Configuration).

## Prerequisites

The free account is enough for spot checks. Regular checks of several networks need purchased credits, because Censys charges per returned address ([Censys: credits for Free and Starter users](https://docs.censys.com/docs/platform-credits-free-starter)).

<div class="tabell">

| Tier | Credits | API | Suited for |
|---|---|---|---|
| Free | 100 per month, expire at month end | Lookups only (host, certificate, web property) | Spot checks, one small network per month |
| Starter | Purchased, valid for 12 months | Also search and regex | Regular checks of your own networks |
| Search/Enterprise | Unlimited in the web UI, credits for API | Full | All of the organisation's assets |

</div>

- **Cost:** a lookup, a search or an aggregation costs 1 credit. A bulk lookup costs 1 credit per returned address, so a full /24 can cost up to 256 credits per pass.
- **Account and token:** a Censys Platform account, a personal access token and your organisation ID. On Starter and Enterprise an administrator must give you the API Access role ([Censys: Platform API transition guide](https://docs.censys.com/docs/platform-api-transition-guide)).
- **Inventory:** a list of your public IP ranges, public cloud addresses, domains and subdomains.

## Step by step

Setup takes six steps. The examples use the documentation network 198.51.100.0/24 – replace it with your own.

1. **Create an account and choose a tier.** Sign up for Censys Platform. Buy credits if you will check more than one small network per month.
2. **Create an access token.** Click your user icon, choose API Access and Create New Token. Also note the organisation ID. Store the token as a secret, never in scripts or repositories.
3. **Write down the inventory.** One address or CIDR range per line, plus your domains. Cloud addresses change often – fetch them from the cloud console every time.
4. **Try one lookup.** Fetch a host you know has services and check that the response contains ports, software, page titles and certificates.
5. **Go through all addresses.** Use the bulk lookup for several hosts in one call and the web property lookup for domains. With Starter or higher you can search per range instead (see below).
6. **Save the results.** Save the responses per run and date, so you can see what is new next time.

**One lookup with curl** (Censys Platform API v3):

```bash
curl -s "https://api.platform.censys.io/v3/global/asset/host/198.51.100.10?organization_id=$CENSYS_ORG_ID" \
  -H "accept: application/vnd.censys.api.v3.host.v1+json" \
  -H "authorization: Bearer $CENSYS_TOKEN" > host-198.51.100.10.json
```

The bulk lookup is called with `POST /v3/global/asset/host`, and web properties with `/v3/global/asset/webproperty` ([Censys: available endpoints](https://docs.censys.com/reference/available-endpoints)).

**Search per range** (Starter or higher, 1 credit per search):

```
host.ip: "198.51.100.0/24" and host.services.port: {8787, 8788, 8790, 8000, 8443, 8666, 8765, 8888, 9119}
```

The query language is called CenQL. The Query Assistant in the web UI can turn a plain-language question into CenQL ([Censys: CenQL](https://docs.censys.com/docs/censys-query-language)).

## Configuration: what to look for

Compare each address against five kinds of fingerprints in the Censys response. The list is current as of 2026-12-05; new fingerprints are published in the daily edition's section on what to add to your check today.

<div class="tabell">

| Fingerprint | Where in the Censys response | Current values |
|---|---|---|
| Default port | `services[].port` | 8787, 8788, 8790, 8890, 8799, 8000, 8443, 8666, 8765, 8888, 8080, 5080, 50080, 9137, 3333, 9119, 8878, 8090, 48080, 9099 |
| Page title and page text | `endpoints[].http.html_title`, software, labels | `自主渗透测试控制台`, `LLM 驱动的自主渗透测试系统控制台`, ScopeWeaver, PentAGI, RedAmon, Xalgorix, CyberStrike, Agent Zero, 鸾鸟, T3MP3ST, REDCELL, 月落, FORANG, 衍迹, Hounded (new 2026-12-05) |
| Favicon (mmh3) | favicon hash fields | ARTEX -576220750, AntiFox -1356779733, PentAGI -1596753120, Cairn 762324858, CyberStrikeAI -1349384020, RedAmon 964522141, Xalgorix 248472114 |
| Certificate | certificate CN, issuer and organisation | PentAGI CA, O=PentAGI self-hosted, O=CodeScan-Artex self-hosted, CN=Cairn auto-generated TLS certificate, artex.local |
| Basic auth | response headers | Realm starting with ARTEX, Cairn or CyberStrikeAI; the header `X-Artex-Auth` |

</div>

- **Match case-insensitively on substrings** for titles, certificates and software.
- **Avoid generic strings** such as "Login" or "Dashboard". 8080, 8443 and 8888 are also used by entirely ordinary services.
- **"Artex" is also a company name,** so a realm hit is likely, not certain.
- **Check the hosts too.** Some forks hide title and favicon before login. On your own Linux and Docker hosts, look for the process `/app/artex`, containers and images starting with `artex-`, the account `artex-exec`, `/opt/pojun` and the environment variables `POJUN_*` and `ARTEX_*`.
- **Ready-made templates:** ThreatDefence has one nuclei template per console in `exposure/nuclei/` (ThreatDefence/agentic-attack-detections) for your own host names and internal networks. Only run them against addresses you are responsible for.

## Interpreting hits

Only a fingerprint on an address you are responsible for is a finding. An open default port without a fingerprint is something to check.

<div class="tabell">

| Result | Assessment | Action |
|---|---|---|
| Fingerprint | Incident until shown otherwise | Isolate the host, secure logs, find out who started the console |
| Default port without fingerprint | Should be checked | Find out which service it is and who owns it |
| Address not in Censys | No known services | No action |

</div>

Consoles on the internet may be honeypots (e.g. honey-artex). This mainly matters when counting other people's consoles, not your own.

## Make it routine

- Run the check daily or weekly and rotate through the addresses so the credits last.
- Keep a log per run so you can see what is new.
- Follow credit consumption every month.
- Update the fingerprints when new frameworks are published – see the daily edition's section on what to add to your check today.

## Sources

- [Censys: credits for Free and Starter users](https://docs.censys.com/docs/platform-credits-free-starter)
- [Censys: feature and data access tiers](https://docs.censys.com/docs/data-access-tiers-entitlements)
- [Censys: Platform API transition guide](https://docs.censys.com/docs/platform-api-transition-guide)
- [Censys: available endpoints](https://docs.censys.com/reference/available-endpoints)
- [Censys: CenQL](https://docs.censys.com/docs/censys-query-language)
