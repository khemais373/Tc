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
