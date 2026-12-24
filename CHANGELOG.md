# Historique des versions

Format inspiré de [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/).

## [0.4.6] - 2026-12-24

### Supprimé
- Puce « Extra 72 h » de la page d'accueil (les offres Extra 72 h restent visibles avec leur badge).

## [0.4.5] - 2026-12-24

### Modifié
- Puces de filtre : CDD, CDI, Extra, Flexi-job, Indépendant, Étudiant (Traiteur et Events retirés).

## [0.4.4] - 2026-12-24

### Modifié
- Puces de filtre de la page d'accueil : CDD, CDI, Extra, Flexi-job, Indépendant, Traiteur, Events.

### Ajouté
- Type de contrat « Indépendant » (publication d'offre et données Google for Jobs).
- Secteurs Traiteur et Events sur les offres, avec une offre de démo « Chef traiteur indépendant·e ».

## [0.4.3] - 2026-12-24

### Supprimé
- Bloc de filtres « Contrat / Horaire » à côté des offres : la liste prend toute la largeur. Les puces au-dessus des offres restent disponibles pour filtrer.

## [0.4.2] - 2026-12-24

### Corrigé
- Les visiteurs reçoivent la nouvelle version du site dès sa mise en ligne (numéro de version sur les fichiers CSS et JS).

## [0.4.1] - 2026-12-24

### Ajouté
- Photo de la page d'accueil (serveuse et chef au passe), créée sur Canva, en WebP léger.

## [0.4.0] - 2026-12-24

### Ajouté
- App : descriptif déroulable de chaque annonce (infos clés, missions, profil, avantages), numéro d'annonce et bouton Partager.
- Site : lancement gratuit jusqu'au 30 juin 2027 (page Tarifs, publication sans paiement, FAQ adaptée). Packs de crédits annoncés pour la suite.
- Site : page d'accueil habillée d'un motif d'icônes Horeca, avec une fenêtre qui présente la dernière offre et le nombre d'offres urgentes.
- Documentation : méthode de travail (branches, commits, versions), contexte projet (`CLAUDE.md`), modèle économique, fiches de fonctionnalités.

### Modifié
- Adresses mises à jour après le changement de nom du compte GitHub (Julien-fdz).
- Option Shortlist retirée pendant le lancement.

### Corrigé
- Certains éléments masqués restaient visibles (moyen de paiement, champs du shift).
- Champs de recherche de la page d'accueil alignés.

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
