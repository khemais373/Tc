#!/bin/sh
# Régénère tout ce qui est fabriqué à partir des pages françaises. À lancer depuis la racine du site.
set -e
cd "$(dirname "$0")/../.."
python3 outils/site/construire_metiers_js.py      # commun/metiers.js (recherche)
python3 outils/site/pertinence_studio.py          # imprimés utiles par métier dans le studio
python3 outils/site/alleger_menu.py               # menus allégés (sans Sociétés ni Scandar Hôtel)
python3 outils/site/accueil_metiers.py            # section « Quel est votre métier ? » de l'accueil
python3 outils/site/commun_pages.py               # fichiers communs, hreflang, bouton de langue
python3 outils/site/pages_metiers.py              # /metier/… et /ar/metier/…
python3 outils/site/construire_ar.py              # /ar/… + commun/ar-dico.js
python3 outils/site/plan_du_site.py               # sitemap.xml
python3 outils/site/liste_imprimes.py outils/site/IMPRIMES_PAR_METIER.md   # liste des imprimés par métier
