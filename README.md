# Horecrew

**Le job Horeca, en 30 secondes.** Site d'emploi 100 % Horeca pour la Belgique francophone (Bruxelles et Wallonie).

[![Site en ligne](https://img.shields.io/badge/démo-en_ligne-C4431C)](https://luffy-ai-21.github.io/HoreCrew/)
[![Vérifications](https://github.com/luffy-AI-21/HoreCrew/actions/workflows/ci.yml/badge.svg)](https://github.com/luffy-AI-21/HoreCrew/actions/workflows/ci.yml)
![Statut](https://img.shields.io/badge/statut-prototype-8A5A00)

👉 **Démo : https://luffy-ai-21.github.io/HoreCrew/**

> **Prototype de démonstration.** Les offres, les établissements et les paiements sont fictifs. Rien n'est enregistré : tout disparaît quand on recharge la page. Le site est volontairement exclu des moteurs de recherche (`noindex`).

## Sommaire

- [Fonctionnalités](#fonctionnalités)
- [Structure du dépôt](#structure-du-dépôt)
- [Lancer le site en local](#lancer-le-site-en-local)
- [Mise en ligne](#mise-en-ligne)
- [Feuille de route](#feuille-de-route)
- [Documentation](#documentation)

## Fonctionnalités

**Pour les candidats**
- Recherche par métier, ville ou province, avec des filtres rapides : Cuisine, Salle, Bar, Plonge, Hôtel, Management, Extra/Flexi, Étudiant, Urgent, Extra 72 h.
- Candidature en 30 secondes, sans compte, ou via WhatsApp.

**Pour les employeurs**
- Publication d'une offre en 3 étapes, avec un aperçu en direct.
- Formules : Annonce 69 €, Boost 99 €, Extra urgent 72 h 29 €, et option Shortlist 290 € (prix HTVA).
- Code de lancement `FONDATEUR50` : annonce offerte.
- Espace « Mes annonces » qui regroupe les candidatures reçues.

**Technique**
- Pensé d'abord pour mobile, avec mode sombre automatique et accessibilité soignée (focus visible, zones tactiles de 44 px minimum).
- Données structurées `schema.org/JobPosting`, prêtes pour Google for Jobs.
- Aucune dépendance et aucune étape de build : du HTML, du CSS et du JavaScript natifs.

## Structure du dépôt

```
HoreCrew/
├── index.html              Page unique de l'application
├── 404.html                Page d'erreur personnalisée
├── robots.txt              Exclusion des moteurs de recherche (démo)
├── assets/
│   ├── css/style.css       Styles (couleurs, mise en page, mode sombre)
│   ├── js/app.js           Logique : données, filtres, formulaires, routeur
│   └── img/favicon.svg     Icône du site
├── docs/
│   ├── cahier-des-charges.md   Fonctionnalités et tarifs détaillés
│   ├── production-wordpress.md Plan du vrai site (WordPress)
│   └── mettre-a-jour.md        Modifier la maquette pas à pas
├── .github/                Modèles d'issues et de PR, vérifications automatiques
├── CHANGELOG.md            Historique des versions
└── LICENSE                 Tous droits réservés
```

## Lancer le site en local

Aucune installation n'est nécessaire. Ouvre `index.html` dans un navigateur, ou lance un petit serveur :

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Mise en ligne

Le site est publié par **GitHub Pages** depuis la branche `main`, dossier racine. Chaque modification poussée sur `main` est en ligne 1 à 2 minutes plus tard.

## Feuille de route

- [x] Maquette cliquable complète (candidat et employeur)
- [x] Mise en ligne de la démo sur GitHub Pages
- [ ] Nom de domaine `horecrew.be`
- [ ] Site de production sous WordPress (voir [docs/production-wordpress.md](docs/production-wordpress.md))
- [ ] Paiement Bancontact réel via Mollie
- [ ] Version néerlandaise complète

## Documentation

| Document | Contenu |
| --- | --- |
| [Cahier des charges](docs/cahier-des-charges.md) | Parcours, fonctionnalités, tarifs, règles métier |
| [Production WordPress](docs/production-wordpress.md) | Hébergement, extensions, pages, RGPD |
| [Mettre à jour la maquette](docs/mettre-a-jour.md) | Modifier le site sans casser la démo |

## Licence

© 2026 Horecrew. Tous droits réservés. Voir [LICENSE](LICENSE).
