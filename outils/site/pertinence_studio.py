"""Injecte dans le studio (conception/index.html) la table des imprimés utiles par métier, depuis metiers_data.py."""
import os, sys, json, re
ici = os.path.dirname(os.path.abspath(__file__)); racine = os.path.normpath(os.path.join(ici, '..', '..')); sys.path.insert(0, ici)
from metiers_data import FAMILLES, SPECIALITES
T = {'familles': {k: {'p': f['produits'], 'c': f['carnets']} for k, f in FAMILLES.items()},
     'specialites': {s['slug']: {'f': s['famille'], 'p': s['produits'], 'c': s['carnets']} for s in SPECIALITES}}
p = os.path.join(racine, 'conception', 'index.html'); s = open(p).read()
bloc = '/* PERTINENCE:debut */ const PERTINENCE = ' + json.dumps(T, ensure_ascii=False, separators=(',', ':')) + '; /* PERTINENCE:fin */'
s2 = re.sub(r'/\* PERTINENCE:debut \*/.*?/\* PERTINENCE:fin \*/', lambda m: bloc, s, count=1, flags=re.S)
assert s2 != s or bloc in s
open(p, 'w').write(s2); print('pertinence studio :', len(T['specialites']), 'spécialités')
