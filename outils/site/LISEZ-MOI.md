# Site bilingue et pages métier : comment ça marche

Les pages **françaises** sont les originaux. Tout le reste est **fabriqué** à partir d'elles par les scripts de ce dossier :

| Fabriqué | Par | À partir de |
|---|---|---|
| `/ar/…` (tout le site en arabe) | `construire_ar.py` | pages françaises + `traductions/` |
| `commun/ar-dico.js` (textes affichés en direct) | `construire_ar.py` | `traductions/` |
| `/metier/…` et `/ar/metier/…` (84 + 84 pages) | `pages_metiers.py` | `metiers_data.py` |
| `commun/metiers.js` (recherche de métier) | `construire_metiers_js.py` | `metiers_data.py` |
| `sitemap.xml` | `plan_du_site.py` | les deux |

## Après avoir modifié une page française

```sh
sh outils/site/tout_construire.sh
```

`construire_ar.py` affiche le nombre de **textes sans traduction**. S'il n'est pas à 0, la liste est dans
`traductions/_manquants_statiques.json` : ajouter les traductions dans un fichier `traductions/x_….json`
(`{"texte français": "النص العربي"}`), puis relancer.

- Les balises `[1]…[/1]` et `[br]` doivent rester identiques dans la traduction.
- Un `#` remplace un nombre (« # cartes » → « # بطاقة ») ; dans ce cas, mettre le texte dans un fichier
  `x_…_m.json` ou `x_modeles.json` : les `#` sont remplis dans l'ordre.

## Ajouter un métier

Dans `metiers_data.py`, ajouter une ligne à la liste `S` (slug, famille, nom FR, nom AR, activité, fonction,
activité AR, fonction AR, n° de pictogramme, mots-clés FR/AR/darija), puis `tout_construire.sh`.
Les mots-clés servent à la recherche : mettre les façons de le dire en français, en arabe et en darija.

## Aperçus des pages métier

`images/metiers/*.webp` sont des captures du studio (`apercus_metiers.py`, puis `recadrer_apercus.py`).
À refaire seulement si les modèles changent beaucoup.

## Mise en ligne

Envoyer **tous** les dossiers, y compris `ar/`, `metier/`, `commun/`, `images/metiers/` et `envoi.php`.
Le dossier `outils/` n'a pas besoin d'être en ligne (il est interdit aux moteurs dans `robots.txt`).
