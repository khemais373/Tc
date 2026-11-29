"""Recadre les aperçus des pages métier sur l'imprimé (retire le fond du studio)."""
import os, glob
from PIL import Image, ImageChops
d = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'images', 'metiers')
for f in glob.glob(os.path.join(d, '*.webp')):
    im = Image.open(f).convert('RGB'); w, h = im.size
    g = im.convert('L')
    blanc = g.point(lambda v: 255 if v > 247 else 0)            # papier blanc
    fonce = g.point(lambda v: 255 if v < 150 else 0)             # versos et aplats foncés
    masque = ImageChops.lighter(blanc, fonce)
    # on ignore les bords (fond pointillé) : boîte des zones remplies
    # lignes et colonnes réellement occupées (> 8 % de pixels) : ignore le liseré blanc du cadre
    import numpy as np
    a = np.array(masque) > 0
    cols = np.where(a.mean(axis=0) > 0.08)[0]; rows = np.where(a.mean(axis=1) > 0.08)[0]
    if not len(cols) or not len(rows): continue
    x0, x1, y0, y1 = cols[0], cols[-1] + 1, rows[0], rows[-1] + 1; p = 3
    # retire l'étiquette « RECTO / VERSO » (texte gris sous la carte) : elle n'est ni blanche ni foncée → déjà exclue
    im.crop((max(0, x0 - p), max(0, y0 - p), min(w, x1 + p), min(h, y1 + p))).save(f, 'WEBP', quality=80, method=6)
    print(os.path.basename(f), (x1 - x0, y1 - y0))
