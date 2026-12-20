---
title: Contrôlez votre réseau domestique
layout: intl
lang: fr
original: perimeter/hemma.md
---
# Contrôlez votre réseau domestique

[På svenska]({{ '/perimeter/hemma.html' | relative_url }}) · [In English]({{ '/en/perimeter/home.html' | relative_url }}) · [Retour à la liste de contrôle]({{ '/fr/perimeter.html' | relative_url }})

Une version courte de la liste de contrôle du périmètre pour savoir ce qui, dans votre réseau domestique, est visible sur Internet. Des agents d'IA parcourent Internet à la recherche de services ouverts, et les honeypots montrent qu'ils s'en prennent volontiers à ce que les amateurs et les particuliers installent. Le contrôle prend environ un quart d'heure et ne demande qu'un navigateur.

Dernière mise à jour : 2026-12-20 (traduction de la page suédoise, qui fait foi)

## 1. Trouvez votre adresse publique
- Votre adresse publique est celle de votre box ou routeur. Elle figure sur la page d'état du routeur et sur les sites qui affichent « votre adresse IP ».
- Si l'adresse de la page d'état diffère de celle affichée par ces sites, ou commence par 100.64–100.127, vous partagez une adresse avec d'autres clients de votre opérateur (CGNAT). Personne ne peut alors joindre directement vos appareils depuis l'extérieur, et la recherche de l'étape 2 montre le réseau de l'opérateur plutôt que le vôtre.
- Avec IPv6, chaque appareil peut avoir sa propre adresse publique. Vérifiez dans le routeur que le pare-feu IPv6 est activé.

## 2. Voyez ce qui est visible depuis l'extérieur
- Ouvrez `https://internetdb.shodan.io/<votre-adresse>` dans le navigateur. C'est gratuit et cela indique les ports ouverts et les vulnérabilités connues que Shodan a observés sur l'adresse.
- Une réponse vide (« No information available ») signifie que rien n'a été vu depuis l'extérieur. C'est normal pour un routeur domestique avec les réglages par défaut.
- Les données peuvent dater de quelques jours. Refaites la recherche après toute modification.
- Ne recherchez que votre propre adresse et ne scannez jamais celle des autres.

## 3. Ces éléments ne doivent pas être visibles depuis Internet
Si la recherche montre un port ouvert, identifiez l'appareil et le service qui se trouvent derrière. Soyez particulièrement attentif à :
- **L'interface d'administration du routeur lui-même.**
- **SSH (port 22)**, surtout avec connexion par mot de passe.
- **Les NAS, caméras de surveillance et box domotiques.**
- **Vos propres outils de développement et d'IA :** carnets Jupyter et Marimo, n8n, Jenkins, serveurs de modèles locaux comme Ollama (port 11434) et passerelles d'IA comme LiteLLM. Ces services n'ont souvent pas d'authentification ou gardent une clé par défaut, et des agents d'IA ont été pris en train d'en prendre le contrôle.

Des ports courants comme 8080, 8443 et 8888 sont utilisés par des services tout à fait ordinaires. Un port ouvert est un point à vérifier, pas la preuve d'une intrusion.

## 4. Fermez ce dont vous n'avez pas besoin
Connectez-vous au routeur et :
- **Supprimez les redirections de ports** que vous ne reconnaissez pas ou dont vous n'avez plus besoin.
- **Désactivez UPnP**, pour que les appareils ne puissent pas ouvrir de ports à votre insu.
- **Désactivez l'administration à distance** du routeur depuis Internet.
- **Mettez à jour le logiciel** du routeur, du NAS et des caméras, et activez les mises à jour automatiques lorsque c'est possible.
- **Changez tous les mots de passe par défaut** et utilisez un mot de passe différent pour chaque appareil.

## 5. Si vous utilisez vos propres outils d'IA et de développement
- Faites écouter les services uniquement sur votre ordinateur ou le réseau domestique, pas sur toutes les interfaces réseau.
- Accédez-y de l'extérieur par un VPN (par exemple le WireGuard intégré au routeur) plutôt que d'ouvrir des ports.
- Activez l'authentification et changez les clés par défaut et les clés maîtresses.
- Ne stockez pas de clés d'API de services d'IA en clair sur des serveurs accessibles depuis l'extérieur, et fixez des plafonds de dépenses chez le fournisseur pour qu'une clé volée ne coûte pas un montant illimité.

## 6. Si quelque chose semble anormal
Les signes peuvent être des comptes inconnus, des mots de passe modifiés, des fichiers ou programmes que vous ne reconnaissez pas, ou des coûts inattendus chez un service d'IA.
- Déconnectez l'appareil du réseau.
- Réinitialisez-le aux paramètres d'usine ou réinstallez-le.
- Changez, depuis un autre appareil, les mots de passe et clés utilisés sur l'appareil.
- Révoquez les clés d'API auprès du fournisseur.

## 7. Refaites le contrôle
- Après chaque nouvel appareil ou modification du routeur, et sinon environ une fois par mois.
- Les adresses domestiques changent de temps en temps : vérifiez à chaque fois quelle adresse vous avez.

## Sources
- Shodan : [InternetDB](https://internetdb.shodan.io/) (recherche gratuite d'une adresse à la fois)
- Reworr : [AI Honeypot](https://ai-honeypot.reworr.com/) (agents d'IA pris en train d'attaquer des services exposés, CC BY 4.0)
- La liste de contrôle complète pour les organisations : [Contrôlez votre propre périmètre]({{ '/fr/perimeter.html' | relative_url }})
