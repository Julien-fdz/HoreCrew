# Fonctionnalité : base de données Supabase

**Branche** : `feature/supabase-base-de-donnees` · **Version visée** : v0.4.0

## Objectif
Les offres, les candidatures et les CV sont enregistrés pour de vrai. Le site et l'app lisent les mêmes offres.

## Tâches
- [ ] Toi : créer un compte Supabase et un projet, région **Frankfurt (eu-central-1)**
- [ ] Toi : me donner l'URL du projet et la clé publique `anon` (jamais la clé `service_role`)
- [ ] Claude : écrire le schéma SQL (tables `offres`, `etablissements`, `candidatures`) et les règles de sécurité (RLS)
- [ ] Toi : coller le script SQL dans l'éditeur SQL de Supabase
- [ ] Claude : brancher l'app (`app/`) sur Supabase à la place de `data/offres.json`
- [ ] Claude : brancher le formulaire de candidature du site (avec envoi du CV dans le stockage privé)
- [ ] Tester sur téléphone : une candidature envoyée doit apparaître dans Supabase

## Terminé quand
Une candidature envoyée depuis le site est visible dans Supabase, et l'app affiche les offres de la base.
