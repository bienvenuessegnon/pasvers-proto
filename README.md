# Pasvers : Ton prochain pas commence ici

Pasvers aide les étudiants béninois et ouest-africains à trouver des opportunités **vérifiées** (bourses et Masters financés, stages, hackathons, écoles d'été), à voir s'ils sont éligibles et à suivre leurs candidatures.

- Page d'accueil : https://bienvenuessegnon.github.io/pasvers-proto/
- Application (PWA installable) : https://bienvenuessegnon.github.io/pasvers-proto/app/
- Démo avec profil neutre : https://bienvenuessegnon.github.io/pasvers-proto/app/?demo=1#/accueil
- Miroir : https://pasvers-proto.netlify.app

## Données
- `data/opportunites.json` : 32 fiches réelles vérifiées le 15 décembre 2026 sur les sites officiels (schéma : `data/opportunites.schema.json`, journal des sources : `data/SOURCES.md`).
- Aucune date, aucun montant ni critère n'est inventé. Si un organisme n'a pas encore publié sa date limite, la fiche affiche « Date à confirmer ».
- `python3 scripts/update_data.py` revérifie les liens officiels et signale les dates passées (`--write` pour enregistrer les statuts).
- Pasvers n'est affilié à aucun des organismes cités. Vérifie toujours sur le site officiel avant de candidater.

## Technique
HTML, CSS et JavaScript sans framework. Le profil, les suivis et la progression restent dans le navigateur (localStorage) : aucun compte, aucune donnée envoyée.

Projet de Bienvenu ESSEGNON.
