# Site Technic Compo — techniccompo.tn (V34 finale, 27 déc. 2026, avec l'assistant Hassan)

## Arborescence

```
/                     accueil
/conception/          Design studio (création en ligne, panier, code promo)
/produits/            pages produits (cartes de visite, en-têtes, ordonnances…)
/metier/              imprimés par métier (familles et sous-métiers)
/guides/              guides pratiques (mentions légales, prix, fichiers)
/medical/             imprimés médicaux (médecins, laboratoires, imagerie)
/mini-site/           mini-site connecté par QR code
/tarifs/              liste complète des prix
/scandar/             présentation Scandar + bon de commande
/merci/               confirmation après envoi
/ar/…                 version arabe de toutes les pages
envoi.php             envoi des formulaires par mail (+ vérification des codes promo)
epreuve.php           partage d'une épreuve du Design studio (14 jours)
.htaccess             HTTPS, redirections, cache, fichiers internes bloqués
robots.txt / sitemap.xml   référencement
_headers / _redirects      réglages Netlify (ignorés par Apache)
```

## Adresse e-mail

Les demandes partent vers **hello@techniccompo.tn**, sauf Scandar (**hello@scandar.tn**).
Tout passe par `envoi.php`, qui fixe lui-même le destinataire. WhatsApp reste le filet
de sécurité si l'envoi par mail échoue.

## Codes promo

Champ « Code promo » dans le panier du Design studio et de la page Médical.
Remise sur les imprimés HT, avant FODEC et TVA ; la livraison n'est pas remisée.
Les codes sont dans `/commun/promo.js` sous forme d'empreintes seulement ;
`envoi.php` revérifie chaque code reçu. Pour créer ou arrêter un code : demander à Claude.

## Mise en ligne

0. Garder une copie du site actuel.
1. Déposer tout le contenu de ce dossier à la racine du site, avec les fichiers cachés `.htaccess` et `.user.ini` (limites d'envoi des PDF).
2. Supprimer sur le serveur `/partenaires/`, `/ar/partenaires/`, `/societes/`, `/ar/societes/` et `/commun/prix-partenaires.php`.
3. Vérifier que PHP peut écrire le dossier des épreuves (`../tc-epreuves/` ou `epreuves-donnees/`).
4. Envoyer chaque formulaire une fois pour tester (penser aux indésirables).
5. Déclarer `https://techniccompo.tn/sitemap.xml` dans Google Search Console.

Détails techniques : `POUR-LE-PROGRAMMEUR.md`.
