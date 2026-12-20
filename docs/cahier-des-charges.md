# Cahier des charges : Horecrew

La maquette en ligne sert de cahier des charges visuel. Ce document en résume les règles.

## Cible

- **Candidats** : professionnels de l'Horeca en Belgique (cuisine, salle, bar, plonge, hôtel, management), y compris étudiants, flexi-jobs et extras.
- **Employeurs** : restaurants, brasseries, bars, hôtels et traiteurs, d'abord à Bruxelles et en Wallonie.

## Parcours candidat

1. **Recherche** : texte libre (métier, établissement), ville ou province, filtres rapides, filtres Contrat et Horaire.
2. **Fiche offre** : contrat, horaire, salaire indicatif, missions, profil recherché, mention de la CP 302.
3. **Candidature en 30 s**, sans compte :
   - obligatoire : prénom, téléphone, statut, commune ou code postal, consentement RGPD ;
   - facultatif : email, expérience, disponibilité, langues, CV (5 Mo maximum).
4. **Alternative** : candidature via WhatsApp, avec un message pré-rempli.

## Parcours employeur

1. **Poste et contrat** : intitulé, catégorie, ville, contrat, horaire, salaire, urgence, description.
2. **Établissement** : nom, contact, téléphone, email, avantages (logement, pourboires).
3. **Formule et paiement** : choix de la formule, option Shortlist, code promo, Bancontact ou carte.
4. **Mes annonces** : statistiques, liste des annonces, candidats avec boutons Appeler et WhatsApp.

## Formules (prix HTVA, TVA 21 % en sus)

| Formule | Prix | Durée | Avantages |
| --- | --- | --- | --- |
| Annonce | 69 € | 30 jours | Candidatures illimitées, garantie Horecrew |
| Annonce Boost | 99 € | 30 jours | 7 jours en tête de liste, badge Urgent, alerte WhatsApp |
| Extra urgent 72 h | 29 € | 72 h | Date et horaire du shift, badge Urgent, expiration automatique |
| Option Shortlist | +290 € | par annonce | Le recruteur présente les 3 meilleurs candidats en 7 jours |

- **Garantie** : moins de 5 candidatures en 7 jours, et l'annonce est prolongée gratuitement de 30 jours (hors Extra 72 h).
- **Lancement** : code `FONDATEUR50`, annonce offerte pendant 3 mois pour les 50 premiers établissements (la Shortlist reste payante).

## Règles métier

- Tri des offres : d'abord les annonces Boost actives, ensuite les plus récentes.
- Badge « Nouveau » pendant moins de 24 h.
- Expiration après 30 jours, ou 72 h pour l'Extra urgent.
- Données des candidats conservées 6 mois et transmises uniquement à l'employeur concerné.

## Exigences techniques

- Pensé d'abord pour mobile, avec mode sombre automatique.
- Accessibilité : focus visible, zones tactiles de 44 px minimum, messages d'erreur annoncés.
- SEO : `schema.org/JobPosting` sur chaque offre (activé en production seulement).
- Langues : français, puis néerlandais (les traductions sont déjà préparées dans `assets/js/app.js`).
