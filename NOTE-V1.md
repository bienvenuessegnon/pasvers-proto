# Pasvers : note de cadrage V1

> Prototype cliquable (PWA). **Toutes les données sont des données d'exemple.** Les dates sont relatives (calculées à partir d'aujourd'hui) et les montants sont des espaces réservés (« [Montant officiel à vérifier] »).

## 1. Ce qui est dans la V1 et ce qui vient plus tard

| V1 (lancement) | Plus tard (V2+) |
|---|---|
| Fil d'opportunités vérifiées : bourses, stages, hackathons, écoles d'été, avec filtres | Recherche plein texte avancée, filtres pays et financement |
| Fiche opportunité : critères, date limite J-n, « Vérifiée le [date] », lien officiel | Comparateur de deux opportunités |
| Pastille d'éligibilité (« Tu es éligible » / « Presque, il te manque X » / « Pas encore ») | Score d'éligibilité fin (notes, âge, nationalité, tests de langue) |
| Profil rapide : niveau, filière, langues, intérêts | Import du CV et pré-remplissage automatique |
| Suivre une opportunité, avec rappels J-7, J-3 et J-1 (push) | Rappels WhatsApp (opt-in confirmé par code, « STOP » pour arrêter) |
| Mes candidatures : tableau en 4 colonnes, checklist de documents, calendrier | Partage d'un dossier avec un mentor, relecture commentée |
| « Signaler une erreur » sur chaque fiche | Réputation des contributeurs |
| File « à valider » pour l'équipe (publier, corriger, rejeter) | Back-office complet, rôles et journal d'audit |
| 1 ou 2 parcours « Apprendre » (lettre de motivation, lire un appel) | Bibliothèque de parcours, quiz notés, certificats |
| Groupes de candidature (simples) | Mentors (anciens lauréats) avec prise de rendez-vous ; XP et badges complets |
| PWA installable, hors ligne basique | Application native si besoin, mode données légères |

Principe : en V1, on lance d'abord **la fiabilité de l'information et le suivi des dates limites**. La partie sociale et la gamification viennent ensuite, quand il y a assez d'utilisateurs.

## 2. Parcours utilisateur

1. **Découverte** : un lien partagé sur WhatsApp ou Facebook mène vers une fiche, ou l'étudiant installe la PWA.
2. **Onboarding** : 3 écrans, puis le profil rapide (30 secondes).
3. **Accueil** : le fil est trié par date limite. Chaque carte affiche le type, le badge « Vérifiée », J-n et la pastille d'éligibilité.
4. **Fiche** : l'étudiant voit ce qui lui manque, coche ses documents, suit l'opportunité ou appuie sur « Je postule ».
5. **Mes candidatures** : il fait avancer son dossier (À préparer → En cours → Envoyée → Résultat) et reçoit les rappels.
6. **Entraide** : il rejoint un groupe pour la même opportunité, suit un parcours « Apprendre » et pose des questions aux mentors.
7. **Boucle de confiance** : il signale une erreur, la fiche retourne en vérification et il gagne de l'XP.

## 3. Pipeline de publication automatique et garde-fous

