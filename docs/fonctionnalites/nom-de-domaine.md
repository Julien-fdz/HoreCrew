# Fonctionnalité : nom de domaine horecrew.be

**Branche** : `feature/nom-de-domaine` · **Version visée** : v0.5.0

## Objectif
Le site est accessible sur `https://horecrew.be` et l'app sur `https://horecrew.be/app/`.

## Tâches
- [ ] Toi : vérifier que `horecrew.be` est libre, puis l'acheter chez un registraire
- [ ] Toi : créer un compte Cloudflare (gratuit) et y transférer la gestion DNS
- [ ] Claude : ajouter le fichier `CNAME` et adapter les liens (page 404, manifest de l'app)
- [ ] Toi : GitHub → Settings → Pages → *Custom domain* = `horecrew.be`, cocher *Enforce HTTPS*
- [ ] Toi : créer l'adresse e-mail pro `contact@horecrew.be` (enregistrements MX dans le DNS)

## Terminé quand
`https://horecrew.be` affiche le site avec le cadenas HTTPS, et un e-mail envoyé à contact@horecrew.be est bien reçu.
