# Technique Compo — évolution de la charte visuelle

Cette version applique une évolution visuelle « Creative Tech / Premium Startup » sans modifier la logique métier, les tarifs, les données du catalogue, les formulaires ni le moteur de génération.

## Direction artistique
- Conservation du monogramme TC et de son identité CMJN.
- Nom de marque harmonisé en « Technique Compo » dans les pages HTML.
- Turquoise signature plus présent, avec un accent vert électrique réservé aux actions et aux points de focus.
- Fonds plus frais, contraste renforcé, typographie plus expressive et hiérarchie éditoriale plus nette.
- Boutons plus visibles, plus tactiles et mieux différenciés.
- Cartes, champs, filtres et sélecteurs harmonisés.
- Accueil plus dynamique : grand titre, zone visuelle mieux mise en valeur, garanties en pastilles, sections plus contrastées.
- Section Collection Exception débarrassée de son traitement doré, remplacé par une direction sombre et turquoise.
- Design Studio : introduction sombre, galerie plus lisible, zone de prévisualisation et panneau de personnalisation plus premium.
- Ajustements responsive pour conserver des zones tactiles confortables sur mobile.

## Fichiers
- `commun/charte-energetique.css` : nouvelle couche visuelle commune.
- Les pages HTML chargent cette feuille après leurs styles existants.

## Ce qui n'a pas été modifié
- Prix, quantités, calculs et catalogue.
- JavaScript fonctionnel et moteur de création.
- Endpoints PHP, formulaires et destinataires.
- Génération PDF et règles prépresse.
- Liens, destinations et architecture d'hébergement.

Le déploiement reste prévu sur un hébergement PHP classique. Netlify peut être utilisé uniquement comme prévisualisation statique, sans attendre le fonctionnement des endpoints PHP.
