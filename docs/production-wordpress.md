# Site de production : plan WordPress

La maquette n'enregistre rien. Le vrai site est prévu sous WordPress.

## Hébergement

- **Combell** (hébergeur belge) ou **o2switch**.
- Nom de domaine : `horecrew.be`.
- HTTPS obligatoire (certificat Let's Encrypt fourni par l'hébergeur).

## Extensions

| Besoin | Extension |
| --- | --- |
| Offres d'emploi | WP Job Manager |
| Candidatures | WP Job Manager - Applications |
| Annonces payantes | WP Job Manager - WC Paid Listings |
| Boutique et facturation | WooCommerce |
| Paiement Bancontact et carte | Mollie Payments for WooCommerce |
| Cookies et RGPD | Complianz |
| Sauvegardes | UpdraftPlus |
| Sécurité | Wordfence |
| Envoi d'emails fiable | WP Mail SMTP |

## Pages

| Page | Shortcode |
| --- | --- |
| Offres | `[jobs]` |
| Publier une offre | `[submit_job_form]` |
| Mes annonces | `[job_dashboard]` |

## Conformité (Belgique)

- Mentions légales : nom, adresse, numéro BCE/TVA.
- Politique de confidentialité RGPD, avec conservation des candidatures pendant 6 mois.
- Option Shortlist : agrément régional requis pour l'activité de recrutement-sélection (Bruxelles, Wallonie, Flandre).
- Factures avec numéro de TVA, TVA de 21 %.

## Maintenance

- Mises à jour WordPress et des extensions chaque mois, après une sauvegarde.
- Sauvegarde automatique quotidienne, stockée hors du serveur.

Le tutoriel complet (mise en ligne, publication des annonces, maintenance) est dans le dossier projet « Projet Horeca Jobs Belgique ».
