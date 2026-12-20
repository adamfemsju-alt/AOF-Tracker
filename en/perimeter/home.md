---
title: Check your home network
layout: intl
lang: en
original: perimeter/hemma.md
---
# Check your home network

[På svenska]({{ '/perimeter/hemma.html' | relative_url }}) · [En français]({{ '/fr/perimeter/domicile.html' | relative_url }}) · [Back to the checklist]({{ '/en/perimeter.html' | relative_url }})

A short version of the perimeter checklist for anyone who wants to know which parts of their home network are visible on the internet. AI agents scan the internet for open services, and honeypots show that they readily attack what hobbyists and home users set up. The check takes about fifteen minutes and needs nothing but a web browser.

Last updated: 2026-12-20 (translated from the Swedish page, which is authoritative)

## 1. Find your public address
- Your public address is your router's. It is shown on the router's status page and by sites that display “your IP address”.
- If the address on the router's status page differs from what those sites show, or starts with 100.64–100.127, you share an address with other customers of your provider (CGNAT). Then nobody can reach your devices directly from outside, and the lookup in step 2 shows your provider's network rather than yours.
- With IPv6, each device can have its own public address. Check in the router that the IPv6 firewall is on.

## 2. See what is visible from outside
- Open `https://internetdb.shodan.io/<your-address>` in the browser. It is free and shows which open ports and known vulnerabilities Shodan has seen on the address.
- An empty answer (“No information available”) means nothing has been seen from outside. That is normal for a home router with default settings.
- The data can be a few days old. Repeat the lookup after you change something.
- Only look up your own address and never scan anyone else's.

## 3. These should not be visible from the internet
If the lookup shows an open port, find out which device and service is behind it. Be especially wary of:
- **The router's own administration interface.**
- **SSH (port 22)**, especially with password login.
- **NAS devices, surveillance cameras and smart home hubs.**
- **Your own development and AI tools:** Jupyter and Marimo notebooks, n8n, Jenkins, local model servers such as Ollama (port 11434) and AI gateways such as LiteLLM. Such services often lack a login or keep a default key, and AI agents have been caught taking over exactly these.

Common ports such as 8080, 8443 and 8888 are used by perfectly ordinary services. An open port is something to check, not proof of an intrusion.

## 4. Close what you do not need
Log in to the router and:
- **Remove port forwards** you do not recognise or no longer need.
- **Turn off UPnP**, so that devices cannot open ports by themselves without you noticing.
- **Turn off remote administration** of the router from the internet.
- **Update the software** in the router, the NAS and the cameras, and turn on automatic updates where possible.
- **Change all default passwords** and use different passwords for different devices.

## 5. If you run your own AI and developer tools
- Let the services listen only on your own computer or the home network, not on every network interface.
- Reach them from outside through a VPN (the router's built-in WireGuard, for example) instead of opening ports.
- Turn on login and change default keys and master keys.
- Do not store API keys for AI services in plain text on servers reachable from outside, and set spending limits with the provider so that a stolen key cannot cost an unlimited amount.

## 6. If something seems wrong
Signs can be unknown accounts, changed passwords, files or programs you do not recognise, or unexpected costs at an AI service.
- Disconnect the device from the network.
- Reset it to factory settings or reinstall it.
- Change passwords and keys that were used on the device, from another device.
- Revoke API keys with the provider.

## 7. Repeat the check
- After every new device or change to the router, and otherwise about once a month.
- Home addresses change now and then, so check which address you have each time.

## Sources
- Shodan: [InternetDB](https://internetdb.shodan.io/) (free lookup of one address at a time)
- Reworr: [AI Honeypot](https://ai-honeypot.reworr.com/) (AI agents caught attacking exposed services, CC BY 4.0)
- The full checklist for organisations: [Check your own perimeter]({{ '/en/perimeter.html' | relative_url }})
