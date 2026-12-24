# Fonctionnalité : lancement gratuit

**Branche** : `feature/lancement-gratuit`

## Objectif
Pendant le lancement, publier une annonce est gratuit jusqu'au 30 juin 2027, avec un compte employeur obligatoire.

## Tâches
- [x] Page Tarifs : bandeau « Lancement », prix affichés « 0 € au lieu de 69 € », boutons « Publier gratuitement »
- [x] Publication : plus de paiement ni de code promo, Shortlist retirée, mention du compte employeur
- [x] FAQ adaptée (après le lancement, packs de crédits, pourquoi un compte employeur)
- [x] Retour automatique aux prix normaux après la date (`FREE_UNTIL`)
- [x] Correction : certains éléments masqués restaient visibles (moyen de paiement, champs du shift)
- [ ] Avec Supabase : vrai compte employeur et validation des annonces avant publication
- [ ] Toi : tester, puis fusionner

Voir aussi `docs/modele-economique.md`.
