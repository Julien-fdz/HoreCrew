# Fonctionnalité : descriptif déroulable des annonces

**Branche** : `feature/descriptif-annonce`

## Objectif
Dans l'app, chaque annonce se déroule pour afficher le descriptif complet du poste, sans changer de page.

## Ce qui est mieux que chez les concurrents
- **Les infos clés d'abord** : contrat, horaire, salaire **chiffré**, date de début et lieu, dans une grille lisible d'un coup d'œil.
- **Trois rubriques fixes** : Vos missions, Profil recherché, Ce que nous offrons. Toutes les annonces se lisent de la même façon.
- **Un seul geste** pour ouvrir et refermer, et les boutons Postuler et WhatsApp restent visibles.
- **Partager** une annonce à un ami (WhatsApp, SMS…) avec le menu de partage du téléphone.
- **Annonce n° et date de publication**, pour inspirer confiance.

## Tâches
- [x] Ajouter les champs `description`, `missions`, `profil`, `avantages`, `debut` aux offres (`data/offres.json`)
- [x] Afficher le descriptif déroulable dans l'app, en mode clair et sombre
- [x] Ajouter le bouton Partager (menu de partage du téléphone, ou copie du lien)
- [ ] Toi : tester sur ton téléphone, puis fusionner la Pull Request

## Plus tard (avec Supabase)
Le formulaire « Publier une offre » demandera ces mêmes rubriques à l'employeur, pour que toutes les annonces soient complètes.
