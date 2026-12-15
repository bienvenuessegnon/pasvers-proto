# Pasvers — prototype PWA

**« Ton prochain pas commence ici »**

Pasvers est une PWA sociale qui recense les bourses, stages, hackathons et écoles d'été **vérifiés** pour les étudiants béninois. Ce dépôt contient un **prototype cliquable, mobile-first, en français**, conçu à partir de la charte graphique Pasvers (émeraude, jaune tournesol, ivoire ; Poppins et Inter).

## Essayer le prototype

- **En ligne :** https://bienvenuessegnon.github.io/pasvers-proto/
- **Mode démo** (profil d'exemple pré-rempli) : https://bienvenuessegnon.github.io/pasvers-proto/?demo=1#/accueil

Sur téléphone, ouvrez le lien puis « Ajouter à l'écran d'accueil » pour l'installer comme application.

![Aperçu des écrans](screens/composite-5-ecrans.png)

## Écrans

Onboarding (3 écrans) et profil rapide · Accueil / fil avec filtres · Fiche opportunité (éligibilité, checklist, postuler en groupe, témoignages, signaler une erreur) · Mes candidatures (tableau et calendrier) · Apprendre (parcours et quiz) · Communauté (groupes et mentors) · Profil (XP, badges, notifications push / WhatsApp) · Espace équipe « File à valider ».

Les captures de tous les écrans (390 × 844) sont dans [`screens/`](screens/). La note de cadrage V1 est dans [`NOTE-V1.md`](NOTE-V1.md).

## Données d'exemple

> ⚠️ Toutes les informations affichées sont des **données d'exemple**. Les dates sont relatives (calculées à partir de la date du jour), et les montants et liens officiels sont des espaces réservés à vérifier. Il n'y a pas de backend : l'état est enregistré dans le navigateur (localStorage).

## Lancer en local

```bash
python3 -m http.server 8765
# puis ouvrir http://localhost:8765/?demo=1#/accueil
```