1. **Veille** : collecte planifiée sur une liste blanche de sources officielles (sites d'universités, d'ambassades, de fondations, d'entreprises) et de sources secondaires (agrégateurs, réseaux sociaux), marquées comme telles.
2. **Extraction** : un LLM extrait des champs structurés (titre, organisme, type, critères, documents, date limite, lien officiel) dans un schéma strict (JSON validé).
3. **Filtre et score de confiance** : l'URL est-elle sur un domaine officiel ? La date limite est-elle explicite et dans le futur ? Y a-t-il un doublon (similarité titre + organisme) ? Le contenu ressemble-t-il à une arnaque (frais demandés, contact uniquement par WhatsApp, etc.) ?
4. **Publication automatique** seulement si le score dépasse un seuil **et** que la source est officielle **et** que la date limite est trouvée. La fiche porte alors « Vérifiée le [date] » et un lien vers la source.
5. **File « à valider »** : tous les autres cas (source non officielle, date introuvable, doublon probable, éligibilité ambiguë) attendent une validation humaine (publier, corriger ou rejeter).
6. **Fermeture automatique** : la fiche passe en « Clôturée » le lendemain de la date limite. Elle reste consultable mais n'apparaît plus dans le fil.
7. **Revérification** : le lien est revérifié périodiquement (page modifiée ou disparue, date changée). Si la page a changé, la fiche repasse dans la file.
8. **Rappels** : J-7, J-3 et J-1 pour les fiches suivies (push, et WhatsApp si l'utilisateur l'a activé).
9. **« Signaler une erreur »** : un ou plusieurs signalements remettent la fiche dans la file. La fiche peut être masquée temporairement si les signalements portent sur une fraude.

Garde-fous : **jamais de montant ni de date inventés par le LLM** (un champ non trouvé reste vide et part en validation) ; citation de la source ; historique des modifications ; mention « vérifie toujours sur le site officiel » ; aucune donnée sensible demandée aux étudiants ; WhatsApp uniquement en opt-in.

## 4. Stack technique suggérée

- **Front** : Next.js (App Router) en PWA, déployé sur Vercel ou Netlify. Le prototype actuel est en JS vanilla.
- **Backend et données** : Supabase (Postgres, authentification par e-mail ou téléphone, Row Level Security, stockage de fichiers).
- **Veille** : tâches planifiées (cron Supabase, GitHub Actions ou Render Cron) en Python, avec httpx, BeautifulSoup et Playwright pour les pages dynamiques.
- **Filtre LLM** : extraction en JSON structuré, règles déterministes pour le score et embeddings (pgvector) pour détecter les doublons.
- **Notifications** : Web Push (VAPID), plus l'API WhatsApp Business via un fournisseur (modèles de messages approuvés, opt-in).
- **Mesure** : analytics respectueux de la vie privée (Plausible, Umami).

## 5. Esquisse du modèle de données

```
profiles(id, prenom, niveau, filiere, langues[], interets[], xp, notif_push, notif_whatsapp, whatsapp_verified_at)
sources(id, nom, url, officielle bool, frequence)
opportunities(id, type, titre, organisme, lieu, format, niveau, financement_texte, deadline date null,
              lien_officiel, resume, statut[brouillon|a_valider|publiee|cloturee|rejetee],
              score_confiance, verifie_le, source_id, hash_dedup, created_at, updated_at)
criteria(id, opportunity_id, cle[niveau|filiere|langues|interets|...], valeurs[], libelle)
documents_requis(id, opportunity_id, libelle, ordre)
follows(user_id, opportunity_id, created_at)
applications(id, user_id, opportunity_id, statut[preparer|encours|envoyee|resultat], resultat, updated_at)
application_checks(application_id, document_id, fait bool)
reports(id, opportunity_id, user_id, motif, commentaire, statut, created_at)
review_queue(id, opportunity_id, raison, score, assigne_a, decision, decided_at)
groups(id, opportunity_id, nom, places) · group_members(group_id, user_id, role)
mentors(user_id, titre, domaines[], disponible) · testimonials(id, opportunity_id, user_id, texte, valide)
learning_paths(id, titre) · lessons(id, path_id, contenu, quiz jsonb) · lesson_progress(user_id, lesson_id, score)
badges(id, nom, regle) · user_badges(user_id, badge_id, obtenu_le)
reminders(id, user_id, opportunity_id, canal[push|whatsapp], envoi_prevu, envoye_le)
```

## 6. Le prototype

- Sources : `/workspace/pasvers/app/` (index.html, styles.css, app.js, data/exemple.json, manifest.webmanifest, sw.js)
- Mode démo pré-rempli : `index.html?demo=1#/accueil` (profil d'exemple « Afi », L3 Mathématiques)
- Routes : `#/onboarding`, `#/profil-setup`, `#/accueil`, `#/opp/:id`, `#/candidatures` (`?vue=cal`), `#/apprendre`, `#/lecon/lettre`, `#/communaute`, `#/profil`, `#/admin`
- L'état (profil, suivis, dossiers, XP) est stocké dans le localStorage du navigateur ; il n'y a pas de backend.
