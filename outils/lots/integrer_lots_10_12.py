#!/usr/bin/env python3
"""Intègre les images ChatGPT des lots 10, 11 et 12 dans le Design studio (13 déc. 2026).

Usage (depuis la racine du site, chaque zip décompressé dans son propre dossier) :
  python3 -I outils/lots/integrer_lots_10_12.py --lot10 DOSSIER --lot11 DOSSIER --lot12 DOSSIER [--ecarter nom1,nom2]

- lot 10 : produit_<sujet>_produit_01.png -> images/produits/<clé>.webp (960 × 720) + échantillon dans commun/atelier-v9.js
           (vérifier à l'œil « Technic Compo » sur la planche planche_lot10.jpg ; écarter avec --ecarter)
- lot 11 : <specialite>_<lieu|outil|resultat>_photo_0N.png -> commun/flyers/<specialite>-<type>.jpg (1024 × 1536) + mini/,
           ajoutées à FICHIERS_EXT et TONS, et la spécialité pointe sur ses propres photos (SPE)
- lot 12 : garantie_*, attestation_*, pochette_* -> commun/flyers/garantie-*.jpg, attestation-*.jpg, pochette-*.jpg + mini/
           (les modèles photo de ces 3 produits apparaissent dès que les images sont là)
"""
import argparse, json, os, re, sys
from PIL import Image, ImageOps

RACINE = os.getcwd()
FP = os.path.join(RACINE, 'commun/flyers-photo.js')
LOT10 = {'ordonnance': 'ordonnances', 'certificat': 'certificats', 'fiche-patient': 'fiches', 'pochette-imagerie': 'pochettes', 'menu': 'menus'}
LOT10_NOMS = {'ordonnances': ["Bloc d’ordonnances", 'دفتر وصفات طبية'], 'certificats': ['Bloc de certificats médicaux', 'دفتر شهادات طبية'],
              'fiches': ['Fiche patient', 'بطاقة مريض'], 'pochettes': ['Pochette d’imagerie', 'حافظة صور طبية'], 'menus': ['Menu', 'قائمة طعام']}
EXTS = ('.png', '.jpg', '.jpeg', '.webp')

def fichiers(d):
    for r, _, fs in os.walk(d):
        for f in sorted(fs):
            if f.lower().endswith(EXTS) and not f.startswith('.'):
                yield os.path.join(r, f), os.path.splitext(f)[0].lower()

def ouvrir(p):
    im = Image.open(p); im.load(); im = ImageOps.exif_transpose(im)
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA'); fond = Image.new('RGB', im.size, (255, 255, 255)); fond.paste(im, mask=im.split()[-1]); return fond
    return im.convert('RGB')

def couvrir(im, w, h):
    return ImageOps.fit(im, (w, h), Image.LANCZOS, centering=(0.5, 0.5))

