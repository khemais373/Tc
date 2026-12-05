"""Découpe les 11 planches 3×3 et vectorise chaque symbole (potrace) dans une boîte 100 × 100."""
import json, sys, pathlib, numpy as np
from PIL import Image
import potrace
from scipy import ndimage
SRC = pathlib.Path(sys.argv[1]); OUT = sys.argv[2]
NOMS = {
 'sante':['Croix médicale','Bâton d’Esculape','Dent','Cœur et électrocardiogramme','Œil','Ourson','Colonne vertébrale','Fiole et tube','Stéthoscope'],
 'avocat':['Balance de justice','Colonne grecque','Plume d’écriture','Sceau de cire','Maillet de juge','Livre de loi','Fronton de tribunal','Parchemin','Bouclier et balance'],
 'restauration':['Toque de chef','Couverts croisés','Cloche de service','Tasse fumante','Croissant','Rameau d’olivier','Théière orientale','Marmite fumante','Verre et assiette'],
 'transport':['Camion','Roue et flèche','Colis','Ancre','Avion','Route','Conteneur','Boussole','Globe et trajectoire'],
 'btp':['Casque de chantier','Maison','Grue','Clé et marteau','Brique et truelle','Équerre et compas','Immeuble','Éclair','Robinet et goutte'],
 'commerce':['Sac de shopping','Boutique','Étiquette de prix','Panier','Diamant','Fleur','Livre ouvert','Caddie','Cadeau'],
 'garage-auto':['Voiture de profil','Clé et engrenage','Volant','Pneu','Piston','Goutte d’huile','Voiture de face','Bouclier et voiture','Lavage auto'],
 'beaute':['Ciseaux','Peigne','Visage de profil','Flacon de parfum','Vernis à ongles','Fleur de lotus','Miroir','Rouge à lèvres','Haltère'],
 'bureau-conseil':['Mallette','Graphique en hausse','Poignée de main','Bouclier et coche','Clé de maison','Valise et avion','Chapeau de diplômé','Calculatrice','Ampoule'],
 'informatique':['Écran','Code','Puce électronique','Nuage','Smartphone','Appareil photo','Roue dentée','Réseau','Bouclier et cadenas'],
 'agriculture':['Épi de blé','Olivier','Goutte d’huile d’olive','Palmier dattier','Tracteur','Abeille','Tête de vache','Pousse','Soleil sur les champs']}
CLE = {'sante':'medical','avocat':'avocat','restauration':'restaurant','transport':'transport','btp':'btp','commerce':'commerce','garage-auto':'auto','beaute':'beaute','bureau-conseil':'conseil','informatique':'informatique','agriculture':'agriculture'}
def chemin(bm, s, ox, oy):
    plist = bm.trace(turdsize=12, alphamax=1.0, opticurve=True, opttolerance=0.2)
    P = lambda p: f"{(p.x-ox)*s+50:.2f} {(p.y-oy)*s+50:.2f}".replace('.00','')
    d = []
    for curve in plist:
        d.append('M' + P(curve.start_point))
        for seg in curve.segments:
            if seg.is_corner: d.append('L' + P(seg.c) + 'L' + P(seg.end_point))
            else: d.append('C' + P(seg.c1) + ' ' + P(seg.c2) + ' ' + P(seg.end_point))
        d.append('Z')
    return ''.join(d)
res = {}; rapport = []
for f in sorted(SRC.glob('*.png')):
    cle = f.stem.split('-', 1)[1]
    a = np.array(Image.open(f).convert('L')) < 128
    H, W = a.shape
    lab, n = ndimage.label(a)
    objs = ndimage.find_objects(lab)
    cases = {}
    for i, sl in enumerate(objs):
        taille = (lab[sl] == i+1).sum()
        if taille < 25: continue
        cy, cx = (sl[0].start + sl[0].stop)/2, (sl[1].start + sl[1].stop)/2
        k = (int(cy // (H/3)), int(cx // (W/3)))
        cases.setdefault(k, []).append(i+1)
    liste = []
    for r in range(3):
        for c in range(3):
            ids = cases.get((r, c), [])
            m = np.isin(lab, ids)
            ys, xs = np.nonzero(m)
            y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
            crop = m[y0:y1+1, x0:x1+1]
            pad = np.pad(crop, 4)
            s = 68 / max(pad.shape)   # le symbole tient dans 68 unités sur 100
            bm = potrace.Bitmap(~pad)   # potracer trace les pixels « faux » : on lui passe le négatif
            d = chemin(bm, s, pad.shape[1]/2, pad.shape[0]/2)
            liste.append([NOMS[cle][r*3+c], d])
            rapport.append((cle, r*3+c, len(ids), crop.shape, len(d)))
    res[CLE[cle]] = liste
json.dump(res, open(OUT, 'w'), ensure_ascii=False)
for x in rapport: print(*x)
