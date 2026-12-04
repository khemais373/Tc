# Technique Compo — Motion System V8

Cette version ajoute un système de micro-interactions CSS et JavaScript natif, sans dépendance externe.

## Inclus
- Révélation progressive des sections, cartes et éléments du catalogue avec IntersectionObserver.
- Décalage d'apparition léger et limité pour éviter les cascades interminables.
- Barre de navigation qui gagne une ombre au défilement.
- Feedback d'appui sur les boutons et commandes.
- Inclinaison 3D très légère des cartes sur ordinateur avec pointeur précis uniquement.
- Transitions douces sur les cartes, images, commandes du Studio et ancres internes.
- Focus clavier visible et prise en charge de prefers-reduced-motion.
- Aucun changement des modèles, images, prix, formulaires, liens, données de catalogue ou logique métier.

## Fichiers modifiés
- `commun/charte-energetique.css` : système d'animation et états visuels.
- `commun/motion-premium.js` : interactions natives.
- Pages HTML qui chargent déjà `commun/site.js` : ajout du script motion avant le script commun.

Les scripts et le CSS d'origine sont conservés. Vérifier les parcours du Design Studio sur préproduction avant mise en ligne.
