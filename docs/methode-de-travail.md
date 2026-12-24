# Méthode de travail

Comment le projet Horecrew est organisé sur GitHub. Il suffit de connaître trois mots : **branche**, **commit** et **version**.

## 1. Les branches

Une branche est une **copie de travail** du projet. On y développe une fonctionnalité sans toucher au site en ligne.

```
main  ───●──────────●──────────●────────▶  site en ligne
          \        /            \
           ●──●──●              ●──●──▶   feature/paiement-mollie
     feature/lien-app-sur-site  (en cours)
       (terminée, fusionnée)
```

| Branche | Rôle |
| --- | --- |
| `main` | **Le site en ligne.** On ne travaille jamais directement dessus. |
| `feature/<nom>` | Une nouvelle fonctionnalité, par exemple `feature/paiement-mollie`. |
| `fix/<nom>` | La correction d'un bug, par exemple `fix/bouton-whatsapp`. |
| `docs/<nom>` | De la documentation seulement. |

Les noms sont en minuscules, avec des tirets et sans accents.

**Cycle d'une fonctionnalité :**
1. Créer la branche à partir de `main`.
2. Travailler dessus, avec un commit à chaque étape.
3. Ouvrir une **Pull Request** (PR) : c'est une demande de fusion dans `main`.
4. Relire : la vérification automatique doit être verte, et on teste le résultat.
5. **Fusionner** (*Merge*) : la fonctionnalité part en ligne.
6. Supprimer la branche : elle a fait son travail.

## 2. Les commits

Un commit est une **sauvegarde nommée**. Le message dit ce qui change, en français, à l'infinitif, en une ligne courte :

```
Ajouter le bouton « Télécharger l'app » dans le menu
Corriger le lien WhatsApp sur iPhone
Mettre à jour les prix du Boost
```

Bonnes pratiques :
- un commit regroupe un seul changement logique ;
- s'il faut détailler, on laisse une ligne vide puis on explique en quelques lignes ;
- on ne met jamais de mot de passe, de clé ou de secret dans un commit.

## 3. Les versions

Chaque mise en ligne importante reçoit un **numéro de version** (une étiquette, ou *tag*), au format `vMAJEUR.MINEUR.CORRECTIF` :

| Changement | Exemple |
| --- | --- |
| Correction de bug | `v0.3.0` → `v0.3.1` |
| Nouvelle fonctionnalité | `v0.3.1` → `v0.4.0` |
| Lancement public, grosse refonte | `v0.9.0` → `v1.0.0` |

Le contenu de chaque version est décrit dans `CHANGELOG.md`.

| Version | Contenu |
| --- | --- |
| `v0.1.0` | Première maquette en ligne |
| `v0.2.0` | Dépôt restructuré, documentation |
| `v0.3.0` | App mobile (onglets Emplois / Extras) |
| `v1.0.0` | 🎯 Lancement public : vraies offres, vrais paiements |

## 4. Les fonctionnalités prévues

Chaque fonctionnalité a sa fiche dans `docs/fonctionnalites/` (sur sa branche, puis dans `main` une fois fusionnée). La fiche indique l'objectif, les tâches, ce que tu dois faire toi-même, et à quel moment la fonctionnalité est terminée.

## 5. Protéger `main` (à faire une fois, dans GitHub)

**Settings → Branches → Add branch ruleset** (ou *Add rule*) sur `main` :
- ✅ *Require a pull request before merging* : plus aucune modification directe du site en ligne ;
- ✅ *Require status checks to pass* → « Vérifications » : on ne peut pas fusionner si le site est cassé.
