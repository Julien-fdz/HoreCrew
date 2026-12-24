# Mettre à jour la maquette

## Où modifier quoi

| Je veux changer… | Fichier |
| --- | --- |
| Les textes de la page (en-tête, pied de page, navigation) | `index.html` |
| Les couleurs, les polices, la mise en page | `assets/css/style.css` (variables en haut du fichier) |
| Les offres de démo, les prix, les villes, les traductions, la FAQ | `assets/js/app.js` |
| L'icône du site | `assets/img/favicon.svg` |

Repères dans `assets/js/app.js` :
- `I18N` : textes en français et en néerlandais ;
- `PROV` et `PROVINCES` : villes et provinces ;
- `jobs` : offres de démonstration ;
- `PLANS`, `ITW`, `LAUNCH_CODE` : tarifs et code promo ;
- `FAQ` : questions fréquentes.

## Méthode recommandée

1. Faire la modification (ou la demander à Claude).
2. Vérifier en local : ouvrir `index.html` dans le navigateur.
3. Committer avec un message clair, par exemple `Prix du Boost passé à 89 €`.
4. Pousser sur `main` : le site se met à jour en 1 à 2 minutes.
5. Noter le changement dans `CHANGELOG.md`.
6. Augmenter le numéro `?v=` des fichiers CSS et JS dans `index.html` (par ex. `?v=0.4.2` → `?v=0.4.3`) : les visiteurs reçoivent alors tout de suite la nouvelle version, au lieu de celle gardée en mémoire par leur navigateur.

Pour une grosse modification, travailler sur une branche (par exemple `feature/version-nl`), ouvrir une Pull Request, la relire, puis la fusionner dans `main`.

## Depuis le site GitHub

Ouvrir le fichier → icône crayon (**Edit**) → modifier → **Commit changes**.
