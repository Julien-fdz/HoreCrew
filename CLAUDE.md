# Contexte projet pour Claude

Ce fichier donne le contexte du projet à toute nouvelle session de Claude (ou à un développeur). À tenir à jour.

## Le projet

**Horecrew** : site d'emploi 100 % Horeca pour la Belgique francophone (Bruxelles, Wallonie). Slogan : « Le job Horeca, en 30 secondes. »
- Propriétaire : Julien-fdz (anciennement luffy-AI-21) (débutant sur GitHub : toujours expliquer simplement, en français).
- Statut : prototype en ligne, offres fictives, `noindex`.
- Site : https://julien-fdz.github.io/HoreCrew/ · App : https://julien-fdz.github.io/HoreCrew/app/

## Décisions prises

| Date | Décision |
| --- | --- |
| 2026-12-21 | Architecture « option B » : garder notre front, backend **Supabase** (UE), paiements **Mollie**, e-mails **Brevo**. Pas de WordPress. |
| 2026-12-22 | App mobile : variante **A1**, deux onglets (Emplois CDI/CDD · Extras & urgences = Extra, Flexi-job, Étudiant), sans recherche, ordre chronologique. |
| 2026-12-22 | Flexi-jobs et jobs étudiants classés avec les extras. Un CDI urgent reste dans les emplois, avec un badge Urgent. |
| 2026-12-24 | Méthode Git : une branche par fonctionnalité, Pull Request vers `main`, versions taguées (voir `docs/methode-de-travail.md`). |
| 2026-12-24 | Compte GitHub renommé `luffy-AI-21` → `Julien-fdz`. Projet : à terme dans une organisation au nom de la future société ; l'adresse définitive sera horecrew.be. |
| 2026-12-24 | **Lancement gratuit jusqu'au 30 juin 2027** (constante `FREE_UNTIL`). Compte employeur obligatoire, annonces vérifiées. Shortlist retirée pendant le lancement. |
| 2026-12-24 | Modèle payant ensuite : **packs de crédits** (ex. 1 crédit = annonce classique, 5 crédits = annonce express). Voir `docs/modele-economique.md`. |
| 2026-12-24 | Ordre des chantiers : Supabase, domaine, pages légales, lancement. Mollie à la fin de la période gratuite. |

## Règles de travail

- Ne jamais committer directement sur `main` : passer par `feature/…`, `fix/…` ou `docs/…`, puis une PR.
- Messages de commit en français, à l'infinitif (« Ajouter… », « Corriger… »).
- Mettre à jour `CHANGELOG.md` à chaque version, et ce fichier à chaque décision importante.
- Garder `noindex` tant que les offres sont fictives (sinon de fausses offres apparaîtraient sur Google for Jobs).
- Aucun secret dans le dépôt : la clé `service_role` Supabase et la clé Mollie vont dans les secrets de Supabase, jamais dans le front.
- Option Shortlist : ne pas la vendre avant d'avoir vérifié l'enregistrement d'agence de recrutement-sélection (Wallonie, Bruxelles).

## Structure

`index.html` + `assets/` (site) · `app/` (app mobile) · `data/offres.json` (offres de démo) · `docs/` (documentation) · `.github/` (CI, modèles).
