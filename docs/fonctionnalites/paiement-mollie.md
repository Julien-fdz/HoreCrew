# Fonctionnalité : paiement des annonces (Mollie)

**Branche** : `feature/paiement-mollie` · **Version visée** : v0.6.0 · **Dépend de** : base de données Supabase

## Objectif
Un employeur paie son annonce par Bancontact ou par carte, et l'annonce se met en ligne automatiquement.

## Tâches
- [ ] Toi : numéro BCE/TVA et compte bancaire professionnel (Mollie les demande)
- [ ] Toi : créer un compte Mollie, puis me donner la clé de **test** (à stocker dans les secrets Supabase, jamais dans le code)
- [ ] Claude : fonction serveur « créer le paiement » (Annonce 69 €, Boost 99 €, Extra 72 h 29 €, TVA 21 %)
- [ ] Claude : fonction serveur « confirmation Mollie » (webhook) qui publie l'annonce
- [ ] Claude : e-mail de confirmation avec facture (Brevo)
- [ ] Tester avec les paiements de test de Mollie, puis un vrai paiement de 1 €

## Terminé quand
Un paiement test met l'annonce en ligne et envoie la facture par e-mail, sans intervention manuelle.
