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

## Lot 4 — Collection Exception (cartes c870 à c919)
50 cartes très haut de gamme, dessinées une à une : recto et verso horizontaux, recto et verso verticaux, et une « matière » (motif signature) qui habille les déclinaisons (en-tête, enveloppe, imprimés du métier).
Dix familles de cinq : Or & nuit, Ivoire & encre, Marbres, Velours & Art déco, Héritage tunisien, Mosaïques & artisanat, Épure, Lignes & reliefs, Formes nobles, Pastels précieux.

- `moteur_exception.js` : **la source**. Ne pas modifier le bloc recopié dans le studio : modifier ce fichier, puis lancer
  `python3 outils/templates/inserer_exception.py` (recopie entre `/* <<EXCEPTION */` et `/* EXCEPTION>> */` dans `conception/index.html`).
- Polices ajoutées au lien Google Fonts du studio : Bodoni Moda, Italiana, Poiret One, Tenor Sans, Pinyon Script, Gilda Display, Marcellus, Aref Ruqaa (+ Cormorant 300/400, Cinzel 400).
  Bodoni Moda est variable : la taille optique est figée à 11 dans chaque texte (`font-variation-settings`), comme l'instance mesurée.
- Texte : la chasse de chaque signe est mesurée police par police (`CHASSE`). Un texte trop long resserre d'abord l'interlettrage, puis le corps (jusqu'à −20 %), enfin les signes.
  `T2` passe un nom de société sur deux lignes quand il ne tient pas ; ce qui suit est décalé (`apres()`).
- Branchements dans le studio : `NOUVELLES_CARTES` (style `exception`, `vedette`), `MOTEUR_VERTICAL.recto/verso` (`rectoV`, `versoV`), `identite` + `matiere` (`S.mat`),
  `cfgNouveau` (décor choisi par la carte : `d.decor`), tri de la galerie (vedette en tête), pastille « Exception », vitrine au-dessus de la grille (`vitrineException`),
  champs arabes dans « Vos textes » pour la carte bilingue (`d.arabe`). Accueil : section `#exception` et image `images/accueil/collection-exception.webp`.
- Outils (atelier : serveur PHP local `/tmp/imp/srv.sh`, polices fontsource installées par npm dans `/tmp/polices`) :
  - `exception_polices.py` : CSS des polices en base64 pour les rendus hors ligne ; `exception_chasses.py` : mesure de la chasse des signes.
  - `exception_planche.py debut fin sortie.png [taille] [métier] [teinte] [base|img] [1=textes longs]` : planche de revue.
  - `exception_verif.py [teintes] [tailles] [1=textes longs]` : débords (3,2 mm), chevauchements, texte trop serré, contraste réel sur le fond rendu.
  - `exception_vitrine.py` : image de l'accueil ; `exception_revue.py` : une image par carte pour la page de revue.
- Résultat des contrôles (30/11/2026) : 600 faces × 3 tailles d'écriture sans défaut, 1 200 faces avec 6 autres couleurs du studio sans défaut de contraste ;
  avec des textes très longs, seuls des resserrements (aucun débord ni chevauchement).

## Modèles trop ressemblants et filtres regroupés (30/11/2026)
- Demande de Khemais : retirer les modèles qui se ressemblent à 80 % et réduire le nombre de filtres de style.
- `doublons_vignettes.py` : rend le recto de chaque carte avec la même palette et les mêmes textes (vignettes 204 × 132).
  `doublons_similarite.py` : ressemblance = 40 % tons + 60 % structure (contours).
  `doublons_choisir.py 0.82` : garde le premier de chaque groupe, par ordre Exception, Premium, Signature, Santé premium, Prestige, Géométrie, Formes, Modernes, Créatifs, Couleur, Simples, Identité.
- Seuil calibré à l'œil sur des planches de paires : 0,82 correspond à « se ressemblent à 80 % ». La Collection Exception et le pack éco ne sont jamais retirés.
- Résultat : 919 → **404 cartes visibles** (515 retirées). Les numéros retirés valent pour tous les imprimés du même numéro.
  Retirés de la galerie seulement (`MASQUES_GALERIE`) : ils s'ouvrent encore par lien direct, restent dans les favoris,
  et réapparaissent dans la galerie d'un sous-métier quand ils lui sont dédiés.
- Filtres : 7 au lieu de 14 (Tous, Collection Exception, Classiques et sobres, Élégants, Couleur et formes, À l'image de votre métier, Pack médical éco).
  `GROUPE_DE` relie les anciens styles aux groupes ; les anciens liens `?style=luxe` arrivent sur « Élégants ».
