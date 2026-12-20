# Horecrew

Le job Horeca, en 30 secondes. Site d'emploi 100 % Horeca pour les francophones de Belgique (Bruxelles et Wallonie).

> **Statut : prototype de démonstration.** Les offres, établissements et paiements sont fictifs. Rien n'est enregistré : tout disparaît au rechargement de la page.

## Ce que contient ce dépôt

| Fichier | Rôle |
| --- | --- |
| `index.html` | Maquette cliquable complète (un seul fichier, aucune installation) |
| `README.md` | Ce guide |

## Voir le site en ligne (GitHub Pages, gratuit)

1. Dans le dépôt : **Settings → Pages**.
2. *Source* : **Deploy from a branch**, branche **main**, dossier **/ (root)**, puis **Save**.
3. Après 1 à 2 minutes, le site est visible à l'adresse `https://luffy-ai-21.github.io/HoreCrew/`.

GitHub Pages gratuit exige un dépôt public (ou un abonnement payant pour un dépôt privé).

## Fonctionnalités de la maquette

- Recherche par métier, ville ou province, puces rapides (Cuisine, Salle, Bar, Plonge, Hôtel, Management, Extra/Flexi, Étudiant, Extra 72 h).
- Candidature en 30 secondes sans compte, ou via WhatsApp.
- Publication d'une offre en 3 étapes : Annonce 69 €, Boost 99 €, Extra urgent 72 h 29 €, option Shortlist 290 € (HTVA).
- Code de lancement `FONDATEUR50` : annonce gratuite.
- Espace employeur « Mes annonces » avec les candidatures reçues.
- Mobile d'abord, mode sombre automatique.

## Le vrai site (production)

La maquette sert de cahier des charges visuel. Le site réel est prévu sur WordPress :

- Hébergement : Combell (belge) ou o2switch.
- Extensions : WP Job Manager + Applications + WC Paid Listings, WooCommerce, Mollie Payments for WooCommerce (Bancontact), Complianz (RGPD), UpdraftPlus (sauvegardes), Wordfence (sécurité), WP Mail SMTP.
- Pages : `[jobs]`, `[submit_job_form]`, `[job_dashboard]`.

Le tuto complet (mise en ligne, publication des annonces, maintenance) est dans le dossier projet « Projet Horeca Jobs Belgique ».

## Mettre à jour la maquette

Remplacer `index.html` par la nouvelle version (**Add file → Upload files**), écrire un message de commit, puis **Commit changes**. GitHub Pages se met à jour tout seul.
