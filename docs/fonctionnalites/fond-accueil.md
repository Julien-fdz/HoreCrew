# Fonctionnalité : fond de la page d'accueil

**Branche** : `feature/fond-accueil`

## Objectif
Donner une ambiance Horeca à la page d'accueil, sans gêner la lecture : le choix « Fond 4 + motif du fond 2 » fait sur le canevas de design.

## Ce qui est en place
- [x] Motif d'icônes Horeca (toques, verres, tasses, couverts) en filigrane, visible à gauche et qui s'efface vers la droite (`assets/img/motif-horeca.svg`)
- [x] Fenêtre arrondie à droite, avec la **dernière offre publiée** en carte flottante et le nombre d'offres urgentes (écrans larges uniquement)
- [x] En attendant la photo : illustration aux couleurs de Horecrew (cloche et verre)
- [x] Téléphone : motif discret seulement, pas de fenêtre (pour garder la place pour la recherche)
- [x] Mode sombre

## Ajouter la photo (quand elle est prête sur Canva)
- [x] Toi : préparer l'image dans Canva (design « Restauration », page 4 « duo »)
- [x] Claude : la convertir en WebP léger dans `assets/img/accueil.webp` (version provisoire 447 px, 28 Ko)
- [ ] Claude : la remplacer par l'export pleine qualité (1080 px) quand le fichier sera disponible
- [x] Claude : renseigner `HERO_PHOTO = "assets/img/accueil.webp"` dans `assets/js/app.js`
