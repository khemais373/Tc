#!/bin/sh
# Prépare le dossier à déposer sur Netlify, sans aucun fichier interne.
# Usage (depuis la racine du site) :  sh outils/site/preparer_netlify.sh
# Résultat : ../technic-compo-netlify/ — c'est CE dossier qu'on glisse sur Netlify, jamais la racine du dépôt.
set -e
cd "$(dirname "$0")/../.."
DEST="../technic-compo-netlify"
rm -rf "$DEST" && mkdir -p "$DEST"
tar --exclude='./.git' --exclude='./outils' --exclude='./atelier' \
    --exclude='*.md' --exclude='*.py' --exclude='*.php' --exclude='*.sh' \
    --exclude='./.htaccess' --exclude='./.user.ini' --exclude='./.gitignore' --exclude='*/.htaccess' \
    --exclude='__pycache__' --exclude='LISEZ-MOI.txt' -cf - . | tar -xf - -C "$DEST"
echo "Dossier prêt : $DEST ($(find "$DEST" -type f | wc -l) fichiers)"
