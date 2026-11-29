# Moteur de templates (cartes de visite)

Un template = un **découpage** de la surface + une **disposition** des textes. Police et couleur ne comptent pas.

- `moteur.js` : briques (découpages, dispositions) ; s'exécute dans la page du studio.
- `silh.js` : silhouette d'un dessin (textes en blocs, couleurs effacées).
- `compter_existants.py` + `silhouettes.py` : comptage des templates vraiment différents du studio (101 sur 219 au seuil 0,40).
- `combos.py` → `choisir.py` : toutes les combinaisons qui tiennent, puis sélection au seuil 0,40 contre l'existant.
- `rendre.py` + `exemples.js` : rendu avec de vrais textes par métier ; `verif.py` : chevauchements et marges.
- `50-templates.json` : les 50 retenus (T001–T050) pour la revue.
- `verif_taille_texte.py` : contrôle de la taille d'écriture (+20 %, +40 %) sur les 28 produits.

Les chemins /tmp des scripts sont ceux de l'atelier de travail : à adapter.
Prochaine étape après validation : déclinaison de chaque template sur les 28 produits, puis intégration au studio.

## Lot 2 premium (T051–T100)
- `moteur_premium.js` : 62 compositions dessinées une à une (dorure en dégradé de l'accent, filets fins, capitales espacées, fonds profonds, guilloché, médaillons, Art déco).
- `premium_silhouettes.py` → `premium_distance.py` : test au seuil 0,40 contre les 101 existants et les 50 du lot 1 (52 passent).
- `premium_rendre.py` : rendu avec polices réelles (fontsource, embarquées en base64) ; `premium_verif.py` : chevauchements et marges.
- `50-templates-premium.json` : les 50 retenus après tri à l'œil (P29 et P61 écartés).
- À l'intégration : ajouter au lien Google Fonts du studio *Cormorant Garamond italique 500* (modèle P26).

## Lot 3 — Géométrie colorée (T101–T200)
- `moteur_geo.js` : deux familles de dessins.
  - Mosaïques Bauhaus : tuiles quart de cercle, demi-cercle, triangle, arche… placées en panneau, liseré, coin ou cadre.
  - 50 compositions libres : grands cercles, arcs, triangles, frises, barres, vagues…
  - Palettes de 4 couleurs par métier (11 métiers) et 5 styles de nom (Poppins, Josefin, Montserrat, Oswald en capitales, Raleway).
- `geo_silhouettes.py` → `geo_choisir.py` : test au seuil 0,40 contre les 201 précédents (101 + lot 1 + lot 2).
- `geo_rendre.py` + `exemples_geo.js` : rendu avec de vrais textes par métier (auto, transport, commerce, agriculture ajoutés).
- `verif_formes.py` : chevauchements, marges, et **texte posé sur une forme colorée** (nouveau contrôle).
- `100-templates-geo.json` : les 100 retenus.