def tons(im):
    g = im.convert('L'); W, H = g.size; d = ''
    for r in range(3):
        for c in range(3):
            cell = g.crop((c*W//3, r*H//3, (c+1)*W//3, (r+1)*H//3)).resize((32, 32))
            px = list(cell.tobytes()); d += str(min(9, int(sum(px) / len(px) / 25.6)))
    return d

def sauver_photo(im, nom, w, h):
    out = couvrir(im, w, h) if w and h else im
    out.save(os.path.join(RACINE, 'commun/flyers', nom + '.jpg'), 'JPEG', quality=82, optimize=True, progressive=True)
    mini = out.copy(); mini.thumbnail((240, 360) if out.height >= out.width else (360, 240), Image.LANCZOS)
    mini.save(os.path.join(RACINE, 'commun/flyers/mini', nom + '.jpg'), 'JPEG', quality=75, optimize=True)
    return tons(out)

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lot10'); ap.add_argument('--lot11'); ap.add_argument('--lot12'); ap.add_argument('--ecarter', default='')
    a = ap.parse_args(); ecarter = {x.strip().lower() for x in a.ecarter.split(',') if x.strip()}
    s = open(FP, encoding='utf-8').read()
    fext = json.loads(re.search(r'const FICHIERS_EXT = (\[.*?\]);', s).group(1))
    T = json.loads(re.search(r'const TONS = (\{.*?\});', s).group(1))
    bilan = {'lot10': [], 'lot11': [], 'lot12': [], 'ecartees': [], 'inconnues': []}

    if a.lot10:
        planche = []
        for p, b in fichiers(a.lot10):
            m = re.match(r'produit_(.+?)_produit_\d+$', b)
            if not m or m.group(1) not in LOT10: bilan['inconnues'].append(os.path.basename(p)); continue
            cle = LOT10[m.group(1)]
            if b in ecarter or cle in ecarter: bilan['ecartees'].append(os.path.basename(p)); continue
            im = ouvrir(p); couvrir(im, 960, 720).save(os.path.join(RACINE, 'images/produits', cle + '.webp'), 'WEBP', quality=82, method=6)
            planche.append(couvrir(im, 960, 720)); bilan['lot10'].append(cle)
        if planche:
            P = Image.new('RGB', (960, 720 * len(planche)), 'white')
            for i, im in enumerate(planche): P.paste(im, (0, 720 * i))
            P.save(os.path.join(os.environ.get('PLANCHE_DIR', '.'), 'planche_lot10.jpg'), quality=85)
        at = os.path.join(RACINE, 'commun/atelier-v9.js'); t = open(at, encoding='utf-8').read()
        ajout = ','.join(f"{k}:['{LOT10_NOMS[k][0]}','{LOT10_NOMS[k][1]}']" for k in bilan['lot10'] if k != 'menus' and not re.search(r'(?<![a-z])' + k + r':\[', t))
        if ajout:
            t = t.replace("tombola:['Carnet de tombola','دفتر يانصيب']", "tombola:['Carnet de tombola','دفتر يانصيب'],\n    /* 13 déc. 2026 : photos produits du lot 10 */\n    " + ajout, 1)
            open(at, 'w', encoding='utf-8').write(t)

    spes = set()
    if a.lot11:
        for p, b in fichiers(a.lot11):
            m = re.match(r'(.+?)_(lieu|outil|resultat)_photo_\d+$', b)
            if not m: bilan['inconnues'].append(os.path.basename(p)); continue
            if b in ecarter: bilan['ecartees'].append(os.path.basename(p)); continue
            slug = m.group(1).replace('_', '-'); nom = f'{slug}-{m.group(2)}'
            T[nom] = sauver_photo(ouvrir(p), nom, 1024, 1536)
            if nom + '.jpg' not in fext: fext.append(nom + '.jpg')
            spes.add(slug); bilan['lot11'].append(nom)

    if a.lot12:
        for p, b in fichiers(a.lot12):
            m = re.match(r'(garantie|attestation|pochette)_(?:\d+[-_])?(.+?)_(photo|fond)_\d+$', b)
            if not m: bilan['inconnues'].append(os.path.basename(p)); continue
            if b in ecarter: bilan['ecartees'].append(os.path.basename(p)); continue
            nom = f"{m.group(1)}-{m.group(2).replace('_', '-')}"
            taille = {'garantie': (1280, 1280), 'attestation': (1536, 1024), 'pochette': (1024, 1536)}[m.group(1)]
            T[nom] = sauver_photo(ouvrir(p), nom, *taille)
            if nom + '.jpg' not in fext: fext.append(nom + '.jpg')
            bilan['lot12'].append(nom)

    fext = sorted(set(fext))
    s = re.sub(r'const FICHIERS_EXT = \[.*?\];', lambda _: 'const FICHIERS_EXT = ' + json.dumps(fext, ensure_ascii=False) + ';', s, count=1)
    s = re.sub(r'const TONS = \{.*?\};', lambda _: 'const TONS = ' + json.dumps(dict(sorted(T.items())), ensure_ascii=False) + ';', s, count=1)
    for slug in sorted(spes):
        cle = re.escape(slug)
        s2 = re.sub(r"(?<=[\s{,])('?)" + cle + r"\1:\[[^\]]*\]", lambda m: f"{m.group(1)}{slug}{m.group(1)}:['{slug}']", s, count=1)
        if s2 == s: bilan['inconnues'].append('SPE absente : ' + slug)
        s = s2
    open(FP, 'w', encoding='utf-8').write(s)
    print(json.dumps({k: (v if k in ('ecartees', 'inconnues', 'lot10') else len(v)) for k, v in bilan.items()}, ensure_ascii=False))

if __name__ == '__main__':
    main()
