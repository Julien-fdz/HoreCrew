# Historique des versions

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [0.3.1] - 2026-12-24

### Ajouté
- Lien « App mobile » dans le menu du site et carte « Les offres dans votre poche » sous la liste des offres.

## [0.3.0] - 2026-12-22

### Ajouté
- App mobile dans `app/` : fil d'offres de la plus récente à la plus ancienne, sans recherche, en deux onglets (Emplois CDI/CDD · Extras & urgences).
- Installable sur l'écran d'accueil (manifest + icônes), fonctionne hors ligne (service worker).
- Offres de démonstration dans `data/offres.json`, prêtes à être remplacées par la base de données.
- Vérification automatique étendue à l'app (HTML, JavaScript, JSON).

## [0.2.0] - 2026-12-20

### Modifié
- Code réorganisé : styles dans `assets/css/style.css`, logique dans `assets/js/app.js`.
- README refondu : badges, sommaire, structure du dépôt, feuille de route.

### Ajouté
- Documentation dans `docs/` : cahier des charges, plan WordPress, guide de mise à jour.
- Favicon, page 404 personnalisée.
- `robots.txt` et balise `noindex`, pour que les offres fictives n'apparaissent pas sur Google.
- Modèles d'issues et de Pull Request, vérification automatique du HTML et du JavaScript.
- `.gitignore`, `.editorconfig`, `LICENSE` (tous droits réservés).

## [0.1.0] - 2026-12-20

### Ajouté
- Première maquette cliquable de Horecrew, publiée sur GitHub Pages.
